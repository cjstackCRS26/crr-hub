/* Club or school settings for this build of the hub.
   The main CRR Hub leaves this empty. A club or school build sets, for example:
   window.CRR_CLUB = {
     org: "City SC Frederick",   // shown in Intent to Play
     type: "club",               // "club" or "school"
     form: "",                   // optional: a Google or Microsoft Form link (copy-and-paste route)
     send: ""                    // optional: a Google Apps Script web-app URL ending in /exec (direct send)
   };
   A link with ?org=… still overrides these. Keep this file when rebuilding a branded copy. */
window.CRR_CLUB = null;
