#!/usr/bin/env python3
"""
CRS college data generator.

One source, two outputs, so the dashboard and the College Fit Tool cannot drift.

Source files (edit or replace these when new EADA / IPEDS data arrives):
  crs_schools.csv          one row per school
  CRS_ROSTERS_import.csv   one row per school + sport + team  (name,state,sport,team,roster)
  crs_lists.json           the ordered SPORTS, DIVS and CONFS lists the tool indexes into

Commands:
  export <tool.jsx> <dir>   one-time: pull the three source files out of an existing tool file
  build  <dir>              write <dir>/out/tool_data_block.js   (paste over the tool's SPORTS..RAW block)
                            and   <dir>/out/CRS_ROSTERS_import.csv (import as the _ROSTERS tab)
  check  <tool.jsx> <dir>   prove the build reproduces the tool's current RAW exactly
"""
import csv, json, os, re, sys

DIGITS = "0123456789abcdefghijklmnopqrstuvwxyz"


def b36(n, width=2):
    n = int(n)
    if n < 0 or n >= 36 ** width:
        raise ValueError(f"{n} does not fit in {width} base-36 digits")
    out = ""
    for _ in range(width):
        out = DIGITS[n % 36] + out
        n //= 36
    return out


def js_list(src, name):
    body = re.search(r"const %s = \[(.*?)\];" % name, src, re.S).group(1)
    return json.loads("[" + body + "]")


def read_tool(path):
    src = open(path, encoding="utf-8").read()
    raw = re.search(r"const RAW = `(.*?)`;", src, re.S).group(1)
    return src, raw


def export(tool, d):
    src, raw = read_tool(tool)
    lists = {k: js_list(src, k) for k in ("SPORTS", "DIVS", "CONFS")}
    os.makedirs(d, exist_ok=True)
    json.dump(lists, open(os.path.join(d, "crs_lists.json"), "w", encoding="utf-8"), indent=1, ensure_ascii=False)
    sch = csv.writer(open(os.path.join(d, "crs_schools.csv"), "w", newline="", encoding="utf-8"))
    ros = csv.writer(open(os.path.join(d, "CRS_ROSTERS_import.csv"), "w", newline="", encoding="utf-8"))
    sch.writerow(["name", "city", "state", "division", "conference", "enrollment", "athletes", "public", "two_year", "residential"])
    ros.writerow(["name", "state", "sport", "team", "roster"])
    ns = nr = 0
    for line in raw.split("\n"):
        if not line.strip():
            continue
        p = line.split("|")
        conf = lists["CONFS"][int(p[4])] if int(p[4]) >= 0 else ""
        sch.writerow([p[0], p[1], p[2], lists["DIVS"][int(p[3])], conf, p[5], p[6], p[7], p[8], p[9]])
        ns += 1
        s = p[10]
        for i in range(0, len(s) - 4, 5):
            team = "Women's" if s[i + 2] == "1" else "Men's"
            ros.writerow([p[0], p[2], lists["SPORTS"][int(s[i:i + 2], 36)], team, int(s[i + 3:i + 5], 36)])
            nr += 1
    print(f"exported {ns} schools and {nr} roster rows to {d}")


def build_raw(d):
    lists = json.load(open(os.path.join(d, "crs_lists.json"), encoding="utf-8"))
    idx = {k: {v: i for i, v in enumerate(lists[k])} for k in lists}

    def index_of(kind, value):
        # a value the tool has not seen before is appended, never re-ordered
        if value not in idx[kind]:
            idx[kind][value] = len(lists[kind])
            lists[kind].append(value)
            print(f"  new {kind[:-1].lower()} added to the list: {value}")
        return idx[kind][value]

    rosters = {}
    rows = list(csv.DictReader(open(os.path.join(d, "CRS_ROSTERS_import.csv"), encoding="utf-8")))
    for r in rows:
        g = "1" if r["team"].strip().lower().startswith("w") else "0"
        code = b36(index_of("SPORTS", r["sport"])) + g + b36(r["roster"])
        rosters.setdefault((r["name"], r["state"]), []).append(code)

    lines, missing = [], []
    for s in csv.DictReader(open(os.path.join(d, "crs_schools.csv"), encoding="utf-8")):
        key = (s["name"], s["state"])
        if key not in rosters:
            missing.append(key)
        conf = index_of("CONFS", s["conference"]) if s["conference"] else -1
        lines.append("|".join([
            s["name"], s["city"], s["state"], str(index_of("DIVS", s["division"])), str(conf),
            s["enrollment"], s["athletes"], s["public"], s["two_year"], s["residential"],
            "".join(rosters.get(key, [])),
        ]))
    orphans = set(rosters) - {tuple(l.split("|")[i] for i in (0, 2)) for l in lines}
    return lists, "\n".join(lines), rows, missing, orphans


def build(d):
    lists, raw, rows, missing, orphans = build_raw(d)
    out = os.path.join(d, "out")
    os.makedirs(out, exist_ok=True)
    with open(os.path.join(out, "tool_data_block.js"), "w", encoding="utf-8") as f:
        for k in ("SPORTS", "DIVS", "CONFS"):
            f.write(f"const {k} = {json.dumps(lists[k], ensure_ascii=False)};\n")
        f.write("const RAW = `" + raw + "`;\n")
    w = csv.writer(open(os.path.join(out, "CRS_ROSTERS_import.csv"), "w", newline="", encoding="utf-8"))
    w.writerow(["name", "state", "sport", "team", "roster"])
    for r in rows:
        w.writerow([r["name"], r["state"], r["sport"], r["team"], r["roster"]])
    print(f"built {raw.count(chr(10)) + 1} schools and {len(rows)} roster rows into {out}")
    if missing:
        print(f"  WARNING: {len(missing)} schools have no roster rows, e.g. {missing[:3]}")
    if orphans:
        print(f"  WARNING: {len(orphans)} roster schools are not in crs_schools.csv, e.g. {sorted(orphans)[:3]}")


def check(tool, d):
    _, original = read_tool(tool)
    _, rebuilt, _, _, _ = build_raw(d)
    a = [l for l in original.split("\n") if l.strip()]
    b = rebuilt.split("\n")
    if a == b:
        print(f"OK: all {len(a)} school lines rebuild byte-for-byte")
        return
    bad = [i for i, (x, y) in enumerate(zip(a, b)) if x != y]
    print(f"MISMATCH: {len(bad)} of {len(a)} lines differ (lengths {len(a)} vs {len(b)})")
    for i in bad[:3]:
        print("  tool :", a[i][:110])
        print("  built:", b[i][:110])
    sys.exit(1)


if __name__ == "__main__":
    a = sys.argv[1:]
    if len(a) == 3 and a[0] == "export":
        export(a[1], a[2])
    elif len(a) == 2 and a[0] == "build":
        build(a[1])
    elif len(a) == 3 and a[0] == "check":
        check(a[1], a[2])
    else:
        print(__doc__)
        sys.exit(2)
