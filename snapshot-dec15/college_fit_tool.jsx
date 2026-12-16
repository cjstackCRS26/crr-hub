import React, { useState, useEffect, useMemo } from "react";

/* ============================================================
   COLLEGE RECRUITING STANDARD — College Fit Tool
   Discovery browser + five-dimension fit scoring
   Data: EADA 2024-25 (US Dept of Education), IPEDS, conference file
   ============================================================ */

const SPORTS = ["Archery", "Badminton", "Baseball", "Basketball", "Beach Volleyball", "Bowling", "Cross Country", "Diving", "Equestrian", "Fencing", "Field Hockey", "Football", "Golf", "Gymnastics", "Ice Hockey", "Lacrosse", "Other Sports", "Rifle", "Rodeo", "Rowing", "Sailing", "Skiing", "Soccer", "Softball", "Squash", "Swimming", "Swimming and Diving (combined)", "Synchronized Swimming", "Table Tennis", "Tennis", "Track and Field (Indoor)", "Track and Field (Outdoor)", "Track and Field and Cross Country (combined)", "Volleyball", "Water Polo", "Weight Lifting", "Wrestling"];
const DIVS = ["NCAA Division I-FBS", "NCAA Division I-FCS", "NCAA Division I without football", "NCAA Division II with football", "NCAA Division II without football", "NCAA Division III with football", "NCAA Division III without football", "NAIA Division I", "NAIA Division II", "NJCAA Division I", "NJCAA Division II", "NJCAA Division III", "CCCAA", "NWAC", "USCAA", "NCCAA Division I", "NCCAA Division II", "Independent", "Other"];
const CONFS = ["AAC", "Allegheny Mountain Collegiate Conference", "Allegheny Mountain Collegiate Conference / Empire 8", "Am. Midwest", "America East Conference", "America East Conference / New Jersey Athletic Conference", "American Athletic Conference", "American Rivers Conference", "American Southwest Conference", "Atlantic 10 Conference", "Atlantic 10 Conference / Little East Conference", "Atlantic Coast Conference", "Atlantic Coast Conference / CAC / Southeastern Conference", "Atlantic Coast Conference / Central Intercollegiate Athletic Association", "Atlantic Coast Conference / Patriot League", "Atlantic East Conference", "Atlantic Sun Conference", "Big 12 Conference", "Big 12 Conference / Big Ten Conference", "Big 12 Conference / Mountain East Conference / RSC", "Big 12 Conference / Mountain West Conference", "Big 12 Conference / Southeastern Conference", "Big East Conference", "Big East Conference / New England Small College Athletic Conference", "Big East Conference / Red River", "Big Sky Conference", "Big Sky Conference / Cascade", "Big Sky Conference / West Coast Conference", "Big South Conference", "Big Ten Conference", "Big Ten Conference / Cascade / Pac-12 Conference", "Big Ten Conference / Mid-American Conference", "Big Ten Conference / Midwest Conference / Missouri Valley Conference / Northern Athletics Collegiate Conference", "Big Ten Conference / Missouri Valley Conference", "Big Ten Conference / Pac-12 Conference", "Big West Conference", "CAC", "CCAC", "Cal", "Cal Pac", "Cal Pac / California Collegiate Athletic Association", "California Collegiate Athletic Association", "California Collegiate Athletic Association / West Coast Conference", "Cascade", "Centennial Conference", "Central Atlantic Collegiate Conference", "Central Intercollegiate Athletic Association", "Coast-To-Coast Athletic Conference", "Coastal Athletic Association", "Coastal Athletic Association / Mid-Eastern Athletic Conf.", "College Conference of Illinois & Wisconsin", "Collegiate Conference of the South", "Conference Carolinas", "Conference USA", "Conference USA / Mountain West Conference", "Conference of New England", "Crossroads", "Division 3 Independents", "East Coast Conference", "Empire 7", "Empire 8", "Frontier", "GPAC", "GSAC", "Great American Conference", "Great Lakes Intercollegiate Athletic Conference", "Great Lakes Valley Conference", "Great Midwest Athletic Conference", "Great Northeast Athletic Conference", "Great Northwest Athletic Conference", "Gulf South Conference", "Gulf South Conference / Southeastern Conference", "HAAC", "HBCUAC", "Heartland Collegiate Athletic Conference", "Horizon League", "Independent", "KCAC", "Landmark Conference", "Liberty League", "Liberty League / University Athletic Association", "Little East Conference", "Lone Star Conference", "Massachusetts State Collegiate Athletic Conference", "Metro Atlantic Athletic Conference", "Michigan Intercol. Ath. Assn.", "Mid-America Intercollegiate Athletics Association", "Mid-American Conference", "Mid-Eastern Athletic Conf.", "Mid-Eastern Athletic Conf. / Southeastern Conference", "Mid-South", "Middle Atlantic Conferences", "Midwest Conference", "Minnesota Intercollegiate Athletic Conference", "Missouri Valley Conference", "Mountain East Conference", "Mountain West Conference", "Mountain West Conference / Southern Collegiate Athletic Conference", "Mountain West Conference / West Coast Conference", "New England Small College Athletic Conference", "New England Women's and Men's Athletic Conference", "New Jersey Athletic Conference", "North Atlantic Conference", "North Coast Athletic Conference", "North Star", "North Star / Northern Sun Intercollegiate Conference", "Northeast Conference", "Northeast Conference / University Athletic Association", "Northeast-10 Conference", "Northern Athletics Collegiate Conference", "Northern Sun Intercollegiate Conference", "Northwest Conference", "Ohio Athletic Conference", "Ohio Valley Conference", "Ohio Valley Conference / Southeastern Conference", "Old Dominion Athletic Conf.", "Pacific West Conference", "Patriot League", "Peach Belt Conference", "Peach Belt Conference / Southeastern Conference / Sun Belt Conference", "Pennsylvania State Athletic Conference", "Presidents' Athletic Conference", "RSC", "Red River", "Red River / Sun Belt Conference", "Rocky Mountain Athletic Conference", "SSAC", "Skyline Conference", "Sooner", "South Atlantic Conference", "Southeastern Conference", "Southeastern Conference / Southern Intercol. Ath. Conf.", "Southeastern Conference / Southwestern Athletic Conf.", "Southeastern Conference / Sun Belt Conference", "Southern Athletic Association", "Southern California Intercollegiate Athletic Conf.", "Southern Collegiate Athletic Conference", "Southern Conference", "Southern Intercol. Ath. Conf.", "Southland Conference", "Southwestern Athletic Conf.", "St. Louis Intercollegiate Athletic Conference", "State University of New York Athletic Conference", "Sun Belt Conference", "Sunshine State Conference", "TSC", "The Ivy League", "The Summit League", "USA South Athletic Conference", "United East Conference", "University Athletic Association", "Upper Midwest Athletic Conference", "WHAC", "West Coast Conference", "Western Athletic Conference", "Wisconsin Intercollegiate Athletic Conference"];
const RAW = `University of Alaska Anchorage|Anchorage|AK|4|69|3849|293|1|0|3|0300h0310f0d10k0e00t0l00g0l10d0u0170u10m0v0180v10m0600l0610e0x10h
University of Alaska Fairbanks|Fairbanks|AK|4|69|2484|155|1|0|2|0300f0310e0e00v0l0090l1080p10e0600k0610h0x10i
Alabama A & M University|Normal|AL|1|140|5668|550|1|0|1|0201b0300r0310k0w02c0w1270b0420c0080m11l0n10v0t0090t1080x10p05109
Alabama State University|Montgomery|AL|1|132|3243|417|1|0|1|0200z0300f0310h0w01g0w1210b0390c0090c1070m10r0n10r0t0070t1060x10k05105
Auburn University|Auburn|AL|0|130|25177|667|1|0|3|020170300i0310l0w02e0w12z0b03d0c00a0c1080d10m0m10z0n10p0q0180q11a0t0080t10a0x10i08119
Auburn University at Montgomery|Montgomery|AL|4|70|2024|209|1|0|2|020150300f0310h0c1050m00x0m10m0n10j0t0080t1090600e0610b0x10f
Bevill State Community College|Jasper|AL|10|-1|1045|105|1|1|0|0200s0300f0n10m0t00c0t10c0x10g
Bishop State Community College|Mobile|AL|9|-1|1170|95|1|1|0|0200v0300f0310d0n10n0x10d
Central Alabama Community College|Alexander City|AL|10|-1|559|73|1|1|0|020140c0070n10k0t0030t103
Chattahoochee Valley Community College|Phenix City|AL|10|-1|523|81|1|1|0|020120300d0310d0n10h
Coastal Alabama Community College|Bay Minette|AL|9|-1|2699|299|1|1|0|0201u0300x0310s0c00g0c1060n10y0t00i0t10f0600b061020x10t
Enterprise State Community College|Enterprise|AL|10|-1|1011|143|1|1|0|0200q0300f0310e0c0080m00r0n10o06008061070x10e
Faulkner University|Montgomery|AL|7|126|1151|353|0|0|2|0201o0300f0310q0b03a0c0080c1040m01c0m10q0n10i06008061050x10h
Gadsden State Community College|Gadsden|AL|9|-1|1976|142|1|1|0|020160300h0310h0n10u0t00b06006061040x10f
George C Wallace Community College-Dothan|Dothan|AL|10|-1|1183|65|1|1|0|0200o0c0070n10m0600606106
George C Wallace State Community College-Hanceville|Hanceville|AL|9|-1|2308|179|1|1|0|0200x0300f0310d0c0080c1050n10g0t00i0t1090600e0610b0x10e
George C Wallace State Community College-Selma|Selma|AL|10|-1|476|70|1|1|0|0200u0300e0310e0x10c
Huntingdon College|Montgomery|AL|5|51|873|609|0|0|2|0201c0300s0310r0b04e0c00c0c10a0f00p0f10h0m00w0m10q0n10n0t00e0t1070v00f0v10906008061050x10o1000w1010e0g10i0410o
Jacksonville State University|Jacksonville|AL|0|53|6374|498|1|0|2|020130300h0310c0b04e0c00f0c1080m10u0n10n0t00a0t1090u1160v1160600j0610h0x10j0410j05108
Jefferson State Community College|Birmingham|AL|9|-1|1903|27|1|1|0|0c0090c1050600506108
John C Calhoun State Community College|Tanner|AL|9|-1|3054|179|1|1|0|0200v0300f0310g0c0070c1030m00u0m10l0n10o06009061070x10g
Lawson State Community College|Birmingham|AL|9|-1|1234|79|1|1|0|020120300e0310f0x10c
Lurleen B Wallace Community College|Andalusia|AL|10|-1|728|124|1|1|0|0200v0300e0310b0c0080n10o06006061060x10j0g105
Marion Military Institute|Marion|AL|10|-1|329|156|1|1|0|0200s0300c0w00z0w11c0n10i0t0080t107
Miles College|Fairfield|AL|3|138|1119|274|0|0|1|0201d0300h0310g0b02r0c00c0n10m0v10g0600i0610a0x10f
Northeast Alabama Community College|Rainsville|AL|18|-1|870|52|1|1|0|0c0080c1040n10n0600906108
Northwest Shoals Community College|Muscle Shoals|AL|9|-1|883|66|1|1|0|0200s0n10q0600606106
Oakwood University|Huntsville|AL|7|73|1104|112|0|0|1|0200l0300f0310i0m00j0m10b0n10d0x10f
Reid State Technical College|Evergreen|AL|10|-1|267|65|1|1|0|0200i0300e0310b0c0070n10f
Samford University|Birmingham|AL|1|137|4148|503|0|0|1|020130300m0310d0w0320w12l0b0340c0090c10b0m10w0n10l0t00e0t10b0x10g
Shelton State Community College|Tuscaloosa|AL|9|-1|1635|136|1|1|0|020140300f0310d0c0080c1070n10m0600a061080g10d
Snead State Community College|Boaz|AL|18|-1|934|130|1|1|0|020100300f0310d0c00b0c1040n10p0t1080x10i
Southern Union State Community College|Wadley|AL|9|-1|2536|216|1|1|0|020140300j0310i0c0070c1070m0140m10t0n10p06007061070x10h
Spring Hill College|Mobile|AL|4|138|757|339|0|0|1|0201t0300f0310e0w00u0w10v0c00e0c10a0m00s0m10t0n10l0t00g0t10c0x10o0410u
Stillman College|Tuscaloosa|AL|7|73|632|161|0|0|1|020190300f0310j0n10j0v00f0v10706009061060x10e0500705105
Talladega College|Talladega|AL|7|73|695|224|0|0|1|020140300c0310g0w0150w10v0c0040m00g0m10e0n10f0x00f0x10k
The University of Alabama|Tuscaloosa|AL|0|132|30973|828|1|0|2|0201d0300k0310u0w0430w13g0b03o0c00a0c1080d10j0j1370m1130n10l0q0140q1100t0060t10a0x10m
Troy University|Troy|AL|0|143|7012|486|1|0|3|0201b0300i0310d0w01o0w12x0b03l0c0090c1090m10v0n10t0t00a0t1070x10j
Tuskegee University|Tuskegee|AL|3|138|2555|417|0|0|1|020160300g0310h0b03z0n10q0t00d0t10c0u00t0u10i0v00y0v10k0600d0610c0x10m
United States Sports University|Daphne|AL|14|-1|174|113|0|0|0|0200t0m00x0m10b0n10o0v00e0v102
University of Alabama at Birmingham|Birmingham|AL|0|6|9535|470|1|0|3|020190300g0310f0w12m0b03c0c00a0c10a0m00t0m10x0n10r0t0070t1080x10i0410k0510c
University of Alabama in Huntsville|Huntsville|AL|4|70|5670|552|1|0|3|020180300j0310g0w04x0w12u0f01i0f10y0m00z0m10v0n10k0x10k
University of Mobile|Mobile|AL|7|126|1245|399|0|0|1|0200x0300e0310n0c00b0c1080m00y0m10y0n10x0t00f0t10a0u0080u10e0v00s0v10f0600i061080x10r0410q0500f0510c
University of Montevallo|Montevallo|AL|4|70|2019|656|1|0|1|0201b0300i0310g0w03l0w12j0c00c0c1070f01z0f10s0m0120m10w0n10o0p00f0p10j0t00f0t1090x10j100150g10p
University of North Alabama|Florence|AL|1|16|4970|358|1|0|2|020140300f0310f0b03i0c0090c1080m1100n10q0t0080t1090600e0610e0x10k0410i
University of South Alabama|Mobile|AL|0|143|7790|503|1|0|2|020140300e0310f0b03e0c00a0c10a0m10q0n10q0t0050t1070u01g0u1150v01f0v1150600a0610e0x10j
University of West Alabama|Livingston|AL|3|70|2407|384|1|0|2|020170300f0310f0w00r0w10l0b0380m00p0m10p0n10n0t00a0t10a0x10g0i00i0i10k
Arkansas Baptist College|Little Rock|AR|7|36|300|193|0|0|1|0200g0300u0310f0b03c0v0080v104
Arkansas State University|Jonesboro|AR|0|133|5520|444|1|0|2|020160300g0310c0w01w0w11x0b0490c0080c1080m10v0t1080x10i0510b
Arkansas State University Mid-South|West Memphis|AR|10|-1|184|63|1|1|0|020130300e0310a
Arkansas State University Three Rivers|Malvern|AR|10|-1|401|51|1|1|0|020130n10c
Arkansas State University-Mountain Home|Mountain Home|AR|10|-1|465|51|1|1|0|020120n10d
Arkansas State University-Newport|Newport|AR|10|-1|666|30|1|1|0|0300f0n10f
Arkansas Tech University|Russellville|AR|3|64|4485|330|1|0|2|0201d0300o0310g0w10v0b03q0c00d0c1050n10u0t10a0x10i
Central Baptist College|Conway|AR|7|3|449|201|0|0|2|0200y0300f0310b0c0070c1040m0100m10g0n10r0u0060v0060v10406006061060x10f10008
Champion Christian College|Hot Springs|AR|16|-1|135|127|0|0|0|0201c030100310i0w0020m00f0x108
Cossatot Community College of the University of Arkansas|De Queen|AR|10|-1|355|68|1|1|0|0300f0310b0m00g0m10b
Crowley's Ridge College|Paragould|AR|7|3|158|126|0|0|1|020140300l0310f0c0040n10n06007061040x10c
Ecclesia College|Springdale|AR|15|-1|95|92|0|0|1|020170300b0310b0m00g0n10b
Harding University|Searcy|AR|3|64|3206|478|0|0|1|0201a0300f0310e0w01z0w11i0b0410c00a0c1070m00s0m10u0n10k0t00c0t1090x10h
Henderson State University|Arkadelphia|AR|3|64|1328|390|1|0|1|0201k0300h0310e0b0430c00a0c1060n10u0p00z0p10j0t1080610a0x112
Hendrix College|Conway|AR|5|134|1093|489|0|0|1|0201o0300m0310i0b02u0c00f0c1040f00k0f10i0m0190m1110n10k0q00k0q10d0t00g0t1080v00f0v10b06006061050x10l0410d
John Brown University|Siloam Springs|AR|7|128|1400|280|0|0|1|0300e0310b0w01p0w1240m0160m10o0t00d0t10a0x10t
Lyon College|Batesville|AR|5|141|641|464|0|0|1|0201g0300p0310n0b0350c00c0c1050m0190m10o0n10u0u00p0u10e0v00p0v10g0600b061070x10l1000810108
National Park College|Hot Springs National Park|AR|10|-1|1240|159|1|1|0|0201j0300h0310e0w0090w1040m00t0m10c0n10j
North Arkansas College|Harrison|AR|10|-1|746|87|1|1|0|0200z0300g0310d0c0060c1010n10g
NorthWest Arkansas Community College|Bentonville|AR|10|-1|1746|33|1|1|0|0w00j0w10e
Ouachita Baptist University|Arkadelphia|AR|3|64|1580|622|0|0|1|0200z0300f0310f0b03h0m00s0m10x0n10t0q00z0q10l0t0080t10b0u11o0v00p0v11t0600t061110x10k1000v
Philander Smith University|Little Rock|AR|7|73|633|161|0|0|1|0200y0300d0310d0u00f0u10d0v00f0v10d0600g0610d0x10g
Phillips Community College of the University of Arkansas|Helena|AR|10|-1|409|20|1|1|0|0300d03107
Shorter College|N Little Rock|AR|10|-1|270|22|0|1|0|0300b0310b
South Arkansas College|El Dorado|AR|10|64|390|75|1|1|0|0201e0300d0310b0t101
Southeast Arkansas College|Pine Bluff|AR|10|-1|671|93|1|1|0|020170300l0310f0c0020n10c
Southern Arkansas University Main Campus|Magnolia|AR|3|64|2590|497|1|0|1|0201k0300g0310h0w0210w11k0b0450c00b0c1090n10z0t00a0t1090x10k0i00c0i10o
Southern Arkansas University Tech|Camden|AR|10|-1|440|86|1|1|0|020110300h0310g0n10g
University of Arkansas|Fayetteville|AR|0|133|26292|597|1|0|2|020170300f0310e0w0320w13m0b03j0c00a0c1090d10k0m1110n10m0q10p0t0080t1090x10i
University of Arkansas Community College Rich Mountain|Mena|AR|10|-1|402|155|1|1|0|0201g0w00h0w10g0m00w0m10f0n10n
University of Arkansas at Little Rock|Little Rock|AR|2|113|3089|369|1|0|3|020170300f0310c0w02a0w12e0c00a0c1070m10p0q10v0x10f10017
University of Arkansas at Monticello|Monticello|AR|3|64|1610|279|1|0|2|020150300g0310c0b03r0c00a0c1080n10q06006061090x10g
University of Arkansas at Pine Bluff|Pine Bluff|AR|1|140|1635|330|1|0|1|020130300f0310c0w01b0w1180b0320c0090m10d0n10o0x10h
University of Arkansas-Fort Smith|Fort Smith|AR|4|86|3195|144|1|0|3|020130300i0310f0c00a0c1080t0070t1060600c0610b0x10i
University of Central Arkansas|Conway|AR|1|16|6878|678|1|0|2|020180300i0310c0w03g0w12t0b04l0c00e0c1080m0180m1120n10s0t1080x10l0g1110410g
University of the Ozarks|Clarksville|AR|6|136|759|298|0|0|1|020150300m0310f0w00g0w10i0m00t0m10o0n10p0q10f0p00b0t00e0t109100110g00h0g105
Williams Baptist University|Walnut Ridge|AR|7|3|473|286|0|0|1|0201f0300w0310s0w00n0w10u0c00b0c1040m0160m10k0n10m0x10e10009
Arizona Christian University|Glendale|AZ|7|63|1098|610|0|0|2|0200y0300k0310n0w02p0w11r0b02d0c00j0c10d0m0120m1130n10q0p00b0p10f0t00e0t10b0x00k0x10i100140g10d0410b
Arizona State University Campus Immersion|Tempe|AZ|0|-1|60277|712|1|0|0|020150300f0310s0w0290w12c0b03f0c0070c1050d10i0e00t0f10w0m10v0n10k0q0110q1110t00b0t1060x10o0y10i1000w0g10d0410k
Arizona Western College|Yuma|AZ|9|-1|1966|150|1|1|0|0200w0300f0310b0m00u0m10o0n10p0x10d
Central Arizona College|Coolidge|AZ|9|-1|1368|229|1|1|0|02016030080310g0w0160w10s0n10g0x10e0i00u0i10x
Chandler-Gilbert Community College|Chandler|AZ|10|-1|1933|158|1|1|0|020170300n0310e0c0060c1010m00m0m10j0n10j0x10b
Cochise County Community College District|Sierra Vista|AZ|9|-1|1452|106|1|1|0|0200p0300e0310d0m10s0i00g0i10a
Coconino Community College|Flagstaff|AZ|10|-1|799|25|1|1|0|0600e0610b
Community Christian College|Quartzsite|AZ|9|-1|385|139|0|1|0|0200s0300f0310a0b01w0m00i
Dine College|Tsaile|AZ|18|-1|641|26|1|0|3|060030610100004001050i0070i106
Eastern Arizona College|Thatcher|AZ|9|-1|1289|169|1|1|0|0200x0300d0310d0c0080m00t0m10t0n10t0x10f
Embry-Riddle Aeronautical University-Prescott|Prescott|AZ|8|-1|3056|249|0|0|2|020150300e0310c0w00m0w10i0c0090c1080m00y0m10y0n10j0x10g1000m
Estrella Mountain Community College|Avondale|AZ|9|-1|1446|13|1|1|0|0c0050600306105
GateWay Community College|Phoenix|AZ|10|-1|1094|80|1|1|0|020150m00l0m10i
Glendale Community College|Glendale|AZ|10|-1|3799|282|1|1|0|020160300h0310j0c0050m0110m10s0n10k0t0050t1070u00s0u10b0v00s0v10b06008061040x10c
Grand Canyon University|Phoenix|AZ|2|154|25165|572|0|0|3|020190300g0310f0w0420w12x0c00b0c1090m0100m10x0n10q0q00r0q10s0t00a0t1070x00m0x10h0410j
Justice University|Chandler|AZ|15|-1|110|87|0|0|0|030110m00k0m10f0x10f
Mesa Community College|Mesa|AZ|10|-1|4472|326|1|1|0|020100300f0310g0c0090c1050m00z0m10n0n10d0t0070t1060u00w0u10j0v00y0v10l0600h061070x10g0410f
Mohave Community College|Kingman|AZ|9|-1|749|48|1|1|0|0m00o0m10o
Northern Arizona University|Flagstaff|AZ|1|25|20040|494|1|0|2|0300e0310d0w03t0w12y0b03c0c1070m1120q10q0t00a0t1070x10g
Ottawa University-Surprise|Surprise|AZ|7|63|777|777|0|0|0|020270300z0310x0b0500c00u0c1050m01h0m11a0n10q0p00i0p1040t00e0t1090u00c0u1030v00d0v10406004061040x00p0x1190y00f0y10e0g0060410o05004051030z00d0z109
Paradise Valley Community College|Phoenix|AZ|18|-1|1635|190|1|1|0|020110c00c0c1030m00v0m10j0n10h0t0070t1020v00n0v10l060070610b
Phoenix College|Phoenix|AZ|10|-1|2388|153|1|1|0|0200s0300f0310f0m00p0m10r0n10s0x10f
Pima Community College|Tucson|AZ|10|-1|3517|392|1|1|0|020160300j0310h0w03q0w1250m0100m10t0n10p0x10d
Scottsdale Community College|Scottsdale|AZ|10|-1|1508|157|1|1|0|020120300h0310d0m00p0m10s0n10l0x10f
South Mountain Community College|Phoenix|AZ|10|-1|1394|141|1|1|0|0200z0300g0310a0c00b0c1030m00o0n10p0x10h
Tohono O'odham Community College|Sells|AZ|10|-1|287|2|1|1|0|0600106101
University of Arizona|Tucson|AZ|0|17|35513|611|1|0|3|020140300k0310f0w0270w12z0b0350c00a0c1080d10k0m10y0n10m0q0100q10y0t00d0t10b0x10h0g10e0410i
Yavapai College|Prescott|AZ|9|-1|1544|155|1|1|0|020120300e0310f0m00q0m10q0n10k0x10g
Allan Hancock College|Santa Maria|CA|12|-1|3179|287|1|1|0|0200w0300f0310f0b01z0c0070c1050m00x0m10n0n10d0p0080p1080v00g0v10a06007061080x10g
American River College|Sacramento|CA|12|-1|5052|529|1|1|0|020110300f0310g0b03t0m00v0m10n0n10e0q00z0q10n0t00e0t1080v01a0v10t0600f061090x10h0y00l0y10j0410k
Antelope Valley Community College District|Lancaster|CA|12|-1|4047|313|1|1|0|0201g0300i0310b0b0210c0090c1050m01d0m10p0n10e0t1090v00a0v10306005061010x00e0x10f
Azusa Pacific University|Azusa|CA|4|116|2443|418|0|0|1|0201b0300h0310d0w02h0w11u0d10q0m0110m10u0n10i0q10r0t00b0t1070x10e0y10g
Bakersfield College|Bakersfield|CA|12|-1|6220|443|1|1|0|020100300g0310f0b02j0c00c0c1040m0130m10o0n10g0p0080p10h0t00b0t10b0v00u0v10f0600g061090x10j1000q1010b0410h
Barstow Community College|Barstow|CA|12|-1|1260|47|1|1|0|0200o0300f03108
Bethesda University|Anaheim|CA|15|-1|183|103|0|0|3|020160300o0310e0m00n
Biola University|La Mirada|CA|4|116|3178|396|0|0|1|020160300h0310e0w01f0w10y0c10d0m00x0m10z0n10k0q00n0q10q0t0090t1090x10k0y00q0y10o
Butte College|Oroville|CA|12|-1|4938|258|1|1|0|0200z0300d031070b0230m00p0m10i0n10f0v00q0v1070600d061080x10g
Cabrillo College|Aptos|CA|12|-1|2786|236|1|1|0|0200y0300g0310b0b01f0m00v0m10h0n10i0p0050p1030t0050t1070x10d0y00b0410e
California Baptist University|Riverside|CA|2|154|7455|448|0|0|2|020120300f0310d0c00a0c1080m00u0m1130n10s0q00q0q10r0v00n0v10l0600h0610i0x10j0y00o0y10u1000t0g10x
California Institute of Technology|Pasadena|CA|6|135|987|306|0|0|1|0200n0300e0310c0m00v0m10p0q00p0q10p0t0080t10d0v00z0v10r0600g0610c0x10c0y00e0y10e
California Lutheran University|Thousand Oaks|CA|5|135|2248|615|0|0|2|020180300k0310k0b03v0c00e0c10a0f10f0m0150m1110n10r0p00m0p10o0t00e0t10d0v00s0v10x0600b0610c0x00l0x10n0y00s0y10j
California Polytechnic State University-San Luis Obispo|San Luis Obispo|CA|1|35|21230|786|1|0|2|020130300l0310u0w02q0w13u0b0410c00b0c1070m0120m11a0n10n0p00w0p10t0t00b0t10c0x10r1000z04118
California State Polytechnic University-Humboldt|Arcata|CA|4|-1|4920|337|1|0|2|0300f0310f0j10w0m00y0m10w0n10n0v01o0v10t0600n0610g0x10k1000r0g10b
California State Polytechnic University-Pomona|Pomona|CA|4|-1|22034|359|1|0|3|0200z0300h0310e0w0200w13n0m00y0m10z0x10l
California State University Maritime Academy|Vallejo|CA|7|39|776|237|1|0|1|0300h0310d0c00a0c1060j00f0j1020m00v0m10c0600d061060y00j0y10g0g00y0g10d
California State University-Bakersfield|Bakersfield|CA|2|35|7160|380|1|0|3|020140300f0310e0w1260c1090m00s0m1130n10s0q00p0q10k0v00k0x10h1000r0410k
California State University-Chico|Chico|CA|4|-1|12386|339|1|0|3|020180300f0310c0c00c0c10a0m0140m10u0n10n0v0190v10z0600s0610q0x10j
California State University-Dominguez Hills|Carson|CA|4|-1|9633|239|1|0|3|020160300g0310h0c00c0m0140m1100n10p0u10e0v10e0x10n
California State University-East Bay|Hayward|CA|4|-1|7579|279|1|0|3|020120300h0310d0w0110w1100c0090c1080m00w0m10s0n10o0p10k0x10h
California State University-Fresno|Fresno|CA|0|96|18225|517|1|0|3|020110300i0310u0w00v0w12o0b0340c0080c1070m10u0n10t0q10t0t1090x10h0y10r08111
California State University-Fullerton|Fullerton|CA|2|35|31693|482|1|0|3|020140300f0310c0w02k0w1490c00a0c1080m00q0m10v0n10m0t1080x10f0y00m0y10s
California State University-Long Beach|Long Beach|CA|2|35|30695|451|1|0|3|020140300f0310m0w0270w12l0c00b0c1070m10o0n10q0t1070x00o0x10q0y00s0y10p0410o
California State University-Los Angeles|Los Angeles|CA|4|29|16113|380|1|0|3|020180300g0310g0c1080m0100m1110t1080u0120u10x0v0120v1120600d0610c0x10m0410l
California State University-Monterey Bay|Seaside|CA|4|-1|6088|316|1|0|1|0201s0300g0310f0w00r0w10y0c00b0c1060m00u0m10y0n1100x10i0y10p
California State University-Northridge|Northridge|CA|2|35|27574|407|1|0|3|0200r0300j0310d0w02n0w11t0c0070c1060m00r0m10n0n10s0t10e0x00o0x10i0y10k0410l
California State University-Sacramento|Sacramento|CA|1|25|22850|628|1|0|3|020180300e0310f0w02e0w12l0b04b0c0080c1070d10k0j1180m0110m10u0n10q0t0090t1080x10g0410g
California State University-San Bernardino|San Bernardino|CA|4|-1|12518|239|1|0|3|020100300g0310e0c0090m00y0m10z0n10k0v1150610h0x10h
California State University-San Marcos|San Marcos|CA|4|-1|12447|398|1|0|3|020130300g0310i0w01s0w13s0c00a0c10a0m00t0m10w0n10q0x10i
California State University-Stanislaus|Turlock|CA|4|-1|6718|310|1|0|3|0200y0300h0310b0w01h0w11u0c00b0m00w0m1110n10h0t1090x10n
Canada College|Redwood City|CA|12|-1|806|98|1|1|0|020120300c0m00p0m10g0t107
Cerritos College|Norwalk|CA|12|-1|8509|603|1|1|0|020110300i0310c0b0370m0120m10p0n10j0p00l0p10e0v01k0v10x0600q0610a0x10l0y00m0y10e1001n101140410n
Cerro Coso Community College|Ridgecrest|CA|12|-1|658|114|1|1|0|0201c0300e0310g0n10f06006061030x10c
Chabot College|Hayward|CA|12|-1|3720|340|1|1|0|0201a0300h0310e0b02d0m0130m10n0n10f0q00a0q1050t0070t1070v00s0v10c06006061011000p
Chaffey College|Rancho Cucamonga|CA|12|-1|6886|383|1|1|0|020170300n0310j0b03a0m00w0m10p0n10m0p00l0p1080600f061070x10j0y00k0y10b
Chapman University|Orange|CA|5|135|7242|714|0|0|2|020100300k0310g0b0320c0080c1070f10l0m00z0m10w0n10u0q0130q1170t00f0t10f0u01i0u1120v01i0v1120600e0610e0x10m0y00r0y10q
Citrus College|Glendora|CA|12|-1|3989|364|1|1|0|020140300h0310c0b02y0c00d0c1070m0140m10l0n10n0p0070p10b0600d061040x10h0y00e0y10j
City College of San Francisco|San Francisco|CA|12|-1|5149|242|1|1|0|0200p0300g0310d0b01v0m00s0m10q0p10h0t10b0x10c0y10h0110a
Claremont McKenna College|Claremont|CA|5|-1|1381|705|0|0|1|020180300i0310d0b02b0c0080c10d0f10z0m00w0m10q0n10n0q00z0q10z0t00b0t10c0u01g0u11f0v01g0v11f0600o0610p0x10k0y00m0y10k
Clovis Community College|Fresno|CA|12|-1|2136|149|1|1|0|0m00r0m10m0q0090q1070v00o0v10l0600g0610n
Coalinga College|Coalinga|CA|12|-1|536|145|1|1|0|0200z0300f0b01l0n10g0x10e
College of Alameda|Alameda|CA|12|-1|678|16|1|1|0|0300g
College of Marin|Kentfield|CA|12|-1|1243|145|1|1|0|020110300h0310g0m00s0m10f0q0040q1080y10a0410a
College of San Mateo|San Mateo|CA|12|-1|2140|287|1|1|0|0200y0300g0310c0b0280n10n0p00g0p10b0v00s0v10b06005061030x10e0y00d0y10c04109
College of the Canyons|Santa Clarita|CA|12|-1|5350|347|1|1|0|020150300g0310b0b0260c00f0c1090m0180m10l0n10g0p0090p1020t1090v00t0v10e06009061090x10f
College of the Desert|Palm Desert|CA|12|-1|4086|251|1|1|0|020170300g0310a0b01e0c0080c1020m00w0m10r0n10f0t0060t10706005061020x10g0410c
College of the Redwoods|Eureka|CA|12|-1|1517|252|1|1|0|0200v0300e0310a0b02j0m00j0m10e0n10a0v00c0v10d06006061080x1091000c10103
College of the Sequoias|Visalia|CA|12|-1|5373|387|1|1|0|0200z0300b0310d0b0230m00r0m10q0n10d0q00l0q10f0t00d0t10b0v01b0v10q0600f061080x10f0810g
College of the Siskiyous|Weed|CA|12|-1|618|234|1|1|0|0200z0300n031080b01y0m00m0m10k0n10f0v00g0x10e0410b
Columbia College|Sonora|CA|12|-1|696|26|1|1|0|0300e0x10c
Compton College|Compton|CA|12|-1|1043|239|1|1|0|0201a0300f031090b01d0m00s0m10n0n10c0v0080v1050600j061040x10d01108
Concordia University-Irvine|Irvine|CA|4|116|1506|660|0|0|1|020150300g0310e0w02i0w12y0f01h0f10p0m00u0m10s0n10n0q10u0p00p0t00b0t1080x00s0x10n0y00o0y10k0g1170410m
Contra Costa College|San Pablo|CA|12|-1|1761|127|1|1|0|0200v0300k0310a0m00u0m10f0x10l
Copper Mountain Community College|Joshua Tree|CA|12|-1|385|31|1|1|0|0300e0310a0x107
Cosumnes River College|Sacramento|CA|12|-1|3515|200|1|1|0|0200w0300h0310h0m0100m10r0n10n0p0080p1020x10k0410i
Crafton Hills College|Yucaipa|CA|12|-1|1689|63|1|1|0|0p0070p10c0600a061090y00b0y10e
Cuesta College|San Luis Obispo|CA|12|-1|2837|265|1|1|0|0200r0300f0310a0m10j0n10e0p00r0p10c0v00i0v10g06006061060x10e0y00x0y10d1000m0410d
Cuyamaca College|El Cajon|CA|12|-1|1942|176|1|1|0|0300e0310c0c00b0c1060m00z0m10l0v00v0v10f0600g061010x10e
Cypress College|Cypress|CA|12|-1|5777|254|1|1|3|020180300n0310j0c00d0m00x0m10t0n10i0q00d0q1060x10e0y00h0y10d0410c
De Anza College|Cupertino|CA|12|-1|8172|316|1|1|0|0200v0300c0b01q0m00u0m10j0q00s0q10k0v00u0v10i0600e0610a0x10g0110d0410d
Diablo Valley College|Pleasant Hill|CA|12|-1|6234|354|1|1|0|020120300h031090b02k0m10i0n10a0p00u0p10k0t0050t1060v0110v10b06007061070x10c0y00f0y10k
Dominican University of California|San Rafael|CA|4|116|1002|279|0|0|2|0300g0310e0w00e0w10k0c0060c1070f01d0f10s0m0120m10y0n10q0t10a0x10h
East Los Angeles College|Monterey Park|CA|12|-1|5455|405|1|1|0|0201g0300h0310d0b02l0m0100m10p0n10g0p10j0v00l0v10c0600h0610c0x10e0y10d1000j1010h01109
El Camino Community College District|Torrance|CA|12|-1|7380|483|1|1|0|0200y0300j0310f0b02x0c00b0m00x0m10q0n10m0p00i0p10c0t0070t1070v00y0v10g0600g061060x00o0x10i0y00h0y10f011070410l
Evergreen Valley College|San Jose|CA|12|-1|1936|49|1|1|0|0m00w0m10h
Feather River Community College District|Quincy|CA|12|-1|597|265|1|1|0|020130300b0b0280m00o0m10i0n10j0x10h0410h0i00d0i10r
Folsom Lake College|Folsom|CA|12|-1|2255|190|1|1|0|020180300c0310d0m00w0m10t0n10l0t0090t1060x10d0410b
Foothill College|Los Altos Hills|CA|12|-1|3849|184|1|1|0|0300g0310a0b01z0m00v0m10j0p0050p10a0t0090t10501108
Fresno City College|Fresno|CA|12|-1|6661|447|1|1|0|020170300d0310f0b02g0c0080c1030m00y0m10v0n10i0q10i0t00d0t1090v00m0v10806003061060x10i0y10h10016101090110b0410i
Fresno Pacific University|Fresno|CA|4|116|943|373|0|0|3|0201g0300i0310f0w01a0w1170m0160m10u0p00q0p10n0t00d0t1080x10g0y00j0y10m
Fullerton College|Fullerton|CA|12|-1|7203|429|1|1|0|0201e0300e0310f0b03f0c10b0m0160m10e0n10o0p1070t00a0t10a0v00k0v10b06008061080x00j0x1090y00b0y10f04108
Gavilan College|Gilroy|CA|12|-1|1752|177|1|1|0|020120300g031090b01c0m00q0m10i0x10a0410c
Glendale Community College|Glendale|CA|12|-1|6045|420|1|1|0|0201a0300i0310l0b0340c00c0m0140m10q0n10j0t00c0t10b0v0120v10a0600c061090x10k0410e
Golden West College|Huntington Beach|CA|12|-1|2847|408|1|1|0|0201e0b0300m0110m10r0n10j0p00m0p1080v00d0v10d06006061040x00r0x10f0y00w0y10d0410e
Grossmont College|El Cajon|CA|12|-1|4503|281|1|1|0|0200z0300g0310b0b01u0m10i0n10c0p00j0p10f0t10a0x00f0x10i0y00i0y10e0410e
Hartnell College|Salinas|CA|12|-1|3824|364|1|1|0|020130300g0310e0b01m0m00u0m10q0n10i0q0060q10d0v01j0v10m0600q0610b0x10i0410c
Hope International University|Fullerton|CA|7|63|500|461|0|0|2|020200300r0310l0w00e0w1060c0090c1060m01d0m1100n10q0t00d0t1090x00p0x10k1000a0g12w0410e
Imperial Valley College|Imperial|CA|12|-1|3512|140|1|1|0|0200l0300e0310f0m00n0m10j0n10b0t0090t10b061060x10b
Irvine Valley College|Irvine|CA|12|-1|4840|218|1|1|0|0200u0300n0310i0m00y0m10p0t00d0x00o0x10j0g10i0410e
La Sierra University|Riverside|CA|8|38|1064|251|0|0|2|0201h0300l0310o0m00w0m10w0n1150v0010v10106006061070x10x
Lake Tahoe Community College|South Lake Tahoe|CA|12|-1|722|64|1|1|0|0m00s0m10m0v0050v1020600506102
Laney College|Oakland|CA|12|-1|1607|157|1|1|0|0200v0310a0b02c0p1090v10b061030y109
Las Positas College|Livermore|CA|12|-1|3054|140|1|1|0|0300g0310c0m00s0m10j0q0090q10d0x10d0y00d0y10h
Lassen Community College|Susanville|CA|12|-1|472|161|1|1|0|020150300e0310f0n10i0x10g1000j101070410g0i0040i10b
Lemoore College|Lemoore|CA|12|-1|1415|119|1|1|0|0300g0310b0m00o0m10l0x10d1000y
Life Pacific University|San Dimas|CA|7|63|375|115|0|0|1|0300g0310j0m00t0m10i0x10i0410f
Long Beach City College|Long Beach|CA|12|-1|9131|499|1|1|0|0200y0300g0310c0b02t0m00v0m10p0n10n0q00t0q10n0v0180v10r0600n061080x00p0x10k0y00m0y10j0410h
Los Angeles City College|Los Angeles|CA|12|-1|2930|81|1|1|0|0300f0m00z0m10l0x10a
Los Angeles Harbor College|Wilmington|CA|12|-1|1468|171|1|1|0|0200r0300f0310a0m00s0m10k0n10p0600m0610c0x10c
Los Angeles Mission College|Sylmar|CA|12|-1|1809|158|1|1|0|0201f0310e0m00x0n10e0t108060080610c0x10i
Los Angeles Pierce College|Woodland Hills|CA|12|-1|4643|223|1|1|0|020100300i0b01y0m00p0m10o0p00e0p1070x00f0x10e
Los Angeles Southwest College|Los Angeles|CA|12|-1|558|86|1|1|0|0300i0310c0b01k
Los Angeles Trade Technical College|Los Angeles|CA|12|-1|3122|29|1|1|0|0300g0310d
Los Angeles Valley College|Valley Glen|CA|12|-1|3538|253|1|1|0|0200z0300o0310e0b0290m10k0n10f0q00d0q10h0y00l0y10d
Los Medanos College|Pittsburg|CA|12|-1|2886|163|1|1|0|0201a0300f0310d0b01o0m10h0x10c
Loyola Marymount University|Los Angeles|CA|2|153|6964|296|0|0|1|020150300f0310f0c00b0m0100m10z0n10k0t00b0t10a0610d0x10m0y00p0y10p0410h
Madera Community College|Madera|CA|12|-1|786|29|1|1|0|0m10k0600606103
Mendocino College|Ukiah|CA|12|-1|890|135|1|1|0|0200r0300h031090m00s0m10h0n10f06007061060x109
Menlo College|Atherton|CA|3|116|731|330|0|0|1|0201b0300f0310i0c00h0c10b0m0110m10t0n10s0t00d0t1080x00m0x10i1000z1010w
Merced College|Merced|CA|12|-1|4904|287|1|1|0|0200v0300g0310f0b01r0m00z0m10o0n10e0q0090q10j0v00e0v1040x10d0y00e0y10g
Merritt College|Oakland|CA|12|-1|957|92|1|1|0|0300f0310a0w00l0w1060m00n0m10h
MiraCosta College|Oceanside|CA|12|-1|4412|114|1|1|0|0300h0310c0m00z0m10l0x10e0410f
Mission College|Santa Clara|CA|12|-1|1561|21|1|1|0|0310a0110b
Modesto Junior College|Modesto|CA|12|-1|5808|426|1|1|0|020130300c0310c0b01y0c0090c1060m00w0m10r0n10j0p00g0p1090t00b0t1070v01c0v10t0600e061090x10b0y00c0y10d1000l
Monterey Peninsula College|Monterey|CA|12|-1|2186|251|1|1|0|0200z0300i0b01w0m00w0n10c0v00p0v10h06006061080x10h0410d
Moorpark College|Moorpark|CA|12|-1|4462|379|1|1|0|0200v0300o0310d0b0240c1060m00x0m10j0n10d0v01a0v10k0600i0610a0x00l0x10f1000h101060410b
Mt San Antonio College|Walnut|CA|12|-1|9843|674|1|1|0|0200y0300h0310f0b02i0c0080c1060m00v0m10s0n10n0q00n0q10l0t0090t10b0v02x0v118060140610g0x10k0y0100y10m100121010k0410h
Mt San Jacinto Community College District|San Jacinto|CA|12|-1|6323|245|1|1|0|0200q0300g0310a0b02c0c0080c1040m10l0n10p0t00a0t1070x10h0410h
Napa Valley College|Napa|CA|12|-1|1636|117|1|1|0|0200t0300e031090c0070c1050m00q0m10e0x10d
Norco College|Norco|CA|12|-1|2053|52|1|1|0|0m00s0m10o
Occidental College|Los Angeles|CA|6|135|1857|414|0|0|1|020180300k0310g0w01g0w11f0c00b0c10b0f10l0m00u0m10u0n10h0q00i0q10e0t00d0t1090x10h0y00m0y10i
Ohlone College|Fremont|CA|12|-1|2957|198|1|1|0|0200t0300g0310a0m00n0m10j0n10i0p00e0p1080t00b0t1060x10e0y0090y10e01107
Orange Coast College|Costa Mesa|CA|12|-1|6076|681|1|1|0|020170300o0310g0b0230c00e0c10a0j02l0j11h0m0110m10o0n10n0q00o0q10o0t00b0t10g0v00z0v10o0600h061060x00u0x10j0y00n0y10n0410h
Oxnard College|Oxnard|CA|12|-1|1710|151|1|1|0|020120300f0310a0m00y0m10n0n10e0600906108
Pacific Union College|Angwin|CA|8|39|702|136|0|0|1|0300s0310m0m00i0m10g0600a061090x00i0x10f
Palo Verde College|Blythe|CA|12|-1|644|21|1|1|0|0300d03108
Palomar College|San Marcos|CA|12|-1|6319|416|1|1|0|020160300g0310e0b02s0m00q0m10p0n10p0p0080p1080v10a0x00o0x10k0y00n0y10e1000u1010f0410g
Pasadena City College|Pasadena|CA|12|-1|8670|334|1|1|0|0200w0300c0310e0b02m0m00u0m10q0n10f0p0090p10a0v00k0v10f0600a061080x10h0y10c0110a
Pepperdine University|Malibu|CA|2|153|3390|390|0|0|1|020140300h0310k0w12f0c0080c1080m10v0q10y0t00b0t1080v00h0600i0x00r0x10l0y00t0410e
Pitzer College|Claremont|CA|5|-1|1195|583|0|0|1|020120300g0310f0b02p0c00b0c1090f10v0m00w0m10v0n10h0q00q0q1110t00d0t10c0v0190v1110600k0610l0x10j0y00t0y10r
Point Loma Nazarene University|San Diego|CA|4|116|2759|228|0|0|1|0200w0300g0310h0w11l0c1090m00u0m10w0t00a0t1070x10i
Pomona College|Claremont|CA|5|-1|1659|583|0|0|1|020120300g0310f0b02p0c00b0c1090f10v0m00w0m10v0n10h0q00q0q1110t00d0t10c0v0190v1110600k0610l0x10j0y00t0y10r
Porterville College|Porterville|CA|12|-1|1187|170|1|1|0|020190300h0310f0m10c0n10f0t00b0t10a0v00a0v10706008061080x10c
Reedley College|Reedley|CA|12|-1|1866|268|1|1|0|0200z0300h0310d0b02r0c00f0c1070m10r0n10g0t0080t1060x10b0810e
Rio Hondo College|Whittier|CA|12|-1|3920|207|1|1|3|020110300i0310f0m00v0m10g0n10c0p0090p1040t1080x10e0y00e0y1091000k
Riverside City College|Riverside|CA|12|-1|5644|504|1|1|0|020150300f0310a0b02z0c0090n10i0q00n0q10n0t0090t10d0v02e0v10z0600z0610c0x10k0y00f0y10n0410a
Sacramento City College|Sacramento|CA|12|-1|4535|346|1|1|0|020150300f0310b0b0200c1070m10n0n10k0p00a0p1060t1070v00j0v10h0600b061060x10h100121010e0410c
Saddleback College|Mission Viejo|CA|12|-1|6058|374|1|1|0|020100300h0310d0b02j0m00w0m10v0n10e0p0090p1040t00d0t1060v00k0v10c06009061080x10e0y00m0y10e04109
Saint Mary's College of California|Moraga|CA|2|153|1847|470|0|0|1|020140300f0310f0c00b0j1150m00z0m1130n10r0t00a0t1080u00w0u10u0v00v0v10w0600y0610z0x10g0410j
San Bernardino Valley College|San Bernardino|CA|12|-1|3509|273|1|1|0|020150300f0310b0b01f0m0120m10q0n10c0v00o0v10g0600k061070x10c
San Diego City College|San Diego|CA|12|-1|1188|177|1|1|0|0200t0300d0310c0m00n0m10g0n10h0t0090t10a0600a061080x10f011050410a
San Diego Mesa College|San Diego|CA|12|-1|2812|458|1|1|0|020170300e0310b0b02v0m00y0m10o0n10n0q0080q10d0v01f0v10q0600g0610e0x00m0x10j0y00f011070410f
San Diego Miramar College|San Diego|CA|12|-1|1561|118|1|1|0|0300f0m10k0p00a0p10f0x00h0x1060y00a0y10e0410b
San Diego State University|San Diego|CA|0|98|32130|518|1|0|3|020140300h0310w0w12m0b0380c00d0c1080f10w0m00s0m10s0n10o0q10t0t0090t1080x10h0y10n
San Francisco State University|San Francisco|CA|4|42|15273|287|1|0|3|020150300g0310d0m00v0m10w0n10o0v00h0v10y0600h0610a0x10k1000w
San Joaquin Delta College|Stockton|CA|12|-1|8941|399|1|1|0|0200y0300g0310f0b01l0c00a0c1050m00r0m10p0n10k0q00b0q10i0v0160v10k06007061050x10f0y00h0y10h1000i101080410c
San Jose City College|San Jose|CA|12|-1|1738|160|1|1|0|0300e0310b0b01w0c0080n10h0v00f0v10e06001061020x10a
San Jose State University|San Jose|CA|0|96|22655|575|1|0|3|0201c0300g0310f0w0290w1260b02v0c00b0c1070d10j0m00w0m10v0n10l0q10m0t1080x10j0y00q0y10l0410h
Santa Ana College|Santa Ana|CA|12|-1|4252|310|1|1|0|020160300j0310b0b02h0m00y0m10p0n10k0v00c0v1050x10a1000g1010i04109
Santa Barbara City College|Santa Barbara|CA|12|-1|4711|356|1|1|0|020110300g0310f0b0230c0090c1050m00z0m10v0n10e0q10f0t0090t1090v00b0v10a0x00l0x10g0y10g0410c
Santa Clara University|Santa Clara|CA|2|153|6419|480|0|0|0|020150300g0310d0c00c0c10b0j0140j10r0m00t0m10z0n10m0t0090t10a0u00o0u10j0v00o0v10i0600m0610l0x10m0y00r0y10m0410g
Santa Monica College|Santa Monica|CA|12|-1|9306|407|1|1|0|0300g0310c0b02o0m0110m10r0n10g0q10f0p00d0t10e0v00v0v10h0600k061070x00h0x10f0y00p0y10c0410h
Santa Rosa Junior College|Santa Rosa|CA|12|-1|4996|400|1|1|0|020110300f0310c0b0250m0170m10s0n10f0q00e0q10e0v00p0v10j0600c061060x10h0y00e0y10c1000v10109
Santiago Canyon College|Orange|CA|12|-1|2069|119|1|1|0|0300m0m00z0m10p06002061050x00d0x10904108
Shasta College|Redding|CA|12|-1|3063|306|1|1|0|0200z0300l0310h0b02g0m00n0m10i0n10a0q0040q1050t0050t1070v00i0v1090600a061010x10h1000i
Sierra College|Rocklin|CA|12|-1|6520|420|1|1|0|020120300h0310g0b03v0c00a0c1080m10v0n10i0q00k0q10j0t1060v108061040x10e0y00c0y10f1000v0410e
Simpson University|Redding|CA|8|39|731|524|0|0|1|0201w0300u0310j0b0300c00h0c1070m00u0m10z0n1110p0040p1050v00a0v10806005061050x00g0x10j100101010l0410a
Skyline College|San Bruno|CA|12|-1|1985|190|1|1|3|020190300i0310i0m0140m10o0x10c1000i1010f
Soka University of America|Aliso Viejo|CA|8|-1|484|152|0|0|1|0c0050c1080m00o0m10n0p0080p1080u00b0u10c0v00b0v10c060070610b0x00c
Solano Community College|Fairfield|CA|12|-1|2862|142|1|1|3|0200z0300f0310b0m10o0n1090p0060p1030t00a0t1060x10c0410b
Sonoma State University|Rohnert Park|CA|4|41|4562|266|1|0|2|0201a0300f0310f0c00c0c1060m00u0m10v0n10k0u10v0v10t061090x10m
Southwestern College|Chula Vista|CA|12|-1|8059|344|1|1|0|020110300e0310e0b02q0m00y0m10s0n10k0p0080p1080t10a0v00h0v10406006061090x10g0y00a0y10b
Stanford University|Stanford|CA|0|11|7554|945|0|0|1|020120300g0310o0900c0910f0a10p0b0320c0090c1080d00l0d10i0f10w0j00u0j1190m00s0m10t0n10m0o10c0q00r0q10s0r10i0t0080t10a0u00u0u1150v00w0v1150600h0610i0x00g0x10f0y00q0y10n1000q0g10j0410o0k10d
Taft College|Taft|CA|12|-1|923|137|1|1|0|0200t0310c0c0060c1060m00z0m10k0n10f0x10e
The Master's University and Seminary|Santa Clarita|CA|7|-1|1191|393|0|0|1|020170300g0310i0w02e0w11u0c00a0c1050m00x0m10q0p00n0p10f0x00k0x10g0410g
University of California-Berkeley|Berkeley|CA|0|11|31574|1088|1|0|2|020170300m0310x0w03z0w1380a10r0b03c0c00c0c10a0d00m0d10i0f10x0j0200j11r0m0160m10x0n10n0q0140q1110t00c0t10a0x10i0y00w0y10q0g01p0410k
University of California-Davis|Davis|CA|1|35|31464|771|1|0|3|020170300g0310n0w01g0w13l0a10q0b0380c0080c1090d10i0f1120m00t0m1110n10m0q1140t0090t10c0x10k0y00t0y10r0410v08111
University of California-Irvine|Irvine|CA|2|35|29552|432|1|0|2|020140300g0310g0c0090c10a0m00s0m10x0t0090t10b0u10z0v00v0v11o0600b0610v0x00j0x10n0y00r0y10n
University of California-Los Angeles|Los Angeles|CA|0|29|32972|787|1|0|1|020140300h0310t0w02i0w12u0b03d0c00b0c1090d10j0j1230m00r0m1150n10n0q1140t0080t1080x00m0x10k0y00s0y1110410k
University of California-Merced|Merced|CA|8|40|8236|234|1|0|2|0300k0310h0m00w0m10o0v00p0v10j0600d0610b0x00k0x10e0y00m0y10h
University of California-Riverside|Riverside|CA|2|35|22095|394|1|0|2|020120300f0310g0w0260w1340c0090c1080m00u0m10s0n10o0t00a0t1070x10j
University of California-San Diego|La Jolla|CA|2|35|34114|649|1|0|2|020160300g0310g0w01o0w13c0900i0910k0c00b0j0150j11b0m00v0m10v0n10p0p00q0p10q0t00c0t10c0x00m0x10k0y00t0y10o
University of California-Santa Barbara|Santa Barbara|CA|2|35|22673|579|1|0|2|0201g0300l0310g0c00a0m0190m1130n10l0p00o0p10r0t00b0t10a0u11g0v01k0v11j0600p0610j0x00m0x10m0y00s0y10o
University of California-Santa Cruz|Santa Cruz|CA|6|47|17414|446|1|0|1|0300f0310e0w03a0w12v0c1090m00t0m10u0q00w0q10u0t00c0t10c0x00l0x10l
University of La Verne|La Verne|CA|5|135|2629|450|0|0|3|0201a0300h0310i0b0360c00a0c1090m00x0m10q0n10p0p0080p10a0v00u0v10i0600f0610d0x10m0y00h0y10j
University of Redlands|Redlands|CA|5|135|1918|593|0|0|1|0200y0300v0310p0b03x0c0090c1060f10q0m00w0m10y0n10q0p00p0p10i0t00f0t1080v0180v10x0600a0610c0x10k0y00s0y10g
University of San Diego|San Diego|CA|1|98|5584|499|0|0|2|020120300l0310g0w11f0b02r0c0090j00w0j11w0m00z0m10x0n10n0q10w0t00a0t106060080x10i
University of San Francisco|San Francisco|CA|2|42|5110|300|0|0|2|020140300f0310e0w12f0c0080c1080m00u0m10t0v00f0600e0x10h0g10b0410c
University of Southern California|Los Angeles|CA|0|29|20071|716|0|0|2|020140300h0310u0w02a0w12g0b0380c0090c1060f1120j11f0m1100q0100q10w0t0080t10b0x00m0x10n0y00q0y10p0410k
University of the Pacific|Stockton|CA|2|153|3125|350|0|0|1|020150300f0310g0c00a0m00t0m10x0n10r0p00m0p10k0t00a0t10a0v10f0610c0x10h0y0100y10p0410c
Vanguard University of Southern California|Costa Mesa|CA|4|-1|1728|434|0|0|1|0201a0300i0310m0w00n0w1150c00c0c10c0m00z0m10w0n10s0x00q0x10n1000m1010s0g11e0410g
Ventura College|Ventura|CA|12|-1|3124|462|1|1|0|020160300g0310c0b0360c00e0m10z0n10e0q00q0q10d0t00j0t10a0v0130v10h0600d061050x10k0y00j0y10i0410g
Victor Valley College|Victorville|CA|12|-1|1437|271|1|1|0|0200y0300g0310b0b0220c0090m00o0m10o0n10d0600a061070x10b1000s1010a
West Los Angeles College|Culver City|CA|12|-1|1577|231|1|1|0|0200v0300j031090b01c0m10m0v0110v10v0600c0610d0x109
West Valley College|Saratoga|CA|12|-1|2322|226|1|1|0|020120300g0m00v0m10l0n10m0p00m0p10c0t1060x10e0y00j0y10d0410c
Westcliff University|Irvine|CA|7|39|1602|365|0|0|3|02023030170310i0m0130m10z0n10n0x00r0x1090y00m1000d1010b
Westmont College|Santa Barbara|CA|4|116|1293|351|0|0|1|0201i0300e0310e0w01k0w1210c0090c1070m00t0m10x0p10l0t00c0t10c0x10h
Whittier College|Whittier|CA|6|135|745|306|0|0|1|0201k0300f0310c0w00c0w10e0f10g0m0140m10y0n10l0q00b0q10b0t00a0t1040x10k0y00j0y10b
William Jessup University|Rocklin|CA|4|-1|1162|345|0|0|1|0201l0300g0310m0w00q0w10h0c00d0c1060m00w0m10t0n10i0t00e0t10a0x10j0g11u
Woodland Community College|Woodland|CA|12|-1|763|49|1|1|0|0m00r0m10m
Yuba College|Marysville|CA|12|-1|1481|200|1|1|0|0200s0300d0310a0b01w0m00i0m10e0n10g0v00h0v1070x109
Adams State University|Alamosa|CO|3|125|915|676|1|0|1|020180300g0310c0w03s0w12a0b03m0c1070f0120m00y0m1100n10p0p00i0p10d0x10j100181010m
Colorado Christian University|Lakewood|CO|4|125|1752|341|0|0|3|020120300h0310g0w02m0w11w0c00b0c1070m00p0m10q0n10k0x10j
Colorado College|Colorado Springs|CO|6|97|1986|441|0|0|1|0300i0310f0e00q0f01a0f10m0m00p0m10o0q00t0q10q0t00g0t10b0u1130v0150v1130600n0610m0x10j
Colorado Mesa University|Grand Junction|CO|3|125|6920|996|1|0|2|0201q0300f0310n0w03s0w13x0b04r0c00c0c10b0f01j0f1120m0110m10u0n10l0q0170q1130t00b0t10a0x10j1001d101150g10c0410k
Colorado Mountain College|Glenwood Springs|CO|18|-1|1276|15|1|0|3|0l00a0l105
Colorado Northwestern Community College|Rangely|CO|9|-1|362|133|1|1|0|020170300g0310e0m00j0m10f0n1090x10c
Colorado School of Mines|Golden|CO|3|125|5931|682|1|0|2|0201d0300i0310e0b03z0c0090m00z0m10w0n10p0p00n0p10j0u01s0u1140v01s0v1120600v0610k0x10n1000z
Colorado State University Pueblo|Pueblo|CO|3|125|2486|548|1|0|2|020190300h0310d0w02q0w11h0b03r0c00a0c1070f10j0m0100m10w0n10l0p10d0t1070x10j1000n
Colorado State University-Fort Collins|Fort Collins|CO|0|-1|22979|518|1|0|2|0300f0310j0w03h0w13c0b0300c0080c1080m1100n10p0q10o0t1080x10m
Fort Lewis College|Durango|CO|3|125|2815|504|1|0|2|0300g0310k0w0380w12a0b03e0c00c0c1080f10q0m00s0m1100n10n0x10f
Lamar Community College|Lamar|CO|9|-1|297|172|1|1|0|020120300g0310h0c0050m00s0m10q0n10f0x10f0i0060i106
Metropolitan State University of Denver|Denver|CO|4|125|8462|368|1|0|3|020190300f0310e0w02k0w1260c1070m00z0m10r0n10l0t0090t1090x10g
Northeastern Junior College|Sterling|CO|9|-1|600|189|1|1|0|0200z0300d0310e0c00b0c1060m00o0m10f0n10f0x10h1000n
Otero College|La Junta|CO|9|-1|455|222|1|1|0|020160300m0310d0c0070c1030m0100m10o0n10o0x10f1000e0i00b0i10b
Regis University|Denver|CO|4|125|1853|287|0|0|3|0201k0300f0310e0f10p0m00z0m10v0n10l0u10h0v00i0v10h0600d061090x10g
Trinidad State College|Trinidad|CO|9|-1|597|211|1|1|0|0200y0300g0310f0w00i0w10h0m00p0m10i0n10k0x10c1000d1010c0410b
University of Colorado Boulder|Boulder|CO|0|17|28861|463|1|0|2|0300h0310o0w02j0w1260b03a0c00a0c1070f10w0l00e0l10e0m10s0t10b0x10j
University of Colorado Colorado Springs|Colorado Springs|CO|4|125|7131|425|1|0|3|020190300g0310d0w03i0w12h0f10u0m00x0m10u0n10r0x10g
University of Denver|Denver|CO|2|147|5750|372|0|0|2|0300f0310f0c00b0c1090d10f0e00p0f01e0f10y0l00e0l10c0m0100m10w0q00w0q10u0t00a0t1080x10f0g109
University of Northern Colorado|Greeley|CO|1|25|5138|581|1|0|2|020130300g0310r0w0320w12r0b03c0c00a0c1090m1140n10q0q10t0x10j10011
Western Colorado University|Gunnison|CO|3|125|1434|663|1|0|1|0300g0310g0w04z0w14m0b0430m1130q10y0x10h1001d
Albertus Magnus College|New Haven|CT|6|68|935|314|0|0|2|020190300i0310h0a10c0c00b0c1050e00u0e10q0f00f0f10g0m00v0m10t0n10e0p0010p10b0t0080t1090x10g
Central Connecticut State University|New Britain|CT|1|106|6551|556|1|0|2|020160300g0310e0w03e0w12x0b02t0f10u0m00r0m10r0n10t0q10t0x10e
Connecticut College|New London|CT|6|23|1935|784|0|0|1|0300i0310g0a10p0e00s0e10q0f01s0f10l0j00j0j10x0m0100m10y0o00e0o10d0q00o0q10w0t00f0t10d0u01h0u11e0v01h0v11e0600r0610w0x10f0y00j0y10c0k10f
Eastern Connecticut State University|Willimantic|CT|6|81|3262|453|1|0|1|020140300j0310g0w02c0w11u0a10l0c00d0f00w0f10q0m00u0m10r0n10j0p00i0p10q0x10g
Fairfield University|Fairfield|CT|2|84|5326|505|0|0|1|020120300i0310g0a10s0c00a0c1080f01j0f10x0j0160j11c0m00x0m10x0n10n0q00s0q10p0t00b0t10a0600a0610g0x10k
Mitchell College|New London|CT|6|68|364|179|0|0|1|020130300j0310a0c0070f00c0f10g0m00n0m10g0n10e06005061050x10d
Post University|Waterbury|CT|3|45|5415|387|0|0|3|0201c0300k0310g0b02t0c0080e00v0e10o0f00t0f10j0m0100m10j0n10f0t107060010x10d
Quinnipiac University|Hamden|CT|2|84|6404|542|0|0|1|0200w0300g0310g0w1340a10n0c10b0e00r0e10p0f01c0f10w0m00r0m10u0n10r0t00c0t10b0600c0x10e0g11v
Sacred Heart University|Fairfield|CT|1|84|6763|1409|0|0|1|020130300g0310e0w06g0w17h0900q0910c0a10q0b04a0c00f0c1090e00v0e10z0f01o0f10u0j11w0m00w0m1110n10p0q10u0t00d0t10c0x00n0x10m1001m1010u0g10z0510h08113
Southern Connecticut State University|New Haven|CT|3|108|5480|653|1|0|2|0200z0300f0310d0w0430w12t0a10l0b02z0d10x0f10s0m00v0m10u0n10o0q00r0p10n0x10i
Trinity College|Hartford|CT|5|-1|2130|846|0|0|1|0200x0300h0310h0w02o0w11z0a10s0b02w0c00c0c1090e00t0e10t0f01m0f10v0j01c0j11d0m00r0m10p0n10g0o00l0o10e0q00l0q10p0t00c0t10a0x10i1000q
University of Bridgeport|Bridgeport|CT|4|45|1247|350|0|0|2|0201c0300m0310j0w00w0w10z0d10t0f00y0f10k0m00w0m1110n10m0x10k
University of Connecticut|Storrs|CT|0|23|19476|692|1|0|1|020160300d0310e0w02b0w13c0a10o0b0350c00c0e00s0e10p0f1100j1190m00v0m10v0n10j0q10u0t1080x10i
University of Connecticut-Avery Point|Groton|CT|11|-1|427|45|1|0|1|0200p0300e03106
University of Hartford|West Hartford|CT|6|55|3948|446|0|0|1|0201k0300c0310g0c0080c1060f0140f10q0m00x0m10n0n10m0u0190u10z0v0160v10x0600i0610e0x10h
University of New Haven|West Haven|CT|3|108|4562|677|0|0|1|0200x0300h0310e0w0340w1390a10s0b0470c0080c1090f10w0m0150m10w0n10q0t10b0x10g0g10u
University of Saint Joseph|West Hartford|CT|6|68|812|318|0|0|1|0201b0300j0310h0a10q0f0160f10l0m00u0m10p0n10r0q10h0p0060t0090t10c06005061020x10d
Wesleyan University|Middletown|CT|5|99|3059|886|0|0|1|020120300j0310b0w02w0w12r0a10q0b0300c00b0c10c0e00x0e10n0f01n0f10z0j0140j1140m00v0m10r0n10k0o00b0o10g0q10u0p00j0t0080t10a0x10o1000w
Western Connecticut State University|Danbury|CT|5|81|3181|574|1|0|2|0201j0300l0310d0a10l0b03y0c00h0c10a0f01j0f10j0m0120m10u0n10u0t00a0t1090u00q0u10b0v00q0v10b06007061060x10h
Yale University|New Haven|CT|1|146|6752|1098|0|0|1|0200w0300g0310d0w03v0w13m0900i0910c0a10o0b03d0c0090c1080d10i0e00t0e10w0f01f0f1130j01p0j1190m00t0m10v0n10m0o00f0o10d0q00s0q10t0t00c0t10a0x10j0g0150k10l
American University|Washington|DC|2|117|7061|384|0|0|1|0300j0310d0w01u0w11w0a10n0f1130m00u0m10u0q00p0q10t0x10g1000q
Gallaudet University|Washington|DC|5|149|766|290|0|0|1|0300c0310h0b01t0m00n0n10e0p00a0p10e0u00i0u1030v00k0v10806008061080x00b0x10d0g11a
George Washington University|Washington|DC|2|9|10686|474|0|0|1|020140300g0310o0w00x0w11y0c0080d10j0f10y0j11i0m00t0m1100n10l0q00n0q10n0t1080x10k0y00g
Georgetown University|Washington|DC|1|22|7202|888|0|0|1|020140300g0310i0w02n0w12d0a10o0b02s0c00b0c1070f01g0f10z0j02a0j1210m00s0m10x0n10k0o10g0q0120q10u0t00b0t10a0x10h
Howard University|Washington|DC|1|88|9879|566|0|0|1|0300i0310e0w02g0w12l0b02s0c00c0c10c0f10y0m00w0m10x0n10z0q00q0q10q0t0080t10a0x10i05107
The Catholic University of America|Washington|DC|5|-1|2971|784|0|0|1|0201b0300i0310j0w0380w1270a10l0b02x0c00c0c1090f01l0f10z0j00y0j10s0m0100m10z0n10o0q00x0q1110t00b0t10b0x10h
Trinity Washington University|Washington|DC|6|57|946|60|0|0|3|031080f10e0m10g0t1090x10d
University of the District of Columbia|Washington|DC|4|58|1420|138|1|0|3|0300d0310c0f00i0f10d0m00o0t0080t1060u10e0v10g0610e
Delaware State University|Dover|DE|1|49|3870|504|1|0|1|0200p0300g0310g0w01q0w13f0b02j0c10a0f10t0m10r0n10t0t1090x10p0g1090510a0810n
Delaware Technical Community College-Terry|Dover|DE|18|-1|4275|118|1|1|0|0200v0300d031090f00o0n10h06007061040x10d
Goldey-Beacom College|Wilmington|DE|4|45|634|288|0|0|2|0201a0300k0310h0c00a0m0180m10q0n10u0t10b0v00u0v10k0600b061080x10f
University of Delaware|Newark|DE|1|49|18365|697|1|0|2|020120300f0310t0a10o0b0320c00b0c1070f01g0f1150j11o0m00t0m10s0n10o0q00v0q10y0t00d0t10b0u11c0v11d0610m0x10l
Wilmington University|New Castle|DE|4|45|2985|337|0|0|3|0201e0300h0310d0c0070f0180f10n0m0130m10q0n10l0t1070v00p0v10m0600b061090x10g05107
Atlantis University|Miami|FL|14|-1|330|171|0|0|0|0201103017031090b0160m00w0x108
Ave Maria University|Ave Maria|FL|8|145|1283|811|0|0|1|020110301k0310x0w02r0w12f0b0360c00g0c10b0f10l0m0150m11c0n10p0p00i0p10k0t00e0t10j0x11b0g01x0g10k0410g
Barry University|Miami Shores|FL|4|144|2097|434|0|0|2|0201a0300h0310j0c00m0c1090j10j0m0180m10w0n10r0p00l0p10e0t00i0t10i0v00v0v10j0600a0610f0x00j0x10k0410e
Beacon College|Leesburg|FL|14|-1|497|45|0|0|0|0300f031050c0080u0050u1050600406103
Bethune-Cookman University|Daytona Beach|FL|1|140|2668|426|0|0|1|020140300g0310f0b0390c1060n10j0t1060u01g0u10u0v01i0v10t0600e0610b0x10h
Chipola College|Marianna|FL|9|-1|768|87|1|0|3|0200r0300e0310f0n10m06109
College of Central Florida|Ocala|FL|9|17|2207|64|1|0|3|0200s0n10o0610c
Daytona State College|Daytona Beach|FL|9|-1|4440|241|1|0|3|0200w0300f0310b0c1090m00t0m10w0n10l0600e0610b0x10h0g10h
Eastern Florida State College|Melbourne|FL|9|-1|4236|195|1|0|3|0200s0300f0310f0c0080c1060m00s0m10q0n10h0t0090t1080600b061070x10h
Eckerd College|Saint Petersburg|FL|4|144|1841|236|0|0|1|020120300d0310b0c00e0c1060m00y0m10w0n10m0t0080t10a0x10g0410f0k106
Edward Waters University|Jacksonville|FL|3|138|1020|492|0|0|1|02021030150310r0w0210w11m0b03e0c1060m10q0n10l0t1080x00j0x10i
Embry-Riddle Aeronautical University-Daytona Beach|Daytona Beach|FL|4|-1|7544|679|0|0|2|0201q0300e0310e0w04s0w12n0c00f0c10b0f01h0f10t0j00z0j1110m00t0m10r0n10m0t00b0t10b0x10h0g0040g10l
Flagler College|Saint Augustine|FL|4|118|2349|542|0|0|2|020160300e0310e0w03c0w13d0c00c0c1070f01g0f11j0m00u0m10n0n10k0t0070t1070x10i
Florida Agricultural and Mechanical University|Tallahassee|FL|1|-1|6848|365|1|0|2|020100300g0310i0b0390c00b0n10l0t1060u00o0u10r0v00p0v10s061090x10i05109
Florida Atlantic University|Boca Raton|FL|0|6|17888|487|1|0|3|020130300f0310k0w1200b0370c00a0c1090m00u0m10v0n10o0q00s0q10w0t00a0t109060080x10g0410j
Florida College|Temple Terrace|FL|7|12|577|124|0|0|1|0300e0c0080c1040m00u0m10h0v00f0v1060600a061060x10e
Florida Gateway College|Lake City|FL|10|-1|942|71|1|0|3|0300e0c1070n10i06007061070g10i
Florida Gulf Coast University|Fort Myers|FL|2|16|11029|265|1|0|2|020140300h0310f0c0090c1090m00u0m10r0n10n0q10v0t00a0t10606009061080x10f0410g
Florida Institute of Technology|Melbourne|FL|4|12|3282|398|0|0|1|020130300f0310g0w01u0f01o0f10t0j00j0m00w0m10p0n10m0p00w0p10n0x10k
Florida International University|Miami|FL|17|53|26215|523|1|0|3|020140300g0310n0w00u0w13t0b0360c1080m00q0m10u0n10m0q10q0t1080x10m0410l
Florida Memorial University|Miami Gardens|FL|7|145|1143|353|0|0|1|020180300m0310g0b0310m00y0m10o0n10o0u00b0u10f0v00b0v10f0x10i0410a
Florida National University-Main Campus|Hialeah|FL|7|36|1706|392|0|0|0|020200300t0310i0m01z0m10y0n10z0t00y0t10l0v00f0v1090600b0610b0x10i0g00e
Florida SouthWestern State College|Fort Myers|FL|9|144|4216|89|1|0|3|0200s0300d0310b0n10m0x10f
Florida Southern College|Lakeland|FL|4|144|2596|589|0|0|1|020220300g0310e0w0270w11n0c00a0c10a0f0270f1190m00z0m1150n10n0p00q0p10g0t00g0t10b0x10i0410h
Florida State College at Jacksonville|Jacksonville|FL|10|-1|6468|127|1|0|3|0200s0300e0310f0n10l0600d061070x10g0410d
Florida State University|Tallahassee|FL|0|12|29271|586|1|0|3|020140300g0310c0w02f0w12u0b03g0c00a0c10c0m10q0n10l0p00w0p11b0t00a0t1090x10g0410m
Gulf Coast State College|Panama City|FL|9|-1|2064|97|1|0|3|0200q0300c0310c0n10k0610c0x10f
Hillsborough Community College|Tampa|FL|9|-1|10038|103|1|1|0|0200w0300e0310f0n10j0t1090x10e
Indian River State College|Fort Pierce|FL|9|-1|5451|125|1|0|3|0200p0300a0n10q0q00o0q10o0x10g
Jacksonville University|Jacksonville|FL|2|16|2764|518|0|0|2|0200z0300i0310f0w11w0c0090c10a0f01r0f1130j01h0j11s0m00w0m10y0n10m0600h0x10m0410h
Keiser University-Ft Lauderdale|Fort Lauderdale|FL|7|-1|11560|867|0|0|0|0201r0301o0310g0w03a0w11q0b0300c0140c10a0f0160f10o0m0210m1140n10h0q00m0q10k0t00s0t10d0x10j1000l0g00q0g119
Lake-Sumter State College|Leesburg|FL|9|-1|1708|164|1|0|3|0200y0c0060n10p0v00l0v10j0600g0610c0x10h0410e
Lynn University|Boca Raton|FL|4|144|2628|431|0|0|1|020170300e0310f0w0110w1120c00c0c1070f01b0f10w0m00w0m10w0n10l0p00u0p10o0t00g0t10c0x10j
Miami Dade College|Miami|FL|9|-1|22390|159|1|0|3|0200w0300f0310f0m00t0m10o0n10s0x10g
New College of Florida|Sarasota|FL|7|145|833|161|1|0|0|0200r0300d0310a0c0060c1040f10e0m00o0m10i0n10l0x10f04109
Northwest Florida State College|Niceville|FL|9|-1|1624|73|1|0|3|0200s0300d0310d0n10j
Nova Southeastern University|Fort Lauderdale|FL|4|144|6826|334|0|0|2|020100300d0310d0w00t0w11l0c00a0c1090j10o0m00n0m10t0n10i0p00j0p10r0t1090x10i
Palm Beach Atlantic University|West Palm Beach|FL|4|144|2480|399|0|0|1|020160300i0310e0c00d0c10i0f0120f10u0m0110m10v0n10l0t00e0t10d0v00i0v10j0600g0610j0x10l0410h
Palm Beach State College|Lake Worth|FL|18|-1|7912|88|1|0|3|0200p0300f0310c0c1070x10f0410e
Pasco-Hernando State College|New Port Richey|FL|10|-1|3075|114|1|0|3|0200r0300d0m10l0n10i060090610a0x10g
Pensacola State College|Pensacola|FL|9|-1|3555|151|1|0|3|0200t0300d0310b0m10q0n10f061080x10f
Polk State College|Winter Haven|FL|9|-1|2490|93|1|0|3|0200o0300c0m10r0n10k0x10a
Rollins College|Winter Park|FL|4|144|2580|496|0|0|1|0201q0300i0310f0c00f0c1080f01p0f1140j00m0j10u0m0130m10o0n10t0p00r0p10n0t0090t10a0x10m0g00f0g108
Saint Johns River State College|Palatka|FL|10|-1|1795|70|1|0|3|0200t0n10n0x10e04104
Saint Leo University|Saint Leo|FL|4|144|4492|529|0|0|3|0201d030130310j0c00f0c1090d1140f01n0f1130m02a0m11u0n10q0t00d0t10e06009061060x10q0410i
Santa Fe College|Gainesville|FL|9|-1|5554|88|1|0|3|0200s0300b0310d0n10m0x10e
Seminole State College of Florida|Sanford|FL|9|-1|5236|77|1|0|3|0200s0c1080n10l060090610b
South Florida State College|Avon Park|FL|9|6|861|61|1|0|3|0200o0n10g0610a0x10b
Southeastern University|Lakeland|FL|7|145|4234|627|0|0|2|0201j0300j0310d0b03p0c00c0c1090m00y0m1100n10k0t0090t10c0u01a0u1140v01a0v1140600i0610i0x10j1001c
St Petersburg College|St. Petersburg|FL|9|-1|6275|96|1|0|3|0200s0300d0310e0n10i0t1080x10f
St. Thomas University|Miami Gardens|FL|7|-1|2020|857|0|0|2|020130300e0310d0w0330w11a0b02z0c00k0c1090f10p0m01c0m11g0n10r0q0190q1180t00h0t10f0x00h0x10e1000w0g01k0g11f0410f05106
State College of Florida-Manatee-Sarasota|Bradenton|FL|9|-1|3264|72|1|0|3|0200w0n10d0x10e0410d
Stetson University|DeLand|FL|1|16|2271|495|0|0|1|020190300g0310f0b03o0c0090c1080f10z0j00o0j1160m0110m1160n10k0t0090t10b0600b061070x10f0410h
Tallahassee State College|Tallahassee|FL|9|-1|7456|85|1|1|3|0200s0300e0310g0n10j06108
The College of the Florida Keys|Key West|FL|11|-1|460|7|1|0|3|0p0040p103
The University of Tampa|Tampa|FL|4|144|10393|697|0|0|1|020160300j0310e0w0370w13e0c0090c1090f0240f11c0j10u0m0160m10w0n10o0p00u0p10w0t10b0x10h0410p
Trinity Baptist College|Jacksonville|FL|16|-1|301|156|0|0|2|02012030100310e0m00u0m10e0n10c0x10c
Trinity College of Florida|Trinity|FL|14|-1|117|36|0|0|2|0300c0310c0x10c
University of Central Florida|Orlando|FL|0|17|42128|478|1|0|3|020140300g0310f0w12m0b03c0c00a0c1070j11q0m00r0m10u0n10m0t00b0t10a0x10e
University of Florida|Gainesville|FL|0|12|32857|703|1|0|2|020120300i0310e0w03v0w1370b03n0c0090c10a0d10k0f1120m10y0n10p0q0160q10w0t00a0t1080x10k
University of Fort Lauderdale|Lauderhill|FL|15|-1|283|251|0|0|3|0203a0300u0310c0b01e0n10x0v0050v103
University of Miami|Coral Gables|FL|0|11|12566|535|0|0|2|020100300e0310g0w01r0w134070030b03j0c1080j11w0m10u0q10p0t0080t1080x10h
University of North Florida|Jacksonville|FL|2|16|10050|426|1|0|2|020170300e0310g0w02b0w12b0c0090c1070m00t0m10y0n10n0p10s0t00b0t1080x10l0410h
University of South Florida|Tampa|FL|0|6|31379|613|1|0|3|0201o0300g0310f0w0260w12o0b03m0c00b0c1080f1150m00t0m1100n10r0t00a0t1090x10i0410c0k10h
University of West Florida|Pensacola|FL|3|70|6749|398|1|0|3|020100300e0310d0b03g0c00c0c1060m00y0m10x0n10n0q10s0t00e0t10e0600a0610c0x10p
Warner University|Lake Wales|FL|7|145|707|589|0|0|2|020280301c0310x0b03y0f10f0m00u0m1100n10t0t00a0t1050v00t0v10806005061010x00q0x10p0g112041070z00c0z105
Webber International University|Babson Park|FL|7|145|795|390|0|0|1|0200p0300d0310e0b01r0c0080f00v0f10g0m00l0m10j0n10p0u00a0u1040v00g0v10306006061070x00c0x10f0g0080g10h0400c0410c0500r05106
Abraham Baldwin Agricultural College|Tifton|GA|7|126|2460|181|1|0|2|0201a0300f0310i0c00e0m10z0n10r0t0090t1040600706106
Albany State University|Albany|GA|3|138|4428|284|1|0|2|0200x0300e0310i0b02e0m10l0n10n0t1060v00r0v10u0610b0x10f
Albany Technical College|Albany|GA|9|-1|939|27|1|1|0|0300d0310e
Andrew College|Cuthbert|GA|9|-1|384|251|0|1|1|020100300n0310h0b0250c0070m00f0m10e0n10d0x10f1000d0g10l
Augusta University|Augusta|GA|4|118|4854|267|1|0|3|0201i0300e0310f0w01w0w1170c00b0c1060n10l0t00a0t1090x10g
Berry College|Mount Berry|GA|5|134|2228|607|0|0|1|020160300e0310f0b03m0c00c0c10a0f0120f10r0m00o0m10u0n10n0q00g0p10e0t00h0t10h0600k0610f0x10j0g0150g1140410i0810p
Brenau University|Gainesville|GA|7|0|873|215|0|0|2|0310r0c1050m10o0n10m0p10f0t1060u10o0v10r061070x10d0g10y0410b
Brewton-Parker College|Mount Vernon|GA|7|126|616|402|0|0|1|020160300j0310l0c00b0m00t0m10o0n10o0u00u0u10g0v00u0v10g0600p061090x10k1000w1010i0g0050z0030z102
Central Georgia Technical College|Warner Robins|GA|9|-1|2013|136|1|1|0|0300a0310d0b0240m00j0m10i
Clark Atlanta University|Atlanta|GA|3|138|3530|269|0|0|1|0200u0300g0310h0w1180b02t0n10o0t10a0600a0x10h
Clayton  State University|Morrow|GA|4|118|2698|242|1|0|3|0300i0310i0m00z0m10w0u00u0u10t0v00u0v10t0600b0610a
College of Coastal Georgia|Brunswick|GA|7|145|1934|71|1|0|3|0300f0310e0c0070c1080n10j0t0040t104
Columbus State University|Columbus|GA|4|118|4059|341|1|0|3|020180300m0310l0c00c0c1070m10x0n10n0t0080t1080v0210v1150600e0610a
Covenant College|Lookout Mountain|GA|6|51|929|250|0|0|1|0201g0300k0310d0c00c0m00q0m10p0n10h0t00c0t1060v00e0v10e0600d061090x10h
Dalton State College|Dalton|GA|7|126|2849|111|1|0|3|0300e0c0070c1070m00r0m10t0v10g0610b
East Georgia State College|Swainsboro|GA|9|-1|1066|139|1|0|3|0201c03010031100n10j
Emmanuel University|Franklin Springs|GA|4|-1|761|727|0|0|1|0202e0301a0310h0c00h0c10a0f00y0f10j0m00v0m1130n10n0p00h0p10i0t00c0t10a0u00n0u10e0v00n0v10e06008061070x00n0x10h100111010r0g00b0g1130410f0500g0510c
Emory University|Atlanta|GA|6|150|7226|577|0|0|1|020100300g0310e0w03q0w13j0c00e0c10c0m0120m10w0n10k0q0140q1190t00g0t1090x10o
Emory University-Oxford College|Oxford|GA|11|-1|966|105|0|1|1|0300c0c0060m00o0m10g0t0090t10806006061080g10g
Fort Valley State University|Fort Valley|GA|3|138|2432|293|1|0|1|0300g0310g0b0350n10k0t0090t1070v00s0v10m0600b0610c0x00l0x10i
Georgia College & State University|Milledgeville|GA|4|119|5541|223|1|0|2|0201c0300h0310g0c00f0m10w0n10q0t00a0t10a0600d0610h0x10j
Georgia Gwinnett College|Lawrenceville|GA|7|36|7686|131|1|0|3|020120m00s0m10q0n10n0t0080t108
Georgia Highlands College|Rome|GA|9|-1|1935|79|1|0|3|020190300c0n10m
Georgia Institute of Technology-Main Campus|Atlanta|GA|0|119|17625|599|1|0|1|0201a0300f0310s0w02w0w13x0b03c0c0080n10p0q00z0q1110t00a0t1090x10l
Georgia Military College|Milledgeville|GA|9|-1|2355|281|1|1|3|0b0450c00b0c1030m0180m10o0n10f0600d0610f
Georgia Southern University|Statesboro|GA|0|143|18771|503|1|0|2|0201d0300g0310g0w12m0b0420c00a0c1090h1080m0130m10t0n10k0q10t0t0090t1090x10k
Georgia Southwestern State University|Americus|GA|4|118|1802|175|1|0|2|020110300j0310d0c0080m00u0m10q0n10i0t1090600706108
Georgia State University|Atlanta|GA|0|119|20390|423|1|0|3|020140300h0310f0w1220b03a0c00a0c1070m00t0m10z0n10o0t0080t1090x10l0410g
Gordon State College|Barnesville|GA|9|-1|1673|92|1|0|2|020190300c0m10f0n10k
Kennesaw State University|Kennesaw|GA|1|53|31273|603|1|0|3|020140300d0310e0w0320w14p0b03c0c0090c1070f10y0m10y0n10p0t0090t1070x10c
LaGrange College|Lagrange|GA|5|51|634|332|0|0|1|0201f0300n0310e0b02x0c0080c1020f00m0m00q0m10n0n10l0t0080t1080x10f04106
Life University|Marietta|GA|7|126|786|779|0|0|1|0300j0310k0w0300w11u0f00r0f10r0m01j0m1190p00e0p10h0x00u0x10o1003t1011a0g01a0g121
Mercer University|Macon|GA|1|137|4012|482|0|0|2|0201c0300e0310f0b0310c00a0c1070f01e0f1170m00v0m10p0n10p0t0090t1080v10r0600g0610e0x10c0410j
Middle Georgia State University|Macon|GA|7|126|4305|189|1|0|2|0201e0300e0310d0m00u0m10o0n10l0t00b0t106061080x10c
Oglethorpe University|Atlanta|GA|6|134|1321|345|0|0|1|0201d0300o0310e0w0130w10v0c00c0c10c0f00j0f10k0m01k0m10u0t00f0t1070x10h
Paine College|Augusta|GA|15|-1|354|116|0|0|1|0200p0300g0310d0c0090c1050n10f0v0090v10b0x10d
Piedmont University|Demorest|GA|6|51|1066|479|0|0|1|0201b0300j0310g0w01e0w10x0c00f0c1050f0130f10i0m00w0m1100n10q0p00n0p10f0t00e0t10m0x10f0g10y
Point University|West Point|GA|8|126|1211|435|0|0|2|0201j0300k0310c0b03d0c00l0c10b0f00o0m01a0m10v0n10n0x10p0g10r
Reinhardt University|Waleska|GA|7|0|1030|697|0|0|1|0201e0301e0310q0b04c0c00f0c10c0f00u0f10s0m01c0m10v0n10z0u00k0u10c0v00o0v10b06009061090x00p0x1191000x0g10s
Savannah College of Art and Design|Savannah|GA|8|145|13395|432|0|0|2|09003091030c00h0c10l0f00t0f10n0m00q0m10t0p00i0p10f0t00j0t10j0600o0610w0g00g0g10a0500s0510f
Savannah State University|Savannah|GA|3|138|2501|399|1|0|1|0201g0300k0310g0w02m0w1110b03l0c0070c1070n10g0t1080x10d
Shorter University|Rome|GA|3|52|980|461|0|0|1|020140300g0310j0w00q0w10q0b0470c00d0c1050f00j0f10l0m00u0m10o0n10k0t00a0t1060x10k1000f
South Georgia State College|Douglas|GA|9|143|984|83|1|0|3|020100300f0m10i0n10e
South Georgia Technical College|Americus|GA|9|-1|777|29|1|1|0|0300f0310e
Southern Crescent Technical College|Griffin|GA|9|-1|1472|25|1|1|0|0300f0310a
Thomas University|Thomasville|GA|7|126|574|408|0|0|3|0201y030140310g0w00x0w1090b0230m01c0m10p0n1170p00d0p10b0g10p
Toccoa Falls College|Toccoa Falls|GA|16|-1|782|140|0|0|1|020120300h0310b0c0050c1010m00p0m10m06004061030x10e
Truett McConnell University|Cleveland|GA|7|0|702|453|0|0|1|020180300p0310f0c00y0c10k0f10g0m0120m1190n10m0t00g0t1090v00s0v10e06006061060x00b0x10q1000s0g00e0g1090410f
University of Georgia|Athens|GA|0|119|30654|677|1|0|2|0201j0300f0310n0w02b0w12l0b03r0c0090c1090d10p0m1180n10l0q0100q10x0t00c0t10c0x10i0811i
University of North Georgia|Dahlonega|GA|4|118|12134|233|1|0|3|0200y0300e0310g0w10p0c00f0c1080m0170m10r0n10n0t00a0t108
University of West Georgia|Carrollton|GA|1|16|5925|540|1|0|2|020190300g0310f0w03o0w1250b04c0c00c0c1080m10x0n10r0x10j
Valdosta State University|Valdosta|GA|3|70|5237|328|1|0|2|0201a0300f0310d0b03z0c00d0m10u0n10i0t0090t10706008061090x10h
Young Harris College|Young Harris|GA|4|52|750|448|0|0|1|0201w0300j0310i0w01s0w1180c00a0c1070f0170f10q0m01b0m10w0n10u0t00d0t1090x10i
Chaminade University of Honolulu|Honolulu|HI|4|-1|1389|219|0|0|3|020160300f0310f0c0080m00r0m10n0n10o0t10a06009061080x10i0410k
Hawaii Pacific University|Honolulu|HI|4|116|2033|259|0|0|3|020180300g0310d0c0060c1060d10q0m00o0m10q0n10n0t0090t10806006061090x10o0410j
University of Hawaii at Hilo|Hilo|HI|4|116|1772|237|1|0|2|0201m0300g0310c0c0090c1060m00y0m1120n10n0t0060t108061060x10l
University of Hawaii at Manoa|Honolulu|HI|0|35|12640|565|1|0|2|020150300f0310k0w12z0b0360c0090c10a0m10s0n10r0q00s0q10t0t0090t1090x00i0x10e0y10l0410i0k10i
Briar Cliff University|Sioux City|IA|8|62|562|488|0|0|2|0201g0300u0310t0w0170w10x0b02o0c00e0c1070m0160m10s0n10w0x10z1000s
Buena Vista University|Storm Lake|IA|5|7|1195|444|0|0|1|0201c0300l0310p0w0160w10o0b0270c00b0c1080m00s0m10o0n10j0t00d0t1070x10l1000l1010c0g115
Central College|Pella|IA|5|7|1050|803|0|0|1|0201c0300z0310p0b0480c00j0c10d0m0180m10u0n10s0t00n0t10i0u01p0u11a0v01r0v117060100610n0x10x100151010d0g109
Clarke University|Dubuque|IA|7|72|724|644|0|0|1|0201o0300t0310q0w01l0w11i0b03g0c0080c1050f00o0m01y0m11q0n10y0x00l0x10w0500605106
Coe College|Cedar Rapids|IA|5|7|1148|656|0|0|1|0201n0300o0310l0b03d0c0090c1080m00z0m10m0n10k0q10d0p0090t00f0t10d0u00w0u10q0v00q0v10o0600e0610a0x10h1000x0g10k0500h0510k
Cornell College|Mount Vernon|IA|5|92|1078|596|0|0|1|0201e0300u0310h0b02r0f00v0f10h0m00s0m10k0n10t0t00c0t1080u0170u10q0v0180v10q0600n0610f0x10k100131010j
Des Moines Area Community College|Ankeny|IA|10|-1|5103|182|1|1|0|020150300g0310e0w0120w10l0c0070c1070n10p0x10d
Dordt University|Sioux Center|IA|8|62|1580|781|0|0|1|0201t0300t0310q0b03x0c00g0c1070m01f0m1160n11h0p0060p1070v0290v12306012061130x00p0x10v0g10o
Drake University|Des Moines|IA|1|94|2486|480|0|0|1|0300c0310x0w0260w1280b0320c0070c1090j10w0m00u0m10v0n10n0t0080t1070x10k
Eastern Iowa Community College District|Davenport|IA|10|-1|1627|20|1|1|0|0m10e
Ellsworth Community College|Iowa Falls|IA|9|-1|468|240|1|1|0|0201d0300l0310d0b02u0n10m0x1091000d1010b
Emmaus Bible College|Dubuque|IA|16|-1|201|65|0|0|1|0300e031070m00i06006061080x10c
Faith Baptist Bible College and Theological Seminary|Ankeny|IA|16|-1|375|135|0|0|1|0300o0310f0m00p0m10j0v0080v10f06009061050x10f
Graceland University-Lamoni|Lamoni|IA|8|-1|774|632|0|0|1|0201e030130310m0b03q0c0090c1080m01j0m10y0n10l0u00t0u10s0v00t0v10t060070610c0x00i0x1191000z0i0020i101
Grand View University|Des Moines|IA|7|72|1379|923|0|0|1|020240300y031130w01m0w11c0b0460c00h0c1080m02e0m1150n10s0t00a0t1060x00k0x10o100291011s0g1160500e0510e
Grinnell College|Grinnell|IA|5|92|1725|580|0|0|1|020160300k0310g0b01o0c0060c1090m00t0m10p0n10h0q00u0q1130t00g0t10j0u01g0u1170v01c0v1160600o0610r0x10g
Hawkeye Community College|Waterloo|IA|10|-1|1756|344|1|1|0|0w0160w10l0c00k0c1070m0100m10p0n10n0x10e1000p1010n0g00u0g10o0500e05109
Indian Hills Community College|Ottumwa|IA|9|-1|1268|451|1|1|0|020140300f0w02n0w1120c00a0c1080m01v0m10m0n10m0x10f1000z1010s
Iowa Central Community College|Fort Dodge|IA|10|-1|2383|850|1|1|0|0201r030110310k0b04v0c00h0c1080m0140m10q0n10m0p00c0p1050t00b0t1060u0200u10p0v0200v10p0600n0610a0x10o1001d1010s0500u0510f0i00f0i10k
Iowa Lakes Community College|Estherville|IA|10|-1|659|226|1|1|0|020140300d0310b0c00c0c1080h0090h1010m0190m10j0n10f0p0060p1010x10d1000h1010g
Iowa State University|Ames|IA|0|18|24397|609|1|0|2|0300f0310f0w03l0w13g0b03r0c0080c1060d10i0m1100n10o0q10r0t1080x10k10018
Iowa Western Community College|Council Bluffs|IA|9|-1|1832|837|1|1|0|0201j030140310e0b03q0c00e0c1060m0260m10z0n10u0p0090p1040u0180u10p0v0180v10p0600p061070x10j1000p1010r0500d05107
Kirkwood Community College|Cedar Rapids|IA|10|-1|3940|112|1|1|0|020160300e0310e0c00a0n10i0x10e
Loras College|Dubuque|IA|5|7|1060|753|0|0|1|0201p0300v0310o0b02p0c00c0c10c0m01e0m1180n10t0p00a0p10l0t00e0t1080u01o0u1160v01o0v1160600r0610g0x00i0x10p1001710107
Luther College|Decorah|IA|5|7|1368|650|0|0|1|0201d0300y0310j0w03c0w1210b0240c00c0c10a0m0160m10s0n10q0q00r0q10w0t00c0t10c0x10m100170500705106
Marshalltown Community College|Marshalltown|IA|18|-1|591|125|1|1|0|0200s0300h0310b0m00t0m10f0n10d0x10c
Morningside University|Sioux City|IA|7|62|1114|730|0|0|1|0201k030110310o0w02i0w11u0b03v0c00j0c10a0m0190m10u0n1120p00g0p1080t00f0t10h0x00k0x10w1000v1010a0500c0510f
Mount Mercy University|Cedar Rapids|IA|7|72|1073|705|0|0|2|0201r0301f031110c00l0c10i0f10m0m02b0m1190n1110u0110u1140v00w0v10y0600d0610f0x00y0x1160g10b0500m0510u
North Iowa Area Community College|Mason City|IA|10|-1|1042|379|1|1|0|0201j0300k0310d0w0220w11p0c00b0c1080m0130m10n0n10j0x10f1000t1010c
Northeast Iowa Community College|Calmar|IA|10|-1|909|34|1|1|0|0g00r0g107
Northwest Iowa Community College|Sheldon|IA|10|-1|604|57|1|1|0|0m00v0m10f0g00b
Northwestern College|Orange City|IA|8|-1|1057|793|0|0|1|0201j0300v0310t0w03q0w1320b0400c00h0c10c0m0190m10s0n10x0t00b0t10e0x10r1000t0g00t0g10f
Saint Ambrose University|Davenport|IA|8|37|1805|1065|0|0|1|0201e030170310j0b0400c00o0c10b0f0100f10m0m01c0m1190n10v0q0190q10s0t00a0t10h0u01n0u10z0v01j0v10x0600j0610c0x00l0x10y100160g10v0500w0510g
Simpson College|Indianola|IA|5|7|1201|837|0|0|1|0201n0300q0310p0w03r0w12l0b0370c00g0c10b0d00m0d10q0m01c0m1170n10t0p00b0p10f0t0080t1070x00c0x10z1000m101110g10o
Southeastern Community College|West Burlington|IA|18|-1|1139|262|1|1|0|0201l0300e0c0080c1020m01m0m10l0n10l0v00m0v10i0600c0610c0x10h
Southwestern Community College|Creston|IA|10|-1|534|144|1|1|0|020150300a031090w00t0w1040c00c0n10g0x10b0g0030g109
University of Dubuque|Dubuque|IA|5|7|1256|747|0|0|2|020170300m0310p0b03f0c00d0c10c0e0110e10q0f0100m0120m10q0n10j0t00a0t10b0u01o0u1130v01o0v1100600k0610d0x10x1001010109
University of Iowa|Iowa City|IA|0|18|21141|811|1|0|2|0201a0300h0310t0w03a0w13l0a10q0b03n0c00a0c1080d10k0j1230m1170n10q0q10s0t1080x10q100131010w
University of Northern Iowa|Cedar Falls|IA|1|94|6904|561|1|0|1|0300g0310s0w02s0w1410b02x0c00c0c10b0m10s0n10m0q10y0t1070x10h10010
Upper Iowa University|Fayette|IA|3|66|1093|422|0|0|3|0201k0300n0310g0w10z0b02y0c00a0c1080m01d0m10p0n10l0x10g1000x1010g
Waldorf University|Forest City|IA|7|62|1253|496|0|0|2|020120300u0310g0w00s0w10c0b02u0c00b0c1070e01a0m00u0m10h0n10m0x10o1000s1010t0500f05108
Wartburg College|Waverly|IA|5|7|1404|1150|0|0|1|0201q0300r0310k0b0540c00f0c1090m0180m10u0n10o0t00g0t10g0u03c0u11w0v03b0v11w0601t0610x0x10n1001t1010x0g1120500805108
Western Iowa Tech Community College|Sioux City|IA|10|-1|1498|83|1|1|0|0300f0m00z0m10k0x10d
William Penn University|Oskaloosa|IA|7|72|1238|913|0|0|1|0201k0302p0310l0b03v0c00e0c10c0f00w0m02t0m10x0n1100u0140u10k0v0130v10h0600b061080x00u0x10x1000n101150g0040g10y0500n0510e
Boise State University|Boise|ID|0|96|14092|490|1|0|3|0300e0310i0w01s0w1390b0390c0090c1090d10k0m1130n10o0t00b0t10a0x10i0410k
College of Southern Idaho|Twin Falls|ID|9|-1|1792|240|1|1|0|0200v0300g0310d0w00r0w11c0m00k0m10k0n10l0x10e0g10d0i00b0i106
Idaho State University|Pocatello|ID|1|26|6233|445|1|0|3|0300g0310f0w0290w13f0b0360c1080m10t0n10o0t0070t1080x10k
Lewis-Clark State College|Lewiston|ID|7|43|1868|284|1|0|3|020160300g0310g0c00b0c1080t00d0t10e0u00y0u10k0v00t0v10j0600h0610c0x10k0g10d
North Idaho College|Coeur d'Alene|ID|9|-1|1296|166|1|1|0|0300h0310e0c0090c1080m00r0m10o0n10m0x10e1000v
Northwest Nazarene University|Nampa|ID|4|69|934|353|0|0|1|020170300i0310f0w02b0w1270c00d0c1080m00u0m10n0n10p0x10g
The College of Idaho|Caldwell|ID|8|26|1031|649|0|0|1|0201d0300g0310g0w03j0w1290b03n0c00c0c1070f00r0l0050l1060m00x0m1120n10z0q00a0q1050t1090x10n0410j
University of Idaho|Moscow|ID|1|26|7306|431|1|0|2|0300g0310e0w0270w12k0b0380c0080c1080m10w0q1110t0070t1090x10d
Augustana College|Rock Island|IL|5|-1|2474|967|0|0|1|0201g0300r0310k0w04w0w1390b0420c00p0c10f0f00k0f10m0m00y0m10u0n10s0q0100q10p0t00g0t10f0x00q0x10t0y00p0y10o1000t1010l05109
Aurora University|Aurora|IL|5|109|3660|736|0|0|3|020130300o0310p0b03u0c00k0c10c0e00p0e10n0f01e0f10o0m0130m10l0n1120u0110u10w0v0100v10t0600b0610f0x00o0x10q1000m1010i05108
Benedictine University|Lisle|IL|5|109|1814|727|0|0|2|0202z0301f0310x0b03z0c00o0c1090f00v0m01u0m11b0n11k0u00q0u1090v00s0v10c06004061030x0100x116
Black Hawk College|Moline|IL|10|-1|1288|159|1|1|0|020170300b0310a0c00b0m00u0m10f0n10q0x10d
Blackburn College|Carlinville|IL|6|141|457|226|0|0|1|020140300k0310c0w00w0w10e0c00b0c1050m00y0m10f0n10k0x10b1000910103
Bradley University|Peoria|IL|2|94|3498|322|0|0|2|020100300g0310g0w01y0w12i0c0070c1080m00x0n10m0t1080x10g
Carl Sandburg College|Galesburg|IL|10|-1|631|129|1|1|0|0200v0300d0310b0c0070c1060m00n0n10d06007061060x10c
Chicago State University|Chicago|IL|2|107|949|249|1|0|3|0300j0310e0w01c0w11o0c00c0c1060m00w0m10q0t0080t1090x10a0g105
City Colleges of Chicago-Harry S Truman College|Chicago|IL|9|-1|966|70|1|1|0|0300d0310d0m00o0m10k
City Colleges of Chicago-Kennedy-King College|Chicago|IL|9|-1|912|96|1|1|0|0200u0300f0310f0m00o0x10c
City Colleges of Chicago-Malcolm X College|Chicago|IL|9|-1|2455|69|1|1|0|0300k0310g0m00k0x10d
City Colleges of Chicago-Olive-Harvey College|Chicago|IL|9|-1|754|97|1|1|0|020120300b0310f0u0070u1030v0050v1040x10e
City Colleges of Chicago-Richard J Daley College|Chicago|IL|18|-1|1493|66|1|1|0|0300f0310d0m00q0m10c
City Colleges of Chicago-Wilbur Wright College|Chicago|IL|9|-1|2157|62|1|1|0|0300d0310e0m00p0x10a
College of DuPage|Glen Ellyn|IL|11|-1|7084|469|1|1|0|020120300b0310d0b02j0c0060c1030f00r0m00i0m10i0n10j0t0070t1050u0190u10c0v01d0v10r0600k0610a0x00g0x10h0g0070g10a
College of Lake County|Grayslake|IL|10|-1|3509|195|1|1|0|020100300b0310d0c0060m00i0m10l0n10j0t00b0t1060x10a0g00r0g1020500905106
Concordia University-Chicago|River Forest|IL|5|109|1185|473|0|0|1|020160300q0310d0b02c0m0130m10u0n10n0t00b0t1070u00x0u10o0v00x0v10o06008061080x00f0x10j0g10j
Danville Area Community College|Danville|IL|10|-1|828|103|1|1|0|0200q0300f0310c0c0080c1020n10m060060x10c
DePaul University|Chicago|IL|2|22|13234|305|0|0|3|0300e0310g0w0270w1230c0080m00u0m10v0n10k0t0090t1080x10f
Dominican University|River Forest|IL|6|-1|2471|309|0|0|2|020160300k0310e0c0080m0150m10x0n10t0u00d0u10o0v00d0v10n060060610a0x00i0x10f
Eastern Illinois University|Charleston|IL|1|113|3715|600|1|0|1|020180300g0310p0w03v0w1290b0390c0080c1050m00w0m10p0n10m0p00i0p10g0t00a0t1080x10i0410g
Elgin Community College|Elgin|IL|10|-1|2753|136|1|1|0|0200x0300c031090c0040m00r0m10g0n10b0t0060t1070x10b
Elmhurst University|Elmhurst|IL|5|50|2964|677|0|0|2|020150300j0310m0w02l0w13g0b02c0c00h0c10f0f0160f10g0m0140m1100n10t0t00b0t10b0x10l1000z1010c05109
Eureka College|Eureka|IL|5|141|521|312|0|0|1|0201b0300r0310i0w0080w1040b0210c0090c1070m0150m10h0n10j0x10g1000i10108
Frontier Community College|Fairfield|IL|9|-1|192|69|1|1|0|020160n10e0x10d
Governors State University|University Park|IL|7|37|1743|302|1|0|3|0300f0310b0c00b0c1020m0120m10i0u00p0u10u0v00q0v10v0600p0610p0x00f0x10j0510b
Greenville University|Greenville|IL|5|141|878|638|0|0|1|02014030190310m0w0480w11z0b02x0d00o0d10g0m01l0m10v0n10m0t0090t10a0x00b0x10n
Heartland Community College|Normal|IL|10|-1|1383|176|1|1|0|0200y0c00a0m00s0m10n0n10i06009061080x10g
Highland Community College|Freeport|IL|9|-1|536|164|1|1|0|0201t0300q0310g0c00c0n10f06003061020x10e
Illinois Central College|East Peoria|IL|10|-1|2083|154|1|1|0|020140300j0310d0c0090m00n0m10j0n10g0x10f
Illinois College|Jacksonville|IL|5|32|868|521|0|0|1|0201c0300n0310k0w02i0w11p0b0340c00f0c1050m00w0m10p0n10l0p00e0p10c0t00b0t1090x10n
Illinois Eastern Community Colleges|Olney|IL|9|-1|1196|83|1|1|0|020130300c0310a0n10m
Illinois Institute of Technology|Chicago|IL|6|32|2654|368|0|0|1|020140300h0310g0f00t0f10e0m00y0m10z0p00m0p10a0t0080t1090u00q0u10h0v00p0v10i06008061090x00h0x10e
Illinois State University|Normal|IL|1|32|18057|603|1|0|2|020120300f0310e0w03o0w13a0b03k0c0080c1090d10n0m10x0n10k0q10s0t0090t1080x10k
Illinois Valley Community College|Oglesby|IL|10|-1|1034|152|1|1|0|0200y0300c0310a0c0090m00o0m10d0n10b0t0090t10806006061050x10b
Illinois Wesleyan University|Bloomington|IL|5|50|1580|769|0|0|1|0201e0300l0310g0w03u0w12y0b03s0c00j0c10c0f01h0f10o0m00u0m10p0n10m0q0090q10d0t00b0t10c0x00k0x10m1000i1010505107
John A Logan College|Carterville|IL|9|-1|1248|118|1|1|0|020130300e0310d0c0090c1060n10k0x10h
John Wood Community College|Quincy|IL|10|-1|820|141|1|1|0|020190300i0310b0m00m0m10g0n10h0x10c
Joliet Junior College|Joliet|IL|11|-1|3924|307|1|1|0|0201b0300a031080c0080c1050m00l0m10j0n10k0u00n0u10c0v00p0v10b0600b061090x10i1000f1010b0g10g0500a05108
Judson University|Elgin|IL|7|37|687|527|0|0|2|0201r030180310l0b03h0c0080c1030m01t0m10y0n10t0t00a0t1060v0080v10c06005061060x00o0x10t0500j0510g
Kankakee Community College|Kankakee|IL|10|-1|844|131|1|1|0|0200y0300f0310e0m00l0m10g0n10j0x10c
Kaskaskia College|Centralia|IL|9|-1|1225|140|1|1|0|0200x0300c0310c0m10h0n10h0t0080t1090600a061090x10d
Kishwaukee College|Malta|IL|10|-1|1012|172|1|1|0|0200y0300m0310c0c0050c1020m00m0m10f0n10i06004061010x10d0g00i05006
Knox College|Galesburg|IL|5|92|1118|387|0|0|1|0201a0300g0310d0b02i0c0050m0150m10l0n10j0u00z0u10f0v0110v10g06008061060x10j
Lake Forest College|Lake Forest|IL|5|92|1793|579|0|0|1|0300i0310h0b0330c00b0c10c0e00x0e10o0f01j0f10m0m00w0m10r0n10o0q00i0q10k0t00b0t1080u00o0u10l0v00s0v10m0600d0610d0x10f
Lake Land College|Mattoon|IL|9|-1|1693|108|1|1|0|020180300g0310e0n10l0x10d
Lewis University|Romeoville|IL|4|66|3411|646|0|0|2|020190300j0310h0w03k0w1350c00b0c1080f01e0f10t0m01d0m10u0n10k0p00j0p10k0t0090t1070x00t0x10k0g10a0510d
Lewis and Clark Community College|Godfrey|IL|9|-1|1378|166|1|1|0|020160300k0310e0c0080m00r0m10n0n10g0x10g
Lincoln Land Community College|Springfield|IL|10|-1|1644|100|1|1|0|0200q0300c0310e0m10j0n10i0x10b
Lincoln Trail College|Robinson|IL|9|-1|286|126|1|1|0|020140300e0310b0c0070m00o0n10f0x10f
Loyola University Chicago|Chicago|IL|2|9|11272|299|0|0|2|0300h0310f0w01v0w11q0c0090c1080m00u0m10w0n10i0x00p0x10g
McHenry County College|Crystal Lake|IL|10|-1|2096|120|1|1|0|020100300c0310b0m00m0n10c0t0070t1070x10d
McKendree University|Lebanon|IL|3|66|1631|1157|0|0|1|0202e0300h0310h0w01z0w11x0b04j0c00k0c10c0e00r0e10q0f10p0m0120m1110n10k0q0110p10o0t00i0t1080x00l0x10g0y00r0y10n1001c1011b0g02k0g11b0410g0500m0510k
Millikin University|Decatur|IL|5|50|1324|574|0|0|1|0201c0300m0310f0b02t0c00h0c1080m00u0m10r0n10m0p0090p10a0t0080t1050u01a0u10r0v01d0v10r0600h0610d0x10y1000w0g107
Monmouth College|Monmouth|IL|5|92|700|454|0|0|1|020130300l0310d0b0390c0080c1020m00p0m10p0n10m0p00b0p10b0t0070t1090u0100u10l0v00y0v10k06007061060x10k
Moody Bible Institute|Chicago|IL|16|-1|1222|42|0|0|1|030090600b0610d0x109
Moraine Valley Community College|Palos Hills|IL|10|-1|3972|166|1|1|0|0200o0300b0310a0c0060m00q0m10o0n10f0t00c0t10a0600a061070x10b
Morton College|Cicero|IL|10|-1|1102|158|1|1|0|0200x0300f0310d0m00t0m10j0n10d06004061010x10c1000e10105
North Central College|Naperville|IL|5|50|2392|1002|0|0|1|020170300l0310l0b03y0c00c0c10a0f0100f10k0m0100m10v0n10j0p00b0p10c0t00c0t10d0u0330u11v0v02z0v11w0601k0610d0x00h0x10j1001b1011d0g109
North Park University|Chicago|IL|5|50|1730|512|0|0|1|020180300r0310i0w01r0w1190b0320c00b0c1050m0170m10t0n10m0t10b0x00j0x110
Northern Illinois University|Dekalb|IL|0|87|10019|491|1|0|2|020140300h0310f0b03z0c0090c1080d10k0m00r0m10s0n10o0t00b0t10a0u1110v1100610a0x10i10012
Northwestern University|Evanston|IL|0|29|8948|518|0|0|2|020130300e0310g0910v0a10q0b0310c0090c1080f1140m00t0m10v0n10k0q00p0q10w0t00b0t10a0610p0x10h1000q
Oakton College|Des Plaines|IL|10|-1|2002|137|1|1|0|020120300c0310e0c0060c1010m00l0m10g0n10c0t0070x10a
Olivet Nazarene University|Bourbonnais|IL|7|37|2517|876|0|0|1|020140300p0310g0w0640w14m0b03v0c00h0c10a0m01p0m1190n10j0q00n0q10n0t00j0t10a0x00k0x10n
Parkland College|Champaign|IL|10|-1|1735|151|1|1|0|020160300f0310c0c0080m00l0m10g0n10f061040x10i
Prairie State College|Chicago Heights|IL|10|-1|882|125|1|1|0|0200z0300c031080m00m0m10k0n10c0t0060x10a
Principia College|Elsah|IL|6|141|336|235|0|0|1|0200q0300d0310k0m00r0m10l0n10d0t0070t1060u00n0u10e0v00o0v10j0600a061060x106
Quincy University|Quincy|IL|3|66|989|761|0|0|1|020200300q0310g0w00v0w10f0b03m0c00a0c1070f00z0f10k0m01b0m10x0n10k0p00x0p10k0t0060t1060x00v0x10l100181010r0g01j0g1100500g05104
Rend Lake College|Ina|IL|9|-1|869|105|1|1|0|0200y0300c0310b0c0070c1040h0050n10f0x10c
Rock Valley College|Rockford|IL|10|-1|1979|173|1|1|0|0200y0300e0310d0c0080c1030m00s0m10k0n10l0x10e0500b05107
Rockford University|Rockford|IL|5|109|930|353|0|0|2|0201i0300r0310d0b02t0c10a0m00x0m10k0n10q06005061060x00b0x10k0g10k05107
Roosevelt University|Chicago|IL|3|65|2516|447|0|0|2|0201j0300g0310g0w01d0w1100b03i0c0060m00y0m10t0n10l0t00g0t10a0x00h0x10g
Saint Xavier University|Chicago|IL|8|37|2940|699|0|0|3|0202d0300l0310x0b02q0c0080c1040m0140m10v0n1110u01r0u10z0v01n0v1130600d0610d0x00u0x1110g10b0500o0510i
Sauk Valley Community College|Dixon|IL|9|-1|627|166|1|1|0|0200z0300d0310b0c0090n10b0t0070t1070u00g0u1070v00h0v1070600a061040x10c
Shawnee Community College|Ullin|IL|9|-1|430|88|1|1|0|0200v0300f0310c0n10i0x10c
South Suburban College|South Holland|IL|10|-1|780|126|1|1|0|0200w0300f0310a0m00o0m10k0n10e0x10b
Southeastern Illinois College|Harrisburg|IL|9|-1|483|83|1|1|0|020190c0070n10l0x10a
Southern Illinois University Edwardsville|Edwardsville|IL|2|113|7454|373|1|0|2|020120300f0310o0w01h0w12s0c0090m00r0m10u0n10m0t1090x10g1000u
Southern Illinois University-Carbondale|Carbondale|IL|1|94|7347|531|1|0|2|0200y0300e0310f0w02k0w12q0b02x0c00a0c10a0m10y0n10m0q00y0q11b0x10g
Southwestern Illinois College|Belleville|IL|9|-1|2704|202|1|1|0|0201g0300f0310f0c00b0c1030m00q0m10n0n10p0t00a0t1090x10d
Spoon River College|Canton|IL|10|-1|426|106|1|1|0|0201a0300c0310a0n10h0x10e05007
Trinity Christian College|Palos Heights|IL|7|37|756|330|0|0|1|020160300h0310a0c0070c1030m01b0m1110n10n0u00m0u10o0v00m0v10o0600a061070x00i0x10h
Triton College|River Grove|IL|18|-1|2502|176|1|1|0|0200t0300a0310b0m00y0m10f0n10o0v00b0v1070x10a1000p
University of Chicago|Chicago|IL|5|107|7562|778|0|0|1|020170300i0310e0w04q0w14m0b02k0f10y0m00z0m10x0n10j0q00v0q10u0t00j0t10g0x10k10012
University of Illinois Chicago|Chicago|IL|2|94|20187|409|1|0|3|020150300f0310f0w0210w1240c1080m00v0m10u0n10m0q00s0q10u0t00a0t1080x10m
University of Illinois Springfield|Springfield|IL|4|66|1609|348|1|0|2|0201d0300f0310d0w02b0w11k0c00a0c1060m00u0m10z0n10m0t0060t1060x10h
University of Illinois Urbana-Champaign|Champaign|IL|0|-1|35619|591|1|0|1|0200z0300e0310q0w02h0w12h0b03b0c0070c1090d00k0d10m0m10r0n10r0q1100t0080t1080x10j10010
University of St Francis|Joliet|IL|7|-1|1070|483|0|0|2|020150300p0310h0w01o0w11q0b02e0c0060m0170m10n0n10k0t0050t1080x10l0g10c0500r0510r
Wabash Valley College|Mount Carmel|IL|9|-1|437|150|1|1|0|0201s0300f0310f0m10m0n10j0x10f
Waubonsee Community College|Sugar Grove|IL|10|-1|2350|188|1|1|0|0200y0300l0310a0c0070m00r0m10g0n10h0t0040t10406007061070x10b
Western Illinois University|Macomb|IL|1|113|3736|439|1|0|1|0200y0300e0310e0w0190w12i0b0360c0080c10a0m00t0m10t0n10o0t10b0x10h
Wheaton College|Wheaton|IL|5|-1|2089|653|0|0|1|020160300m0310b0w03f0w12z0b03j0c00a0c1070m0120m10v0n10i0q00s0q10l0t00a0t10b0x10i1000t
William Rainey Harper College|Palatine|IL|11|-1|3919|235|1|1|0|0200z0300e0310c0m00w0m10k0n10e0v00z0v10f0600b061070x10e1000q
Anderson University|Anderson|IN|5|-1|1025|476|0|0|1|020160300i0310g0w0210w1150b0220c0080c1070f00i0f10j0m00t0m10y0n10t0p00e0p10d0t00c0t10b0x10i
Ball State University|Muncie|IN|0|87|13027|523|1|0|2|020120300e0310e0w12q0a10o0b03c0c00a0c1090d10l0m10r0n10p0q00t0q10z0t00a0t1080x00n0x10i
Bethel University|Mishawaka|IN|8|-1|951|650|0|0|1|0200r0300x0310r0w0310w1380c00b0c10b0f10j0m01s0m1120n10l0p00q0p10m0t00g0t10j0x00q0x10p0500a05109
Butler University|Indianapolis|IN|1|22|4267|571|0|0|1|020160300e0310t0w02v0w11y0b03b0c00a0c10a0f10s0m00t0m10w0n10l0p10q0t0080t1080x10m
Calumet College of Saint Joseph|Whiting|IN|8|37|383|291|0|0|3|020140301h0310e0b0210m00c0m10i0n10o0x00c0x1090500m0510e
DePauw University|Greencastle|IN|5|103|1890|804|0|0|1|020140300h0310k0w03w0w13h0a10n0b04d0c00h0c10e0f00z0f10n0m00x0m10u0n10o0p00x0p10s0t00g0t10b0x10i
Earlham College|Richmond|IN|6|74|665|305|0|0|1|020120300g0310b0a10f0c00d0c1080f00i0m00w0m10m0n10o0t00a0t10a0u00h0u1090v00e0v10c0600b061060x10j
Franklin College|Franklin|IN|5|74|889|521|0|0|1|0201b0300m0310g0w02b0w1130b03i0c0090c1090f10d0m00p0m10l0n10o0q10d0p00d0t00h0t10a0x0090x10p
Goshen College|Goshen|IN|8|56|691|345|0|0|1|0201b0300i0310f0w01n0w1130m0180m10u0n10k0t00d0t10a0x00c0x10e0500d0510b
Grace College and Theological Seminary|Winona Lake|IN|7|-1|1442|410|0|0|1|020180300f0310f0w02n0w12t0c0070c10a0m00q0m10o0n10m0t00b0t1090x10h0500705107
Hanover College|Hanover|IN|5|74|1021|545|0|0|1|020190300i0310j0b03h0c00b0c1070f00n0f10d0m01d0m10z0n10j0p0060p1060t0090t1080u00t0u10q0v00t0v10q0600b0610h0x10e
Holy Cross College|Notre Dame|IN|8|37|590|114|0|0|1|0300i0310c0c00b0c1050m00r0m10m0t00b0t108
Huntington University|Huntington|IN|7|56|954|429|0|0|1|020130300n0310n0c0070c1090m0190m10z0n10l0t00a0t10b0u00v0u10w0v00y0v10x0600a0610c0x10i0g1090500g0510b
Indiana Institute of Technology|Fort Wayne|IN|7|33|1398|1205|0|0|3|0202q030170311f0c00l0c1050e01l0e10p0f0180f10l0m02b0m10s0n10y0t00h0t1080u02e0u11q0v02e0v11q0600r0610a0x00w0x1141001a1011f0g0090501f0510g
Indiana State University|Terre Haute|IN|1|33|5372|575|1|0|2|020160300g0310e0w03z0w13i0b0350c1080m1140n10l0q10x0x10j
Indiana University-Bloomington|Bloomington|IN|0|-1|37007|837|1|0|2|020150300j031110w0390w1380a10t0b0360c00a0c1080j11r0m00z0m10x0n10j0q01h0q1170t00c0t10a0x10q0y10o1000s
Indiana University-East|Richmond|IN|8|122|1682|339|1|0|3|0300c0310g0c0090c10a0m00s0m10p0t0050t1050u0110u10s0v0110v10s0600h0610f0x00c0x10f
Indiana University-Indianapolis|Indianapolis|IN|2|75|12124|355|1|0|3|0300f0310e0w0230w11x0c00b0c1080m00t0m10r0n10o0q00t0q10l0t00a0t1070x10g
Indiana University-Kokomo|Kokomo|IN|7|122|1973|296|1|0|3|020140300e0310c0w02u0w11p0c0080c1070m10p0t1080x10j
Indiana University-Northwest|Gary|IN|8|37|2024|100|1|0|3|0300h0310e0m00o0m10r06001061010x10g
Indiana University-South Bend|South Bend|IN|7|37|3073|121|1|0|3|020130300e0310d0m10o0n10g0x10f
Indiana University-Southeast|New Albany|IN|7|122|2360|121|1|0|3|020130300f0310d0n10o0t0070t1070x10g
Indiana Wesleyan University-Marion|Marion|IN|8|-1|1951|565|0|0|1|0200y0300g0310g0b03p0c00c0c10a0m0110m10u0n10s0q00d0q10j0t00d0t10e0v01h0v1170600r0610m0x10j0500d0510d
Manchester University|North Manchester|IN|5|74|923|666|0|0|1|0201w0300n0310h0b0280c1070m0150m10p0n10y0q00i0q10b0t00d0t10c0u01o0u10z0v01o0v1150600m0610a0x10p100141010o
Marian University|Indianapolis|IN|8|-1|2110|1060|0|0|2|020180300e0310d0w05f0w14a0b04y0c0090c1080f10o0m0240m1150n10o0t00j0t10g0x10j1001g0g02c0g11d0500o0510h
Marian University-Ancilla|Plymouth|IN|10|-1|224|151|0|0|2|0200w0300i0310n0w0050w1090c0080m00f0n10g0x10d100020500505105
Oakland City University|Oakland City|IN|7|122|491|441|0|0|1|0201i030160310c0b01j0c00b0c1090m01l0m10v0n10t0t00r0t10f0u00c0u1060v00b0v106060080610f0x00q0x10f
Purdue University Fort Wayne|Fort Wayne|IN|2|75|4694|399|1|0|3|020120300f0310e0c0090c1070m00w0m10y0n10i0u0180u1130v0190v1130600k0610e0x00g0x10f
Purdue University Northwest|Hammond|IN|4|65|4606|425|1|0|3|020190300f0310f0c00d0c1090m0100m10t0n10j0t0090t1080u01l0u10t0v01k0v10v0600k0610e0x10k
Purdue University-Main Campus|West Lafayette|IN|0|29|41893|662|1|0|0|020190300i0310f0w02p0w13c0b03i0c00a0c10b0m1100n10o0p0120p1190t0080t10b0x10o1000y
Rose-Hulman Institute of Technology|Terre Haute|IN|5|74|2294|707|0|0|1|020140300h0310f0b02x0c00d0c1080m01d0m10y0n10i0q00u0q10e0t00c0t10c0u02k0u10y0v02k0v10y0601l0610g0x10f
Saint Mary-of-the-Woods College|Saint Mary of the Woods|IN|7|122|774|418|0|0|2|0300t0310k0b01z0c00j0c10f0m00p0m10p0n1100u00l0u10m0v00l0v10m06002061010x00p0x10z0810t
Taylor University|Upland|IN|7|56|1997|513|0|0|1|020140300h0310h0b02v0c00b0c1090f00s0m00t0m10z0n10p0v01h0v11f0600n0610m0x10o
Trine University|Angola|IN|5|85|2285|1314|0|0|1|0201k0300y0310r0b06g0c00w0c10i0e00w0e10r0f01p0f10p0m00w0m1180n10o0t00j0t10h0u03i0u11y0v03i0v11y0601a0610l0x00o0x10w1000u101080g129
University of Evansville|Evansville|IN|2|94|1502|367|0|0|1|020100300g0310f0c00e0c10d0m01a0m10v0n10n0q00m0q10e0u00t0u10i0v00t0v10i0600g0610b0x10g
University of Indianapolis|Indianapolis|IN|3|66|2848|762|0|0|2|0201e0300e0310f0w02j0w12j0b03c0c0070c1060f01i0f10l0m01k0m10t0n10n0q01h0q10y0t0090t10a0x10k100170g10905107
University of Notre Dame|Notre Dame|IN|0|11|8805|903|0|0|0|020190300h0310c0w03m0w12z0900z0910x0b03g0c0090c10a0e00t0f01g0f10y0j1200m00v0m10w0n10l0q0100q10x0t00a0t1090x10m
University of Saint Francis-Fort Wayne|Fort Wayne|IN|7|-1|1440|560|0|0|3|020140300w0310q0w01j0w11d0b04g0c0050c1050m01f0m10q0n10n0t0080t1060x10o
University of Southern Indiana|Evansville|IN|4|113|4782|466|1|0|2|0201b0300i0310c0w03a0w11y0c00a0c1080m00v0m10z0n10j0q00x0q10s0t0080t10c0x10h
Valparaiso University|Valparaiso|IN|1|94|2055|521|0|0|1|020110300h0310e0w02o0w11p0b03o0c00a0c1070m10x0n10o0p00q0p10q0t1070x10i0510d
Vincennes University|Vincennes|IN|9|-1|2688|188|1|0|2|0200y0300f0310a0w01u0w10q0c0090x10f0500d
Allen County Community College|Iola|KS|9|-1|457|310|1|1|0|0201m0300e0310d0w01b0w10w0m02d0m10n0n10m0x10g
Baker University|Baldwin City|KS|7|72|957|674|0|0|2|0201q0300v0310b0w0240w11x0b03c0c0090c1070m01r0m10o0n10l0t0090t1040x10r1000s1011c0g10g0500g05108
Barclay College|Haviland|KS|16|-1|123|60|0|0|2|0300d0310e0m00p06001061010x106
Barton County Community College|Great Bend|KS|9|-1|1227|369|1|1|0|0201c0300k0310f0w00r0w10t0c00c0c1070m0140m10x0n10j0p00c0p1090t00e0t10c0x10i1000s0500e0510c
Benedictine College|Atchison|KS|7|72|2255|791|0|0|1|0201x0300h0310g0w03q0w1340b05h0f00r0f10o0m01f0m10t0n10s0x10y1001h
Bethany College|Lindsborg|KS|8|77|566|504|0|0|1|02028030140310y0w0200w10s0b02k0c00a0c1050m00y0m10p0n10v0t00a0t1080x10q10009
Bethel College-North Newton|North Newton|KS|8|-1|491|436|0|0|1|030170310o0b02q0c0090c1050m0160m1190n10o0t00e0t10a0u00e0u10a0v00e0v10906007061060x10q0g10o
Butler Community College|El Dorado|KS|9|-1|2586|339|1|1|0|020150300f0310c0w0140w10o0b03z0m10s0n10i0x10i
Central Christian College of Kansas|McPherson|KS|7|128|367|247|0|0|2|020190300r0310i0w0070c0060c1050m0150m10j0n10k061020x00c0x10n1000f10107
Cloud County Community College|Concordia|KS|9|-1|499|224|1|1|0|020160300d0310c0n10h0u00m0u10p0v00m0v10p06007061060x10f1000i
Coffeyville Community College|Coffeyville|KS|9|-1|766|421|1|1|0|0201b0300h0310h0w02n0w1150b0250c0090c1030m00u0m10j0n10k0x10h0i0040i1020z00d0z10a
Colby Community College|Colby|KS|9|-1|535|220|1|1|0|0200x0300c0310c0n10p0u00o0u10e0v00p0v10e06006061040x10f1000g0810b
Cowley County Community College|Arkansas City|KS|9|-1|1084|411|1|1|0|020170300g0310e0w0250w1270m00t0m10q0n10h0t00b0t1090x10h1000o0g10j
Dodge City Community College|Dodge City|KS|9|-1|751|407|1|1|0|0200y0300e0310e0w01b0w1160b02f0c00d0c1070m00w0m10j0n10m0x10g
Emporia State University|Emporia|KS|3|86|2075|523|1|0|3|020160300g0310j0w03p0w12a0b03l0m10r0n10j0t00c0t1090x10l0g0080g106
Fort Hays State University|Hays|KS|3|86|4709|616|1|0|3|0200y0300g0310d0w03r0w12m0b03o0c00a0c1090m0110m10s0n10n0t10a0x10g1000v1010s
Fort Hays State University-Northwest Kansas Technical College|Goodland|KS|9|-1|306|132|1|1|0|0300p0310e0w00w0w1080n10l1000r10105
Fort Scott Community College|Fort Scott|KS|9|-1|393|305|1|1|0|0201g0300h0310b0w0270w11w0n10m0x10c0i00l0i10n
Friends University|Wichita|KS|7|77|990|765|0|0|2|0201w0300x031100w01l0w1270b03z0c00f0c10b0m0170m10y0n10z0t00a0t1060x11b100111010r0z00k0z10a
Garden City Community College|Garden City|KS|9|-1|1084|356|1|1|0|020190300c0310c0b0220c0080c1040m00w0m10j0n10l0u00o0u10g0v00o0v10f0600b061050x10g0i00e0i104
Haskell Indian Nations University|Lawrence|KS|7|36|907|195|1|0|1|0300n0310t0c0090n10i0u00d0u1090v00u0v10g0600e0610d0x10l
Hesston College|Hesston|KS|7|-1|364|304|0|0|1|0201g0300s0310m0w00d0w1050c00d0m0190m10k0n10h0x10n0g00p0g10l0z00i0z102
Highland Community College|Highland|KS|9|-1|731|299|1|1|0|0201j0300h0310e0w00y0w10u0b02u0m10j0n10e0x10e
Hutchinson Community College|Hutchinson|KS|9|-1|1610|308|1|1|0|0200v0300e0310e0w0120w10x0b0330c0070m10m0n10k0x10i
Independence Community College|Independence|KS|9|-1|405|194|1|1|0|0300g031090b01s0n10d0x10d0z00e0z102
Johnson County Community College|Overland Park|KS|9|-1|4779|162|1|1|0|020190300f0310f0m00t0m10p0n10i0x10f
Kansas Christian College|Overland Park|KS|16|-1|128|124|0|0|1|0200z0300u0310a0c0010m00n0n10f0x10a
Kansas City Kansas Community College|Kansas City|KS|9|-1|1441|165|1|1|0|020140300h0310e0m00u0m10l0n10o0x10j
Kansas State University|Manhattan|KS|0|17|13934|533|1|0|2|020170300e0310x0w0200w12a0b03h0c00c0c1070j12b0m10z0t1080x10j
Kansas Wesleyan University|Salina|KS|7|77|897|883|0|0|1|0202603019031120w03e0w11y0b03y0c00k0c10b0m02b0m1180n1190t00i0t10c0x00k0x1120500h05109
Labette Community College|Parsons|KS|10|-1|459|118|1|1|0|0200v0300d031090n10i0x10i1000t
Manhattan Christian College|Manhattan|KS|16|-1|120|65|0|0|1|0300e031060m00i0m10c0x10f
McPherson College|McPherson|KS|7|77|870|606|0|0|1|0202f0301e0310x0w0150w10w0b04p0m00y0m10n0n10w0t00a0t1090x1180510b
MidAmerica Nazarene University|Olathe|KS|7|72|916|662|0|0|1|0201u030100310k0w02p0w12i0b03r0c00i0c1080m01b0m1190n10q0x10z
Neosho County Community College|Chanute|KS|18|-1|489|301|1|1|0|020100300k0310r0w01u0w10w0m00v0m10q0n10q0x10g1000l
Newman University|Wichita|KS|4|86|816|354|0|0|2|020130300m0310k0c00d0c1070m01b0m1190n10w0t00g0t10906009061090x10k1000l0g00p0g1010510j
Ottawa University-Ottawa|Ottawa|KS|7|-1|811|936|0|0|0|020380301x0310j0b03q0c0080c1040f00f0f10k0m01q0m10u0n10s0t00b0t1060u00i0u10k0v00j0v10j060080610a0x00p0x11d1000q1011h0410o0500i0510i0z00q0z10l
Pittsburg State University|Pittsburg|KS|3|86|3889|605|1|0|2|0201c0300e0310d0w04o0w13v0b03q0c00b0m1140n10k0x10i
Pratt Community College|Pratt|KS|9|-1|487|401|1|1|0|0201b0300l0310f0m0100m10v0n10p0t00k0t1070u0040u1070v0130v10a06004061010x10o1001g0g10s
Seward County Community College|Liberal|KS|9|-1|734|192|1|1|0|0200v0300o0310f0m0170m10q0n10i0t00g0t1060x10d
Southwestern College|Winfield|KS|8|-1|608|447|0|0|2|0201l0301f0310c0b03s0c00h0c1030m01c0m10x0n10n0t0060t1010v00c0v10406002061020x10t0g10b
Sterling College|Sterling|KS|8|-1|488|412|0|0|1|0201a030130310q0w00q0w10g0b02q0c00d0c1020m00x0m10j0n10k0p0020p1050t00e0t1080x10x0g10c
Tabor College|Hillsboro|KS|7|77|490|523|0|0|1|0201o0300u0310x0b02z0c00k0c1060m01i0m1120n10z0t0050t1050u00d0u10i0v00g0v10p060080610g0x10y
University of Kansas|Lawrence|KS|0|17|19555|685|1|0|2|020130300j0310e0w0410w13x0b03e0c00c0c10a0j11y0m10u0n10n0q10y0t1070x10j
University of Saint Mary|Leavenworth|KS|8|77|824|716|0|0|2|0201h0300z0310s0w01l0w1130b0300m01d0m10r0n10s0p00l0p10n0t00c0t10a0x1181000t1010u0g10l0500c0510d
Washburn University|Topeka|KS|3|86|3812|623|1|0|0|0201a0300e0310f0w04n0w13o0b03r0c00d0c1070m10u0n10l0t00c0t10a0x10l
Wichita State University|Wichita|KS|2|6|8687|430|1|0|3|0201d0300f0310n0w0330w13z0c0090c1090n10l0t00a0t1080x10m0510a
Alice Lloyd College|Pippa Passes|KY|7|122|552|221|0|0|1|0201g0300v0310h0c00c0c1050m00k0m10f0n10l0v00c0v10606001061010x10s
Asbury University|Wilmore|KY|6|57|1275|356|0|0|1|020190300k0310j0c00b0m0150m10s0n10h0p0090p10f0t00a0t10c0u00l0u10j0v00l0v10j0600a0610f0x10o
Bellarmine University|Louisville|KY|2|16|2110|594|0|0|2|0201d0300g0310d0w02w0w1220a10k0c00d0c1090f01o0m0160m10y0n10s0p00n0p10h0t0080t1090x10g1001n
Berea College|Berea|KY|6|74|1510|292|0|0|1|0200t0300j0310e0c0090m00r0m10n0n10d0t0080t1090u00t0u10o0v00o0v10p0600a0610d0x10g
Brescia University|Owensboro|KY|7|122|477|385|0|0|2|0201h030110310p0w0160w11c0c00a0c1060m00x0m10p0n10s0t00e0t1060x00d0x10r0g10c0500405102
Campbellsville University|Campbellsville|KY|7|90|2584|951|0|0|2|0201y0300c0310d0b03x0c00e0c1090m01j0m11b0n10v0p00e0p10e0t00e0t10d0u01a0u10q0v01b0v10q0600p0610e0x00q0x10s10018101120g00l0g11b0500605104
Centre College|Danville|KY|5|134|1395|818|0|0|1|020150300k0310e0w03l0w13i0a10j0b03d0c00g0c1070f01a0f10o0m00s0m1150n10h0q00z0q1190t00c0t10c0x10j0g10l
Eastern Kentucky University|Richmond|KY|1|16|10585|489|1|0|2|0201c0300h0310e0w02l0w11o0b03e0c00c0c1080m10w0n10m0t00c0t10b0x10j0410j
Georgetown College|Georgetown|KY|7|90|1090|541|0|0|1|0202p0300l0310e0b04d0c0080c1060f10f0m0110m10o0n10k0t00a0t1080v00g0v10b060080610c0x00f0x10r
Kentucky Christian University|Grayson|KY|7|0|421|396|0|0|1|020270300l0310m0b0340c00e0c1010m00t0m10p0n10p0u0030u1040v0030v10406003061010x10l0g00l
Kentucky State University|Frankfort|KY|3|131|1162|375|1|0|2|0200u0300f0310i0b03n0c0080n10f0u00w0u10l0v00x0v10m0600e061080x0080x10k
Kentucky Wesleyan College|Owensboro|KY|3|67|832|364|0|0|1|0201c0300g0310d0b0340c00e0c10b0m01b0m10x0n10h0t0080t1060x10h1000m
Lindsey Wilson College|Columbia|KY|7|90|1507|864|0|0|1|0201h0301e0310r0w02w0w11v0b04i0c00d0c10a0m01o0m10y0n10r0p00l0p10i0t00e0t10a0x10y1001c101120g10d0000j0010m0500c05108
Midway University|Midway|KY|7|122|1075|711|0|0|2|0201s0300y0310v0w0200w1120b0230c00c0c10d0m01i0m11a0n10t0p0080p10c0t00f0t10a0x00c0x10q1000u0500f05108
Morehead State University|Morehead|KY|1|113|4197|585|1|0|1|020130300g0310h0w01w0w11u0b03l0c00b0c1090m10v0n10i0x10g0g10d0410m
Murray State University|Murray|KY|1|94|6098|436|1|0|2|020140300g0310f0w13s0b0320c00b0c10a0m10s0n10m0t10d0600a0x10d
Northern Kentucky University|Highland Heights|KY|2|75|6796|482|1|0|3|020120300g0310g0w02q0w12s0c00b0c10b0m00w0m10s0n10l0p00c0p1020t0070t1060x10g0g0060g11q
Simmons College of Kentucky|Louisville|KY|16|-1|424|30|0|0|3|0300f0310f
Spalding University|Louisville|KY|6|141|518|312|0|0|2|020180300n0310h0w00w0w1150c00b0c1040f00k0f10g0m0100m10t0n10o0x10f
Thomas More University|Crestview Hills|KY|3|67|1204|641|0|0|2|020120300j0310i0b03t0c00b0c10b0f0110f10h0m01a0m1140n10t0t00e0t10b0u00n0u10j0v00n0v10j060090610a0x00j0x10p100140500f0510b
Transylvania University|Lexington|KY|6|74|992|464|0|0|1|0201f0300g0310o0a10m0c00c0c1040f0130f10k0m00y0m10u0n10k0q00o0q10k0t00d0t10d0u00g0u10n0v00f0v10l060090610b0x10r
Union Commonwealth University|Barbourville|KY|7|-1|705|657|0|0|2|020210300s0310i0w01s0w10s0b04k0c0060m0280m10p0n10x0p00h0p10e0t00g0t10b0x10p0g10j0000c0010b0500605107
University of Kentucky|Lexington|KY|0|131|23338|717|1|0|2|020160300f0310d0w02d0w1310b03e0c00b0c1080d10j0m00r0m11k0n10l0q0180q1110t0090t1080x10g0g11s
University of Louisville|Louisville|KY|0|11|12297|754|1|0|2|020110300h0310p0w02w0w13h0a10s0b03c0c00a0c1070f1100j11l0m00u0m10v0n10m0p0100p10w0t00c0t1080x10h
University of Pikeville|Pikeville|KY|7|0|1108|636|0|0|1|0201k0300y0310v0b03y0c00o0c10e0m00z0m10u0n1170p0070p1030t00b0t10g0v00i0v10g060090610b0x10o1000i0000f0010j0500x0510r
University of the Cumberlands|Williamsburg|KY|7|90|5812|844|0|0|1|0200z0300f0310h0w03h0w13c0b0230c00a0c1090f00z0f10k0m00o0m10u0n10p0q00l0q10q0t00f0t10f0x10k1000z101140g10u0500805108
Western Kentucky University|Bowling Green|KY|0|53|11099|411|1|0|2|020140300i0310e0w0280w11u0b0340c00a0c1090m10r0n10f0t1080x10c
Baton Rouge Community College|Baton Rouge|LA|9|-1|4208|101|1|1|0|0201c0300k0310f0n10i
Bossier Parish Community College|Bossier City|LA|9|-1|2426|82|1|1|0|020130300g0n10n06104
Centenary College of Louisiana|Shreveport|LA|5|136|682|384|0|0|1|0201m0300i0310k0w00e0w1060b02o0c00a0c1070d10i0f00p0m00r0m10x0n10k0p00c0p1090x10b
Delgado Community College|New Orleans|LA|9|-1|4386|71|1|1|0|020150300f0310f
Dillard University|New Orleans|LA|7|73|1028|231|0|0|1|0201j0300g0310e0w0130w1190n10j0t00e0t10a0x10j
Grambling State University|Grambling|LA|1|140|3755|450|1|0|1|020140300m0310h0w01q0w11m0b04a0m10w0n10v0t1080x10j05107
Louisiana Christian University|Pineville|LA|7|123|640|278|0|0|1|0200x0300f0310e0b02z0c0060m00t0m10i0n10y0t1070x10f
Louisiana State University and Agricultural & Mechanical College|Baton Rouge|LA|0|-1|29182|613|1|0|3|020150300g0310d0w02j0w1360b0370c00b0c1080d10m0m10w0n10q0q00s0q10u0t00c0t10d0x10m0410j
Louisiana State University-Alexandria|Alexandria|LA|7|123|3506|177|1|0|3|020190300f0310d0m0110m10w0n10o0t10b
Louisiana State University-Eunice|Eunice|LA|10|-1|1652|134|1|1|0|020180310g0m00q0m10q0n10m
Louisiana State University-Shreveport|Shreveport|LA|7|123|1622|128|1|0|3|020140300d0310f0m00r0m10p0t108
Louisiana Tech University|Ruston|LA|0|53|7774|421|1|0|2|020140300d0310e0w0210w1200b0340c00a0m10t0n10l0t1090x10k05108
Loyola University New Orleans|New Orleans|LA|7|126|2609|438|0|0|1|020150300k0310f0w02u0w1250c00c0c1090p00j0p10g0t00g0t10e0x10i0g1080410b
McNeese State University|Lake Charles|LA|1|139|4529|472|1|0|3|020150300f0310f0w02q0w12b0b0390m1100n10p0t1080x10l0410d
Nicholls State University|Thibodaux|LA|1|139|4282|480|1|0|2|0201b0300h0310g0w01t0w1250b03n0c00c0m1100n10o0t0080t1080x10l0410i
Northwestern State University of Louisiana|Natchitoches|LA|1|139|4166|422|1|0|3|020170300f0310h0w0270w1240b0390m10x0n10j0t1080x10f
Nunez Community College|Chalmette|LA|9|-1|813|36|1|1|0|02010
Southeastern Louisiana University|Hammond|LA|1|139|8010|463|1|0|3|020170300f0310f0w02b0w11f0b03m0c00a0m10y0n10s0t10c0x10l0410l
Southern University and A & M College|Baton Rouge|LA|1|140|5539|447|1|0|0|0201i0300g0310g0w01o0w11v0b03e0c0060c1060m10u0n10r0t0060t1080x10l05108
Southern University at New Orleans|New Orleans|LA|7|73|898|70|1|0|0|0200u0300k0310a0x10a
Southern University at Shreveport|Shreveport|LA|9|-1|1355|23|1|1|0|0300c0310b
Tulane University of Louisiana|New Orleans|LA|0|-1|7360|532|0|0|1|020180300g0310f0w01g0w13e0b03h0c1090q10o0t0090t1080x10k0410i051090k10o
University of Louisiana at Lafayette|Lafayette|LA|0|143|11246|586|1|0|3|020130300h0310f0w03p0w13o0b03y0c00a0m1120n10p0t0090t1080x10i
University of Louisiana at Monroe|Monroe|LA|0|143|4120|435|1|0|2|020160300c0310d0w02g0w11n0b0390c0080c1060m10t0n10l0t1080x10h0410f
University of New Orleans|New Orleans|LA|2|139|3978|216|1|0|2|020190300e0310f0c00b0t0090t1060u00i0u10d0v00k0v10h06009061080x10h0410e
Xavier University of Louisiana|New Orleans|LA|7|-1|2560|377|0|0|1|020120300l0310g0w01z0w1230m00w0m10o0n10o0t0090t1080x10g
American International College|Springfield|MA|3|108|978|632|0|0|1|0201k0300h0310h0w00t0w10f0a10g0b03h0c00c0e00y0f00p0f10c0m01i0m1160n10k0t1050x00n0x10i1000k0g0190g11b
Amherst College|Amherst|MA|5|99|1911|798|0|0|1|0200x0300e0310b0a10r0b02c0c00b0c1090e00q0e10n0f01a0f10v0m00w0m10v0n10f0o00g0o10e0q00r0q10q0t00b0t10d0u01n0u11k0v01m0v11h0600p0610r0x10k
Anna Maria College|Paxton|MA|5|68|782|384|0|0|2|0201e0300k0310j0a10e0b0340e00t0e10o0f00n0f10e0m00z0m10f0n10f0x10e
Assumption University|Worcester|MA|3|108|1660|897|0|0|1|0201p0300j0310f0w04o0w12t0a10u0b0360c00i0c1080e00y0e10q0f01h0f10w0j10l0m01b0m10u0n10u0p00e0p10k0t00i0t10e0x10o
Babson College|Wellesley|MA|6|100|2709|535|0|0|1|020190300k0310h0w01i0w1120a10t0c00c0c10b0e00r0f01l0f10w0l00a0l1070m0110m10s0n10l0q00p0q10k0t00e0t10e0x10h
Bentley University|Waltham|MA|3|108|4433|683|0|0|1|020160300f0310f0w02e0w11n0a10s0b02u0c00a0c1090e00u0f01r0f10v0m0120m1100n10j0q00x0q10q0t00c0t10b0x10i
Boston College|Chestnut Hill|MA|0|14|9812|921|0|0|1|020170300f0310f0w02t0w12u0900m0910f0a10p0b0440c0080c1090e00r0e10r0f10x0j11t0l00c0l10g0m00z0m1120n10q0q0100q10n0t00e0t10b0x10m0k00h0k10g
Boston University|Boston|MA|2|14|18041|725|0|0|1|0300f0310g0w02n0w13r0a10t0c1070e00r0e10p0f01m0f10u0j0180j12d0m00s0m10w0n10k0q00v0q10t0t0080t10b
Brandeis University|Waltham|MA|6|150|3611|422|0|0|1|020120300i0310g0w02o0w11p0900q0910k0m00z0m10r0n10m0p00f0p10c0t0070t10b0x10i
Bridgewater State University|Bridgewater|MA|5|83|6623|579|1|0|2|0200w0300g0310g0w02s0w11k0a10m0b02s0f10r0m00u0m10t0n10k0q00p0q10p0t0090t1090x10i1000y0810b
Bristol Community College|Fall River|MA|11|-1|2008|80|1|1|0|0300f0310c0m00m0m10f06003061010x10c
Bunker Hill Community College|Boston|MA|11|-1|3641|101|1|1|0|0200n0300d0310a0m00p0m10k0x10a
Clark University|Worcester|MA|6|100|2199|374|0|0|1|0201d0300h0310g0a10g0f0180f10j0j1100m00s0m10u0n10k0q00e0q10e0t00e0t10e0600f0610c0x10g
College of Our Lady of the Elms|Chicopee|MA|6|-1|862|211|0|0|2|0200z0300f0310f0a10h0c0050f10d0m00t0m10p0n10f0p0010p10706002061080x00c0x10c
College of the Holy Cross|Worcester|MA|1|117|3106|827|0|0|1|020130300g0310d0w02c0w13e0a10o0b02s0c00b0c10c0e00s0e10q0f01c0f10y0j01i0j1140m00y0m10x0n10i0q00q0q10r0t00d0t10a0x10f
Curry College|Milton|MA|5|55|1680|424|0|0|1|020110300i0310d0b0280e00y0e10u0f0100f10p0m00w0m10q0n10o0t0090t1090600a061050x00j0x10h
Dean College|Franklin|MA|5|68|1057|381|0|0|1|0201f0300o0310b0a10l0b0260c00a0c1010f0160f10e0m0100m10m0n10g0600b061070x00e0x10n
Emerson College|Boston|MA|6|100|3831|224|0|0|1|020120300j0310c0f00n0f10g0m00q0m10m0n10f0t0060t10806009061090x0080x10d
Emmanuel College|Boston|MA|6|-1|1822|390|0|0|1|0300h0310h0w01o0w1310c00a0f00s0f10q0m00u0m10q0n10m0x00m0x10n
Endicott College|Beverly|MA|5|55|3044|669|0|0|1|0201i0300i0310h0a10u0b0420c00f0e00y0e10s0f01l0f1110m0130m10w0n10n0t00c0t10d0v10t0600f0610d0x00j0x10k0810i
Fisher College|Boston|MA|7|36|614|196|0|0|3|0201t0300p0310a0m0110m10j0n10g0x00a0x10e
Fitchburg State University|Fitchburg|MA|5|83|2237|445|1|0|2|020110300i0310g0a10o0b0220e00t0f10r0m00w0m10n0n10j0u00y0u10e0v00v0v10d0600n0610d0x10i
Framingham State University|Framingham|MA|5|83|2379|410|1|0|2|0200y0300n0310k0a10j0b02s0e00x0e10i0f10m0m00m0m10q0n10l0v10t0600c0610b0x10k
Gordon College|Wenham|MA|6|55|1241|418|0|0|1|020100300l0310e0a10h0c00b0c1070f00k0f10d0j0060j10e0m00v0m10t0n10f0p0080p10d0t0090t10a0u00u0u10m0v00u0v10m0600b0610a0x10j
Hampshire College|Amherst|MA|14|-1|839|95|0|0|1|030070310a0m00h0m10b0u0090u1090v0090v1090600706107
Harvard University|Cambridge|MA|1|146|7115|1204|0|0|1|0200u0300g0310f0w0330w13c0900m0910e0a10p0b0350c0080c1080e00v0e10q0f01i0f10t0j02v0j1290l00a0l10c0m00v0m10u0n10l0o00e0o10c0q00x0q10z0t00d0t10d0x00f0x10h0y00i0y10i1000v0g10z0k00c0k10s
Holyoke Community College|Holyoke|MA|11|-1|1238|105|1|1|0|0200k0300e0310b0c0040c1030m00i0m10k0x10f
Lasell University|Newton|MA|6|68|1176|353|0|0|1|020120300j0310l0w0150w1170a10o0f00w0f10k0m00v0m10s0n10g0x00i0x10m
Lesley University|Cambridge|MA|6|102|791|195|0|0|2|0200m0300e0310c0w00m0w10j0c0090m00m0m10o0n10e0t00d0t1080x10g
Massachusetts Bay Community College|Wellesley Hills|MA|11|-1|1396|56|1|1|0|0300f0m00i06004061040x10f
Massachusetts College of Liberal Arts|North Adams|MA|6|83|657|231|1|0|1|0200z0300j0c00b0e00q0e10k0f00g0m00r0m10m0n10m061050x10g0g0050g107
Massachusetts Institute of Technology|Cambridge|MA|5|-1|4489|986|0|0|1|0200u0300k0310g0900m0910l0a10n0b01x0f0110f10o0j01r0j1200m00u0m10x0n10k0o00e0q00v0q1140t00f0t10c0u01v0u11g0v01v0v11i0600u0610j0x00h0x10m0y00f0k105
Massachusetts Maritime Academy|Buzzards Bay|MA|5|83|1380|513|1|0|1|0201b0b03h0f01i0f10n0j0150j10c0m00t0m10o0n10i0v0150v10c0600k0610d0x10l
Massasoit Community College|Brockton|MA|18|-1|1608|69|1|1|0|0200m03009031070m00n0x108
Merrimack College|North Andover|MA|1|84|3815|843|0|0|1|020140300h0310l0a10j0b0330c00d0c1090e00v0e10q0f0110f10v0j10o0m0100m10x0n10p0p10t0t0070t10a0u01f0u11a0v01f0v11a0600k0610l0x00k0x10f0g11905109
Nichols College|Dudley|MA|5|55|1072|597|0|0|1|0201e0300i0310g0a10k0b0320c00e0c1060e00u0e10o0f0140f10p0m00u0m10z0n10l0t00d0t1090v0130v10b06007061020x00i0x10g0g00l0g10m
Northeastern University|Boston|MA|2|48|17326|697|0|0|1|020170300d0310h0w03l0w13x0a10v0e00s0e10t0j01i0j11q0m00x0m10x0q10z0x10j
Northern Essex Community College|Haverhill|MA|11|-1|943|134|1|1|0|0200w0300w031080m00s0v00d0v10406003061030x10b
Quincy College|Quincy|MA|11|-1|940|17|1|1|0|0300h
Quinsigamond Community College|Worcester|MA|11|-1|1962|60|1|1|0|0200d0300c031070m00i0x10a
Regis College|Weston|MA|6|68|791|356|0|0|1|0300k0310i0w01k0w11e0a10i0f00m0f10l0m00s0m10r0n10o0q0060q10d0t1090x00p0x10j
Roxbury Community College|Roxbury Crossing|MA|11|-1|687|123|1|1|0|0200d0300c0310c0m00n0m10c0n10g0u0060u1010v0040v1010x00b0x10c
Salem State University|Salem|MA|6|83|3722|315|1|0|2|0200w0300d0310g0a10k0c00c0e00x0e10r0f00z0f10m0m00r0m10m0n10m0t0070t1080x10j
Springfield College|Springfield|MA|5|100|1737|818|0|0|1|0201a0300m0310f0w02w0w1320a10r0b03q0c00i0d00o0d10i0f00v0f10y0m00v0m10z0n10n0q00o0q10p0t00c0t10a0x00o0x10j1000w
Springfield Technical Community College|Springfield|MA|11|-1|1613|82|1|1|0|0300g0m00h0m10i1000r10104
Stonehill College|Easton|MA|1|106|2505|730|0|0|1|020120300h0310s0w03f0w12m0a10p0b03h0c10b0e00x0e10n0f10z0m0100m1120n10o0p10j0t00d0t10b0x10k0810h
Suffolk University|Boston|MA|6|55|4167|459|0|0|2|0200y0300g0310g0w0220w12v0c0090c1050e00z0e10n0f10g0m0130m10x0n10i0t0090t1080x10l
Tufts University|Medford|MA|5|99|6928|1072|0|0|1|0201b0300j0310f0w0450w14e0910g0a10p0b02l0c00f0e00v0f01n0f10y0j01g0j11c0m00z0m10t0n10k0o00f0o10f0q00z0q1110t00f0t10e0x10l0k10n
University of Massachusetts-Amherst|Amherst|MA|0|9|22666|791|1|0|1|0200z0300h0311c0w02t0w14d0a10p0b0330e00r0f01a0f1110j11p0m00p0m10t0n10i0q00l0q10q0t107
University of Massachusetts-Boston|Boston|MA|6|81|9794|412|1|0|3|020140300h0310h0w01e0w11n0e00r0e10l0f0170f10i0m00s0m10v0n10m0t00a0t10b0x10i
University of Massachusetts-Dartmouth|North Dartmouth|MA|5|81|4616|519|1|0|1|020160300e0310d0a10j0b0360e00s0f10i0m00q0m10n0n10i0p1060t1060u0180u10s0v0150v10v0600k0610g0x10c
University of Massachusetts-Lowell|Lowell|MA|2|4|9406|647|1|0|2|020120300f0310f0w06g0w13n0a10o0e00w0f0180f1130m00u0m10v0n10g
Wellesley College|Wellesley|MA|6|100|2299|300|0|0|1|0310d0910k0a10j0c10a0f10m0j11l0m10q0n10m0q10j0t10a0u10p0v10s0610f0x10e
Wentworth Institute of Technology|Boston|MA|6|55|3622|452|0|0|1|020120300h0310d0c0090e00u0f01d0f10j0m00u0m10t0n10j0t00e0u0140u10i0v0150v10k0600f061060x00q0x10j
Western New England University|Springfield|MA|5|55|2543|675|0|0|1|0201e0300h0310j0a10p0b03c0c00b0e00u0e10n0f01c0f10p0m0110m1110n10l0p10f0t00c0t10b0v0150v10m0600c061080x10j100161010u
Westfield State University|Westfield|MA|5|83|3189|567|1|0|1|020130300f0310i0w02x0w12i0a10i0b0290c00g0c1090e00o0f10p0m00w0m10u0n10n0q10m0x10k
Wheaton College (Massachusetts)|Norton|MA|6|100|1769|494|0|0|1|020120300i0310f0w01y0w12209006091020a10n0f0140f10u0m00u0m10o0n10k0q10l0p00l0r10a0t0080t1070x10d0y00a0y10e
Williams College|Williamstown|MA|5|99|2076|962|0|0|1|0200w0300h0310g0a10p0b02f0c00b0c10a0e00s0e10o0f0130f10w0j01i0j1190l00j0l10k0m00t0m10s0n10j0o00f0o10g0q00v0q10u0t00a0t1090u01d0u11q0v01g0v11n0600s0610r0x10i1000l
Worcester Polytechnic Institute|Worcester|MA|5|100|5330|668|0|0|2|020110300i0310i0w02y0w12b0a10k0b02y0j01c0j11a0m00u0m10r0n10j0q0110q10p0x10f1000x
Worcester State University|Worcester|MA|5|83|3375|474|1|0|2|020120300m0310b0a10o0b02l0c00a0c1020e00u0e10p0f10m0m00t0m10s0n10i0u00p0u10n0v00p0v10m06005061070x10f
Allegany College of Maryland|Cumberland|MD|10|-1|773|126|1|1|0|020110300k0310c0m00g0m10d0n10e06001061020x10b
Anne Arundel Community College|Arnold|MD|10|-1|2923|140|1|1|0|0200s0300b0c00c0c1050f00u0m00s0m10f0x10b
Baltimore City Community College|Baltimore|MD|9|-1|771|41|1|1|0|0300g0310e0x10b
Bowie State University|Bowie|MD|3|-1|4302|438|1|0|2|0300g0310h0b03r0n10q0t1070u01i0u10y0v01h0v1120600e0610a0x10r05107
Carroll Community College|Westminster|MD|10|-1|808|81|1|1|0|0c0050m00i0m10h0v0090v10a06003061040x10f
Cecil College|North East|MD|10|-1|479|89|1|1|0|0200u0300d031070m00g0n10b0x10c
Chesapeake College|Wye Mills|MD|10|-1|402|88|1|1|0|020180300d0310a0n10b0x10a
College of Southern Maryland|La Plata|MD|10|-1|1650|127|1|1|0|0200o0300f031080c00a0m00o0m10j0n10e0x10d
Community College of Baltimore County|Baltimore|MD|10|-1|4001|263|1|1|0|0202a0300v0310l0f00r0m01a0m10k0n10e0v00b0v1030600406104
Coppin State University|Baltimore|MD|2|88|1548|208|1|0|2|0200w0300g0310d0w01i0w1110n10e0t0090t1080x10j05106
Frederick Community College|Frederick|MD|10|-1|1702|122|1|1|0|020110300e031070m00p0m10g0n10d0x10a
Frostburg State University|Frostburg|MD|3|95|2350|852|1|0|2|0201a0300m0310i0a10p0b0410d10t0f01p0f1130m00y0m10u0n10o0p00m0p10k0t00c0t1090u0180u1140v0180v1140600h0610f0x10m100191010l0g10s
Garrett College|McHenry|MD|18|-1|348|121|1|1|0|020150300g0310c0m10m0x10c1000i
Goucher College|Baltimore|MD|6|78|930|309|0|0|1|0300p0310j0w00u0w10x0a10f0c0080c1070f00n0f10f0m00x0m10t0p0090p10f0t00a0t1060x10f
Hagerstown Community College|Hagerstown|MD|10|-1|1137|179|1|1|0|0200v0300g031070w0150w10h0c0090m00n0m10e0n10c0x109
Harford Community College|Bel Air|MD|9|-1|1518|207|1|1|0|020140300f0310a0f0180m00u0m10j0n10f0t00c0t1070x10f
Hood College|Frederick|MD|6|91|1172|446|0|0|1|0200z0300f0310f0a10o0c00d0c1070e10p0f0160f10o0m0100m10o0n10j0p00c0p10b0t0040t1060u00c0u10h0v00c0v10h060070610a0x00a0x10g08108
Howard Community College|Columbia|MD|10|-1|2070|224|1|1|0|0300r0310b0f0160m00o0m10g0n10e0v00r0v10806008061040x10b0g00h0g10f
Johns Hopkins University|Baltimore|MD|18|44|5673|810|0|0|2|020180300e0310h0w0410w1420900l0910l0a10t0b02f0f01m0f1130m00u0m1110p00m0p10h0t00f0t10d0x10l0y00i1000g
Loyola University Maryland|Baltimore|MD|2|117|3845|466|0|0|1|0300g0310f0c0090f01h0f10t0j00q0j1110m00r0m10u0q0180q1170t00f0t10e0u10u0v10u0600f0610h0x10g
McDaniel College|Westminster|MD|5|44|1604|616|0|0|1|020140300m0310h0a10l0b02x0c00d0c1060f01d0f10o0m00r0m10t0n10o0p00e0p10a0t0090t1090u00x0u10l0v00y0v10m0600h061090x10k1000s1010d
Montgomery College|Rockville|MD|10|-1|5155|145|1|1|0|0200v0300i0310c0m00q0m10s0n10c0v0020v1010x10f
Morgan State University|Baltimore|MD|1|88|8376|408|1|0|2|0300h0310g0w01i0w11n0b03k0n10p0t00d0t1080x10j1000v0g10v05107
Mount St. Mary's University|Emmitsburg|MD|2|84|1679|893|0|0|1|0201f0300f0310m0w0500w13u0c00b0c1060f01a0f10s0m01b0m10t0n10m0p00r0p10o0t00e0t1090y00t0y10l0g0220g11d0510b
Notre Dame of Maryland University|Baltimore|MD|6|149|597|185|0|0|2|020120300i0310d0f10d0m00o0m10g0n10d0t10e0v10506005061070x10j
Prince George's Community College|Largo|MD|10|-1|2900|78|1|1|0|0200o0300f0310e0m00p
Salisbury University|Salisbury|MD|5|47|5815|702|1|0|2|0200v0300d0310d0w0340w11u0a10o0b03u0c0070c1060f01g0f1120m00z0m1120n10m0p00u0p10w0t00e0t1090x10m
St. Mary's College of Maryland|St. Mary's City|MD|6|149|1575|511|1|0|1|020130300d0310e0w01p0w11n0a10m0f01d0f10r0j00k0j10y0m00t0m10t0p00g0p10e0t0080t10c0x10h0k10i
Stevenson University|Owings Mills|MD|5|91|2805|811|0|0|1|020180300g0310h0a10r0b03t0c00f0c10b0e00v0e10o0f01u0f1120m0130m10y0n10t0p00c0p10l0t0090t10a0u00u0u10m0v00w0v10q0600c061090x00i0x10l0g10m0400k0410j
Towson University|Towson|MD|1|48|14381|597|1|0|2|0201a0300h0310e0w1350a10v0b02y0c0090c1080d10p0f01d0f10w0m10x0n10o0q00n0q10v0t10c0x10o
University of Maryland Eastern Shore|Princess Anne|MD|2|88|2263|274|1|0|1|020130300d0310f0w02b0w11k0c00c0c10d0n10h0x10k05106
University of Maryland-Baltimore County|Baltimore|MD|2|4|9412|491|1|0|2|020100300h0310e0w02y0w11y0f01c0f10x0m00v0m1100n10m0q00v0q10v0x10g
University of Maryland-College Park|College Park|MD|0|-1|29078|605|1|0|2|020120300f0310f0w12s0a10r0b03c0c0080c1090d10n0f01e0f10y0m00t0m10w0n10k0t10b0v00p0x10i1000v
Washington Adventist University|Takoma Park|MD|7|36|408|120|0|0|1|0300x0310c0m00y0m10e060060x108
Washington College|Chestertown|MD|6|44|880|391|0|0|1|0201a0300e0310c0a10m0c0080f01l0f10p0j00f0j10p0m00z0m10r0n10j0p00j0p10g0t00a0t1080x10c
Bates College|Lewiston|ME|5|99|1760|890|0|0|1|0200z0300h0310f0w04a0w13b0a10o0b02c0c00b0c1090f01e0f10v0j01e0j11f0l00b0l10a0m00w0m10u0n10h0o00b0o10a0q00v0q10l0t00f0t10a0x10k0g00b0g10b
Bowdoin College|Brunswick|ME|5|99|1872|795|0|0|1|0200y0300g0310d0w02u0w12t0a10l0b02c0c00a0c1080e00x0e10p0f01d0f10m0l0090l1090m00v0m10n0n10k0o00f0o10d0q00o0q10q0t00c0t10a0x10k0g110
Central Maine Community College|Auburn|ME|14|-1|1694|146|1|1|0|0200k0300k0310i0c0050m00i0m10m0n10d0v00c060080x10a
Colby College|Waterville|ME|5|99|2407|918|0|0|1|020170300i0310f0a10w0b02g0c00c0e00w0e10t0f01o0f1190j0140j10t0l00p0l10k0m0110m10u0n10j0o00f0o10j0q00q0q1140t00c0t1090u0190u1100v0180v1100600l0610g0x10p
Husson University|Bangor|ME|5|102|1899|527|0|0|2|020150300g0310h0a10n0b03p0c00f0c1060f00w0f10l0m00r0m10r0n10m0q00c0q10j0t1080u00j0u10h0v00k0v10k06007061090x10g
Kennebec Valley Community College|Fairfield|ME|14|-1|512|6|1|1|0|0c0040c10106001
Maine Maritime Academy|Castine|ME|5|102|859|273|1|0|1|0300f0310e0b0140c00d0f00t0f10k0m00m0m10o0q00h0q10d0600n061050x10g1000a1010c
Saint Joseph's College of Maine|Standish|ME|6|68|800|448|0|0|2|020140300i0310f0w02b0w11s0a10p0c00a0c1020f0150f10o0l0080l1080m00v0m10q0n10m0p0020p10a0x10j
Southern Maine Community College|South Portland|ME|14|-1|2843|131|1|1|0|0200l0300f0310d0c00a0c1040m00o0m10i0n10e0x10c
Thomas College|Waterville|ME|6|102|642|441|0|0|1|020160300q0310h0a10l0c0080e00m0f00u0f10j0m0100m10r0n10l0t00c0t1070u00s0u10h0v00v0v10j06008061060x10c
University of Maine|Orono|ME|1|4|7449|617|1|0|2|020150300g0310g0w03p0w13a0a10l0b0320e00s0e10o0m10t0n10l0q00s0q10w
University of Maine at Augusta|Augusta|ME|14|-1|1218|127|1|0|3|0200i0300d0310c0m00g0m10h0n10d0t1060v0070v1040600306101
University of Maine at Farmington|Farmington|ME|6|102|976|308|1|0|1|0200z0300j0310c0a10m0c0090f10g0l00q0l10g0m00t0m10n0n10l0u00j0u10e0v00i0v10c0600906108
University of Maine at Fort Kent|Fort Kent|ME|14|-1|329|94|1|0|3|0300h0310b0m00m0m10k0v0070v1060x10b
University of Maine at Presque Isle|Presque Isle|ME|6|102|1279|157|1|0|2|0200m0300i0310b0c0080m00l0m10n0n10e0v0090v10606007061040x10e
University of New England|Biddeford|ME|5|55|2114|495|0|0|1|0300k0310f0a10l0b02y0c0090c1070e00t0e10o0f0110f10p0m00v0m10q0n10k0p10q0v10v0600d0610h0x10d0g10p
University of Southern Maine|Portland|ME|6|81|3379|609|1|0|3|020150300m0310l0w02k0w1290a10r0c00d0c1060e00y0e10m0f0190f10t0m00z0m1110n10o0t00e0t1070x10i10015
Washington County Community College|Calais|ME|14|-1|318|24|1|1|0|0300h03107
York County Community College|Wells|ME|14|-1|480|59|1|1|0|0200j0w0090w1090c0040c1020m00g
Adrian College|Adrian|MI|5|85|1593|918|0|0|1|0201z0300s0310i0w02k0w1200b04x0c00e0c10h0d10i0e00s0e10q0f00w0f10r0j0050j10b0m00u0m10u0n10l0t00d0t10c0x00i0x10p1001g1010i0g11005008051090810a
Albion College|Albion|MI|5|85|1294|763|0|0|1|0201g0300u0310h0w02s0w12z0b03d0c0080c1070f0120f10h0m00q0m10s0n10r0p00f0p10e0t0070t10c0x10s1000m1010e
Alma College|Alma|MI|5|85|1128|882|0|0|1|0201t030100310n0w02f0w12d0b04o0c00d0c10a0f00l0f10j0m0100m10m0n10v0p00b0p10c0t0070t10c0x10q1000p1010i0g00t0g1360510c
Alpena Community College|Alpena|MI|10|-1|469|85|1|1|3|0200r0300e0310a0n10f060070x10c
Andrews University|Berrien Springs|MI|14|-1|1095|67|0|0|0|0300c0m00n0m10k0x10c
Aquinas College|Grand Rapids|MI|8|152|969|716|0|0|1|020140300k0310k0c00a0c1080e00r0e10e0f0180f10f0m00y0m10u0n10k0q00s0q10n0u01j0u1190v01j0v1190600t0610h0x00h0x10o0g00p0g10s0500e0510c
Bay de Noc Community College|Escanaba|MI|10|-1|561|93|1|1|0|0200q0300j0310a0n10c06006061070x10d
Calvin University|Grand Rapids|MI|5|85|3002|894|0|0|1|020150300m0310m0b0320c00e0c1090f01d0f10n0m00x0m10u0n10p0q01b0q11c0t00d0t10f0u0200u11z0v01x0v11y0600q0610l0x00i0x10l0g10p
Central Michigan University|Mount Pleasant|MI|0|87|8666|553|1|0|2|020150300h0310g0w13w0a10v0b03e0c0070c1080d10k0f10y0m10w0n10o0600e0x10h1000u
Cleary University|Howell|MI|7|152|540|369|0|0|3|0201m0300g0310f0c00b0c1090e00q0m00x0m10z0n10m0u00q0u1070v00q0v10706009061011000s0g00f0500g05109
Cornerstone University|Grand Rapids|MI|7|152|1022|626|0|0|2|0201j030110310v0c00a0c1090m01c0m1190n10x0t10b0u01m0u11f0v01m0v11f0600p0610n0x00g0x10h1000w0g10g
Davenport University|Grand Rapids|MI|3|65|1866|850|0|0|3|020190300g0310c0w0310w12g0b03s0c00o0c10d0f00u0f10q0m00r0m10y0n10o0q00n0q10i0t00b0t10a0x10j1000o1010a0g147
Delta College|University Center|MI|11|-1|2276|147|1|1|0|020160300m0310e0c0080m10r0n10k0x10e
Eastern Michigan University|Ypsilanti|MI|0|87|7741|670|1|0|2|0201c0300f0310m0w02z0w13u0b03b0c00a0c10a0d10k0f10y0j11c0m1100q10w0t10a0x10l
Ferris State University|Big Rapids|MI|18|65|6557|547|1|0|2|0300j0310d0w03f0w12v0b03z0c00b0c10b0e00u0m10w0n10m0t00a0t10a0x10k
Glen Oaks Community College|Centreville|MI|10|-1|340|80|1|1|0|0200r0300b0310c0c0070n10d0x10a
Gogebic Community College|Ironwood|MI|10|-1|344|44|1|1|0|0300f0310a0x10b0g008
Grace Christian University|Wyoming|MI|16|-1|494|179|0|0|3|020100300r031080w00i0w10c0c0030m00o0m10f0n10c0t1090x109
Grand Rapids Community College|Grand Rapids|MI|10|-1|3681|186|1|1|0|020100300m0310e0c00b0m00q0m10o0n10g0600b061080x10i
Grand Valley State University|Allendale|MI|3|65|17131|943|1|0|2|020160300h0310l0w07j0w1500b03x0c00a0c1090f10v0m10u0n10l0q00z0q10z0t0090t10a0x10i100151010m
Great Lakes Christian College|Lansing|MI|16|-1|179|107|0|0|1|030120310b0m00n0m10m0x10d
Henry Ford College|Dearborn|MI|10|-1|4053|108|1|1|3|0200z0300b0310c0c0060n10d0x10f1000g
Hope College|Holland|MI|5|85|3236|840|0|0|1|020120300o0310h0w04k0w15d0b03d0c0090c10a0f0160f10p0m00y0m10r0n10n0q0100q10u0t00e0t10d0x10k
Jackson College|Jackson|MI|10|-1|1185|181|1|0|3|0200z0300f0310f0c0080m00i0m10l0n10e06006061030x10c0500805108
Kalamazoo College|Kalamazoo|MI|5|85|1137|439|0|0|1|020180300j0310h0b02w0c0080c1070f00x0f10i0m00m0m10o0n10i0q00g0q10i0t00e0t10f0600h0610n0x10m
Kalamazoo Valley Community College|Kalamazoo|MI|9|-1|1576|78|1|1|0|0200r0300e0310b0n10c0x10e
Kellogg Community College|Battle Creek|MI|10|-1|888|124|1|1|0|0200u0300f0310f0m10k06008061080x10c0500805108
Kirtland Community College|Grayling|MI|10|-1|545|70|1|1|0|030090310b0c0060v00d0v10306007061070500705107
Kuyper College|Grand Rapids|MI|16|-1|129|56|0|0|0|0300f0310c0m00l0x108
Lake Michigan College|Benton Harbor|MI|10|-1|989|138|1|0|3|0200v0300d0310d0m00m0m10e0n10f06007061090x10e
Lake Superior State University|Sault Ste Marie|MI|4|65|1156|251|1|0|1|0300i0310i0w01z0w11u0c0080c1050e00t0p0030p1020t0070t1060x10i
Lansing Community College|Lansing|MI|10|-1|2901|182|1|1|0|0201j0300c0310f0n10k0v00o0v10f0600l061080x10c
Lawrence Technological University|Southfield|MI|7|152|1536|633|0|0|2|020190300y0310f0b02x0c00e0c1090e01i0e10e0f00p0f10h0m01i0m1100n10l0t0070t1090u00p0u10e0v00q0v10d0600h061080x00i0x10p0500f0510d
Macomb Community College|Warren|MI|10|-1|4875|137|1|1|0|02013030090310e0w00o0w10i0n10i0x10f
Madonna University|Livonia|MI|7|152|1329|828|0|0|3|0201s0300z031120b03n0c00d0c10h0f01a0f10p0m0170m11j0n1110u01j0u11b0v01o0v116060050610e0x10z0g1180500b0510b
Michigan State University|East Lansing|MI|0|29|38406|866|1|0|2|020140300g0310g0w03t0w15j0a10o0b03b0c0090c10a0d10j0e00q0j12h0m00s0m10w0n10o0t0090t10a0x10l10012
Michigan Technological University|Houghton|MI|3|65|5761|425|1|0|1|0300h0310f0b03h0e00t0l00a0l10a0m10r0t00a0t1090v00y0v10k0600y0610k0x10j
Mid Michigan College|Harrison|MI|10|-1|960|106|1|1|0|0200s0300f0310f0n10k06004061010500805109
Montcalm Community College|Sidney|MI|10|-1|388|96|1|1|0|0300e0310e0c0090600b061080x10e0g005050080510d
Mott Community College|Flint|MI|10|-1|1940|127|1|1|0|020100300c0310c0c0080c1050n10e0600c061070x10a1000b
Muskegon Community College|Muskegon|MI|10|-1|1093|245|1|1|0|0200q0300g0310c0c0080m00l0m10j0n10d0u00h0u10h0v00h0v10h06006061060x10c1000m0g0040500605106
North Central Michigan College|Petoskey|MI|10|-1|564|71|1|1|0|0300j0310a0v0020v10406005061070x10g
Northern Michigan University|Marquette|MI|3|65|5750|556|1|0|2|0300h0310h0b02p0c0090c10b0e00s0f10x0l0060l1090m00s0m1100q00u0q10y0u11e0v11e0610q0x10k1010s0g00a0g10h
Northwood University|Midland|MI|3|-1|1336|568|0|0|2|0201i0300i0310h0w01t0w1140b03t0c00k0c1080f0110f10m0m0130m10z0n1160t0090t1080x10h
Oakland Community College|Auburn Hills|MI|10|-1|4116|66|1|1|0|0300b0310b0c0080n10h06006061020x10b
Oakland University|Rochester Hills|MI|2|75|10179|394|1|0|3|0200z0300f0310f0w01t0w12i0c0080c1090m00p0m10q0n10m0q00n0q10y0t1080x10j
Rochester University|Rochester Hills|MI|7|-1|663|356|0|0|2|0200z0300j0310k0c0090c1060f10e0m00m0m10v0n10j0u00h0u1060v00h0v1060600d061070x10j1000t101070g10b0500e0510f
Saginaw Valley State University|University Center|MI|3|65|5278|699|1|0|2|020140300g0310d0w04o0w12w0b0430c00d0c10a0f10g0m00x0m10z0n10o0q00r0q10q0t1080x10j
Schoolcraft Community College District|Livonia|MI|10|-1|3030|214|1|0|3|020160300f0310i0c0080e00p0m00w0m10n0n10k06004061010x10b0500805107
Siena Heights University|Adrian|MI|8|152|1127|887|0|0|2|0201n0300q0310t0w01y0w1230b03o0c00k0c10d0f0110f10k0m01c0m11j0n10u0x00c0x10t100131010l0g1140500g0510b
Southwestern Michigan College|Dowagiac|MI|10|-1|963|85|1|1|0|0300e0310d06008061070x10f1000s
Spring Arbor University|Spring Arbor|MI|8|56|901|556|0|0|2|0201f0300u0310w0w02h0w1350c00d0c1090m0160m11c0n10k0t00h0t10g0x10h0g0080g10h0500f0510j
St Clair County Community College|Port Huron|MI|10|-1|1049|179|1|1|0|0200v0300e0310e0w00k0w10e0c0070m00p0m10g0n10g0x10e0g00305005
The University of Olivet|Olivet|MI|5|85|858|666|0|0|1|020150300v0310d0b03v0c00d0c1070m0180m10p0n10h0p0030p1060t0090t1090u0100u10r0v00x0v10s0600b061090x00h0x10p100170500h0510h
University of Detroit Mercy|Detroit|MI|2|75|2254|437|0|0|2|0300i0310f0w02q0w12e09006091080c00b0c1090f01e0f10v0m00z0m1130n10v
University of Michigan-Ann Arbor|Ann Arbor|MI|0|-1|32917|1088|1|0|2|020160300g031100w03t0w14f0a10s0b03v0c00a0c1090d00p0d10l0e00r0f01k0f1170j1260m00u0m10x0n10p0q0140q10x0t00a0t1090x10n0y10o1000z
University of Michigan-Dearborn|Dearborn|MI|7|152|5053|241|1|0|3|0200y0300h0310h0c0090c10a0f00v0m00t0m10m0n10l06008061080x10f0500b05109
Wayne County Community College District|Detroit|MI|10|-1|1779|70|1|1|0|0300i0310c0c0040600f061070500805106
Wayne State University|Detroit|MI|3|65|12655|453|1|0|3|020100300f0310f0w12q0900g091090b03a0c00e0c1060n10k0q00s0q10m0t0090t1080600m0x10h
Western Michigan University|Kalamazoo|MI|0|87|10971|435|1|0|2|0200x0300g0310f0w1260b0350c1090d10k0e00t0m00v0m10x0n10o0t00b0t1080x10f
Alexandria Technical & Community College|Alexandria|MN|11|-1|1030|155|1|1|0|0200t0c0090c1050m00i0m10c0x10f
Anoka-Ramsey Community College|Coon Rapids|MN|11|-1|1882|107|1|1|0|0200t0300f0310a0m00m0m10e0x108
Augsburg University|Minneapolis|MN|5|93|2368|508|0|0|2|020180300k0310f0b02y0c00c0c1040e00t0e10q0f10k0m00u0m10n0n10g0u00p0u10b0v00p0v10b0600c061060x10m100131010c
Bemidji State University|Bemidji|MN|3|110|2303|406|1|0|2|0201n0300j0310h0w10w0b03a0c00g0c1090e00r0e10r0m10y0n10k0t10a0x10i
Bethany Lutheran College|Mankato|MN|6|151|656|315|0|0|1|0201e0300p0310p0c0090c1070m00z0m10n0n10h0t0070t1080u00e0u10i0v00e0v10i060080610a0x10r
Bethel University|Saint Paul|MN|5|-1|1643|624|0|0|0|0201h0300g0310i0b02q0c00e0c10a0e00r0e10o0m00r0m10i0n10j0t00c0t10c0u01t0u11c0v01p0v11a0600o0610e0x10i
Carleton College|Northfield|MN|5|93|2086|476|0|0|1|0200z0300e0310d0w02f0w11k0b0240c0080c1070m00v0m10y0n10j0q00r0q10y0t0090t10b0x10f
Central Lakes College-Brainerd|Brainerd|MN|11|-1|965|131|1|1|0|0200g0300i0310c0b0140n10c0x10d
Century College|White Bear Lake|MN|11|-1|2582|42|1|1|0|0200t0x10d
Concordia College at Moorhead|Moorhead|MN|5|-1|1785|689|0|0|1|0201f0300h0310k0b03i0c00b0c1090e00x0e10v0m00w0m10n0n10x0q10c0t00b0t1090u01c0u1160v01e0v11b0600d0610d0x10t1000t
Concordia University-Saint Paul|Saint Paul|MN|3|-1|2309|515|0|0|3|020130300i0310g0b0340c00a0c1060f10t0m10w0n10l0q10n0u01k0u1110v01c0v10z0600b061080x10e
Crown College|Saint Bonifacius|MN|5|151|622|394|0|0|2|020170300o0310d0w01n0w11f0b02h0c0060c1060m00s0m10o0n10e0t00a0t1080x10j
Dakota County Technical College|Rosemount|MN|10|-1|1389|120|1|1|0|020140300e0m00q0m10f0n10b0x10e
Gustavus Adolphus College|Saint Peter|MN|5|93|1843|1020|0|0|1|0201x0300z0310k0w0510w13q0b03v0c00t0c10f0d10m0e0110e10v0m0170m10y0n10n0p0190p11j0t0160t11a0x10k
Hamline University|Saint Paul|MN|5|93|1719|526|0|0|2|020160300l0310l0w01d0w11n0b0270d10t0e00s0e10p0f10k0m0120m10y0n10j0q0070q10e0t00d0t10b0x10h
Leech Lake Tribal College|Cass Lake|MN|17|-1|114|8|1|1|0|03008
Macalester College|Saint Paul|MN|5|93|2099|546|0|0|1|020130300f0310g0w02y0w1270b01t0c00a0c10a0m00y0m10w0n10k0q00p0q1130t0090t10a0x10l0y10g
Martin Luther College|New Ulm|MN|5|151|601|364|0|0|1|0200i0300f0310g0b0180c00f0c1090m00w0m10l0n10f0t00c0t10c0u00p0u10k0v00t0v10q0600k0610k0x10f
Minnesota North College|Hibbing|MN|11|-1|1493|452|1|1|0|0203e0301s0310q0b02a0n11c0x11o1000810102
Minnesota State Community and Technical College|Fergus Falls|MN|11|-1|1704|114|1|1|0|0200f0300g031050b01h0c0070n10b0x107
Minnesota State University Moorhead|Moorhead|MN|3|110|2598|446|1|0|2|0300f0310e0w02w0w11u0b0380c1060m10u0n10h0q10j0t1080x10m1000t
Minnesota State University-Mankato|Mankato|MN|3|110|10018|833|1|0|3|020170300f0310h0w04j0w16h0b0340c00a0c10a0e00t0e10p0m1170n10l0q11b0t10d0x10l1000v
Minnesota West Community and Technical College|Worthington|MN|11|-1|879|190|1|1|0|0200x0300g0310c0b01q0c1010m00p0n10c0x10h1000c
North Central University|Minneapolis|MN|6|151|641|266|0|0|1|0200r0300m0310o0w0110w1100c00b0c1070m00s0m10i0n10g0x10h
Northland Community and Technical College|Thief River Falls|MN|11|-1|837|102|1|1|0|0200s0300g0310c0n10d0x1071000c10103
Oak Hills Christian College|Bemidji|MN|16|-1|63|27|0|0|1|030090m00b0600506102
Ridgewater College|Willmar|MN|11|-1|1258|76|1|1|0|0200o0300g031070n10a0x10a10009
Riverland Community College|Austin|MN|11|-1|908|98|1|1|0|020110300l031090m00p0x106
Rochester Community and Technical College|Rochester|MN|11|-1|1458|190|1|1|0|0200t0300d0310b0b0240m10e0n10b0x10d1000n
Saint Cloud State University|Saint Cloud|MN|4|110|4008|420|1|0|3|020130300g0310f0w11x0e00r0e10q0m00v0m10r0n10l0q0170q1100t1070x10i10019
Saint Mary's University of Minnesota|Winona|MN|6|93|879|416|0|0|2|0201f0300i0310k0w01p0w11g0e00w0e10r0m0120m1140n1130t00a0t10d0x10f
Southwest Minnesota State University|Marshall|MN|3|110|1643|474|1|0|2|0201c0300f0310f0w0210w12h0b0300c1090m10r0n10g0q10s0x10f1000v
St Catherine University|Saint Paul|MN|6|93|1645|184|0|0|2|0310l0w10u0c10b0e10o0m10w0n10l0q10n0t1080x10e
St Cloud Technical and Community College|Saint Cloud|MN|11|-1|1629|90|1|1|0|0200u0300f0310c0n10g0x10h
St Olaf College|Northfield|MN|5|93|3066|793|0|0|1|020150300f0310e0b02s0c00a0c1070e00s0e10x0l0060l1090m00u0m10y0n10i0q10t0p00k0t00a0t10c0u01z0u11k0v01z0v11k060160610t0x10n0g00d0g10g
The College of Saint Scholastica|Duluth|MN|5|93|1623|524|0|0|2|0201m0300j0310g0b01v0c0090c1060e00r0e10p0l00l0l10i0m00y0m10t0n10l0t00c0t10e0u00p0u10o0v00n0v10m0600g0610j0x10j
University of Minnesota-Crookston|Crookston|MN|4|110|1196|239|1|0|2|0201i0300g0310e0c00b0c1080m10s0n10q0t10a0600a0610a0x10e08112
University of Minnesota-Duluth|Duluth|MN|3|110|6974|528|1|0|2|020110300g0310f0w02g0w13x0b02t0e00r0e10n0m10v0n10k0t10b0x10i
University of Minnesota-Morris|Morris|MN|5|151|883|419|1|0|1|020110300h0310f0w01x0w11r0b01z0c00b0c1040m00r0m10l0n10l0q00e0q10l0t10a0x10i
University of Minnesota-Twin Cities|Minneapolis|MN|0|-1|29812|700|1|0|1|020120300g0310l0w01k0w13l0b0390c00a0c1080d10m0e00q0e10q0j11s0m10t0n10k0q00u0q10w0t10a0x10h1000t
University of Northwestern-St Paul|Saint Paul|MN|5|151|1324|393|0|0|1|020160300k0310g0b0250c00c0c1060m01e0m10s0n10s0t0090t1090u00d0u10h0v00f0v10i06007061090x10h
University of St Thomas|Saint Paul|MN|1|-1|6126|688|0|0|2|020110300g0310h0w02t0w14f0b0320c0080c1080e00u0e10m0m00t0m10v0n10o0q00r0q1140t10a0x10j
Winona State University|Winona|MN|3|110|4457|456|1|0|2|0201s0300i0310f0b03c0c00b0c1080d10p0m10v0n10o0t10b0u1140v1140600c0610k0x10h
Avila University|Kansas City|MO|7|77|1179|477|0|0|2|0201t0300v0310d0b03g0m00u0m10q0n10v0t0070t1060x10o1000t1010n0g1160500e0510c
Calvary University|Kansas City|MO|16|-1|107|32|0|0|2|0300e0310a0x108
Central Christian College of the Bible|Moberly|MO|16|-1|115|53|0|0|1|0300a031080m00p0x10a
Central Methodist University-College of Liberal Arts and Sciences|Fayette|MO|7|-1|1037|856|0|0|3|0202b03012031100w0240w1210b03i0c00g0c10c0m01m0m11r0n11u0x1131000z1010s0500805107
College of the Ozarks|Point Lookout|MO|7|128|1426|130|0|0|1|020100300f0310d0v00e0v10c0600a0610b0x10j
Columbia College|Columbia|MO|7|-1|2464|444|0|0|0|020170300h0310g0w02y0w1220c00f0c1080f00l0m0160m10p0n10l0x10m0g10m0510c
Crowder College|Neosho|MO|9|-1|1645|277|1|1|0|0201n0310d0w01l0w1100c00b0c1060m00x0m10p0n10j
Culver-Stockton College|Canton|MO|8|72|779|595|0|0|1|0201v0300y0310k0w0100w10s0b04p0c0050c1010f10h0m01a0m1100n11h0x00k0x10n0g00c0500605107
Drury University|Springfield|MO|4|66|1368|526|0|0|2|0201a0300i0310g0w02b0w11f0c00e0c10a0m01e0m1100n10n0q0130q10p0t00e0t10a0x10l1000x0g111
East Central College|Union|MO|10|-1|1066|114|1|1|0|020190m00p0m10f0n10e0x10f
Evangel University|Springfield|MO|7|77|1220|538|0|0|1|020140300o0310h0b03q0c00a0c1040m0130m1110n10r0t00k0t10g0u00x0u10s0v00x0v10w0600e061090x10l
Hannibal-LaGrange University|Hannibal|MO|7|3|359|210|0|0|1|0200x0300q0310a0w00t0w1130c0060m00x0n10h0x10h
Harris-Stowe State University|Saint Louis|MO|7|3|837|167|1|0|2|0200r0300e0310f0m0140m10k0n10g0v00c0v1050x10i
Jefferson College|Hillsboro|MO|9|-1|1523|160|1|1|0|0200x0300c0310f0m00o0m10h0n10i060070610c0x10d0g009
Lincoln University|Jefferson City|MO|3|-1|1263|349|1|0|1|0200p0300f0310e0b01x0c0070c1050m01a0m10i0n1140u00r0u10n0v00r0v10n0610a
Lindenwood University|Saint Charles|MO|1|113|4060|562|0|0|0|020110300g0310e0w11p0b0320c0090c1080e00t0e10p0f10w0m00x0m10p0n10n0t107060010x00k0x10m1010n0g11h0410e
Maryville University of Saint Louis|Saint Louis|MO|4|-1|3656|641|0|0|2|0201a0300e0310f0w03v0w12y0a10n0c0080c1070f01i0f10t0m00y0m10s0n10l0p00c0p10c0t0070t1070x00k0x10l1000w05106
Metropolitan Community College-Kansas City|Kansas City|MO|18|-1|5180|175|1|1|0|020160300e0310c0c0060c1030m00v0m10r0n10n06002061010x10e
Midwestern Baptist Theological Seminary|Kansas City|MO|16|-1|503|86|0|0|2|0300h0m00n0m10o06005061050x10c
Mineral Area College|Park Hills|MO|18|-1|1287|280|1|1|0|0201h0300d0310d0w0140w10x0c00c0m00x0m10j0n10x0x10e
Mission University|Springfield|MO|7|-1|336|219|0|0|1|020290301d0310q0c00c0m00g0n10j0x10g
Missouri Baptist University|Saint Louis|MO|7|3|1298|789|0|0|3|02021030180310n0b02y0c00e0c1070f00n0f10m0m0180m1110n10u0t00c0t1080u00g0u1080v00g0v1080600d061080x00x0x10z100121010k0g00p0g10y0500g0510h
Missouri Southern State University|Joplin|MO|3|86|2485|531|1|0|3|020140300g0310k0w02t0w1340b03x0c00g0c10b0m10v0n10o0x10j
Missouri State University-Springfield|Springfield|MO|1|-1|11508|538|1|0|3|0200v0300h0310e0w13o0b02r0c0070c10b0m00u0m10v0n10n0q00j0q1100t10a0x10j0g1130410k
Missouri State University-West Plains|West Plains|MO|9|-1|738|136|1|1|0|0201e0300n0n10g0x10e
Missouri University of Science and Technology|Rolla|MO|3|66|5089|659|1|0|2|020190300g0310f0w06a0w11s0b03r0c00b0m0140m10u0n10m0p00l0x00i0x10g
Missouri Valley College|Marshall|MO|7|72|1381|648|0|0|1|020100300e0310h0b01l0c00d0c1070f00k0f10r0m00r0m10u0n10l0t00f0t1090u00h0u10h0v00i0v10h06005061090x00i0x10l1001w1010h05009051030i00f0i109
Missouri Western State University|Saint Joseph|MO|3|86|1975|458|1|0|2|020190300f0310d0w01v0w11u0b03h0c00a0c1060f10p0m10v0n10q0t1070x10m
Moberly Area Community College|Moberly|MO|9|-1|1767|109|1|1|0|020120300i0310c0n10l
North Central Missouri College|Trenton|MO|18|-1|833|96|1|1|0|0200x0300g0310f0c0050c1020n10g
Northwest Missouri State University|Maryville|MO|3|86|3963|565|1|0|1|0201j0300f0310i0w03s0w12t0b03x0c1070m10s0n10r0t00a0t1090x10i
Ozark Christian College|Joplin|MO|16|-1|506|73|0|0|2|0300f0310c0m00i06009061070x10c
Park University|Parkville|MO|7|72|2507|895|0|0|3|0203k0301z0311b0c00i0c10a0e00q0m02g0m11y0n11k0u00v0u10o0v0130v10u0600j0610e0x01h0x11q0410s
Rockhurst University|Kansas City|MO|4|66|1485|679|0|0|1|0201q0300i0310k0c00g0c10b0f01h0f1140m0260m11m0n10n0q00g0p10i0t00b0t1080u01a0u10w0v0190v10w0600u0610n0x00j0x10k
Saint Louis Community College|Bridgeton|MO|10|-1|4736|159|1|1|0|0200w0300g031090m00q0m10j0n10m0x10e0g00h0g104
Saint Louis University|Saint Louis|MO|2|9|6700|478|0|0|1|020100300g0310f0w02u0w1340a10i0m0100m10v0n10h0q00y0q10o0t0080t1080x10l
Southeast Missouri State University|Cape Girardeau|MO|1|113|5648|448|1|0|2|020110300e0310f0w02u0w12b0b02w0d10j0m10o0n10m0t1070x10l
Southwest Baptist University|Bolivar|MO|3|66|1057|584|0|0|2|0201a0300i0310f0b0350m00z0m1140n10r0t00a0t1070u01b0u1130v01b0v1130600m0610f0x10t0g10h0410i
St Charles Community College|Cottleville|MO|9|-1|3192|121|1|1|0|020110m00n0m10l0n10k0v0080v1040600606102
State Fair Community College|Sedalia|MO|9|-1|1952|194|1|1|0|020180300b0310d0c0030c1040m00o0m10j0n10j0v00m0v10l0600706107
Stephens College|Columbia|MO|7|3|379|77|0|0|1|0310f0m10k0n10i0x10o
Three Rivers College|Poplar Bluff|MO|9|-1|1336|118|1|1|0|020130300e0310f0n10m
Truman State University|Kirksville|MO|3|66|2459|493|1|0|1|0200u0300h0310h0w02b0w12k0b02m0c1070m00y0m10x0n10k0p00k0p10k0t10a0x10g
University of Central Missouri|Warrensburg|MO|3|86|4857|644|1|0|2|0201m0300f0310c0w04e0w12v0b04g0c00c0c1060m10s0n10g0x10l100180510b
University of Health Sciences and Pharmacy in St. Louis|Saint Louis|MO|7|3|335|366|0|0|1|0200x0300k0310l0c0060c1070f10n0m00l0m10l0n10t0u0070u10q0v00a0v10s060070610a0x00e0x10b0g00c
University of Missouri-Columbia|Columbia|MO|0|3|22978|685|1|0|3|0201d0300i0310g0w03n0w13b0b03e0c00a0c1070d10m0m10u0n10p0q00v0q10y0t1090x10m10014
University of Missouri-Kansas City|Kansas City|MO|2|147|5982|342|1|0|3|0300g0310f0w02r0w12h0c0080m00z0m10s0n10r0t1090x10g
University of Missouri-St Louis|Saint Louis|MO|4|66|3797|322|1|0|3|020160300d0310c0w01m0w10x0c0090c1070m00q0m10r0n10i0p00n0p10k0t0080t1080x10i
Washington University in St Louis|St. Louis|MO|5|150|7509|690|0|0|1|0200z0300i0310h0w03q0w14h0b02y0c10a0m00x0m10w0n10l0q00x0q1130t00d0t10e0x10o
Webster University|Saint Louis|MO|6|141|1980|298|0|0|2|020180300p0310l0c0090m00u0m10n0n10f0t00c0t1090u00o0u10d0v00o0v10b06007061060x10p
Westminster College|Fulton|MO|5|-1|619|469|0|0|1|0201m0300s0310k0b02d0c00d0c1070m0160m10p0n10s0t0080t1070u00k0u10b0v00k0v10b06008061030x00i0x10q1000l1010a
William Jewell College|Liberty|MO|3|66|879|636|0|0|1|0201d0300h0310f0w01l0w11c0b0330c00c0c10c0f01a0f10n0m01c0m1120n10l0p00p0p10h0t00e0t1080x10m1010q0z00g0z10b
William Woods University|Fulton|MO|7|3|1036|698|0|0|1|0201e0300v0310d0w0220w1250b0240c00z0c10a0f00k0m0100m10v0n10s0t00n0t10b0x10y1000h1010n0g10d0500705107
Alcorn State University|Alcorn State|MS|1|140|2058|400|1|0|1|0200z0300d0310f0w0220w1240b03a0m10i0n10m0t0080t1080x10d
Belhaven University|Jackson|MS|5|51|1142|448|0|0|2|0201n0300o0310m0w01j0w1170b02w0c00c0m0110m10v0n10n0t00e0t1070x10h
Blue Mountain Christian University|Blue Mountain|MS|7|-1|478|345|0|0|1|0201g0300s0310q0c00e0c1080m01a0m10b0n10k0t0060t1060v00f0v10d0600f0610d0x10k05006051030z00k0z10a
Coahoma Community College|Clarksdale|MS|9|-1|988|149|1|1|0|0200v0300f0310c0b01t0n10e0v0070v105
Copiah-Lincoln Community College|Wesson|MS|9|-1|1683|217|1|1|0|0200w0300e0310c0b01t0c0070m00p0m10q0n10i0t00a0t108
Delta State University|Cleveland|MS|3|70|1432|341|1|0|2|020160300l0310n0b02z0c0080m00s0m10l0n10n0p00o0p10o0t0090t10506106
East Central Community College|Decatur|MS|10|-1|1333|216|1|1|0|0200v0300e0310f0b01t0c0070m00n0m10f0n10j0p1020t0070t1070600706104
East Mississippi Community College|Scooba|MS|9|-1|2308|224|1|1|0|020150300f0310d0b01t0c0080m00n0m10k0n10k0i00a0i109
Hinds Community College|Raymond|MS|9|-1|5002|290|1|1|0|0200y0300d0310e0b01t0c0060m00p0m10p0n10l0t0090t1060u00a0u10e0v00d0v10f
Holmes Community College|Goodman|MS|10|-1|3105|198|1|1|0|0200w0300d0310c0b01s0m00o0m10n0n10k0t00a
Itawamba Community College|Fulton|MS|10|-1|3215|221|1|1|0|0200v0300f0310d0b01q0c0070m00o0m10n0n10i0t0070t1080x10d
Jackson State University|Jackson|MS|1|140|4142|470|1|0|2|020120300h0310h0w02f0w11z0b03s0m1150n10q0t0070t1070x10h05106
Jones County Junior College|Ellisville|MS|9|-1|2795|229|1|1|0|0200v0300d0310c0b01t0c00a0m00l0m10o0n10k0t00a0t1080x10f
Meridian Community College|Meridian|MS|10|-1|1880|266|1|1|0|020120300k0310e0w01m0w10m0c0060m00r0m10p0n10k0p0020p1030t0080t10a0x10d
Millsaps College|Jackson|MS|5|134|543|386|0|0|1|0201l0300j0310j0w00h0w10s0b0350c0090c1050m00t0m10m0n10i0p0060p1090t0080t1080x10j
Mississippi College|Clinton|MS|3|71|2441|448|0|0|1|020140300m0310m0b0330c00a0c1080m0100m1100n10i0t00a0t10a0v0140v10r0600o0610d0x10l
Mississippi Delta Community College|Moorhead|MS|10|-1|1194|135|1|1|0|0200r0300f0310f0b01m0n10k
Mississippi Gulf Coast Community College|Perkinston|MS|9|-1|4542|299|1|1|0|0200w0300e0310d0b01t0c0090m00p0m10p0n10l0t00a0t1090g10o
Mississippi State University|Mississippi State|MS|0|71|16864|471|1|0|2|020150300i0310q0w01l0w12r0b0320c00c0c1070m1150n10m0t00a0t1090x10j
Mississippi University for Women|Columbus|MS|6|141|1446|259|1|0|2|0200v0300f0310i0w0140w11d0c00c0c1050m00k0m10h0n10n0t0080t1070x10e
Mississippi Valley State University|Itta Bena|MS|1|140|1037|333|1|0|1|0200x0300i0310i0w01l0w1150b02q0m10k0n10j0t0050t1050x10j
Northeast Mississippi Community College|Booneville|MS|9|-1|2524|191|1|1|0|0200z0300f0310c0b01t0c0090n10h0t0070t10606006061050x10e
Northwest Mississippi Community College|Senatobia|MS|10|-1|4622|278|1|1|0|0200w0300g0310g0b01t0c00c0c1070m00q0m10q0n10m0t0090t1090x10g
Pearl River Community College|Poplarville|MS|9|-1|4102|238|1|1|0|0200y0300b0310f0b01s0c00b0c1050m00p0m10k0n10g0x10f0i00f0i107
Rust College|Holly Springs|MS|7|73|419|238|0|0|1|0201p0300f0310k0n10g0t0080t1080v00p0v10p0600p0610p0x10a
Southeastern Baptist College|Laurel|MS|16|-1|83|65|0|0|3|0200z0300l03109
Southwest Mississippi Community College|Summit|MS|9|-1|1285|214|1|1|0|0200w0300e0310c0b01y0c0080m00q0m10k0n10l0t0060t105
Tougaloo College|Tougaloo|MS|7|73|602|129|0|0|1|0200s0300k0310h0m00i0m10i06008061060x10e
University of Mississippi|University|MS|0|71|20448|520|1|0|2|020140300g0310f0w02z0w12n0b03i0c0090c1070h10d0m10y0n10q0t0080t1070x10h
University of Southern Mississippi|Hattiesburg|MS|0|143|8679|452|1|0|2|020130300g0310e0w1280b0350c00c0c1080m10q0n10u0t0090t1090u00w0v00v0x10i0410f
William Carey University|Hattiesburg|MS|7|126|1899|411|0|0|2|0200x0300q0310g0c00b0c1080m01f0m10n0n10i0p0070p1070t0080t1080u00x0u10m0v00x0v10m0600b061070x10n000080010l0410f
Carroll College|Helena|MT|7|61|1075|492|0|0|1|0300d0310f0w02f0w1300b03h0c00j0c10e0m00x0m10p0n10p0x10s
Dawson Community College|Glendive|MT|9|-1|173|176|1|1|0|0200r0300m0310g0w00r0w10t0n10o0x10h0i0060i108
Miles Community College|Miles City|MT|9|-1|239|116|1|1|0|020160300a0310d0n10l0x10e0i0070i109
Montana State University|Bozeman|MT|1|25|12884|434|1|0|2|0300g0310f0w02l0w13f0b0360c1080l00d0l10f0t0090t1090x10j
Montana State University Billings|Billings|MT|4|69|1821|306|1|0|0|020190300f0310e0c0080c10b0m00w0m10u0n10l0u00t0u10n0v00q0v10m06005061090x10g
Montana State University-Northern|Havre|MT|7|61|645|192|1|0|2|0300f0310d0b02i0c0050c10306007061030x10d1000j0i00d0i10b
Montana Technological University|Butte|MT|7|-1|1400|291|1|0|0|0300j0310h0w01n0w10o0b03k0c00d0c1090x10m
Rocky Mountain College|Billings|MT|7|61|826|439|0|0|1|0300w0310w0w01f0w11f0b03r0c00e0c10e0l00c0l10c0m00s0m10s0x10u
Salish Kootenai College|Pablo|MT|17|-1|466|20|0|0|0|0300a0310a
The University of Montana|Missoula|MT|1|25|6427|500|1|0|2|0300g0310g0w0360w1380b03q0c1090m1100n10l0t00a0t1090x10j
The University of Montana-Western|Dillon|MT|7|61|1023|270|1|0|2|0300f0310c0w00v0w10m0b03h0x10i0i00q0i10l
University of Providence|Great Falls|MT|7|61|468|366|0|0|2|0300u0310k0w01b0w1110c00c0c1040e00r0m00u0m10s0n10p0x10k100141011a
Appalachian State University|Boone|NC|0|143|18098|508|1|0|2|020130300h0310f0w01r0w12s0a10p0b03e0c00c0c1060m10s0n10p0t1090x10f1000w
Barton College|Wilson|NC|3|52|918|710|0|0|1|02027030190310o0b0490c00f0c10a0f01i0f10p0m01f0m10u0n10q0p00h0p10d0t00f0t10f0v00i0v10h06008061010x00h0x10o0500705105
Belmont Abbey College|Belmont|NC|4|52|1232|1055|0|0|1|0202i0301n0310r0a10r0c00n0c10d0f01s0f10p0m01o0m11e0n1170t0120t10p0u01h0u1130v01f0v1130600q0610k0x00o0x10q1001i0g0260g11g050100510d
Brevard College|Brevard|NC|5|148|809|572|0|0|1|0201n0300g0310i0b05d0f00h0f10e0m01x0m10s0n10q0t00d0t10a0v00j0v10e06007061060x10j0g10b
Brunswick Community College|Bolivia|NC|10|-1|359|71|1|1|0|0200w0300f0310c0n10c
Caldwell Community College and Technical Institute|Hudson|NC|9|-1|1059|85|1|1|0|020140300g0n10e0x10f
Campbell University|Buies Creek|NC|1|48|2279|551|0|0|2|020150300g0310d0w01w0w11l0b03i0c0090c1080f10z0m00t0m10v0n10o0p10h0t0070t1080x10g1001a
Cape Fear Community College|Wilmington|NC|18|-1|3079|89|1|1|0|0300e0310e0m00q0m10m0x10d
Carolina Christian College|Winston Salem|NC|18|-1|52|29|0|0|3|0300i0m10b
Carolina University|Winston-Salem|NC|7|36|443|259|0|0|2|0201x0301n0310i0m0160m10g0n10n0x00b0x10l
Catawba College|Salisbury|NC|3|-1|1147|721|0|0|1|020110300x0310i0w02g0w11p0b03w0c00b0c1080f01g0f10r0m0170m11m0n10m0p00m0p10l0t00e0t10a0x00g0x10r0410d
Catawba Valley Community College|Hickory|NC|10|-1|976|124|1|1|0|020150300a031080n10b0g00n
Central Carolina Community College|Sanford|NC|10|-1|1246|26|1|1|0|0300g06001061010x108
Chowan University|Murfreesboro|NC|3|-1|576|479|0|0|1|0201f0300y0310h0b0420c00f0f00z0f10h0m00z0m10u0n10l0p00g0p10a0t00a0t10606005061080x10n
Cleveland Community College|Shelby|NC|10|-1|499|137|1|1|0|0201p0300f0310b0n10e0v0080v10306007061050x10d
Davidson College|Davidson|NC|1|9|1867|605|0|0|1|020140300h0310f0w02i0w12r0a10p0b02s0c00a0f1110m00s0m10u0q00l0q10p0t00c0t10c0x10f1000t
Davidson-Davie Community College|Thomasville|NC|10|-1|1199|23|1|1|0|0300d0x10a
Duke University|Durham|NC|0|11|6418|877|0|0|1|020170300f0310h0w03s0w13h0900m0910k0a10r0b03d0c00a0c1070f01c0f1140j11a0m00v0m10r0n10k0q00q0q10s0t00d0t1090x10j1000r
East Carolina University|Greenville|NC|0|6|16953|566|1|0|2|020170300g0310f0w01x0w13o0b03l0c0090c10a0f10w0m10v0n10n0q10t0t1090x10j
Elizabeth City State University|Elizabeth City|NC|3|46|1796|248|1|0|1|0300n0310s0b03c0c00b0n10h0t10b06007061050x10j05107
Elon University|Elon|NC|1|48|6273|529|0|0|1|020140300g0310q0w1480b0310c0090c1080f1130m00u0m10s0n10m0t0080t1080600g0x10i
Fayetteville State University|Fayetteville|NC|3|46|4359|237|1|0|2|0300d0310f0b0230c0060n10j0u10z0v10z06006061080x10i05107
Fayetteville Technical Community College|Fayetteville|NC|10|-1|4260|100|1|1|0|020140300i0310f0n10c0x10f
Gardner-Webb University|Boiling Springs|NC|1|28|1632|637|0|0|1|020180300w0310d0b03a0c00a0c10a0f10r0m01x0m1130n10p0p00k0p10n0t00b0t1080u00r0u10t0v00s0v10t0600a0610a0x10h10012
Gaston College|Dallas|NC|9|-1|1370|85|1|1|0|020100300g0n10k0610704106
Greensboro College|Greensboro|NC|5|148|677|370|0|0|1|0201d0300g0310a0b03a0c00c0f00p0f10g0m00p0m10q0n10g0p0030p10506002061040x10i1000i101060g101
Guilford College|Greensboro|NC|5|115|985|466|0|0|1|020170300k0310d0w01g0w10g0b03n0c00a0f00q0f10g0m00u0m10s0n10p0p1070t0080t1070x10f0g10j
Guilford Technical Community College|Jamestown|NC|10|-1|3741|57|1|1|0|0200m0300e0310b0x10a
High Point University|High Point|NC|2|28|5102|616|0|0|1|020180300k0310i0w04z0w1350c00a0c1090f01o0f1140j10y0m00z0m10z0x10j
Johnson & Wales University-Charlotte|Charlotte|NC|6|-1|1153|191|0|0|1|0300k0310e0c0060c1040m00s0m10u0n10e0t00e0t10d0v10e0600b061090x10e
Johnson C Smith University|Charlotte|NC|3|46|1205|319|0|0|1|0300e0310e0b03f0c00c0n10c0t0050t1070u00q0u10k0v00q0v10k0600a0610c0x10c05106
Johnston Community College|Smithfield|NC|10|-1|1633|8|1|1|0|03008
Lees-McRae College|Banner Elk|NC|4|52|855|465|0|0|1|030120310f0w01l0w11l0f00n0f10c0m00w0m10y0n10t0p0050p1050t0080t1090x00f0x10j0g01m0g11d
Lenoir Community College|Kinston|NC|10|-1|545|56|1|1|0|0201b0x109
Lenoir-Rhyne University|Hickory|NC|3|129|1300|825|0|0|1|0201p0300j0310l0w03p0w12y0b04k0c00f0c1090f01q0f10o0m0160m1140n10o0p00p0p10j0t00e0t10c0x10n0g10c
Livingstone College|Salisbury|NC|3|46|909|253|0|0|1|0300n0310g0w0190w10l0b02c0c0070n10m0t1060x10m05107
Louisburg College|Louisburg|NC|10|-1|399|300|0|1|0|0200t0300q0310c0w0180w10b0b0300m00n0m10f0n10l0x10b
Mars Hill University|Mars Hill|NC|3|129|996|744|0|0|1|0201q0300j0310g0w02k0w11x0b0470c00c0c1080f00y0f10q0m01y0m11a0n10o0p00g0p10d0t00a0t1060x10l0g10t0z00a0z10a
Methodist University|Fayetteville|NC|5|148|1350|668|0|0|1|020260300w0310m0b04v0c00o0c10g0f0160f10m0m0130m10v0n10q0t00e0t1090u0130u10e0v00z0v10h06009061090x10f
Mid-Atlantic Christian University|Elizabeth City|NC|14|-1|106|88|0|0|1|0200t0300m031070c0050m00h0x108
Montreat College|Montreat|NC|7|0|698|568|0|0|2|02025030170310j0w02o0w11w0c0090c1060f00w0f10a0m01b0m10r0n1190t00g0t1070x10g1000w1010i
North Carolina A & T State University|Greensboro|NC|1|48|11311|489|1|0|2|020130300g0310j0w02x0w12a0b0420c00e0c1060n10m0t0070t1070x10g0510a
North Carolina Central University|Durham|NC|1|88|5337|336|1|0|2|0300h0310g0b0320c0070c1060n10k0t0090t1070u00t0u10v0v00o0v10o06008061090x10j
North Carolina State University at Raleigh|Raleigh|NC|0|-1|25775|664|1|0|2|020130300f0310d0w02o0w1360b03h0c00b0c1080d10m0m00w0m10t0n10o0q0100q10u0t0090t1070x10i10010
North Carolina Wesleyan University|Rocky Mount|NC|5|148|1033|433|0|0|2|020190300i0310f0w00b0w10h0b0410c00b0f10d0m01k0m10r0n10o0t00o0t1080x10j
Pfeiffer University|Misenheimer|NC|6|148|636|588|0|0|1|020290302a0310d0w03b0w11h0c00e0c1090f01l0f10d0m01e0m10l0n10s0t00g0t10b0x10l
Pitt Community College|Winterville|NC|10|-1|2612|81|1|1|0|0200x0300j0n10f0x10e
Queens University of Charlotte|Charlotte|NC|2|16|1180|674|0|0|1|020110300i0310e0w02i0w1350a10m0c00c0c10a0f01l0f1120m00y0m1110n10m0p00z0p10t0t00d0t10b0x00m0x10h0g117
Rockingham Community College|Wentworth|NC|11|-1|332|43|1|1|0|020100x107
Sandhills Community College|Pinehurst|NC|11|-1|1135|57|1|1|0|0300g0c00a0x10h0410e
Shaw University|Raleigh|NC|3|46|821|323|0|0|1|0300h0310h0b0330m0130m10y0n10p0t0080t1080v10o0600a0610a0x10d05107
Southeastern Community College|Whiteville|NC|10|-1|383|50|1|1|0|020140n10a
Surry Community College|Dobson|NC|11|-1|601|54|1|1|0|020140n10e
University of Mount Olive|Mount Olive|NC|4|52|1267|660|0|0|3|0201g030150310s0w02w0w12k0a10l0c00b0c1090f0170f1150m01a0m1120n10o0t00e0t10a0x00e0x10m1000v1010j
University of North Carolina Asheville|Asheville|NC|2|28|2676|405|1|0|2|020130300g0310f0w02l0w12b0c10a0m0110m10v0q10v0t00a0t10a0x10u
University of North Carolina Wilmington|Wilmington|NC|2|48|12983|412|1|0|2|020170300h0310f0w0130w1280c00a0c1090m00r0m10u0n10s0q00r0q10x0t00c0t10a0x10i0410e
University of North Carolina at Chapel Hill|Chapel Hill|NC|0|11|20107|965|1|0|1|0201e0300g0310w0w0320w13a0900r0910j0a10q0b03f0c00a0c1090d10i0f01i0f1160j11n0m0150m1110n10q0q0110q10z0t00a0t10a0x10j10011
University of North Carolina at Charlotte|Charlotte|NC|0|6|21356|646|1|0|2|020140300f0310e0w0440w1410b03e0c00b0c1070f10r0m00x0m10v0n10k0t00a0t1070x10g
University of North Carolina at Greensboro|Greensboro|NC|2|137|11777|304|1|0|2|020130300g0310f0w01l0w11c0c00b0c1080m00t0m10q0n10l0t0080t1090x10h
University of North Carolina at Pembroke|Pembroke|NC|3|52|3943|553|1|0|2|020100300h0310f0w03y0w12b0b0350c1090m10i0n10m0p10i0x10i1001q
Wake Forest University|Winston-Salem|NC|0|11|5413|551|0|0|1|020140300h0310m0w02g0w12q0a10q0b03m0c0090c1070m00u0m10z0t00j0t10a0x10k
Wake Technical Community College|Raleigh|NC|10|-1|7685|181|1|1|0|0201a0300j0310g0m00u0m10p0n10i0x10g0410b
Warren Wilson College|Swannanoa|NC|6|47|706|219|0|0|1|0300g0310f0f00f0f10g0m00j0m10l0p0090p10b06007061070x00a0x10e0g00k0g113
Western Carolina University|Cullowhee|NC|1|137|8255|491|1|0|2|020150300g0310c0w0340w12s0b03c0c0090c1060m10w0n10k0t1080x10f
William Peace University|Raleigh|NC|6|148|601|253|0|0|1|0201i0300k0310e0c0060f00j0f10g0m00z0m10l0n10n0p0080p1080t007060010x10l
Wingate University|Wingate|NC|3|129|2611|1035|0|0|1|020140300q0310f0w06l0w14k0a10p0b05k0c00d0c10b0d10p0f01c0f10t0m00w0m10s0n10m0p00s0p10r0t00b0t1070x10i0g10h0410c
Winston-Salem State University|Winston-Salem|NC|3|46|3758|262|1|0|1|0300f0310e0b0380c0090n10h0t1060u10r0v10s06005061080x10h
Bismarck State College|Bismarck|ND|9|-1|2055|221|1|0|3|0200x0300c0310d0w00t0w10n0n10i0x10g1000e0i00c0i107
Dakota College at Bottineau|Bottineau|ND|10|-1|291|133|1|1|0|020110300e0310f0e00k0e10j0n10d0x10f
Dickinson State University|Dickinson|ND|7|104|910|530|1|0|3|020150300t0310o0b03c0c00c0c10a0n10n0u0160u10u0v0160v10u06008061070x10n100121010y
Lake Region State College|Devils Lake|ND|18|-1|450|121|1|1|0|0200m0300f031090e00j0e10b0n10e0x10i
Mayville State University|Mayville|ND|8|104|586|279|1|0|2|02016030120310d0b03c0c00c0c1070n10m0x10p
Minot State University|Minot|ND|3|110|1696|485|1|0|2|0201f0300e0310j0w02r0w1110b03f0c00b0c1070m10s0n10o0x10j100131010e
North Dakota State College of Science|Wahpeton|ND|9|-1|1642|191|1|1|0|0200o0300j0310e0b02o0n10m0x10g
North Dakota State University-Main Campus|Fargo|ND|1|147|8680|597|1|0|2|020140300f0310e0w03g0w14b0b03m0c0090c1090m10v0n10l0x10h1000w
Nueta Hidatsa Sahnish College|New Town|ND|18|-1|107|19|1|0|0|030080c0010600806102
Trinity Bible College and Graduate School|Ellendale|ND|16|-1|112|57|0|0|1|0300d031090m00g06004061050x10a
Turtle Mountain Community College|Belcourt|ND|17|-1|438|30|0|0|3|0300a031080c0090c103
United Tribes Technical College|Bismarck|ND|10|-1|535|24|0|0|1|0300f03109
University of Jamestown|Jamestown|ND|3|105|981|667|0|0|1|0201l0300w0310r0w02i0w11p0b04o0c00g0c10c0m00x0m10u0n10r0q10n0x00p0x10r1000l1010i
University of Mary|Bismarck|ND|3|110|2098|584|0|0|1|0201d0300i0310d0w03l0w13i0b02i0c00f0c1080m10v0n10r0p10k0t1060x10k1000w
University of North Dakota|Grand Forks|ND|1|147|7698|506|1|0|2|0300f0310l0w02j0w13b0b02z0c0090c10b0e00r0m10x0n10y0t0090t1090x10l
Valley City State University|Valley City|ND|8|104|782|290|1|0|2|0201g0300m0310f0w00r0w10g0b0320c0050c1060n10h0x10k
Williston State College|Williston|ND|9|-1|509|124|1|1|0|0201i0300k0310g0n10l0x10d
Bellevue University|Bellevue|NE|8|104|6700|238|0|0|3|0200x0300h0310f0w00r0w10c0c0080c1060m0110m10r0n10h0x10k
Central Community College|Grand Island|NE|18|-1|1718|145|1|1|0|0300d0310d0c00a0m00t0m10m0n10g0x10d
Chadron State College|Chadron|NE|3|-1|1369|486|1|0|1|0300f0310h0w02q0w12c0b03u0c1060n10l0x10n1000u1010p0i00e0i10f
Concordia University-Nebraska|Seward|NE|7|62|1223|979|0|0|1|0201s0300z0310w0w0590w1580b0460c00b0c10a0m00y0m10z0n1140t0080t10g0x10v1000y0g110
Creighton University|Omaha|NE|2|22|4259|368|0|0|1|020110300g0310b0w01p0w11f0c00d0c1080j11f0m00v0m10u0n10m0t0080t10a0x10j
Doane University|Crete|NE|8|62|939|669|0|0|1|0200v0300e0310c0b01s0c00a0c10a0m00p0m10w0n10p0t0090t1080u02n0u1200v02n0v1200600a0610a0x10j1000c1010c
Hastings College|Hastings|NE|8|62|890|724|0|0|1|0201v030190310t0w0250w11v0b03b0c00p0c10c0m00x0m1120n10y0t0080t10a0x10w1000q1010p0g10c0500g0510c
Mid-Plains Community College|North Platte|NE|9|-1|601|209|1|1|0|020170300x0310q0c00d0c1030n10u0x10t
Midland University|Fremont|NE|8|62|1151|1036|0|0|1|0202g030110310v0w02e0w11g0b04n0c00d0c1030e00s0e10o0f00l0f10b0m01j0m10o0n1130p00v0p10a0t00b0t1040x10v1000l1010h0g00t0g12e0500g051070z01e0z118
Nebraska Wesleyan University|Lincoln|NE|5|7|1423|707|0|0|1|020180300q0310l0w04i0w12u0b03e0c00e0c10c0m00v0m10r0n10i0p00l0p10q0t0090t10c0x10p1000z
Northeast Community College|Norfolk|NE|10|-1|1790|149|1|1|0|0200s0300e0310d0c0090m00s0m10n0n10h0x10h
Peru State College|Peru|NE|8|72|935|432|1|0|2|0201y0300z0310p0w00u0w10l0b03q0c1070n10t0x10w
Southeast Community College Area|Lincoln|NE|10|-1|3402|343|1|1|0|0201i0300k0310g0w00t0w1080c00a0c1030m00x0m10g0n10k0x10b100131010r
Union Adventist University|Lincoln|NE|16|-1|456|59|0|0|0|0300f0310a0m00m0x10c
University of Nebraska at Kearney|Kearney|NE|3|86|3630|627|1|0|1|0300i0310f0w04a0w1320b03p0c10c0m10v0n10l0q11i0t0070t1090x10n10014
University of Nebraska at Omaha|Omaha|NE|2|147|9750|406|1|0|3|020180300g0310f0w12q0c00b0c10a0e00s0m00t0m10u0n10n0q00x0q10v0t0090t1090x10k
University of Nebraska-Lincoln|Lincoln|NE|0|-1|18390|756|1|0|0|020160300i0311e0w0330w13e0b04b0c00c0c10c0d00k0d10l0h1070m1120n10r0q10p0t00b0t1090x10h1000v0410g0510c
Wayne State College|Wayne|NE|3|110|2800|430|1|0|1|020140300g0310f0w02f0w12a0b02n0c1090m10u0n10m0x10i0410g
Western Nebraska Community College|Scottsbluff|NE|9|-1|578|152|1|1|0|0201b0300f0310a0m00q0m10j0n10l0x10e
York University|York|NE|8|77|397|447|0|0|1|0201u030170310n0w00y0w11t0c0070c1060m0110m10y0n10j0x10x1000t1010d0g10h
Colby-Sawyer College|New London|NH|6|68|714|362|0|0|1|020170300l0310g0w01c0w11n0a10u0f10p0l0070l1080m0100m10o0t00i0t10d0x10e
Dartmouth College|Hanover|NH|1|146|4541|1011|0|0|1|0200v0300f0310g0w02o0w13g0a10n0b0300c0090c10a0e00s0e10o0f0190f10u0j0240j11l0l00l0l10q0m00t0m10v0n10k0o00b0o10b0q00q0q10s0t00b0t10b0x10k0g10y0810f
Franklin Pierce University|Rindge|NH|3|108|843|688|0|0|1|0201f030160310i0w0320w11t0a10j0b02r0c00h0c1060e00s0e10r0f00u0f10k0j10a0m01g0m1190n10j0t0080t1080x10e
Great Bay Community College|Portsmouth|NH|14|-1|431|55|1|1|0|0200c0300g031080c0060v0020v1010x10a
Keene State College|Keene|NH|6|81|2667|570|1|0|1|020140300i0310f0w01w0w1270a10r0c00b0c10b0e00t0e10o0f01g0f10k0m00y0m10r0n10j0q10n0p00b0x10g0g10k
NHTI-Concord's Community College|Concord|NH|14|-1|884|118|1|1|0|0200h0300g031090c0040m00g0m10g0n10a0v0070v10406006061050x108
New England College|Henniker|NH|5|68|998|403|0|0|2|020100300i0310f0a10r0b01i0c00a0e00x0e10p0f00r0f10l0l0050l1050m00v0m10j0n10g06001061050x10h1000m101080g108
Plymouth State University|Plymouth|NH|5|81|3091|684|1|0|1|0200z0300o0310g0w0310w11z0a10l0b0300e00u0e10p0f0170f10n0l00a0l10a0m00s0m10t0n10p0p00c0p10a0t10a0x10l1000o
Rivier University|Nashua|NH|6|68|975|334|0|0|2|020170300g0310e0a10i0e00s0e10q0f0130f10i0m00x0m10t0n10l06004061080x00l0x10g
Saint Anselm College|Manchester|NH|3|108|2069|817|0|0|1|0201b0300e0310f0w0400w13s0a10u0b03o0c00c0c1070e00v0e10p0f01d0f1110m0120m1130n10l0t10g0x10f05109
Southern New Hampshire University|Manchester|NH|4|108|53659|449|0|0|3|020170300f0310c0w11r0a10k0c0090e00s0f0150f10q0m00x0m10u0n10m0t0090t107060070x10i0g10o
University of New Hampshire-Main Campus|Durham|NH|1|4|11076|612|1|0|0|0300f0310f0w02p0w12z0a10p0b02x0d10j0e00r0e10p0f10q0l00j0l10m0m00w0m10u0q10s0x10k
Atlantic Cape Community College|Mays Landing|NJ|11|-1|1524|94|1|1|0|0200a0300e031080m00h0m10d061020x00a0x10c
Bergen Community College|Paramus|NJ|11|-1|5675|180|1|1|0|0200u0300b0310c0m00s0m10l0n10h0v00d0v10a06005061040x10g1000d
Berkeley College-Woodland Park|Woodland Park|NJ|14|-1|1128|38|0|0|3|0m012
Bloomfield College of Montclair State University|Bloomfield|NJ|4|-1|694|123|0|0|2|0200u0300i0310h0m00x0n10f0x10a
Brookdale Community College|Lincroft|NJ|11|-1|4086|180|1|1|0|020120300g0310c0m00p0m10e0n10d0t0060t1090600e061020x00e0x10h
Caldwell University|Caldwell|NJ|4|-1|1543|345|0|0|2|020110300j0310i0w01i0w10z0f00q0f10k0m0190m1150n10n0x10h0510a
Camden County College|Blackwood|NJ|11|-1|3206|135|1|1|0|0200r0300h0310c0m00x0n10e0t1060v0040v1031000j
Centenary University|Hackettstown|NJ|6|-1|855|223|0|0|1|020120300h0310g0f00g0f10j0m00z0m10h0n10e06005061050x10a1000p08106
County College of Morris|Randolph|NJ|10|-1|2523|99|1|1|0|0200w0300i0c00a0m00i0n10b0x10a
Drew University|Madison|NJ|6|78|1523|500|0|0|1|020180300o0310f0900p0910k0a10g0c00c0c1090f0100f10i0m0180m10w0n10n0p00e0p10d0t00e0t10a0u00l0u10k0v00l0v10k060070610a0x00f0x10h
Essex County College|Newark|NJ|10|-1|3230|101|1|1|0|0300d031090w00p0w10h0m00l0m10g
Fairleigh Dickinson University-Florham Campus|Madison|NJ|5|91|1924|512|0|0|1|0200z0300s0310l0a10k0b03d0c00b0c1060f00w0f10j0m0100m10r0n10k0p0050p10g0t0060t1090u00l0u1090v00l0v10e06007061050x10n
Fairleigh Dickinson University-Metropolitan Campus|Teaneck|NJ|2|-1|2141|453|0|0|1|020110300f0310g0w02n0w11o0910a0c00c0c10b0f10r0m0100m10v0n10q0t00g0t1080x00l0x10k0510c
Felician University|Lodi|NJ|4|45|1687|517|0|0|2|0201l0300i0310f0w02n0w12f0c0090f00t0f10j0m01i0m10z0n10v0p10d0x10j1000e1010d05109
Georgian Court University|Lakewood|NJ|4|45|1114|417|0|0|2|0201b0300l0310h0w01p0w11g0f0180f10i0m01r0m10z0n10g0x10l0g10m
Kean University|Union|NJ|5|101|9867|535|1|0|3|020110300g0310h0a10m0b02n0c00d0c1070f0170f10m0m00v0m10u0n10n0p10g0t10a0v0190v1110600h0610i0x00j0x10h
Mercer County Community College|West Windsor|NJ|9|-1|2042|157|1|1|0|0200z0300g0310c0f00l0m00v0m10h0n10b0t0060t108
Middlesex College|Edison|NJ|11|-1|4178|129|1|1|0|0200u0300h031090m00s0m10j0n10c0x00c10002
Monmouth University|West Long Branch|NJ|1|48|3592|786|0|0|2|020160300i0310f0w04d0w13m0a10o0b03d0c0080c1080f01i0f10u0j1140m00r0m10q0n10i0p00l0p10k0t0090t1080510a
Montclair State University|Montclair|NJ|5|101|17181|643|1|0|2|0200y0300l0310f071020a10n0b03r0f0140f10v0m0110m10t0n10t0p00o0p10m0u0130u1180v0140v1170610i0x10h
New Jersey City University|Jersey City|NJ|6|101|3287|298|1|0|3|0200x0300k0310h0m0140m10u0n10k0u00f0u10c0v00f0v10c061090x00k0x10d1000h1010p
New Jersey Institute of Technology|Newark|NJ|2|5|8386|397|1|0|2|020120300g0310h0w01r0w11e0900e0910b0f0190m00x0m10t0q00q0t00b0t10a0x00h0x10h
Ocean County College|Toms River|NJ|11|-1|2914|163|1|1|0|0200q0300h031090c0090m00o0m10j0n10e0t0090t10406004061050x00c0x10b
Passaic County Community College|Paterson|NJ|11|-1|1605|36|1|1|0|0300e0310e0x008
Princeton University|Princeton|NJ|1|146|5709|1189|0|0|1|0200v0300h0310g0w0430w13m0900i0910f0a10o0b03e0c0090c1070e00r0e10n0f01f0f10x0j02m0j12l0m00v0m10q0n10i0o00h0o10d0q0100q10t0t00d0t10a0x00g0x10g0y00r0y10g1000u0g10y
Ramapo College of New Jersey|Mahwah|NJ|6|101|4528|390|1|0|1|0200v0300i0310a0a10g0f10i0m00w0m10o0n10k0p00f0p10e0u0150u10v0v00z0v10t0600d0610c0x00j0x10c
Raritan Valley Community College|Branchburg|NJ|10|-1|2646|104|1|1|0|0200p0300g0310c0c0050m00p0n10c0x109
Rider University|Lawrenceville|NJ|2|84|2968|617|0|0|1|0200v0300g0310e0w03s0w1400a10n0c0070f1100m00x0m10p0n10m0q00p0q10h0t00d0t1090x10i1001c
Rowan College of South Jersey-Cumberland Campus|Vineland|NJ|11|-1|1045|118|1|1|0|020110300c031090c0050c1010m00m0m10h0v0080v1020600406101
Rowan College of South Jersey-Gloucester Campus|Sewell|NJ|11|-1|2635|206|1|1|0|0200w0300b0310c0c0080c1050m00t0m10f0n10f0t0080t1070v00j0v10a06008061060x1091000c
Rowan University|Glassboro|NJ|5|101|14181|649|1|0|2|020100300g0310g0w04h0w13c0a10t0b02q0f10q0m00u0m10u0n10m0p00n0p10o0x10i
Rutgers University-Camden|Camden|NJ|6|101|3260|286|1|0|3|020150300g0310e0c00a0m0120m10x0n10f0t0080t10a0u00g0u10i0v00k0v10j06007061080x10d
Rutgers University-New Brunswick|New Brunswick|NJ|0|-1|36570|959|1|0|3|020140300f0310v0w0480w13h0a10q0b03t0c0090c1080d10o0f01f0f1100j13e0m00s0m1120n10k0q10z0t1080x10h10011
Rutgers University-Newark|Newark|NJ|6|101|6945|318|1|0|3|020130300j0310h0w0150w11u0m0140m10y0n10q0x00h0x10j
Saint Elizabeth University|Morristown|NJ|6|149|516|222|0|0|2|020160300g0310e0m0100m10c0n10n0v00f0v10g06005061050x00b0x10f0g10c
Saint Peter's University|Jersey City|NJ|2|84|2059|335|0|0|2|0201a0300d0310f0w0200w11h0c0090m00t0m10s0n10g0p00i0p10g0x10k
Salem Community College|Carneys Point|NJ|11|-1|478|94|1|1|0|0200z0300h0310c0n10u
Seton Hall University|South Orange|NJ|2|22|5908|285|0|0|2|020130300h0310f0c00a0c1070m00y0m10v0n10m0q00o0q10j0t10c0600f0610h0x10n
Stevens Institute of Technology|Hoboken|NJ|6|91|4158|649|0|0|1|020180300g0310c0w02t0w11y0900v0910k0a10p0c00c0f01p0f10y0m00z0m10q0n10i0p00r0p10o0t00b0t10a0x00n0x10i1000v
Stockton University|Galloway|NJ|6|101|7251|537|1|0|2|020160300k0310f0w0350w12p0a10p0c1050f01e0f10s0j10p0m00y0m1100n10p0t1070x10f
Sussex County Community College|Newton|NJ|11|-1|1365|248|1|1|0|0200r0300h031070b0370f00f0m00r0m10f0n10b1000c10102
The College of New Jersey|Ewing|NJ|5|5|6942|741|1|0|1|020140300i0310g0w0450w14b0a10r0b02s0f10s0m00s0m10y0n10j0q00w0q10p0t00i0t10e10012
UCNJ Union College of Union County, New Jersey|Cranford|NJ|10|-1|3693|208|1|1|0|0200u0300f0310h0w0070w1080c00a0m00s0m10k0x00i0x10d1000k
William Paterson University of New Jersey|Wayne|NJ|5|101|5236|306|1|0|2|0200w0300g0310i0a10d0b02j0c00c0m00s0m10o0n10j0q10c0p00f0t10a0x10g
Eastern New Mexico University-Main Campus|Portales|NM|3|82|2410|429|1|0|0|0200s0300e0310f0w0200w11j0b03c0m00w0m1140n10n0x10e0i0050i10b
Luna Community College|Las Vegas|NM|9|-1|228|54|1|1|0|020100n10i
Mesalands Community College|Tucumcari|NM|9|-1|87|22|1|1|0|0c0050i0040i104
Navajo Technical University|Crownpoint|NM|18|-1|688|46|1|0|3|0300a0310a06004061010g0010g10200001001030i0060i108
New Mexico Highlands University|Las Vegas|NM|3|125|934|320|1|0|2|020160300g0310g0w11k0b02f0m10o0n10i060090x10i1000y
New Mexico Junior College|Hobbs|NM|9|-1|1099|282|1|1|0|0200y0300f0310g0w02a0w11w0c00a0c10c0x10f0i00f0i10f
New Mexico Military Institute|Roswell|NM|9|-1|331|174|1|1|0|0201b0300f0b02c0c006061060x10g
New Mexico State University-Main Campus|Las Cruces|NM|0|54|10139|489|1|0|0|020170300g0310f0w12k0b0450c00e0c1080m10z0n10n0q10x0t00b0t1090600e0x10r
Northern New Mexico College|Espanola|NM|8|36|531|60|1|0|3|0300j0310h0t0040t1040600806108
University of New Mexico-Main Campus|Albuquerque|NM|0|54|14191|553|1|0|0|020140300e0310e0w0280w13w0b0390c00a0c1090m10y0n10s0q10w0t0090t1090x10h
University of the Southwest|Hobbs|NM|7|123|321|277|0|0|2|0201w0300z0310l0c00d0c10b0m0190m10t0n10s06009061030x10f
Western New Mexico University|Silver City|NM|3|82|1249|270|1|0|3|0300i0310e0b0360c00a0c1060n10q0t0080t1080v00h0v10c0600f061080x10e
College of Southern Nevada|Las Vegas|NV|9|-1|9305|178|1|0|3|020140300d0310e0m00s0m10r0n10k0600a0610b0x10f
Truckee Meadows Community College|Reno|NV|9|-1|2850|52|1|0|0|0m00q0m10q
University of Nevada-Las Vegas|Las Vegas|NV|0|96|20021|495|1|0|3|020120300g0310n0w13b0b0350c0090c1080m00q0m10s0n10l0q00r0q10w0t0060t1090x10k
University of Nevada-Reno|Reno|NV|0|96|13772|446|1|0|3|020130300e0310g0w12t0b0390c0080c1080l0080l1070m10w0n10k0q10o0t00a0t1080600f0x10j
Adelphi University|Garden City|NY|4|108|5129|502|0|0|2|020120300c0310k0a10m0c0070c10a0f01e0f10n0m0100m10p0n10k0q00m0q10e0t0090t1070u00w0u10w0v00w0v10w0600d0610b0x10k0510f
Albany College of Pharmacy and Health Sciences|Albany|NY|14|-1|473|164|0|0|1|0300d0310d0m00o0m10i0v00q0v10q06008061070x00g0x10d
Alfred University|Alfred|NY|5|2|1404|611|0|0|1|020110300j0310g0b0370f01a0f10l0l0030l1050m00y0m10x0n10i0q00n0q10g0t00d0t1080u00o0u10c0v00s0v10d0600g0610b0x10k0g00g0g10m08116
Bard College|Annandale-On-Hudson|NY|6|79|2203|289|0|0|0|0200z0300i0310b0f10l0m00u0m10l0o0090o1080p0080p10c0t0080t1080u00g0u10b0v00g0v10b0600c0610a0x00d0x10b
Berkeley College-New York|New York|NY|18|-1|790|23|0|0|0|0300f03108
Binghamton University|Vestal|NY|2|4|14318|559|1|0|1|0200x0300e0310e0w02c0w13r0c0080f0130f10y0m00s0m10r0n10i0q00p0q10z0t0090t10a0x10j1000r
Bryant & Stratton College-Albany|Albany|NY|14|-1|206|81|0|0|3|0200y0300b031080m00j
Bryant & Stratton College-Buffalo|Buffalo|NY|14|-1|582|64|0|0|3|0300m0310c0m00l06009
Bryant & Stratton College-Greece|Rochester|NY|14|-1|300|71|0|0|3|0300j0m01g
Bryant & Stratton College-Syracuse North|Liverpool|NY|14|-1|371|88|0|0|3|0300i0310o0m00r0m10j
CUNY Bernard M Baruch College|New York|NY|6|-1|13132|214|1|0|3|0200r0300h0310c0m00r0n10d0p00p0p10h0t00c0t1070600c0610e0x00g0x10f
CUNY Borough of Manhattan Community College|New York|NY|11|-1|11895|146|1|1|0|0200l0300h0310f0m00r0m10c0u0050u1020v0080v10406006061020x00b0x10e
CUNY Bronx Community College|Bronx|NY|11|-1|3411|67|1|1|0|0200p0300e0310a0m00b0x107
CUNY Brooklyn College|Brooklyn|NY|6|-1|8096|188|1|0|3|0300f0310e0m00q0m10m0n10g0q00h0q10e0t00a0t10a06008061060x00e0x10g
CUNY City College|New York|NY|6|-1|10332|196|1|0|3|0200p0300e0310f0w00o0w10q0910h0m00s0m10m0x00c0x10d
CUNY Hostos Community College|Bronx|NY|11|-1|2254|69|1|1|0|0300i0310d0v0050v10106009061030x10b
CUNY Hunter College|New York|NY|6|-1|13320|324|1|0|3|0300k0310f0w01t0w11r0900d0910j0m00o0n10g0p10h0t0090t10b0x00i0x10g1000i
CUNY John Jay College of Criminal Justice|New York|NY|6|-1|9616|229|1|0|3|0200v0300g031090m00q0m10k0n10l0p1090t0090t107060060610c0x00h0x10g
CUNY Kingsborough Community College|Brooklyn|NY|11|-1|5365|124|1|1|0|0200i0300g0310d0m00r0u0010u1020v10106001061010x00e0x10b0g001
CUNY LaGuardia Community College|Long Island City|NY|11|-1|6894|69|1|1|0|0300c031090m00u06002061010x10f
CUNY Lehman College|Bronx|NY|6|-1|7430|259|1|0|3|0200q0300h0310g0w00v0w10q0m00t0m10j0n10e0p00a0p10c0t10f0x00g0x10f
CUNY Medgar Evers College|Brooklyn|NY|6|-1|2142|195|1|0|3|0300h0310j0w01p0w11a0m00i0m10e0x00b0x109
CUNY Queens College|Queens|NY|4|-1|9918|308|1|0|3|020100300f0310f0w01y0w1190m0150m10v0n10d0t00c0t10e0x10g
CUNY Queensborough Community College|Bayside|NY|11|-1|5123|157|1|1|0|0200f0300c0310c0m00n0m10e0u00e0u1070v00j0v10b0600b061060x10d
CUNY York College|Jamaica|NY|6|-1|3225|186|1|0|3|0300h0310c0m00n0m10g0n10b0t00a0t10b0u00g0u1060v00d0v10c06009061050x00b0x10e
Canisius University|Buffalo|NY|2|84|1646|494|0|0|1|020150300g0310f0w01o0w11i0c0090e00v0f01d0f10u0j10z0m00y0m10q0n10p0q00p0q10s0x10g
Cayuga County Community College|Auburn|NY|11|-1|737|77|1|1|0|0200m0300c031070m00w0g004
Clarkson University|Potsdam|NY|6|79|2189|406|0|0|1|020160300g0310c0c00c0e00q0e10t0f01d0f10v0l00e0l1080m00v0m10n0n10i0p00m0p10f0600j061090x10f0g00b0g104
Clinton Community College|Plattsburgh|NY|11|-1|251|38|1|1|0|0300f0m00j0600206102
Colgate University|Hamilton|NY|1|117|3168|774|0|0|1|0300f0310g0w03l0w12w0a10r0b02q0c0090e00r0e10m0f01l0f1100j00h0j1100m00t0m10t0n10i0q00p0q10z0t00c0t10b0x10m
College of Staten Island CUNY|Staten Island|NY|4|-1|7611|258|1|0|3|0200w0300e0310a0m00s0m10p0n10q0q00i0q1090u00n0u10f0v00n0v10g0600c06107
Columbia University in the City of New York|New York|NY|1|-1|8374|973|0|0|1|020140300i0310d0w03f0w14l0900i0910u0a10j0b0330c0080c1080f10v0j00y0j11h0m00t0m10w0n10j0o00g0o10c0q0130q10x0t00c0t10b0x10i1000v0g0140010a
Columbia-Greene Community College|Hudson|NY|6|-1|420|31|1|1|0|0200k0300b
Cornell University|Ithaca|NY|1|146|15839|1348|0|0|2|020110300k0310j0w04z0w14r0910y0a10o0b0310c00a0d10p0e00v0e10r0f01h0f1170j02p0j11e0m00z0m10y0n10k0o00g0o10g0q00y0q10y0t00c0t10b0x10l100140g01z0g10s0810t0k10i
D'Youville  University|Buffalo|NY|4|58|1011|350|0|0|2|020120300h0310d0w11h0a10h0f00u0f10p0j1090m00w0m10q0n10l0t107060070x00e0x10i1010e05109
Daemen University|Amherst|NY|4|58|1547|289|0|0|3|0300h0310e0w01e0w11s0f10p0m00u0m10r0t0070t10c0x00h0x10g0510a
Dominican University New York|Orangeburg|NY|4|45|1044|405|0|0|2|020200300l0310g0c0060f01l0f10v0j1060m0120m10p0n10f0t1090v00q0v10b06009061040x00o0x10p0510a
Dutchess Community College|Poughkeepsie|NY|11|-1|2498|106|1|1|0|0200e0300h0310b0m00k0n10f0x109
Elmira College|Elmira|NY|6|60|691|408|0|0|1|020130300l0310l0a10f0e00s0e10r0f00k0f10h0m0150m10w0n10r0x00g0x10i1000g1010m0g11c
Erie Community College|Buffalo|NY|11|-1|4494|262|1|1|0|020100300j0310c0b02i0e00o0m00h0n10d0p0040p1030600b061020x10c0500e05105
Farmingdale State College|Farmingdale|NY|6|127|7932|426|1|0|3|0200y0300h0310f0c00a0f00z0f10k0m00x0m1100n10j0t00h0t10a0u0170u10n0v0170v10n0600d0610g0x10j
Fashion Institute of Technology|New York|NY|11|-1|6878|64|1|0|2|0m10h0p0030p1080v0020v10b06003061070x10d
Finger Lakes Community College|Canandaigua|NY|11|-1|1980|316|1|1|0|020120300d0310a0f00f0m00q0m10c0n10f0v0090v10506005061030x00g0x10e0g02s0g10z
Five Towns College|Dix Hills|NY|14|-1|509|64|0|0|2|0300h0310b0m00o0m10c
Fordham University|Bronx|NY|1|9|10101|604|0|0|2|020160300h0310m0w01t0w1250b02v0c0090j11g0m00x0m10w0n10j0q00v0q10s0t00a0t1080x10j0y00p
Fulton-Montgomery Community College|Johnstown|NY|11|-1|596|72|1|1|0|0200h0300b0310c0m00n0x109
Genesee Community College|Batavia|NY|11|-1|1301|189|1|1|0|0200u0300h0310c0f00y0m00u0m10n0n10b0q0090q1070x10g
Hamilton College|Clinton|NY|5|99|2029|815|0|0|1|020130300i0310g0a10r0b0250c00g0c10c0e00w0e10s0f0180f10w0j00p0j1130m0110m10r0n10k0o00g0o10c0q00v0q1110t00d0t10b0u0110u1120v00z0v1130600m0610i0x10h
Hartwick College|Oneonta|NY|5|59|1064|439|0|0|1|0300f0310b0a10p0b02y0f0160f10l0m00o0m10q0n10f0q00i0q10o0t10a0u00n0u10g0v00i0v10b06009061080x10h
Herkimer County Community College|Herkimer|NY|11|-1|856|265|1|1|0|020100300d0310e0c0060f00r0m00u0m10o0n10e0p0040p1040t1080v00a0v10a06007061070x10a0g00n0g1020500805108
Hilbert College|Hamburg|NY|5|1|872|299|0|0|2|020100300i0310b0b01h0c0060c1020e10e0f00n0f10m0m00m0m10l0n10i06006061060x00d0x10k05108
Hobart William Smith Colleges|Geneva|NY|5|79|1776|751|0|0|1|020140300g0310h0a10p0b02y0c00b0c1070e00u0e10q0f01c0f10w0j0170j10y0l00f0l10c0m00v0m11e0o00c0o10b0q00e0q10z0t00a0t10f0600c0610j0x00j0x10c05108
Hofstra University|Hempstead|NY|2|48|6283|496|0|0|1|020110300e0310e0w0180w1390a10r0c0090c10a0f01a0f10x0m00t0m10u0n10m0t0080t10b0x10i1000r
Houghton University|Houghton|NY|6|59|721|356|0|0|1|020180300l0310d0w01o0w1260a10l0m00v0m10p0n10c0t0090t1090x00h0x10g
Hudson Valley Community College|Troy|NY|11|-1|4631|350|1|1|0|0200z0300h0310d0b02c0c00a0f00g0m00n0m10i0n10f0t1080v00v0v10f06007061060x10d0500b05105
Iona University|New Rochelle|NY|1|84|2933|580|0|0|1|020120300f0310g0w0330w11m0c00a0d10z0f0140f10x0j10r0m00t0m1130n10j0q00n0q10p0x10j0y00o0y10j
Ithaca College|Ithaca|NY|5|79|4200|886|0|0|1|020180300f0310i07003071070a10t0b02z0c1060d10l0f01d0f10t0j00z0j1100m00t0m10z0n10n0p00s0p10q0t00a0t1080u01l0u11j0v01d0v11l0600i0610e0x10i1000x0g10r
Jamestown Community College|Jamestown|NY|11|-1|1297|148|1|1|0|0200s0300f0310g0c0070m00q0m10d0q00a0q10b060010x10c10009
Jefferson Community College|Watertown|NY|11|-1|1109|143|1|1|0|0200i0300d0310c0c0090c1010f00h0m00o0m10g0n10g0x10h
Keuka College|Keuka Park|NY|6|59|922|292|0|0|2|020110300j0310f0a10i0c00a0c1070f00r0f10f0m00t0m10p0n10g060080610b0x10e0g108
Le Moyne College|Syracuse|NY|2|106|2214|473|0|0|1|0200y0300g0310d0w0200w11m0c00a0c10d0f01s0f10r0m00w0m10s0n10o0q00n0q10q0t00a0t1070x10g
Long Island University|Brookville|NY|1|106|5051|917|0|0|2|020120300f0310g0900f0910e0a10l0b03h0c0080c1090d10l0e00w0e10r0f01o0f10v0j10j0m00x0m10r0n10i0p00d0p10l0t0060t1070u00v0u10j0v00y0v10i0600b061050x00j0x10p0y00g0y10e1000z0g11g0510a0811g
Manhattan University|Riverdale|NY|2|84|2619|454|0|0|1|020150300j0310e0w02j0w1210c00a0f0180f10v0m0140m10u0n10g0p00f0p10d0x10h
Manhattanville University|Purchase|NY|6|127|1326|420|0|0|1|0201f0300m0310f0a10g0c0080e00s0e10o0f0110f10l0m0180m10r0n10l0t0070t1090u00e0u1080v00e0v10806008061070x00f0x10g
Marist University|Poughkeepsie|NY|1|84|5051|819|0|0|1|020140300f0310f0w03t0w13y0b0310f0150f1110j01g0j1170m00r0m10v0n10i0q00q0q10s0t0080t1090x10j0y10m
Mercy University|Dobbs Ferry|NY|4|58|5115|248|0|0|3|020140300f0310f0a10j0f0130f10o0m00v0m10r0n10o0x10e
Mohawk Valley Community College|Utica|NY|11|-1|2197|247|1|1|0|0200z0300g0310b0c0050c1010f00e0m0180m10n0n10d0t1080v00o0v10d0600c061070x10a0500905102
Molloy University|Rockville Centre|NY|4|58|2699|403|0|0|3|0200y0300f0310e0a10k0f0170f10u0m00u0m10p0n10f0t1070u00s0u10i0v00s0v10i06009061070x10j0g00w0510b
Monroe Community College|Rochester|NY|18|-1|4496|160|1|1|0|0200p0300f0310b0m00s0m10l0n10f0p00g0p10906005061020x10d
Monroe University|Bronx|NY|18|-1|3881|537|0|0|3|0202k030170310r0b02j0m02y0m10p0n10x0u00j0u1070v00i0v10706006061050x00v0x10r
Mount Saint Mary College|Newburgh|NY|6|-1|981|265|0|0|1|020130300h0310c0w00f0w10q0c00d0c1040f00l0f10f0m00k0m10m0n10g0p0040p10b0t0060t1080x10g
Nassau Community College|Garden City|NY|11|-1|6602|330|1|1|0|0200w0300h0310a0b0290c0060f0160m00m0m10g0v00i0v1020x00g0x10b1000h10102
Nazareth University|Rochester|NY|6|60|1827|545|0|0|1|0300h0310c0w01f0w11o0a10n0c00d0c1070e00s0e10v0f0170f10r0j10j0m00y0m10x0n10j0q00f0q10l0t00a0t10a0x00i0x10k0g10h0810h
New York University|New York|NY|6|150|27778|623|0|0|1|0201c0300j0310j0w02q0w12u07004071030900n0910l0c00a0c10b0m00t0m10x0n10j0p0150p10y0t00g0t10e0x00l0x10o1000y
Niagara County Community College|Sanborn|NY|18|-1|2206|176|1|1|0|0201h0300k0310i0c00a0m00f0m10e0n10g0x10a1000k
Niagara University|Niagara University|NY|2|84|2603|366|0|0|2|0200w0300e0310d0c0090c1080e00s0f10x0m00q0m10v0n10t0p00s0p10s0t0070t1070v10p0600b061080x10g0510d
North Country Community College|Saranac Lake|NY|11|-1|638|75|1|1|0|0300m0310a0m00j0m10o
Onondaga Community College|Syracuse|NY|11|-1|3106|343|1|1|0|020140300g0310i0c0080f01a0m00h0m10l0n10b0u0160u10a0v00t0v10506008061010x10b1000f10102
Orange County Community College|Middletown|NY|18|-1|2208|103|1|1|0|0200n0300e0310b0c0070m00m0n10c06003061020x109
Pace University|New York|NY|3|108|7381|409|0|0|2|0200w0300d0310e0a10l0b0340f01m0f10w0m1120n10k0q00g0q10j060060610b0x10h
Paul Smiths College of Arts and Science|Paul Smiths|NY|14|-1|571|321|0|0|1|0300g0310a0c00c0e00z0e10g0l00e0l1050m00k0m10i0600a061060x1080g00u0g10n
Pratt Institute-Main|Brooklyn|NY|6|15|3842|203|0|0|1|0300e0w0120w11h0m00l0m10h0t00e0t10a0x00e0x10a
Rensselaer Polytechnic Institute|Troy|NY|5|79|5665|854|0|0|0|020140300k0310i0w05a0w13m0a10p0b0360c00d0e00s0e10t0f01l0f10q0m0100m10u0n10l0q00n0q10s0t00f0t10b
Roberts Wesleyan University|Rochester|NY|4|58|988|601|0|0|1|0300w0310u0a10i0f0150f10m0m01f0m11c0p00i0p10j0u01q0u1160v01r0v1150600x0610i0x00m0x10c0g00b0g1080510a
Rochester Institute of Technology|Rochester|NY|18|80|12905|754|0|0|1|020140300h0310j0e00q0e10t0f01m0f10p0j00z0j1150m0110m10y0n10h0q00y0q10u0t00e0t10b0u01v0u10y0v01s0v10y0600p0610d0x10g1000y
Rockland Community College|Suffern|NY|18|-1|2389|68|1|1|0|0200o0300e0c0050m00f0x10a
Russell Sage College|Troy|NY|6|60|1215|378|0|0|1|020170300g0310g0a10h0c00b0c1010f00v0f10i0m0110m10r0n10k0t10c0u00h0u10f0v00g0v10e06005061040x00f0x10e
SUNY Adirondack|Queensbury|NY|11|-1|1251|96|1|1|0|0200o0300e031070c0040m00n0n10c0x10c
SUNY Brockport|Brockport|NY|5|59|5238|944|1|0|2|0201g0300i0310e0a10k0b02z0d10o0e00t0f0150f10o0m00t0m10w0n10k0q00k0q10m0t10c0u02v0u1200v02r0v1240601b0610v0x10f10011
SUNY Broome Community College|Binghamton|NY|11|-1|2111|118|1|1|0|0200l0300e0310a0m00i0m10d0v00e0v10806006061010x10d
SUNY Buffalo State University|Buffalo|NY|5|87|4684|520|1|0|2|0300i0310c0w01t0w1100b03c0d10n0e00s0e10n0f10q0m01l0m10x0n10l0x00k0x10h1010l
SUNY College at Geneseo|Geneseo|NY|6|60|3752|690|1|0|1|0300h0310d0a10r0c10a0e00t0f01m0f10u0m00t0m10p0n10p0q00t0q10s0t10c0u01u0u11p0v01u0v11m0600z0610z0x10h0810k
SUNY College at Potsdam|Potsdam|NY|6|142|1745|363|1|0|1|0300g0310f0e00s0e10m0f0150f10n0m00u0m10p0n10k0p00a0p1090u00l0u10g0v00r0v10h06007061060x00g0x10e
SUNY College of Agriculture and Technology at Cobleskill|Cobleskill|NY|6|102|1780|438|1|0|1|0201k0300m0310h0c00a0c1060f00l0m00s0m10v0n10k0u00t0u10s0v00r0v10v0600h0610f0x10e08113
SUNY College of Environmental Science and Forestry|Syracuse|NY|14|-1|1746|230|1|0|2|0300e0c00b0m00q0m10m0u00o0u10f0v00n0v10e0600o0610f0g0060g104
SUNY College of Technology at Alfred|Alfred|NY|5|-1|3264|481|1|0|1|0200y0300f0310c0w0290w1100b0320f00k0f10j0m00x0m10q0n10f0q00c0q10f0x10a1000v1010c
SUNY College of Technology at Canton|Canton|NY|6|142|2343|362|1|0|2|0200x0300k0310j0c00b0c1030e00r0e10n0f00o0f10r0m00u0m10m0n10g0600b061080x10g
SUNY College of Technology at Delhi|Delhi|NY|6|102|2448|329|1|0|2|0300h0310e0w0200w1190c00e0f0170m00s0m10u0n10m0p0060p1070t0080t1090x10e
SUNY Corning Community College|Corning|NY|11|-1|794|111|1|1|0|0200m0300j0310e0m10g0n10f0x10b
SUNY Maritime College|Throggs Neck|NY|5|127|1218|347|1|0|1|020120300i0b02w0f01h0f10f0j1050m00y0m10q0q00g0q1080600b061060x10d
SUNY Morrisville|Morrisville|NY|5|142|1763|472|1|0|1|0300k0310a0a10f0b03m0e00p0e10n0f00r0f10g0m00s0m10j0n10e0u00m0u1080v00m0v1080600g061090x10e0811a
SUNY Old Westbury|Old Westbury|NY|6|127|3672|220|1|0|3|0200x0300j0310d0c00c0f10e0m0120m10i0n10l060080610h0x00f0x10c
SUNY Oneonta|Oneonta|NY|6|142|4582|547|1|0|1|020160300g0310e0w02y0w12d0a10m0f0160f10j0m00y0m10x0n10k0q00n0q10h0t0090t1070x10k10012
SUNY Polytechnic Institute|Utica|NY|6|60|1648|224|1|0|2|020150300e0310d0c00b0f00o0f10g0m00x0m10h0n10f0600a061010x00h0x10c
SUNY Westchester Community College|Valhalla|NY|11|-1|4520|131|1|1|0|0200w0300e031080m00q06002061050x10c05005
SUNY at Fredonia|Fredonia|NY|6|142|2692|352|1|0|1|0201a0300j0310g0e00m0f10l0m00r0m10l0n10o0q0050q1090t10a0u00r0u10e0v00r0v10e0600b061050x10g0g10i
SUNY at Purchase College|Purchase|NY|6|127|3010|267|1|0|1|020110300h0310d0c00a0f00m0f10h0m00t0m10l0n10e0p00d0p10f0t00d0t10606006061060x00e0x10e
Sarah Lawrence College|Bronxville|NY|6|127|1510|220|0|0|1|0300i0310e0m00w0m10m0n10j0p00f0p10g0t00a0t10b060060610e0x00c0x10h
Siena College|Loudonville|NY|2|84|3331|475|0|0|1|020120300i0310e0c0080c1070f01g0f10t0m0100m10p0n10q0q10p0t0090t1090u00p0u10m0v00p0v10m0600s0610l0x10i0y10i
Skidmore College|Saratoga Springs|NY|6|79|2668|437|0|0|1|0200x0300g0310f0a10n0c0090e00v0f0170f10v0j00m0j10t0m00w0m10s0n10i0q00k0q10n0t0080t1090x10g0810v
St Bonaventure University|Saint Bonaventure|NY|2|9|2004|528|0|0|1|020150300f0310e0w02x0w1300c00a0f01i0f10x0m00w0m10t0n10m0q00q0q10o0t0080t107
St Lawrence University|Canton|NY|5|79|1916|916|0|0|1|0201b0300h0310j0a10q0b02p0c00i0c1070e00t0e10p0f01h0f10r0j00p0j10r0l00t0l10s0m00u0m10v0n10l0o00m0o10c0p0050p10d0t00f0t10e0u01e0u10r0v01f0v10t0600n0610i0x10g
St. John Fisher University|Rochester|NY|5|60|2515|938|0|0|1|020170300x0310g0a10r0b0440c00d0c1070f01o0f1120j10q0m01g0m11n0n10s0t0090t10b0u01n0u11w0v01o0v11x0600e0610o0x00l0x10l1000w
St. John's University-New York|Queens|NY|2|22|9319|384|0|0|0|020110300d0310e0w12k0900h0910b0c0090c1080f01g0m0150m10w0n10n0t00d0t1080x10e
St. Joseph's University-New York|Brooklyn|NY|6|127|2867|477|0|0|3|0201q0300z0310t0c00d0f00q0f10j0m01a0m11a0n10z0p0070p1070t0070t1070600i0610h0x0130x10x0g10v
St. Thomas Aquinas College|Sparkill|NY|4|58|953|436|0|0|1|0201m0300j0310d0w01z0w11e0a10i0c0080f0120f10j0m00w0m10m0n10l0t00b0t1080x00j0x10j0g10205108
State University of New York at Cortland|Cortland|NY|5|-1|5785|931|1|0|2|0201c0300e0310h0a10o0b03j0c1050d10m0e00q0e10p0f01y0f10x0m00z0m10z0n10n0q00u0q10s0t10d0u0230u11h0v01t0v1180600r0610m0x10j1001f
State University of New York at New Paltz|New Paltz|NY|6|-1|5620|318|1|0|2|020140300e0310e0a10l0f00t0f10p0m00r0m10r0n10i0p00i0p10i0t10a060080610f0x00g0x10i
State University of New York at Oswego|Oswego|NY|6|-1|5130|551|1|0|1|020150300j0310g0w01s0w1240a10m0c00b0e00q0e10p0f0150f10s0m00x0m10v0n10n0q00k0q10j0t00c0t1090x10f1000k
State University of New York at Plattsburgh|Plattsburgh|NY|6|-1|3393|466|1|0|2|020190300i0310f0e00s0e10q0f01c0f10o0m00u0m10t0n10j0t1070u0130u10s0v0130v10t0600h0610c0x10d
Stony Brook University|Stony Brook|NY|1|48|17141|572|1|0|1|020150300e0310e0w02h0w12c0b0380f01f0f1120m00u0m10w0n10k0q10f0t10d0x10f
Suffolk County Community College|Selden|NY|11|-1|9273|144|1|1|0|0200x0300a031060m00o0m10n0n10c0v00j0v1070600506105
Sullivan County Community College|Loch Sheldrake|NY|11|-1|483|32|1|1|0|0300d0310a0v0040v101
Syracuse University|Syracuse|NY|0|11|14961|709|0|0|1|0300h0310d0w0270w12y0a10q0b03g0e10o0f01k0f1130j01j0j11g0m00w0m10y0n10n0t10a0x10j
Tompkins Cortland Community College|Dryden|NY|11|-1|941|131|1|1|0|0200x0300j031090c0050f00h0m00q0m10d0n109
Touro University|New York|NY|17|-1|2936|17|0|0|0|0300h
Ulster County Community College|Stone Ridge|NY|10|-1|861|53|1|1|0|0300e0c0040m00z
Union College|Schenectady|NY|5|-1|2031|668|0|0|1|020120300g0310f0w02b0w11n0a10q0b02s0c1080e00s0e10q0f0170f10v0j00l0j10n0m00u0m10s0n10i0q10k0p00f0t00c0t10a0x10i
United States Merchant Marine Academy|Kings Point|NY|5|127|962|518|1|0|1|0200w030090310b0b02s0f0160f10j0m0100m10v0q00x0q10j0t00e0u00x0u10h0v0120v10k0600g061060x10b1000v
University at Albany|Albany|NY|1|4|12010|637|1|0|1|0200y0300f0310e0a10l0b02s0c1080f01f0f1130j10l0m00u0m10r0n10k0u0180u11r0v0170v11j0600e0610l0x10h
University at Buffalo|Buffalo|NY|0|142|18744|544|1|0|2|0300f0310g0w02y0w1420b03a0m10q0n10n0q10t0t0070t1080x10g1000y
University of Mount Saint Vincent|Bronx|NY|6|127|2458|283|0|0|1|020190300n0310n0c0050f00y0f10e0m0190m10y0n10l06007061070x00d0x10c
University of Rochester|Rochester|NY|5|80|6122|726|0|0|1|020100300f0310h0w03p0w13a0a10s0b0350c0090f10s0j1120m00w0m10v0n10k0o00e0q00p0q10v0t00c0t10a0x10g
Utica University|Utica|NY|5|60|2080|834|0|0|2|0201b0300l0310f0a10p0b04q0c00a0c10a0d10n0e00r0e10v0f0180f10s0m0120m10t0n10h0t1080u01r0u11c0v01r0v11c0600f0610d0x10j1000g10106
Vassar College|Poughkeepsie|NY|6|79|2406|556|0|0|1|0200v0300g0310i0900p0910j0a10k0c1070f01g0f10w0m00s0m10s0o00c0o10a0q00k0q10g0t00a0t10b0u00o0u1160v00q0v1130600h0610l0x00k0x10c
Vaughn College of Aeronautics and Technology|Flushing|NY|14|-1|1076|62|0|0|3|0300f0m00n0t00c0t1050600506102
Villa Maria College|Buffalo|NY|14|-1|534|59|0|0|3|0300k0310f0g10o
Wagner College|Staten Island|NY|1|106|1610|785|0|0|1|0201c0300d0310e0w0320w12b0900f0910d0a10r0b04n0c0090c1090f01e0f10u0m10t0n10t0q00q0q10m0t00l0t10a0y00m0y10p0g10605107
Webb Institute|Glen Cove|NY|17|-1|106|59|0|0|0|0300f0310a0m00k0k00e
Word of Life Bible Institute|Pottersville|NY|14|-1|489|84|0|1|0|0300e031080m00m0m10g06008061060x10a
Yeshiva University|New York|NY|6|127|2822|239|0|0|1|0200x0300j0310c0900d0910a0c00d0m00n0m10j0n10h0t00g0t10d060080610g0x00f0x10c
Ashland University|Ashland|OH|3|67|1845|916|0|0|1|0201c0300k0310d0w04r0w13w0b04j0c00e0c10d0f10v0m0140m10z0n10u0q00q0q10o0t00c0t1080x10i100110g10x
Baldwin Wallace University|Berea|OH|5|112|2750|876|0|0|1|0201r0300j0310o0w04f0w12v0b03l0c00d0c1090f0170f10r0m01m0m10z0n10l0q00k0q10o0t00h0t10b0x00i0x10n1000t1010b0g1030500a05107
Bluffton University|Bluffton|OH|5|74|575|456|0|0|1|0201c0300s0310i0w01p0w10p0b0470c00a0c1090m00o0m10w0n10j0q0040q1040x10n
Bowling Green State University-Main Campus|Bowling Green|OH|0|87|12174|492|1|0|0|020100300e0310e0w12k0b0300c0080c1090d10q0e00s0m00q0m10u0n10p0q1130t1090600c0x10g
Bryant & Stratton College-Parma|Parma|OH|10|-1|393|90|0|0|3|0200w030180310e
Capital University|Columbus|OH|5|112|1559|449|0|0|1|0201c0300i0310g0w01f0w10u0b02h0c00c0c1060f0150f10i0m00s0m10x0n10l0t1090x10f0500705107
Case Western Reserve University|Cleveland|OH|5|150|6391|644|0|0|1|0200v0300k0310j0b0300m00s0m10w0n10j0q0180q11c0t00j0t10d0u01i0u1110v01e0v10z0600l0610f0x10p1000q
Cedarville University|Cedarville|OH|4|-1|3983|468|0|0|1|020110300e0310f0c0070m00u0m10s0n10l0t00a0t10c0u01w0u1150v01w0v115060100610n0x10h
Central State University|Wilberforce|OH|3|-1|2063|349|1|0|1|0300j0310g0w01w0w11n0b03o0c0070c1050x00k0x10n
Clark State College|Springfield|OH|10|-1|699|69|1|1|0|0200u0300k0310a0x109
Cleveland State University|Cleveland|OH|2|75|7457|388|1|0|3|0300e0310e0w11o0900d0910a0c0080c1060f01f0m00v0m10u0n10i0q00t0q10w0t00a0t1070x10h10012
Cuyahoga Community College District|Cleveland|OH|10|-1|4103|129|1|1|0|020120300a0310c0m00h0n10e0u10d0v10d0x10c
Defiance College|Defiance|OH|8|152|481|373|0|0|1|0201c0300k0310f0b03q0c00b0c1060m00o0m10f0n10h0u00d0u1090v00d0v1090600a061050x10k10004
Denison University|Granville|OH|5|103|2376|752|0|0|1|020190300j0310l0w03e0w1200910i0a10j0b02n0c00b0c10a0f01f0f1110m00u0m10s0n10l0o00c0o10f0q01a0q10z0t00h0t10c0x10g
Edison State Community College|Piqua|OH|10|-1|422|78|1|1|0|0200n0300f0310d0n10e0x10d
Franciscan University of Steubenville|Steubenville|OH|6|121|2668|423|0|0|1|0200u0300k0310d0c10c0f00r0f10d0m0160m10q0n10d0p10m0t00a0t10n0u00q0u10o0v00p0v10o0600l0610w0x10k
Heidelberg University|Tiffin|OH|5|112|903|664|0|0|1|0201e0300m0310d0w01q0w1270b0460c00i0c1090f00p0m00x0m10w0n10u0p0050p10b0x10y1000y0g10h
Hiram College|Hiram|OH|5|103|754|463|0|0|1|0201j0300p0310i0w00z0w1150b02a0c0080c1060f00n0m0130m10h0n10g0q00c0q1060x00f0x10m1000c1010d0g10i
Hocking College|Nelsonville|OH|11|-1|1049|268|1|1|0|020110300l031070b03n0c0090n10j060080x10a0g00c0g107
John Carroll University|University Heights|OH|5|112|2234|817|0|0|1|0201q0300m0310g0w0430w13l0b03m0c00e0c1080f0120f10w0m01c0m10z0n10m0q10k0p00o0t0070t1070x10f1000u1010b
Kent State University at Kent|Kent|OH|0|-1|17000|592|1|0|0|020140300f0310f0w02x0w12s0a10k0b0320c00c0c1090d10o0f1130m10u0n10h0x10h10013
Kent State University at Tuscarawas|New Philadelphia|OH|14|-1|409|71|1|0|0|0200h0300e031080c0040c1010n10a0x10d05104
Kenyon College|Gambier|OH|5|103|1732|608|0|0|1|020180300i0310f0a10p0b01o0c00a0f01f0f10r0m00y0m10o0n10m0q0120q1170t00c0t10c0u00u0u10s0v0110v10x0600g0610d0x10g
Lake Erie College|Painesville|OH|3|67|845|549|0|0|1|0201h0300q0310h0w01c0w1170b03p0f00s0f10n0m01z0m10y0n10n0x10l1000t
Lakeland Community College|Kirtland|OH|10|-1|862|107|1|1|0|0200t0300e031060m00e0m10e0n10b0x10b
Lorain County Community College|Elyria|OH|11|-1|1872|73|1|1|0|0200i0300g0310a0n10b06007061020x109
Lourdes University|Sylvania|OH|8|152|512|330|0|0|2|020140300g0310j0c0090c10b0m00w0m10x0n10m0t0040t1070600b061090x00f0x10g1000g1010e0g1080500805108
Malone University|Canton|OH|4|67|747|549|0|0|1|0201u0300l0310f0w03h0w1210c00c0c10f0f00w0f10q0m01e0m10q0n10q0q0090q1070x10j0g10r
Marietta College|Marietta|OH|5|112|918|534|0|0|1|020170300l0310m0w01o0w1190b03h0c0080c1080f00u0f10k0j00u0j1090m0100m10x0n10o0x10k
Miami University-Oxford|Oxford|OH|0|-1|16277|710|1|0|0|0201c0300g0310v0w01w0w1390a10v0b04h0c00b0e00u0m10v0n10j0q00z0q1130t1090x10n0g115
Mount St. Joseph University|Cincinnati|OH|5|74|1085|506|0|0|2|0201b0300f0310g0w0130w10n0b0410c0060c1090f10g0m00s0m10y0n10n0x00e0x10m10011
Mount Vernon Nazarene University|Mount Vernon|OH|7|56|1348|483|0|0|1|020110300e0310e0w02a0w11y0c00f0c1070f00v0m01c0m10y0n10h0t0060t1060x00d0x10o0500b0510c
Muskingum University|New Concord|OH|5|112|1292|658|0|0|1|0201b0300i0310c0b03b0c00a0c1080f00z0f10i0m00z0m10n0n10l0u00w0u1140v00w0v1140600c0610f0x10k1000a0g10k0500m05107
Oberlin College|Oberlin|OH|5|103|2869|488|0|0|1|0200y0300f0310f0a10h0b0140f0170f10m0m00p0m10n0n10f0q00k0q10r0t00c0t10a0u0110u10s0v0110v10s0600h0610c0x10b
Ohio Christian University|Circleville|OH|15|-1|606|225|0|0|3|0200w0300m0310e0w00u0w10r0c0070c1050m00i0m10f0n10d0x10s
Ohio Dominican University|Columbus|OH|3|67|722|425|0|0|1|020160300o0310e0w01d0w1190b03i0c00a0c1090m00w0m10y0n10l0x10j
Ohio Northern University|Ada|OH|5|112|2457|958|0|0|1|0201b0300n0310o0b03i0c00s0c10l0f0180f10o0m01d0m10v0n10l0q00n0q10i0t00a0t10d0u02h0u11q0v02f0v11n060140610l0x10o100150500m0510b
Ohio State University-Main Campus|Columbus|OH|0|31|42955|1091|1|0|0|020130300g0310e0w02t0w13o07005071040900o0910r0a10z0b03e0c00a0c1070d00j0d10k0e00s0e10m0f01d0f1160j1270m00s0m10s0n10m0p0130p1130r10m0t00d0t10a0x00j0x10k1000y
Ohio University-Main Campus|Athens|OH|0|31|16688|556|1|0|0|020110300h0310h0w13p0a10q0b03s0c00a0c1090m10v0n10l0q1130600j0x10h10018
Ohio Wesleyan University|Delaware|OH|5|103|1508|669|0|0|1|020150300o0310n0w02v0w12q0a10u0b02m0c0090c1070f01e0f10p0m00y0m10v0n10o0q0090q10e0t00c0t1070x10j1000f
Otterbein University|Westerville|OH|5|112|2064|660|0|0|1|0201l0300j0310l0w03o0w12k0b02f0c00c0c1070f0180f10j0m00p0m10y0n10q0t0080t10a0x10q1000v1010a
Owens Community College|Perrysburg|OH|11|-1|1544|132|1|1|0|020150300g0310c0m00k0m10i0n10b0x10e
Shawnee State University|Portsmouth|OH|7|122|1938|397|1|0|2|0200y0300f0310d0c00b0c1080m00m0m10k0n10l0p00f0p10a0t0090t1060u00u0u10k0v00u0v10n0600h061090x10e0500d0510a
Terra State Community College|Fremont|OH|10|-1|510|130|1|1|0|020130300h0310b0m00i0m10e0n10b
The College of Wooster|Wooster|OH|5|103|1723|686|0|0|1|020100300p0310e0w04i0w12n0a10f0b0200c00c0c1090f0180f10q0m00y0m10t0n10j0q00t0q1100t0090t1090x10b
The University of Findlay|Findlay|OH|3|67|2146|831|0|0|1|0201d0300o0310w0w0460w13k0b03m0c00i0c1090f10r0m01a0m1100n1140q00l0q1100t00c0t10a0x1111000q
Tiffin University|Tiffin|OH|3|67|1685|1194|0|0|2|0201z0301m0310s0w05j0w13u0b04a0c00l0c10g0f01a0f10r0m0370m11y0n10x0t00l0t10g0x10z100181010n0g113
University of Akron Main Campus|Akron|OH|0|87|7999|575|1|0|3|0200z0300i0310g0w02r0w12w0b0320c1070f10y0m00u0m10z0n10p0q10v0x10i
University of Cincinnati-Clermont College|Batavia|OH|14|-1|1062|130|1|0|3|0200z0300f0310e0m00r0m10m0x10h
University of Cincinnati-Main Campus|Cincinnati|OH|0|17|26972|529|1|0|3|020140300g0310d0w01u0w12h0b03c0c00a0c1070f1130m10w0q00w0q1110t1080x10k
University of Dayton|Dayton|OH|1|9|7456|473|0|0|1|020150300h0310f0w12b0b03b0c00c0c10a0j1100m00w0m10u0n10j0t00b0t1080600h0x10n
University of Mount Union|Alliance|OH|5|112|1978|1090|0|0|1|0201x0300n0310o0w06a0w15h0b05k0c00j0c10b0f0100f10t0m01a0m1140n10t0p00i0p10m0t00b0t10b0x00f0x10q1000o1010e
University of Northwestern Ohio|Lima|OH|8|152|2327|166|0|0|2|0200r0300c0310d0c0070c1040m00l0m10h0n10k0t0040t1050x10e0500c0510a
University of Rio Grande|Rio Grande|OH|7|122|1117|464|0|0|2|0200w0300f0310g0c00j0c1080m00o0m10j0n10p0u00t0u10h0v0120v10g0600l061060x00i0x10f1000p1010c0g00u0500c0510e
University of Toledo|Toledo|OH|0|87|8659|440|1|0|3|020140300e0310f0w12m0b03e0c0090c1060m1110n10o0q10z0t0070t1070600d0x10h
Ursuline College|Pepper Pike|OH|4|67|554|220|0|0|2|0310d0w12a0c1050f10f0m10v0n10m0t1070x10g0g10m05107
Walsh University|North Canton|OH|3|67|1303|812|0|0|1|0201y0300q0310p0w03r0w12q0b03k0c00h0c1070f0110f10p0m01f0m1170n1110t00e0t10c0x10o0g11h0510a
Wilberforce University|Wilberforce|OH|7|73|692|115|0|0|1|0200y0300k0310g0d10c060090610a0x10e
Wilmington College|Wilmington|OH|5|112|960|467|0|0|1|020120300u0310i0b02c0f00k0m0100m10s0n10r0p00a0p10c0u00o0u10f0v00x0v10m0600b0610a0x10o1000p
Wittenberg University|Springfield|OH|5|103|1209|737|0|0|1|0201a0300i0310i0w0230w12n0a10n0b0560c00e0c10a0f0130f10i0m01g0m10u0n10p0q00a0q10j0t0050t1060x00k0x10k05108
Wright State University-Lake Campus|Celina|OH|14|-1|665|32|1|0|3|0200s06104
Wright State University-Main Campus|Dayton|OH|2|75|5757|375|1|0|3|020140300e0310f0w02s0w12p0c00a0m00w0m10z0x10f0510h
Xavier University|Cincinnati|OH|2|24|4075|438|0|0|1|020170300k0310g0w0230w1230c00b0c1080f1160m00v0m10z0p00n0p10p0t0080t1090x10h
Youngstown State University|Youngstown|OH|1|75|6816|684|1|0|3|020140300g0310g0w03t0w13h0b03f0c00a0c10d0f10w0m10y0n10l0q0120q10w0t00b0t10a0x10h05109
Cameron University|Lawton|OK|4|-1|1896|213|1|0|3|020160300e0310e0w00y0w10w0c00a0c1070n10p0t00b0t1080x10g
Carl Albert State College|Poteau|OK|10|-1|810|185|1|1|0|0201e0n10h060050610b100111010z0g10d
Connors State College|Warner|OK|9|-1|1114|251|1|1|0|0201m0300e0310d0m00u0m10m0n10o060070610b
East Central University|Ada|OK|3|64|2108|414|1|0|2|020250300f0310d0w01b0w10z0b04a0m10u0n10n0x10k
Eastern Oklahoma State College|Wilburton|OK|9|-1|633|132|1|1|0|0200z0300g031090m00r0m10i0n10r
Langston University|Langston|OK|7|128|1652|271|1|0|1|0300i0310h0b0390n10l0u00i0u1090v00m0v10b0x10i
Mid-America Christian University|Oklahoma City|OK|7|128|1323|195|0|0|3|020190300f0310e0m00z0m10u0n10o0600a061060x10g
Murray State College|Tishomingo|OK|9|-1|1051|230|1|1|0|020120300j0310d0c00f0c1080m00u0m10g0n10q06008061080i00m0i10r
Northeastern Oklahoma A&M College|Miami|OK|9|-1|1354|415|1|1|0|0201c0300q0310e0b03r0m00q0m10h0n10n0x10f10016
Northeastern State University|Tahlequah|OK|3|86|3608|314|1|0|3|020170300f0310g0b03l0c00b0c1080m00x0m10r0n10o0t108
Northern Oklahoma College|Tonkawa|OK|9|64|1268|271|1|1|0|020260300t0310n0m00p0m10k0n1151000z1010k
Northwestern Oklahoma State University|Alva|OK|3|64|1313|784|1|0|2|0201t0300l0310h0b0460c00j0c10b0m10z0n10n0u0260u11u0v0260v11v0600z0610i0x10m0i00w0i11b
Oklahoma Baptist University|Shawnee|OK|3|64|1284|513|0|0|1|0200v0300e0310f0w0390w1230b03m0c1090m10n0n10j0x10q0g11i
Oklahoma Christian University|Edmond|OK|4|82|1657|509|0|0|1|0202c0300i0310k0w02z0w11m0c00i0m0110m1110n10o0p0130p10w0x10m0510d
Oklahoma City University|Oklahoma City|OK|7|128|1432|377|0|0|1|0200v0300d0310e0w0190w1160c0090c1090j00g0j1060m00t0m10m0n10f0x10h1000p1010i0g114
Oklahoma Panhandle State University|Goodwell|OK|7|128|759|428|1|0|1|020140300i0310f0b0350c0090c1050m00o0m10j0n10g0u00k0u10c0v00n0v10e06007061080x10f0i00j0i10l
Oklahoma State University-Main Campus|Stillwater|OK|0|21|19972|603|1|0|2|020150300h0310e0w0100w1540b03s0c00b0c10b0m10u0n10p0t0070t1071000z0811d
Oklahoma Wesleyan University|Bartlesville|OK|8|77|608|482|0|0|2|0202v0301k0310p0w00e0w10e0c0080c1050m01x0m1140n11g0t0060t1080x10y1000j0g0090410k
Oral Roberts University|Tulsa|OK|2|147|2805|342|0|0|1|020140300i0310d0w02k0w11t0c0090c1060m00u0m10y0t0080t1090x10i
Randall University|Moore|OK|16|-1|246|138|0|0|2|020140300g0310a0m0140m10i0x10e
Redlands Community College|El Reno|OK|18|-1|543|147|1|1|0|0201i0300p0310g0c1070m10j0600506102
Rogers State University|Claremore|OK|4|86|2107|339|1|0|2|0200t0300g0310g0w02b0w1240c00b0c10a0m0150m1100n10l
Rose State College|Midwest City|OK|9|-1|2241|142|1|1|0|0201i0m00s0m10n0n10p0x10c
Seminole State College|Seminole|OK|9|-1|673|165|1|1|0|0201i0300i0310g0c0090c1070m10o0n10l0x10g
Southeastern Oklahoma State University|Durant|OK|3|64|2268|438|1|0|3|0201a0300h0310f0w13c0b03i0c0070c1050n10n0t00a0t1090x10g0i00q0i10i
Southern Nazarene University|Bethany|OK|3|64|1184|677|0|0|1|0201b0300u0310x0b04n0c00g0c1090m01f0m10v0n1100u00z0u10q0v00z0v10q06009061080x10k0g00v0g1100500905107
Southwestern Christian University|Bethany|OK|7|128|336|191|0|0|2|0200t0300i0310k0c0080c1050m00u0m10l0n10m0v00e0v10a0x10e
Southwestern Oklahoma State University|Weatherford|OK|3|64|2965|348|1|0|2|020130300i0310d0w10s0b03o0c00b0c1070m10u0n10n0x10g0i00f0i10g
University of Central Oklahoma|Edmond|OK|3|86|8008|470|1|0|3|0201n0300h0310d0w11k0b03z0c00b0c10a0j10q0m1110n10l0t1080x10k1001d
University of Oklahoma-Norman Campus|Norman|OK|0|-1|20429|706|1|0|0|020140300h0310o0w02l0w13m0b03k0c00d0c1090d00k0d10g0j12h0m10w0n10m0t00b0t10b0x10g1000z
University of Science and Arts of Oklahoma|Chickasha|OK|7|128|882|257|1|0|1|020190300d0310f0w00j0w10x0c0080c1080m0160m10s0n10t0x10h
University of Tulsa|Tulsa|OK|0|6|2573|519|0|0|1|0300f0310g0b03l0c1060j11c0m00x0m10u0n10m0t00a0t10a0u00x0u1120v00w0v10w0600o0610p0x10g
Western Oklahoma State College|Altus|OK|10|-1|474|188|1|1|0|0201o0301a0310i0n10t0i00i0i10h
Blue Mountain Community College|Pendleton|OR|13|-1|549|194|1|1|0|0201m0300c0310c0c00a0c1040m00q0m10l0n10d0x10d0i00d0i10c
Bushnell University|Eugene|OR|8|43|459|396|0|0|2|0201g0300i0310e0c00a0c1070m0170m1130n10h0u00u0u10k0v0110v10n0600d0610b0x10k0410h
Chemeketa Community College|Salem|OR|13|-1|3242|130|1|1|0|0200q0300c0310c0w1060m00p0m10l0n10g0x10c
Clackamas Community College|Oregon City|OR|13|-1|2033|158|1|1|0|0200w0300d0310a0m10h0n10e0v00m0v10d06006061040x10e1000d
Corban University|Salem|OR|8|43|608|458|0|0|1|0201i030110310h0w02e0w1290c0090c1060m0110m10w0n10s0x10j1000q0410q
Eastern Oregon University|La Grande|OR|7|43|1484|683|1|0|3|0201b0300g0310f0w03z0w13s0b03i0f10f0m00z0m1110n10s0x10l100121010q
George Fox University|Newberg|OR|5|111|2508|788|0|0|2|0201r0300h0310f0w05f0w13v0b0300c0080c1090f10i0m00u0m10o0n10s0p00k0p10f0t0080t10a0x10i0g10y
Lane Community College|Eugene|OR|13|-1|2955|202|1|1|0|0200q0300e0310d0m00v0m10n0v0180v10i0600c061060x10f
Lewis & Clark College|Portland|OR|5|111|2092|473|0|0|1|0200t0300i0310c0b02z0c0090c1060f10f0j00e0j10t0m00t0m10p0n10m0p00b0p10d0t00d0t10d0v00w0v10v0600i0610c0x10f
Linfield University|McMinnville|OR|5|111|1503|542|0|0|1|020180300f0310f0b03r0c00b0c1050f10f0m0140m10r0n10o0p00d0p10g0t00a0t1090u00m0u10v0v00m0v10v06005061040x10n1000h10108
Linn-Benton Community College|Albany|OR|13|-1|1976|76|1|1|0|0200u0300e0310h0x10f
Mt Hood Community College|Gresham|OR|13|-1|1953|134|1|1|0|0200y0300e0310c0n10l0v00e0v10e06008061030x10e
Oregon Institute of Technology|Klamath Falls|OR|8|30|2162|265|1|0|3|020180300f0310g0c0090c1080m00v0m10y0n10i0v00u0v10n0600d061080x10g
Oregon State University|Corvallis|OR|0|30|21972|591|1|0|3|020150300g0310r0w1430b0380c0070c1060d10k0j0170j1140m00u0m10p0n10m0x10e10011
Pacific University|Forest Grove|OR|5|111|1446|721|0|0|1|0201m0301u0310q0b03p0c0090c1080f10h0j10g0m00y0m10y0n10z0p0020p1090t00d0t1090u01d0u10w0v01e0v10w0600i061080x10w1000j1010c
Portland Community College|Portland|OR|13|-1|7973|66|1|1|0|0300c0310c0m00o0m10i
Portland State University|Portland|OR|1|27|10009|411|1|0|3|0300e0310g0b03a0c1060m10w0n10o0t0070t1080u0170u10t0v0180v10t0600g0610b0x10e
Rogue Community College|Grants Pass|OR|13|-1|1505|52|1|1|0|0m00n0m10j0x10a
Southern Oregon University|Ashland|OR|8|43|2278|443|1|0|2|0300h0310f0b03a0c00d0c1060m00u0m10v0n10r0u00c0u1080v00d0v1090600b061070x10h1001l101120410e
Southwestern Oregon Community College|Coos Bay|OR|18|-1|771|297|1|1|0|0200y0300i0310a0c0080c1050m00u0m10l0n10i0p00f0p10c0v00k0v10h06009061070x10f1000t1010j0g00a
Treasure Valley Community College|Ontario|OR|13|-1|666|250|1|1|0|020100300f0310d0m00o0m10j0n10k0t0060t1070v00k0v10e06003061060x10h10007101030i00k0i10k
Umpqua Community College|Roseburg|OR|13|-1|1015|268|1|1|0|0201f0300d0310e0w00s0w10n0m10i0n10i0x10d100161010p
University of Oregon|Eugene|OR|0|30|19430|666|1|0|2|020180300i0310t0w03e0w13f0b03i0c00d0c1090d1170f10v0m10t0n10n0t00b0t1070x10g0410m
University of Portland|Portland|OR|2|27|2915|443|0|0|1|020120300i0310h0w02r0w12r0j11l0m00v0m10p0t0070t1090x10j0410o
Warner Pacific University|Portland|OR|7|43|350|168|0|0|1|0200t0300f0310d0m01h0m10k0n10k0x10i
Western Oregon University|Monmouth|OR|3|69|2657|534|1|0|2|020170300g0310e0b03k0m0170m10x0n10l0u0180u1190v0180v1190600i0610k0x10k
Willamette University|Salem|OR|5|111|1578|473|0|0|1|0200w0300m0310c0b0250c0090c1010f10j0m00r0m10t0n10l0p00a0p10r0t0090t10b0u00y0u10t0v00y0v10t06007061080x10e0g10c
Albright College|Reading|PA|5|91|1150|449|0|0|1|0201l0300h0310i0a10f0b02j0c00c0c1040f00o0f10h0m00u0m10l0n10l0t00a0t10a0u00f0u1090v00f0v10906005061040x10d
Allegheny College|Meadville|PA|5|121|1111|550|0|0|1|020190300h0310d0w02f0w11u0a10i0b0300c00e0c1060f00t0f10e0m00s0m10k0n10j0p0050p10d0t00g0t10f0x10h
Alvernia University|Reading|PA|5|91|1734|609|0|0|2|0201i0300s0310d0w01r0w11k0a10l0b02i0c0060c1080e00r0e10q0f00r0f10j0m00u0m10p0n10m0t0050x10i100101010d0510a0810c
Arcadia University|Glenside|PA|6|91|1816|638|0|0|1|020150300k0310g0w01r0w12a0a10n0c00d0c1080e00w0e10s0f01h0f10k0m0130m1110n10j0p00g0p10j0t00d0t10d0x00e0x10f
Bucknell University|Lewisburg|PA|1|117|3868|968|0|0|1|020110300f0310j0w04d0w15t0a10p0b02q0c0080c1080f0190f10y0j1200m00s0m10u0n10m0q00t0q10v0t00a0t10a0x10e0y00h0y10j1000v
Bucks County Community College|Newtown|PA|14|-1|2129|85|1|1|0|0200q0300e0310b0m00n0m10b
Butler County Community College|Butler|PA|11|-1|878|34|1|1|0|0300c0c0080c1010x10d
Cairn University-Langhorne|Langhorne|PA|6|-1|723|222|0|0|1|020180300i031090f00g0m0130m10m0n10c0t0070t1060600b061090x00c0x10h
Carlow University|Pittsburgh|PA|6|1|1042|191|0|0|2|0300h0310e0c0090c1080m00p0m10l0n10h0t10a0v0060v10b06002061060x00b0x10h
Carnegie Mellon University|Pittsburgh|PA|5|150|7133|619|0|0|1|0300i0310f0w03m0w1370b0320c00a0c10b0m0110m10v0n10j0q0170q1120t00e0t10c0x10g
Cedar Crest College|Allentown|PA|6|149|666|165|0|0|2|0310d0a10k0f10i0m10m0n10g0p10f0t1090v10n061080x10b1010a
Central Penn College|Enola|PA|14|-1|134|107|0|0|3|0200y0300f0310a0m00o0m10d06005061030g003
Chatham University|Pittsburgh|PA|6|121|1145|420|0|0|1|0201b0300l0310m0e00v0e10s0f0140f10o0m00s0m10v0n10h0o00a0o1080q10d0p0040u0090u10g0v0060v10j06005061090x00e0x10i
Chestnut Hill College|Philadelphia|PA|4|-1|699|361|0|0|2|020160300g0310h0w00n0w10n0b01y0c0080f00x0f10j0m00o0m10q0n10o0t0090t1070x10c05108
Cheyney University of Pennsylvania|Cheyney|PA|17|-1|566|59|1|0|0|0300f0310a0w00e0w1090x10b
Commonwealth University of Pennsylvania|Bloomsburg|PA|3|-1|8707|1704|1|0|2|0203b0301a031170w09j0w16q0a12d0b06k0c00a0c10n0f11n0m01z0m12a0n11r0p00n0p1150t00b0t10l0x1141001u1010m0g01m
Community College of Allegheny County|Pittsburgh|PA|11|-1|3633|87|1|1|0|020120300c031070c0060c10206004061020x10a0500405102
Community College of Beaver County|Monaca|PA|10|-1|595|36|1|1|0|0300i0x10c
Community College of Philadelphia|Philadelphia|PA|11|-1|4517|49|1|1|0|0300a031090v003060030x00a0x10e
DeSales University|Center Valley|PA|6|91|1891|398|0|0|2|020120300k0310f0a10m0c0090f0150f10j0m00z0m10w0n10s0t0090t10a0v0120v10q0600m0610d0x10l
Delaware County Community College|Media|PA|11|-1|1900|78|1|1|0|0200u0300a0m00f0v00a0v1030x10a
Delaware Valley University|Doylestown|PA|5|91|1578|558|0|0|1|020150300g031090a10j0b03n0c0070f00j0f10j0m00v0m10z0n10g0u00z0u10c0v00z0v10c06009061060x10c100111010g0810g
Dickinson College|Carlisle|PA|5|44|2270|659|0|0|1|020120300i0310e0a10n0b0250c00g0c1070f01n0f10u0m0100m10w0n10g0o00g0o10b0p00j0p10e0t0070t10b0u0180u10y0v0180v10y0600o0610j0x10g
Drexel University|Philadelphia|PA|2|48|12302|463|0|0|2|0300e0310o0a10r0c00b0f01l0f10w0j01g0j1170m00s0m10t0n10j0o00f0o10d0q00o0p10l0t0090t10810011
Duquesne University|Pittsburgh|PA|1|9|5288|612|0|0|1|0300i0310e0w01w0w1380b03a0c1060f10v0j11k0m00y0m10y0q10r0t0090t1080x10f0g11e05108
East Stroudsburg University of Pennsylvania|East Stroudsburg|PA|3|120|4513|849|1|0|1|0201e0300h0310k0w03v0w13c0a10w0b03o0c1070f10x0m0170m1140n1100p10m0t10b0x10j1001c1011d0g10v
Eastern University|Saint Davids|PA|5|91|1685|682|0|0|2|0202a030100310h0w02h0w1240a10h0b0470c0080c1050f0190f10e0m0130m10u0n10o0t0080t10a0x00e0x10h
Elizabethtown College|Elizabethtown|PA|6|78|1775|585|0|0|1|020190300k0310l0w02z0w12c0a10m0c00c0c1050f0190f10l0m00y0m10q0n10n0p00l0p10d0t0090t1080x00h0x10k1000w
Franklin and Marshall College|Lancaster|PA|5|44|1794|727|0|0|1|0200z0300i0310g0a10s0b02o0c00g0c1070f01m0f10s0j00k0j10k0m00x0m10o0n10q0o00f0o10a0p00k0p10o0t00e0t10f0u0130u10p0v0130v10o0600e0610b0x10h1000z
Gannon University|Erie|PA|3|120|2309|653|0|0|1|0201a0300e0310f0b0310c00c0c10b0d1170f10v0m01b0m1160n10v0p00q0p10o0600d0610d0x10h0y00k0y10e1001f1010r
Geneva College|Beaver Falls|PA|5|121|1074|557|0|0|1|020190300l0310m0w02j0w12r0b02y0c00f0c1060f10g0m00y0m10o0n10s0t00a0t10d0x00c0x10f
Gettysburg College|Gettysburg|PA|5|44|2093|707|0|0|1|0201f0300h0310i0w02g0w1250a10s0b02l0c00c0c10a0f01o0f1100m0130m1120n10s0p00o0p10o0t00d0t10a0x10g1000p
Gwynedd Mercy University|Gwynedd Valley|PA|6|15|989|259|0|0|2|0200x0300h0310e0w00i0w10v0a10i0f00u0f10h0m00s0m10n0n10j0x10b
Harcum College|Bryn Mawr|PA|18|-1|565|117|0|1|0|0300e0310f0m00o0m10l0v0070v10706003061030x00c0x10b
Harrisburg Area Community College|Harrisburg|PA|11|-1|3074|36|1|1|0|0300d0m00c0x10b
Harrisburg University of Science and Technology|Harrisburg|PA|18|-1|528|8|0|0|1|0g008
Haverford College|Haverford|PA|6|44|1426|533|0|0|1|0200x0300h0310c0w02w0w12p0900k0910d0a10t0f0190f10v0m00s0m10r0n10h0o00c0o10d0t00e0t1070x10e
Holy Family University|Philadelphia|PA|4|45|2244|466|0|0|3|020240300h0310c0f00x0f10l0m01b0m10u0n10m0u0180u10y0v0180v10y0600d0610f0x10f05109
Immaculata University|Immaculata|PA|6|15|1097|371|0|0|2|020180300i0310e0a10r0f00v0f10f0m00x0m10m0n10q0p0050p10e0t0080t1080u00g0u10c0v00g0v10c0600c0610c0x00b0x10f
Indiana University of Pennsylvania-Main Campus|Indiana|PA|3|120|6373|628|1|0|2|020140300f0310d0w03l0w13v0a10t0b02m0c0080f10u0m10z0n10m0q00i0q10m0t1080x10q
Juniata College|Huntingdon|PA|5|78|1190|541|0|0|1|0201a0300m0310f0a10n0b0230c00e0c1080f00n0f10k0m00t0m10w0n10n0p0090p10c0t0090t10b0u00v0u10l0v00v0v10l06008061060x00r0x10p
Keystone College|La Plume|PA|5|149|618|277|0|0|2|020160300k0310f0w0060w1060a10n0b02j0m00l0m10e0n10b0x10i1000a
King's College|Wilkes-Barre|PA|5|-1|1464|711|0|0|1|020260300f0310e0w02f0w11s0a10f0b03k0c00a0c10a0e00x0e10m0f00u0f10e0m00s0m10w0n10r0p0090p1050t00b0t1080x00e0x10k10011
Kutztown University of Pennsylvania|Kutztown|PA|3|120|5892|641|1|0|1|0200r0300g0310g0w02j0w12u0a10s0b02z0c1080f10w0m10z0n10u0p0070p10n0t00a0t10c0x10l1000y0g10q0510g
La Roche University|Pittsburgh|PA|6|1|668|267|0|0|2|020130300k0310h0c0080f00j0f10j0m00u0m10o0n10j0t10a060080610s0x10g0510a
La Salle University|Philadelphia|PA|2|9|1685|473|0|0|2|0300g0310o0w01t0w12j0a10o0c0070c1040f10z0j0140j10x0m00z0m10s0q00n0q10o0y10i0g106
Lackawanna College|Scranton|PA|10|-1|1455|326|0|1|3|0201c0300l0310h0b0360m00d0m10d0n10f0x10c1000610102
Lafayette College|Easton|PA|1|117|2742|731|0|0|1|020140300e0310d0w02h0w13h0a10q0b02w0c00c0f01i0f1150m00t0m10v0n10i0q00r0q11c0t0090t10b0x10k
Lancaster Bible College|Lancaster|PA|6|149|994|354|0|0|2|0200z0300v0310b0a10e0c00d0m0180m10n0n10f0t00a0t1090u00i0u10m0v00i0v10m060090610a0x00q0x10o
Lebanon Valley College|Annville|PA|5|91|1649|758|0|0|1|020180300i0310f0a10i0b03g0c00i0c1060e00v0e10t0f0190f10l0m00w0m10q0n10l0p00i0p10o0t00c0t10h0u01e0u1160v01b0v1150600p0610j0x10f
Lehigh University|Bethlehem|PA|1|117|5813|843|0|0|2|020170300f0310e0w04h0w13z0a10p0b02q0c00a0c1090f01f0f10z0j1120m00t0m10u0n10i0q00o0q10l0t00b0t10a0x10i10014
Lincoln University|Lincoln University|PA|3|-1|1503|343|1|0|1|0200w0300g0310g0w0230w11l0b02r0m10j0n10g0x10d
Luzerne County Community College|Nanticoke|PA|11|-1|1318|16|1|1|0|0300f06101
Lycoming College|Williamsport|PA|5|78|994|440|0|0|1|020150300h0310f0a10m0b0390c0090f00o0f10i0m00u0m10t0n10f0p0060p1070t0090t10d0600a0610a0x10i1000u
Manor College|Jenkintown|PA|14|-1|358|94|0|1|0|0200b0300e0310g0m00j0m10e0v0010v1060x10d
Marywood University|Scranton|PA|6|15|1728|472|0|0|1|0201d0300k0310h0w0290w1150a10m0c00a0c1090f00z0f10j0m00u0m10t0n10g0q0070p10f0t00b0t10e0x10e
Mercyhurst University|Erie|PA|1|106|2106|766|0|0|1|0201h0300h0310f0a10m0b03q0c00c0c1070e00w0e10p0f01u0f1130j00s0j10f0m01u0m11f0n10m0t00a0t10906007061090x10m0y00l0y10h1000m0g10y0510b
Messiah University|Mechanicsburg|PA|6|91|2212|625|0|0|1|0201b0300g0310f0w03b0w13p0a10p0f0160f10o0m00r0m10u0n10k0p00c0p10k0t00e0t1090x00h0x10j10010
Millersville University of Pennsylvania|Millersville|PA|3|120|4663|573|1|0|2|020140300f0310d0w14n0a1100b02q0c00b0c1090f10p0m00p0m10r0n10n0p10h0t0080t1080x10k1000v
Misericordia University|Dallas|PA|5|91|1546|699|0|0|2|0201a0300w0310g0w01s0w11l0a10k0b03c0c00d0c1060e0150f0100f10h0m00v0m10v0n10o0p00f0p10h0t0090t10c0x00m0x10i1000l1010b0g10k
Montgomery County Community College|Blue Bell|PA|11|-1|2391|249|1|1|0|0200o0300f0310a0m00o0x10a
Moravian University|Bethlehem|PA|5|78|1855|672|0|0|1|0201d0300l0310g0w03g0w1350a10g0b02w0c00a0c1040f0190f10q0m0160m10t0n10t0p0040p1040t00c0t1080x10g
Mount Aloysius College|Cresson|PA|6|1|1031|254|0|0|2|020170300i0310f0c00k0c1020f10l0h1050m00s0m10r0n10k0t0080t10706005061050x00b0x10j
Muhlenberg College|Allentown|PA|5|44|1704|609|0|0|1|020150300m0310c0w01p0w11r0a10k0b03k0c0090c1070f01c0f10y0m00x0m10r0n10p0t00a0t1060x10h1001110109
Neumann University|Aston|PA|6|15|1338|367|0|0|2|0200x0300f0310g0a10n0e00q0e10t0f00u0f10t0m00y0m10o0n10k0t00c0t1070v00b0v10a060090610a0x00g0x10d
Northampton County Area Community College|Bethlehem|PA|11|-1|3128|128|1|1|0|0200v0300j0310a0m00l0n10d0x00a0x10b1000a10103
Pennsylvania College of Technology|Williamsport|PA|6|149|3703|349|1|0|2|020160300n0310d0c00c0f01e0m00x0m10x0n10m0t00g0t1070600c061080x10b100100000u00101
Pennsylvania Highlands Community College|Johnstown|PA|11|-1|449|46|1|1|0|0300e0c0040n10a060030x1090500505101
Pennsylvania State University-Main Campus|University Park|PA|0|149|41448|968|1|0|0|020150300e0310d0w03c0w1470900p0910m0a10o0b03m0c0090c1080d00f0d10i0e00r0e10m0f01d0f1120m00r0m1100n10l0q00s0q10u0t00c0t10b0x00k0x10j10012
Pennsylvania State University-Penn State Abington|Abington|PA|6|-1|2667|242|1|0|0|020130300l0310e0c00b0m0110m10n0n10j0t00d0t10a0v0090v10c060070610a0x10h
Pennsylvania State University-Penn State Altoona|Altoona|PA|6|-1|2313|253|1|0|0|020100300h0310e0c00g0c1050m00o0m10q0n10h0p00e0p10f0t00d0t10a0x00j0x10h1000510105
Pennsylvania State University-Penn State Beaver|Monaca|PA|14|-1|461|118|1|0|0|0200s0300d0310m0m00f0m10d0n10f0x10c
Pennsylvania State University-Penn State Berks|Reading|PA|6|-1|1761|166|1|0|0|0200t0300e0310d0c00a0m00s0m10h0n10f0t0060t10b06007061080x108
Pennsylvania State University-Penn State Brandywine|Media|PA|6|-1|1122|186|1|0|0|020110300h0310f0c0060m00s0m10h0n10j0t0090t10906007061070x10f
Pennsylvania State University-Penn State DuBois|DuBois|PA|14|-1|337|103|1|0|0|020100300h0310b0c0070n10e06004061030x10b
Pennsylvania State University-Penn State Erie-Behrend College|Erie|PA|5|-1|3141|525|1|0|0|020110300i0310i0c00a0c1010m00w0m10u0n10h0q00v0q10l0t00c0t1090u01h0u10x0v01h0v10x0600c0610a0x00e0x10f0y00k0y10d1000q05107
Pennsylvania State University-Penn State Fayette- Eberly|Lemont Furnace|PA|14|-1|380|72|1|0|0|0200i03008031090c0080n10b0v0040v1030x10b
Pennsylvania State University-Penn State Greater Allegheny|McKeesport|PA|14|-1|336|115|1|0|0|0200o0300i0310a0m00v0n10i0x10e
Pennsylvania State University-Penn State Harrisburg|Middletown|PA|6|-1|3798|326|1|0|0|0201e0300e0310e0a10i0c0080m00y0m10t0n10m0t00d0t10a0u00p0u10d0v00p0v10e060080610c0x10h
Pennsylvania State University-Penn State Hazleton|Hazleton|PA|14|-1|478|126|1|0|0|0200p0300m0310b0c0060m00g0m10j0n10g0x10b
Pennsylvania State University-Penn State Lehigh Valley|Center Valley|PA|14|-1|790|83|1|0|0|0300i0310l0c0080m00p0x10b
Pennsylvania State University-Penn State Mont Alto|Mont Alto|PA|14|-1|509|128|1|0|0|0200s0300g031090c0060m00k0m10e0n10h0x10i
Pennsylvania State University-Penn State New Kensington|New Kensington|PA|14|-1|382|121|1|0|0|0200s0300d0310c0m00u0m10d0n10e0x10b
Pennsylvania State University-Penn State Schuylkill|Schuylkill Haven|PA|14|-1|578|189|1|0|0|0200s0300j0310c0c0090m00h0m10k0n10i0v00e0v10b06008061070x00d0x10d
Pennsylvania State University-Penn State Scranton|Dunmore|PA|14|-1|734|152|1|0|0|0200y0300k0310a0c0080m00s0n10e0v0080v10506007061060x10c
Pennsylvania State University-Penn State Shenango|Sharon|PA|14|-1|206|81|1|0|0|0200o0300e0310f0c0080c10106001061060x10c
Pennsylvania State University-Penn State Wilkes-Barre|Dallas|PA|14|-1|289|71|1|0|0|0200f0300e0310d0c00f0m00e
Pennsylvania State University-Penn State York|York|PA|14|-1|595|100|1|0|0|0200x0300k031090c0080m00e060040x10c
Pennsylvania Western University|California|PA|3|-1|6463|1312|1|0|2|0202h0301d031190w02z0w1570b08s0c00p0c10e0f10p0m00s0m12g0n11n0q0180q11t0t00d0t10p0x11q1001z
Point Park University|Pittsburgh|PA|4|95|2160|472|0|0|2|0201t030170310y0w02i0w1320c0030c1010m01h0m10z0n10j0x10j
Robert Morris University|Moon Township|PA|1|-1|2780|525|0|0|2|0300f0310g0w11p0b03v0c00b0e00u0e10p0f01f0f10s0j10t0m00w0m10s0n10n0600k0x10h
Rosemont College|Rosemont|PA|6|149|365|191|0|0|1|0201b0300e0310a0c00e0f00j0m00u0m10i0n10e0v00c0v1050x108
Saint Francis University|Loretto|PA|1|106|1422|635|0|0|1|0300k0310f0a10o0b03i0c00g0c10a0f10n0m00v0m10q0n10h0p10t0t00c0t10b0u01f0u1130v01c0v1120600j0610j0x00l0x10k0y10k
Saint Joseph's University - Philadelphia|Philadelphia|PA|2|-1|4820|654|0|0|1|020120300e0310e0w03r0w13m0a10t0c00a0c1050f01n0f1160j0170j1110m00x0m10s0n10j0t00a0t108
Saint Vincent College|Latrobe|PA|5|-1|1246|630|0|0|1|0201i0300o0310n0b02z0c00f0c1050f0180f10m0m0100m10v0n10j0p00f0p10i0t00b0t10d0u00p0u10h0v00q0v10i0600e0610d0x00e0x10o1000s0510e
Seton Hill University|Greensburg|PA|3|120|1394|669|0|0|1|0201a0300n0310o0w02e0w11x0b03e0c10b0f01d0f1110m01o0m1130n10s0t10d0x10l1000s0810d
Shippensburg University of Pennsylvania|Shippensburg|PA|3|120|3862|606|1|0|2|0200v0300e0310d0w02s0w13l0a10q0b02n0f10r0m00r0m10v0n10n0p00e0p10n0t10b0x10k1000m
Slippery Rock University of Pennsylvania|Slippery Rock|PA|3|-1|6426|660|1|0|2|020110300l0310m0w04h0w14a0a10n0b02x0f10u0m00v0m10s0n10l0t1080x10j
Susquehanna University|Selinsgrove|PA|5|78|2150|613|0|0|1|0201g0300g0310e0w01l0w11i0a10y0b03k0c00e0c1060f01e0f10q0m00w0m10y0n10t0q00g0q10d0t0090t1080x10l
Swarthmore College|Swarthmore|PA|6|44|1612|579|0|0|1|020130300i0310f0w03e0w12o0a10l0c0090f01c0f10s0m00r0m10v0n10k0p00m0p10r0t00g0t10g0x10h01107
Temple University|Philadelphia|PA|0|6|19707|544|1|0|3|0300g0310f0w11v0910i0a10q0b0370c00d0d10r0f10u0j01e0j11o0m00t0m10u0t0090t1090600b0x10j
Thaddeus Stevens College of Technology|Lancaster|PA|11|-1|1424|160|1|1|0|0300b0b02j0v00s0v10406008061011000h
Thiel College|Greenville|PA|5|121|782|485|0|0|1|020180300h0310e0w01a0w10n0b02y0c0090c1060f00f0f10m0m00x0m10k0n10j0t0080t1060x00j0x10l1000u
Thomas Jefferson University|Philadelphia|PA|4|45|3339|309|0|0|1|020130300e0310f0c0080c1080f10k0j10p0m00u0m1140n10k0t0090t1060v00j0v10i0600a0610b0x10h
University of Pennsylvania|Philadelphia|PA|1|149|10195|1092|0|0|1|0200z0300g0310q0w03p0w1400900i0910p0a10p0b0300c0080c1090d10n0f01f0f10t0j01d0j11m0m00w0m10t0n10i0o00h0o10i0q00t0q10u0t00b0t10b0x10i1000z0g02f
University of Pittsburgh-Bradford|Bradford|PA|6|1|964|228|1|0|1|020100300i031090c0080f00p0m00y0m10l0n10k0p00b0p1060x10j1000e05107
University of Pittsburgh-Greensburg|Greensburg|PA|6|1|1261|204|1|0|1|0200w0300f0310e0c0090m00u0m10t0n10p0t0050t10406007061070x10j05108
University of Pittsburgh-Johnstown|Johnstown|PA|4|120|1773|375|1|0|1|0201d0300g0310c0w02r0w11j0c00b0m00x0m10p0n10h0x10l10011
University of Pittsburgh-Pittsburgh Campus|Pittsburgh|PA|0|-1|19764|657|1|0|1|020110300g0310o0w0250w13a0b03a0d10k0f1140m00t0m1120n10p0p00y0p10x0x10g1000w
University of Scranton|Scranton|PA|6|78|3488|726|0|0|1|020180300h0310i0a1100c00r0c10a0f01i0f10y0m0180m1100n10m0q00t0q10z0t0060t10b0u01f0u11k0v01d0v11h0600n0610i0x10m1000v
University of Valley Forge|Phoenixville|PA|6|149|431|153|0|0|1|0200u0300h031070m00n0m10d0n10d0v0090v10306008061070x00e0x109
Ursinus College|Collegeville|PA|5|44|1487|848|0|0|1|0201h0300g0310i0w04l0w12y0a10r0b04h0c0090c1070d10l0f01b0f10s0m00x0m10v0n10h0p00c0p10b0t00a0t10a0x10i1000y1010e
Villanova University|Villanova|PA|1|22|6730|744|0|0|1|020120300f0310s0w02p0w12g0a10r0b02o0c00b0f01b0f11b0j11a0m00t0m10y0n10l0q00p0q10v0t00c0t10c0x10j0y10l
Washington & Jefferson College|Washington|PA|5|121|1288|698|0|0|1|0201j0300j0310h0w02m0w1120a10h0b04i0c00l0c1080f00l0f10e0m0170m10s0n10n0q00j0q10b0t00e0t10h0x10k0y00b0y10c1000y
Waynesburg University|Waynesburg|PA|16|121|991|507|0|0|1|020140301j0310m0b02t0c00c0c1050m00w0m10u0n10t0t0080t1090u00u0u10k0v00u0v10k060090610b0x10i1000j10107
West Chester University of Pennsylvania|West Chester|PA|3|120|13000|727|1|0|2|0200y0300g0310b0w0390w12u0a10x0b03e0c0090c1080d10o0f10w0m00w0m10y0n10w0q00n0q10m0t00b0t1090x10k0g110
Westminster College|New Wilmington|PA|5|-1|1033|638|0|0|1|020170300l0310e0b03w0c00k0c10d0f01c0f10j0m01e0m10v0n10r0p00d0p10g0t00d0t10c0u00z0u10n0v00z0v10n0600a061060x10q
Westmoreland County Community College|Youngwood|PA|10|-1|1042|78|1|1|0|0200l0300h0c0070c1010n10906002061050x1090500505102
Widener University|Chester|PA|5|91|2776|633|0|0|1|020110300j0310f0a10s0b02z0f0160f10t0m0140m10r0n10h0p00j0p10o0u01e0u10z0v01e0v10z0600h061080x00g0x10i
Wilkes University|Wilkes-Barre|PA|5|78|1893|536|0|0|2|020130300h0310d0a10o0b0390c00g0c10a0e00r0e10u0f00n0f10p0m00x0m10w0n10j0p0080p1070t0070t10b06007061060x00g0x10c10011
Wilson College|Chambersburg|PA|6|149|627|235|0|0|2|0200v030090310f0a10p0c0030f10i0m00s0m10v0n10n0x0090x10b0g10c0810k
York College of Pennsylvania|York|PA|6|91|3070|653|0|0|1|020160300j0310j0a10r0c00d0c10b0f01a0f1100m0130m1120n10j0p00i0p10d0t00b0t1080u01q0u10y0v01k0v10z0600n061090x10j100141010g
Caribbean University-Bayamon|Bayamon|PR|18|-1|479|210|0|0|0|0200x0301f0310m0w00s0w10j0x10m100080g0080g1090400404106
Inter American University of Puerto Rico-San German|San German|PR|18|-1|2326|329|0|0|3|0200o0300h0310d0w01d0w1120m00l0m10q0n10e0p00c0p1060t0060t1060x00g0x10e100090g00e0g10e0s0070s1060z0090z108
Pontifical Catholic University of Puerto Rico-Ponce|Ponce|PR|18|-1|3392|268|0|0|0|0200l0300e0310f0w00k0w10h0m00j0m10g0n10e0p0020p1040t0040t1050x00e0x10f0g00a0g10b04004041040s0030s1030z0080z108
Universidad Ana G. Mendez-Cupey Campus|San Juan|PR|18|-1|3417|347|0|0|3|0200n0300f0310f0m00k0m10g0n10j0p0080p1090t0040t1050v0140v11906006061060x00f0x10f100080g00i0g10i04004041040s0050s1060z0080z108
Universidad Central de Bayamon|Bayamon|PR|18|-1|416|70|0|0|3|0300g031080p0010p1010v0040v1030x00e0x10e0400504104
Universidad Politecnica de Puerto Rico|Hato Rey|PR|18|-1|1749|71|0|0|0|0300a0v0080v1040x00c0x10e0g0050g10104004041040s0040z0030z102
Universidad del Sagrado Corazon|Santurce|PR|18|-1|3893|159|0|0|3|0300e0310a0m00m0m10h0p00c0p1080t0060t1060v0020v1090x00e0x10d0400404104
University of Puerto Rico at Cayey|Cayey|PR|18|-1|1886|137|1|0|0|0200j0300f0w0020w10f0m00j0m10g0x10e0g0040g103041040s0050s1030z0060z10c
University of Puerto Rico at Ponce|Ponce|PR|18|-1|2190|172|1|0|0|0200n0300f0310c0m00h0v00g0v10806005061050x00e0x10e0g00a0g10j04004041040z0030z103
University of Puerto Rico-Aguadilla|Aguadilla|PR|18|-1|1732|155|1|0|0|0200k0300f0w0060w10f0p0020p1010t1050x00d0x10f0g00c0g10x04002041040z0040z108
University of Puerto Rico-Arecibo|Arecibo|PR|18|-1|2525|183|1|0|0|0200n0300f0310f0m00i0m10j0v0080v10806005061050x00b0x10b100080g00404004041040s0050s1050z0080z107
University of Puerto Rico-Bayamon|Bayamon|PR|4|76|2520|194|1|0|3|0200p0300f0310f0m00k0m10m0t0080t1050v00j0v10j06009061090x00d0x10f
University of Puerto Rico-Carolina|Carolina|PR|18|-1|2019|137|1|0|3|0300f0310f0m00d0m10h0u00f0u10g0x00b0x10f04004041040z0060z106
University of Puerto Rico-Humacao|Humacao|PR|18|-1|2301|116|1|0|0|0200n0300f0310c0n10f0v0030v109061040x10c100050g0060g10504002041020z0010z102
University of Puerto Rico-Mayaguez|Mayaguez|PR|4|76|8666|265|1|0|3|0200m0300f0310d0m00m0m10m0n10c0p00c0p1070t0050t1050v00l0v10r06006061060x00f0x10f1000804004041040s0050s1030z0080z108
University of Puerto Rico-Rio Piedras|San Juan|PR|4|76|7581|304|1|0|3|0200j0300g0310g0m00j0m10l0n10b0p0090p1080t0080t1070v00t0v10v0x00f0x10g100060g00v0g10j0s0040s1050z0080z106
University of Puerto Rico-Utuado|Utuado|PR|18|-1|294|67|1|0|0|0300j0v003060020x00e0x10b04002041020s0030z0060z105
Brown University|Providence|RI|1|146|7185|1034|0|0|1|0200y0300g0310f0910f0a10q0b0340d10j0e00v0e10o0f01n0f11a0j01n0j11c0m00v0m10v0n10l0q00w0q10y0t00b0t10a0u00n0u10v0v00o0v10w0600j0610o0x10j0y00j0y10q1000o0g10z0810n0k10p
Bryant University|Smithfield|RI|1|4|3172|840|0|0|1|020140300j0310p0w03c0w13c0a10q0b03y0c00f0c1060f01j0f1170j10i0m0160m10s0n10n0q00v0q10w0t00c0t10d0x10j0510b
Community College of Rhode Island|Warwick|RI|11|-1|4478|106|1|1|0|0200o0300b0310a0m00i0m10h0n10d0x10d
Johnson & Wales University-Providence|Providence|RI|6|68|3740|482|0|0|1|0200y0300g0310f0a10m0e00s0e10q0f00t0f10g0m00s0m10x0n10o0u1120v1130610u0x10m100140810h
Providence College|Providence|RI|2|22|4162|525|0|0|1|0300g0310f0w02e0w12l0a10p0e00s0e10p0f01i0m0140m10v0n10n0p00s0p10x0t10b0x10h
Rhode Island College|Providence|RI|6|10|4338|400|1|0|3|020140300h0310e0c0080c1010d10t0f10h0m00t0m10o0n10l0p10e0t00e0t10c0u00u0u10g0v00q0v10g0600f0610a0x10h1000u
Roger Williams University|Bristol|RI|6|55|3601|562|0|0|1|020190300f0310g0a10o0c00b0f01d0f10o0m00y0m10r0n10j0p00m0p10p0t00h0t10c0v0190v10w0600k0610i0x10e100130810i
Salve Regina University|Newport|RI|5|100|2070|620|0|0|1|0201d0300e0310i0a10p0b0460e00x0e10w0f01n0f10o0m0100m10z0n10k0t00f0t10d0v10l060050610e0x10k
University of Rhode Island|Kingston|RI|1|10|12757|609|1|0|2|020100300f0310d0w02j0w13m0b02s0c0090f10w0j11d0m00r0m10s0n10n0q10v0t1090x10g
Allen University|Columbia|SC|3|138|560|319|0|0|1|0300l0310j0w00o0w10w0b03h0m10j0n10g0x10m1000p1010g
Anderson University|Anderson|SC|5|-1|3084|583|0|0|1|0201e0300g0310f0w02f0w11y0b0340c00d0c1080f01c0f10w0m0120m10s0n10i0t00g0t10e0x10i
Benedict College|Columbia|SC|3|138|1487|458|0|0|1|0200u0300g0310p0b0480n10n0t0060t1070u01a0u10s0v01a0v10s0600d0610b0x00c0x10f
Bob Jones University|Greenville|SC|16|-1|1906|192|0|0|1|0200r0300e0310e0w00x0w10s0c00e0m00o0m10o0x10e
Charleston Southern University|North Charleston|SC|1|28|2710|439|0|0|2|020140300f0310f0w0270w1240b03i0c0080c1060m10o0n10m0t1080x10k
Citadel Military College of South Carolina|Charleston|SC|1|-1|2549|466|1|0|1|020120300l0w02z0w11u0b03b0c1070h1050m10p0t00f0x10h10013
Claflin University|Orangeburg|SC|4|-1|1595|198|0|0|1|020140300g0310g0n10j0u00j0u10l0v00k0v10l06007061060x10d
Clemson University|Clemson|SC|0|11|22633|676|1|0|2|020140300h0310h0w0330w12o0b03t0c00b0c1090d10k0f10y0j11k0m00y0m10r0n10n0t00c0t10a0x10m
Clinton College|Rock Hill|SC|15|-1|123|90|0|0|1|0300v0310r0x10p
Coastal Carolina University|Conway|SC|0|143|10010|540|1|0|2|020160300g0310e0w0190w1390b03f0c0090c1080f10y0m00t0m10s0n10o0t0090t1080x10f0410j
Coker University|Hartsville|SC|4|129|809|496|0|0|1|0201j0300m0310i0a10j0c00c0c1060f0150f10k0m01q0m1100n10r0t00b0t1080u00l0u10i0v00n0v10i06008061080x10j10018
College of Charleston|Charleston|SC|2|48|10093|515|1|0|2|0201g0300g0310u0c0090c10a0m00v0m10s0n10r0t00c0t10a0u10x0v10y0600f0610d0x10j0410l0810v0k11q
Columbia College|Columbia|SC|7|-1|955|335|0|0|2|0300g0310l0c00b0c1020m0110m10t0n10p0p0040p1090t00b0t1090u00v0u10z0v00v0v10z06006061060x10h
Columbia International University|Columbia|SC|7|0|657|271|0|0|1|0201d0300h0310n0w00r0w10h0c00b0m00q0m10q0n10s0x10p
Converse University|Spartanburg|SC|4|52|1141|465|0|0|1|0300j0310i0a10s0c1080d10t0f10m0m0190m10v0n10n0p00h0p10f0t00c0t10a0u00z0u10v0v00z0v10w0600h0610a0x10h0810b
Denmark Technical College|Denmark|SC|9|-1|350|29|1|1|0|0300e0310f
Erskine College|Due West|SC|3|52|760|744|0|0|1|0203c0301p0310n0b04t0c00u0c1080m00x0m10t0n10s0t10b0u00s0u10g0v00v0v10i0600b061090x00r0x10n0g00b0g10f040090410l0i109
Florence-Darlington Technical College|Florence|SC|9|-1|1181|66|1|1|0|0201i0n10c
Francis Marion University|Florence|SC|4|52|2474|399|1|0|2|0201z0300y0310d0w01g0w10w0c0090m01e0m1110n10r0t00e0t10a0x10i0g10w
Furman University|Greenville|SC|1|137|2364|464|0|0|1|0300f0310f0w01y0w11t0b03i0c00b0c1070f10w0m00u0m10w0n10m0t00d0t1070x10j
Lander University|Greenwood|SC|4|118|3251|702|1|0|1|020260300h0310i0w02u0w12u0a10e0c00f0c10c0f01k0f10r0m01j0m10x0n10r0t00f0t10b0x10j1001b0g11i
Morris College|Sumter|SC|7|36|375|65|0|0|1|0200g0300i0310g0x10f
Newberry College|Newberry|SC|3|129|1455|945|0|0|1|0201h0300x0310o0w02g0w12b0a10s0b05p0c00c0c1090f02c0f10z0m01a0m10w0n10u0t00a0t10a0x10l100151010f0g12e
North Greenville University|Tigerville|SC|3|52|1743|602|0|0|1|020190300k0310f0b03c0c00h0c10d0f01g0f10p0m01c0m10o0n10l0t00c0t1060u00u0u10s0v00u0v10s0600e0610e0x00i0x10m
Northeastern Technical College|Cheraw|SC|10|-1|215|6|1|1|0|0c003060010g002
Presbyterian College|Clinton|SC|18|28|848|488|0|0|1|020160300e0310e0b03u0c0080c1070d10s0f10o0m0110m10r0n10k0t0070t1090600b061080x10k1000p1010t0g10k
South Carolina State University|Orangeburg|SC|1|89|2689|476|1|0|1|0300g0310f0w0410w12l0b03i0m10o0n10p0t00a0t1080x10e
Southern Wesleyan University|Central|SC|4|52|583|368|0|0|2|020200300s0310h0w0230w1170f10l0m00v0m10t0n10x0x10j
Spartanburg Methodist College|Spartanburg|SC|7|36|1094|245|0|1|0|020180300n0310f0c00e0c1040m0140m10u0n10l0600g0610c0x10q
University of South Carolina Aiken|Aiken|SC|4|118|2571|222|1|0|2|0201a0300e0310h0c00b0m0160m10w0n10k0600b0610d0x10g
University of South Carolina Beaufort|Bluffton|SC|4|118|1847|275|1|0|2|0201h0300i0310f0c00i0c10c0m10x0n10u0u00k0u10k0v00k0v10k0600806108
University of South Carolina-Columbia|Columbia|SC|0|0|29015|738|1|0|2|020170300e0310v0w0270w14g0b03b0c00b0c1080m00t0m1170n10r0q00n0q11c0t0090t1080x10k0410l08119
University of South Carolina-Lancaster|Lancaster|SC|9|-1|580|120|1|1|0|0201a0m00z0m10o0x10f
University of South Carolina-Salkehatchie|Allendale|SC|9|-1|236|115|1|1|0|020150300f031080m00r0n10c0x10c
University of South Carolina-Sumter|Sumter|SC|9|-1|565|227|1|1|0|020290c00c0c1010m0100m10i0n10q0t0080t1070v00k0v103060020x10d
University of South Carolina-Union|Union|SC|12|-1|246|117|1|1|0|0201l0c0070m00n0n10i0x10c
University of South Carolina-Upstate|Spartanburg|SC|2|28|3527|401|1|0|3|0201b0300f0310g0w0360w1290c00a0c1070m0170m10s0n10o0x10g
Voorhees University|Denmark|SC|7|73|410|219|0|0|1|020190300k0310j0w02j0w10y0n10a
Winthrop University|Rock Hill|SC|2|28|3341|430|1|0|1|0201e0300g0310h0w0340w12a0c0080c10b0f10v0m00u0m10u0n10n0x10k
Wofford College|Spartanburg|SC|1|137|1805|528|0|0|1|020180300d0310c0w0210w12a0b03a0c00b0c1080f10v0m0120m10u0n10m0t00c0t10a0x10g
Augustana University|Sioux Falls|SD|3|-1|1937|700|0|0|1|0201b0300f0310h0w0390w12w0b03g0c00a0c1080e00r0m10z0n10h0q00q0q1110t00a0t1080x10j100110g116
Black Hills State University|Spearfish|SD|3|125|1557|510|1|0|2|0300i0310e0w03e0w1330b03h0c1090m10x0n10n0x10g0g10a0i0060i10n
Dakota State University|Madison|SD|7|104|1597|585|1|0|2|0201d0300q0310n0b0360n10n0u01v0u10u0v01v0v10u0600n0610a0x10l
Dakota Wesleyan University|Mitchell|SD|7|62|644|292|0|0|1|0200l0300e0310g0w00z0w10l0b01j0c0090c1060m00u0m10r0n10l0x10g1000e10107
Mount Marty University|Yankton|SD|8|62|621|524|0|0|2|0201n0300z0310y0w00x0w10q0b0420c00d0c10a0m00u0m10j0n10r0t00m0t10c0x10w0000300109
Northern State University|Aberdeen|SD|3|110|1047|522|1|0|1|0201m0300h0310e0w0340w1290b03h0m10v0n10j0q10h0x10j1000t
Sisseton Wahpeton College|Sisseton|SD|17|-1|145|34|1|1|0|0300c0310c0x10a
South Dakota School of Mines and Technology|Rapid City|SD|3|-1|1794|439|1|0|2|0300g0310f0w04b0w11n0b03b0c00b0c10b0m00y0x10j
South Dakota State University|Brookings|SD|1|147|8125|714|1|0|2|020140300f0310f0w0450w14a0b0360c0080c1080m10s0n10w0q00u0q10x0x10f100130810y
University of Sioux Falls|Sioux Falls|SD|3|110|1121|616|0|0|1|0201b0300j0310h0w02u0w1390b03a0c00b0c10d0m10u0n10q0p10m0t10i0x10h100101010n
University of South Dakota|Vermillion|SD|1|147|4760|607|1|0|2|0300g0310f0w03f0w1460b03e0c00a0c1080m10z0n10n0q00u0q1110t1090x10i0g10b
Austin Peay State University|Clarksville|TN|1|16|5486|357|1|0|3|020130300f0310d0w11u0b0300c00a0c1070m10q0n10m0t00a0t109060080x10e0410a
Belmont University|Nashville|TN|2|94|6906|340|0|0|1|020100300g0310d0w02g0w11w0c0070c1080m00p0m10r0n10m0t0060t1060x10i
Bethel University|McKenzie|TN|7|-1|1467|477|0|0|2|0201e0300x0310g0b04p0c0090c1050m01h0m10q0n10o0t00b0t1080v00l0v1090600e061050x10o
Bryan College-Dayton|Dayton|TN|8|-1|722|333|0|0|1|02028030160310n0c00e0c1040m01m0m10v0n10u06009061090x10x
Carson-Newman University|Jefferson City|TN|3|-1|1345|567|0|0|1|0201v0300e0310d0b0560c0090c1080m00s0m10n0n10p0p00l0p10h0t00b0t10a0v0120v10x060080610b0x10p0410k
Chattanooga State Community College|Chattanooga|TN|9|-1|3011|101|1|1|0|0200y0300f0310b0n10o0x10h
Christian Brothers University|Memphis|TN|4|-1|835|363|0|0|2|020160300k0310k0w01x0w1120c00b0c1090m01a0m1130n10p0t00j0t1070x10i
Cleveland State Community College|Cleveland|TN|9|-1|1371|113|1|1|0|020130300f0310a0c0080n10u0x10b
Columbia State Community College|Columbia|TN|9|-1|2635|95|1|1|0|020120300g031080m10l0n10c
Cumberland University|Lebanon|TN|7|90|1959|390|0|0|2|020100300j0310f0b0230c00c0c1080m00r0m10m0n10i0t00b0t10b0v00d0v10a0600a061090x00g0x10m1000x0500d0510a
Dyersburg State Community College|Dyersburg|TN|9|-1|1313|94|1|1|0|020110300b0310c0m10h0n10h
East Tennessee State University|Johnson City|TN|1|137|8863|476|1|0|2|0200z0300f0310d0b02z0c0070c1060m00s0m10r0n10v0t0070t1070u11d0v00s0v11d0600h0610p0x10f0g10a
Fisk University|Nashville|TN|7|73|1010|85|0|0|1|0300h0310e0c0050c1050d10f0v0010v10306005061050x10f
Freed-Hardeman University|Henderson|TN|7|90|1186|358|0|0|1|0201t0300m0310s0w01g0w10o0c00c0c10a0m0170m10s0n10r0t00c0t1080x10r
Jackson State Community College|Jackson|TN|9|-1|1544|69|1|1|0|0200y0300a0310c0n10d
Johnson University|Knoxville|TN|8|0|677|242|0|0|1|020160300t0310t0c0070m0100m10o0n10q0t00b0t10b0x10r
King University|Bristol|TN|4|-1|817|504|0|0|2|0201c0300p0310f0w01m0w10v0c00c0c1060m0130m10p0n10o0p00b0p10d0t0030t1050x00e0x10j100101010n0g0100g11n
Lane College|Jackson|TN|3|138|719|283|0|0|1|0200q0300k0310k0b0310n10g0v00s0v10l0600d0610a0x10k
Le Moyne-Owen College|Memphis|TN|4|138|530|166|0|0|2|0200s0300g0310e0c0050n10i0t0080t1010u00a0u10a0v00a0v10a06007061060x0090x10e
Lee University|Cleveland|TN|4|70|2407|459|0|0|1|020160300h0310h0w03f0w12c0c00c0c10a0f10t0m00y0m10u0n10o0t00a0t1090x10i
Lincoln Memorial University|Harrogate|TN|4|129|1334|531|0|0|2|020120300e0310i0w01w0w1240a10i0c00i0c10b0f0160f10z0m0150m10x0n10m0t00h0t10j0x00j0x10k1000f10107
Lipscomb University|Nashville|TN|2|16|2867|380|0|0|1|020130300f0310b0w02t0w12f0c00b0c1080m00u0m10q0n10k0t0090t1080x10f
Maryville College|Maryville|TN|5|51|998|394|0|0|1|020150300i0310d0b03s0c0060c1090m00u0m10r0n10l0t00a0t1080v00m0v10j0600a061080x10g
Middle Tennessee State University|Murfreesboro|TN|0|53|14118|491|1|0|3|020170300f0310f0w0280w11z0b0450c00b0c1090m10w0n10p0t0090t10e0x10i
Milligan University|Milligan|TN|8|0|812|622|0|0|1|020250300u0310o0w0280w11o0c0090c1090m01h0m11d0n10m0p00y0p10n0t00c0t10a0x10f0g00x0g11b0500k0510f
Motlow State Community College|Tullahoma|TN|9|-1|2841|86|1|1|0|0200w0300d031080m10k0n10d
Pellissippi State Community College|Knoxville|TN|9|-1|4398|177|1|1|0|020130300l031090c0070m00z0m10p0n10g06008061060x10b
Rhodes College|Memphis|TN|5|134|1747|584|0|0|1|020190300i0310c0w01w0w1220a10p0b02c0c00b0c1090f0160f10q0m00u0m10z0n10m0q00m0q10n0t00d0t1090x10g
Roane State Community College|Harriman|TN|9|-1|2059|144|1|1|0|0200z0300f0310f0c0080c1050m10l0n10l06004061030x10h
Southwest Tennessee Community College|Memphis|TN|9|-1|2761|87|1|1|0|0200y0300c0310b0m10h0n10d
Tennessee State University|Nashville|TN|1|114|4472|322|1|0|1|0300d0310b0w01y0w11e0b0310c00a0c1050n10j0t0080t10a0x10h
Tennessee Technological University|Cookeville|TN|1|113|8103|370|1|0|3|020130300i0310d0w11w0b0330c0090c1080m10p0n10r0t00d060080x10g0410f
Tennessee Wesleyan University|Athens|TN|7|0|784|431|0|0|2|0201e0300u0310f0w01f0w10t0c00a0c10a0f00j0f10l0m01i0m1150n10q0t00i0t10e0x10i0500g05109
The University of Tennessee Southern|Pulaski|TN|7|126|805|333|0|0|2|020160300f0310d0c00e0c1080m01b0m1160n10r0p00b0p1090t00c0t1090v00h0v10a0600d0610b0x10g
The University of Tennessee-Chattanooga|Chattanooga|TN|1|137|9212|434|1|0|2|0300h0310e0w1240b0390c00c0c1080m10r0n10r0t00c0t1080600d0x11j1000v0410h
The University of Tennessee-Knoxville|Knoxville|TN|0|-1|29542|816|1|0|2|0201j0300f0310u0w03w0w14i0b03f0c00a0c1080j12r0m1140n10t0q00v0q10w0t00a0t10b0x10l
The University of Tennessee-Martin|Martin|TN|1|113|4535|509|1|0|2|0200y0300f0310j0w01t0w11i0b0380c00c0m10o0n10l0x10i0g10r0410j081150i00e0i10m
The University of the South|Sewanee|TN|5|-1|1593|594|0|0|1|0201c0300h0310e0a10h0b02i0c00g0c1090f01d0f10v0m0110m10r0n10h0q00g0q10k0t00e0t10c0u00l0u10m0v00m0v10o0600b0610k0x10f
Trevecca Nazarene University|Nashville|TN|4|70|1403|447|0|0|2|020160300w0310n0c00d0c1090m01b0m11c0n10m0u00z0u10j0v00z0v10j0600h0610b0x10x0g116
Tusculum University|Greeneville|TN|3|129|736|661|0|0|1|0201l0300q0310k0b0450c00f0c1070f0100f10p0m0140m1110n10n0t00d0t1080u0150u10o0v0150v10p06007061070x00g0x10q0410i
Union University|Jackson|TN|4|70|1406|207|0|0|2|020130300e0310h0c00a0c10b0m00q0m10w0n10j0600g061090x10e
University of Memphis|Memphis|TN|0|6|10443|573|1|0|3|020110300g0310f0w02q0w1220b04l0c00a0c1060m0120m10x0n10x0t00a0t1080x10l
Vanderbilt University|Nashville|TN|0|130|7166|509|0|0|1|0201a0300i0310s0w1350b0380c0090c10a0f1150m1180p1100t00g0t1090600c0510b
Volunteer State Community College|Gallatin|TN|9|-1|3549|90|1|1|0|020140300f0310f0n10k
Walters State Community College|Morristown|TN|9|-1|2526|114|1|1|0|0200v0300d0310a0c00a0n10l06009061060x10e
Welch College|Gallatin|TN|16|-1|169|56|0|0|1|0300q0310b06004061040x10b
Abilene Christian University|Abilene|TX|1|154|3101|419|0|0|1|020150300e0310c0w0240w12c0b02l0c00a0c1080m10q0n10l0t00a0t1080x10g
Alvin Community College|Alvin|TX|9|-1|1323|55|1|1|0|0200z0n10k
Amarillo College|Amarillo|TX|9|-1|3425|79|1|1|0|0201b06007061090x10g
Angelina College|Lufkin|TX|9|-1|1257|155|1|1|0|0201e0300f0310e0m00t0m10q0n10l
Angelo State University|San Angelo|TX|3|82|5090|449|1|0|2|0201b0300e0310i0w0250w11z0b03l0c10c0m10w0n10j0t1090x10l
Arlington Baptist University|Arlington|TX|16|-1|278|205|0|0|1|0201u0300z0310j0m00o0m10e0n10t0x10i
Austin College|Sherman|TX|5|136|1162|426|0|0|1|0201p0300h0310i0b02s0m0160m1140n10m0p00f0p10c0t0060t1070x10i0y00l0y10o
Baylor University|Waco|TX|0|17|14554|662|0|0|2|020170300e0310y0w0250w13n0b03a0c00b0c1080d11k0m10x0n10r0t00e0t10d0x10m0811p
Blinn College District|Brenham|TX|9|-1|8111|469|1|1|0|0201x0300h0310i0b03v0c00k0c1060m00y0m10t0n10h0x10i
Cisco College|Cisco|TX|9|-1|829|300|1|1|0|0201s0310e0b02r0m10f0n10n061070x10g
Clarendon College|Clarendon|TX|9|-1|618|170|1|1|0|020190300m0310m0n10i0x10k0i00r0i10g
Coastal Bend College|Beeville|TX|9|-1|904|158|1|1|0|020100300d0310f0m00z0n10n0x10f
College of Biblical Studies-Houston|Houston|TX|4|-1|60|26|0|0|0|0300d0310d
Collin County Community College District|McKinney|TX|9|-1|11845|71|1|1|0|0300d0310d0c0070c1050t0090t1090x10f
Concordia University Texas|Austin|TX|6|136|1020|314|0|0|3|0201l030170310i0w00w0w10m0c0070c1010m00z0m10s0n10z0t00c0t10a0x10e
Dallas Baptist University|Dallas|TX|4|82|2066|432|0|0|2|020150300h0w0350w12z0c0090c1080m0110m10v0t00d0t1080x10f0g10x
Dallas Christian College|Dallas|TX|18|-1|207|163|0|0|2|0201g0300s0310f0c0020m00o0n10s06002061020x10a
Dallas College|Dallas|TX|11|136|14167|777|1|1|0|020650302x0310z0m02v0m13z0x12j
East Texas A&M University|Commerce|TX|1|-1|6262|457|1|0|2|0300g0310e0w03x0w1250b03h0c0090c1070m10r0n10n0x10i
East Texas Baptist University|Marshall|TX|5|8|1219|569|0|0|1|020140300y0310s0w01q0w1190b04n0c00a0c10a0d10k0m00z0m10u0n10o0t00f0t1080x10n0410i
El Paso Community College|El Paso|TX|9|-1|7615|67|1|1|0|0200y0n10d0600b06109
Frank Phillips College|Borger|TX|9|-1|451|115|1|1|0|020150300g0310c0n10g0x10e0i0070i109
Galveston College|Galveston|TX|9|-1|589|55|1|1|0|0200v0n10o
Grayson College|Denison|TX|9|-1|1516|87|1|1|0|0200z0300f0310f0n10m
Hardin-Simmons University|Abilene|TX|5|8|1218|567|0|0|1|0201e0300l0310n0b05w0c00d0c1090m0170m10t0n10p0t00e0t10g0u0090u1060v00v0v10s0600b061070x10k
Hill College|Hillsboro|TX|9|-1|845|202|1|1|0|020140300g0310c0m00n0m10m0n10l0600d061080x10c0i00k0i10f
Houston Christian University|Houston|TX|1|139|2214|460|0|0|2|020150300f0310e0w01t0w1230b03b0c0090c1080m00v0m10p0n10l0x10i0410j
Howard College|Big Spring|TX|9|-1|872|101|1|1|0|0200w0300f0310d0n10i0i00b0i10c
Howard Payne University|Brownwood|TX|5|8|661|349|0|0|1|020160300o0310j0b03r0c00d0c1040m00o0m10v0n10m0t0090t1060x10k
Huston-Tillotson University|Austin|TX|7|123|802|190|0|0|2|020120300i0310c0m00w0m10k0n10d0v00k0v10f0x10m
Jacksonville College-Main Campus|Jacksonville|TX|9|-1|141|156|0|1|0|0w01h0w10w0c00a0c1050m0100m10f0t0040t101
Jarvis Christian University|Hawkins|TX|7|123|508|253|0|0|1|02014030100310d0w00l0w10f0c0050m00s0m10n0n10l0x10o1000g1010b
Kilgore College|Kilgore|TX|9|-1|1909|125|1|1|0|0300d0310f0b0230n10m
Lamar State College-Port Arthur|Port Arthur|TX|9|-1|684|27|1|1|0|0300c0n10f
Lamar University|Beaumont|TX|1|139|6348|496|1|0|2|020140300e0310c0w02v0w12u0b03b0c0080c1070m10x0n10p0t0090t1080x10g
LeTourneau University|Longview|TX|6|8|1256|335|0|0|2|020140300j0310i0c00i0c10b0m0110m10s0n10j0t00d0t1080u00r0u10c0v00r0v10c0600g061080x10m
Lee College|Baytown|TX|9|-1|1081|28|1|1|0|0300e0x10e
Lubbock Christian University|Lubbock|TX|4|82|1145|467|0|0|2|020160300f0310e0w02x0w12n0c00b0c10a0m0120m10v0n10m0t00g0t10e0x10g0g112
McLennan Community College|Waco|TX|9|-1|2545|107|1|1|0|020150300e0310d0c00b0c1080n10k
McMurry University|Abilene|TX|5|136|1082|598|0|0|1|0201b0300i0310j0w02y0w1290b03w0c00d0c1080m00y0m10y0n10v0p00f0p10c0t0090t1080x10n
Midland College|Midland|TX|9|-1|1656|103|1|0|3|0200w0300b0310c0c00b0n10p0x10c
Midwestern State University|Wichita Falls|TX|3|82|3362|401|1|0|2|0300e0310h0w1270b03w0c0090c1060m00z0m10v0n10u0t00a0t10a0x10k
Navarro College|Corsicana|TX|9|-1|2060|277|1|1|0|020140300f0b02j0m10q0n10n0x10g
Nelson University|Waxahachie|TX|7|128|1282|476|0|0|1|0202j0301d0310t0w00h0w10n0b0360m01q0m10z0n10v0x10p
North American University|Stafford|TX|8|123|571|321|0|0|0|0301d0310w0b03r0m01h0m10o0v0080v10d06107
North Central Texas College|Gainesville|TX|9|-1|2117|131|1|1|0|0201b0w00g0w10g0c0070c1080n10n0x10e
Northeast Texas Community College|Mount Pleasant|TX|9|-1|1107|136|1|1|0|020140m00q0m10d0n10n0i00d0i10l
Odessa College|Odessa|TX|9|-1|2549|240|1|1|0|0201i0300h0310e0c00a0c1080n10l0u00c0u10a0v00c0v10a0600a061090x10i0i00o0i10b
Our Lady of the Lake University|San Antonio|TX|7|123|948|531|0|0|2|0201x030150310d0c00d0c10a0m0110m1100n10r0t00f0t10a0u01f0u10z0v01g0v10z0600h0610e0x10p0g10f
Panola College|Carthage|TX|9|-1|865|108|1|1|0|020110300c0310c0x10f0i00i0i10e
Paris Junior College|Paris|TX|9|-1|1251|135|1|1|0|0200x0300f0310f0m00u0m10l0n10l
Paul Quinn College|Dallas|TX|7|123|377|92|0|0|1|0300k0310g0m00l0m10c0v0070x10g
Prairie View A & M University|Prairie View|TX|1|140|8161|480|1|0|1|020170300i0310e0b02t0c00b0c1090m10t0n10x0t00c0t1090u0190u10x0v0190v10x0600a0610c0x10f05108
Ranger College|Ranger|TX|9|-1|747|333|1|1|0|0201y030110310m0c00b0c1020m0100m10q0n10m0v00e0v108060090610a0x10h0i00w0i10h
Rice University|Houston|TX|0|6|4672|485|0|0|1|020160300g0310f0w02c0w12t0b03f0c00a0m10v0q10r0t00b0t1090x10g
Saint Edward's University|Austin|TX|4|82|2378|285|0|0|2|0201q0300f0310e0w00v0w10w0m0120m1110n10m0x10g0g10i
Sam Houston State University|Huntsville|TX|0|53|14825|515|1|0|3|020100300f0310d0w02x0w12n0b03j0c0090c1060m10r0n10n0t1070x10l0410l0510a
San Jacinto Community College|Pasadena|TX|9|-1|9337|68|1|1|0|020160n10q
Schreiner University|Kerrville|TX|6|136|1027|421|0|0|1|0201s0300s0310j0w00z0w10r0c00d0c10a0h1070m01g0m10s0n1150t00g0t10a0x10j1000p1010r
South Plains College|Levelland|TX|9|-1|3574|151|1|1|0|0300e0310d0w01m0w10y0i00i0i10e
Southern Methodist University|Dallas|TX|0|11|7145|463|0|0|1|0300g0310d0w11n0b03e0c00a0c1060j1190m00x0m10v0q00z0q10j0t00f0t1080x10e08111
Southwest Texas College|Uvalde|TX|18|-1|1547|38|1|1|0|0i00t0i109
Southwestern Adventist University|Keene|TX|16|-1|530|90|0|0|1|0300f0310d0m00p0m10l0x10g
Southwestern Christian College|Terrell|TX|9|-1|100|85|0|0|1|0300p0310p0v00a0v1080x10h
Southwestern University|Georgetown|TX|5|136|1423|507|0|0|1|0201a0300k0310h0b02n0c0090c1080f01b0f10i0m00r0m10z0n10p0p00h0p10f0t00f0t1090v00y0v10s0600e0610a0x10i
St. Mary's University|San Antonio|TX|4|-1|1900|237|0|0|1|020140300g0310f0c0090c1080m00v0m10q0n10m0t00d0t1090x10i0g10u
Stephen F Austin State University|Nacogdoches|TX|1|139|7870|694|1|0|2|0201n0300f0310e0w03o0w1320b03w0c00c0c1080m10v0n10q0t1080x10j0410n0510b
Sul Ross State University|Alpine|TX|3|82|841|315|1|0|2|020170300f0310d0b03i0m00v0m10o0n10m0t0060t10a06001061010x10n
Tarleton State University|Stephenville|TX|1|154|11078|526|1|0|2|020150300i0310f0w02y0w1300b03k0c0090c1060m10r0n10u0t1080x10j0410b
Temple College|Temple|TX|9|-1|1238|108|1|1|0|020140300h0310e0n10l0x10g
Texas A & M International University|Laredo|TX|4|82|5481|200|1|0|3|020140300g0310e0c0080c1060m00v0m10o0n10u06007061070x10h
Texas A & M University-Corpus Christi|Corpus Christi|TX|2|139|6547|331|1|0|2|020180300h0310n0w0230w11l0c1050m10t0n10r0t00a0t1090x10l0410e
Texas A&M University-College Station|College Station|TX|0|-1|53411|778|1|0|0|0201c0300g0310b0w03k0w1470b0420c00c0c1080m10y0n10v0q0160q11h0t00h0t10b0x10g0811i
Texas A&M University-Kingsville|Kingsville|TX|3|82|4157|545|1|0|2|020130300h0310c0w03g0w1240b04e0c1070n10x0t10a0x10i0g10y0410h
Texas A&M University-San Antonio|San Antonio|TX|7|123|4407|130|1|0|3|0300g0310p0c0090m00s0m10q0n10q
Texas A&M University-Texarkana|Texarkana|TX|7|123|1521|331|1|0|3|0201t0300j0310g0m01i0m10w0n10r0t00a0t1080600c0610c0x10g0g10c0410e
Texas Christian University|Fort Worth|TX|0|17|10846|676|0|0|0|020150300h0310e0w0310w1340b03m0c00b0c1080h10b0m1120q00r0q10y0t00b0t1080x10k0g10f0410q08118
Texas College|Tyler|TX|7|124|553|216|0|0|1|0200w0300e0310f0b0250m00s0m10e0n10d0v0060v1020x10f
Texas Lutheran University|Seguin|TX|5|136|1259|551|0|0|1|0201f0300k0310l0b04p0c00e0c1060m01i0m10s0n10v0t00a0t1070v0160v10y0600a061090x10l0g10o
Texas Southern University|Houston|TX|1|140|5956|436|1|0|3|020140300g0310e0w0240w1240b03c0c0060c1070m10w0n10p0x10h05107
Texas Southmost College|Brownsville|TX|9|-1|1583|75|1|1|0|0m00v0m10s0600706109
Texas State University|San Marcos|TX|0|124|31038|496|1|0|3|020140300f0310d0w02o0w12z0b03c0c00a0c1090m10w0n10q0t10a0x10i
Texas Tech University|Lubbock|TX|0|17|29505|569|1|0|2|020140300f0310f0w0380w1450b03f0c00a0c10a0m10t0n10n0t0090t1090x10l
Texas Wesleyan University|Fort Worth|TX|7|128|1646|569|0|0|2|020180300g0310d0w02q0w11l0b0370c00i0c1090m0160m10t0n10k0t00b0t1080x10i1000s1010u0410d
Texas Woman's University|Denton|TX|4|82|6877|183|1|0|3|0310e0d10k0m10w0n10k0r10h0x10p1010v0g10o
The University of Texas Permian Basin|Odessa|TX|3|82|2922|372|1|0|2|020180300f0310j0b04c0c0070c1050m10n0n10k0q00n0q10d0t00a0t10a061070x10k
The University of Texas Rio Grande Valley|Edinburg|TX|2|139|21426|367|1|0|3|020140300h0310g0w01v0w12m0c00b0c10a0m00s0m10t0q10i0t00c0t1090x10g
The University of Texas at Arlington|Arlington|TX|2|154|22250|283|1|0|2|020130300i0310d0w0220w11t0c0090c1060n10p0t0080t1080x10i
The University of Texas at Austin|Austin|TX|0|130|40554|716|1|0|3|020150300g0310w0w0350w12y0b03a0c0090c1090j1240m1130n10k0q0150q1100t0080t10c0x10o0410g
The University of Texas at Dallas|Richardson|TX|4|82|18688|307|1|0|2|0200z0300g0310e0c00c0c1060m00s0m10p0n10o0t0080t1060u00f0u10e0v00u0v10q0600k0610b0x10h
The University of Texas at El Paso|El Paso|TX|0|53|15285|413|1|0|3|0300g0310e0w01z0w1210b0360c00a0c1080h1080m10u0n10n0t1080x10j0410j
The University of Texas at San Antonio|San Antonio|TX|0|6|23047|466|1|0|3|020120300g0310t0w01w0w12f0b03a0c0080c10a0m10y0n10n0t00a0t1090x10g
The University of Texas at Tyler|Tyler|TX|4|82|5552|415|1|0|3|0201d0300m0310i0c0090c1080m0130m1100n10t0t00b0t1090u00x0u10y0v00x0v10y0600b0610f0x10p
Trinity University|San Antonio|TX|5|-1|2479|696|0|0|1|0201q0300m0310p0b03g0c00c0c10a0m01b0m10w0n10p0q00l0q10n0t00d0t10d0u01e0u11d0v01e0v11d0600s0610n0x10i
Trinity Valley Community College|Athens|TX|9|-1|1705|405|1|1|0|0300i0310c0b02j0m10s0n10o0x10j0g110
Tyler Junior College|Tyler|TX|9|-1|4859|293|1|1|3|0201c0300e0310e0b02m0c0080c1070m00t0m10o0n10l0t00a0t1080x10g
University of Dallas|Irving|TX|6|136|1385|228|0|0|1|020100300i0310b0c00d0c1070m00x0m10m0n10p0t00c0t10a0v0040v104060060610a0x10h
University of Houston|Houston|TX|0|17|29442|588|1|0|3|0201b0300e0310e0w03r0w13g0b03b0c00c0c10a0m10w0n10m0q10x0t1070x10j
University of Houston-Victoria|Victoria|TX|7|123|1313|158|1|0|3|0201f0c0090c1070m00w0m10z0n10o
University of Mary Hardin-Baylor|Belton|TX|5|8|2620|505|0|0|1|0201i0300i0310i0b04n0c00b0c10b0m01b0m10w0n10q0t00f0t10a060080610e0x10l0g10y0410j
University of North Texas|Denton|TX|0|6|28867|566|1|0|3|0300h0310f0w0390w1390b04l0c00b0c1090m10x0n10m0q10t0t1080x10n
University of North Texas at Dallas|Dallas|TX|7|128|1939|98|1|0|3|0300i0310h0w00y0w10t
University of St Thomas|Houston|TX|6|-1|2773|379|0|0|3|0201k0300o0310j0c00b0c1070m0110m10u0n10p0p0090p1050t00d0t1090u00p0u10n0v00p0v10n0600b061060x10l
University of the Incarnate Word|San Antonio|TX|1|139|3995|687|0|0|3|020190300p0310n0w0360w12j0900f091090b0470c0080c1060m0110m10u0n10m0q00o0q10o0r10l0t00c0t10a0x10k
Vernon College|Vernon|TX|9|-1|679|104|1|1|0|0200x0n10k0x10f
Victoria College|Victoria|TX|9|-1|808|13|1|1|0|0w0090w104
Wayland Baptist University|Plainview|TX|7|128|1425|706|0|0|3|020300301r0310v0w02a0w10p0b03y0c0060c1030m01c0m10w0n1110x10m1000x1010y0410d
Weatherford College|Weatherford|TX|9|-1|1502|226|1|1|0|020130300j0310f0c00b0c1090n10u0t0090t1070x10h
West Texas A & M University|Canyon|TX|3|82|5375|536|1|0|2|020180300f0310g0w02m0w12o0b03u0c00a0c1070m01d0m10v0n10j0x10h
Western Texas College|Snyder|TX|9|-1|378|301|1|1|0|0201c0300d0310e0w01g0w1150c0090c1040m00r0m10p0n10j0x10f0i00s0i106
Wharton County Junior College|Wharton|TX|9|-1|2078|81|1|1|0|0200v0x10e0i00i0i10i
Wiley University|Marshall|TX|7|73|692|277|0|0|1|020230300j0310g0w0190w1100m01b0m10l0x10i
Brigham Young University|Provo|UT|0|17|30147|712|0|0|3|020150300h0310g0w03k0w14b0b03r0c0080c10a0d10p0m10v0n10p0q00u0q10z0t00a0t1090x00i0x10j
Salt Lake Community College|Taylorsville|UT|9|-1|6041|328|1|1|0|020100300g0310f0w0220w11p0m00w0m10r0n10p0x10f
Snow College|Ephraim|UT|9|-1|2811|393|1|0|3|0300e0310f0w00z0w10f0b02a0m00s0m10q0n10f0x10i1000q1010y0i00h0i10j
Southern Utah University|Cedar City|UT|1|154|7884|518|1|0|3|0300l0310i0w03r0w13d0b0320c00d0c10a0d10q0m10s0n10k0x10g
University of Utah|Salt Lake City|UT|0|20|23669|573|1|0|3|020130300i0310e0w12l0b03i0c0090d10g0f01f0l00f0l10e0m10q0n10l0q0170q1100t00a0t1070x10h0410i
Utah State University|Logan|UT|0|20|16510|515|1|0|3|0300f0310v0w0320w13n0b0320c0090d10i0m10x0n10p0t0070t1080x10i
Utah Tech University|Saint George|UT|1|154|6941|394|1|0|3|0200x0300e0310e0w11y0b0310c0080c1090m00s0m10r0n10n0p10n0t1080600c0x10g
Utah Valley University|Orem|UT|2|154|18483|552|1|0|3|020180300h0310e0w04b0w14g0c00a0c10b0m00v0m10y0n10l0x10i10011
Weber State University|Ogden|UT|1|25|10981|539|1|0|3|0300g0310j0w0310w12q0b0310c0090c1080m10t0n10p0t0090t1070x10g
Westminster University|Salt Lake City|UT|4|-1|790|313|0|0|2|0300i0310f0w01c0w1120c0080c1070f01i0f10u0l0050l1040m00z0m10z0x10g
Averett University|Danville|VA|5|115|1141|540|0|0|1|020170300h0310k0w0180w10n0b03z0c00a0c1080f00p0f10h0m00v0m10n0n10g0t00c0t10f0x00g0x10l1001k
Bluefield University|Bluefield|VA|7|0|551|396|0|0|2|0201o0300s0310b0b0390c00b0c1060m00z0m10p0n10j0u00d0u1040v00d0v1040x00i0x10i0g10e
Bridgewater College|Bridgewater|VA|5|115|1396|619|0|0|1|0201d0300h0310i0w0220w11c0a10n0b03q0c00p0c1060f01a0f10n0m00u0m10s0n10q0p00j0p10i0t00a0t1070x10i
Bryant & Stratton College-Virginia Beach|Virginia Beach|VA|10|-1|881|150|0|0|3|020190300g0310d0n10o0u00f0u1030v00f0v1030x10g
Christopher Newport University|Newport News|VA|5|47|4289|668|1|0|1|0201e0300l0310i0a10m0b03o0c00a0c1070f01l0f10t0m00w0m10w0n10u0t00a0t1080u01b0u10s0v01b0v10s0600h0610a0x10j
Eastern Mennonite University|Harrisonburg|VA|6|115|735|356|0|0|1|0201d0300n0310g0a10k0f10k0m00p0m10m0n10j0u00v0u10i0v00v0v10i0600d0610a0x00h0x10i0g106
Emory & Henry University|Emory|VA|3|129|1043|684|0|0|1|0201g0300r0310f0b03j0c00d0c1070f00m0f10s0m00w0m10w0n10p0p00c0p10f0t0070t10a0v0180v10s0x10m1000f1010f0g10n
Ferrum College|Ferrum|VA|5|115|692|441|0|0|1|0201o0300i0310i0w01g0w10h0b0370c0090f10e0m00z0m10q0n10k0t0050t1030x10k1000o08105
George Mason University|Fairfax|VA|2|9|22467|646|1|0|2|020140300g0310e0w0410w13b0c0090f10p0j11a0m00v0m10x0n10n0q00p0q10v0t0090t10c0x00n0x10j1000q
Hampton University|Hampton|VA|1|48|3630|399|0|0|1|0300g0310f0b02k0f01c0m10z0n10j0t0070t1080u00q0u1130v00r0v10t06005061070x10e0g105
James Madison University|Harrisonburg|VA|1|143|19776|549|1|0|2|020150300h0310s0w1330a10o0b03d0c00a0c1080f10z0m00u0m1100n10p0q10s0t0080t10b0x10g
Liberty University|Lynchburg|VA|0|53|32310|670|0|0|3|020130300f0310e0w02m0w14i0a10r0b0390c00b0f10y0m00q0m10v0n10r0q1110t0090t10a0x10h
Longwood University|Farmville|VA|2|28|2915|317|1|0|1|020180300g0310d0w01b0w10u0a10m0c00a0c1060f10w0m00t0m10t0n10k0t0090t10a
Mary Baldwin University|Staunton|VA|6|148|906|242|0|0|2|020140300i031050m00r0m10s0n10q0t0070t1070u00e0u10c0v00g0v10e06005061050x10i
Marymount University|Arlington|VA|6|-1|1722|462|0|0|2|0201d0300h0310f0c0080c1070f0150f10p0m00y0m1120n10j0p00g0p1090t00a0t1070v00n0v10f06006061070x00m0x10i100101010c0g10s
Norfolk State University|Norfolk|VA|1|88|4970|438|1|0|1|0200z0300e0310c0w02d0w1270b03z0n10p0t0080t1090x10m05106
Old Dominion University|Norfolk|VA|0|143|13574|480|1|0|3|020140300j0310e0a10q0b0380c0080c1080f1120j1170m00w0m10p0p00p0p10q0t0090t1080x10k0k0080k10f
Patrick & Henry Community College|Martinsville|VA|11|-1|731|136|1|1|0|0200x0300e0c0040m00y0n10k06006061030x10a1000c
Paul D Camp Community College|Franklin|VA|11|-1|256|66|1|1|0|0201g0300e
Radford University|Radford|VA|2|28|5504|331|1|0|2|020140300f0310f0w1250c00a0c1080f10t0m0110m10w0n10l0t0060t1060600c0x10n
Randolph College|Lynchburg|VA|6|115|657|403|0|0|1|0300m0310m0w01m0w1160f00s0f10h0m00v0m10p0n10q0p00d0p10b0t00d0t1080x00g0x10j1000n101080g10l
Randolph-Macon College|Ashland|VA|5|115|1613|557|0|0|1|0201g0300f0310h0a10r0b03y0c00b0c1080f01f0f10u0m0100m10v0n10o0p00u0p10l0t00d0t1090x00l0x10j
Regent University|Virginia Beach|VA|15|-1|2690|130|0|0|3|0300g0310a0m00q0m10g0u00b0u1030v00c0v106060070x00a0x10d
Richard Bland College|South Prince George|VA|10|-1|878|214|1|1|0|020170300e0310c0w0120w10p0m00r0m10e0n10g0x10f0410a
Roanoke College|Salem|VA|6|115|1731|646|0|0|1|020130300k0310g0a10q0c00i0f01j0f10x0m00w0m10r0n10s0p00o0p10j0t00d0t10c0u0160u10z0v0160v10z0600i0610f0x00j0x10n1001j
Shenandoah University|Winchester|VA|5|115|2057|690|0|0|1|0201q0300g0310j0w02m0w11x0a10q0b03x0c00i0c1080f0180f10x0m00u0m1100n10o0t0080t1060x10l1000z
Southern Virginia University|Buena Vista|VA|5|148|913|775|0|0|1|0200z0300m0310g0w02r0w11p0a10b0b0370c00l0c10c0f00z0f10m0m00v0m10t0n10n0p00b0p10g0t0090t10b0x00l0x10i1000p1010f0g0160g10c0410f
Southwest Virginia Community College|Cedar Bluff|VA|18|-1|972|168|1|1|0|0201a0300e0310b0c0080m00o0m10e0n10g0t0090t105061030x10i
University of Lynchburg|Lynchburg|VA|6|115|1531|737|0|0|1|0201c0300i0310f0w04s0w12y0a10p0c00b0c1060f01o0f10p0m00y0m10m0n10p0p00y0p10m0t0050t1080x00d0x10l0410j0811c
University of Mary Washington|Fredericksburg|VA|6|47|3098|525|1|0|1|020180300f0310f0w01r0w1190a10s0f01c0f10s0m0150m10v0n10p0q00t0q11g0t00d0t1090x10k0810j
University of Richmond|University of Richmond|VA|1|9|2887|505|0|0|1|020150300h0310f0w1370a10o0b02h0c00a0c1080f01g0f10z0m1150q10n0t0090t10a0600g
University of Virginia's College at Wise|Wise|VA|3|129|1075|438|1|0|1|0201h0300j0310f0b02g0c0090c1060f10o0n10p0t00d0t10a0u00z0u10v0v00z0v10v0600f0610d0x10g
University of Virginia-Main Campus|Charlottesville|VA|0|13|17030|939|1|0|2|020150300j031120w03d0w13m0a10m0b03j0c00a0c1090f01e0f1100j11v0m0150m1100n10n0o00d0o10e0q00u0q10x0t00e0t1090x10j10011
Virginia Commonwealth University|Richmond|VA|2|9|18610|418|1|0|3|020160300d0310f0w02i0w12r0a10o0c0080f10v0m00v0m10y0t0080t1080x10f
Virginia Military Institute|Lexington|VA|1|137|1527|618|1|0|1|020110300i0w03o0w12i0b02x0f01g0h10b0m00p0m10y0q00z0q10o0y10e1000t
Virginia Peninsula Community College|Hampton|VA|11|-1|1541|80|1|1|0|020120300j0m00e0x109
Virginia Polytechnic Institute and State University|Blacksburg|VA|0|-1|30114|702|1|0|0|020190300f0310b0w03a0w12g0b03g0c0080c1060f10x0m00s0m1100n10m0q00y0q11d0t00d0t10f0x10j10012
Virginia State University|Petersburg|VA|3|13|4876|514|1|0|1|0200u0300k0310f0w02o0w11m0b03o0c0090f00y0f10m0m00q0m10k0n10g0t0050t1080x10g05107
Virginia Union University|Richmond|VA|3|46|1136|343|0|0|1|0300s0310l0b0350c0050n10j0t1090u0100u10n0v00u0v10i0600a0610b0x10e05106
Virginia University of Lynchburg|Lynchburg|VA|15|-1|108|138|0|0|2|0300e031090b0320v005
Virginia Wesleyan University|Virginia Beach|VA|6|115|1180|507|0|0|1|0201t0300l0310c0w01l0w11u0a10o0c00a0c1060f0190f10k0m0100m1130n10r0p00a0p10c0t00d0t10c0x00f0x10h
Washington and Lee University|Lexington|VA|5|115|1881|739|0|0|1|0200y0300g0310f0a10o0b02d0c00a0c1080f01e0f1100m00w0m10s0p0110p10x0t00d0t10d0u0190u11f0v0170v11e0600j0610q0x10j1000s
William & Mary|Williamsburg|VA|1|48|6971|679|1|0|1|020140300g0310e0w02p0w13l0a10o0b02x0c0090c1080d00j0d10m0f1120m00r0m10z0p00o0p10y0t0090t10a0x10j
University of the Virgin Islands|Charlotte Amalie|VI|8|-1|1069|41|1|0|3|0300d0310b0v0050v1020600606104
Middlebury College|Middlebury|VT|5|99|2728|879|0|0|0|020100300f0310f0a10r0b02r0c00e0c10a0e00r0e10t0f01e0f10z0l00f0l10c0m0110m10y0n10i0o00f0o10b0q00u0q1140t00a0t10c0u01r0u11h0v01q0v11h0600i0610n0x10g
Norwich University|Northfield|VT|5|68|2048|644|0|0|2|020130300i0310e0b02z0c00c0e00x0e10q0f0170f10s0m00o0m10s0n10d0q00t0q10o0t00a0600s061080x10e1001d0g01d0g10z
Saint Michael's College|Colchester|VT|4|108|1083|484|0|0|1|020170300g0310f0a10o0e00t0e10q0f01d0f10p0l00m0l10o0m0170m1110n10l0p00o0p10m0t00a0t10e0600b0610e0x10f
University of Vermont|Burlington|VT|2|4|11451|660|1|0|1|0300f0310m0w03l0w15l0a10q0e00u0e10q0f01b0f10x0l00e0l10f0m00t0m10u0q117
Vermont State University|Randolph|VT|18|4|2705|977|1|0|2|0202a0301w031180a10r0b02u0c00h0e00s0e10q0f00z0f10u0l00g0l1090m02c0m11z0n1150t00l0t10i0u00p0u10r0v00w0v10y0600l061070x0090x10x1001q0g108
Bellevue College|Bellevue|WA|13|-1|4084|170|1|0|3|0200y0300e0310c0c0090c1060m00p0m10p0n10f0t0080t1070x10f
Big Bend Community College|Moses Lake|WA|13|-1|922|164|1|1|0|020190300k0310c0n10f0x10i1000r1010r
Central Washington University|Ellensburg|WA|3|-1|6784|455|1|0|3|0200x0300g0310e0w0100w1290b0380m10w0n10q0x10j0g01a0g110
Centralia College|Centralia|WA|13|-1|1088|143|1|0|0|0200z0300d0310c0c1080m00l0m10m0n10f0x10h
Clark College|Vancouver|WA|13|-1|2677|243|1|0|0|0201e0300c0310e0m00u0m10l0n10h0v00w0v10s0600c0610c0x10f
Columbia Basin College|Pasco|WA|13|-1|2735|167|1|0|0|0200y0300f0310c0c0080c1060m00w0m10o0n10k0x10g
Eastern Washington University|Cheney|WA|1|25|5632|434|1|0|2|0300g0310g0w02b0w1380b03o0c1070m10w0t0070t1080x10h
Edmonds College|Lynnwood|WA|13|-1|1870|148|1|1|0|020100300h0310a0m00j0m10m0n10e06008061070x10f
Everett Community College|Everett|WA|13|-1|2505|158|1|1|0|020110300d0310a0m00p0m10j0n10d0v00d0v10606005061050x10c
Gonzaga University|Spokane|WA|2|153|5137|501|0|0|1|020140300j0310g0w02v0w12t0c0060c1080j0160j11u0m00v0m1100t0060t1090x10i
Grays Harbor College|Aberdeen|WA|13|-1|663|63|1|1|3|0200z0300d0n10f
Green River College|Auburn|WA|13|-1|2860|99|1|0|0|0300f0310c0v00r0v10c0600c061090x10c
Highline College|Des Moines|WA|13|-1|2012|122|1|0|3|0300f0310a0c0090m00u0m10k0n10f0t1090x10e
Lower Columbia College|Longview|WA|13|-1|1108|120|1|1|0|0200y0300e0310g0m10p0n10i0x10d
Northwest Indian College|Bellingham|WA|17|-1|438|44|1|0|0|0300n0310l
Northwest University|Kirkland|WA|8|43|625|181|0|0|1|0300k0310f0m0120m10q0v00j0v10a0600d061090x10i0410d
Olympic College|Bremerton|WA|13|-1|2177|133|1|0|0|0200t0300g0310f0c0080c1050n10f0v00g0v10c06005061020x10a
Pacific Lutheran University|Tacoma|WA|5|111|2353|474|0|0|1|020180300h0310g0b02v0c0080c1040f10g0j10m0m0110m1110n10u0p00h0p10f0v0140v10y0600a061080x10g
Pacific Northwest Christian College|Kennewick|WA|9|-1|115|106|0|1|0|0b0200m00i0m10g
Peninsula College|Port Angeles|WA|13|-1|695|78|1|0|0|0300b0310d0m00p0m10t
Pierce College District|Lakewood|WA|13|-1|3038|125|1|1|0|0200s0300d0310a0m00o0m10h0n10g061030x10e
Saint Martin's University|Lacey|WA|4|69|1094|284|0|0|1|020130300e0310e0w01q0w11b0c0080c1070m00u0m10q0n10l0x10g
Seattle Pacific University|Seattle|WA|4|69|1707|227|0|0|1|0300g0310d0w0100w11p0c1070j10q0m00s0m10n0x10h
Seattle University|Seattle|WA|2|154|3966|396|0|0|2|0200x0300g0310b0w01p0w11x0c0090c10b0j10w0m00u0m10w0n10j0p00k0p10l0t0090t1080x10f
Shoreline Community College|Shoreline|WA|13|-1|1540|107|1|1|0|0200x0300b031090m00u0n10c0x10c
Skagit Valley College|Mount Vernon|WA|13|-1|1687|151|1|0|0|020120300e0310e0c0080c1040m00o0m10p0n10e0x10a
South Puget Sound Community College|Olympia|WA|13|-1|1780|94|1|1|0|0300c0310e0c0090c1050m00k0m10h0x10h
Spokane Falls Community College|Spokane|WA|13|-1|2183|290|1|1|0|0201f0300f0310b0c0090c1060m00y0m10n0n10g0t0070t1060v0140v10q0600j0610a0x10h
Tacoma Community College|Tacoma|WA|13|-1|2717|110|1|1|3|0200t0300a0310a0m00q0m10p0x10a
The Evergreen State College|Olympia|WA|7|43|1972|243|1|0|2|0300p0310g0w0120w10v0m00w0m10v0x10g1000v1010n
University of Puget Sound|Tacoma|WA|5|111|1575|494|0|0|1|0201b0300h0310e0w01i0w1160b02l0c00a0c1060f10e0j0070j10k0m00y0m10q0n10i0p00m0p10k0t00d0t1090x10s
University of Washington-Seattle Campus|Seattle|WA|0|-1|30141|701|1|0|3|020170300g0310o0w0240w12d0b0360c0090c1080d10h0j01n0j1350m00w0m10y0n10k0t0080t1080x10j0410g
Walla Walla Community College|Walla Walla|WA|13|-1|1522|174|1|1|0|020160300i0310d0m00u0m10k0n10i0x10d0i00a0i10a
Walla Walla University|College Place|WA|8|43|1212|160|0|0|1|0300h0310c0c00c0c10a0m00x0m10l0600b0610b0x00g0x10h
Washington State University|Pullman|WA|0|34|18944|552|1|0|2|020100300e0310d0w02w0w1380b03g0c0080c1070j1160m10t0p10q0t1090x10o
Wenatchee Valley College|Wenatchee|WA|13|-1|1232|150|1|1|0|020100300c0310g0m00u0m10n0n10k0x10d
Western Washington University|Bellingham|WA|4|69|12343|488|1|0|2|0300h0310e0w05b0w13g0c00b0c1080j10r0m00r0m10t0n10l0x10j
Whatcom Community College|Bellingham|WA|13|-1|1308|97|1|1|0|0300k0310d0m00v0m10m0x10b
Whitman College|Walla Walla|WA|6|111|1509|299|0|0|1|0200y0300j0310c0w0110w10o0c0090c1080f10j0m00p0m10u0p00i0p10g0t00g0t10d0x10j
Whitworth University|Spokane|WA|5|111|1830|693|0|0|1|020180300h0310c0b03k0c00a0c1080f10l0m00z0m10v0n10r0p00l0p10i0t00d0t10b0u01u0u11k0v01u0v11j0600l0610f0x10i
Yakima Valley College|Yakima|WA|18|-1|1787|104|1|0|3|0200x0300a0310b0m10j0n10g0x10f
Alverno College|Milwaukee|WI|6|109|527|56|0|0|3|0310d0c1060n10d0t105061090x10a
Beloit College|Beloit|WI|5|92|924|423|0|0|1|020160300k0310g0w01v0w11p0b01z0f00k0f10g0m00s0m10k0n10j0p0070p10j0x10h
Blackhawk Technical College|Janesville|WI|10|-1|579|46|1|1|0|0300d031070c0050x10b
Bryant & Stratton College-Wauwatosa|Wauwatosa|WI|10|-1|634|235|0|0|3|0201a0300t0310b0c0050m00k0m10r0n10k0u0020u1040v0020v104061020x00d0x10c100080g10e05007
Carroll University|Waukesha|WI|5|50|2439|645|0|0|1|0201c0300k0310i0w01q0w1390b03i0c00b0c1070f00t0f10k0m0150m1120n10k0p00c0p10i0t00h0t10e0x10k05107
Carthage College|Kenosha|WI|5|50|2640|989|0|0|1|020200300t0310m0w04j0w13v0b02p0c00v0c10j0f0110f10k0m0110m10v0n10n0q00x0q10x0t00i0t10j0x00m0x10l0y10i1000p1010h05107
Concordia University-Wisconsin|Mequon|WI|5|109|1833|810|0|0|1|0201e0300s0310m0a10g0b03p0c00e0c1060e00x0e10s0f01i0f10j0m0120m10r0n10v0t00b0t10f0u0150u1190v0150v119060090610k0x00d0x10o1000l0g10q
Edgewood College|Madison|WI|6|109|1028|365|0|0|2|0200x0300k0310k0c00b0c1040f00s0f10l0m01a0m10y0n10k0t0070t1090u0060u10f0v0060v10f06004061050x00g0x10m
Lakeland University|Plymouth|WI|5|109|699|412|0|0|3|0200y0300m0310h0w00k0w1050b02k0c00b0c1020m0100m10p0n10s0t0060t1070x00i0x10p1000h1010c0500805101
Lawrence University|Appleton|WI|5|92|1378|580|0|0|1|020100300m0310i0w02a0w1230900g0910b0b01n0e00u0e10s0f00v0f10m0m00z0m10w0n10h0q00d0q10h0t00e0t10b0x10b
Madison Area Technical College|Madison|WI|10|-1|3469|177|1|0|3|0200w0300d0310d0c0060m00p0m10n0n10o0x10e
Maranatha Baptist University|Watertown|WI|6|57|428|149|0|0|1|0200j0300i0310e0m00v0m10k0n10f06006061060x00a0x10a
Marian University|Fond Du Lac|WI|6|-1|792|387|0|0|2|020170300n0310g0w0080w1080a10c0c00e0c1090e00v0e10t0f00d0f10f0m00x0m10x0n10q0t1080x00m0x10s0510g
Marquette University|Milwaukee|WI|2|22|7580|441|0|0|1|0300k0310c0w02u0w12y0c0090f01h0f1140m00x0m10w0t00a0t1080x10g
Milwaukee Area Technical College|Milwaukee|WI|10|-1|3039|147|1|1|0|020140300k0310b0m00i0m10e0n10m0t0040t1050x10d
Milwaukee School of Engineering|Milwaukee|WI|6|109|2595|636|0|0|1|0200v0300g0310h0w03m0w11o0c00c0c1080e00t0e10l0f0100f10r0j00n0j10b0m00y0m10x0n10j0q00o0q10g0t00j0t10d0x00h0x10k1000k
Northcentral Technical College|Wausau|WI|18|-1|1173|28|1|1|0|0g00k
Ripon College|Ripon|WI|5|92|680|498|0|0|1|0201a0300r0310l0b02f0m0140m10v0n10g0q10h0p0050t0080t10g0u0120u10t0v0150v10u0600d0610f0x10i
Saint Norbert College|De Pere|WI|5|109|1651|776|0|0|1|0201m0300i0310j0w0340w1490b03n0c00h0c10f0e00r0e10p0m00v0m10u0n10r0q00n0q10p0t0090t10f0x00l0x10k
Southwest Wisconsin Technical College|Fennimore|WI|11|-1|681|59|1|1|0|0c00h0h00i0h107
University of Wisconsin-Eau Claire|Eau Claire|WI|5|155|8324|919|1|0|2|0201f0300k0310i0b03g0c00e0c1070d10k0e00w0e10u0f10m0m00z0m1100n10s0q00y0q10z0t00e0t10l0u01r0u11t0v01x0v11t0600s0610p0x10m10015
University of Wisconsin-Green Bay|Green Bay|WI|2|75|5040|258|1|0|2|0300i0310e0c0090c1050l0090l1080m00v0m10u0n10q0q00t0q10z0600d0610e0x10h
University of Wisconsin-La Crosse|La Crosse|WI|5|155|8980|828|1|0|2|020110300h0310h0b0370c10f0d10p0f10m0m10t0n10k0q00r0q11a0t00c0t10g0u01n0u12p0v01p0v12p0600r0610x0x10l1000z
University of Wisconsin-Madison|Madison|WI|0|-1|35196|863|1|0|2|0300h0310s0w02j0w13g0b03e0c00a0c1090e00q0e10o0j01g0j13x0m00r0m10z0n10r0q00w0q10w0t0090t1090x10j1000t
University of Wisconsin-Milwaukee|Milwaukee|WI|2|75|14753|466|1|0|3|020140300i0310f0w03f0w1310m00w0m1130q00v0q10y0t1080x10h
University of Wisconsin-Oshkosh|Oshkosh|WI|5|155|5937|731|1|0|2|020180300n0310i0w04v0w1450b03n0c1090d10n0m10q0n10m0q00j0q10l0t10e0x10o1000i1010f
University of Wisconsin-Parkside|Kenosha|WI|4|65|2311|422|1|0|3|0201d0300h0310c0w03d0w11x0c0090c1050m00v0m10s0n10m0x10j10014
University of Wisconsin-Platteville|Platteville|WI|5|155|5363|641|1|0|2|0201a0300j0310k0w04u0w1370b0370c10b0m0130m10z0n10t0x10j1000j
University of Wisconsin-River Falls|River Falls|WI|5|155|3919|704|1|0|2|0201h0300m0310k0w03h0w12z0b03d0c1070e00u0e10p0f10r0m00u0m10v0n10i0t10f0x10h
University of Wisconsin-Stevens Point|Stevens Point|WI|5|155|6603|944|1|0|2|020180300j0310i0b03f0c00g0c10c0e00t0e10m0f10j0m0100m10p0n10j0q00p0q10x0t00n0t10b0u02b0u11u0v0290v11u0600z0610t0x00k0x10n1000t10112
University of Wisconsin-Stout|Menomonie|WI|16|155|4863|767|1|0|2|020120300j0310f0b03w0c00j0c10d0d10g0e00s0f10l0m00w0m10w0n10p0t1080u0250u11s0v0250v11t0600u0610p0x10n
University of Wisconsin-Superior|Superior|WI|6|151|1425|452|1|0|2|020130300m0310k0c00i0c10a0e00u0e10m0m0110m10v0n10n0t00c0t10e0u0110u10r0v0110v10s0600f0610b0x10j
University of Wisconsin-Whitewater|Whitewater|WI|5|155|8430|753|1|0|2|0200z0300g0310j0b0340c10d0d10s0m00s0m10r0n10p0q00l0q10u0t00d0t10e0u01n0u11s0v01m0v11r0600o0610v0x10k100110510g
Viterbo University|La Crosse|WI|8|37|1041|474|0|0|2|0201o0300j0310p0c00c0c1080m01e0m1100n10s0u00m0u1170v00p0v117060060610d0x00h0x10k0g10r0500c05108
Western Technical College|La Crosse|WI|11|-1|1377|123|1|1|0|0200n0x10a0z0060z109
Wisconsin Lutheran College|Milwaukee|WI|5|109|929|495|0|0|1|020130300o0310l0b02i0c00e0c10c0m00y0m10z0n10v0t0060t1070u00z0u10m0v00z0v10m0600j0610c0x00f0x10m
Appalachian Bible College|Mount Hope|WV|16|-1|184|48|0|0|1|0300a031090m00j0x10a
Bethany College|Bethany|WV|5|-1|613|521|0|0|1|02011030120310q0b0390c00g0c1040f00l0f10j0m00u0m10w0n10p0q1090p0030u00n0u10d0v00q0v10f06002061040x00j0x10t1010d
Bluefield State University|Bluefield|WV|3|-1|884|398|1|0|3|0200v0300k0310i0b02l0c00f0c1040m10k0n10i0t0080t1060u00k0u10d0v00o0v10h0600a061060x10e1000k1010f0g10q
Concord University|Athens|WV|3|95|1441|689|1|0|1|0201k0300u0310z0w02o0w12c0b03p0c00f0c10c0m02a0m12d0n10z0x10q
Davis & Elkins College|Elkins|WV|4|95|653|471|0|0|1|02012030110310k0w01j0w1150c00e0c1050f0110f10v0m01k0m10v0n10w0p0090p10h0t00c0t1080x10e1000e
Fairmont State University|Fairmont|WV|3|95|2286|405|1|0|2|020100300k0310e0b02s0c00e0c1090d1110m10t0n10t0p00a0p10c0t00d0t10b06008061090x10m1000w
Glenville State University|Glenville|WV|3|95|916|581|1|0|2|020150300p0310m0w02r0w1230b0320c00f0c10c0m10v0n10w0x10t100150g0090g114
Marshall University|Huntington|WV|0|143|6754|561|1|0|2|020140300g0310g0w03i0w12b0b03a0c00c0c1080m00v0m10v0n10n0q10r0t1080x10m
Potomac State College of West Virginia University|Keyser|WV|10|-1|787|159|1|0|1|0200x0300g0310b0m00l0m10e0n10d06006061090x10a
Salem University|Salem|WV|4|76|823|305|0|0|2|0201q0300k0310l0m00y0m10g0n10j0p00q0p10o0t00c0t1080x10h0y00h0y10i1000b
Shepherd University|Shepherdstown|WV|3|120|2147|363|1|0|2|0200w0300e0310f0b0350c00b0c1050f10l0m00t0m10r0n10j0t0070t10706005061050x10i0g10z
University of Charleston|Charleston|WV|3|95|1220|702|0|0|2|0201p0300k0310i0w0350w12j0b03p0c00e0c1090f1120m01k0m10z0n10t0t00e0t10f0x00l0x10z
West Liberty University|West Liberty|WV|3|95|1454|552|1|0|1|0201c0300f0310e0w02d0w11u0b02p0c0080c1040d10p0m00x0m10w0n10w0t0070t1070x10g100191010i
West Virginia State University|Institute|WV|3|19|1212|445|1|0|3|020140300h0310k0w0280w11c0b03l0c0080m10p0n10k0t0070t1060x10l0g10o
West Virginia University|Morgantown|WV|0|19|16811|566|1|0|1|020160300g0310f0w12n0b03j0c00b0d10l0j11f0m00u0m10w0q00y0q10q0t1070x10d10012
West Virginia University Institute of Technology|Beckley|WV|7|19|934|341|1|0|1|020150300h0310e0c00j0m01b0m10v0n10q0p00f0p1050u00n0u10b0v00n0v10b0600e061080x10k1000g
West Virginia Wesleyan College|Buckhannon|WV|3|95|949|648|0|0|1|0201c0300o0310p0w02i0w12d0b03j0c00a0c1070f10j0m01g0m10x0n10x0p0060p1090t00e0t10c0x10x
Wheeling University|Wheeling|WV|3|95|582|549|0|0|1|020130300l0310n0w01h0w1160b03m0c00b0c1060f00w0f10n0m0130m10y0n10n0p00h0p10e0x10n1000j
Casper College|Casper|WY|9|-1|1373|127|1|1|0|0300i0310d0m00q0m10q0x10e0i00k0i10a
Central Wyoming College|Riverton|WY|9|-1|545|138|1|1|0|0300c0310c0c0060c1040m00z0m10l06002061020x10f0g1090i00b0i109
Eastern Wyoming College|Torrington|WY|9|-1|366|105|1|1|0|0300f0310c0c00b0c1070x10i0i00l0i10e
Laramie County Community College|Cheyenne|WY|9|-1|1584|160|1|1|0|0300e0310a0m00w0m10p0x10g0i00g0i10n
Northern Wyoming Community College District|Sheridan|WY|18|-1|1025|127|1|1|0|0300e0310e0m00s0m10n0x10h0i00h0i10e
Northwest College|Powell|WY|9|-1|667|164|1|1|0|0300f0310e0m00v0m10k0x10f1000j0i00d0i104
University of Wyoming|Laramie|WY|0|96|6804|578|1|0|2|0300g0310t0w02o0w1420b0390c0080c10b0m10x0q00o0q1140t1080x10g1000y
Western Wyoming Community College|Rock Springs|WY|9|-1|760|104|1|1|0|0300f0310f0m10q0x10f1000x
Simon Fraser University|Burnaby|BC|4|-1|13096|384|0|0|0|0300h0310e0c0080c1090m00s0m10t0n10m0p00h0p10k0u00v0u10r0v00w0v10r0600g0610d0x10i1000u1010q`;

/* division groups for filtering */
const DIV_GROUPS = [
  { key: "d1", label: "NCAA D1", idx: [0, 1, 2] },
  { key: "d2", label: "NCAA D2", idx: [3, 4] },
  { key: "d3", label: "NCAA D3", idx: [5, 6] },
  { key: "naia", label: "NAIA", idx: [7, 8] },
  { key: "juco", label: "Junior college", idx: [9, 10, 11, 12, 13] },
  { key: "other", label: "Other", idx: [14, 15, 16, 17, 18] },
];
const GROUP_OF = {};
DIV_GROUPS.forEach((g) => g.idx.forEach((i) => { GROUP_OF[i] = g.key; }));

const SCHOOLS = RAW.split("\n").filter(Boolean).map((line, n) => {
  const p = line.split("|");
  const rosters = {};
  const s = p[10];
  for (let i = 0; i + 4 < s.length; i += 5) {
    const sp = parseInt(s.slice(i, i + 2), 36);
    const g = s[i + 2];
    const r = parseInt(s.slice(i + 3, i + 5), 36);
    rosters[sp + ":" + g] = r;
  }
  const div = +p[3];
  return {
    id: "u" + n, name: p[0], city: p[1], state: p[2], div,
    group: GROUP_OF[div], conf: +p[4] >= 0 ? CONFS[+p[4]] : null,
    enroll: +p[5], athletes: +p[6], pub: p[7] === "1", twoYr: p[8] === "1",
    res: p[9], rosters,
  };
});

const STATES = Array.from(new Set(SCHOOLS.map((s) => s.state))).sort();

const SIZE_BANDS = [
  { key: "xs", label: "Under 1,000", t: (e) => e < 1000 },
  { key: "sm", label: "1,000 – 3,000", t: (e) => e >= 1000 && e < 3000 },
  { key: "md", label: "3,000 – 10,000", t: (e) => e >= 3000 && e < 10000 },
  { key: "lg", label: "10,000 – 20,000", t: (e) => e >= 10000 && e < 20000 },
  { key: "xl", label: "20,000+", t: (e) => e >= 20000 },
];

/* Carnegie residential setting. Not urbanicity — that is a separate IPEDS variable. */
const RES_BANDS = [
  { key: "1", label: "Highly residential", note: "Most students live on campus" },
  { key: "2", label: "Primarily residential", note: "About half live on campus" },
  { key: "3", label: "Commuter", note: "Most students live off campus" },
];

/* regions — students search by region, not one state at a time */
const REGIONS = [
  { key: "ne", label: "Northeast", states: ["CT","ME","MA","NH","NJ","NY","PA","RI","VT"] },
  { key: "ma", label: "Mid-Atlantic", states: ["DC","DE","MD","NC","VA","WV"] },
  { key: "se", label: "Southeast", states: ["AL","AR","FL","GA","KY","LA","MS","SC","TN"] },
  { key: "mw", label: "Midwest", states: ["IA","IL","IN","KS","MI","MN","MO","ND","NE","OH","SD","WI"] },
  { key: "sw", label: "Southwest", states: ["AZ","NM","OK","TX"] },
  { key: "we", label: "West", states: ["AK","CA","CO","HI","ID","MT","NV","OR","UT","WA","WY"] },
  { key: "ot", label: "Other", states: ["PR","VI","BC"] },
];

/* ---------- fit model ---------- */
const DIMS = [
  { key: "academic", name: "Academic fit", color: "#2E6E7E",
    q: "Can I get in, and can I actually study what I want here?",
    items: [
      { id: "a1", t: "My grades and test scores sit inside this school's admitted range",
        s: ["Below the range", "At the edge", "Comfortably inside", "Well above"] },
      { id: "a2", t: "This school offers the major or field I am interested in",
        s: ["No", "Something close", "Yes", "Yes, and it's known for it"] },
      { id: "a3", t: "I could take that major with this team's practice and travel schedule",
        s: ["No", "It would be hard", "Probably", "Yes, athletes there do it"] },
      { id: "a4", t: "There is real academic support for athletes here",
        s: ["None that I found", "A little", "Solid", "Strong and required"] },
    ] },
  { key: "athletic", name: "Athletic fit", color: "#D69E2E",
    q: "Is this my level, and do they need someone like me?",
    items: [
      { id: "t1", t: "Based on what I have seen of this roster, my current level is realistic here",
        s: ["Not close yet", "A reach", "In range", "I would compete right away"] },
      { id: "t2", t: "They have a need at my position or event in my graduating class",
        s: ["No need", "Unclear", "Some need", "Clear stated need"] },
      { id: "t3", t: "The way they play or train fits how I play",
        s: ["Not at all", "Somewhat", "Good match", "Exactly how I play"] },
      { id: "t4", t: "A coach here has shown actual interest in me",
        s: ["No contact", "I reached out, no reply", "Some back and forth", "Consistent direct contact"] },
    ] },
  { key: "financial", name: "Financial fit", color: "#5B4B7A",
    q: "What does this actually cost my family?",
    items: [
      { id: "f1", t: "I know the real cost after aid, not the sticker price",
        s: ["No idea", "Rough guess", "Ran the numbers", "Have it in writing"] },
      { id: "f2", t: "My family could afford this if I received no athletic money at all",
        s: ["No", "Only with major debt", "With some stretching", "Yes"] },
      { id: "f3", t: "I understand how athletic aid works in my sport at this level",
        s: ["Not at all", "A little", "Mostly", "Clearly"] },
      { id: "f4", t: "We have run this school's net price calculator with my family",
        s: ["No", "Started it", "Yes", "Yes, and talked it through"] },
    ] },
  { key: "personal", name: "Personal fit", color: "#1B3560",
    q: "Would I be happy here as a person?",
    items: [
      { id: "p1", t: "The size and setting of this campus fit me",
        s: ["Wrong fit", "Could adjust", "Good fit", "Exactly what I want"] },
      { id: "p2", t: "The distance from home works for me and my family",
        s: ["Too far or too close", "Workable", "Good", "Ideal"] },
      { id: "p3", t: "I can picture myself here socially, outside of my sport",
        s: ["No", "Not sure", "Yes", "Clearly yes"] },
      { id: "p4", t: "If I got injured tomorrow and never played a game here, I would still want to be at this school",
        s: ["No", "Probably not", "Probably", "Absolutely"] },
    ] },
  { key: "program", name: "Program fit", color: "#7A5C3E",
    q: "Is this a program I want to spend four years inside?",
    items: [
      { id: "g1", t: "The coaching staff looks stable — not likely to turn over right after I arrive",
        s: ["Unstable", "Some turnover", "Stable", "Very stable"] },
      { id: "g2", t: "Current or former athletes speak well of this program",
        s: ["Concerning", "Mixed", "Positive", "Strongly positive"] },
      { id: "g3", t: "Athletes in my sport graduate from this school",
        s: ["Low", "Below average", "Solid", "Strong"] },
      { id: "g4", t: "I have a realistic picture of when I would see playing time",
        s: ["No idea", "Guessing", "Rough picture", "Discussed with a coach"] },
    ] },
];
const INJURY = "p4";

/* How to actually answer each question. Three modes, because not everything
   is lookup-able: some answers only come from a person, and some only from
   showing up. Links are pre-filled searches so they cannot break. */
const SEARCH = (q) => "https://www.google.com/search?q=" + encodeURIComponent(q);
const MODES = {
  look: { label: "Look it up", color: "#2E6E7E" },
  ask: { label: "Ask someone", color: "#D69E2E" },
  go: { label: "Go do it", color: "#8C3A3A" },
};

const HOWTO = {
  a1: { mode: "look", how: "Find the school's admitted GPA and test score ranges, then bring your transcript to your counselor and compare honestly.",
        q: (s) => `${s.name} admitted student profile GPA range`,
        site: ["College Scorecard", "https://collegescorecard.ed.gov/"] },
  a2: { mode: "look", how: "Search the academic catalog for the major itself, not a department that sounds close.",
        q: (s) => `${s.name} majors and programs list`,
        site: ["College Navigator", "https://nces.ed.gov/collegenavigator/"] },
  a3: { mode: "ask", how: "Email a current athlete on the roster who is in that major. This is the question they most want to be asked and almost never are — labs, clinicals, and student teaching are where schedules break.",
        q: (s) => `${s.name} athletics roster` },
  a4: { mode: "look", how: "Look for student-athlete academic services on the athletics site — study hall requirements, assigned advisors, tutoring.",
        q: (s) => `${s.name} student athlete academic support services` },
  t1: { mode: "ask", how: "Ask your high school or club coach for an honest read against this roster. You already know the roster size; they know what that level looks like.",
        q: (s) => `${s.name} athletics roster` },
  t2: { mode: "ask", how: "Look at how many players at your position graduate this year, then ask the coach directly what they are recruiting for your class.",
        q: (s) => `${s.name} athletics roster by position` },
  t3: { mode: "look", how: "Watch film. Streams, highlights, or a full game — how they play tells you more than any description.",
        q: (s) => `${s.name} full game highlights` },
  t4: { mode: "go", how: "This one is not research. Fill out the recruiting questionnaire on the athletics site and send an introduction email with your film.",
        q: (s) => `${s.name} athletics recruit questionnaire` },
  f1: { mode: "go", how: "Run this school's net price calculator. Every college is required to have one, and the number it gives you is nothing like the sticker price.",
        q: (s) => `${s.name} net price calculator` },
  f2: { mode: "ask", how: "A conversation with your family, not a website. Ask what is actually affordable if no athletic money arrives — most students never get this number.",
        q: null },
  f3: { mode: "look", how: "Aid rules differ by sport and by division, and they have changed recently. Ask the coach directly what aid looks like in this program, and check the NCAA site rather than a recruiting service.",
        q: (s) => `NCAA athletic scholarship rules by sport`,
        site: ["NCAA Eligibility Center", "https://web.ncaa.org/ecwr3/"] },
  f4: { mode: "go", how: "Sit down and run the calculator with a parent or guardian. Doing it together is the point — the number means nothing if only one of you sees it.",
        q: (s) => `${s.name} net price calculator` },
  p1: { mode: "look", how: "You already have enrollment and setting here. What you cannot get from data is how it feels — look at a virtual tour.",
        q: (s) => `${s.name} campus virtual tour` },
  p2: { mode: "look", how: "Map the drive from your house. Then ask whether your family can realistically make that trip for a Saturday game.",
        q: (s) => `driving directions to ${s.name} ${s.city} ${s.state}` },
  p3: { mode: "go", how: "Visit if you can. If you cannot, find students there who are not on your team and ask what a normal Tuesday looks like.",
        q: (s) => `${s.name} campus visit register` },
  p4: { mode: "ask", how: "No website answers this. Walk the campus, sit in the dining hall, and ask yourself whether you would want to be here with your sport taken away.",
        q: null },
  g1: { mode: "look", how: "Check how long the head coach has been there and search for recent staff changes. A coach in their first or last year changes everything about your experience.",
        q: (s) => `${s.name} head coach hired tenure` },
  g2: { mode: "ask", how: "Find former players — including ones who left the program — and ask what they would tell a recruit. The ones who transferred usually tell you the most.",
        q: (s) => `${s.name} athletics roster` },
  g3: { mode: "look", how: "Look up the school's graduation rate, and ask the coach specifically about athletes in your sport.",
        q: (s) => `${s.name} graduation rate`,
        site: ["College Scorecard", "https://collegescorecard.ed.gov/"] },
  g4: { mode: "ask", how: "Ask the coach where they see you in year one and year three. A coach who will not answer that has told you something.",
        q: null },
};

/* Fit First Checklist — the 44 factors from College Fit Tool Kit page 6-5.
   Each is tagged to the dimension it actually scores against; several
   "athletics" factors are really about the program, not the level. */
const CHECK_CATS = [
  { key: "acad", title: "Academics", q: "Is this school a good academic fit?", color: "#2E6E7E",
    items: [
      ["Majors and programs offered in my area of interest", "academic"],
      ["Academic reputation and rankings", "academic"],
      ["Class sizes and student-to-faculty ratio", "academic"],
      ["Support services — tutoring, advisors, career services", "academic"],
      ["Graduation and job placement rates", "academic"],
      ["Flexibility in choosing or changing majors", "academic"],
      ["Study abroad or internship opportunities", "academic"],
      ["Admissions requirements and likelihood of acceptance", "academic"],
      ["Professors' accessibility and involvement in student success", "academic"],
      ["Learning accommodations for IEP or 504 needs", "academic"],
      ["Honors programs or academic scholarships", "academic"],
    ] },
  { key: "ath", title: "Athletics", q: "Does the athletic program match my goals?", color: "#D69E2E",
    items: [
      ["Level of play — D1, D2, D3, NAIA, JUCO", "athletic"],
      ["Strength and reputation of the program", "program"],
      ["Playing time opportunity as a freshman", "athletic"],
      ["Relationship with the coaching staff", "program"],
      ["Team culture and coaching philosophy", "program"],
      ["Facilities — training room, weight room, fields and courts", "program"],
      ["Strength and conditioning program", "program"],
      ["NIL opportunities", "financial"],
      ["Travel schedule and time commitment", "athletic"],
      ["Academic and athletic balance", "academic"],
      ["Athletic scholarships and walk-on opportunities", "financial"],
      ["Support for injury recovery and rehabilitation", "program"],
    ] },
  { key: "soc", title: "Social and personal", q: "Will I enjoy life outside of sports?", color: "#1B3560",
    items: [
      ["Campus size — large, medium, small", "personal"],
      ["Location — urban, suburban, rural", "personal"],
      ["Distance from home", "personal"],
      ["Campus diversity and student body culture", "personal"],
      ["Housing options — on campus, off campus, dorm style", "personal"],
      ["Food options and meal plans", "personal"],
      ["Greek life, student organizations, and activities", "personal"],
      ["Weather and climate", "personal"],
      ["Community feel and school spirit", "personal"],
      ["Safety on and around campus", "personal"],
      ["Mental health and wellness resources", "personal"],
    ] },
  { key: "fin", title: "Financial", q: "Can I afford to attend this school?", color: "#5B4B7A",
    items: [
      ["Total cost of attendance — tuition, room and board, fees", "financial"],
      ["Availability of athletic scholarships", "financial"],
      ["Academic or merit-based scholarships", "financial"],
      ["Need-based financial aid options", "financial"],
      ["Work-study or part-time job opportunities", "financial"],
      ["Cost of living in the surrounding area", "financial"],
      ["Travel expenses to and from campus", "financial"],
      ["Hidden costs — books, supplies, lab fees, equipment", "financial"],
      ["Loan options and repayment", "financial"],
      ["Return on investment — job placement, starting salaries", "financial"],
    ] },
];
const FACTORS = CHECK_CATS.flatMap((c) => c.items.map(([t, d]) => ({ t, d, cat: c.key, color: c.color })));
const FACTOR_DIM = Object.fromEntries(FACTORS.map((f) => [f.t, f.d]));
const CUSTOM_DIM = { acad: "academic", ath: "athletic", soc: "personal", fin: "financial" };
const RANK_POINTS = [5, 4, 3, 2, 1];
const WLABEL = { 3: "Critical", 2: "Important", 1: "Nice to have" };
const ALL_ITEMS = DIMS.flatMap((d) => d.items.map((i) => ({ ...i, dim: d.key, dimName: d.name, color: d.color })));

const NAVY = "#0E1F3D", NAVY2 = "#1B3560", GOLD = "#D69E2E", GOLD_LT = "#EFC66A";
const PAPER = "#F0F2F6", LINE = "#D5DBE5", INK = "#0E1F3D", MUTE = "#5C6B82";
const GREEN = "#1F7A4D", FLAG = "#8C3A3A", UNK = "#8A96A8";
const STORE = "crs:fit:v2";
const nf = (n) => n.toLocaleString();

/* ============================================================ */
export default function CollegeFitTool() {
  const [view, setView] = useState("start");
  const [sport, setSport] = useState(null);
  const [gender, setGender] = useState("0");
  const [f, setF] = useState({ groups: [], states: [], sizes: [], res: [], control: "any", q: "" });
  const [checked, setChecked] = useState([]);
  const [top5, setTop5] = useState([]);
  const [prioStep, setPrioStep] = useState(0);
  const [openCat, setOpenCat] = useState("acad");
  const [customF, setCustomF] = useState({ acad: "", ath: "", soc: "", fin: "" });
  const [customDims, setCustomDims] = useState({});
  const [saved, setSaved] = useState([]);
  const [active, setActive] = useState(null);
  const [openDim, setOpenDim] = useState("academic");
  const [even, setEven] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [storeOk, setStoreOk] = useState(true);
  const [limit, setLimit] = useState(40);

  useEffect(() => {
    let live = true;
    (async () => {
      try {
        const r = await window.storage.get(STORE);
        if (live && r && r.value) {
          const d = JSON.parse(r.value);
          if (d.checked) setChecked(d.checked);
          if (d.top5) setTop5(d.top5);
          if (d.customDims) setCustomDims(d.customDims);
          if (d.saved) setSaved(d.saved);
          if (d.sport !== undefined && d.sport !== null) { setSport(d.sport); setGender(d.gender || "0"); }
          if (d.saved && d.saved.length) setView("list");
        }
      } catch { if (live) setStoreOk(false); }
      if (live) setLoaded(true);
    })();
    return () => { live = false; };
  }, []);

  useEffect(() => {
    if (!loaded) return;
    (async () => {
      try { await window.storage.set(STORE, JSON.stringify({ checked, top5, customDims, saved, sport, gender })); }
      catch { setStoreOk(false); }
    })();
  }, [checked, top5, customDims, saved, sport, gender, loaded]);

  const rosterOf = (s) => (sport === null ? 0 : (s.rosters[sport + ":" + gender] || 0));

  const results = useMemo(() => {
    if (sport === null) return [];
    let r = SCHOOLS.filter((s) => rosterOf(s) > 0);
    if (f.groups.length) r = r.filter((s) => f.groups.includes(s.group));
    if (f.states.length) r = r.filter((s) => f.states.includes(s.state));
    if (f.sizes.length) r = r.filter((s) => SIZE_BANDS.some((b) => f.sizes.includes(b.key) && b.t(s.enroll)));
    if (f.res.length) r = r.filter((s) => f.res.includes(s.res));
    if (f.control === "public") r = r.filter((s) => s.pub);
    if (f.control === "private") r = r.filter((s) => !s.pub);
    if (f.q.trim()) {
      const q = f.q.trim().toLowerCase();
      r = r.filter((s) => s.name.toLowerCase().includes(q) || s.city.toLowerCase().includes(q));
    }
    return r.sort((a, b) => a.name.localeCompare(b.name));
  }, [sport, gender, f]);

  const savedIds = new Set(saved.map((s) => s.id));

  const addSchool = (s) => {
    if (savedIds.has(s.id)) { setSaved(saved.filter((x) => x.id !== s.id)); return; }
    setSaved([...saved, {
      id: s.id, name: s.name, city: s.city, state: s.state, div: DIVS[s.div],
      group: s.group, conf: s.conf, enroll: s.enroll, athletes: s.athletes,
      pub: s.pub, res: s.res, roster: rosterOf(s), scores: {},
    }]);
  };

  const setItem = (id, item, v) =>
    setSaved((prev) => prev.map((s) => s.id === id ? { ...s, scores: { ...s.scores, [item]: v } } : s));

  const dimAvg = (s, k) => {
    const d = DIMS.find((x) => x.key === k);
    const v = d.items.map((i) => s.scores[i.id]).filter((x) => typeof x === "number");
    return v.length ? v.reduce((a, b) => a + b, 0) / v.length : null;
  };
  const unknowns = (s) => ALL_ITEMS.filter((i) => s.scores[i.id] === undefined || s.scores[i.id] === "unknown");
  const fit = (s, ev) => {
    let n = 0, d = 0;
    DIMS.forEach((x) => {
      const a = dimAvg(s, x.key); if (a === null) return;
      const w = ev ? 2 : weights[x.key]; n += a * w; d += 4 * w;
    });
    return d ? Math.round((n / d) * 100) : null;
  };

  const dimOfFactor = (t) => FACTOR_DIM[t] || customDims[t] || "personal";

  const topCounts = useMemo(() => {
    const c = Object.fromEntries(DIMS.map((d) => [d.key, 0]));
    top5.forEach((t) => { c[dimOfFactor(t)] += 1; });
    return c;
  }, [top5, customDims]);

  const checkCounts = useMemo(() => {
    const c = Object.fromEntries(DIMS.map((d) => [d.key, 0]));
    checked.forEach((t) => { c[dimOfFactor(t)] += 1; });
    return c;
  }, [checked, customDims]);

  /* Weights are derived from the checklist, not asked for directly.
     With no checklist done yet, everything is weighted evenly. */
  const weights = useMemo(() => {
    const w = {};
    DIMS.forEach((d) => {
      const k = d.key;
      if (top5.length < 5) { w[k] = 2; return; }
      if (topCounts[k] >= 2) w[k] = 3;
      else if (topCounts[k] === 1) w[k] = 2;
      else if (checkCounts[k] >= 3) w[k] = 2;
      else w[k] = 1;
    });
    return w;
  }, [topCounts, checkCounts, top5]);

  const prioritiesSet = top5.length === 5;
  const blindSpots = DIMS.filter((d) => checkCounts[d.key] === 0).map((d) => d.key);
  const hiddenPri = DIMS.filter((d) => checkCounts[d.key] >= 4 && topCounts[d.key] === 0).map((d) => d.key);
  const concentrated = DIMS.find((d) => topCounts[d.key] >= 4);

  const toggleFactor = (t) =>
    setChecked((p) => {
      if (p.includes(t)) { setTop5((q) => q.filter((x) => x !== t)); return p.filter((x) => x !== t); }
      return [...p, t];
    });
  const rankFactor = (t) =>
    setTop5((p) => p.includes(t) ? p.filter((x) => x !== t) : (p.length < 5 ? [...p, t] : p));
  const addCustomFactor = (catKey) => {
    const v = customF[catKey].trim();
    if (!v || checked.includes(v) || FACTOR_DIM[v]) return;
    setCustomDims((p) => ({ ...p, [v]: CUSTOM_DIM[catKey] }));
    setChecked((p) => [...p, v]);
    setCustomF({ ...customF, [catKey]: "" });
  };

  const ranked = useMemo(() => saved.map((s) => ({
    ...s, fit: fit(s, even), fitEven: fit(s, true), unk: unknowns(s).length,
  })).sort((a, b) => (b.fit ?? -1) - (a.fit ?? -1)), [saved, weights, even]);

  const shape = useMemo(() => {
    if (!saved.length) return null;
    const g = {}; saved.forEach((s) => { g[s.group] = (g[s.group] || 0) + 1; });
    const es = saved.map((s) => s.enroll).sort((a, b) => a - b);
    return {
      n: saved.length, groups: g,
      medEnroll: es[Math.floor(es.length / 2)],
      states: new Set(saved.map((s) => s.state)).size,
      medRoster: [...saved.map((s) => s.roster)].sort((a, b) => a - b)[Math.floor(saved.length / 2)],
    };
  }, [saved]);

  const cur = saved.find((s) => s.id === active);
  const totalUnk = saved.reduce((a, s) => a + unknowns(s).length, 0);
  const nav = (v) => { setView(v); if (typeof window !== "undefined") window.scrollTo({ top: 0, behavior: "smooth" }); };
  const tog = (arr, v) => arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v];

  return (
    <div className="cf">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600;700&family=IBM+Plex+Serif:wght@400;600;700&display=swap');
        .cf{font-family:'IBM Plex Sans',ui-sans-serif,system-ui,sans-serif;background:${PAPER};color:${INK};
          min-height:100vh;padding:0 0 92px;-webkit-font-smoothing:antialiased;}
        .cf *{box-sizing:border-box;}
        .bar{background:${NAVY};color:#fff;padding:12px 18px 0;position:sticky;top:0;z-index:20;}
        .bar-t{display:flex;justify-content:space-between;align-items:baseline;gap:10px;padding-bottom:10px;}
        .mk{font-size:11.5px;letter-spacing:.05em;font-weight:600;color:${GOLD_LT};}
        .sb{font-size:11px;color:#A9B8CE;}
        .tabs{display:flex;}
        .tb{flex:1;font-family:inherit;font-size:12px;font-weight:500;padding:10px 3px;background:none;
          border:none;border-bottom:2px solid transparent;color:#8FA3BF;cursor:pointer;}
        .tb:focus-visible{outline:2px solid ${GOLD};outline-offset:-2px;}
        .w{max-width:760px;margin:0 auto;padding:22px 18px 0;}
        h1.t{font-family:'IBM Plex Serif',Georgia,serif;font-size:27px;line-height:1.2;font-weight:700;
          margin:0 0 12px;letter-spacing:-.01em;}
        h2.t{font-family:'IBM Plex Serif',Georgia,serif;font-size:21px;line-height:1.25;font-weight:600;margin:0 0 8px;}
        h3.t{font-size:14.5px;font-weight:600;margin:22px 0 8px;}
        .k{font-size:12px;color:${MUTE};font-weight:500;margin:0 0 5px;}
        .lead{font-family:'IBM Plex Serif',Georgia,serif;font-size:16px;line-height:1.6;color:#33455F;
          margin:0 0 15px;max-width:62ch;}
        .n{font-size:13px;line-height:1.55;color:${MUTE};margin:0 0 13px;max-width:62ch;}
        .card{background:#fff;border:1px solid ${LINE};border-radius:3px;padding:14px;margin-bottom:9px;}
        .chips{display:flex;flex-wrap:wrap;gap:6px;}
        .chip{font-family:inherit;font-size:12.5px;padding:7px 12px;border:1px solid ${LINE};
          border-radius:18px;background:#fff;color:${INK};cursor:pointer;}
        .chip:focus-visible{outline:2px solid ${GOLD};outline-offset:2px;}
        .inp,.sel{width:100%;font-family:inherit;font-size:15px;padding:10px 11px;border:1px solid ${LINE};
          border-radius:3px;background:#fff;color:${INK};}
        .inp:focus,.sel:focus{outline:2px solid ${GOLD};border-color:${GOLD};}
        .lb{display:block;font-size:13px;font-weight:600;margin-bottom:5px;}
        .fd{margin-bottom:13px;}
        .btn{font-family:inherit;font-size:15px;font-weight:600;padding:12px 18px;border-radius:3px;
          border:none;cursor:pointer;background:${NAVY};color:#fff;}
        .btn:disabled{background:#B8C2D2;cursor:not-allowed;}
        .btn:focus-visible{outline:2px solid ${GOLD};outline-offset:2px;}
        .gh{background:transparent;color:${MUTE};border:1px solid ${LINE};font-weight:500;}
        .mini{font-family:inherit;font-size:11.5px;padding:6px 11px;border:1px solid ${LINE};
          border-radius:2px;background:#fff;color:${MUTE};cursor:pointer;}
        .mini:focus-visible{outline:2px solid ${GOLD};outline-offset:2px;}
        .res{background:#fff;border:1px solid ${LINE};border-radius:3px;padding:12px 13px;margin-bottom:7px;
          display:flex;gap:11px;align-items:flex-start;}
        .res-n{font-size:14.5px;font-weight:600;line-height:1.3;margin:0 0 3px;}
        .res-m{font-size:11.5px;color:${MUTE};line-height:1.45;margin:0;}
        .pill{display:inline-block;font-size:10px;font-weight:700;padding:2px 6px;border-radius:2px;
          color:#fff;margin-right:5px;vertical-align:1px;}
        .rn{font-family:'IBM Plex Serif',Georgia,serif;font-size:19px;font-weight:700;line-height:1;
          text-align:center;color:${GOLD};}
        .rl{font-size:9.5px;color:${MUTE};text-align:center;margin:2px 0 0;line-height:1.2;}
        .it{background:#fff;border:1px solid ${LINE};border-radius:3px;padding:12px 13px 10px;margin-bottom:7px;}
        .itt{font-size:13.5px;line-height:1.45;font-weight:500;margin:0 0 9px;}
        .opts{display:flex;gap:4px;flex-wrap:wrap;}
        .opt{flex:1 1 0;min-width:66px;font-family:inherit;font-size:10.5px;line-height:1.25;padding:8px 3px;
          border:1px solid ${LINE};border-radius:2px;background:#fff;color:${MUTE};cursor:pointer;}
        .opt:focus-visible{outline:2px solid ${GOLD};outline-offset:2px;}
        .unk{width:100%;margin-top:5px;font-family:inherit;font-size:11px;padding:6px;border:1px dashed ${LINE};
          border-radius:2px;background:#fff;color:${UNK};cursor:pointer;}
        .unk:focus-visible{outline:2px solid ${GOLD};outline-offset:2px;}
        .ctx{background:#F7F9FC;border-left:2px solid ${GOLD};padding:7px 9px;margin:0 0 9px;
          font-size:11.5px;color:${MUTE};line-height:1.45;}
        .sch{background:#fff;border:1px solid ${LINE};border-radius:3px;overflow:hidden;margin-bottom:9px;}
        .sh{padding:13px 14px 11px;display:flex;justify-content:space-between;gap:11px;align-items:flex-start;}
        .sn{font-family:'IBM Plex Serif',Georgia,serif;font-size:17px;font-weight:600;margin:0 0 3px;line-height:1.25;}
        .ss{font-family:'IBM Plex Serif',Georgia,serif;font-size:28px;font-weight:700;line-height:1;text-align:right;}
        .bars{padding:0 14px 10px;}
        .br{display:flex;align-items:center;gap:7px;margin-bottom:4px;}
        .bl{font-size:10.5px;color:${MUTE};flex:0 0 72px;}
        .bt{flex:1;height:5px;background:#E6EAF1;border-radius:3px;overflow:hidden;}
        .bv{font-size:10.5px;color:${MUTE};flex:0 0 28px;text-align:right;}
        .st{padding:9px 14px;border-top:1px solid ${LINE};font-size:12px;line-height:1.5;}
        .act{padding:9px 14px;border-top:1px solid ${LINE};display:flex;gap:6px;}
        .fl{background:#fff;border:1px solid ${LINE};border-left:3px solid ${FLAG};border-radius:3px;
          padding:12px 13px;margin-bottom:9px;}
        .empty{background:#fff;border:1px dashed ${LINE};border-radius:3px;padding:24px 16px;text-align:center;}
        .qlinks{display:flex;flex-wrap:wrap;gap:5px;margin-bottom:9px;}
        .qlink{font-size:11.5px;padding:6px 11px;border:1px solid ${LINE};border-radius:16px;
          background:#fff;color:${NAVY2};text-decoration:none;font-weight:500;}
        .qlink:hover{border-color:${GOLD};}
        .qlink:focus-visible{outline:2px solid ${GOLD};outline-offset:2px;}
        .qbtn{font-family:inherit;font-size:11.5px;padding:6px 11px;border:1px solid ${LINE};
          border-radius:2px;background:#fff;color:${MUTE};cursor:pointer;text-decoration:none;
          display:inline-block;}
        .qbtn:hover{border-color:${GOLD};color:${INK};}
        .qbtn:focus-visible{outline:2px solid ${GOLD};outline-offset:2px;}
        .frow{display:flex;gap:10px;align-items:flex-start;width:100%;font-family:inherit;text-align:left;
          background:#fff;border:1px solid ${LINE};border-radius:3px;padding:11px 12px;margin-bottom:6px;cursor:pointer;}
        .frow:focus-visible{outline:2px solid ${GOLD};outline-offset:2px;}
        .fbx{flex:0 0 18px;height:18px;border:1.5px solid ${LINE};border-radius:2px;margin-top:1px;
          display:flex;align-items:center;justify-content:center;font-size:12px;color:#fff;font-weight:700;}
        .ftx{font-size:13.5px;line-height:1.4;flex:1;}
        .fbadge{flex:0 0 20px;height:20px;border-radius:50%;background:${GOLD};color:#fff;font-size:11px;
          font-weight:700;display:flex;align-items:center;justify-content:center;}
        .fnum{font-family:'IBM Plex Serif',Georgia,serif;font-size:15px;font-weight:700;color:${GOLD};flex:0 0 20px;}
        .stgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(44px,1fr));gap:4px;}
        .stb{font-family:inherit;font-size:11.5px;padding:7px 2px;border:1px solid ${LINE};
          border-radius:2px;background:#fff;cursor:pointer;}
        .stb:focus-visible{outline:2px solid ${GOLD};outline-offset:1px;}
        .ft{position:fixed;bottom:0;left:0;right:0;z-index:30;background:rgba(255,255,255,.96);
          border-top:1px solid ${LINE};padding:10px 18px calc(10px + env(safe-area-inset-bottom));
          backdrop-filter:blur(6px);}
        .fi{max-width:760px;margin:0 auto;display:flex;gap:8px;}
        @media (prefers-reduced-motion:reduce){.cf *{transition:none!important;}}
        @media (max-width:430px){
          h1.t{font-size:23px;} h2.t{font-size:19px;}
          .opt{font-size:9.5px;min-width:58px;} .bl{flex:0 0 62px;}
        }
      `}</style>

      <div className="bar">
        <div className="bar-t">
          <span className="mk">College Recruiting Standard</span>
          <span className="sb">College Fit</span>
        </div>
        <div className="tabs">
          {[["priorities", prioritiesSet ? "Priorities" : "Priorities •"],
            ["browse", "Find schools"], ["list", `My list${saved.length ? " " + saved.length : ""}`],
            ["research", `Research${totalUnk ? " " + totalUnk : ""}`]].map(([v, t]) => {
            const on = view === v || (v === "list" && view === "score");
            return (
              <button key={v} type="button" className="tb" onClick={() => nav(v)}
                style={{ color: on ? "#fff" : "#8FA3BF", borderBottomColor: on ? GOLD : "transparent",
                  fontWeight: on ? 600 : 500 }}>{t}</button>
            );
          })}
        </div>
      </div>

      <div className="w">

        {/* ---------- START ---------- */}
        {view === "start" && (
          <div>
            <h1 className="t">Fit is five things, not one.</h1>
            <p className="lead">
              College search tools score academics, cost, and campus. Recruiting sites score the
              roster. Neither looks at both, so student-athletes end up holding two lists that do
              not agree.
            </p>
            <p className="n">
              You will decide what matters to you first, then search. {nf(SCHOOLS.length)} colleges,
              every division — NCAA, NAIA, and junior college — with real roster sizes from federal
              data. Schools get scored on all five dimensions, weighted the way you said.
            </p>
            <div className="fd">
              <label className="lb" htmlFor="sp">Your sport</label>
              <select id="sp" className="sel" value={sport === null ? "" : sport}
                onChange={(e) => setSport(e.target.value === "" ? null : +e.target.value)}>
                <option value="">Choose your sport</option>
                {SPORTS.map((s, i) => <option key={s} value={i}>{s}</option>)}
              </select>
            </div>
            <div className="fd">
              <label className="lb">Team</label>
              <div className="chips">
                {[["0", "Men's"], ["1", "Women's"]].map(([g, t]) => (
                  <button key={g} type="button" className="chip" onClick={() => setGender(g)}
                    style={{ background: gender === g ? NAVY : "#fff", color: gender === g ? "#fff" : INK,
                      borderColor: gender === g ? NAVY : LINE, fontWeight: gender === g ? 600 : 400 }}>{t}</button>
                ))}
              </div>
            </div>
            {!storeOk && <p className="n" style={{ color: FLAG }}>
              Saving is unavailable, so your list will only last this session.</p>}
          </div>
        )}

        {/* ---------- BROWSE ---------- */}
        {view === "browse" && sport !== null && (
          <div>
            <p className="k">{SPORTS[sport]} · {gender === "0" ? "Men's" : "Women's"}</p>
            <h2 className="t">{nf(results.length)} schools sponsor your sport</h2>
            <p className="n">
              Roster sizes are what each program actually reported to the Department of Education
              for 2024–25.
            </p>

            {!prioritiesSet && (
              <div className="fl">
                <p style={{ fontSize: 13, fontWeight: 600, margin: "0 0 5px", color: FLAG }}>
                  You have not set your priorities yet
                </p>
                <p style={{ fontSize: 13, lineHeight: 1.55, margin: "0 0 10px", color: MUTE }}>
                  Searching first tends to anchor you on schools you already recognise. Five minutes
                  on the checklist changes what you notice here.
                </p>
                <button type="button" className="mini" onClick={() => nav("priorities")}>
                  Go to the Fit First Checklist
                </button>
              </div>
            )}

            <div className="card">
              <div className="fd" style={{ marginBottom: 11 }}>
                <input className="inp" value={f.q} placeholder="Search by school or city"
                  onChange={(e) => { setF({ ...f, q: e.target.value }); setLimit(40); }} />
              </div>
              <p className="lb">Level</p>
              <div className="chips" style={{ marginBottom: 11 }}>
                {DIV_GROUPS.map((g) => {
                  const on = f.groups.includes(g.key);
                  return (
                    <button key={g.key} type="button" className="chip"
                      onClick={() => { setF({ ...f, groups: tog(f.groups, g.key) }); setLimit(40); }}
                      style={{ background: on ? NAVY : "#fff", color: on ? "#fff" : INK,
                        borderColor: on ? NAVY : LINE, fontWeight: on ? 600 : 400 }}>{g.label}</button>
                  );
                })}
              </div>
              <p className="lb">Enrollment</p>
              <div className="chips" style={{ marginBottom: 11 }}>
                {SIZE_BANDS.map((b) => {
                  const on = f.sizes.includes(b.key);
                  return (
                    <button key={b.key} type="button" className="chip"
                      onClick={() => { setF({ ...f, sizes: tog(f.sizes, b.key) }); setLimit(40); }}
                      style={{ background: on ? NAVY2 : "#fff", color: on ? "#fff" : INK,
                        borderColor: on ? NAVY2 : LINE, fontWeight: on ? 600 : 400 }}>{b.label}</button>
                  );
                })}
              </div>
              <p className="lb">Campus setting</p>
              <div className="chips" style={{ marginBottom: 4 }}>
                {RES_BANDS.map((b) => {
                  const on = f.res.includes(b.key);
                  return (
                    <button key={b.key} type="button" className="chip" title={b.note}
                      onClick={() => { setF({ ...f, res: tog(f.res, b.key) }); setLimit(40); }}
                      style={{ background: on ? "#2E6E7E" : "#fff", color: on ? "#fff" : INK,
                        borderColor: on ? "#2E6E7E" : LINE, fontWeight: on ? 600 : 400 }}>
                      {b.label}
                    </button>
                  );
                })}
              </div>
              <p style={{ fontSize: 11, color: MUTE, margin: "0 0 11px", lineHeight: 1.45 }}>
                Whether teammates live around you or scatter after practice. Not classified for most
                community colleges — filtering here will hide them.
              </p>

              <p className="lb">Public or private</p>
              <div className="chips" style={{ marginBottom: 11 }}>
                {[["any", "Either"], ["public", "Public"], ["private", "Private"]].map(([v, t]) => (
                  <button key={v} type="button" className="chip"
                    onClick={() => { setF({ ...f, control: v }); setLimit(40); }}
                    style={{ background: f.control === v ? NAVY2 : "#fff", color: f.control === v ? "#fff" : INK,
                      borderColor: f.control === v ? NAVY2 : LINE, fontWeight: f.control === v ? 600 : 400 }}>{t}</button>
                ))}
              </div>
              <p className="lb">Region</p>
              <div className="chips" style={{ marginBottom: 10 }}>
                {REGIONS.map((r) => {
                  const avail = r.states.filter((x) => STATES.includes(x));
                  const on = avail.length > 0 && avail.every((x) => f.states.includes(x));
                  const part = !on && avail.some((x) => f.states.includes(x));
                  return (
                    <button key={r.key} type="button" className="chip"
                      onClick={() => {
                        const next = on
                          ? f.states.filter((x) => !avail.includes(x))
                          : Array.from(new Set([...f.states, ...avail]));
                        setF({ ...f, states: next }); setLimit(40);
                      }}
                      style={{ background: on ? GOLD : "#fff", color: on ? "#fff" : INK,
                        borderColor: on || part ? GOLD : LINE, fontWeight: on ? 600 : 400,
                        borderWidth: part ? 2 : 1 }}>
                      {r.label}
                    </button>
                  );
                })}
              </div>

              <div style={{ display: "flex", justifyContent: "space-between",
                alignItems: "baseline", marginBottom: 6 }}>
                <span className="lb" style={{ marginBottom: 0 }}>
                  States{f.states.length ? ` — ${f.states.length} selected` : ""}
                </span>
                {f.states.length > 0 && (
                  <button type="button" className="mini" style={{ padding: "4px 9px" }}
                    onClick={() => { setF({ ...f, states: [] }); setLimit(40); }}>Clear</button>
                )}
              </div>
              <div className="stgrid">
                {STATES.map((st) => {
                  const on = f.states.includes(st);
                  return (
                    <button key={st} type="button" className="stb" aria-pressed={on}
                      onClick={() => { setF({ ...f, states: tog(f.states, st) }); setLimit(40); }}
                      style={{ background: on ? NAVY2 : "#fff", color: on ? "#fff" : MUTE,
                        borderColor: on ? NAVY2 : LINE, fontWeight: on ? 700 : 500 }}>
                      {st}
                    </button>
                  );
                })}
              </div>
            </div>

            {results.slice(0, limit).map((s) => {
              const on = savedIds.has(s.id);
              const gcol = { d1: NAVY, d2: NAVY2, d3: "#2E6E7E", naia: GOLD, juco: "#5B4B7A", other: MUTE }[s.group];
              return (
                <div key={s.id} className="res">
                  <div style={{ flex: "0 0 46px" }}>
                    <p className="rn">{rosterOf(s)}</p>
                    <p className="rl">on roster</p>
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p className="res-n">{s.name}</p>
                    <p className="res-m">
                      <span className="pill" style={{ background: gcol }}>{DIVS[s.div].replace("NCAA ", "").replace("Division ", "D")}</span>
                      {s.city}, {s.state}
                    </p>
                    <p className="res-m" style={{ marginTop: 3 }}>
                      {nf(s.enroll)} students · {nf(s.athletes)} athletes
                      {s.enroll > 0 && ` (${Math.round((s.athletes / s.enroll) * 100)}%)`}
                      {s.res !== "0" && " · " + RES_BANDS.find((b) => b.key === s.res).label.toLowerCase()}
                      {s.conf ? " · " + s.conf : ""}
                    </p>
                  </div>
                  <button type="button" className="mini" onClick={() => addSchool(s)}
                    style={{ flex: "0 0 auto", background: on ? GREEN : "#fff", color: on ? "#fff" : MUTE,
                      borderColor: on ? GREEN : LINE, fontWeight: on ? 600 : 400 }}>
                    {on ? "Added" : "Add"}
                  </button>
                </div>
              );
            })}
            {results.length > limit && (
              <button type="button" className="btn gh" style={{ width: "100%", marginTop: 6 }}
                onClick={() => setLimit(limit + 60)}>
                Show more ({nf(results.length - limit)} remaining)
              </button>
            )}
            {results.length === 0 && (
              <div className="empty">
                <p className="n" style={{ margin: 0 }}>No schools match those filters. Try removing one.</p>
              </div>
            )}
          </div>
        )}

        {/* ---------- PRIORITIES (Fit First Checklist) ---------- */}
        {view === "priorities" && (
          <div>
            {prioStep === 0 && (
              <>
                <p className="k">Fit First Checklist · step one</p>
                <h2 className="t">What actually matters to you?</h2>
                <p className="n">
                  Before you compare a single school, decide what you are comparing them on.
                  Otherwise you rank colleges by whatever is easiest to notice — the logo, the level,
                  who else is going. Check everything that matters; you narrow later.
                  {checked.length > 0 && ` ${checked.length} selected so far.`}
                </p>

                <div className="chips" style={{ marginBottom: 13 }}>
                  {CHECK_CATS.map((c) => {
                    const on = openCat === c.key;
                    const n = c.items.filter(([t]) => checked.includes(t)).length
                      + checked.filter((t) => customDims[t] && CUSTOM_DIM[c.key] === customDims[t]
                          && !FACTOR_DIM[t]).length * 0;
                    return (
                      <button key={c.key} type="button" className="chip" onClick={() => setOpenCat(c.key)}
                        style={{ background: on ? c.color : "#fff", color: on ? "#fff" : INK,
                          borderColor: on ? c.color : LINE, fontWeight: on ? 600 : 400, fontSize: 12 }}>
                        {c.title.split(" ")[0]} {n > 0 ? n : ""}
                      </button>
                    );
                  })}
                </div>

                {CHECK_CATS.filter((c) => c.key === openCat).map((c) => (
                  <div key={c.key}>
                    <p className="n" style={{ fontStyle: "italic", marginBottom: 10 }}>{c.q}</p>
                    {c.items.map(([t]) => {
                      const on = checked.includes(t);
                      return (
                        <button key={t} type="button" className="frow" aria-pressed={on}
                          onClick={() => toggleFactor(t)} style={{ borderColor: on ? c.color : LINE }}>
                          <span className="fbx" style={{ background: on ? c.color : "#fff",
                            borderColor: on ? c.color : LINE }}>{on ? "\u2713" : ""}</span>
                          <span className="ftx" style={{ fontWeight: on ? 600 : 400 }}>{t}</span>
                        </button>
                      );
                    })}
                    {checked.filter((t) => customDims[t] === CUSTOM_DIM[c.key] && !FACTOR_DIM[t]).map((t) => (
                      <button key={t} type="button" className="frow" onClick={() => toggleFactor(t)}
                        style={{ borderColor: c.color }}>
                        <span className="fbx" style={{ background: c.color, borderColor: c.color }}>{"\u2713"}</span>
                        <span className="ftx" style={{ fontWeight: 600 }}>{t}</span>
                      </button>
                    ))}
                    <div style={{ display: "flex", gap: 7, marginTop: 10 }}>
                      <input className="inp" value={customF[c.key]}
                        placeholder="Something else that matters to you"
                        onChange={(e) => setCustomF({ ...customF, [c.key]: e.target.value })} />
                      <button type="button" className="mini" style={{ flex: "0 0 auto", fontWeight: 600 }}
                        disabled={!customF[c.key].trim()} onClick={() => addCustomFactor(c.key)}>Add</button>
                    </div>
                  </div>
                ))}
              </>
            )}

            {prioStep === 1 && (
              <>
                <p className="k">Fit First Checklist · step two</p>
                <h2 className="t">Now your top five</h2>
                <p className="n">
                  Tap in order — the first tap is your number one. Five is the limit, and the limit is
                  the point. Everything you checked still counts; these five decide what wins when two
                  schools are close.
                </p>

                {top5.length > 0 && (
                  <div className="card" style={{ borderLeft: `3px solid ${GOLD}` }}>
                    {top5.map((t, i) => (
                      <div key={t} style={{ display: "flex", gap: 9, alignItems: "flex-start",
                        padding: "7px 0", borderBottom: i < top5.length - 1 ? "1px solid #EDF0F5" : "none" }}>
                        <span className="fnum">{i + 1}</span>
                        <span style={{ fontSize: 13.5, lineHeight: 1.4, flex: 1 }}>{t}</span>
                        <button type="button" className="mini" style={{ padding: "3px 8px", fontSize: 11 }}
                          onClick={() => rankFactor(t)}>{"\u00d7"}</button>
                      </div>
                    ))}
                  </div>
                )}

                <h3 className="t">Everything you checked</h3>
                {checked.map((t) => {
                  const pos = top5.indexOf(t);
                  const col = FACTORS.find((f) => f.t === t)?.color || NAVY2;
                  const full = top5.length >= 5 && pos === -1;
                  return (
                    <button key={t} type="button" className="frow" onClick={() => rankFactor(t)}
                      disabled={full} style={{ borderColor: pos >= 0 ? GOLD : LINE,
                        opacity: full ? 0.5 : 1, cursor: full ? "not-allowed" : "pointer" }}>
                      {pos >= 0
                        ? <span className="fbadge">{pos + 1}</span>
                        : <span className="fbx" style={{ borderRadius: "50%", borderColor: LINE }} />}
                      <span className="ftx" style={{ fontWeight: pos >= 0 ? 600 : 400 }}>{t}</span>
                      <span style={{ width: 6, height: 6, borderRadius: "50%", background: col,
                        flex: "0 0 auto", marginTop: 6 }} />
                    </button>
                  );
                })}
              </>
            )}

            {prioStep === 2 && (
              <>
                <p className="k">Fit First Checklist · your result</p>
                <h2 className="t">Your priorities</h2>

                <div className="card" style={{ borderLeft: `3px solid ${GOLD}` }}>
                  {top5.map((t, i) => {
                    const d = DIMS.find((x) => x.key === dimOfFactor(t));
                    return (
                      <div key={t} style={{ display: "flex", gap: 10, alignItems: "flex-start",
                        padding: "9px 0", borderBottom: i < top5.length - 1 ? "1px solid #EDF0F5" : "none" }}>
                        <span className="fnum">{i + 1}</span>
                        <div style={{ flex: 1 }}>
                          <p style={{ fontSize: 14, lineHeight: 1.4, margin: "0 0 2px", fontWeight: 500 }}>{t}</p>
                          <p style={{ fontSize: 11, color: d.color, margin: 0, fontWeight: 600 }}>{d.name}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <h3 className="t">How your schools get scored</h3>
                <p className="n">
                  These weights come from where your top five landed. You never had to guess at them.
                </p>
                <div className="card">
                  {[...DIMS].sort((a, b) => weights[b.key] - weights[a.key]).map((d) => (
                    <div key={d.key} className="br" style={{ marginBottom: 8 }}>
                      <span className="bl" style={{ fontSize: 12.5 }}>{d.name.replace(" fit", "")}</span>
                      <span className="bt">
                        <span style={{ width: (weights[d.key] / 3) * 100 + "%", height: "100%",
                          display: "block", background: d.color }} />
                      </span>
                      <span style={{ fontSize: 11, flex: "0 0 74px", textAlign: "right", fontWeight: 600,
                        color: weights[d.key] === 3 ? d.color : MUTE }}>{WLABEL[weights[d.key]]}</span>
                    </div>
                  ))}
                  <p style={{ fontSize: 11.5, color: MUTE, margin: "11px 0 0", lineHeight: 1.5 }}>
                    Two or more of your top five in a dimension makes it Critical. One makes it
                    Important. Three or more checked without cracking the top five also makes it
                    Important.
                  </p>
                </div>

                {concentrated && (
                  <div className="fl">
                    <p style={{ fontSize: 13, fontWeight: 600, margin: "0 0 5px", color: FLAG }}>
                      Four of your five are {concentrated.name.toLowerCase()}
                    </p>
                    <p style={{ fontSize: 13, lineHeight: 1.55, margin: 0, color: MUTE }}>
                      A legitimate choice, but one category will decide almost everything. A school
                      could win your list while failing on cost or on whether you would be happy there.
                    </p>
                  </div>
                )}

                {hiddenPri.map((k) => {
                  const d = DIMS.find((x) => x.key === k);
                  return (
                    <div key={k} className="fl">
                      <p style={{ fontSize: 13, fontWeight: 600, margin: "0 0 5px", color: FLAG }}>
                        You checked {checkCounts[k]} {d.name.toLowerCase()} factors but ranked none of them
                      </p>
                      <p style={{ fontSize: 13, lineHeight: 1.55, margin: 0, color: MUTE }}>
                        Something you care about that much usually belongs in the top five. This is the
                        most common place students underrate cost — it is easier to name a dream
                        program than to say out loud that money will decide this.
                      </p>
                    </div>
                  );
                })}

                {blindSpots.map((k) => {
                  const d = DIMS.find((x) => x.key === k);
                  return (
                    <div key={k} className="fl">
                      <p style={{ fontSize: 13, fontWeight: 600, margin: "0 0 5px", color: FLAG }}>
                        Nothing you selected touches {d.name.toLowerCase()}
                      </p>
                      <p style={{ fontSize: 13, lineHeight: 1.55, margin: 0, color: MUTE }}>
                        It still gets scored, at the lowest weight. Worth another look — this is a
                        blind spot, not a preference.
                      </p>
                    </div>
                  );
                })}

                {!concentrated && hiddenPri.length === 0 && blindSpots.length === 0 && (
                  <div className="fl" style={{ borderLeftColor: GREEN }}>
                    <p style={{ fontSize: 13, fontWeight: 600, margin: "0 0 5px", color: GREEN }}>
                      Your priorities are spread across categories
                    </p>
                    <p style={{ fontSize: 13, lineHeight: 1.55, margin: 0, color: MUTE }}>
                      No single dimension dominates, and nothing you care about got left out.
                    </p>
                  </div>
                )}

                <p className="n" style={{ marginTop: 16 }}>
                  Your list re-ranks against these automatically. Come back and redo this any time —
                  most students' priorities shift between sophomore and senior year, and that shift is
                  worth noticing.
                </p>
              </>
            )}
          </div>
        )}

        {/* ---------- SCORE ---------- */}
        {view === "score" && cur && (
          <div>
            <p className="k">{cur.div}{cur.conf ? " · " + cur.conf : ""}</p>
            <h2 className="t">{cur.name}</h2>
            <p className="n">
              {cur.city}, {cur.state} · {nf(cur.enroll)} students · {cur.roster} on the{" "}
              {SPORTS[sport].toLowerCase()} roster
            </p>
            <div className="chips" style={{ marginBottom: 14 }}>
              {DIMS.map((d) => {
                const on = openDim === d.key;
                const done = d.items.filter((i) => typeof cur.scores[i.id] === "number").length;
                return (
                  <button key={d.key} type="button" className="chip" onClick={() => setOpenDim(d.key)}
                    style={{ background: on ? d.color : "#fff", color: on ? "#fff" : INK,
                      borderColor: on ? d.color : LINE, fontWeight: on ? 600 : 400, fontSize: 12 }}>
                    {d.name.replace(" fit", "")} {done}/4
                  </button>
                );
              })}
            </div>

            {DIMS.filter((d) => d.key === openDim).map((d) => (
              <div key={d.key}>
                {d.items.map((it) => {
                  const v = cur.scores[it.id];
                  const ctx = it.id === "t1"
                    ? `${cur.roster} athletes on this roster. Across your whole list the median is ${shape ? shape.medRoster : cur.roster}.`
                    : it.id === "p1"
                    ? `${nf(cur.enroll)} students, ${cur.pub ? "public" : "private"}${cur.res && cur.res !== "0" ? ", " + RES_BANDS.find((b) => b.key === cur.res).note.toLowerCase() : ""}. ${cur.athletes} athletes — ${cur.enroll ? Math.round((cur.athletes / cur.enroll) * 100) : 0}% of campus.`
                    : null;
                  return (
                    <div key={it.id} className="it"
                      style={it.id === INJURY ? { borderLeft: `3px solid ${GOLD}` } : undefined}>
                      {it.id === INJURY && (
                        <p style={{ fontSize: 10.5, fontWeight: 700, color: GOLD, margin: "0 0 4px" }}>
                          The question that matters most
                        </p>
                      )}
                      <p className="itt">{it.t}</p>
                      {ctx && <p className="ctx">{ctx}</p>}
                      <div className="opts">
                        {it.s.map((lab, i) => {
                          const val = i + 1, on = v === val;
                          return (
                            <button key={lab} type="button" className="opt"
                              onClick={() => setItem(cur.id, it.id, on ? undefined : val)}
                              style={{ background: on ? d.color : "#fff", color: on ? "#fff" : MUTE,
                                borderColor: on ? d.color : LINE, fontWeight: on ? 600 : 400 }}>{lab}</button>
                          );
                        })}
                      </div>
                      <button type="button" className="unk"
                        onClick={() => setItem(cur.id, it.id, v === "unknown" ? undefined : "unknown")}
                        style={{ background: v === "unknown" ? "#EEF1F6" : "#fff",
                          color: v === "unknown" ? INK : UNK,
                          borderStyle: v === "unknown" ? "solid" : "dashed",
                          fontWeight: v === "unknown" ? 600 : 400 }}>
                        I don't know this yet — add it to my research list
                      </button>
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        )}

        {/* ---------- LIST ---------- */}
        {view === "list" && (
          <div>
            <h2 className="t">My list</h2>
            {saved.length === 0 ? (
              <div className="empty">
                <p style={{ fontSize: 14.5, fontWeight: 600, margin: "0 0 6px" }}>Nothing on your list yet</p>
                <p className="n" style={{ margin: "0 0 14px" }}>
                  Find schools that sponsor your sport, then score the ones you're curious about.
                </p>
                <button type="button" className="btn" onClick={() => nav("browse")}>Find schools</button>
              </div>
            ) : (
              <>
                {shape && shape.n >= 3 && (
                  <div className="card" style={{ borderLeft: `3px solid ${GOLD}` }}>
                    <p style={{ fontSize: 11.5, fontWeight: 700, color: MUTE, margin: "0 0 6px" }}>
                      The shape of your list
                    </p>
                    <p style={{ fontSize: 13, lineHeight: 1.55, margin: 0, color: MUTE }}>
                      {shape.n} schools across {shape.states} state{shape.states === 1 ? "" : "s"}.{" "}
                      {DIV_GROUPS.filter((g) => shape.groups[g.key])
                        .map((g) => `${shape.groups[g.key]} ${g.label}`).join(", ")}. Median enrollment{" "}
                      {nf(shape.medEnroll)}.
                      {Object.keys(shape.groups).length === 1 &&
                        " Every school is at one level — worth adding at least one other before you narrow."}
                    </p>
                  </div>
                )}

                {!prioritiesSet && (
                  <div className="fl">
                    <p style={{ fontSize: 13, fontWeight: 600, margin: "0 0 5px", color: FLAG }}>
                      Everything is weighted evenly right now
                    </p>
                    <p style={{ fontSize: 13, lineHeight: 1.55, margin: "0 0 10px", color: MUTE }}>
                      Until you finish the Fit First Checklist, all five dimensions count the same.
                      That is rarely what a student actually means.
                    </p>
                    <button type="button" className="mini" onClick={() => nav("priorities")}>
                      Set my priorities
                    </button>
                  </div>
                )}

                <div className="card" style={{ display: "flex", justifyContent: "space-between",
                  alignItems: "center", gap: 9, flexWrap: "wrap" }}>
                  <span style={{ fontSize: 12.5, color: MUTE, flex: "1 1 140px", lineHeight: 1.4 }}>
                    {even ? "All five weighted evenly"
                      : prioritiesSet ? "Weighted by your Fit First priorities" : "Weighted evenly — no priorities set"}
                  </span>
                  <button type="button" className="mini" onClick={() => setEven(!even)}>
                    {even ? "Use my priorities" : "Weight evenly"}
                  </button>
                </div>

                {ranked.map((s) => {
                  const low = DIMS.filter((d) => { const a = dimAvg(s, d.key); return a !== null && a <= 2; });
                  return (
                    <div key={s.id} className="sch">
                      <div className="sh">
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <p className="sn">{s.name}</p>
                          <p style={{ fontSize: 11.5, color: MUTE, margin: 0, lineHeight: 1.45 }}>
                            {s.div} · {s.city}, {s.state}<br />
                            {nf(s.enroll)} students · {s.roster} on roster
                          </p>
                        </div>
                        <div>
                          <p className="ss" style={{ margin: 0, color: s.fit === null ? UNK : NAVY }}>
                            {s.fit === null ? "—" : s.fit + "%"}
                          </p>
                          {s.unk >= 5 && <p style={{ fontSize: 10, color: UNK, margin: "3px 0 0",
                            textAlign: "right" }}>provisional</p>}
                        </div>
                      </div>
                      <div className="bars">
                        {DIMS.map((d) => {
                          const a = dimAvg(s, d.key);
                          const p = a === null ? 0 : Math.round((a / 4) * 100);
                          return (
                            <div key={d.key} className="br">
                              <span className="bl">{d.name.replace(" fit", "")}</span>
                              <span className="bt">
                                <span style={{ width: p + "%", background: d.color, height: "100%", display: "block" }} />
                              </span>
                              <span className="bv">{a === null ? "—" : p + "%"}</span>
                            </div>
                          );
                        })}
                      </div>
                      <div className="st" style={{ background: "#FAFBFD" }}>
                        <strong>If I never played a game here:</strong>{" "}
                        {typeof s.scores[INJURY] === "number"
                          ? <span style={{ color: s.scores[INJURY] <= 2 ? FLAG : GREEN, fontWeight: 600 }}>
                              {DIMS[3].items.find((i) => i.id === INJURY).s[s.scores[INJURY] - 1]}</span>
                          : <span style={{ color: UNK }}>not answered yet</span>}
                      </div>
                      {low.length > 0 && s.fit !== null && s.fit >= 65 && (
                        <div className="st" style={{ color: FLAG }}>
                          Scores well overall, but {low.map((d) => d.name.toLowerCase()).join(" and ")}{" "}
                          {low.length === 1 ? "is" : "are"} weak. A high average can hide the thing
                          that ends a commitment in year two.
                        </div>
                      )}
                      {s.unk > 0 && <div className="st" style={{ color: MUTE }}>
                        {s.unk} question{s.unk === 1 ? "" : "s"} not answered yet.</div>}
                      <div className="act">
                        <button type="button" className="mini"
                          onClick={() => { setActive(s.id); setOpenDim("academic"); nav("score"); }}>
                          Score this school
                        </button>
                        <button type="button" className="mini" style={{ color: FLAG }}
                          onClick={() => setSaved(saved.filter((x) => x.id !== s.id))}>Remove</button>
                      </div>
                    </div>
                  );
                })}

                {!even && ranked.length >= 2 && ranked[0].fitEven !== null &&
                  ranked[0].id !== [...ranked].sort((a, b) => (b.fitEven ?? -1) - (a.fitEven ?? -1))[0].id && (
                  <div className="fl">
                    <p style={{ fontSize: 13, fontWeight: 600, margin: "0 0 4px", color: FLAG }}>
                      Your weighting is changing your top school
                    </p>
                    <p style={{ fontSize: 13, lineHeight: 1.5, margin: 0, color: MUTE }}>
                      Weighted evenly, your top school would be{" "}
                      {[...ranked].sort((a, b) => (b.fitEven ?? -1) - (a.fitEven ?? -1))[0].name}. Worth
                      sitting with before you decide.
                    </p>
                  </div>
                )}
              </>
            )}
          </div>
        )}

        {/* ---------- RESEARCH ---------- */}
        {view === "research" && (
          <div>
            <h2 className="t">What I still need to find out</h2>
            {totalUnk === 0 ? (
              <div className="empty">
                <p className="n" style={{ margin: 0 }}>
                  Nothing open. Anything you mark unknown shows up here as a question to bring to a
                  coach, a counselor, or your family.
                </p>
              </div>
            ) : (
              <>
                <p className="n">
                  {totalUnk} open question{totalUnk === 1 ? "" : "s"}. A school you have not
                  researched is not a school you can rank. Each one below tells you where the answer
                  actually lives — some are a search, some only a person can answer, and some
                  require you to do something.
                </p>
                {saved.map((s) => {
                  const u = unknowns(s);
                  if (!u.length) return null;
                  const byMode = { look: 0, ask: 0, go: 0 };
                  u.forEach((i) => { byMode[HOWTO[i.id]?.mode || "look"] += 1; });
                  return (
                    <div key={s.id} style={{ marginBottom: 22 }}>
                      <h3 className="t" style={{ marginTop: 0, marginBottom: 4 }}>{s.name}</h3>
                      <p style={{ fontSize: 11.5, color: MUTE, margin: "0 0 9px", lineHeight: 1.45 }}>
                        {u.length} open · {byMode.look} to look up, {byMode.ask} to ask someone,
                        {" "}{byMode.go} to go do
                      </p>

                      <div className="qlinks">
                        {[
                          ["Team page", `${s.name} athletics ${SPORTS[sport]} roster`],
                          ["Net price", `${s.name} net price calculator`],
                          ["Majors", `${s.name} majors and programs list`],
                          ["Visit", `${s.name} campus visit register`],
                        ].map(([lab, q]) => (
                          <a key={lab} className="qlink" href={SEARCH(q)}
                            target="_blank" rel="noopener noreferrer">{lab}</a>
                        ))}
                      </div>

                      {u.map((i) => {
                        const h = HOWTO[i.id];
                        const m = MODES[h?.mode || "look"];
                        return (
                          <div key={i.id} className="card"
                            style={{ borderLeft: `3px solid ${i.color}`, padding: "13px 13px 11px" }}>
                            <div style={{ display: "flex", justifyContent: "space-between",
                              alignItems: "baseline", gap: 8, marginBottom: 4 }}>
                              <span style={{ fontSize: 10.5, color: MUTE }}>{i.dimName}</span>
                              <span style={{ fontSize: 10, fontWeight: 700, color: "#fff",
                                background: m.color, padding: "2px 7px", borderRadius: 2,
                                whiteSpace: "nowrap" }}>{m.label}</span>
                            </div>
                            <p style={{ fontSize: 13.5, lineHeight: 1.45, margin: "0 0 8px",
                              fontWeight: 500 }}>{i.t}</p>
                            {h && (
                              <p style={{ fontSize: 12.5, lineHeight: 1.55, margin: "0 0 10px",
                                color: MUTE }}>{h.how}</p>
                            )}
                            <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                              {h?.q && (
                                <a className="qbtn" href={SEARCH(h.q(s))}
                                  target="_blank" rel="noopener noreferrer">Search this</a>
                              )}
                              {h?.site && (
                                <a className="qbtn" href={h.site[1]}
                                  target="_blank" rel="noopener noreferrer">{h.site[0]}</a>
                              )}
                              <button type="button" className="qbtn"
                                onClick={() => { setActive(s.id); setOpenDim(i.dim); nav("score"); }}>
                                I found the answer
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  );
                })}

                <div className="card" style={{ marginTop: 6 }}>
                  <p style={{ fontSize: 12, fontWeight: 700, color: MUTE, margin: "0 0 8px" }}>
                    General resources
                  </p>
                  <div className="qlinks">
                    {[
                      ["College Scorecard", "https://collegescorecard.ed.gov/"],
                      ["College Navigator", "https://nces.ed.gov/collegenavigator/"],
                      ["BigFuture", "https://bigfuture.collegeboard.org/"],
                      ["NCAA Eligibility Center", "https://web.ncaa.org/ecwr3/"],
                      ["Occupational Outlook", "https://www.bls.gov/ooh/"],
                    ].map(([lab, url]) => (
                      <a key={lab} className="qlink" href={url} target="_blank"
                        rel="noopener noreferrer">{lab}</a>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>
        )}
      </div>

      <div className="ft">
        <div className="fi">
          {view === "start" && (
            <button type="button" className="btn" style={{ flex: 1 }} disabled={sport === null}
              onClick={() => nav(prioritiesSet ? "browse" : "priorities")}>
              {sport === null ? "Choose a sport to continue"
                : prioritiesSet ? `Find ${SPORTS[sport].toLowerCase()} programs` : "Set my priorities first"}
            </button>
          )}
          {view === "browse" && (
            <>
              <button type="button" className="btn gh" onClick={() => nav("start")}>Change sport</button>
              <button type="button" className="btn" style={{ flex: 1 }} onClick={() => nav("list")}>
                My list{saved.length ? ` (${saved.length})` : ""}
              </button>
            </>
          )}
          {view === "score" && (
            <button type="button" className="btn" style={{ flex: 1 }} onClick={() => nav("list")}>Done for now</button>
          )}
          {view === "list" && saved.length > 0 && (
            <button type="button" className="btn" style={{ flex: 1 }} onClick={() => nav("browse")}>Find more schools</button>
          )}
          {view === "priorities" && (
            <>
              {prioStep > 0 && (
                <button type="button" className="btn gh" onClick={() => setPrioStep(prioStep - 1)}>Back</button>
              )}
              {prioStep < 2 ? (
                <button type="button" className="btn" style={{ flex: 1 }}
                  disabled={(prioStep === 0 && checked.length < 5) || (prioStep === 1 && top5.length < 5)}
                  onClick={() => { setPrioStep(prioStep + 1); window.scrollTo({ top: 0, behavior: "smooth" }); }}>
                  {prioStep === 0
                    ? (checked.length < 5 ? `Check ${5 - checked.length} more to continue` : "Narrow to five")
                    : (top5.length < 5 ? `Rank ${5 - top5.length} more` : "See my priorities")}
                </button>
              ) : (
                <>
                  <button type="button" className="btn gh"
                    onClick={() => { setTop5([]); setPrioStep(1); }}>Re-rank</button>
                  <button type="button" className="btn" style={{ flex: 1 }}
                    onClick={() => nav(saved.length ? "list" : "browse")}>
                    {saved.length ? "See my list" : "Now find schools"}
                  </button>
                </>
              )}
            </>
          )}
          {view === "research" && (
            <button type="button" className="btn" style={{ flex: 1 }} onClick={() => nav("list")}>Back to my list</button>
          )}
        </div>
      </div>
    </div>
  );
}
