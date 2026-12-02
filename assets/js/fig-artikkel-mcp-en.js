/* ============================================================
   vegardjorg.github.io · fig-artikkel-mcp-en.js
   Figures for the article "When the business system becomes a tool for the customer's AI" (English edition),
   drawn with fig-motor.js. The Norwegian edition has its own file, fig-artikkel-mcp.js, with the same drawings.
   Navy enforces, green is approved, amber is residual risk or a shared dependency, red is refusal and harm,
   grey is neutral or outside my control. Colour never carries the meaning alone.
   ============================================================ */
(function () {
  "use strict";
  var F = window.FIG, I = F.ikon, T = F.tekst;
  var L = { klasse: "fig-liten" };
  function liten(o) { var r = { klasse: "fig-liten" }; for (var k in o) r[k] = o[k]; return r; }
  function prikk(s, cx, cy, tone, rr) { return F.boks(s, cx - (rr || 9), cy - (rr || 9), 2 * (rr || 9), 2 * (rr || 9), "", { tone: tone, fyll: "solid", r: rr || 9 }); }

  /* ---------- 1. Samme fagsystem, ny tillitsgrense ---------- */
  F.FIGURER.grense = function (host, meta) {
    var c = F.celler(host, 2);
    // Venstre: den interne assistenten, alt innenfor fagsystemets kontroll
    var s = F.svg(c[0], { w: 340, h: 290, tittel: meta.tittel + ": internal AI assistant", desc: meta.desc });
    T(s, 170, 18, "Internal AI assistant", { fet: true, str: 17 });
    F.boks(s, 20, 42, 300, 236, "", { tone: "navy", fyll: "ingen", stiplet: true, r: 12 });
    F.boks(s, 90, 74, 160, 50, "Language model", { tone: "graa", stiplet: true });
    T(s, 170, 142, "model, region and retention\nchosen by the business system", L);
    F.pil(s, [[170, 168], [170, 196]], { tone: "navy", start: true });
    F.boks(s, 90, 198, 160, 46, "Business system", { tone: "navy", fyll: "solid" });
    T(s, 170, 264, "Business system's control", liten({ fet: true, tone: "navy" }));

    // Høyre: agenten står i kundens miljø, og bare inngangen er felles
    var r = F.svg(c[1], { w: 340, h: 290, tittel: "External AI agent", desc: "An external AI agent in the customer's environment, with the customer's model, vendor and memory, connects to the business system through the MCP entry point. The business system only controls who may ask and what goes out." });
    T(r, 170, 18, "External AI agent", { fet: true, str: 17 });
    F.boks(r, 20, 42, 300, 92, "", { tone: "rav", fyll: "ingen", stiplet: true, r: 12 });
    T(r, 170, 58, "Customer's environment", liten({ fet: true, tone: "rav" }));
    F.boks(r, 90, 68, 160, 38, "AI agent", { tone: "graa", stiplet: true });
    T(r, 170, 120, "customer's model, vendor and memory", L);
    F.boks(r, 20, 178, 300, 100, "", { tone: "navy", fyll: "ingen", stiplet: true, r: 12 });
    F.pil(r, [[170, 136], [170, 160]], { tone: "graa", start: true });
    var m = F.boks(r, 100, 162, 140, 32, "MCP entry point", { tone: "navy", fyll: "solid", str: 14 });
    F.pil(r, [[170, m.bunn], [170, 210]], { tone: "navy" });
    F.boks(r, 90, 212, 160, 38, "Business system", { tone: "navy", fyll: "solid" });
    T(r, 170, 264, "Business system's control", liten({ fet: true, tone: "navy" }));
  };

  /* ---------- 2. Leserett gir ikke rett til utlevering ---------- */
  F.FIGURER.leserett = function (host, meta) {
    var s = F.svg(host, { w: 480, h: 590, tittel: meta.tittel, desc: meta.desc, klasse: "fig-hoy" });
    // Effektiv tilgang er snittet av fire sett. Rammene er en forenkling av snittet.
    F.boks(s, 30, 6, 420, 244, "", { tone: "graa", fyll: "flate" });
    T(s, 240, 26, "The employee's permissions in the app", liten({ fet: true }));
    F.boks(s, 52, 40, 376, 200, "", { tone: "navy", fyll: "ingen" });
    T(s, 240, 58, "The organization's agent policy", L);
    F.boks(s, 74, 72, 332, 158, "", { tone: "navy", fyll: "ingen" });
    T(s, 240, 90, "The scope the employee approved", L);
    F.boks(s, 96, 104, 288, 116, "", { tone: "navy", fyll: "ingen" });
    T(s, 240, 122, "Restrictions on the employee", L);
    F.boks(s, 128, 140, 224, 64, "Effective access", { tone: "gronn", fyll: "solid", str: 17 });
    T(s, 240, 268, "recomputed on every call", L);
    F.pil(s, [[240, 282], [240, 306]], { tone: "navy" });
    var u = F.boks(s, 80, 308, 320, 60, "", { tone: "navy", fyll: "solid" });
    T(u.g, 240, 328, "Disclosure control", { fet: true });
    T(u.g, 240, 350, "may these fields leave the system?", L);
    F.pil(s, [[240, 370], [240, 394]], { tone: "navy" });
    // Konstruert eksempel: det brukeren kan lese, og det som faktisk går ut
    var k = F.boks(s, 40, 396, 400, 188, "", { tone: "graa", fyll: "flate" });
    T(k.g, 240, 416, "What the agent receives (constructed example)", liten({ fet: true }));
    [["Number of open tasks: 7", true], ["Status and due date, as a date", true], ["Responsible person", false],
     ["Description (free text)", false], ["The organization's own assessments", false]].forEach(function (rad, i) {
      var y = 446 + i * 28, g = F.g(s, rad[1] ? null : "fig-dempet");
      if (rad[1]) I.hake(g, 74, y, 18, "gronn"); else I.kryss(g, 74, y, 18, "rod");
      T(g, 94, y, rad[0], { anker: "start" });
    });
    T(s, 420, 516, "read in the app,\nnot sent out", liten({ anker: "end", tone: "rod" }));
  };

  /* ---------- 3. To token med ulikt skadepotensial ---------- */
  F.FIGURER.token = function (host, meta) {
    var c = F.celler(host, 2);
    // Venstre: plattformens innebygde token i forundersøkelsen
    var s = F.svg(c[0], { w: 320, h: 372, tittel: meta.tittel + ": the platform's built-in token", desc: meta.desc });
    T(s, 160, 18, "The platform's built-in token", { fet: true, str: 16 });
    T(s, 160, 40, "preliminary investigation", liten({ tone: "graa" }));
    var t = F.boks(s, 50, 58, 220, 46, "", { tone: "rod" });
    I.nokkel(s, 80, 81, 22, "rod");
    T(t.g, 176, 81, "Full login session", { fet: true });
    F.linje(s, [[80, 104], [80, 282]], { tone: "rod" });
    [["Business data over REST", "graa"], ["Read the email address", "rod"], ["Register a new 2FA method", "rod"], ["Change the password", "rod"]]
      .forEach(function (b, i) {
        var y = 124 + i * 46;
        F.pil(s, [[80, y + 17], [98, y + 17]], { tone: "rod" });
        F.boks(s, 100, y, 206, 34, b[0], { tone: b[1], fet: false, str: 14 });
      });
    T(s, 160, 352, "Leaked token: possible account takeover", liten({ fet: true, tone: "rod" }));

    // Høyre: det valgte, opake tokenet
    var r = F.svg(c[1], { w: 320, h: 372, tittel: "Dedicated opaque token", desc: "The chosen token is opaque, lives for 15 minutes and is bound to the resource. The MCP entry point looks up the connection on every call and only lets permitted tools through. The token does not work against the REST interface or the login service." });
    T(r, 160, 18, "Dedicated opaque token", { fet: true, str: 16 });
    T(r, 160, 40, "chosen solution", liten({ tone: "graa" }));
    var o = F.boks(r, 50, 58, 220, 46, "", { tone: "navy" });
    I.nokkel(r, 80, 81, 22, "navy");
    T(o.g, 176, 81, "Opaque token", { fet: true });
    T(r, 160, 120, "15 min · bound to the resource", L);
    F.pil(r, [[160, 132], [160, 154]], { tone: "navy" });
    F.boks(r, 50, 156, 220, 40, "MCP entry point", { tone: "navy", fyll: "solid" });
    T(r, 160, 212, "looks up the connection on every call", L);
    F.pil(r, [[160, 224], [160, 244]], { tone: "navy" });
    F.boks(r, 50, 246, 220, 36, "Permitted tools", { tone: "gronn", str: 14 });
    I.kryss(r, 62, 304, 16, "rod");
    T(r, 78, 304, "does not work against the REST interface", liten({ anker: "start" }));
    I.kryss(r, 62, 326, 16, "rod");
    T(r, 78, 326, "or the login service", liten({ anker: "start" }));
    T(r, 160, 352, "Leaked token: the tools, for up to 15 min", liten({ fet: true, tone: "navy" }));
  };

  /* ---------- 4. Lagene i databasen ---------- */
  F.FIGURER.databaselag = function (host, meta) {
    var s = F.svg(host, { w: 480, h: 700, tittel: meta.tittel, desc: meta.desc, klasse: "fig-hoy" });
    var a = F.boks(s, 140, 6, 200, 46, "", { tone: "graa", stiplet: true });
    T(a.g, 240, 22, "External AI agent", { fet: true });
    T(a.g, 240, 40, "opaque token", L);
    F.pil(s, [[240, 54], [240, 76]], { tone: "graa" });
    var p = F.boks(s, 80, 78, 320, 46, "", { tone: "navy" });
    T(p.g, 240, 94, "Proxy in the EU", { fet: true });
    T(p.g, 240, 112, "forwards five headers · shared secret", L);
    F.pil(s, [[240, 126], [240, 146]], { tone: "navy" });
    var f = F.boks(s, 80, 148, 320, 46, "", { tone: "navy" });
    T(f.g, 240, 164, "Server function (MCP)", { fet: true });
    T(f.g, 240, 182, "checks the secret · scans the response", L);
    F.pil(s, [[240, 196], [240, 226]], { tone: "navy" });
    // PostgreSQL
    F.boks(s, 10, 212, 460, 482, "", { tone: "navy", fyll: "ingen", stiplet: true, r: 12 });
    T(s, 26, 230, "PostgreSQL", liten({ anker: "start", fet: true, tone: "navy" }));
    var l = F.boks(s, 120, 228, 240, 46, "", { tone: "navy" });
    T(l.g, 240, 244, "Login role", { fet: true });
    T(l.g, 240, 262, "can only call the entry point", L);
    F.pil(s, [[240, 276], [240, 296]], { tone: "navy" });
    var e = F.boks(s, 50, 298, 380, 76, "", { tone: "navy", fyll: "solid" });
    T(e.g, 240, 316, "The entry point", { fet: true });
    T(e.g, 240, 348, "owner's privileges · tokens, switches, budget\nsets the identity context · field map · log", L);
    // Bare inngangen setter konteksten
    F.pil(s, [[390, 376], [390, 438]], { tone: "navy" });
    T(s, 398, 404, "sets", liten({ anker: "start", tone: "navy" }));
    var g = F.boks(s, 320, 440, 140, 118, "", { tone: "rav" });
    T(g.g, 390, 460, "Shared foundation", { fet: true, str: 14 });
    T(g.g, 390, 510, "identity\ncontext and\npermission\nfunctions", L);
    // Verktøyfunksjonen med to lag
    F.pil(s, [[161, 376], [161, 408]], { tone: "navy" });
    F.boks(s, 26, 410, 270, 180, "", { tone: "gronn" });
    T(s, 161, 428, "Tool function", { fet: true });
    T(s, 161, 448, "owner cannot bypass RLS", L);
    var x = F.boks(s, 42, 464, 238, 50, "", { tone: "navy", fyll: "flate" });
    T(x.g, 161, 480, "Explicit filter", { fet: true });
    T(x.g, 161, 499, "organization · profile · permission", L);
    var y = F.boks(s, 42, 526, 238, 50, "", { tone: "navy", fyll: "flate" });
    T(y.g, 161, 542, "RLS policy", { fet: true });
    T(y.g, 161, 561, "enforced on the table", L);
    F.linje(s, [[282, 489], [318, 489]], { tone: "rav", stiplet: true });
    F.linje(s, [[282, 551], [300, 551], [300, 530], [318, 530]], { tone: "rav", stiplet: true });
    // Tabellene
    F.pil(s, [[161, 592], [161, 612]], { tone: "navy" });
    F.boks(s, 26, 614, 140, 44, "Organization A", { tone: "gronn" });
    var b = F.g(s, "fig-dempet");
    F.boks(b, 176, 614, 134, 44, "Organization B", { tone: "graa" });
    F.boks(b, 320, 614, 134, 44, "Organization C", { tone: "graa" });
    T(s, 240, 676, "same tables, rows per organization", L);
  };

  /* ---------- 5. Hvert lag testes alene ---------- */
  F.FIGURER.testlag = function (host, meta) {
    var sc = [
      { id: "A", navn: "Both layers work", filter: true, rls: true, fot: "both layers stop it" },
      { id: "B", navn: "Filter sabotaged", filter: false, rls: true, fot: "RLS stops it alone" },
      { id: "C", navn: "RLS turned off", filter: true, rls: false, fot: "the filter stops it alone" }
    ];
    var c = F.celler(host, 3);
    sc.forEach(function (k, i) {
      var s = F.svg(c[i], { w: 220, h: 246,tittel: (i ? "" : meta.tittel + ": ") + "Scenario " + k.id + ", " + k.navn.toLowerCase(),
        desc: i ? "Explicit filter " + (k.filter ? "works" : "is a sabotaged copy") + ", RLS " + (k.rls ? "is on" : "is turned off") + ". Result: 0 rows from another organization, " + k.fot + "." : meta.desc });
      T(s, 110, 18, k.id + "  " + k.navn, { fet: true, str: 16 });
      [[k.filter, "Explicit filter", k.filter ? "works" : "sabotaged copy", 64], [k.rls, "RLS policy", k.rls ? "on" : "turned off", 118]].forEach(function (lag) {
        if (lag[0]) I.hake(s, 30, lag[3], 22, "gronn"); else I.kryss(s, 30, lag[3], 22, "rod");
        T(s, 50, lag[3] - 9, lag[1], { anker: "start" });
        T(s, 50, lag[3] + 11, lag[2], liten({ anker: "start", tone: lag[0] ? "gronn" : "rod" }));
      });
      F.pil(s, [[110, 146], [110, 170]], { tone: "navy" });
      var b = F.boks(s, 16, 172, 188, 66, "", { tone: "gronn" });
      T(b.g, 110, 193, "0 rows from another\norganization", liten({ fet: true }));
      T(b.g, 110, 224, k.fot, L);
    });
    // De to lagene deler et grunnlag, og det testes for seg
    var fot = document.createElement("div");
    fot.style.marginTop = "14px";
    host.appendChild(fot);
    F.tegn(fot, {
      bred: function (h) {
        var s = F.svg(h, { w: 640, h: 76, tittel: "Shared foundation tested separately", desc: "The identity context and the permission functions are tested separately: a missing context returns no rows, and a conflicting organization and profile are refused." });
        var b = F.boks(s, 4, 4, 632, 68, "", { tone: "rav" });
        T(b.g, 320, 24, "Shared foundation tested separately", { fet: true });
        T(b.g, 320, 50, "missing context returns no rows · conflicting organization and profile are refused", L);
      },
      smal: function (h) {
        var s = F.svg(h, { w: 340, h: 96, tittel: "Shared foundation tested separately", desc: "The identity context and the permission functions are tested separately: a missing context returns no rows, and a conflicting organization and profile are refused." });
        var b = F.boks(s, 4, 4, 332, 88, "", { tone: "rav" });
        T(b.g, 170, 24, "Shared foundation tested separately", { fet: true });
        T(b.g, 170, 62, "missing context returns no rows\nconflicting organization and profile are refused", L);
      }
    });
  };

  /* ---------- 6. Felt for felt ---------- */
  F.FIGURER.felt = function (host, meta) {
    var s = F.svg(host, { w: 480, h: 470, tittel: meta.tittel, desc: meta.desc, klasse: "fig-hoy" });
    var porter = [250, 300, 350, 400], ut = 452;
    T(s, 12, 22, "Class and field", liten({ anker: "start", fet: true }));
    porter.forEach(function (x, i) {
      F.boks(s, x - 5, 38, 10, 254, "", { tone: "navy", fyll: "solid", r: 3 });
      T(s, x, 22, String(i + 1), { fet: true, tone: "navy" });
    });
    T(s, ut, 22, "Out", { fet: true, tone: "gronn" });
    var rader = [["0", "Status: Open", 0], ["0", "Due: 14 March", 0], ["1", "Procedure name", 2], ["2", "Responsible: Person A", 2],
                 ["3", "Health information", 1], ["F", "Description (free text)", 1]];
    rader.forEach(function (rd, i) {
      var y = 60 + i * 44, stopp = rd[2], g = F.g(s, stopp ? "fig-dempet" : null);
      F.boks(s, 12, y - 12, 24, 24, rd[0], { tone: rd[0] === "0" ? "gronn" : rd[0] === "1" ? "navy" : "rod", str: 13 });
      T(g, 46, y, rd[1], { anker: "start", str: 14 });
      if (stopp) {
        F.linje(s, [[226, y], [porter[stopp - 1] - 12, y]], { tone: "graa" });
        I.kryss(s, porter[stopp - 1], y, 20, "rod");
      } else {
        F.pil(s, [[226, y], [ut - 14, y]], { tone: "gronn" });
        I.hake(s, ut, y, 20, "gronn");
      }
    });
    [["1", "Database catalog: class 3 and F cannot be registered"], ["2", "Tool projection: only what the organization's level allows"],
     ["3", "Field map in the entry point: anything not in the map is removed"], ["4", "Server function: output schema and scanner"]]
      .forEach(function (l, i) {
        var y = 322 + i * 24;
        T(s, 16, y, l[0], liten({ fet: true, tone: "navy" }));
        T(s, 32, y, l[1], liten({ anker: "start" }));
      });
    F.linje(s, [[12, 424], [468, 424]], { tone: "graa" });
    I.kryss(s, 22, 446, 18, "rod");
    T(s, 38, 446, "Scanner match, such as a national ID number: the whole response is rejected", liten({ anker: "start", tone: "rod" }));
  };

  /* ---------- 7. To tall over terskelen kan gi én person ---------- */
  F.FIGURER["sma-tall"] = function (host, meta) {
    var s = F.svg(host, { w: 480, h: 392, tittel: meta.tittel, desc: meta.desc, klasse: "fig-hoy" });
    T(s, 240, 14, "People with a reported incident so far this year (constructed)", L);
    [["Monday", 12, 16], ["Tuesday", 13, 252]].forEach(function (d) {
      var x0 = d[2];
      F.boks(s, x0, 32, 212, 196, "", { tone: "graa", fyll: "flate" });
      T(s, x0 + 106, 52, d[0], L);
      T(s, x0 + 106, 84, String(d[1]), { fet: true, str: 34 });
      for (var i = 0; i < d[1]; i++) {
        var cx = x0 + 46 + (i % 5) * 30, cy = 130 + Math.floor(i / 5) * 32, ny = i === 12;
        if (ny) F.boks(s, cx - 13, cy - 13, 26, 26, "", { tone: "rav", fyll: "ingen", r: 13 });
        prikk(s, cx, cy, ny ? "rav" : "navy");
      }
    });
    T(s, 240, 258, "13 − 12 = 1", { fet: true, str: 28, tone: "rav" });
    T(s, 240, 288, "Both numbers are above the threshold of 5", L);
    F.boks(s, 12, 318, 138, 50, "The difference:\none new person", { tone: "rav", str: 14 });
    T(s, 166, 343, "+", { fet: true, str: 22 });
    F.boks(s, 182, 318, 124, 50, "Duty roster", { tone: "graa", str: 14 });
    F.pil(s, [[308, 343], [330, 343]], { tone: "rav" });
    F.boks(s, 332, 318, 136, 50, "Can reveal\nwho it is", { tone: "rav", fyll: "solid", str: 14 });
  };

  /* ---------- 8. Tilbakekalling virker på neste kall ---------- */
  F.FIGURER.tilbakekalling = function (host, meta) {
    var s = F.svg(host, { w: 480, h: 300, tittel: meta.tittel, desc: meta.desc, klasse: "fig-hoy" });
    var x = 250;
    F.pil(s, [[16, 30], [466, 30]], { tone: "graa" });
    T(s, 466, 12, "time", liten({ anker: "end", tone: "graa" }));
    T(s, 130, 12, "Before", liten({ fet: true, tone: "graa" }));
    T(s, 360, 12, "After", liten({ fet: true, tone: "graa" }));
    F.linje(s, [[x, 40], [x, 262]], { tone: "rod", stiplet: true, bred: true });
    I.kryss(s, x, 30, 20, "rod");
    T(s, x, 282, "Revocation", liten({ fet: true, tone: "rod" }));
    // Svar som allerede er levert
    T(s, 16, 66, "Responses already delivered", liten({ fet: true, anker: "start" }));
    F.boks(s, 30, 80, 130, 22, "", { tone: "gronn", fyll: "solid", r: 4 });
    F.linje(s, [[160, 91], [466, 91]], { tone: "rav", stiplet: true });
    T(s, 262, 120, "may still exist\nwith the recipient", liten({ anker: "start", tone: "rav" }));
    // Kall som pågår
    T(s, 16, 152, "Call in progress", liten({ fet: true, anker: "start" }));
    F.boks(s, 170, 166, 150, 22, "", { tone: "rav", r: 4 });
    T(s, 330, 177, "completes", liten({ anker: "start", tone: "rav" }));
    // Nytt kall
    T(s, 16, 216, "New call", liten({ fet: true, anker: "start" }));
    F.boks(s, 300, 230, 40, 22, "", { tone: "rod", r: 4 });
    I.kryss(s, 354, 241, 18, "rod");
    T(s, 370, 241, "rejected", liten({ anker: "start", tone: "rod" }));
  };
})();
