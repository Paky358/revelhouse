/* =========================================================
   🎱 BILIARDO — la fisica, le regole della palla 8 e il Bot (niente disegno: si prova anche con Node)
   Il panno è largo 1 e lungo 2 (unità = larghezza del panno, 1 unità ≈ 96,5 cm: un tavolo da 7 piedi).
   x verso destra, y verso il basso; la testa del tavolo (dove si apre) è in basso, il triangolo in alto.
   Le palle: 0 = la bianca, 1-7 piene, 8 la nera, 9-15 spezzate.
   Ogni palla ha la sua rotazione: scivola, poi rotola; il colpo sopra la fa seguire, quello sotto tornare indietro,
   l'effetto di lato cambia il rimbalzo sulle sponde. Il tiro si calcola UNA volta e diventa una «registrazione»
   (dove sta ogni palla, 30 volte al secondo): tutti i telefoni rivedono la stessa cosa.
   ========================================================= */
(function (G) {
  "use strict";

  // ---------- il tavolo ----------
  var R = 0.03;                        // raggio della palla (57 mm su 96,5 cm, un filo più grande: si vede meglio sul telefono)
  var CU = 0.034, LE = 0.052;          // spessore della sponda di gomma e del legno (per il disegno)
  // dove finisce la sponda accanto alle buche: d'angolo (bocca = BOCCA_A × √2) e di centro (bocca = 2 × BOCCA_C).
  // «normali» = d'angolo ~1,7 palle, di centro ~1,9; «strette» (da torneo) = ~1,55 e 1,7 palle.
  // 🕳️ (9 dic 2026, «Biliardo più difficile», proposta C scelta dal proprietario: «è troppo facile») buche più vere: tutta la buca (bocca,
  // buco e punto di mira) più piccola del 15%, sia le normali sia le strette (prima 0,084/0,066 e 0,0764/0,06: un tiro medio mirato bene
  // entrava 93 volte su 100). Studio: D:/SG-tavoli-prove/biliardo/STUDIO-TROPPO-FACILE.md
  var TAVOLI = { normali: { A: 0.0714, C: 0.0561 }, strette: { A: 0.0649, C: 0.051 } };
  var BOCCA_A = 0.084, BOCCA_C = 0.066, TAV = "";
  var LINEA = 1.5;                     // la linea di partenza (dietro si apre e si rimette la bianca dopo un fallo in apertura)
  var PUNTO = { x: 0.5, y: 0.5 };      // il punto del triangolo (dove sta la prima palla)
  // le buche: 0 alto sinistra, 1 alto destra, 2 centro sinistra, 3 centro destra, 4 basso sinistra, 5 basso destra.
  // r = il buco: la palla cade quando il suo centro ci entra (il nero disegnato è proprio questo). m = dove si mira (dentro la bocca)
  // le sponde: [inizio del naso, fine del naso, dietro (fine), dietro (inizio)]: il naso è la riga dove la palla rimbalza,
  // i due lati corti sono le ganasce che portano alla buca (la palla ci può «ballare» sopra e restare fuori)
  // SEG = i segmenti contro cui si rimbalza: per ogni sponda la ganascia, il naso, l'altra ganascia.
  // (Gli elenchi si riempiono di nuovo quando cambia il tavolo: chi li tiene li vede sempre aggiornati.)
  var BUCHE = [], SPONDE = [], SEG = [];
  function costruisci(A, C) {
    var sA = A / 0.084, sC = C / 0.066, c = CU;   // le buche strette: tutta la buca più piccola, nello stesso rapporto
    var bu = [
      { x: -0.014 * sA, y: -0.014 * sA, r: 0.056 * sA, m: [0.012 * sA, 0.012 * sA] }, { x: 1 + 0.014 * sA, y: -0.014 * sA, r: 0.056 * sA, m: [1 - 0.012 * sA, 0.012 * sA] },
      { x: -0.035 * sC, y: 1, r: 0.052 * sC, m: [-0.004 * sC, 1] }, { x: 1 + 0.035 * sC, y: 1, r: 0.052 * sC, m: [1 + 0.004 * sC, 1] },
      { x: -0.014 * sA, y: 2 + 0.014 * sA, r: 0.056 * sA, m: [0.012 * sA, 2 - 0.012 * sA] }, { x: 1 + 0.014 * sA, y: 2 + 0.014 * sA, r: 0.056 * sA, m: [1 - 0.012 * sA, 2 - 0.012 * sA] }
    ];
    var sp = [
      [[A, 0], [1 - A, 0], [1 - A + c * 0.7, -c], [A - c * 0.7, -c]],
      [[A, 2], [1 - A, 2], [1 - A + c * 0.7, 2 + c], [A - c * 0.7, 2 + c]],
      [[0, A], [0, 1 - C], [-c, 1 - C + c * 0.3], [-c, A - c * 0.7]],
      [[0, 1 + C], [0, 2 - A], [-c, 2 - A + c * 0.7], [-c, 1 + C - c * 0.3]],
      [[1, A], [1, 1 - C], [1 + c, 1 - C + c * 0.3], [1 + c, A - c * 0.7]],
      [[1, 1 + C], [1, 2 - A], [1 + c, 2 - A + c * 0.7], [1 + c, 1 + C - c * 0.3]]
    ];
    BUCHE.length = 0; bu.forEach(function (x) { BUCHE.push(x); });
    SPONDE.length = 0; sp.forEach(function (x) { SPONDE.push(x); });
    SEG.length = 0; SPONDE.forEach(function (q) { SEG.push([q[3], q[0]], [q[0], q[1]], [q[1], q[2]]); });
    BOCCA_A = A; BOCCA_C = C;
  }
  // il tavolo della partita: "normali" (di partenza) o "strette". Torna true se è cambiato (allora si ridisegna)
  function usaTavolo(t) {
    t = t === "strette" ? "strette" : "normali";
    if (t === TAV) return false;
    TAV = t; costruisci(TAVOLI[t].A, TAVOLI[t].C); return true;
  }
  function tavoloOra() { return TAV; }
  usaTavolo("normali");

  // ---------- la fisica (unità del tavolo, secondi) ----------
  var GR = 10.17;                      // la gravità (9,81 m/s² in unità del tavolo)
  var A_SCIVOLA = 0.13 * GR;           // attrito quando la palla scivola sul panno
  var A_ROTOLA = 0.018 * GR;           // quando rotola (il panno da biliardo è veloce)
  var A_GIRA = 14;                     // quanto rallenta l'effetto di lato (rad/s²)
  var E_PALLE = 0.95, MU_SPONDA = 0.35;
  var V_MAX = 9.2;                     // la bianca a tutta forza (un'apertura forte, circa 8 m/s)
  var EFF_MAX = 0.5;                   // fin dove si può colpire la bianca (oltre, la stecca scivola)
  var FPS = 30, DT_BASE = 1 / 240, DUR_MAX = 20;

  function eNaso(vn) { return 0.82 - 0.03 * Math.min(4, vn); }   // la sponda restituisce meno se la palla arriva forte
  function velocita(p) { p = Math.max(0, Math.min(1, +p || 0)); return V_MAX * (0.03 + 0.97 * Math.pow(p, 1.6)); }

  // lo stato delle palle: posizioni e chi è ancora sul tavolo (le velocità servono solo durante il tiro)
  function vuoto() {
    var s = { x: [], y: [], on: [] };
    for (var i = 0; i < 16; i++) { s.x.push(0); s.y.push(0); s.on.push(false); }
    return s;
  }
  function copiaB(b) { return { x: b.x.slice(), y: b.y.slice(), on: b.on.slice() }; }
  // il triangolo: la 1 davanti sul punto, la nera al centro della terza fila, una piena e una spezzata negli angoli dietro.
  // Le altre a caso (col seme: uguale su tutti i telefoni)
  function triangolo(seme) {
    var rnd = semeRnd(seme || 1), resto = [2, 3, 4, 5, 6, 7, 9, 10, 11, 12, 13, 14, 15];
    for (var i = resto.length - 1; i > 0; i--) { var j = Math.floor(rnd() * (i + 1)), t = resto[i]; resto[i] = resto[j]; resto[j] = t; }
    // gli angoli dietro: una piena e una spezzata (prese dal mescolato)
    var pieneR = resto.filter(function (n) { return n < 8; }), righeR = resto.filter(function (n) { return n > 8; });
    var angA = pieneR[0], angB = righeR[0];
    if (rnd() < 0.5) { var tt = angA; angA = angB; angB = tt; }
    var altri = resto.filter(function (n) { return n !== pieneR[0] && n !== righeR[0]; });
    var file = [[1], [altri[0], altri[1]], [altri[2], 8, altri[3]], [altri[4], altri[5], altri[6], altri[7]], [angA, altri[8], altri[9], altri[10], angB]];
    var b = vuoto(), passo = 2 * R + 0.00008;
    file.forEach(function (riga, k) {
      riga.forEach(function (n, i) { b.x[n] = PUNTO.x + (i - k / 2) * passo; b.y[n] = PUNTO.y - k * passo * Math.sqrt(3) / 2; b.on[n] = true; });
    });
    b.x[0] = 0.5; b.y[0] = 1.62; b.on[0] = true;
    return b;
  }
  // la palla 9: il rombo (1-2-3-2-1) con la 1 davanti sul punto e la 9 al centro; la palla 10: il triangolo di 4 file
  // con la 1 davanti e la 10 al centro della terza fila. Le altre a caso (col seme)
  function rombo(gioco, seme) {
    var N = gioco === "10" ? 10 : 9, rnd = semeRnd(seme || 1), resto = [];
    for (var n = 2; n < N; n++) resto.push(n);
    for (var i = resto.length - 1; i > 0; i--) { var j = Math.floor(rnd() * (i + 1)), t = resto[i]; resto[i] = resto[j]; resto[j] = t; }
    var file = N === 9 ? [[1], [resto[0], resto[1]], [resto[2], 9, resto[3]], [resto[4], resto[5]], [resto[6]]]
      : [[1], [resto[0], resto[1]], [resto[2], 10, resto[3]], [resto[4], resto[5], resto[6], resto[7]]];
    var b = vuoto(), passo = 2 * R + 0.00008;
    file.forEach(function (riga, k) {
      riga.forEach(function (n, i) { b.x[n] = PUNTO.x + (i - (riga.length - 1) / 2) * passo; b.y[n] = PUNTO.y - k * passo * Math.sqrt(3) / 2; b.on[n] = true; });
    });
    b.x[0] = 0.5; b.y[0] = 1.62; b.on[0] = true;
    return b;
  }
  function rack(reg, seme) { var g = reg && reg.gioco; return g === "9" || g === "10" ? rombo(g, seme) : triangolo(seme); }
  function semeRnd(s) { s = (Math.abs(Math.floor(s)) % 2147483646) + 1; return function () { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; }

  // ---- la registrazione: 4 lettere per punto (x e y a passi di 1/1500 di panno) ----
  var LET = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_", QX = 1500, NX = 1800, NY = 3300;
  function codPunto(x, y) {
    var a = Math.max(0, Math.min(NX - 1, Math.round((x + 0.1) * QX))), b = Math.max(0, Math.min(NY - 1, Math.round((y + 0.1) * QX)));
    var v = a * NY + b;
    return LET[(v >> 18) & 63] + LET[(v >> 12) & 63] + LET[(v >> 6) & 63] + LET[v & 63];
  }
  function decPunto(s, k) {
    var v = (LET.indexOf(s[k]) << 18) | (LET.indexOf(s[k + 1]) << 12) | (LET.indexOf(s[k + 2]) << 6) | LET.indexOf(s[k + 3]);
    var a = Math.floor(v / NY), b = v - a * NY;
    return [a / QX - 0.1, b / QX - 0.1];
  }
  function codStato(b) { var s = ""; for (var i = 0; i < 16; i++) s += b.on[i] ? codPunto(b.x[i], b.y[i]) : "...."; return s; }
  function decStato(s) {
    var b = vuoto(); if (typeof s !== "string" || s.length < 64) return null;
    for (var i = 0; i < 16; i++) { if (s[i * 4] === ".") continue; var p = decPunto(s, i * 4); b.x[i] = p[0]; b.y[i] = p[1]; b.on[i] = true; }
    return b;
  }

  // =========================================================
  //  IL TIRO: dalla bianca colpita fino a quando tutto è fermo
  //  colpo = { a: angolo (radianti, 0 = verso destra), p: forza 0-1, ex: effetto di lato (+ = a destra), ey: (+ = sopra) }
  //  opz.reg = true: fa anche la registrazione (per animarla); se no solo il risultato (il Bot ne prova tanti)
  //  torna { b: palle alla fine, ev: [[tipo, fotogramma, i, j, forza]], fr: fotogrammi, tr: { palla: [primo fotogramma, punti] }, dur }
  //  ev: "b" palla contro palla (i, j), "c" sponda (i), "p" buca (i, buca)
  // =========================================================
  function simula(b0, colpo, opz) {
    opz = opz || {};
    var x = b0.x.slice(), y = b0.y.slice(), on = b0.on.slice(), n = 16, i, j;
    var vx = [], vy = [], wx = [], wy = [], wz = [], mosso = [];
    for (i = 0; i < n; i++) { vx.push(0); vy.push(0); wx.push(0); wy.push(0); wz.push(0); mosso.push(false); }
    // la stecca colpisce la bianca
    var v0 = velocita(colpo.p), dx = Math.cos(colpo.a), dy = Math.sin(colpo.a);
    var ex = Math.max(-EFF_MAX, Math.min(EFF_MAX, +colpo.ex || 0)), ey = Math.max(-EFF_MAX, Math.min(EFF_MAX, +colpo.ey || 0));
    var l = Math.hypot(ex, ey); if (l > EFF_MAX) { ex *= EFF_MAX / l; ey *= EFF_MAX / l; }
    vx[0] = dx * v0; vy[0] = dy * v0;
    wx[0] = 2.5 * v0 / R * ey * dy; wy[0] = -2.5 * v0 / R * ey * dx;   // sopra = rotola in avanti, sotto = all'indietro
    wz[0] = -2.5 * v0 / R * ex;                                       // a destra: rimbalza a destra sulle sponde
    mosso[0] = true;
    var ev = [], tr = {}, fr = 0, t = 0, reg = !!opz.reg, prossimo = 0;
    if (reg) { tr[0] = [0, codPunto(x[0], y[0])]; }
    function segna(k) { if (reg && !tr[k] && on[k]) tr[k] = [fr, codPunto(x[k], y[k])]; }
    function muove(k) {
      if (!on[k]) return false;
      return vx[k] || vy[k] || Math.abs(vx[k] + R * wy[k]) > 1e-9 || Math.abs(vy[k] - R * wx[k]) > 1e-9;
    }
    var finito = false, passoFr = 1 / FPS;
    while (!finito && t < DUR_MAX) {
      // quanti passettini in questo 1/240 di secondo: la palla più veloce non fa mai più di un quarto di raggio per volta
      var vm = 0;
      for (i = 0; i < n; i++) if (on[i]) { var sp = vx[i] * vx[i] + vy[i] * vy[i]; if (sp > vm) vm = sp; }
      vm = Math.sqrt(vm);
      var sub = Math.max(1, Math.ceil(vm * DT_BASE / (0.25 * R))), dt = DT_BASE / sub;
      for (var s = 0; s < sub; s++) {
        // 1) il panno: attrito, rotolamento, effetto
        for (i = 0; i < n; i++) {
          if (!on[i]) continue;
          var ux = vx[i] + R * wy[i], uy = vy[i] - R * wx[i], u = Math.hypot(ux, uy);
          if (u > 1e-4) {   // scivola
            var du = 3.5 * A_SCIVOLA * dt;
            if (u <= du) {  // si mette a rotolare: velocità che conserva la rotazione intorno al punto di contatto
              vx[i] -= ux / 3.5; vy[i] -= uy / 3.5; wx[i] = vy[i] / R; wy[i] = -vx[i] / R;
            } else {
              var kx = ux / u, ky = uy / u, a = A_SCIVOLA * dt;
              vx[i] -= kx * a; vy[i] -= ky * a;
              wx[i] += 2.5 * a * ky / R; wy[i] -= 2.5 * a * kx / R;
            }
          } else {          // rotola
            var v = Math.hypot(vx[i], vy[i]);
            if (v > 0) {
              var v2 = v - A_ROTOLA * dt * (v < 0.06 ? 2.2 : 1);   // (alla fine si ferma un po' più deciso)
              if (v2 <= 0.0015) { vx[i] = 0; vy[i] = 0; } else { vx[i] *= v2 / v; vy[i] *= v2 / v; }
            }
            wx[i] = vy[i] / R; wy[i] = -vx[i] / R;
          }
          if (wz[i]) { var dz = A_GIRA * dt; wz[i] = Math.abs(wz[i]) <= dz ? 0 : wz[i] - dz * Math.sign(wz[i]); }
          if (!vx[i] && !vy[i] && Math.hypot(wx[i], wy[i]) * R < 1e-4) { wx[i] = 0; wy[i] = 0; wz[i] = 0; }
          x[i] += vx[i] * dt; y[i] += vy[i] * dt;
        }
        // 2) palla contro palla (urto quasi elastico, senza attrito: la rotazione resta, per questo la bianca segue o torna)
        for (i = 0; i < n; i++) {
          if (!on[i]) continue;
          for (j = i + 1; j < n; j++) {
            if (!on[j]) continue;
            var ddx = x[j] - x[i], ddy = y[j] - y[i], d2 = ddx * ddx + ddy * ddy;
            if (d2 >= 4 * R * R || d2 === 0) continue;
            var d = Math.sqrt(d2), nx = ddx / d, ny = ddy / d;
            var rel = (vx[i] - vx[j]) * nx + (vy[i] - vy[j]) * ny;
            var sopra = 2 * R - d;   // si toccano: si staccano un poco
            x[i] -= nx * sopra / 2; y[i] -= ny * sopra / 2; x[j] += nx * sopra / 2; y[j] += ny * sopra / 2;
            if (rel <= 0) continue;
            var J = (1 + E_PALLE) / 2 * rel;
            vx[i] -= J * nx; vy[i] -= J * ny; vx[j] += J * nx; vy[j] += J * ny;
            if (!mosso[j]) { mosso[j] = true; segna(j); }
            if (!mosso[i]) { mosso[i] = true; segna(i); }
            ev.push(["b", fr, i, j, rel]);
          }
        }
        // 3) sponde e ganasce
        for (i = 0; i < n; i++) {
          if (!on[i]) continue;
          if (x[i] > R + 0.0001 && x[i] < 1 - R - 0.0001 && y[i] > R + 0.0001 && y[i] < 2 - R - 0.0001) continue;   // lontana dai bordi
          for (var k = 0; k < SEG.length; k++) {
            var A0 = SEG[k][0], A1 = SEG[k][1], sx = A1[0] - A0[0], sy = A1[1] - A0[1];
            var tt = ((x[i] - A0[0]) * sx + (y[i] - A0[1]) * sy) / (sx * sx + sy * sy); tt = tt < 0 ? 0 : tt > 1 ? 1 : tt;
            var px = A0[0] + sx * tt, py = A0[1] + sy * tt, qx = x[i] - px, qy = y[i] - py, q2 = qx * qx + qy * qy;
            if (q2 >= R * R || q2 === 0) continue;
            var qd = Math.sqrt(q2), mx = qx / qd, my = qy / qd;
            x[i] += mx * (R - qd); y[i] += my * (R - qd);
            var vn = vx[i] * mx + vy[i] * my;
            if (vn >= 0) continue;
            var e = eNaso(-vn), tx = -my, ty = mx;
            // il rotolamento di prima (in parte si capovolge: il naso della sponda è un po' più alto del centro della palla)
            var rx = -R * wy[i], ry = R * wx[i], rn = rx * mx + ry * my, rt = rx * tx + ry * ty;
            var slip = vx[i] * tx + vy[i] * ty - R * wz[i], Jn = (1 + e) * -vn;
            var Jt = -Math.sign(slip) * Math.min(MU_SPONDA * Jn, Math.abs(slip) / 3.5);
            vx[i] += Jn * mx + Jt * tx; vy[i] += Jn * my + Jt * ty; wz[i] -= 2.5 * Jt / R;
            rn = -0.3 * rn;
            var nrx = rn * mx + rt * tx, nry = rn * my + rt * ty; wy[i] = -nrx / R; wx[i] = nry / R;
            if (!mosso[i]) { mosso[i] = true; segna(i); }
            ev.push(["c", fr, i, 0, -vn]);
          }
        }
        // 4) le buche
        for (i = 0; i < n; i++) {
          if (!on[i]) continue;
          for (var h = 0; h < 6; h++) {
            var B = BUCHE[h], bx = x[i] - B.x, by = y[i] - B.y;
            if (bx * bx + by * by < B.r * B.r) { finisce(i, h); break; }
          }
          // (per sicurezza: una palla che fosse scappata dal tavolo va nella buca più vicina)
          if (on[i] && (x[i] < -0.07 || x[i] > 1.07 || y[i] < -0.07 || y[i] > 2.07)) finisce(i, piuVicina(x[i], y[i]));
        }
        t += dt;
      }
      // un fotogramma della registrazione ogni 1/30 di secondo
      if (t + 1e-9 >= prossimo + passoFr) {
        prossimo += passoFr; fr++;
        if (reg) for (i = 0; i < n; i++) if (tr[i] && on[i]) tr[i][1] += codPunto(x[i], y[i]);
      }
      finito = true;
      for (i = 0; i < n; i++) if (muove(i)) { finito = false; break; }
    }
    function finisce(k, buca) {
      if (reg && tr[k]) tr[k][1] += codPunto(x[k], y[k]);
      on[k] = false; vx[k] = vy[k] = wx[k] = wy[k] = wz[k] = 0;
      if (!mosso[k]) mosso[k] = true;
      ev.push(["p", fr, k, buca, 0]);
    }
    // la registrazione: via i punti uguali in fondo (la palla ferma)
    if (reg) for (var kk in tr) {
      var st = tr[kk][1];
      while (st.length >= 8 && st.slice(-4) === st.slice(-8, -4)) st = st.slice(0, -4);
      tr[kk][1] = st;
    }
    var fine = { x: x, y: y, on: on };
    for (i = 0; i < n; i++) if (!on[i]) { fine.x[i] = 0; fine.y[i] = 0; }
    return { b: fine, ev: ev, fr: fr + 1, tr: tr, dur: t };
  }
  function piuVicina(px, py) {
    var best = 0, bd = 1e9;
    BUCHE.forEach(function (B, k) { var d = Math.hypot(px - B.x, py - B.y); if (d < bd) { bd = d; best = k; } });
    return best;
  }

  // ---- la registrazione in breve, per il telefono degli altri: { s0: stato di partenza, tr, ev, fr } ----
  // (le posizioni di ogni palla che si muove, fotogramma per fotogramma; dove non c'è più punto, la palla è ferma o in buca)
  function posizioniAl(rec, f, b0) {   // le posizioni al fotogramma f (anche con la virgola: in mezzo si va dritti)
    var out = { x: b0.x.slice(), y: b0.y.slice(), on: b0.on.slice(), giu: {} };
    for (var k in rec.tr) {
      var i = +k, f0 = rec.tr[k][0], s = rec.tr[k][1], np = s.length / 4, rel = f - f0;
      if (rel < 0) continue;
      var a = Math.min(np - 1, Math.floor(rel)), c = Math.min(np - 1, a + 1), w = Math.min(1, rel - a);
      var p0 = decPunto(s, a * 4), p1 = decPunto(s, c * 4);
      out.x[i] = p0[0] + (p1[0] - p0[0]) * w; out.y[i] = p0[1] + (p1[1] - p0[1]) * w;
    }
    (rec.ev || []).forEach(function (e) { if (e[0] === "p" && e[1] <= f) { out.on[e[2]] = false; out.giu[e[2]] = { buca: e[3], da: f - e[1] }; } });
    return out;
  }

  // =========================================================
  //  LA MIRA: dove va la bianca, la palla fantasma, dove vanno le palle dopo il colpo (solo geometria, per le linee)
  // =========================================================
  function mira(b, cx, cy, a) {
    var dx = Math.cos(a), dy = Math.sin(a), best = 1e9, palla = -1;
    for (var i = 1; i < 16; i++) {
      if (!b.on[i]) continue;
      var fx = cx - b.x[i], fy = cy - b.y[i], bb = fx * dx + fy * dy, cc = fx * fx + fy * fy - 4 * R * R, dis = bb * bb - cc;
      if (dis > 0) { var t = -bb - Math.sqrt(dis); if (t > 0 && t < best) { best = t; palla = i; } }
    }
    var sp = sponda(cx, cy, dx, dy);
    if (palla < 0 || sp.t < best) return { palla: -1, gx: cx + dx * sp.t, gy: cy + dy * sp.t, t: sp.t, sponda: sp };
    var gx = cx + dx * best, gy = cy + dy * best, ox = b.x[palla] - gx, oy = b.y[palla] - gy, ol = Math.hypot(ox, oy);
    ox /= ol; oy /= ol;
    var px = -oy, py = ox; if (px * dx + py * dy < 0) { px = -px; py = -py; }
    var cosT = Math.abs(ox * dx + oy * dy);
    return { palla: palla, gx: gx, gy: gy, t: best, ox: ox, oy: oy, px: px, py: py, taglio: Math.sqrt(Math.max(0, 1 - cosT * cosT)), pieno: cosT };
  }
  // fin dove arriva un raggio prima del naso di una sponda (per una palla: R dal bordo)
  function sponda(cx, cy, dx, dy) {
    var tt = [];
    if (dx > 1e-9) tt.push((1 - R - cx) / dx); if (dx < -1e-9) tt.push((R - cx) / dx);
    if (dy > 1e-9) tt.push((2 - R - cy) / dy); if (dy < -1e-9) tt.push((R - cy) / dy);
    var t = Math.max(0, Math.min.apply(null, tt.length ? tt : [0]));
    return { t: t, x: cx + dx * t, y: cy + dy * t };
  }
  // la strada di una palla fino alla sponda o a una buca (per la linea «lunga»)
  function strada(b, palla, sx, sy, dx, dy) {
    var sp = sponda(sx, sy, dx, dy), ex = sp.x, ey = sp.y, buca = -1;
    for (var k = 0; k < 6; k++) {
      var B = BUCHE[k], fx = sx - B.x, fy = sy - B.y, bb = fx * dx + fy * dy, cc = fx * fx + fy * fy - B.r * B.r, dis = bb * bb - cc;
      if (dis > 0) { var t = -bb - Math.sqrt(dis); if (t > -0.01 && t < sp.t + 0.08) { ex = sx + dx * Math.max(0, t); ey = sy + dy * Math.max(0, t); buca = k; sp.t = t; } }
    }
    return { x: ex, y: ey, buca: buca };
  }

  // la bianca si può mettere qui? (palla in mano: ovunque o dietro la linea)
  function postoBuono(b, px, py, dove) {
    if (px < R + 0.002 || px > 1 - R - 0.002 || py < R + 0.002 || py > 2 - R - 0.002) return false;
    if (dove === "linea" && py < LINEA + 0.002) return false;
    for (var i = 1; i < 16; i++) if (b.on[i] && Math.hypot(b.x[i] - px, b.y[i] - py) < 2 * R + 0.002) return false;
    for (var k = 0; k < 6; k++) if (Math.hypot(BUCHE[k].x - px, BUCHE[k].y - py) < BUCHE[k].r + R * 0.6) return false;
    return true;
  }
  // il posto buono più vicino a quello voluto (per il dito che trascina e per rimettere le palle)
  function postoVicino(b, px, py, dove) {
    px = Math.max(R + 0.003, Math.min(1 - R - 0.003, px)); py = Math.max((dove === "linea" ? LINEA + 0.003 : R + 0.003), Math.min(2 - R - 0.003, py));
    if (postoBuono(b, px, py, dove)) return [px, py];
    for (var rr = 0.01; rr < 0.6; rr += 0.01) for (var a = 0; a < 24; a++) {
      var qx = px + Math.cos(a * Math.PI / 12) * rr, qy = py + Math.sin(a * Math.PI / 12) * rr;
      if (postoBuono(b, qx, qy, dove)) return [qx, qy];
    }
    return [0.5, 1.6];
  }
  // una palla sul punto del triangolo (se è occupato, un po' più su, verso la sponda di fondo):
  // la nera in apertura, la 9 o la 10 che entrano e non valgono
  function rimettiSulPunto(b, n) {
    b.on[n] = true;
    for (var d = 0; d < 0.45; d += 0.004) {
      var py = PUNTO.y - d, ok = true;
      for (var i = 0; i < 16; i++) if (i !== n && b.on[i] && Math.hypot(b.x[i] - PUNTO.x, b.y[i] - py) < 2 * R + 0.001) { ok = false; break; }
      if (ok) { b.x[n] = PUNTO.x; b.y[n] = py; return; }
    }
    var p = postoVicino(b, PUNTO.x, PUNTO.y + 0.1, "ovunque"); b.x[n] = p[0]; b.y[n] = p[1];
  }
  function rimettiNera(b) { rimettiSulPunto(b, 8); }

  // =========================================================
  //  LE REGOLE: palla 8 (ufficiale come la federazione mondiale, da bar, all'inglese), palla 9, palla 10. Rese semplici
  // =========================================================
  // reg = { gioco: "8" | "9" | "10", stile: "ufficiale" | "bar" | "inglese" (solo palla 8), buche: "normali" | "strette",
  //         nera: "chiamata" | "libera", sponda: true/false, partite: 1 | 3, linea, tempo }
  function regoleDa(imp) {
    imp = imp || {};
    var gioco = String(imp.gioco) === "9" || String(imp.gioco) === "10" ? String(imp.gioco) : "8";
    var stile = gioco === "8" && (imp.stile === "bar" || imp.stile === "inglese") ? imp.stile : "ufficiale";
    var r = { gioco: gioco, stile: stile, buche: imp.buche === "strette" ? "strette" : "normali",
      nera: imp.nera === "libera" ? "libera" : "chiamata", sponda: imp.sponda !== false, partite: +imp.partite === 3 ? 3 : 1,
      linea: imp.linea === "lunga" || imp.linea === "corta" ? imp.linea : "normale", tempo: [0, 30, 45, 60].indexOf(+imp.tempo) >= 0 ? +imp.tempo : 45 };
    if (stile === "bar") { r.nera = "libera"; r.sponda = false; }   // al bar: la nera in qualsiasi buca, niente regola della sponda
    if (stile === "inglese") r.sponda = false;                       // all'inglese: niente regola della sponda
    return r;
  }
  function giocoDi(P) { var g = P && P.reg && P.reg.gioco; return g === "9" || g === "10" ? g : "8"; }
  function stileDi(P) { var s = P && P.reg && P.reg.stile; return giocoDi(P) === "8" && (s === "bar" || s === "inglese") ? s : "ufficiale"; }
  function ultimaDi(P) { var g = giocoDi(P); return g === "10" ? 10 : g === "9" ? 9 : 8; }   // la palla che fa vincere
  var PIENE = [1, 2, 3, 4, 5, 6, 7], RIGHE = [9, 10, 11, 12, 13, 14, 15];
  function gruppo(g) { return g === "p" ? PIENE : g === "s" ? RIGHE : []; }
  function nomeGruppo(g) { return g === "p" ? "piene" : g === "s" ? "spezzate" : ""; }
  function piuBassa(b) { for (var n = 1; n < 16; n++) if (b.on[n]) return n; return 0; }
  function nuovaPartita(reg, apre, seme) {
    return { b: rack(reg, seme), turno: apre, apre: apre, gruppi: [null, null], mano: "linea", apertura: true, fase: "gioco", vincitore: null, motivo: "",
      n: 0, msg: { k: 0, testo: "", tipo: "" }, vinte: [0, 0], partitaN: 1, reg: reg, seme: seme || 1, stat: [statVuota(), statVuota()], colpo: null, tiri: 1, libero: false };
  }
  function statVuota() { return { imbucate: 0, sponde: 0, combo: 0, falli: 0, serie: 0, serieMax: 0, aperturaDentro: 0 }; }
  // palla 8: le palle che ha da imbucare (il suo gruppo; col tavolo aperto tutte tranne la nera; finite le sue, la nera)
  function mie(P, q) {
    var g = P.gruppi[q];
    if (!g) return [1, 2, 3, 4, 5, 6, 7, 9, 10, 11, 12, 13, 14, 15].filter(function (n) { return P.b.on[n]; });
    var r = gruppo(g).filter(function (n) { return P.b.on[n]; });
    return r.length ? r : [8];
  }
  // le palle che si possono colpire per prime (prima del tiro)
  function legali(P, q) {
    if (giocoDi(P) !== "8") { var low = piuBassa(P.b); return low ? [low] : []; }   // palla 9 e 10: sempre la più bassa (anche in apertura)
    if (P.apertura) return null;   // in apertura qualunque
    if (P.libero) { var tutte = []; for (var n = 1; n < 16; n++) if (P.b.on[n]) tutte.push(n); return tutte; }   // all'inglese, il tiro libero
    return mie(P, q);
  }
  function tocca8(P, q) { if (giocoDi(P) !== "8" || P.apertura) return false; var l = mie(P, q); return l.length === 1 && l[0] === 8; }
  // bisogna dire la buca? (la nera chiamata; nella palla 10 ogni tiro dopo l'apertura)
  function serveChiamata(P, q) {
    var g = giocoDi(P);
    if (g === "10") return !P.apertura;
    if (g === "8") return !!(P.reg && P.reg.nera === "chiamata" && tocca8(P, q));
    return false;
  }
  // cosa è successo nel tiro, dagli eventi
  function leggi(ev) {
    var primo = null, iPrimo = -1, imbucate = [], sponda = false, bianca = false, nera = null, toccate = {}, sponde = {}, daAltra = {};
    for (var k = 0; k < ev.length; k++) {
      var e = ev[k];
      if (e[0] === "b") {
        if (primo == null && (e[2] === 0 || e[3] === 0)) { primo = e[2] === 0 ? e[3] : e[2]; iPrimo = k; }
        if (e[2] !== 0 && e[3] !== 0) { daAltra[e[2]] = 1; daAltra[e[3]] = 1; }
        toccate[e[2]] = 1; toccate[e[3]] = 1;
      } else if (e[0] === "c") {
        if (iPrimo >= 0) sponda = true;
        sponde[e[2]] = (sponde[e[2]] || 0) + 1;
      } else if (e[0] === "p") {
        if (e[2] === 0) bianca = true; else imbucate.push([e[2], e[3], !!sponde[e[2]], !!daAltra[e[2]] && e[2] !== primo]);
        if (e[2] === 8) nera = e[3];
      }
    }
    var spondaAp = 0; for (var s in sponde) if (+s !== 0) spondaAp++;
    return { primo: primo, imbucate: imbucate, sponda: sponda || imbucate.length > 0, bianca: bianca, nera: nera, spondeApertura: spondaAp };
  }
  function la(n) { return (n === 8 || n === 11 ? "l'" : "la ") + n; }   // (l'8, l'11, la 3)
  function elenco(l) { return l.length > 1 ? l.slice(0, -1).map(la).join(", ") + " e " + la(l[l.length - 1]) : la(l[0]); }
  // dopo un fallo: a chi tocca, dove va la bianca e, all'inglese, i due tiri
  function dopoFallo(P, altro, bianca, apertura) {
    var st = stileDi(P); P.turno = altro;
    if (st === "inglese") { P.tiri = 2; P.libero = true; P.mano = bianca || apertura ? "linea" : null; }
    else { P.tiri = 1; P.libero = false; P.mano = apertura || st === "bar" ? "linea" : "ovunque"; }
  }
  function testoFallo(P, nomeA) {
    if (P.tiri === 2) return "✌️ Due tiri a " + nomeA + (P.mano === "linea" ? ", la bianca sotto la linea" : "");
    return P.mano === "linea" ? "✋ " + nomeA + " mette la bianca sotto la linea" : "✋ Palla in mano a " + nomeA;
  }
  // applica il tiro alla partita: P cambia. Torna cosa è successo (per le scritte e i suoni)
  // colpo = { buca: la buca chiamata (la nera, o nella palla 10 ogni tiro) }; nomi = [nome 0, nome 1]
  function applica(P, rec, colpo, nomi) { return giocoDi(P) === "8" ? applica8(P, rec, colpo, nomi) : applicaN(P, rec, colpo, nomi); }
  function applica8(P, rec, colpo, nomi) {
    var q = P.turno, altro = 1 - q, L = leggi(rec.ev), nome = nomi[q], nomeA = nomi[altro];
    var prima = legali(P, q), eraApertura = P.apertura, era8 = tocca8(P, q), st = P.stat[q];
    P.b = copiaB(rec.b); P.n++; P.libero = false;   // (il tiro libero vale solo per il primo dei due tiri)
    var fallo = null, continua = false, fine = null, testo = "", tipo = "info", gruppoNuovo = null;
    var mieImb = L.imbucate.filter(function (x) { return x[0] !== 8; });
    if (eraApertura) {
      P.apertura = false;
      if (L.bianca) fallo = "la bianca è in buca";
      else if (L.primo == null) fallo = "la bianca non ha toccato il triangolo";
      if (L.nera != null) rimettiNera(P.b);   // la nera in apertura torna sul suo punto: non si vince e non si perde
      if (!fallo && L.imbucate.length) { continua = true; st.aperturaDentro++; }
      if (fallo) { dopoFallo(P, altro, L.bianca, true); testo = "🟥 Fallo in apertura: " + fallo + " · " + testoFallo(P, nomeA); tipo = "fallo"; }
      else if (continua) testo = (L.nera != null ? "🎱 La nera in apertura torna al suo posto · " : "") + "Dentro in apertura! " + nome + " tira ancora (il tavolo è aperto)";
      else { P.turno = altro; P.mano = null; P.tiri = 1; testo = "Niente in buca: tocca a " + nomeA; }
    } else {
      if (L.bianca) fallo = "la bianca è in buca";
      else if (L.primo == null) fallo = "la bianca non ha toccato nessuna palla";
      else if (prima.indexOf(L.primo) < 0) fallo = L.primo === 8 ? "ha colpito prima la nera" : (P.gruppi[q] ? "ha colpito prima una palla di " + nomeA : "ha colpito prima la nera");
      else if (P.reg.sponda && !L.sponda) fallo = "dopo il colpo nessuna palla ha toccato una sponda";
      if (L.nera != null) {
        if (!era8) fine = { vince: altro, motivo: nome + " ha imbucato la nera prima del tempo" };
        else if (fallo) fine = { vince: altro, motivo: "nera in buca, ma " + (fallo === "la bianca è in buca" ? "anche la bianca" : "con un fallo") };
        else if (P.reg.nera === "chiamata" && colpo && colpo.buca != null && +colpo.buca !== L.nera) fine = { vince: altro, motivo: nome + " ha imbucato la nera nella buca sbagliata" };
        else fine = { vince: q, motivo: nome + " imbuca la nera" };
      }
      if (!fine) {
        if (fallo) {
          st.falli++; st.serie = 0; dopoFallo(P, altro, L.bianca, false);
          testo = "🟥 Fallo di " + nome + ": " + fallo + " · " + testoFallo(P, nomeA); tipo = "fallo";
        } else {
          if (!P.gruppi[q] && mieImb.length) {   // il tavolo aperto: la prima palla imbucata decide
            var g = mieImb[0][0] < 8 ? "p" : "s"; P.gruppi[q] = g; P.gruppi[altro] = g === "p" ? "s" : "p"; gruppoNuovo = g;
          }
          var mieP = P.gruppi[q] ? mieImb.filter(function (x) { return gruppo(P.gruppi[q]).indexOf(x[0]) >= 0; }) : [];
          continua = mieP.length > 0;
          if (continua) {
            st.imbucate += mieP.length; st.serie += mieP.length; st.serieMax = Math.max(st.serieMax, st.serie);
            mieP.forEach(function (x) { if (x[2]) st.sponde++; if (x[3]) st.combo++; });
            testo = (gruppoNuovo ? "🎯 " + nome + " prende le " + nomeGruppo(gruppoNuovo) + "! " : "") + "Dentro " + elenco(mieP.map(function (x) { return x[0]; })) + "! " +
              (tocca8(P, q) ? "Ora la nera" : nome + " tira ancora");
            tipo = "dentro";
          } else {
            st.serie = 0; P.mano = null;
            var nulla = mieImb.length ? "Dentro solo palle di " + nomeA : "Niente in buca";
            if ((P.tiri || 1) > 1) { P.tiri = 1; testo = nulla + " · ✌️ " + nome + " ha ancora un tiro"; }   // all'inglese: il secondo dei due tiri
            else { P.turno = altro; P.tiri = 1; testo = nulla + ": tocca a " + nomeA; }
          }
        }
      }
    }
    return chiudiTiro(P, q, L, fallo, fine, continua, testo, tipo, gruppoNuovo, nomi, L.imbucate);
  }
  // palla 9 e palla 10: si colpisce sempre prima la più bassa; vince chi imbuca bene la 9 (o la 10, nella buca chiamata)
  function applicaN(P, rec, colpo, nomi) {
    var gi = giocoDi(P), N = gi === "10" ? 10 : 9, q = P.turno, altro = 1 - q, L = leggi(rec.ev), nome = nomi[q], nomeA = nomi[altro];
    var basso = piuBassa(P.b), eraApertura = P.apertura, st = P.stat[q];
    P.b = copiaB(rec.b); P.n++; P.apertura = false; P.libero = false; P.tiri = 1;
    var fallo = null, continua = false, fine = null, testo = "", tipo = "info", torna = false;
    if (L.bianca) fallo = "la bianca è in buca";
    else if (L.primo == null) fallo = eraApertura ? "la bianca non ha toccato " + (N === 9 ? "il rombo" : "il triangolo") : "la bianca non ha toccato nessuna palla";
    else if (L.primo !== basso) fallo = "ha colpito prima " + la(L.primo) + " e non " + la(basso);
    else if (!eraApertura && P.reg.sponda && !L.sponda) fallo = "dopo il colpo nessuna palla ha toccato una sponda";
    // le palle che valgono: tutte (palla 9, e l'apertura della 10); nella palla 10 solo quelle nella buca chiamata
    var chiamata = gi === "10" && !eraApertura ? (colpo && colpo.buca != null ? +colpo.buca : -1) : null;
    var dentro = L.imbucate.map(function (x) { return x[0]; });
    var buoneX = chiamata == null ? L.imbucate : L.imbucate.filter(function (x) { return x[1] === chiamata; });
    var buone = buoneX.map(function (x) { return x[0]; });
    if (dentro.indexOf(N) >= 0) {
      if (!fallo && buone.indexOf(N) >= 0 && !(gi === "10" && eraApertura)) fine = { vince: q, motivo: nome + " imbuca la " + N };
      else { rimettiSulPunto(P.b, N); torna = true; }   // la 9 col fallo, la 10 in apertura o fuori dalla buca chiamata: torna sul punto
    }
    var valide = buoneX.filter(function (x) { return x[0] !== N; });
    if (!fine) {
      if (fallo) {
        st.falli++; st.serie = 0; P.turno = altro; P.mano = "ovunque";
        testo = "🟥 " + (eraApertura ? "Fallo in apertura" : "Fallo di " + nome) + ": " + fallo + " · ✋ Palla in mano a " + nomeA; tipo = "fallo";
      } else if (valide.length) {
        continua = true; if (eraApertura) st.aperturaDentro++;
        st.imbucate += valide.length; st.serie += valide.length; st.serieMax = Math.max(st.serieMax, st.serie);
        valide.forEach(function (x) { if (x[2]) st.sponde++; if (x[3]) st.combo++; });
        testo = "Dentro " + elenco(valide.map(function (x) { return x[0]; })) + "! " + nome + " tira ancora"; tipo = "dentro";
      } else {
        st.serie = 0; P.turno = altro; P.mano = null;
        testo = (dentro.length && chiamata != null ? "Dentro, ma non nella buca chiamata" : "Niente in buca") + ": tocca a " + nomeA;
      }
      if (torna) testo += " · " + (N === 9 ? "🟡" : "🔵") + " La " + N + " torna al suo posto";
    }
    return chiudiTiro(P, q, L, fallo, fine, continua, testo, tipo, null, nomi, fine ? L.imbucate : valide);
  }
  // la parte uguale per tutti i giochi: la bianca che torna, il voto del colpo, la fine della partita, la scritta
  function chiudiTiro(P, q, L, fallo, fine, continua, testo, tipo, gruppoNuovo, nomi, belle) {
    if (!P.b.on[0] && !fine) {   // la bianca torna (la mette chi tira): intanto nel posto libero più vicino al suo punto, mai sopra un'altra palla
      var pv = postoVicino(P.b, 0.5, 1.62, "linea"); P.b.x[0] = pv[0]; P.b.y[0] = pv[1]; P.b.on[0] = true; if (!P.mano) P.mano = "ovunque";
    }
    if (continua && !fallo) P.mano = null;
    var esito = { fallo: fallo, continua: continua, gruppo: gruppoNuovo, imbucate: L.imbucate.map(function (x) { return x[0]; }), bianca: L.bianca, fine: null };
    // il colpo più bello della partita (per il replay alla fine)
    var voto = 0;
    if (!fallo && (!fine || fine.vince === q)) {
      belle.forEach(function (x) { voto += 3; if (x[2]) voto += 4; if (x[3]) voto += 3; });
      if (fine) voto += 4;
      if (belle.length >= 2) voto += 3;
    }
    esito.voto = voto;
    if (fine) {
      P.vinte[fine.vince]++;
      var basta = P.reg.partite !== 3 || P.vinte[fine.vince] >= 2;
      esito.fine = { vince: fine.vince, motivo: fine.motivo, basta: basta };
      testo = (fine.vince === q ? "🏆 " + fine.motivo + " e vince" : "💀 " + fine.motivo + ": vince " + nomi[fine.vince]) + (P.reg.partite === 3 ? " (" + P.vinte[0] + "–" + P.vinte[1] + ")" : "") + "!";
      tipo = fine.vince === q ? "vince" : "perde";
      if (basta) { P.fase = "fine"; P.vincitore = fine.vince; P.motivo = fine.motivo; }
      else { P.fase = "pausa"; P.motivo = fine.motivo; P.vincePausa = fine.vince; }
    }
    P.msg = { k: P.n, testo: testo, tipo: tipo };
    if (P.fase === "gioco") P.chiamata = null;
    return esito;
  }
  // la partita dopo (al meglio di 3): nuovo triangolo, apre l'altro
  function prossimaPartita(P) {
    P.partitaN++; P.apre = 1 - P.apre; P.turno = P.apre; P.b = rack(P.reg, P.seme + P.partitaN * 7919);
    P.gruppi = [null, null]; P.mano = "linea"; P.apertura = true; P.fase = "gioco"; P.motivo = ""; P.vincePausa = null; P.tiri = 1; P.libero = false;
    P.msg = { k: P.n, testo: "🎱 Partita " + P.partitaN + " · apre l'altro", tipo: "info" };
  }
  // tempo scaduto: è fallo
  function tempoScaduto(P, nomi) {
    var q = P.turno; P.n++; P.stat[q].serie = 0;
    if (P.apertura) { P.turno = 1 - q; P.mano = "linea"; P.tiri = 1; P.libero = false; }
    else if (giocoDi(P) !== "8") { P.turno = 1 - q; P.mano = "ovunque"; P.tiri = 1; P.libero = false; }
    else dopoFallo(P, 1 - q, false, false);
    P.msg = { k: P.n, testo: "⏰ Tempo scaduto per " + nomi[q] + " · " + testoFallo(P, nomi[1 - q]), tipo: "fallo" };
  }

  // ---- la partita in breve (per la ripresa e per la copia) ----
  function esporta(P) {
    return { b: codStato(P.b), turno: P.turno, apre: P.apre, gruppi: P.gruppi, mano: P.mano, apertura: P.apertura, fase: P.fase, vincitore: P.vincitore, motivo: P.motivo,
      n: P.n, msg: P.msg, vinte: P.vinte, partitaN: P.partitaN, reg: P.reg, seme: P.seme, stat: P.stat, vincePausa: P.vincePausa == null ? null : P.vincePausa, tiri: P.tiri || 1, libero: !!P.libero };
  }
  function importa(o) {
    var reg = o.reg || regoleDa({}), b = decStato(o.b) || rack(reg, 1);
    return { b: b, turno: o.turno | 0, apre: o.apre | 0, gruppi: o.gruppi || [null, null], mano: o.mano || null, apertura: !!o.apertura, fase: o.fase || "gioco",
      vincitore: o.vincitore == null ? null : o.vincitore, motivo: o.motivo || "", n: o.n | 0, msg: o.msg || { k: 0, testo: "", tipo: "" },
      vinte: o.vinte || [0, 0], partitaN: o.partitaN || 1, reg: reg, seme: o.seme || 1, stat: o.stat || [statVuota(), statVuota()], colpo: null, vincePausa: o.vincePausa == null ? null : o.vincePausa,
      tiri: o.tiri === 2 ? 2 : 1, libero: !!o.libero };
  }

  // =========================================================
  //  IL BOT: prova i tiri con la stessa fisica e sceglie. Pensa a pezzetti (lo schermo non si blocca)
  //  liv: "facile" | "medio" | "difficile". fatto({ a, p, ex, ey, cx, cy, buca })
  // =========================================================
  // 🎯 (9 dic 2026, buche più vere) la mano più ferma: con le buche più piccole del 15% il Bot sbagliava di più (medio da 54 a 43 tiri buoni su 100); la mira è ritarata perché ogni livello resti bravo come prima. Misure: D:/SG-biliardo-prove/difficile/misura-3.txt
  var LIV = {
    facile: { mira: 0.0135, forza: 0.12, cand: 3, tiri: 2, spin: false, pos: 0, sbaglia: 0.3 },
    medio: { mira: 0.0045, forza: 0.06, cand: 6, tiri: 3, spin: false, pos: 0.4, sbaglia: 0.08 },
    difficile: { mira: 0.0012, forza: 0.025, cand: 10, tiri: 5, spin: true, pos: 1, sbaglia: 0 }
  };
  function angolo(dx, dy) { return Math.atan2(dy, dx); }
  function liberoSeg(b, ax, ay, bx2, by2, salta, raggio) {   // nessuna palla vicino al segmento (tranne quelle da saltare)
    var sx = bx2 - ax, sy = by2 - ay, l2 = sx * sx + sy * sy || 1e-9;
    for (var i = 0; i < 16; i++) {
      if (!b.on[i] || salta.indexOf(i) >= 0) continue;
      var t = ((b.x[i] - ax) * sx + (b.y[i] - ay) * sy) / l2; t = t < 0 ? 0 : t > 1 ? 1 : t;
      var px = ax + sx * t, py = ay + sy * t;
      if (Math.hypot(b.x[i] - px, b.y[i] - py) < raggio) return false;
    }
    return true;
  }
  // i tiri possibili per imbucare: palla, buca, quanto è facile
  function candidati(b, cx, cy, palle) {
    var out = [];
    palle.forEach(function (n) {
      if (!b.on[n]) return;
      for (var k = 0; k < 6; k++) {
        var M = BUCHE[k].m, ux = M[0] - b.x[n], uy = M[1] - b.y[n], ul = Math.hypot(ux, uy); ux /= ul; uy /= ul;
        // le buche di centro non si prendono troppo di sbieco
        if (k === 2 || k === 3) { var nx = k === 2 ? -1 : 1; if (ux * nx < 0.42) continue; }
        var gx = b.x[n] - ux * 2 * R, gy = b.y[n] - uy * 2 * R;
        if (gx < R * 0.8 || gx > 1 - R * 0.8 || gy < R * 0.8 || gy > 2 - R * 0.8) continue;
        var dx = gx - cx, dy = gy - cy, dl = Math.hypot(dx, dy); if (dl < 1e-6) continue;
        var cos = (dx * ux + dy * uy) / dl; if (cos < 0.26) continue;   // taglio troppo sottile (più di 75°)
        if (!liberoSeg(b, cx, cy, gx, gy, [0, n], 2 * R - 0.002)) continue;
        if (!liberoSeg(b, b.x[n], b.y[n], M[0], M[1], [0, n], 2 * R - 0.004)) continue;
        var diff = dl * 0.8 + ul * 1.1 + (1 - cos) * 2.6 + (k === 2 || k === 3 ? 0.15 : 0);
        out.push({ n: n, k: k, a: angolo(dx, dy), dl: dl, ul: ul, cos: cos, diff: diff });
      }
    });
    out.sort(function (a, b2) { return a.diff - b2.diff; });
    return out;
  }
  // quanto è buona la posizione per chi tira dopo: il tiro più facile che resta (più basso = meglio)
  function facilita(b, cx, cy, palle) {
    var c = candidati(b, cx, cy, palle); return c.length ? c[0].diff : 6;
  }
  function sceltaBot(P, q, liv, fatto, nomi) {
    usaTavolo(P.reg && P.reg.buche);   // (le buche della partita: normali o strette)
    var gi = giocoDi(P), N = ultimaDi(P), L = LIV[liv] || LIV.medio, b = P.b, mano = P.mano, lav = [], best = null, finito = false;
    var pal = legali(P, q), mie8 = tocca8(P, q);
    var bersagli = gi === "8" ? mie(P, q) : pal;   // dove si prova a imbucare (col tiro libero all'inglese si colpisce di tutto, ma si imbucano le proprie)
    var altro = 1 - q, suoi = P.gruppi[altro] ? gruppo(P.gruppi[altro]) : null;
    function tieni(c, voto) { if (!best || voto > best.voto) best = { c: c, voto: voto }; }
    // apertura: dalla linea, contro la prima palla, forte
    if (P.apertura) {
      var cx0 = 0.5 + (Math.random() - 0.5) * 0.25, cy0 = 1.6 + Math.random() * 0.08, ax = PUNTO.x - cx0 + (Math.random() - 0.5) * 0.01, ay = PUNTO.y - cy0;
      return setTimeout(function () { fatto(rumore({ a: angolo(ax, ay), p: liv === "facile" ? 0.82 : 0.95, ex: 0, ey: -0.12, cx: cx0, cy: cy0 }, L)); }, 0);
    }
    // dove mettere la bianca (palla in mano): dietro un tiro dritto e facile
    var posti = [];
    if (mano) {
      var visti = {};
      bersagli.forEach(function (n) {
        if (!b.on[n]) return;
        for (var k = 0; k < 6; k++) {
          var M = BUCHE[k].m, ux = M[0] - b.x[n], uy = M[1] - b.y[n], ul = Math.hypot(ux, uy); ux /= ul; uy /= ul;
          if ((k === 2 || k === 3) && ux * (k === 2 ? -1 : 1) < 0.5) continue;
          if (!liberoSeg(b, b.x[n], b.y[n], M[0], M[1], [0, n], 2 * R - 0.004)) continue;
          [0.22, 0.32, 0.45].forEach(function (dd) {
            [0, 0.18, -0.18].forEach(function (rot) {
              var c = Math.cos(rot), s = Math.sin(rot), vx = ux * c - uy * s, vy = ux * s + uy * c;
              var px = b.x[n] - ux * 2 * R - vx * dd, py = b.y[n] - uy * 2 * R - vy * dd;
              var kk = Math.round(px * 50) + "," + Math.round(py * 50);
              if (visti[kk] || !postoBuono(b, px, py, mano)) return; visti[kk] = 1;
              posti.push([px, py]);
            });
          });
        }
      });
      if (!posti.length) { var pv = postoVicino(b, 0.5, mano === "linea" ? 1.7 : 1.0, mano); posti.push(pv); }
      posti = posti.slice(0, 18);
    } else posti.push([b.x[0], b.y[0]]);
    // i tiri da provare
    posti.forEach(function (pp) {
      var b1 = copiaB(b); b1.x[0] = pp[0]; b1.y[0] = pp[1]; b1.on[0] = true;
      candidati(b1, pp[0], pp[1], bersagli).slice(0, mano ? 2 : L.cand).forEach(function (c) {
        var forze = forzePer(c, L.tiri), effetti = L.spin ? [[0, 0], [0, 0.3], [0, -0.3]] : [[0, 0]];
        forze.forEach(function (f) { effetti.forEach(function (e) { lav.push({ b: b1, c: { a: c.a, p: f, ex: e[0], ey: e[1], cx: pp[0], cy: pp[1], buca: c.k }, cand: c }); }); });
      });
    });
    // se non c'è niente da imbucare: colpire bene una palla giusta (e lasciare difficile all'altro)
    var difesa = [];
    function aggiungiDifese() {
      var cx = mano ? posti[0][0] : b.x[0], cy = mano ? posti[0][1] : b.y[0];
      (gi === "8" ? bersagli : pal).forEach(function (n) {
        if (!b.on[n]) return;
        var a0 = angolo(b.x[n] - cx, b.y[n] - cy);
        [-0.04, 0, 0.04].forEach(function (da) { [0.25, 0.45, 0.7].forEach(function (f) { difesa.push({ b: b, c: { a: a0 + da, p: f, ex: 0, ey: 0, cx: cx, cy: cy }, cand: null }); }); });
      });
      for (var g2 = 0; g2 < 36; g2++) difesa.push({ b: b, c: { a: g2 * Math.PI / 18, p: 0.55, ex: 0, ey: 0, cx: cx, cy: cy }, cand: null });
    }
    if (!lav.length) aggiungiDifese();
    var coda = lav.length ? lav : difesa, k = 0, giroDifesa = !lav.length;
    function valuta(w) {
      var b1 = copiaB(w.b); b1.x[0] = w.c.cx; b1.y[0] = w.c.cy; b1.on[0] = true;
      var r = simula(b1, w.c), Lx = leggi(r.ev), voto = 0;
      var fallo = Lx.bianca || Lx.primo == null || pal.indexOf(Lx.primo) < 0 || (P.reg.sponda && !Lx.sponda);
      if (gi !== "8") {   // palla 9 e 10
        var buone = (gi === "10" ? Lx.imbucate.filter(function (x) { return x[1] === w.c.buca; }) : Lx.imbucate).map(function (x) { return x[0]; });
        if (!fallo && buone.indexOf(N) >= 0) return 10000;
        if (fallo) return -300 - (Lx.bianca ? 20 : 0);
        var val = buone.filter(function (n) { return n !== N; });
        var b2 = copiaB(r.b); if (!b2.on[N]) { b2.on[N] = true; b2.x[N] = PUNTO.x; b2.y[N] = PUNTO.y; }   // (la 9 o la 10 che non vale torna sul punto)
        var dopo = piuBassa(b2) || N;
        if (val.length) { voto += 200 + 40 * val.length; if (L.pos) voto -= L.pos * 25 * facilita(b2, b2.x[0], b2.y[0], [dopo]); }
        else voto -= 18 * (6 - Math.min(6, facilita(b2, b2.x[0], b2.y[0], [dopo])));   // niente dentro: almeno lasciare difficile
        return voto;
      }
      if (Lx.nera != null) {
        if (!mie8 || fallo || (P.reg.nera === "chiamata" && w.c.buca != null && Lx.nera !== w.c.buca)) return -10000;
        return 10000;
      }
      if (fallo) voto -= 300;
      var mieImb = Lx.imbucate.filter(function (x) { return x[0] !== 8 && (!P.gruppi[q] || gruppo(P.gruppi[q]).indexOf(x[0]) >= 0); });
      if (!fallo && mieImb.length) {
        voto += 200 + 40 * mieImb.length;
        if (L.pos) {   // la posizione per il tiro dopo
          var P2 = { b: r.b, gruppi: P.gruppi.slice(), apertura: false };
          if (!P2.gruppi[q]) P2.gruppi[q] = mieImb[0][0] < 8 ? "p" : "s";
          var rest = mie(P2, q); voto -= L.pos * 25 * facilita(r.b, r.b.x[0], r.b.y[0], rest);
        }
      } else if (!fallo) {   // non è entrata niente: almeno lasciare difficile
        if (suoi) voto -= 18 * (6 - Math.min(6, facilita(r.b, r.b.x[0], r.b.y[0], suoi.filter(function (n) { return r.b.on[n]; }).length ? suoi.filter(function (n) { return r.b.on[n]; }) : [8])));
        if (Lx.imbucate.length) voto -= 30;
      }
      return voto;
    }
    function unPezzo() {
      if (finito) return;
      var t0 = Date.now();
      while (k < coda.length && Date.now() - t0 < 14) { var w = coda[k++]; tieni(w.c, valuta(w) + (Math.random() - 0.5) * (L.sbaglia ? 60 : 1)); }
      if (k < coda.length) return setTimeout(unPezzo, 0);
      if ((!best || best.voto < 0) && !giroDifesa) { giroDifesa = true; aggiungiDifese(); coda = difesa; k = 0; return setTimeout(unPezzo, 0); }
      finito = true;
      var c = best ? best.c : { a: 0, p: 0.4, ex: 0, ey: 0, cx: b.x[0], cy: b.y[0] };
      fatto(rumore(c, L));
    }
    setTimeout(unPezzo, 0);
  }
  function forzePer(c, n) {   // le forze da provare: abbastanza per arrivare in buca, ma non troppo
    var serve = Math.sqrt(2 * A_ROTOLA * (c.dl + c.ul / Math.max(0.3, c.cos) * 1.15)) + 0.25;   // velocità minima (con un margine)
    var p0 = Math.pow(Math.max(0, serve / V_MAX - 0.03) / 0.97, 1 / 1.6), out = [];
    for (var i = 0; i < n; i++) out.push(Math.min(1, p0 + 0.05 + i * 0.1));
    return out;
  }
  function rumore(c, L) {
    var g1 = gauss(), g2 = gauss();
    return { a: c.a + g1 * L.mira, p: Math.max(0.05, Math.min(1, c.p * (1 + g2 * L.forza))), ex: c.ex || 0, ey: c.ey || 0, cx: c.cx, cy: c.cy, buca: c.buca };
  }
  function gauss() { var u = 0, v = 0; while (!u) u = Math.random(); while (!v) v = Math.random(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }

  G.SGBiliardo = {
    R: R, CU: CU, LE: LE, LINEA: LINEA, PUNTO: PUNTO, BUCHE: BUCHE, SPONDE: SPONDE, V_MAX: V_MAX, EFF_MAX: EFF_MAX, FPS: FPS, TAVOLI: TAVOLI,
    usaTavolo: usaTavolo, tavoloOra: tavoloOra, rack: rack, giocoDi: giocoDi, stileDi: stileDi, ultimaDi: ultimaDi, piuBassa: piuBassa, mie: mie, serveChiamata: serveChiamata,
    vuoto: vuoto, copiaB: copiaB, triangolo: triangolo, semeRnd: semeRnd, simula: simula, posizioniAl: posizioniAl, codStato: codStato, decStato: decStato, decPunto: decPunto,
    mira: mira, strada: strada, sponda: sponda, postoBuono: postoBuono, postoVicino: postoVicino, velocita: velocita,
    regoleDa: regoleDa, nuovaPartita: nuovaPartita, prossimaPartita: prossimaPartita, legali: legali, tocca8: tocca8, leggi: leggi, applica: applica, tempoScaduto: tempoScaduto,
    gruppo: gruppo, nomeGruppo: nomeGruppo, esporta: esporta, importa: importa, sceltaBot: sceltaBot, candidati: candidati, LIV: LIV
  };
})(typeof window !== "undefined" ? window : globalThis);

/* =========================================================
   🎱 BILIARDO — il disegno: il tavolo viola col legno di noce (una volta sola), le palle che rotolano davvero
   (ognuna col suo orientamento: il numero gira e scompare dietro), le ombre, la mira, la stecca, la lente.
   Tutto su canvas. geo = { W: pixel per unità di tavolo, OX, OY: dove sta l'angolo (0,0) del panno, dpr }
   ========================================================= */
(function (G) {
  "use strict";
  var B = G.SGBiliardo, R = B.R, CU = B.CU, LE = B.LE;
  var ST = { panno: ["#3b2354", "#2a173e", "#13091e"], sponda: ["#352050", "#1b0e2b"] };
  var COL = { 1: "#f5c21b", 2: "#1d5ad6", 3: "#d9262f", 4: "#8f4fe0", 5: "#f2781b", 6: "#14934b", 7: "#8b1f22", 8: "#121212" };
  var AVORIO = "#f3f1ea";
  var LINEA_TOT = 0.8;   // 📏 (9 dic 2026) quanto è lunga in tutto la linea di mira «normale», dalla bianca (tavoli): vedi mira()
  function colore(n) { return n === 0 ? AVORIO : COL[n > 8 ? n - 8 : n]; }
  function rgb(h) { return [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)]; }
  function rnd(s) { return function () { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; }
  function rr(g, x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }

  // ---------- il tavolo (si disegna una volta per misura) ----------
  function tavolo(g, geo) {
    var W = geo.W, H = 2 * W, OX = geo.OX, OY = geo.OY;
    function X(u) { return OX + u * W; } function Y(v) { return OY + v * W; }
    var c = CU * W, l = LE * W, x0 = OX - c - l, y0 = OY - c - l, w0 = W + 2 * (c + l), h0 = H + 2 * (c + l);
    g.save(); g.shadowColor = "rgba(0,0,0,.75)"; g.shadowBlur = 26; g.shadowOffsetY = 10; rr(g, x0, y0, w0, h0, l * 0.9); g.fillStyle = "#000"; g.fill(); g.restore();
    // il legno di noce, con le venature
    rr(g, x0, y0, w0, h0, l * 0.9);
    var lg = g.createLinearGradient(x0, 0, x0 + w0, 0); lg.addColorStop(0, "#4a2915"); lg.addColorStop(0.5, "#7a4a28"); lg.addColorStop(1, "#45260f"); g.fillStyle = lg; g.fill();
    g.save(); rr(g, x0, y0, w0, h0, l * 0.9); g.clip(); var r1 = rnd(7);
    for (var i = 0; i < 90; i++) {
      g.strokeStyle = "rgba(30,14,4," + (0.12 + r1() * 0.18) + ")"; g.lineWidth = 0.6 + r1(); var yy = y0 + r1() * h0, xx = x0 + r1() * w0;
      g.beginPath();
      if (r1() < 0.5) { g.moveTo(x0, yy); g.bezierCurveTo(x0 + w0 * 0.3, yy + (r1() - 0.5) * 18, x0 + w0 * 0.7, yy + (r1() - 0.5) * 18, x0 + w0, yy + (r1() - 0.5) * 10); }
      else { g.moveTo(xx, y0); g.bezierCurveTo(xx + (r1() - 0.5) * 12, y0 + h0 * 0.3, xx + (r1() - 0.5) * 12, y0 + h0 * 0.7, xx + (r1() - 0.5) * 8, y0 + h0); }
      g.stroke();
    }
    g.restore();
    rr(g, x0 + 1, y0 + 1, w0 - 2, h0 - 2, l * 0.85); g.strokeStyle = "rgba(255,210,160,.28)"; g.lineWidth = 1.2; g.stroke();
    // il panno viola (fin sotto le sponde), con la sua trama
    var px = OX - c, py = OY - c, pw = W + 2 * c, ph = H + 2 * c;
    g.fillStyle = ST.panno[2]; g.fillRect(px, py, pw, ph);
    var rg = g.createRadialGradient(OX + W / 2, OY + H * 0.48, W * 0.1, OX + W / 2, OY + H * 0.5, H * 0.62);
    rg.addColorStop(0, ST.panno[0]); rg.addColorStop(0.55, ST.panno[1]); rg.addColorStop(1, ST.panno[2]); g.fillStyle = rg; g.fillRect(px, py, pw, ph);
    var r2 = rnd(11), punti = Math.round(pw * ph / 26);
    for (var k = 0; k < punti; k++) { g.fillStyle = r2() < 0.5 ? "rgba(255,255,255,.035)" : "rgba(0,0,0,.05)"; g.fillRect(px + r2() * pw, py + r2() * ph, 1, 1); }
    // le buche: il nero è proprio il cerchio dove la palla cade (né più grande né più piccolo); intorno, sul legno,
    // un filo d'ottone (più largo agli angoli). Le buche strette sono più piccole: il disegno segue la fisica
    B.BUCHE.forEach(function (b, n) {
      var bx = X(b.x), by = Y(b.y), br = b.r * W, ang = n !== 2 && n !== 3, ot = Math.max(1.6, l * (ang ? 0.3 : 0.17));
      g.save(); g.beginPath(); g.rect(0, 0, geo.VW || 4000, geo.VH || 4000); g.rect(OX - c, OY - c, W + 2 * c, H + 2 * c); g.clip("evenodd");   // (l'ottone solo sul legno, non sul panno della bocca)
      g.beginPath(); g.arc(bx, by, br + ot, 0, 7);
      var og = g.createLinearGradient(bx - br, by - br, bx + br, by + br); og.addColorStop(0, "#ffe7a2"); og.addColorStop(0.5, "#c99a3c"); og.addColorStop(1, "#7a5a1c"); g.fillStyle = og; g.fill();
      g.restore();
      g.beginPath(); g.arc(bx, by, br, 0, 7);
      var bg = g.createRadialGradient(bx, by, br * 0.15, bx, by, br); bg.addColorStop(0, "#000"); bg.addColorStop(0.8, "#050508"); bg.addColorStop(1, "#16161e"); g.fillStyle = bg; g.fill();
      g.strokeStyle = "rgba(0,0,0,.6)"; g.lineWidth = 1; g.stroke();
    });
    // le sponde di gomma col panno sopra (e le ganasce che portano alle buche)
    B.SPONDE.forEach(function (q, i) {
      g.beginPath(); q.forEach(function (p, j) { j ? g.lineTo(X(p[0]), Y(p[1])) : g.moveTo(X(p[0]), Y(p[1])); }); g.closePath();
      var vert = i >= 2, gx = vert ? g.createLinearGradient(X(i < 4 ? 0 : 1), 0, X(i < 4 ? -CU : 1 + CU), 0) : g.createLinearGradient(0, Y(i === 0 ? 0 : 2), 0, Y(i === 0 ? -CU : 2 + CU));
      gx.addColorStop(0, ST.sponda[0]); gx.addColorStop(1, ST.sponda[1]); g.fillStyle = gx; g.fill();
      g.beginPath(); g.moveTo(X(q[0][0]), Y(q[0][1])); g.lineTo(X(q[1][0]), Y(q[1][1])); g.strokeStyle = "rgba(255,255,255,.22)"; g.lineWidth = 1; g.stroke();
    });
    // le mire di madreperla sul legno
    var mire = [];
    for (var m = 1; m < 4; m++) { mire.push([m / 4, -CU - LE / 2]); mire.push([m / 4, 2 + CU + LE / 2]); }
    for (var n2 = 1; n2 < 8; n2++) if (n2 !== 4) { mire.push([-CU - LE / 2, n2 / 4]); mire.push([1 + CU + LE / 2, n2 / 4]); }
    var dm = Math.max(2, W * 0.009);
    mire.forEach(function (p) {
      var mx = X(p[0]), my = Y(p[1]);
      g.save(); g.translate(mx, my); g.rotate(Math.PI / 4); var pg = g.createLinearGradient(-dm, -dm, dm, dm); pg.addColorStop(0, "#fffaf0"); pg.addColorStop(1, "#cbbfa8"); g.fillStyle = pg; g.fillRect(-dm, -dm, 2 * dm, 2 * dm); g.restore();
    });
    // la linea di partenza e i due punti
    g.save(); g.setLineDash([2, 5]); g.strokeStyle = "rgba(255,255,255,.18)"; g.lineWidth = 1; g.beginPath(); g.moveTo(X(0), Y(B.LINEA)); g.lineTo(X(1), Y(B.LINEA)); g.stroke(); g.restore();
    [[0.5, 0.5], [0.5, 1.5]].forEach(function (p) { g.fillStyle = "rgba(255,255,255,.3)"; g.beginPath(); g.arc(X(p[0]), Y(p[1]), 1.6, 0, 7); g.fill(); });
    // la luce della lampada sopra il tavolo
    var lu = g.createRadialGradient(OX + W / 2, OY + H * 0.35, 0, OX + W / 2, OY + H * 0.35, W * 0.9);
    lu.addColorStop(0, "rgba(255,255,255,.07)"); lu.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = lu; g.fillRect(px, py, pw, ph);
  }

  // ---------- l'orientamento delle palle (matrice 3x3: dal corpo della palla al tavolo; z va dentro il tavolo) ----------
  function ruota(M, ax, ay, az, th) {   // M = Rot(asse, angolo) · M
    var c = Math.cos(th), s = Math.sin(th), t = 1 - c;
    var r = [c + ax * ax * t, ax * ay * t - az * s, ax * az * t + ay * s,
      ay * ax * t + az * s, c + ay * ay * t, ay * az * t - ax * s,
      az * ax * t - ay * s, az * ay * t + ax * s, c + az * az * t];
    var o = new Array(9);
    for (var i = 0; i < 3; i++) for (var j = 0; j < 3; j++) o[i * 3 + j] = r[i * 3] * M[j] + r[i * 3 + 1] * M[3 + j] + r[i * 3 + 2] * M[6 + j];
    for (var k = 0; k < 9; k++) M[k] = o[k];
  }
  function orientamento(n, seme) {   // il numero verso chi guarda, un po' storto (come in un triangolo vero)
    var r = rnd(n * 7919 + (seme || 1) * 31 + 3), M = [1, 0, 0, 0, -1, 0, 0, 0, -1];
    ruota(M, 1, 0, 0, (r() - 0.5) * 0.7); ruota(M, 0, 1, 0, (r() - 0.5) * 0.7); ruota(M, 0, 0, 1, r() * Math.PI * 2);
    return M;
  }
  function rotola(M, dx, dy) {   // la palla rotola di (dx, dy) sul panno
    var d = Math.hypot(dx, dy); if (d < 1e-7) return false;
    ruota(M, dy / d, -dx / d, 0, d / R); return true;
  }

  // ---------- le palle ----------
  var CACHE = {};   // ombra, luce, fascia delle spezzate
  function sprite(k, px, fn) {
    var key = k + "|" + px; if (CACHE[key]) return CACHE[key];
    var c = document.createElement("canvas"); c.width = c.height = px; fn(c.getContext("2d"), px); CACHE[key] = c; return c;
  }
  function ombra(px) {
    return sprite("om", px, function (g, s) { var rg = g.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2); rg.addColorStop(0, "rgba(0,0,0,.55)"); rg.addColorStop(0.55, "rgba(0,0,0,.32)"); rg.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = rg; g.fillRect(0, 0, s, s); });
  }
  function luce(px) {   // l'ombra sui bordi della sfera e il riflesso della lampada
    return sprite("lu", px, function (g, s) {
      var r = s / 2, sh = g.createRadialGradient(r, r, r * 0.5, r, r, r * 1.02); sh.addColorStop(0, "rgba(0,0,0,0)"); sh.addColorStop(1, "rgba(0,0,0,.45)"); g.fillStyle = sh; g.fillRect(0, 0, s, s);
      var hl = g.createRadialGradient(r - r * 0.36, r - r * 0.4, 0, r - r * 0.36, r - r * 0.4, r * 0.62); hl.addColorStop(0, "rgba(255,255,255,.88)"); hl.addColorStop(0.35, "rgba(255,255,255,.26)"); hl.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = hl; g.fillRect(0, 0, s, s);
      var rl = g.createRadialGradient(r + r * 0.42, r + r * 0.5, 0, r + r * 0.42, r + r * 0.5, r * 0.4); rl.addColorStop(0, "rgba(255,226,190,.22)"); rl.addColorStop(1, "rgba(255,226,190,0)"); g.fillStyle = rl; g.fillRect(0, 0, s, s);
    });
  }
  // la fascia colorata delle spezzate, pixel per pixel (cambia solo quando la palla gira)
  function fascia(stato, n, px, M) {
    var key = M.join(",") + "|" + px;
    if (stato.f && stato.fk === key) return stato.f;
    var c = stato.f || document.createElement("canvas"); if (c.width !== px) { c.width = c.height = px; stato.img = null; }
    var g = c.getContext("2d"), img = stato.img || (stato.img = g.createImageData(px, px)), d = img.data, col = rgb(colore(n)), av = rgb(AVORIO);
    var r = px / 2, X0 = M[0], X1 = M[3], X2 = M[6], LIM = 0.52, sfuma = 1.6 / r;
    for (var j = 0; j < px; j++) {
      var v = (j + 0.5 - r) / r;
      for (var i = 0; i < px; i++) {
        var u = (i + 0.5 - r) / r, q = u * u + v * v, o = (j * px + i) * 4;
        if (q > 1.05) { d[o + 3] = 0; continue; }
        var w = -Math.sqrt(Math.max(0, 1 - q)), dot = Math.abs(u * X0 + v * X1 + w * X2);
        var a = Math.max(0, Math.min(1, (dot - LIM) / sfuma + 0.5));   // 0 = colore, 1 = avorio
        d[o] = col[0] + (av[0] - col[0]) * a; d[o + 1] = col[1] + (av[1] - col[1]) * a; d[o + 2] = col[2] + (av[2] - col[2]) * a; d[o + 3] = 255;
      }
    }
    g.putImageData(img, 0, 0); stato.f = c; stato.fk = key;
    return c;
  }
  // una palla. o = { M, alpha, scala, alone, st (cache della fascia) }
  function palla(g, geo, u, v, n, o) {
    o = o || {}; var W = geo.W, x = geo.OX + u * W, y = geo.OY + v * W, r = R * W * (o.scala || 1), dpr = geo.dpr || 1, M = o.M || [1, 0, 0, 0, -1, 0, 0, 0, -1];
    if (o.alpha != null && o.alpha <= 0.01) return;
    g.save(); if (o.alpha != null) g.globalAlpha = o.alpha;
    var so = Math.ceil(r * 2.7 * dpr); g.drawImage(ombra(so), x + r * 0.24 - r * 1.35, y + r * 0.34 - r * 1.35, r * 2.7, r * 2.7);
    g.save(); g.beginPath(); g.arc(x, y, r, 0, 7); g.clip();
    if (n > 8) { var px = Math.max(8, Math.ceil(2 * r * dpr)); g.drawImage(fascia(o.st || (o.st = {}), n, px, M), x - r, y - r, 2 * r, 2 * r); }
    else { g.fillStyle = colore(n); g.fillRect(x - r, y - r, 2 * r, 2 * r); }
    // i due tondi col numero (sulla bianca due puntini lampone): disegnati sul piano che tocca la palla in quel punto
    var zx = M[2], zy = M[5], zz = M[8], ex = M[0], ey = M[3], fx = M[1], fy = M[4];
    for (var s = -1; s <= 1; s += 2) {
      var dz = s * zz; if (dz > 0.12) continue;   // (z va dentro il tavolo: si vede quello che guarda in su)
      var cx = x + s * zx * r, cy = y + s * zy * r;
      var a = ex, b = ey; if (a * fy - b * fx < 0) { a = -a; b = -b; }   // mai il numero allo specchio
      g.save(); g.translate(cx, cy); g.transform(a, b, fx, fy, 0, 0);
      if (n === 0) { g.beginPath(); g.arc(0, 0, r * 0.13, 0, 7); g.fillStyle = "#e0225a"; g.fill(); }
      else {
        g.beginPath(); g.arc(0, 0, r * 0.47, 0, 7); g.fillStyle = "#f6f4ee"; g.fill();
        g.fillStyle = "#111"; g.font = "800 " + (r * (n > 9 ? 0.56 : 0.66)).toFixed(2) + "px 'SG Testo',system-ui,sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(String(n), 0, r * 0.05);
        if (n === 6 || n === 9) g.fillRect(-r * 0.15, r * 0.33, r * 0.3, r * 0.065);   // la lineetta sotto, come sulle palle vere: il 6 e il 9 non si confondono
      }
      g.restore();
    }
    var lp = Math.ceil(2 * r * dpr); g.drawImage(luce(lp), x - r, y - r, 2 * r, 2 * r);
    g.restore();
    g.beginPath(); g.arc(x, y, Math.max(0.5, r - 0.4), 0, 7); g.strokeStyle = "rgba(255,255,255,.16)"; g.lineWidth = 0.8; g.stroke();
    if (o.alone) { g.save(); g.shadowColor = o.alone; g.shadowBlur = 14; g.strokeStyle = o.alone; g.lineWidth = 2; g.beginPath(); g.arc(x, y, r + 3, 0, 7); g.stroke(); g.restore(); }
    g.restore();
  }

  // ---------- la mira ----------
  // m = { a, cx, cy, p (forza 0-1), linea: "lunga"|"normale"|"corta" }, b = le palle. Torna cosa colpisce (per la lente e la buca)
  function mira(g, geo, b, m, opz) {
    opz = opz || {};
    var W = geo.W; function X(u) { return geo.OX + u * W; } function Y(v) { return geo.OY + v * W; }
    var bb = { x: b.x.slice(), y: b.y.slice(), on: b.on.slice() }; bb.on[0] = false;
    var dx = Math.cos(m.a), dy = Math.sin(m.a), mi = B.mira(bb, m.cx, m.cy, m.a);
    var lw = opz.lw || Math.max(1, W * 0.0038);   // linee sottili e un po' trasparenti: si vedono sul panno ma non «tagliano» il tavolo (4 dic 2026)
    g.save(); g.lineCap = "round";
    g.strokeStyle = "rgba(255,255,255,.58)"; g.lineWidth = lw;
    var t0 = R * 1.1, t1 = Math.max(t0, mi.t - R);
    if (t1 > t0) { g.beginPath(); g.moveTo(X(m.cx + dx * t0), Y(m.cy + dy * t0)); g.lineTo(X(m.cx + dx * t1), Y(m.cy + dy * t1)); g.stroke(); }
    g.beginPath(); g.arc(X(mi.gx), Y(mi.gy), R * W, 0, 7); g.strokeStyle = "rgba(255,255,255,.72)"; g.lineWidth = lw * 0.9; g.stroke();
    // 📏 (9 dic 2026, «Biliardo più difficile», proposta B scelta dal proprietario) la linea «normale» ha una lunghezza IN TUTTO, come la
    // statistica «Aim» dei biliardi famosi: dalla bianca LINEA_TOT tavoli (0,8: circa 77 cm). La bianca arriva sempre alla palla fantasma;
    // quello che resta (al massimo 0,3) è per la palla colpita, la bianca dopo il colpo e il rimbalzo. Da vicino la linea c'è tutta, da
    // lontano si accorcia, e con la palla a più di 0,8 dalla bianca sparisce: si mira con la palla fantasma (e la lente)
    var resto = m.linea === "normale" ? Math.max(0, LINEA_TOT - mi.t) : 9;
    if (mi.palla < 0 && m.linea !== "corta" && mi.sponda && resto > 0.02) {   // contro la sponda: il rimbalzo, corto
      var sx = mi.gx, sy = mi.gy, rx = dx, ry = dy, Ls = Math.min(0.16, resto);
      if (sx <= R + 1e-3 || sx >= 1 - R - 1e-3) rx = -rx; if (sy <= R + 1e-3 || sy >= 2 - R - 1e-3) ry = -ry;
      g.setLineDash([3, 4]); g.strokeStyle = "rgba(255,255,255,.32)"; g.lineWidth = lw * 0.8;
      g.beginPath(); g.moveTo(X(sx), Y(sy)); g.lineTo(X(sx + rx * Ls), Y(sy + ry * Ls)); g.stroke(); g.setLineDash([]);
    }
    if (mi.palla >= 0 && m.linea !== "corta" && resto > 0.02) {
      var ox = b.x[mi.palla], oy = b.y[mi.palla], L = Math.min(0.3, resto), ex = ox + mi.ox * (R + L), ey = oy + mi.oy * (R + L);
      var s = B.strada(bb, mi.palla, ox, oy, mi.ox, mi.oy);
      if (m.linea === "lunga") { ex = s.x; ey = s.y; }
      else { var dS = Math.hypot(s.x - ox, s.y - oy); if (dS < R + L) { ex = s.x; ey = s.y; } }   // (mai oltre la sponda o la buca)
      var colP = mi.palla === 8 ? "rgba(255,210,74,.8)" : "rgba(255,255,255,.68)";
      g.strokeStyle = colP; g.lineWidth = lw;
      g.beginPath(); g.moveTo(X(ox + mi.ox * R), Y(oy + mi.oy * R)); g.lineTo(X(ex), Y(ey)); g.stroke();
      var ax = X(ex), ay = Y(ey), an = Math.atan2(mi.oy, mi.ox), fr = Math.max(4, W * 0.016);
      g.fillStyle = colP; g.beginPath(); g.moveTo(ax + Math.cos(an) * fr, ay + Math.sin(an) * fr); g.lineTo(ax + Math.cos(an + 2.5) * fr, ay + Math.sin(an + 2.5) * fr); g.lineTo(ax + Math.cos(an - 2.5) * fr, ay + Math.sin(an - 2.5) * fr); g.closePath(); g.fill();
      var Lc = Math.min(resto, 0.24 * Math.max(0.15, mi.taglio));
      g.setLineDash([4, 4]); g.strokeStyle = "rgba(255,255,255,.32)"; g.lineWidth = lw * 0.8;
      g.beginPath(); g.moveTo(X(mi.gx), Y(mi.gy)); g.lineTo(X(mi.gx + mi.px * Lc), Y(mi.gy + mi.py * Lc)); g.stroke(); g.setLineDash([]);
    }
    g.restore();
    return mi;
  }
  // la stecca, dietro la bianca: tira = quanto è tirata indietro (0-1), avanti = colpo (0-1: 1 = sulla palla)
  function stecca(g, geo, cx, cy, a, tira, opz) {
    opz = opz || {};
    var W = geo.W, bx = geo.OX + cx * W, by = geo.OY + cy * W, an = a + Math.PI, r = R * W;
    var L = W * 1.25, gap = r + 3 + tira * W * 0.26, k = W / 300;
    g.save(); g.translate(bx, by); g.rotate(an); if (opz.alpha != null) g.globalAlpha = opz.alpha;
    function w(t) { return (2.1 + t * 3.6) * Math.max(0.8, k); }
    g.save(); g.translate(6 * k, 10 * k); g.globalAlpha *= 0.35; g.fillStyle = "#000"; g.beginPath(); g.moveTo(gap, -w(0)); g.lineTo(gap + L, -w(1)); g.lineTo(gap + L, w(1)); g.lineTo(gap, w(0)); g.fill(); g.restore();
    function pezzo(a1, b1, c1, c2) {
      var wa = w(a1), wb = w(b1), gr = g.createLinearGradient(0, -wb, 0, wb); gr.addColorStop(0, c2); gr.addColorStop(0.35, c1); gr.addColorStop(0.65, c1); gr.addColorStop(1, c2);
      g.fillStyle = gr; g.beginPath(); g.moveTo(gap + a1 * L, -wa); g.lineTo(gap + b1 * L, -wb); g.lineTo(gap + b1 * L, wb); g.lineTo(gap + a1 * L, wa); g.closePath(); g.fill();
    }
    pezzo(0, 0.012, "#3b6fd6", "#20408a");            // il gesso
    pezzo(0.012, 0.04, "#f5efe0", "#bdb39d");          // la ghiera
    pezzo(0.04, 0.58, "#e3c08a", "#a7834e");           // il fusto d'acero
    pezzo(0.58, 0.6, "#e9edf5", "#8b93a6");            // il giunto
    pezzo(0.6, 1, "#5c2f15", "#2a1206");               // il calcio di noce
    [0.66, 0.9].forEach(function (t) { pezzo(t, t + 0.012, "#e6c06a", "#e6c06a"); });
    g.fillStyle = "#e6c06a";
    for (var i = 0; i < 4; i++) { var t0 = 0.7 + i * 0.045; g.beginPath(); g.moveTo(gap + t0 * L, 0); g.lineTo(gap + (t0 + 0.02) * L, -w(t0) * 0.6); g.lineTo(gap + (t0 + 0.04) * L, 0); g.lineTo(gap + (t0 + 0.02) * L, w(t0) * 0.6); g.fill(); }
    g.restore();
  }
  // le buche da chiamare (la nera): anelli tratteggiati, quella scelta d'oro
  function buche(g, geo, scelta, viva) {
    var W = geo.W;
    B.BUCHE.forEach(function (b, i) {
      var bx = geo.OX + b.x * W, by = geo.OY + b.y * W, br = b.r * W; g.save();
      if (i === scelta) { g.shadowColor = "#ffd24a"; g.shadowBlur = 16; g.strokeStyle = "#ffd24a"; g.lineWidth = 3; }
      else if (viva) { g.strokeStyle = "rgba(255,255,255,.5)"; g.lineWidth = 1.5; g.setLineDash([3, 4]); }
      else { g.restore(); return; }
      g.beginPath(); g.arc(bx, by, br * 1.28, 0, 7); g.stroke(); g.restore();
    });
  }
  // la bianca in mano: alone e frecce
  function inMano(g, geo, x, y, t) {
    var W = geo.W, bx = geo.OX + x * W, by = geo.OY + y * W, r = R * W, k = 1 + 0.08 * Math.sin(t / 220);
    g.save(); g.fillStyle = "rgba(255,210,74,.9)";
    [[0, -1], [0, 1], [-1, 0], [1, 0]].forEach(function (q) {
      var d = (r + 11) * k, ax = bx + q[0] * d, ay = by + q[1] * d, an = Math.atan2(q[1], q[0]), s = 5;
      g.beginPath(); g.moveTo(ax + Math.cos(an) * s, ay + Math.sin(an) * s); g.lineTo(ax + Math.cos(an + 2.3) * s, ay + Math.sin(an + 2.3) * s); g.lineTo(ax + Math.cos(an - 2.3) * s, ay + Math.sin(an - 2.3) * s); g.fill();
    });
    g.restore();
  }
  // il panno della lente (senza legno)
  function fondoLente(g, geo, cx, cy, raggio) {
    var x = geo.OX + cx * geo.W, y = geo.OY + cy * geo.W;
    var rg = g.createRadialGradient(x, y, 0, x, y, raggio); rg.addColorStop(0, ST.panno[0]); rg.addColorStop(1, ST.panno[1]);
    g.fillStyle = rg; g.fillRect(x - raggio, y - raggio, raggio * 2, raggio * 2);
  }

  G.SGBiliardoDisegno = { tavolo: tavolo, palla: palla, mira: mira, stecca: stecca, buche: buche, inMano: inMano, fondoLente: fondoLente,
    orientamento: orientamento, rotola: rotola, colore: colore, COL: COL, ST: ST };
})(window);

/* =========================================================
   🎱 BILIARDO — palla 8 (le regole della federazione mondiale, rese semplici)
   Contro il Bot (Facile, Medio, Difficile), in due sullo stesso telefono (in tanti: chi vince resta) o online
   (ognuno dal suo telefono; gli altri guardano).
   Il tiro si calcola UNA volta, sul telefono di chi tira (o, per il Bot, su chi tiene la partita): diventa una
   registrazione (biliardo-fisica.js) che tutti rivedono uguale. Chi tiene la partita controlla che parta dalle palle
   giuste, applica le regole e la manda a tutti.
   La mira: il dito appoggiato ovunque sul tavolo gira la stecca da dov'era, come una manopola intorno alla bianca, la rotella in basso la ritocca di poco, la barra
   della forza si tira e si lascia per tirare. La pallina bianca in basso a sinistra è l'effetto; la lente ingrandisce
   il punto dove la bianca tocca la palla.
   ========================================================= */
(function () {
  "use strict";
  var B = window.SGBiliardo, D = window.SGBiliardoDisegno, R = B.R;
  var PCOL = ["#ff4f86", "#4fd8ff"];   // i due giocatori (le scritte e il filo del turno)
  var LIV = { facile: "Facile", medio: "Medio", difficile: "Difficile" };
  var ANTICIPO = 1000;               // online chi non tiene la partita smette di poter tirare 1 s prima (la rete)
  var SALA_PRONTA = true;              // la sala intorno al tavolo: immagine di Gemini in carte/biliardo/sala.webp (false = fondo blu notte semplice)

  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function cifre(n) { return String(Math.round(n || 0)).replace(/\B(?=(\d{3})+(?!\d))/g, "."); }
  function ora() { return Date.now(); }
  function vibra(ms) { try { if (navigator.vibrate) navigator.vibrate(ms); } catch (e) {} }
  function avatarOk(o) { return o && typeof o === "object" && JSON.stringify(o).length < 3000 ? o : null; }
  function chiedi(t, dom, fn) { if (t && t.conferma) t.conferma(dom, fn); else if (window.confirm(dom)) fn(); }
  function botDi(imp, liv, escludi) {
    if (imp && imp.bot && imp.bot.nome) return imp.bot;
    var b = SG.bot && SG.bot.prendi ? SG.bot.prendi(1, { livello: liv, escludi: escludi })[0] : null;
    return b || { nome: "Bot", omino: null, bot: true };
  }

  // ---------- suoni (fatti col codice: niente da scaricare) ----------
  function ac() { try { return (window.SG && SG.audioCtx && SG.audioCtx()) || null; } catch (e) { return null; } }
  var ULT = {}, RUMORE = null;
  function presto(k, ms) { var n = performance.now(); if (n - (ULT[k] || 0) < ms) return true; ULT[k] = n; return false; }
  function rumore(c, t0, dur, f, q, vol, tipo) {
    if (!RUMORE || RUMORE.sampleRate !== c.sampleRate) { RUMORE = c.createBuffer(1, Math.floor(c.sampleRate * 0.5), c.sampleRate); var d = RUMORE.getChannelData(0); for (var i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
    var s = c.createBufferSource(); s.buffer = RUMORE; var fl = c.createBiquadFilter(); fl.type = tipo || "bandpass"; fl.frequency.value = f; fl.Q.value = q;
    var gn = c.createGain(); gn.gain.setValueAtTime(0.0001, t0); gn.gain.exponentialRampToValueAtTime(vol, t0 + 0.004); gn.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    s.connect(fl); fl.connect(gn); gn.connect(c.destination); s.start(t0, Math.random() * 0.3); s.stop(t0 + dur + 0.02);
  }
  function tono(c, t0, f0, f1, dur, vol, tipo) {
    var o = c.createOscillator(), gn = c.createGain(); o.type = tipo || "sine"; o.frequency.setValueAtTime(f0, t0); o.frequency.exponentialRampToValueAtTime(f1, t0 + dur);
    gn.gain.setValueAtTime(0.0001, t0); gn.gain.exponentialRampToValueAtTime(vol, t0 + 0.006); gn.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(gn); gn.connect(c.destination); o.start(t0); o.stop(t0 + dur + 0.03);
  }
  function sClac(v) { var c = ac(); if (!c || presto("clac", 24)) return; try { var t = c.currentTime, k = Math.min(1, v / 3); rumore(c, t, 0.035, 3200, 1.4, 0.05 + 0.4 * k); tono(c, t, 2600, 1900, 0.045, 0.03 + 0.16 * k, "triangle"); } catch (e) {} }
  function sSponda(v) { var c = ac(); if (!c || presto("sp", 45)) return; try { var t = c.currentTime, k = Math.min(1, v / 3); tono(c, t, 170, 95, 0.13, 0.04 + 0.22 * k); rumore(c, t, 0.06, 500, 0.8, 0.02 + 0.1 * k, "lowpass"); } catch (e) {} }
  function sBuca() { var c = ac(); if (!c || presto("buca", 60)) return; try { var t = c.currentTime; [0, 0.055, 0.1].forEach(function (d, i) { rumore(c, t + d, 0.04, 900 - i * 120, 2, 0.18 - i * 0.04); }); tono(c, t + 0.12, 120, 70, 0.22, 0.2); } catch (e) {} }
  function sStecca(p) { var c = ac(); if (!c) return; try { var t = c.currentTime; rumore(c, t, 0.025, 1900, 1.2, 0.08 + 0.25 * p); tono(c, t, 1200, 800, 0.03, 0.05 + 0.1 * p, "triangle"); } catch (e) {} }
  function nota(c, f, t0, dur, vol) { tono(c, t0, f, f * 0.999, dur, vol, "triangle"); }
  function suono(tipo) {
    var c = ac(); if (!c) return;
    try {
      var t = c.currentTime;
      if (tipo === "turno") { nota(c, 988, t, 0.12, 0.06); nota(c, 1319, t + 0.09, 0.16, 0.05); }
      else if (tipo === "vinci") [523, 659, 784, 1047].forEach(function (f, k) { nota(c, f, t + k * 0.09, 0.24, 0.08); });
      else if (tipo === "perdi") { nota(c, 392, t, 0.22, 0.07); nota(c, 311, t + 0.18, 0.34, 0.06); }
    } catch (e) {}
  }

  // =========================================================
  //  LA PARTITA (uguale in tutti i modi): il tiro impacchettato, le regole, la foto (vm)
  // =========================================================
  function quantizza(P) { var b = B.decStato(B.codStato(P.b)); if (b) P.b = b; }
  function impacchetta(rec, b0) {
    return { s0: B.codStato(b0), b: B.codStato(rec.b), tr: rec.tr, fr: rec.fr,
      ev: rec.ev.map(function (e) { return [e[0], e[1], e[2], e[3], Math.round(e[4] * 100) / 100]; }) };
  }
  function spacchetta(p) {
    if (!p || typeof p !== "object") return null;
    var b0 = B.decStato(p.s0), b = B.decStato(p.b); if (!b0 || !b) return null;
    var tr = {}, ok = true;
    Object.keys(p.tr || {}).forEach(function (k) {
      var v = p.tr[k], i = +k;
      if (!(i >= 0 && i < 16) || !Array.isArray(v) || typeof v[1] !== "string" || v[1].length % 4 || !/^[A-Za-z0-9_-]*$/.test(v[1])) { ok = false; return; }
      tr[i] = [v[0] | 0, v[1]];
    });
    var ev = Array.isArray(p.ev) ? p.ev.filter(function (e) { return Array.isArray(e) && (e[0] === "b" || e[0] === "c" || e[0] === "p"); }) : [];
    if (!ok) return null;
    return { b0: b0, b: b, tr: tr, ev: ev, fr: Math.max(1, Math.min(900, p.fr | 0)) };
  }
  function colpoPulito(c) {
    function n(v, a, b) { v = +v; return isFinite(v) ? Math.max(a, Math.min(b, v)) : 0; }
    return { a: n(c.a, -10, 10), p: n(c.p, 0, 1), ex: n(c.ex, -0.5, 0.5), ey: n(c.ey, -0.5, 0.5), buca: c.buca == null ? null : Math.max(0, Math.min(5, c.buca | 0)), cx: n(c.cx, 0, 1), cy: n(c.cy, 0, 2) };
  }
  // la bianca si può mettere lì? (come B.postoBuono, ma con un filo di tolleranza: le posizioni viaggiano arrotondate)
  function postoOk(b, x, y, dove) {
    if (x < R - 0.002 || x > 1 - R + 0.002 || y < R - 0.002 || y > 2 - R + 0.002) return false;
    if (dove === "linea" && y < B.LINEA - 0.003) return false;
    for (var i = 1; i < 16; i++) if (b.on[i] && Math.hypot(b.x[i] - x, b.y[i] - y) < 2 * R - 0.003) return false;
    return true;
  }
  // il tiro arrivato parte dalle palle di adesso?
  function tiroValido(P, pk) {
    var r = spacchetta(pk); if (!r) return false;
    var cur = B.codStato(P.b);
    for (var i = 1; i < 16; i++) if (pk.s0.substr(i * 4, 4) !== cur.substr(i * 4, 4)) return false;
    if (!r.b0.on[0]) return false;
    if (P.mano) return postoOk(P.b, r.b0.x[0], r.b0.y[0], P.mano);
    return pk.s0.substr(0, 4) === cur.substr(0, 4);
  }
  function nuovaGara(reg, apre, seme, numero) {
    var P = B.nuovaPartita(reg, apre, seme); quantizza(P);
    return { P: P, gara: numero, ult: null, best: null, mira: null };
  }
  // un tiro (già controllato): le regole, l'ultimo tiro, il colpo più bello
  function eseguiTiro(G, pk, colpo, nomi) {
    var rec = spacchetta(pk); if (!rec) return null;
    var P = G.P, q = P.turno, id = G.gara + ":" + P.n, L = B.leggi(rec.ev);
    var c = colpoPulito(colpo);
    var es = B.applica(P, rec, c, nomi); quantizza(P);
    G.ult = { id: id, c: c, r: pk, q: q };
    if (es.voto > 0 && (!G.best || es.voto >= G.best.v)) G.best = { v: es.voto, r: pk, c: c, q: q, testo: testoBello(L, es, nomi[q], P) };
    G.mira = null;
    return { es: es, ms: Math.round(rec.fr * 1000 / B.FPS) + 550, q: q };
  }
  function testoBello(L, es, nome, G0) {
    var gi = B.giocoDi(G0), N = B.ultimaDi(G0);
    if (es.fine) return nome + ": " + (gi === "8" ? "la nera" : "la " + N) + ", e vince";
    var mie = L.imbucate.filter(function (x) { return gi !== "8" || x[0] !== 8; });
    if (mie.length >= 2) return nome + ": " + mie.length + " palle in un colpo";
    var x = mie[0]; if (!x) return nome;
    return nome + ": " + (x[0] === 11 || x[0] === 8 ? "l'" : "la ") + x[0] + (x[2] ? " di sponda" : x[3] ? " di rimpallo" : "");
  }
  // la foto della partita (uguale per tutti i modi; online ci sono anche i campi della stanza)
  function vmDa(G, o) {
    var P = G.P, v = { fase: P.fase, gara: G.gara, n: P.n, b: B.codStato(P.b), turno: P.turno, apre: P.apre, gruppi: P.gruppi, mano: P.mano, apertura: P.apertura,
      vinte: P.vinte, partitaN: P.partitaN, reg: P.reg, msg: P.msg, vincitore: P.vincitore, motivo: P.motivo, vincePausa: P.vincePausa == null ? null : P.vincePausa, ult: G.ult, mira: G.mira || null, tiri: P.tiri || 1, libero: !!P.libero };
    if (P.fase === "fine") { v.best = G.best ? { r: G.best.r, c: G.best.c, q: G.best.q, testo: G.best.testo, id: "best" } : null; v.stat = P.stat; }
    for (var k in o) v[k] = o[k];
    return v;
  }
  function classificaDi(nomi, v, botQ) {
    var r = [{ nome: nomi[v], pos: 1 }, { nome: nomi[1 - v], pos: 2 }];
    if (botQ != null) r.forEach(function (x) { if (x.nome === nomi[botQ]) x.bot = true; });
    return r;
  }
  // il Bot: sceglie il colpo e lo calcola (la registrazione)
  function tiroBot(P, liv, fatto) {
    B.sceltaBot(P, P.turno, liv, function (c) {
      var b0 = B.copiaB(P.b); b0.x[0] = c.cx; b0.y[0] = c.cy; b0.on[0] = true;
      b0 = B.decStato(B.codStato(b0));
      if (P.mano && !postoOk(P.b, b0.x[0], b0.y[0], P.mano)) { var pv = B.postoVicino(P.b, c.cx, c.cy, P.mano); b0.x[0] = pv[0]; b0.y[0] = pv[1]; b0 = B.decStato(B.codStato(b0)); }
      c.cx = b0.x[0]; c.cy = b0.y[0];
      if (!B.serveChiamata(P, P.turno)) c.buca = null;
      else if (c.buca == null) c.buca = bucaVerso(null, b0, c);   // (anche il Bot dice la buca: quella dove va la palla mirata)
      var rec = B.simula(b0, c, { reg: true });
      fatto(c, impacchetta(rec, b0));
    });
  }

  // ---- trofei (per dopo: ora si contano solo i numeri) ----
  function salvaStat(vm, io, cb) {
    if (cb.guarda || cb.spettatore || io == null || !vm.stat) return;
    if (!(window.SGNube && SGNube.disponibile && SGNube.disponibile() && SGNube.profilo())) return;
    var s = vm.stat[io] || {}, vinta = vm.vincitore === io, online = !cb.locale, bot = !!cb.bot;
    if (cb.locale && !cb.bot) { SGNube.salvaProgressi(null, "biliardo", [["partite", 1], ["imbucate", s.imbucate || 0]]); return; }
    var c = { partite: 1, vinte: vinta, online: online, vinteOnline: online && vinta, imbucate: s.imbucate || 0, sponde: s.sponde || 0, rimpalli: s.combo || 0,
      vinteFacile: bot && cb.liv === "facile" && vinta, vinteMedio: bot && cb.liv === "medio" && vinta, vinteDifficile: bot && cb.liv === "difficile" && vinta };
    var incrs = []; for (var k in c) if (c[k]) incrs.push([k, +c[k]]);
    SGNube.salvaProgressi(null, "biliardo", incrs, [["serieMax", s.serieMax || 0]]);
  }

  // =========================================================
  //  REGISTRAZIONE
  // =========================================================
  SG.registra({
    id: "biliardo",
    tema: "oro",
    nome: "Biliardo",
    icona: "🎱",
    descrizione: "Palla 8, 9 o 10 sul tavolo viola: mira col dito, dosa la forza, metti l'effetto. Contro il Bot, in due sullo stesso telefono o online.",
    giocatoriMin: 1, giocatoriMax: 8, difficolta: 2,
    postiOnline: 2,
    riprende: true,
    ritardatari: "partita",
    modi: [{ modo: "bot", icona: "🤖", nome: "Contro il Bot", sotto: "Giochi da solo" },
      { modo: "telefono", icona: "📱", nome: "Su questo telefono", sotto: "In due (o di più: chi vince resta)", amici: true }],
    regole: [
      "<b>🎱 Palla 8.</b> Ci sono le <b>piene</b> (1-7), le <b>spezzate</b> (9-15) e la <b>nera</b> (8). Chi imbuca per primo una palla prende quel gruppo; l'altro ha l'altro.",
      "<b>Come si tira:</b> appoggia il dito dove vuoi sul tavolo e giralo intorno alla bianca: la stecca gira con lui, da dov'era (la rotella in basso ritocca di poco), poi tira la barra della <b>forza</b> e lascia. La pallina bianca in basso è l'<b>effetto</b>: colpo sopra la bianca va avanti, sotto torna indietro, di lato cambia il rimbalzo sulle sponde.",
      "Se imbuchi una tua palla <b>tiri ancora</b>. Se no tocca all'altro.",
      "<b>Fallo</b> (la bianca in buca, nessuna palla toccata, toccata prima una palla dell'altro o la nera, nessuna palla sulla sponda dopo il colpo): l'altro ha la <b>palla in mano</b> e mette la bianca dove vuole.",
      "Finite le tue palle tocca alla <b>nera</b>: tocchi la buca dove la tiri e la imbuchi lì. Vince chi la imbuca bene. Perde chi la imbuca prima del tempo, in un'altra buca, o insieme alla bianca.",
      "In apertura la nera che entra torna al suo posto: non si vince e non si perde.",
      "<b>Il regolamento (⚙️).</b> <b>Ufficiale</b>: come sopra. <b>Da bar</b>: dopo un fallo la bianca riparte da sotto la linea, la nera va in qualsiasi buca e non c'è la regola della sponda. <b>All'inglese</b>: dopo un fallo l'altro ha <b>due tiri</b> e il primo è libero (può colpire prima qualunque palla); la bianca resta dov'è, o va sotto la linea se era in buca.",
      "<b>9️⃣ Palla 9.</b> Nove palle a rombo. Si colpisce sempre prima la palla <b>più bassa</b> che c'è sul tavolo; qualunque palla entri, si tira ancora. Vince chi imbuca la <b>9</b> senza fallo, anche in apertura o di rimpallo. Dopo un fallo l'altro ha la palla in mano (e se era entrata la 9, torna sul punto).",
      "<b>🔟 Palla 10.</b> Come la 9, con dieci palle, ma a ogni tiro si dice la <b>buca</b>: la tocchi, o vale quella dove va la palla mirata. Vale solo la palla che entra lì; se no tocca all'altro. La 10 fa vincere solo nella buca detta.",
      "<b>🎯 Buche strette (⚙️):</b> la bocca delle buche è più stretta, come nei tornei. Entra solo il tiro preciso."
    ],
    riassunto: function (imp) {
      imp = imp || {};
      var reg = B.regoleDa(imp), r = [];
      if (reg.gioco === "9") r.push("9️⃣ Palla 9"); else if (reg.gioco === "10") r.push("🔟 Palla 10");
      else { r.push("🎱 Palla 8"); r.push(reg.stile === "bar" ? "da bar" : reg.stile === "inglese" ? "all'inglese" : reg.nera === "libera" ? "nera in qualsiasi buca" : "nera chiamata"); }
      if (reg.buche === "strette") r.push("🎯 buche strette");
      if (+imp.partite === 3) r.push("al meglio di 3");
      if (imp.tempo === 0 || imp.tempo === "0") r.push("senza tempo"); else r.push((+imp.tempo || 45) + " s a tiro");
      return r.join(" · ");
    },
    impostazioni: function (box, dove, aiuti) {
      var el = aiuti.el;
      dove.modo = aiuti.torneo ? "telefono" : (aiuti.modo || (aiuti.sala ? "online" : "bot"));
      dove.torneo = !!aiuti.torneo;
      dove.difficolta = LIV[dove.difficolta] ? dove.difficolta : "medio";
      dove.gioco = String(dove.gioco) === "9" || String(dove.gioco) === "10" ? String(dove.gioco) : "8";
      dove.stile = dove.stile === "bar" || dove.stile === "inglese" ? dove.stile : "ufficiale";
      dove.buche = dove.buche === "strette" ? "strette" : "normali";
      dove.linea = dove.linea === "lunga" || dove.linea === "corta" ? dove.linea : "normale";
      dove.nera = dove.nera === "libera" ? "libera" : "chiamata";
      dove.sponda = dove.sponda !== false;
      dove.tempo = [0, 30, 45, 60].indexOf(+dove.tempo) >= 0 && dove.tempo !== "" && dove.tempo != null ? +dove.tempo : 45;
      dove.partite = +dove.partite === 3 ? 3 : 1;
      var righe = {};
      function mostra(k, si) { var r = righe[k]; if (!r) return; r[0].style.display = si ? "" : "none"; r[1].style.display = si ? "grid" : "none"; }   // (la griglia resta a colonne)
      function vedi() {   // le scelte che servono solo in certi giochi
        var g8 = dove.gioco === "8";
        mostra("stile", g8); mostra("nera", g8 && dove.stile !== "bar"); mostra("sponda", !g8 || dove.stile === "ufficiale");
      }
      function scelta(titolo, chiave, voci, colonne) {
        var et = el("div", { class: "etichetta", style: "margin-top:10px", text: titolo });
        box.appendChild(et);
        var g = el("div", { class: "modo-griglia", style: "display:grid;gap:8px;grid-template-columns:repeat(" + colonne + ",minmax(0,1fr))" });
        voci.forEach(function (v) {
          var b = el("button", { class: "modo-chip" + (dove[chiave] === v[0] ? " attiva" : ""), style: "flex-direction:column;gap:2px;padding:10px 6px;justify-content:center;text-align:center;min-width:0",
            onclick: function () { dove[chiave] = v[0]; [].forEach.call(g.children, function (c) { c.classList.remove("attiva"); }); b.classList.add("attiva"); vedi(); } },
            [el("span", { class: "mi", style: "font-size:1.4rem", text: v[1] }), el("div", { class: "mt", style: "font-size:.95rem", text: v[2] }), v[3] ? el("div", { class: "ms", style: "font-size:.76rem", text: v[3] }) : null]);
          g.appendChild(b);
        });
        box.appendChild(g); righe[chiave] = [et, g];
      }
      if (dove.modo === "bot") scelta("Bravura del Bot", "difficolta", [["facile", "🙂", "Facile"], ["medio", "😐", "Medio"], ["difficile", "😠", "Difficile"]], 3);
      scelta("Gioco", "gioco", [["8", "🎱", "Palla 8", "Piene e spezzate"], ["9", "9️⃣", "Palla 9", "Vince la 9"], ["10", "🔟", "Palla 10", "Si dice la buca"]], 3);
      scelta("Regolamento", "stile", [["ufficiale", "⚖️", "Ufficiale", "Palla in mano ovunque"], ["bar", "🍺", "Da bar", "Bianca sotto la linea"], ["inglese", "🎩", "All'inglese", "Due tiri dopo un fallo"]], 3);
      scelta("Linea di mira", "linea", [["lunga", "📏", "Lunga", "Fino in buca"], ["normale", "🎯", "Normale", "Corta da lontano"], ["corta", "🤏", "Corta", "Per esperti"]], 3);
      scelta("La nera", "nera", [["chiamata", "👆", "Tocca la buca", "Dici dove va"], ["libera", "🎱", "Qualsiasi buca"]], 2);
      scelta("Regola della sponda", "sponda", [[true, "↩️", "Sì", "Dopo il colpo una palla tocca la sponda"], [false, "🚫", "No"]], 2);
      scelta("Buche", "buche", [["normali", "🕳️", "Normali"], ["strette", "🎯", "Strette", "Come nei tornei"]], 2);
      if (dove.modo === "online") scelta("Tempo per tiro", "tempo", [[30, "⚡", "30 s"], [45, "⏱️", "45 s"], [60, "🐢", "60 s"], [0, "♾️", "Senza"]], 4);
      if (!aiuti.torneo) scelta("Partite", "partite", [[1, "1️⃣", "Una"], [3, "🏆", "Al meglio di 3"]], 2);
      vedi();
      if (dove.modo === "online" && !aiuti.sala) box.appendChild(el("div", { class: "link-avviso", text: (window.SGNet && SGNet.disponibile()) ? "Apri la stanza e invita l'altro col tasto 📤: entra dal suo telefono (gli altri guardano)." : "Qui il collegamento non è disponibile: funziona quando il gioco è aperto dal sito pubblicato online." }));
    },
    avvia: function (t) {
      var imp = t.impostazioni || {};
      if (t.linkParams && t.linkParams.stanza) return t.linkParams.guarda ? guarda(t, t.linkParams.stanza) : ospite(t, t.linkParams.stanza);
      if (imp.modo === "online") return host(t);
      return locale(t, imp.modo === "telefono" ? "telefono" : "bot", LIV[imp.difficolta] ? imp.difficolta : "medio", !!imp.torneo, imp);
    }
  });

  // =========================================================
  //  STILE
  // =========================================================
  var cssFatto = false;
  function stile() {
    if (cssFatto) return; cssFatto = true;
    var st = document.createElement("style"); st.id = "sg-biliardo-css";
    st.textContent = [
      ".schermata.bi-piena{padding:0!important;min-height:0;height:var(--alt,100dvh);overflow:hidden}",
      ".schermata.bi-piena>.piede,.schermata.bi-piena>.testa{display:none}",
      ".schermata.bi-piena>.contenuto{height:100%;margin:0;padding:0}",
      ".bi-scena{position:relative;height:var(--alt,100dvh);overflow:hidden;user-select:none;-webkit-user-select:none;touch-action:none;-webkit-touch-callout:none;",
      "background:radial-gradient(ellipse at 50% 42%,rgba(255,190,110,.13),rgba(0,0,0,0) 62%),linear-gradient(180deg,#14182c,#090b16);font-family:'SG Testo',system-ui,sans-serif;color:#f4f5fb}",
      ".bi-sala{position:absolute;inset:0;background-size:cover;background-position:center;opacity:0;transition:opacity .6s}",
      ".bi-sala.on{opacity:1}",
      ".bi-scena canvas{position:absolute;left:0;top:0}",
      ".bi-hud{position:absolute;left:6px;right:6px;top:calc(6px + env(safe-area-inset-top));height:54px;display:flex;align-items:center;gap:6px;z-index:5}",
      ".bi-esci{flex:0 0 34px;height:44px;border-radius:12px;border:1px solid rgba(255,255,255,.1);background:rgba(30,36,62,.7);color:#fff;font-size:1.35rem;font-weight:800;line-height:1;padding:0;cursor:pointer}",
      ".bi-pl{--c:#ff4f86;flex:1 1 0;min-width:0;height:54px;border-radius:16px;background:rgba(30,36,62,.66);border:1px solid rgba(255,255,255,.09);box-shadow:inset 0 1px 0 rgba(255,255,255,.06),0 10px 22px -12px rgba(0,0,0,.8);",
      "display:flex;align-items:center;gap:7px;padding:0 7px;position:relative;opacity:.72;transition:opacity .3s,box-shadow .3s,border-color .3s}",
      ".bi-pl.lui{flex-direction:row-reverse;text-align:right}",
      ".bi-pl.attivo{opacity:1;border-color:var(--c);box-shadow:0 0 0 1px var(--c),0 0 18px -4px var(--c),inset 0 1px 0 rgba(255,255,255,.08)}",
      ".bi-gt{flex:0 0 auto;width:38px;height:38px;border-radius:50%;position:relative;display:grid;place-items:center;font-size:1.4rem}",
      ".bi-gt svg{width:100%;height:100%;display:block}",
      ".bi-gt.tempo::after{content:'';position:absolute;inset:-4px;border-radius:50%;background:conic-gradient(var(--c) 0 var(--t,100%),rgba(255,255,255,.12) var(--t,100%) 100%);",
      "-webkit-mask:radial-gradient(circle,transparent 21px,#000 21.5px);mask:radial-gradient(circle,transparent 21px,#000 21.5px)}",
      ".bi-info{min-width:0;display:flex;flex-direction:column;gap:3px}",
      ".bi-info b{font-size:14.5px;font-weight:800;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
      ".bi-info b.due{white-space:normal;line-height:1.1;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow-wrap:anywhere}",   // (il nome lungo su due righe, non coi puntini)
      ".bi-info small{font-size:11.5px;color:#a6acc8;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
      ".bi-palle{display:flex;gap:2px;align-items:center;min-width:0;overflow:hidden}",
      ".bi-pl.lui .bi-palle{flex-direction:row-reverse}",
      ".bi-mb{width:var(--mb,11px);height:var(--mb,11px);border-radius:50%;flex:0 0 auto;background:radial-gradient(circle at 34% 30%,rgba(255,255,255,.75),rgba(255,255,255,0) 42%),radial-gradient(circle,rgba(0,0,0,0) 55%,rgba(0,0,0,.35)),var(--b)}",
      ".bi-mb.r{background:radial-gradient(circle at 34% 30%,rgba(255,255,255,.75),rgba(255,255,255,0) 42%),radial-gradient(circle,rgba(0,0,0,0) 55%,rgba(0,0,0,.3)),linear-gradient(#f3f1ea 0 27%,var(--b) 27% 73%,#f3f1ea 73%)}",
      ".bi-mb.via{opacity:.25;filter:grayscale(1) brightness(.7)}",
      ".bi-pl small.nera{color:#ffd24a}",
      ".bi-centro{flex:0 0 44px;display:flex;flex-direction:column;align-items:center;gap:2px}",
      ".bi-otto{width:26px;height:26px;border-radius:50%;background:radial-gradient(circle at 34% 30%,rgba(255,255,255,.55),rgba(255,255,255,0) 40%),#111;display:grid;place-items:center;box-shadow:0 3px 8px -2px rgba(0,0,0,.8)}",
      ".bi-otto.r{background:radial-gradient(circle at 34% 30%,rgba(255,255,255,.55),rgba(255,255,255,0) 40%),linear-gradient(#f3f1ea 0 24%,var(--b) 24% 76%,#f3f1ea 76%)}",
      ".bi-otto i{width:12px;height:12px;border-radius:50%;background:#f4f2ea;color:#111;font:800 9px/12px 'SG Testo',system-ui;font-style:normal;text-align:center}",
      ".bi-centro small{font-size:12px;font-weight:800;font-variant-numeric:tabular-nums;white-space:nowrap}",
      ".bi-centro small.poco{color:#ff6b78}",
      ".bi-banner{position:absolute;left:50%;z-index:7;transform:translate(-50%,-6px);max-width:calc(100% - 24px);width:max-content;text-align:center;padding:7px 14px;border-radius:16px;",
      "background:rgba(21,26,46,.95);border:1px solid rgba(255,255,255,.14);box-shadow:0 10px 24px -10px rgba(0,0,0,.9);font-size:13.5px;font-weight:700;line-height:1.35;opacity:0;transition:opacity .25s,transform .25s;pointer-events:none}",
      ".bi-banner.on{opacity:1;transform:translate(-50%,0)}",
      ".bi-banner .sotto{display:block;font-size:12.5px;color:#ffd27a;font-weight:700}",
      ".bi-banner .rossa{color:#ff6b78}",
      ".bi-banner:not(.on) .riv{pointer-events:none}",
      ".bi-banner .oro{color:#ffd24a}",
      ".bi-banner .riv{display:block;margin:6px auto 0;font-size:12px;font-weight:800;color:#ff6d97;border:1px solid rgba(255,77,134,.5);border-radius:999px;padding:3px 10px;background:none;font-family:inherit;cursor:pointer;pointer-events:auto}",
      ".bi-pan{position:absolute;left:6px;right:6px;bottom:calc(6px + env(safe-area-inset-bottom));z-index:5;border-radius:18px;background:rgba(21,26,46,.9);border:1px solid rgba(255,255,255,.09);",
      "box-shadow:inset 0 1px 0 rgba(255,255,255,.06),0 -8px 22px -14px rgba(0,0,0,.8)}",
      ".bi-pan.via{display:none}",
      ".bi-pa{display:grid;grid-template-columns:62px 1fr;grid-template-rows:1fr 1fr;gap:7px 10px;padding:8px 12px 8px 8px;height:100%;box-sizing:border-box}",
      ".bi-pa.spento .bi-rot,.bi-pa.spento .bi-bar,.bi-pa.spento .bi-effb{opacity:.35;pointer-events:none}",
      ".bi-effb{grid-row:1/3;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;cursor:pointer}",
      ".bi-effb small{font-size:11px;color:#a6acc8;font-weight:700}",
      ".bi-eff{width:48px;height:48px;border-radius:50%;position:relative;background:radial-gradient(circle at 36% 30%,#fff,#ecebe4 40%,#bdbab0 88%,#9d9a91);box-shadow:0 4px 12px -4px rgba(0,0,0,.8)}",
      ".bi-eff::before,.bi-eff::after{content:'';position:absolute;background:rgba(0,0,0,.14)}",
      ".bi-eff::before{left:50%;top:8%;bottom:8%;width:1px}.bi-eff::after{top:50%;left:8%;right:8%;height:1px}",
      ".bi-eff i{position:absolute;width:10px;height:10px;border-radius:50%;background:#e0225a;box-shadow:0 0 0 2px rgba(255,255,255,.85),0 0 8px #e0225a;left:calc(50% + var(--ex,0) * 34px - 5px);top:calc(50% + var(--ey,0) * 34px - 5px)}",
      ".bi-rot{position:relative;border-radius:12px;overflow:hidden;cursor:ew-resize;touch-action:none;border:1px solid rgba(255,255,255,.1);",
      "background:repeating-linear-gradient(90deg,rgba(255,255,255,0) 0 6px,rgba(255,255,255,.16) 6px 7px,rgba(0,0,0,.25) 7px 8px),linear-gradient(180deg,#0b0e1c,#262c4a 50%,#0b0e1c);background-position:var(--rx,0) 0,0 0}",
      ".bi-rot::after{content:'';position:absolute;left:50%;top:4px;bottom:4px;width:2px;margin-left:-1px;background:#e0225a;box-shadow:0 0 8px #e0225a;border-radius:2px}",
      ".bi-rot::before{content:'';position:absolute;inset:0;background:linear-gradient(90deg,#0d1020 0,rgba(13,16,32,0) 28%,rgba(13,16,32,0) 72%,#0d1020)}",
      ".bi-scr{position:absolute;inset:0;display:flex;align-items:center;justify-content:space-between;padding:0 10px;font-size:11.5px;font-weight:800;color:rgba(244,245,251,.55);z-index:2;pointer-events:none}",
      ".bi-bar{position:relative;border-radius:999px;cursor:pointer;touch-action:none;background:linear-gradient(180deg,#0b0e1c,#1a1f38);border:1px solid rgba(255,255,255,.1)}",
      ".bi-bar .liv{position:absolute;left:0;top:0;bottom:0;width:var(--f,0%);border-radius:999px;background:linear-gradient(90deg,#c8174f,#e0225a 55%,#ff9a4a)}",
      ".bi-bar .pom{position:absolute;top:50%;left:var(--f,0%);width:26px;height:26px;margin:-13px 0 0 -13px;border-radius:50%;background:radial-gradient(circle at 40% 35%,#fff,#d9dbe6);box-shadow:0 2px 8px rgba(0,0,0,.6);z-index:3;transition:transform .15s}",
      ".bi-bar.tira .pom{transform:scale(1.15)}",
      ".bi-bar .bi-scr{color:#fff;text-shadow:0 1px 2px rgba(0,0,0,.6);padding-left:30px}",
      ".bi-stato{height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;padding:6px 10px;box-sizing:border-box;text-align:center}",
      ".bi-stato p{margin:0;font-size:15px;font-weight:800;line-height:1.3}",
      ".bi-stato p small{display:block;font-size:12px;color:#a6acc8;font-weight:700}",
      ".bi-stato .sl-faccine{margin:0}",
      ".bi-fine{position:absolute;left:6px;right:6px;bottom:calc(6px + env(safe-area-inset-bottom));z-index:6;border-radius:20px;padding:12px 12px 10px;background:rgba(21,26,46,.96);border:1px solid rgba(255,255,255,.12);",
      "box-shadow:0 -10px 30px -12px rgba(0,0,0,.9);display:none;flex-direction:column;gap:8px;text-align:center}",
      ".bi-fine.on{display:flex}",
      ".bi-fine h3{margin:0;font-size:1.35rem;font-weight:800}",
      ".bi-fine p{margin:0;font-size:.92rem;color:#c7cbe0;font-weight:700;line-height:1.35}",
      ".bi-fine .tasti{display:flex;gap:8px;flex-wrap:wrap;justify-content:center}",
      ".bi-fine .tasti .btn{flex:1 1 0;min-width:0;margin:0}",
      ".bi-fine .sl-faccine{flex:1 1 100%}",
      ".bi-rivedi{align-self:center;font-family:inherit;font-size:.92rem;font-weight:800;color:#ff6d97;border:1px solid rgba(255,77,134,.5);border-radius:999px;padding:7px 14px;background:rgba(224,34,90,.08);cursor:pointer}",
      ".bi-lente{position:absolute;z-index:4;border-radius:50%;border:2px solid rgba(255,255,255,.85);overflow:hidden;box-shadow:0 0 0 4px rgba(13,16,32,.55),0 10px 24px -8px rgba(0,0,0,.9);pointer-events:none;display:none}",
      ".bi-lente.on{display:block}",
      ".bi-lente canvas{position:static;width:100%;height:100%}",
      ".bi-etic{position:absolute;z-index:4;font-size:12px;font-weight:800;padding:2px 8px;border-radius:999px;background:rgba(13,16,32,.85);color:#ffd24a;border:1px solid rgba(255,210,74,.6);transform:translate(-50%,-50%);white-space:nowrap;pointer-events:none;display:none}",
      ".bi-etic.on{display:block}",
      ".bi-passa{position:absolute;left:50%;top:44%;z-index:8;transform:translate(-50%,-50%) scale(.9);padding:16px 22px;border-radius:22px;background:rgba(21,26,46,.96);border:1px solid rgba(255,255,255,.16);",
      "box-shadow:0 20px 40px -12px rgba(0,0,0,.9);font-size:1.5rem;font-weight:800;opacity:0;transition:opacity .25s,transform .25s;pointer-events:none;white-space:nowrap}",
      ".bi-passa.on{opacity:1;transform:translate(-50%,-50%) scale(1)}",
      ".bi-velo{position:absolute;inset:0;z-index:9;background:rgba(9,11,22,.62);display:none;align-items:center;justify-content:center;flex-direction:column;gap:14px}",
      ".bi-velo.on{display:flex}",
      ".bi-velo h4{margin:0;font-size:1.1rem;font-weight:800}",
      ".bi-velo p{margin:0;font-size:.85rem;color:#c7cbe0;font-weight:700;text-align:center;max-width:260px;line-height:1.35}",
      ".bi-big{--d:200px;width:var(--d);height:var(--d);border-radius:50%;position:relative;touch-action:none;cursor:crosshair;background:radial-gradient(circle at 36% 30%,#fff,#ecebe4 40%,#bdbab0 88%,#9d9a91);box-shadow:0 14px 34px -10px rgba(0,0,0,.9)}",
      ".bi-big::before,.bi-big::after{content:'';position:absolute;background:rgba(0,0,0,.12)}",
      ".bi-big::before{left:50%;top:6%;bottom:6%;width:1px}.bi-big::after{top:50%;left:6%;right:6%;height:1px}",
      ".bi-big b{position:absolute;inset:12.5%;border-radius:50%;border:1.5px dashed rgba(0,0,0,.18)}",
      ".bi-big i{position:absolute;width:22px;height:22px;border-radius:50%;background:#e0225a;box-shadow:0 0 0 3px rgba(255,255,255,.9),0 0 12px #e0225a;left:calc(50% + var(--ex,0) * var(--d) * .75 - 11px);top:calc(50% + var(--ey,0) * var(--d) * .75 - 11px)}",
      ".bi-velo .tasti{display:flex;gap:10px;width:min(320px,86%)}",
      ".bi-velo .tasti .btn{flex:1 1 0;min-width:0;width:auto;margin:0;white-space:nowrap;padding:12px 8px;font-size:1rem}",
      ".bi-attesa{font-size:1.1rem;line-height:1.5;text-align:center;margin:30vh 0 0}",
      "@media (max-height:700px){.bi-hud{height:48px}.bi-pl{height:48px}.bi-gt{width:32px;height:32px}.bi-gt.tempo::after{-webkit-mask:radial-gradient(circle,transparent 18px,#000 18.5px);mask:radial-gradient(circle,transparent 18px,#000 18.5px)}",
      ".bi-info b{font-size:13.5px}.bi-palle{gap:1.5px;--mb:10px}.bi-esci{height:40px}}"
    ].join("");
    document.head.appendChild(st);
  }

  // =========================================================
  //  IL TAVOLO (uguale per tutti i modi): si costruisce una volta e poi si aggiorna a pezzi
  //  cb = { mio: 0|1|null, locale, bot, liv, sonoHost, guarda, spettatore, torneo, hostVia,
  //         onTiro(colpo, pk, id), onMira(m, id), onRivincita, onSaletta, onEsci, onAvanti, testoRivincita, notaFine }
  // =========================================================
  var UIORA = null;   // il tavolo di adesso (per le prove)
  function creaTavolo(t) {
    stile();
    var el = t.el, ui = { t: t, vm: null, cb: null, st: { x: [], y: [], on: [], M: [], f: [] }, anim: null, inAttesa: null, ultVisto: null, mioTiro: null, msgVisto: -1,
      ctrl: { n: null }, fL: [], miraLive: null, scadenza: 0, inviato: null, firme: {}, geo: null, raf: 0, sporco: false, morto: false };
    for (var i = 0; i < 16; i++) { ui.st.x.push(0); ui.st.y.push(0); ui.st.on.push(false); ui.st.M.push(D.orientamento(i, 1)); ui.st.f.push({}); }
    UIORA = ui;
    ui.s = t.schermata({}); ui.s.classList.add("bi-piena");
    ui.scena = el("div", { class: "bi-scena" });
    ui.sala = el("div", { class: "bi-sala" });
    ui.cvT = el("canvas", { class: "bi-tav" }); ui.cvV = el("canvas", { class: "bi-viva" });
    // in alto: ‹, i due giocatori, la nera col tempo
    ui.hud = el("div", { class: "bi-hud" });
    ui.esci = el("button", { class: "bi-esci", text: "‹", "aria-label": "Esci", onclick: function () { indietro(ui); } });
    ui.hud.appendChild(ui.esci);
    ui.pl = [0, 1].map(function (q) {
      var p = { box: el("div", { class: "bi-pl" + (q ? " lui" : "") }), gt: el("div", { class: "bi-gt" }), nome: el("b"), sotto: el("div", { class: "bi-palle" }) };
      p.box.style.setProperty("--c", PCOL[q]);
      p.box.appendChild(p.gt); p.box.appendChild(el("div", { class: "bi-info" }, [p.nome, p.sotto]));
      return p;
    });
    ui.centro = el("div", { class: "bi-centro" }, [el("div", { class: "bi-otto", html: "<i>8</i>" })]);
    ui.centroTx = el("small", { text: "" }); ui.centro.appendChild(ui.centroTx);
    ui.hud.appendChild(ui.pl[0].box); ui.hud.appendChild(ui.centro); ui.hud.appendChild(ui.pl[1].box);
    ui.banner = el("div", { class: "bi-banner" });
    ui.lente = el("div", { class: "bi-lente" }); ui.cvL = el("canvas"); ui.lente.appendChild(ui.cvL);
    ui.etic = el("div", { class: "bi-etic", text: "🎱 Qui" });
    ui.passa = el("div", { class: "bi-passa" });
    // in basso: i comandi (o chi gioca)
    ui.pan = el("div", { class: "bi-pan" });
    ui.pa = el("div", { class: "bi-pa" });
    ui.effb = el("div", { class: "bi-effb", onclick: function () { apriEffetto(ui); } }, [ui.eff = el("div", { class: "bi-eff" }, [el("i")]), el("small", { text: "Effetto" })]);
    ui.rot = el("div", { class: "bi-rot" }, [el("span", { class: "bi-scr", html: "<span>◀</span><span>Ritocca la mira</span><span>▶</span>" })]);
    ui.bar = el("div", { class: "bi-bar" }, [el("div", { class: "liv" }), ui.barScr = el("span", { class: "bi-scr", html: "<span>Forza: tira e lascia</span><span></span>" }), el("i", { class: "pom" })]);
    ui.pa.appendChild(ui.effb); ui.pa.appendChild(ui.rot); ui.pa.appendChild(ui.bar);
    ui.stato = el("div", { class: "bi-stato" });
    ui.pan.appendChild(ui.pa); ui.pan.appendChild(ui.stato);
    ui.fine = el("div", { class: "bi-fine" });
    // l'effetto: la bianca grande
    ui.velo = el("div", { class: "bi-velo", onclick: function (e) { if (e.target === ui.velo) chiudiEffetto(ui); } });
    ui.big = el("div", { class: "bi-big" }, [el("b"), el("i")]);
    ui.velo.appendChild(el("h4", { text: "Dove colpisci la bianca?" }));
    ui.velo.appendChild(ui.big);
    ui.velo.appendChild(el("p", { text: "Sopra: dopo il colpo va avanti. Sotto: torna indietro. Di lato: cambia il rimbalzo sulle sponde." }));
    ui.velo.appendChild(el("div", { class: "tasti" }, [
      el("button", { class: "btn btn-fantasma", text: "◎ Al centro", onclick: function () { ui.ctrl.ex = 0; ui.ctrl.ey = 0; segnaEffetto(ui); } }),
      el("button", { class: "btn btn-primario", text: "Fatto", onclick: function () { chiudiEffetto(ui); } })]));
    [ui.sala, ui.cvT, ui.cvV, ui.hud, ui.banner, ui.lente, ui.etic, ui.pan, ui.fine, ui.passa, ui.velo].forEach(function (n) { ui.scena.appendChild(n); });
    ui.s._contenuto.appendChild(ui.scena);
    t.mostra(ui.s);
    ui.gT = ui.cvT.getContext("2d"); ui.gV = ui.cvV.getContext("2d"); ui.gL = ui.cvL.getContext("2d");
    // la sala di Gemini, se c'è
    if (SALA_PRONTA) { var img = new Image(); img.onload = function () { ui.sala.style.backgroundImage = "url(" + img.src + ")"; ui.sala.classList.add("on"); }; img.src = "carte/biliardo/sala.webp"; }
    comandi(ui);
    if (window.ResizeObserver) { ui.ro = new ResizeObserver(function () { if (vivo(ui)) { misura(ui); sporca(ui); } }); ui.ro.observe(ui.scena); }
    else window.addEventListener("resize", function () { if (vivo(ui)) { misura(ui); sporca(ui); } });
    misura(ui);
    return ui;
  }
  function vivo(ui) { if (ui.morto) return false; if (!document.body.contains(ui.s)) { ui.morto = true; if (ui.ro) ui.ro.disconnect(); return false; } return true; }
  function misura(ui) {
    var VW = ui.scena.clientWidth || window.innerWidth, VH = ui.scena.clientHeight || window.innerHeight;
    if (!VW || !VH) return;
    var basso = VH < 700, targa = !!ui.targa;
    var HUD = (basso ? 48 : 54) + 12, PAN = targa ? 64 : (basso ? 80 : 90) + 12;
    var bordo = B.CU + B.LE, spazio = VH - HUD - PAN - (basso ? 6 : 14);
    var W = Math.floor(Math.min((VW - 12) / (1 + 2 * bordo), spazio / (2 + 2 * bordo)));
    var dpr = Math.min(3, window.devicePixelRatio || 1);
    var OX = Math.round((VW - W) / 2), OY = Math.round(HUD + (basso ? 3 : 7) + (spazio - (2 + 2 * bordo) * W) / 2 + bordo * W);
    var geo = { VW: VW, VH: VH, W: W, OX: OX, OY: OY, dpr: dpr, HUD: HUD, PAN: PAN };
    var k = [VW, VH, W, dpr, B.tavoloOra()].join("|");
    ui.pan.style.height = (PAN - 12) + "px";
    if (ui.firme.misura === k) { ui.geo = geo; return; }
    ui.firme.misura = k; ui.geo = geo;
    [ui.cvT, ui.cvV].forEach(function (c) { c.width = Math.round(VW * dpr); c.height = Math.round(VH * dpr); c.style.width = VW + "px"; c.style.height = VH + "px"; });
    ui.gT.setTransform(dpr, 0, 0, dpr, 0, 0); ui.gT.clearRect(0, 0, VW, VH);
    D.tavolo(ui.gT, geo);
    ui.banner.style.top = Math.max(HUD - 2, OY - (B.CU + B.LE) * W + 4) + "px";
    var Lz = Math.round(Math.max(72, Math.min(100, W * 0.34))); ui.lente.style.width = ui.lente.style.height = Lz + "px";
    ui.cvL.width = ui.cvL.height = Math.round(Lz * dpr); ui.Lz = Lz;
  }
  function sporca(ui) {
    if (ui.raf) return;
    ui.raf = requestAnimationFrame(function (n) { ui.raf = 0; if (!vivo(ui)) return; passo(ui, n); });
  }
  function X(ui, u) { return ui.geo.OX + u * ui.geo.W; }
  function Y(ui, v) { return ui.geo.OY + v * ui.geo.W; }
  function daSchermo(ui, e) { var r = ui.scena.getBoundingClientRect(); return { x: (e.clientX - r.left - ui.geo.OX) / ui.geo.W, y: (e.clientY - r.top - ui.geo.OY) / ui.geo.W, px: e.clientX - r.left, py: e.clientY - r.top }; }

  // ---- di chi è il turno su questo telefono ----
  function mio(ui) { var cb = ui.cb, vm = ui.vm; if (!cb || !vm) return null; if (cb.locale && !cb.bot) return vm.turno; return cb.mio; }
  function botDiTurno(ui) { return !!(ui.vm && ui.vm.bot && ui.vm.bot[ui.vm.turno]); }
  function puoi(ui) {
    var vm = ui.vm, cb = ui.cb;
    if (!vm || !cb || vm.fase !== "gioco" || ui.anim || cb.guarda || cb.spettatore || cb.hostVia || ui.inviato) return false;
    if (botDiTurno(ui)) return false;
    if (mio(ui) !== vm.turno) return false;
    if (ui.scadenza && ora() > ui.scadenza) return false;
    return true;
  }
  function pseudoP(vm, b) { return { b: b, apertura: vm.apertura, gruppi: vm.gruppi, reg: vm.reg, libero: vm.libero }; }
  function tocca8(vm, b) { return !vm.apertura && B.tocca8(pseudoP(vm, b), vm.turno); }
  function chiamaBuca(vm, b) { return !!vm.reg && B.serveChiamata(pseudoP(vm, b), vm.turno); }   // bisogna dire la buca (la nera, o ogni tiro nella palla 10)
  function giocoVm(vm) { var g = vm && vm.reg && vm.reg.gioco; return g === "9" || g === "10" ? g : "8"; }

  // =========================================================
  //  AGGIORNARE: la foto arrivata. Se c'è un tiro nuovo, prima lo si guarda, poi la foto
  // =========================================================
  function aggiorna(ui, vm, cb) {
    if (!vivo(ui)) return;
    ui.cb = cb; if (!vm.__t) vm.__t = ora();
    var targa = !!(ui.t.guarda && !ui.t.eliminazione);
    if (targa !== !!ui.targa) { ui.targa = targa; ui.firme.misura = null; misura(ui); }
    if (ui.anim) { ui.inAttesa = vm; aggiornaPiccole(ui, vm); return; }
    if (vm.ult && vm.ult.id !== ui.ultVisto) {
      ui.ultVisto = vm.ult.id;
      if (ui.vm && ui.vm.gara === vm.gara && ui.mioTiro !== vm.ult.id) { ui.inAttesa = vm; guardaTiro(ui, vm.ult.r, { id: vm.ult.id, c: vm.ult.c }); return; }
    }
    applica(ui, vm);
  }
  // durante un tiro arrivano foto: solo il tempo in alto
  function aggiornaPiccole(ui, vm) { if (vm.resta != null) ui.restaArrivo = { r: vm.resta, t: vm.__t || ora() }; }
  function applica(ui, vm) {
    var prima = ui.vm, cb = ui.cb; ui.vm = vm; ui.inAttesa = null;
    if (B.usaTavolo(vm.reg && vm.reg.buche)) { ui.firme.misura = null; misura(ui); }   // (buche normali o strette: il tavolo si ridisegna)
    var b = B.decStato(vm.b) || B.vuoto();
    var nuovoTavolo = !prima || prima.gara !== vm.gara || prima.partitaN !== vm.partitaN;
    for (var i = 0; i < 16; i++) { ui.st.x[i] = b.x[i]; ui.st.y[i] = b.y[i]; ui.st.on[i] = b.on[i]; if (nuovoTavolo) ui.st.M[i] = D.orientamento(i, (vm.gara || 1) * 13 + (vm.partitaN || 1)); }
    ui.b = b;
    if (ui.inviato && (vm.n !== ui.inviato.n || vm.gara !== ui.inviato.g || vm.fase !== "gioco")) { clearTimeout(ui.inviato.to); ui.inviato = null; }
    // il turno nuovo: i comandi ripartono
    var tid = vm.gara + ":" + vm.n + ":" + vm.partitaN;
    if (ui.ctrl.n !== tid) nuoviComandi(ui, vm, b, tid);
    if (ui.miraLive && ui.miraLive.id !== vm.gara + ":" + vm.n) ui.miraLive = null;
    if (cb.guarda && vm.mira && vm.fase === "gioco") miraAltrui(ui, vm.gara + ":" + vm.n, vm.mira);
    // il tempo
    ui.restaArrivo = vm.resta != null ? { r: vm.resta, t: vm.__t || ora() } : null;
    ui.scadenza = vm.resta != null && vm.fase === "gioco" ? (vm.__t || ora()) + vm.resta - (cb.sonoHost || cb.locale ? 0 : ANTICIPO) : 0;
    hud(ui); pannello(ui); messaggi(ui, prima, vm);
    // tocca a te (online): un ding; sullo stesso telefono: passate il telefono
    if (prima && vm.fase === "gioco" && (prima.turno !== vm.turno || prima.fase !== "gioco")) {
      if (!cb.locale && !cb.guarda && cb.mio === vm.turno && document.visibilityState !== "hidden") setTimeout(function () { suono("turno"); }, 200);
      if (cb.locale && !cb.bot && !cb.torneo) passaTelefono(ui, vm.nomi[vm.turno]);
    }
    if (prima && prima.fase !== "fine" && vm.fase === "fine") fineEffetti(ui, vm, cb);
    if (vm.fase === "fine" && !prima) ui.fineVista = true;
    sporca(ui);
  }
  function nuoviComandi(ui, vm, b, tid) {
    var c = { n: tid, a: -Math.PI / 2, p: 0, ex: 0, ey: 0, cx: b.x[0], cy: b.y[0], buca: null, bucaFissa: false };
    if (vm.mano && b.on[0] !== false) {
      var ok = postoOk(b, c.cx, c.cy, vm.mano) && B.postoBuono(b, c.cx, c.cy, vm.mano);
      if (!ok) { var pv = B.postoVicino(b, c.cx, vm.mano === "linea" ? Math.max(c.cy, 1.62) : c.cy, vm.mano); c.cx = pv[0]; c.cy = pv[1]; }
    }
    if (vm.apertura) c.a = Math.atan2(B.PUNTO.y - c.cy, B.PUNTO.x - c.cx);
    else {   // verso la palla giusta più vicina
      var l = B.legali(pseudoP(vm, b), vm.turno) || [], best = 1e9;
      l.forEach(function (n) { if (!b.on[n]) return; var d = Math.hypot(b.x[n] - c.cx, b.y[n] - c.cy); if (d < best) { best = d; c.a = Math.atan2(b.y[n] - c.cy, b.x[n] - c.cx); } });
    }
    ui.ctrl = c; segnaEffetto(ui); segnaForza(ui);
  }

  // ---------- in alto: i giocatori ----------
  function gettoneHtml(om) {
    if (typeof om === "string") return esc(om);
    if (om && window.SGOmino) { try { return SGOmino.svg(om, { quadrato: true }); } catch (e) {} }
    return "🙂";
  }
  // una scritta che non ci sta si rimpicciolisce (mai tagliata coi puntini, se basta)
  function stringi(x, min) {
    x.style.fontSize = ""; if (x.scrollWidth <= x.clientWidth + 0.5) return;
    var fs = parseFloat(getComputedStyle(x).fontSize) || 14;
    while (fs > min && x.scrollWidth > x.clientWidth + 0.5) { fs -= 0.5; x.style.fontSize = fs + "px"; }
  }
  function stringiPalle(x) {   // le palline del gruppo: tutte e 7 sempre dentro il riquadro
    x.style.removeProperty("--mb"); if (x.scrollWidth <= x.clientWidth + 0.5) return;
    for (var mb = 10; mb >= 6; mb -= 0.5) { x.style.setProperty("--mb", mb + "px"); if (x.scrollWidth <= x.clientWidth + 0.5) return; }
  }
  function mini(lista, b) { return lista.map(function (n) { return "<i class='bi-mb" + (n > 8 ? " r" : "") + (b.on[n] ? "" : " via") + "' style='--b:" + D.colore(n) + "'></i>"; }).join(""); }
  function hud(ui) {
    var vm = ui.vm, b = ui.b, cb = ui.cb;
    [0, 1].forEach(function (q) {
      var p = ui.pl[q], om = vm.omini && vm.omini[q], f = (typeof om === "string" ? om : JSON.stringify(om || null));
      if (p.fOm !== f) { p.fOm = f; p.gt.innerHTML = gettoneHtml(om); }
      var nome = vm.nomi[q] || "…"; if (p.nome.textContent !== nome) { p.nome.textContent = nome; p.fFit = null; }
      var g = vm.gruppi && vm.gruppi[q], h, gi = giocoVm(vm);
      if (gi !== "8") {   // palla 9 e 10: chi tira vede la palla da colpire
        var low = B.piuBassa(b);
        h = vm.apertura ? "<small>" + (vm.turno === q ? "Apre" : "Aspetta") + "</small>"
          : vm.turno === q && vm.fase === "gioco" && low ? "<small class='nera'>Colpisci " + (low === 8 ? "l'8" : "la " + low) + "</small>" : "<small>Aspetta</small>";   // (senza pallina: così il numero non si taglia mai)
      } else if (!g) h = "<small>" + (vm.apertura ? (vm.turno === q ? "Apre" : "Tavolo aperto") : "Tavolo aperto") + "</small>";
      else {
        var lista = B.gruppo(g), finite = lista.every(function (n) { return !b.on[n]; });
        h = finite ? mini([8], b) + "<small class='nera' style='margin:0 4px'>La nera</small>" : mini(lista, b);
      }
      if (vm.tiri === 2 && vm.turno === q && vm.fase === "gioco") h += "<small class='nera' style='margin-left:4px'>✌️ 2 tiri</small>";
      if (vm.fase === "fine" && vm.vincitore === q) h = "<small class='nera'>🏆 Ha vinto</small>";
      if (vm.dorme && q === 1) h += "<small> 📱</small>";
      if (p.fH !== h) { p.fH = h; p.sotto.innerHTML = h; p.fFit = null; }
      if (p.fFit !== ui.firme.misura) { p.fFit = ui.firme.misura; p.nome.classList.remove("due"); stringi(p.nome, 10); if (p.nome.scrollWidth > p.nome.clientWidth) p.nome.classList.add("due"); [].forEach.call(p.sotto.querySelectorAll("small"), function (x) { stringi(x, 9); }); stringiPalle(p.sotto); }
      var att = vm.fase === "gioco" && vm.turno === q || (vm.fase === "fine" && vm.vincitore === q);
      if (p.box.classList.contains("attivo") !== att) p.box.classList.toggle("attivo", att);
      var tempo = att && vm.fase === "gioco" && !!ui.restaArrivo;
      if (p.gt.classList.contains("tempo") !== tempo) p.gt.classList.toggle("tempo", tempo);
    });
    var gC = giocoVm(vm); if (ui.fCentro !== gC) {
      ui.fCentro = gC; var ot = ui.centro.firstChild, N = gC === "10" ? 10 : gC === "9" ? 9 : 8;
      ot.classList.toggle("r", N !== 8); ot.style.setProperty("--b", D.colore(N)); ot.innerHTML = "<i>" + N + "</i>";
    }
    orologio(ui);
  }
  function orologio(ui) {
    var vm = ui.vm; if (!vm) return;
    var tx = "", poco = false;
    if (vm.fase === "gioco" && ui.restaArrivo && vm.reg && vm.reg.tempo) {
      var resta = Math.max(0, ui.restaArrivo.r - (ora() - ui.restaArrivo.t) - (ui.anim ? 0 : 0)), s = Math.ceil(resta / 1000), tot = vm.reg.tempo * 1000;
      tx = Math.floor(s / 60) + ":" + ("0" + (s % 60)).slice(-2); poco = s <= 10;
      var pc = Math.max(0, Math.min(100, resta / tot * 100)).toFixed(1) + "%";
      ui.pl[vm.turno].gt.style.setProperty("--t", pc);
    } else if (vm.reg && vm.reg.partite === 3) tx = vm.vinte[0] + "–" + vm.vinte[1];
    else if (vm.conto && (vm.conto[0] || vm.conto[1])) tx = vm.conto[0] + "–" + vm.conto[1];
    if (ui.centroTx.textContent !== tx) ui.centroTx.textContent = tx;
    if (ui.centroTx.classList.contains("poco") !== poco) ui.centroTx.classList.toggle("poco", poco);
  }

  // ---------- in basso: i comandi, o chi gioca, o la fine ----------
  function pannello(ui) {
    var vm = ui.vm, cb = ui.cb, el = ui.t.el;
    if (ui.targa && vm.fase !== "fine") { ui.pan.classList.add("via"); ui.fine.classList.remove("on"); return; }
    if (vm.fase === "fine") { ui.pan.classList.add("via"); finePannello(ui); return; }
    ui.fine.classList.remove("on"); ui.firme.fine = null;
    ui.pan.classList.remove("via");
    var tocca = mio(ui) === vm.turno && !cb.guarda && !cb.spettatore && !botDiTurno(ui) && vm.fase === "gioco";
    var modo = tocca ? "comandi" : "stato";
    ui.pa.style.display = modo === "comandi" ? "" : "none"; ui.stato.style.display = modo === "comandi" ? "none" : "";
    if (ui.pa.classList.contains("spento") !== !puoi(ui)) ui.pa.classList.toggle("spento", !puoi(ui));
    if (modo === "comandi") { ui.firme.stato = null; return; }
    var nome = esc(vm.nomi[vm.turno] || ""), testo, sotto = "";
    if (vm.fase === "pausa") { testo = "🏆 " + esc(vm.nomi[vm.vincePausa != null ? vm.vincePausa : vm.turno] || "") + " vince la partita " + (vm.partitaN) + " (" + vm.vinte[0] + "–" + vm.vinte[1] + ")"; sotto = "Si riparte con un triangolo nuovo…"; }
    else if (cb.hostVia) testo = "⏳ Aspettiamo " + esc(vm.nomi[0]) + "…";
    else if (botDiTurno(ui)) testo = "🤖 " + nome + " prende la mira…";
    else if (vm.dorme && vm.turno === 1) { testo = "⏳ Aspettiamo " + nome + " 📱"; sotto = "Ha bloccato il telefono: chiamalo a voce!"; }
    else if (cb.guarda || cb.spettatore) { testo = "👀 Tocca a " + nome; sotto = "Giocano in due: tu guardi"; }
    else testo = "⏳ Tocca a " + nome;
    var fa = !cb.locale && ui.t.faccine && !ui.targa;
    var f = testo + "|" + sotto + "|" + (fa ? 1 : 0) + (cb.spettatore ? "|s" : "");
    if (ui.firme.stato === f) return; ui.firme.stato = f;
    ui.stato.innerHTML = "";
    ui.stato.appendChild(el("p", { html: testo + (sotto ? "<small>" + esc(sotto) + "</small>" : "") }));
    if (fa) { var fc = ui.t.faccine(); if (fc) ui.stato.appendChild(fc); }
  }
  function finePannello(ui) {
    var vm = ui.vm, cb = ui.cb, el = ui.t.el, io = cb.locale && !cb.bot ? null : cb.mio, v = vm.vincitore;
    var tit = v == null ? "🏁 Fine" : (io === v ? "🏆 Hai vinto!" : (io != null && io !== v && !cb.guarda && !cb.spettatore ? "Ha vinto " + vm.nomi[v] : "🏆 Vince " + vm.nomi[v] + "!"));
    var motivo = (vm.motivo || "") + (vm.reg && vm.reg.partite === 3 ? " · " + vm.vinte[0] + "–" + vm.vinte[1] : "");
    var targa = !!ui.targa, fa = !cb.locale && ui.t.faccine && !targa ? ["fa"] : null, voci = [];
    var tf = !cb.locale && !cb.torneo && ui.t.tastiFine && (!cb.guarda || ui.t.guarda || (cb.spettatore && !!ui.t.scelti))
      ? { host: !!cb.sonoHost && !cb.guarda, nuova: cb.sonoHost && !cb.guarda ? cb.onSaletta : null, esci: cb.onEsci } : null;
    if (cb.guarda && !cb.spettatore) { voci.push(["n", !ui.t.eliminazione ? "👀 Aspettiamo la prossima partita…" : "Tra poco si torna al tabellone…"]); if (fa) voci.push(fa); }
    else if (cb.spettatore) { if (fa) voci.push(fa); voci.push(["f", "🏠 Esci", cb.onEsci]); }
    else if (cb.torneo) voci.push(["p", "Avanti ▶", cb.onAvanti]);
    else if (cb.locale || cb.sonoHost) { if (fa) voci.push(fa); voci.push(["p", cb.testoRivincita || "🔄 Rivincita", cb.onRivincita]); voci.push(["f", "🏠 Esci", cb.onEsci]); if (cb.notaFine) voci.push(["n", cb.notaFine]); }
    else { voci.push(["n", "Aspetta: la rivincita la fa partire " + (vm.nomi[0] || "l'host") + "."]); if (fa) voci.push(fa); voci.push(["f", "🏠 Esci", cb.onEsci]); }
    var firma = tit + "|" + motivo + "|" + (vm.best ? 1 : 0) + "|" + (tf ? "tf" + vm.gara : "") + "|" + voci.map(function (x) { return x[0] + x[1]; }).join("|");
    ui.azioni = voci.map(function (x) { return x[2]; });
    ui.fine.classList.add("on");
    if (ui.firme.fine === firma) return; ui.firme.fine = firma;
    ui.fine.innerHTML = "";
    ui.fine.appendChild(el("h3", { text: tit }));
    if (motivo) ui.fine.appendChild(el("p", { text: motivo }));
    if (vm.best && vm.best.r) ui.fine.appendChild(el("button", { class: "bi-rivedi", text: "🎬 Il colpo della partita", onclick: function () { rivedi(ui, ui.vm && ui.vm.best, true); } }));
    var tasti = el("div", { class: "tasti" }); ui.fine.appendChild(tasti);
    if (tf && ui.t.tastiFine(tasti, tf)) { var f0 = fa ? ui.t.faccine() : null; if (f0) tasti.insertBefore(f0, tasti.firstChild); voci = []; }
    voci.forEach(function (x, k) {
      if (x[0] === "fa") { var f = ui.t.faccine(); if (f) tasti.appendChild(f); return; }
      if (x[0] === "n") { tasti.appendChild(el("p", { style: "flex:1 1 100%", text: x[1] })); return; }
      tasti.appendChild(el("button", { class: "btn " + (x[0] === "p" ? "btn-primario" : "btn-fantasma"), text: x[1], onclick: function () { var fn = ui.azioni[k]; if (fn) fn(); } }));
    });
  }
  function fineEffetti(ui, vm, cb) {
    var io = cb.locale && !cb.bot ? null : cb.mio, v = vm.vincitore;
    if (!cb.guarda) {
      if (io === v || (cb.locale && !cb.bot)) { suono("vinci"); vibra(60); } else if (io != null) suono("perdi");
    }
    salvaStat(vm, cb.locale && !cb.bot ? ioDalProfilo(ui, vm) : io, cb);
  }
  function ioDalProfilo(ui, vm) {
    var nm = String((ui.t.nomeProfilo && ui.t.nomeProfilo()) || "").trim().toLowerCase(); if (!nm) return null;
    for (var q = 0; q < 2; q++) if (String(vm.nomi[q] || "").trim().toLowerCase() === nm) return q;
    return null;
  }

  // ---------- le scritte che spiegano ----------
  function banner(ui, html, ms, riv) {
    clearTimeout(ui.tBanner);
    ui.banner.innerHTML = html;
    if (riv) { var b = ui.t.el("button", { class: "riv", text: "🎬 Rivedi il tiro", onclick: function () { rivedi(ui, riv, false); } }); ui.banner.appendChild(b); }
    ui.banner.classList.add("on");
    ui.tBanner = setTimeout(function () { ui.banner.classList.remove("on"); }, ms || 3600);
  }
  function messaggi(ui, prima, vm) {
    var cb = ui.cb, tipo = vm.msg && vm.msg.tipo;
    var nuovo = !!(prima && vm.msg && vm.msg.testo && vm.msg.k !== ui.msgVisto);   // (chi arriva adesso non legge la scritta vecchia)
    ui.msgVisto = vm.msg ? vm.msg.k : -1;
    var hid = vm.gara + ":" + vm.n + ":" + vm.partitaN, hint = "";
    var miaVolta = vm.fase === "gioco" && mio(ui) === vm.turno && !cb.guarda && !cb.spettatore && !botDiTurno(ui);
    if (miaVolta && ui.hintVisto !== hid) {
      if (vm.apertura) hint = giocoVm(vm) === "8" ? "🎱 Apri il gioco: tira forte contro il triangolo" : "💥 Apri il gioco: tira forte contro la 1";
      else if (vm.mano) hint = "✋ Palla in mano: sposta la bianca col dito" + (vm.mano === "linea" ? " (sotto la linea)" : "");
      else if (vm.libero) hint = "✌️ Tiro libero: puoi colpire prima qualunque palla";
      else if (chiamaBuca(vm, ui.b)) hint = giocoVm(vm) === "10" ? "🔟 Tocca la buca dove la mandi: vale solo lì" : "🎱 Ora la nera: tocca la buca dove la tiri";
      else if (giocoVm(vm) !== "8" && ui.hintGioco !== vm.gara) { ui.hintGioco = vm.gara; var lw = B.piuBassa(ui.b); hint = "👉 Colpisci sempre prima la palla più bassa: ora " + (lw === 8 ? "l'8" : "la " + lw); }
      ui.hintVisto = hid;
    }
    if (!nuovo && !hint) return;
    var html = "";
    if (nuovo) {
      var parti = vm.msg.testo.split(" · ");
      html = tipo === "fallo" ? "<span class='rossa'>" + esc(parti[0]) + "</span>" + (parti[1] ? "<span class='sotto'>" + esc(parti.slice(1).join(" · ")) + "</span>" : "") : esc(vm.msg.testo);
      if (tipo === "fallo" && hint.indexOf("Palla in mano") >= 0) hint = "";   // (lo dice già la scritta del fallo)
    }
    if (hint) html += html ? "<span class='sotto'>" + esc(hint) + "</span>" : "<span class='oro'>" + esc(hint) + "</span>";
    var riv = nuovo && tipo === "fallo" && vm.ult && vm.ult.r && vm.fase === "gioco" ? vm.ult : null;
    banner(ui, html, tipo === "fallo" ? 6000 : (hint ? 4400 : 3200), riv);
  }
  function passaTelefono(ui, nome) {
    ui.passa.textContent = "📱 Tocca a " + nome; ui.passa.classList.add("on");
    clearTimeout(ui.tPassa); ui.tPassa = setTimeout(function () { ui.passa.classList.remove("on"); }, 1700);
  }

  // =========================================================
  //  I COMANDI: dito sul tavolo, rotella, forza, effetto, buca della nera, bianca in mano
  // =========================================================
  function comandi(ui) {
    var cv = ui.cvV, tocco = null;
    cv.addEventListener("pointerdown", function (e) {
      if (!puoi(ui) || ui.velo.classList.contains("on")) return;
      if (ui.banner.classList.contains("on")) { clearTimeout(ui.tBanner); ui.banner.classList.remove("on"); }   // (mentre si mira la scritta non copre le palle)
      var p = daSchermo(ui, e), c = ui.ctrl, vm = ui.vm, b = ui.b;
      // la buca della nera
      if (chiamaBuca(vm, b)) for (var k = 0; k < 6; k++) {
        var B0 = B.BUCHE[k], d = Math.hypot(X(ui, B0.x) - p.px, Y(ui, B0.y) - p.py);
        if (d < B0.r * ui.geo.W + 18) { c.buca = k; c.bucaFissa = true; mandaMira(ui); sporca(ui); return; }
      }
      // la bianca in mano: la si sposta
      if (vm.mano && Math.hypot(X(ui, c.cx) - p.px, Y(ui, c.cy) - p.py) < Math.max(26, R * ui.geo.W * 2.6)) {
        tocco = { tipo: "mano", dx: c.cx - p.x, dy: c.cy - p.y };
      } else tocco = { tipo: "mira", ang: null };   // la mira: si parte da quella che c'è (un tocco senza muovere il dito non la cambia)
      try { cv.setPointerCapture(e.pointerId); } catch (er) {}
      muovi(p); e.preventDefault();
    });
    var VICINO = 22;   // px: col dito sopra la bianca la stecca sta ferma (lì un niente la farebbe girare tutta)
    function muovi(p) {
      var c = ui.ctrl;
      if (!tocco) return;
      if (tocco.tipo === "mano") {
        var pv = B.postoVicino(ui.b, p.x + tocco.dx, p.y + tocco.dy, ui.vm.mano);
        c.cx = pv[0]; c.cy = pv[1];
      } else {
        // come una manopola: la stecca gira di quanto gira il dito intorno alla bianca (lontano = preciso, vicino = veloce)
        if (Math.hypot(p.px - X(ui, c.cx), p.py - Y(ui, c.cy)) < VICINO) { tocco.ang = null; return; }
        var ang = Math.atan2(p.y - c.cy, p.x - c.cx);
        if (tocco.ang == null) { tocco.ang = ang; return; }
        var da = ang - tocco.ang; tocco.ang = ang;
        while (da > Math.PI) da -= 2 * Math.PI; while (da < -Math.PI) da += 2 * Math.PI;
        if (!da) return;
        c.a += da; if (c.a > Math.PI) c.a -= 2 * Math.PI; else if (c.a < -Math.PI) c.a += 2 * Math.PI;
      }
      mandaMira(ui); sporca(ui);
    }
    cv.addEventListener("pointermove", function (e) { if (tocco && puoi(ui)) muovi(daSchermo(ui, e)); });
    function fine() { tocco = null; }
    cv.addEventListener("pointerup", fine); cv.addEventListener("pointercancel", fine);
    // la rotella: piccoli ritocchi
    var rt = null, rx = 0;
    ui.rot.addEventListener("pointerdown", function (e) { if (!puoi(ui)) return; rt = { x: e.clientX }; try { ui.rot.setPointerCapture(e.pointerId); } catch (er) {} e.preventDefault(); });
    ui.rot.addEventListener("pointermove", function (e) {
      if (!rt || !puoi(ui)) return; var dx = e.clientX - rt.x; rt.x = e.clientX; if (!dx) return;
      ui.ctrl.a += dx * 0.0011; rx += dx; ui.rot.style.setProperty("--rx", rx + "px"); mandaMira(ui); sporca(ui);
    });
    ui.rot.addEventListener("pointerup", function () { rt = null; }); ui.rot.addEventListener("pointercancel", function () { rt = null; });
    // la forza: si tira verso destra e si lascia (un tocco senza tirare non tira)
    var ft = null;
    ui.bar.addEventListener("pointerdown", function (e) { if (!puoi(ui)) return; ft = { x0: e.clientX, w: ui.bar.clientWidth }; ui.bar.classList.add("tira"); try { ui.bar.setPointerCapture(e.pointerId); } catch (er) {} e.preventDefault(); });
    ui.bar.addEventListener("pointermove", function (e) {
      if (!ft) return; if (!puoi(ui)) { annullaForza(); return; }
      ui.ctrl.p = Math.max(0, Math.min(1, (e.clientX - ft.x0) / Math.max(60, ft.w * 0.8))); segnaForza(ui); mandaMira(ui); sporca(ui);
    });
    function annullaForza() { ft = null; ui.bar.classList.remove("tira"); ui.ctrl.p = 0; segnaForza(ui); sporca(ui); }
    ui.bar.addEventListener("pointerup", function () {
      if (!ft) return; ft = null; ui.bar.classList.remove("tira");
      if (ui.ctrl.p >= 0.02 && puoi(ui)) spara(ui); else { ui.ctrl.p = 0; segnaForza(ui); sporca(ui); }
    });
    ui.bar.addEventListener("pointercancel", annullaForza);
    // l'effetto (la bianca grande)
    var et = false;
    function effDa(e) {
      var r = ui.big.getBoundingClientRect(), d = r.width, x = (e.clientX - r.left - d / 2) / (d * 0.75), y = (e.clientY - r.top - d / 2) / (d * 0.75);
      var l = Math.hypot(x, y); if (l > 0.5) { x *= 0.5 / l; y *= 0.5 / l; }
      ui.ctrl.ex = x; ui.ctrl.ey = -y; segnaEffetto(ui); mandaMira(ui);
    }
    ui.big.addEventListener("pointerdown", function (e) { et = true; try { ui.big.setPointerCapture(e.pointerId); } catch (er) {} effDa(e); e.preventDefault(); });
    ui.big.addEventListener("pointermove", function (e) { if (et) effDa(e); });
    ui.big.addEventListener("pointerup", function () { et = false; }); ui.big.addEventListener("pointercancel", function () { et = false; });
  }
  function apriEffetto(ui) {
    if (!puoi(ui)) return;
    var d = Math.round(Math.min(220, ui.geo.VW * 0.62)); ui.big.style.setProperty("--d", d + "px");
    segnaEffetto(ui); ui.velo.classList.add("on");
  }
  function chiudiEffetto(ui) { ui.velo.classList.remove("on"); sporca(ui); }
  function segnaEffetto(ui) {
    var c = ui.ctrl, ex = (c.ex || 0), ey = -(c.ey || 0);
    ui.eff.style.setProperty("--ex", (ex / 0.5 * 0.42).toFixed(3)); ui.eff.style.setProperty("--ey", (ey / 0.5 * 0.42).toFixed(3));
    ui.big.style.setProperty("--ex", ex.toFixed(3)); ui.big.style.setProperty("--ey", ey.toFixed(3));
  }
  function segnaForza(ui) {
    var p = ui.ctrl.p || 0; ui.bar.style.setProperty("--f", (p * 100).toFixed(1) + "%");
    var s = ui.barScr.lastChild, tx = p > 0 ? Math.round(p * 100) + "%" : "";
    if (s.textContent !== tx) s.textContent = tx;
    var t0 = ui.barScr.firstChild, tt = p > 0 ? "Lascia per tirare" : "Forza: tira e lascia";
    if (t0.textContent !== tt) t0.textContent = tt;
  }
  // la mira agli altri (online: a chi tiene la partita; al massimo 10 volte al secondo, e l'ultima sempre).
  // tm = l'ora di questo telefono quando la mira era così: chi guarda la rivede con le stesse distanze (vedi miraVista)
  var MIRA_OGNI = 100;
  function adessoMs() { return window.performance && performance.now ? performance.now() : Date.now(); }
  function mandaMira(ui) {
    var cb = ui.cb; if (!cb || !cb.onMira) return;
    if (ui.tMira) { ui.miraDopo = true; return; }
    var invia = function () {
      var c = ui.ctrl; cb.onMira({ a: +c.a.toFixed(4), cx: +c.cx.toFixed(4), cy: +c.cy.toFixed(4), p: +(c.p || 0).toFixed(3), ex: +(c.ex || 0).toFixed(3), ey: +(c.ey || 0).toFixed(3), k: c.buca, tm: Math.round(adessoMs()) }, ui.vm.gara + ":" + ui.vm.n);
    };
    invia();
    ui.tMira = setTimeout(function () { ui.tMira = null; if (ui.miraDopo) { ui.miraDopo = false; mandaMira(ui); } }, MIRA_OGNI);
  }
  // ---- la mira degli altri, liscia (9 dic 2026: prima la stecca saltava a ogni pezzo arrivato, ~7 volte al secondo) ----
  // I pezzi arrivano dalla rete a scatti e a gruppetti. Qui si mettono in fila con l'ora di chi mira (tm) e si rivedono
  // un poco indietro (L.rit, ~0,15-0,45 s: quanto basta perché il pezzo dopo sia già arrivato), passando da uno all'altro
  // come si muoveva davvero; sopra, un filtro morbido toglie quello che resta. L'angolo va sempre dalla parte più corta
  // (da 3,1 a −3,1 è un passettino, non un giro). Il tiro vero NON passa di qui: parte sempre dal colpo registrato.
  var MIRA_RIT = [150, 450], MIRA_TAU = 45;
  function giroAng(d) { while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI; return d; }
  function miraAltrui(ui, id, m) {
    if (!ui.vm || id !== ui.vm.gara + ":" + ui.vm.n || puoi(ui) || !m) return;
    var arr = adessoMs(), L = ui.miraLive;
    if (!L || L.id !== id) L = ui.miraLive = { id: id, m: m, buf: [], late: [], o: null, passo: MIRA_OGNI, base: null, rit: MIRA_RIT[0], vista: null, tv: 0 };
    L.m = m;
    var tm = typeof m.tm === "number" ? m.tm : arr, ult = L.buf[L.buf.length - 1];
    if (ult && tm < ult.t - 2000) { L.buf = []; L.late = []; L.o = null; ult = null; }   // (chi mira ha ricaricato: le sue ore ripartono)
    if (ult && tm <= ult.t) { sporca(ui); return; }   // (un pezzo vecchio o doppio)
    // quanto ci ha messo: il più veloce degli ultimi è il viaggio «pulito», il resto è il ritardo della rete
    var d = arr - tm; L.o = L.o == null ? d : Math.min(L.o, d);
    L.late.push(d); if (L.late.length > 24) L.late.shift();
    var o = Math.min.apply(null, L.late); if (o > L.o + 5) L.o = o;   // (il più veloce dei pezzi recenti, se le ore scivolano)
    var s = { t: tm, a: m.a, cx: m.cx, cy: m.cy, p: m.p || 0, ex: m.ex || 0, ey: m.ey || 0, k: m.k };
    if (ult) {
      s.a = ult.a + giroAng(m.a - ult.a);   // (l'angolo senza il salto da π a −π)
      var gap = tm - ult.t;
      if (gap > Math.max(400, L.passo * 2.5)) {   // chi mira era fermo: si riparte da fermi, non a metà strada
        var fermo = {}; for (var q in ult) fermo[q] = ult[q]; fermo.t = tm - Math.min(gap / 2, L.passo); L.buf.push(fermo);
      } else L.passo += (Math.max(40, gap) - L.passo) * 0.25;   // (ogni quanto arrivano: 0,1 s da chi mira col dito, ~0,25 s la mira del Bot a chi guarda)
    }
    L.buf.push(s); if (L.buf.length > 40) L.buf.splice(0, L.buf.length - 40);
    // quanto stare indietro: un passo + il ritardo più lungo degli ultimi pezzi (cambia piano, mai a scatti)
    var tardi = 0; L.late.forEach(function (x) { tardi = Math.max(tardi, x - L.o); });
    L.baseVuole = L.o + Math.max(MIRA_RIT[0], Math.min(MIRA_RIT[1], L.passo + tardi + 30));
    if (L.base == null) L.base = L.baseVuole;   // (base = quanto si sta indietro rispetto all ora di chi mira: scivola piano, mai a scatti)
    sporca(ui);
  }
  // la mira da disegnare adesso (now = l'ora del fotogramma)
  function miraVista(ui, now) {
    var L = ui.miraLive, b = L.buf; if (!b || !b.length) { L.muove = false; return L.m; }
    L.base += Math.max(-1.5, Math.min(4, (L.baseVuole - L.base) * 0.08)); L.rit = L.base - L.o;   // (indietro si va in fretta: rallenta un attimo; avanti piano)
    var R = now - L.base, i0 = 0;
    while (i0 + 1 < b.length && b[i0 + 1].t <= R) i0 += 1;
    var s0 = b[i0], s1 = b[i0 + 1], f = 0;
    if (s1 && R > s0.t) f = Math.min(1, (R - s0.t) / Math.max(1, s1.t - s0.t)); else s1 = s0;
    var tg = { a: s0.a + (s1.a - s0.a) * f, cx: s0.cx + (s1.cx - s0.cx) * f, cy: s0.cy + (s1.cy - s0.cy) * f, p: s0.p + (s1.p - s0.p) * f, ex: s0.ex + (s1.ex - s0.ex) * f, ey: s0.ey + (s1.ey - s0.ey) * f, k: (f < 0.5 ? s0 : s1).k };
    if (i0 > 2) b.splice(0, i0 - 2);   // (quelli già passati)
    var v = L.vista;
    if (!v) v = L.vista = { a: tg.a, cx: tg.cx, cy: tg.cy, p: tg.p, ex: tg.ex, ey: tg.ey, k: tg.k };
    else {
      var dt = Math.max(0, Math.min(100, now - (L.tv || now))), z = 1 - Math.exp(-dt / MIRA_TAU);
      v.a += giroAng(tg.a - v.a) * z; v.cx += (tg.cx - v.cx) * z; v.cy += (tg.cy - v.cy) * z;
      v.p += (tg.p - v.p) * z; v.ex += (tg.ex - v.ex) * z; v.ey += (tg.ey - v.ey) * z; v.k = tg.k;
    }
    L.tv = now;
    var ultimo = b[b.length - 1];
    L.muove = R < ultimo.t + 60 || Math.abs(giroAng(tg.a - v.a)) > 1e-4 || Math.abs(tg.cx - v.cx) + Math.abs(tg.cy - v.cy) > 1e-5 || Math.abs(tg.p - v.p) > 1e-4;
    return v;
  }
  // il tiro: si calcola qui, si guarda subito e si manda
  function spara(ui) {
    var vm = ui.vm, c = ui.ctrl, b0 = B.copiaB(ui.b);
    b0.x[0] = c.cx; b0.y[0] = c.cy; b0.on[0] = true; b0 = B.decStato(B.codStato(b0));
    var nera = chiamaBuca(vm, ui.b);
    if (nera && c.buca == null) c.buca = bucaVerso(ui, b0, c);
    var colpo = { a: c.a, p: c.p, ex: c.ex || 0, ey: c.ey || 0, buca: nera ? c.buca : null, cx: b0.x[0], cy: b0.y[0] };
    var rec = B.simula(b0, colpo, { reg: true }), pk = impacchetta(rec, b0), id = vm.gara + ":" + vm.n;
    ui.mioTiro = id; ui.ultVisto = id;
    if (!ui.cb.locale && !ui.cb.sonoHost) ui.inviato = { n: vm.n, g: vm.gara, to: setTimeout(function () { ui.inviato = null; pannello(ui); }, 9000) };
    vibra(12);
    guardaTiro(ui, pk, { id: id, c: colpo, mio: true });
    ui.cb.onTiro(colpo, pk, id);
  }
  // la buca verso cui va la palla colpita (per la nera, se non l'hai toccata)
  function bucaVerso(ui, b, c) {
    var bb = B.copiaB(b); bb.on[0] = false;
    var mi = B.mira(bb, c.cx, c.cy, c.a); if (mi.palla < 0) return null;
    var s = B.strada(bb, mi.palla, b.x[mi.palla], b.y[mi.palla], mi.ox, mi.oy);
    if (s.buca >= 0) return s.buca;
    var best = 0, bd = 1e9; B.BUCHE.forEach(function (Bu, k) { var d = Math.hypot(Bu.x - s.x, Bu.y - s.y); if (d < bd) { bd = d; best = k; } });
    return best;
  }

  // =========================================================
  //  GUARDARE UN TIRO (la registrazione) e il replay
  // =========================================================
  function guardaTiro(ui, pk, o) {
    var rec = spacchetta(pk); if (!rec) { if (ui.inAttesa) { var v = ui.inAttesa; ui.inAttesa = null; applica(ui, v); } return; }
    o = o || {};
    if (!o.rivedi) ui.nAnim = (ui.nAnim || 0) + 1;
    if (!o.rivedi) for (var i = 0; i < 16; i++) { ui.st.x[i] = rec.b0.x[i]; ui.st.y[i] = rec.b0.y[i]; ui.st.on[i] = rec.b0.on[i]; }
    var c = o.c || {};
    ui.anim = { rec: rec, id: o.id, t0: performance.now() + (o.mio ? 110 : 380), vel: o.vel || 1, ultimoF: -1, rivedi: !!o.rivedi, scie: o.scie ? {} : null,
      stecca: c.cx != null ? { cx: c.cx, cy: c.cy, a: c.a, p: c.p } : null, mio: !!o.mio };
    ui.lente.classList.remove("on"); ui.etic.classList.remove("on");
    if (!o.rivedi && !ui.cb.guarda && c.p != null) setTimeout(function () { sStecca(c.p || 0.5); }, o.mio ? 100 : 370);
    pannelloDurante(ui);
    sporca(ui);
  }
  function pannelloDurante(ui) {
    if (!ui.vm || ui.vm.fase === "fine") return;
    if (ui.pa.classList.contains("spento") !== true) ui.pa.classList.add("spento");
  }
  function rivedi(ui, ult, bello) {
    if (!ult || !ult.r || ui.anim) return;
    var salva = { x: ui.st.x.slice(), y: ui.st.y.slice(), on: ui.st.on.slice(), M: ui.st.M.map(function (m) { return m.slice(); }) };
    var rec = spacchetta(ult.r); if (!rec) return;
    for (var i = 0; i < 16; i++) { ui.st.x[i] = rec.b0.x[i]; ui.st.y[i] = rec.b0.y[i]; ui.st.on[i] = rec.b0.on[i]; }
    ui.salvato = salva; ui.banner.classList.remove("on");
    if (bello && ult.testo) banner(ui, "🎬 Il colpo della partita<span class='sotto'>" + esc(ult.testo) + "</span>", Math.round(rec.fr / B.FPS / 0.6 * 1000) + 1200);
    guardaTiro(ui, ult.r, { id: "rivedi", c: ult.c, rivedi: true, vel: bello ? 0.6 : 0.8, scie: true });
  }
  function fineTiro(ui) {
    var a = ui.anim; ui.anim = null;
    if (a.rivedi && ui.salvato) { var s = ui.salvato; ui.salvato = null; for (var i = 0; i < 16; i++) { ui.st.x[i] = s.x[i]; ui.st.y[i] = s.y[i]; ui.st.on[i] = s.on[i]; ui.st.M[i] = s.M[i]; } }
    else for (var j = 0; j < 16; j++) { ui.st.x[j] = a.rec.b.x[j]; ui.st.y[j] = a.rec.b.y[j]; ui.st.on[j] = a.rec.b.on[j]; }
    if (ui.inAttesa) { var v = ui.inAttesa; ui.inAttesa = null; aggiorna(ui, v, ui.cb); }
    else if (ui.vm) { pannello(ui); hud(ui); }
    sporca(ui);
  }

  // =========================================================
  //  IL DISEGNO DI OGNI FOTOGRAMMA
  // =========================================================
  function passo(ui, now) {
    if (!ui.geo || !ui.vm && !ui.anim) return;
    var g = ui.gV, geo = ui.geo, a = ui.anim, ancora = false;
    g.setTransform(geo.dpr, 0, 0, geo.dpr, 0, 0); g.clearRect(0, 0, geo.VW, geo.VH);
    var giu = {}, stecca = null;
    if (a) {
      var tt = (now - a.t0) / 1000, f = Math.max(0, tt * B.FPS * a.vel);
      if (tt < 0) {   // la stecca va avanti e colpisce
        if (a.stecca) stecca = { cx: a.stecca.cx, cy: a.stecca.cy, a: a.stecca.a, tira: (a.stecca.p || 0.4) * Math.max(0, -tt) / 0.38, alpha: 1 };
        ancora = true;
      } else {
        var pos = B.posizioniAl(a.rec, f, a.rec.b0);
        for (var i = 0; i < 16; i++) {
          if (a.rec.b0.on[i] && pos.on[i] && D.rotola(ui.st.M[i], pos.x[i] - ui.st.x[i], pos.y[i] - ui.st.y[i])) { /* gira */ }
          if (a.scie && pos.on[i] && (Math.abs(pos.x[i] - ui.st.x[i]) + Math.abs(pos.y[i] - ui.st.y[i]) > 0.004)) (a.scie[i] = a.scie[i] || []).push([pos.x[i], pos.y[i]]);
          ui.st.x[i] = pos.x[i]; ui.st.y[i] = pos.y[i]; ui.st.on[i] = pos.on[i] || !!pos.giu[i];
        }
        giu = pos.giu;
        // i suoni del tratto appena passato
        if (!ui.cb || !ui.cb.guarda) {
          var f0 = a.ultimoF;
          a.rec.ev.forEach(function (e) { if (e[1] > f0 && e[1] <= f) { if (e[0] === "b") sClac(e[4]); else if (e[0] === "c") sSponda(e[4]); else if (e[0] === "p") setTimeout(sBuca, 60); } });
        }
        a.ultimoF = f;
        if (a.stecca && tt < 0.35) stecca = { cx: a.stecca.cx, cy: a.stecca.cy, a: a.stecca.a, tira: 0, alpha: 1 - tt / 0.35, avanti: true };
        if (f >= a.rec.fr + 9) { fineTiro(ui); return; }
        ancora = true;
      }
    }
    // le scie del replay
    if (a && a.scie) for (var k in a.scie) {
      var pts = a.scie[k], col = +k === 0 ? "rgba(255,255,255," : (D.colore(+k) === "#121212" ? "rgba(255,210,74," : "rgba(255,255,255,");
      for (var j = 1; j < pts.length; j += 1) { g.fillStyle = col + (0.08 + 0.4 * j / pts.length).toFixed(2) + ")"; g.beginPath(); g.arc(X(ui, pts[j][0]), Y(ui, pts[j][1]), Math.max(1.2, R * geo.W * 0.28), 0, 7); g.fill(); }
    }
    // la mira (mia, o di chi tira adesso)
    var vm = ui.vm, mira = null, mia = false;
    if (!a && vm && vm.fase === "gioco") {
      if (puoi(ui)) { mira = ui.ctrl; mia = true; }
      else if (ui.miraLive) { mira = miraVista(ui, now); if (ui.miraLive.muove) ancora = true; }
      else if (vm.mira) mira = vm.mira;
    }
    var cueX = ui.st.x[0], cueY = ui.st.y[0];
    if (mira && (vm.mano || mia)) { cueX = mira.cx; cueY = mira.cy; }
    // le buche della nera
    if (!a && vm && vm.fase === "gioco" && chiamaBuca(vm, ui.b)) {
      var kk = mira ? (mira.buca != null ? mira.buca : mira.k) : null;
      if (mia && !ui.ctrl.bucaFissa) { var bb = B.copiaB(ui.b); bb.x[0] = cueX; bb.y[0] = cueY; kk = bucaVerso(ui, bb, ui.ctrl); ui.ctrl.buca = kk; }
      D.buche(g, geo, kk, mia);
      var etx = giocoVm(vm) === "10" ? "🔟 Qui" : "🎱 Qui"; if (ui.etic.textContent !== etx) ui.etic.textContent = etx;
      if (kk != null) { var BU = B.BUCHE[kk]; ui.etic.style.left = Math.max(30, Math.min(geo.VW - 30, X(ui, BU.x) + (BU.x < 0.5 ? 34 : -34))) + "px"; ui.etic.style.top = (Y(ui, BU.y) + (BU.y < 0.2 ? 24 : BU.y > 1.8 ? -24 : 0)) + "px"; ui.etic.classList.add("on"); }
      else ui.etic.classList.remove("on");
    } else ui.etic.classList.remove("on");
    // le palle
    for (var n = 1; n < 16; n++) {
      if (!ui.st.on[n]) continue;
      var gz = giu[n], o = { M: ui.st.M[n], st: ui.st.f[n] };
      if (gz) {   // cade nella buca
        var t1 = Math.min(1, gz.da / 7); if (t1 >= 1) continue;
        var BU2 = B.BUCHE[gz.buca], px = ui.st.x[n] + (BU2.x - ui.st.x[n]) * t1, py = ui.st.y[n] + (BU2.y - ui.st.y[n]) * t1;
        o.scala = 1 - 0.45 * t1; o.alpha = 1 - t1; D.palla(g, geo, px, py, n, o); continue;
      }
      D.palla(g, geo, ui.st.x[n], ui.st.y[n], n, o);
    }
    if (ui.st.on[0]) {
      var g0 = giu[0];
      if (g0) { var t2 = Math.min(1, g0.da / 7); if (t2 < 1) { var B3 = B.BUCHE[g0.buca]; D.palla(g, geo, ui.st.x[0] + (B3.x - ui.st.x[0]) * t2, ui.st.y[0] + (B3.y - ui.st.y[0]) * t2, 0, { M: ui.st.M[0], scala: 1 - 0.45 * t2, alpha: 1 - t2 }); } }
      else {
        if (!a && vm && vm.mano && vm.fase === "gioco" && (mia || mira)) { D.inMano(g, geo, cueX, cueY, now); D.palla(g, geo, cueX, cueY, 0, { M: ui.st.M[0], alone: mia ? "#ffd24a" : null }); }
        else D.palla(g, geo, a ? ui.st.x[0] : cueX, a ? ui.st.y[0] : cueY, 0, { M: ui.st.M[0] });
      }
    }
    if (vm && vm.mano && mia && !a) ancora = true;   // (le frecce intorno alla bianca respirano)
    // la mira e la stecca
    var mi = null;
    if (mira) {
      var linea = (vm.reg && vm.reg.linea) || "normale", bm = B.copiaB(ui.b); bm.x[0] = cueX; bm.y[0] = cueY;
      mi = D.mira(g, geo, bm, { a: mira.a, cx: cueX, cy: cueY, linea: linea });
      D.stecca(g, geo, cueX, cueY, mira.a, mira.p || 0);
    }
    if (stecca) D.stecca(g, geo, stecca.cx, stecca.cy, stecca.a, stecca.tira, { alpha: stecca.alpha });
    // la lente sul punto del colpo
    if (mira && mi && mi.palla >= 0 && !a) lente(ui, mi, cueX, cueY, mira); else ui.lente.classList.remove("on");
    // il tempo in alto
    if (ui.restaArrivo && vm && vm.fase === "gioco") { orologio(ui); ancora = true; if (ui.scadenza && ora() > ui.scadenza && !ui.pa.classList.contains("spento")) ui.pa.classList.add("spento"); }
    if (ancora) sporca(ui);
  }
  function lente(ui, mi, cueX, cueY, mira) {
    var geo = ui.geo, Lz = ui.Lz, z = 2.7, dpr = geo.dpr, g = ui.gL;
    var mx = (mi.gx + ui.b.x[mi.palla]) / 2, my = (mi.gy + ui.b.y[mi.palla]) / 2;
    // l'angolo del panno più lontano dal punto del colpo e dalla bianca
    var ang = [[0.03, 0.03], [0.97, 0.03], [0.03, 1.97], [0.97, 1.97]], best = null, bd = -1, mezzo = Lz / 2 / geo.W;
    ang.forEach(function (p) {
      var cx = p[0] < 0.5 ? mezzo + 0.02 : 1 - mezzo - 0.02, cy = p[1] < 1 ? mezzo + 0.02 : 2 - mezzo - 0.02;
      var d = Math.min(Math.hypot(cx - mx, cy - my), Math.hypot(cx - cueX, cy - cueY) * 1.4);
      if (d > bd) { bd = d; best = [cx, cy]; }
    });
    ui.lente.style.left = Math.round(X(ui, best[0]) - Lz / 2) + "px"; ui.lente.style.top = Math.round(Y(ui, best[1]) - Lz / 2) + "px";
    ui.lente.classList.add("on");
    var gl = { W: geo.W * z, OX: Lz / 2 - mx * geo.W * z, OY: Lz / 2 - my * geo.W * z, dpr: dpr * z };
    g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, Lz, Lz);
    D.fondoLente(g, gl, mx, my, Lz);
    var bm = B.copiaB(ui.b); bm.x[0] = cueX; bm.y[0] = cueY;
    for (var n = 0; n < 16; n++) if (bm.on[n] && Math.hypot(bm.x[n] - mx, bm.y[n] - my) < Lz / gl.W + 2 * R) D.palla(g, gl, bm.x[n], bm.y[n], n, { M: ui.st.M[n], st: ui.fL[n] || (ui.fL[n] = {}) });
    D.mira(g, gl, bm, { a: mira.a, cx: cueX, cy: cueY, linea: "normale" }, { lw: Math.max(1.3, geo.W * 0.0038 * 1.5) });   // nella lente le linee sottili come sul tavolo, non ingrandite
  }
  function indietro(ui) {
    var cb = ui.cb; if (!cb) return;
    if (cb.guarda || cb.spettatore || !ui.vm || ui.vm.fase === "fine") return cb.onEsci();
    chiedi(ui.t, "Uscire dalla partita?", cb.onEsci);
  }

  // =========================================================
  //  LOCALE — contro il Bot oppure sullo stesso telefono
  // =========================================================
  function locale(t, modo, liv, torneo, imp) {
    var bot = modo === "bot", reg = B.regoleDa(imp); reg.tempo = 0;
    var lista = (t.giocatori || []).map(function (s) { return String(s || "").trim(); }).filter(Boolean);
    var ilBot = bot ? botDi(imp, liv, [lista[0] || "Tu", t.nomeProfilo && t.nomeProfilo()]) : null;
    var gente = bot ? [lista[0] || "Tu", ilBot.nome] : (torneo ? lista.slice(0, 2) : lista.slice());
    if (!bot) {
      if (!gente[0]) gente[0] = "Giocatore 1";
      if (!gente[1]) gente[1] = gente[0] === "Giocatore 2" ? "Giocatore 1" : "Giocatore 2";
      gente = gente.map(function (n, i) { return gente.indexOf(n) < i ? n + " " + (i + 1) : n; });
    }
    var sedia = [gente[0], gente[1]], coda = gente.slice(2), vittorie = {}, omini = {};
    var profilo = String((t.nomeProfilo && t.nomeProfilo()) || "").trim().toLowerCase();
    function ominoDi(nome) {
      if (!omini[nome]) omini[nome] = (bot || String(nome).toLowerCase() === profilo) && t.mioOmino ? t.mioOmino(nome) : (window.SGOmino ? SGOmino.casuale(nome) : "🙂");
      return omini[nome];
    }
    var G = null, gare = 0, apre = 0, ui = null, chiuso = false, tm = null, pensa = 0, ultimoTx = 0, txDopo = null;
    function esci() { if (chiuso) return; chiuso = true; via(); t.esci(); }
    function via() { clearTimeout(tm); tm = null; pensa++; }
    function vivoL() { return !chiuso && (!ui || vivo(ui)); }
    function vm() {
      return vmDa(G, { nomi: sedia.slice(), omini: [ominoDi(sedia[0]), bot ? (ilBot.omino || "🤖") : ominoDi(sedia[1])], bot: [false, bot], liv: bot ? liv : null,
        conto: [vittorie[sedia[0]] || 0, vittorie[sedia[1]] || 0] });
    }
    var cb = { locale: true, bot: bot, mio: bot ? 0 : null, liv: liv, torneo: torneo,
      onTiro: function (colpo, pk) { if (!vivoL() || G.P.fase !== "gioco" || (bot && G.P.turno !== 0)) return; tiro(colpo, pk); },
      onRivincita: rivincita, onEsci: esci,
      onAvanti: function () { if (G && G.P.fase === "fine" && !chiuso) { chiuso = true; via(); t.fine(classificaDi(sedia, G.P.vincitore, bot ? 1 : null)); } } };
    function render(veloce) {
      if (!vivoL()) { chiuso = true; via(); return false; }
      var v = vm();
      if (t.trasmetti) {   // torneo a eliminazione: gli altri guardano (la mira al massimo 4 volte al secondo)
        var n = ora();
        if (!veloce || n - ultimoTx > 250) { ultimoTx = n; t.trasmetti({ t: "vm", vm: v }); }
        else if (!txDopo) txDopo = setTimeout(function () { txDopo = null; if (vivoL()) { ultimoTx = ora(); t.trasmetti({ t: "vm", vm: vm() }); } }, 260);
      }
      cb.testoRivincita = coda.length ? "▶ Avanti " + coda[0] : null;
      cb.notaFine = coda.length && G.P.fase === "fine" ? sedia[G.P.vincitore] + " resta, " + sedia[1 - G.P.vincitore] + " lascia il posto" : "";
      if (!ui) ui = creaTavolo(t);
      aggiorna(ui, v, cb);
      return true;
    }
    function tiro(colpo, pk) {
      var r = eseguiTiro(G, pk, colpo, sedia); if (!r) return;
      if (G.P.fase === "fine") finePartita();
      if (!render()) return;
      if (G.P.fase === "pausa") { via(); tm = setTimeout(function () { if (!vivoL()) return; B.prossimaPartita(G.P); quantizza(G.P); render(); prossimo(900); }, r.ms + 3300); return; }
      prossimo(r.ms + 450);
    }
    function finePartita() {
      var w = G.P.vincitore; vittorie[sedia[w]] = (vittorie[sedia[w]] || 0) + 1;
      if (!torneo && t.risultato) t.risultato(classificaDi(sedia, w, bot ? 1 : null));
    }
    // il Bot: aspetta che il tiro di prima finisca, pensa, mira (si vede), tira
    function prossimo(ms) {
      via();
      if (!bot || G.P.fase !== "gioco" || G.P.turno !== 1) return;
      var mioPensa = pensa, questo = G.gara + ":" + G.P.n;
      tm = setTimeout(function () {
        if (!vivoL() || mioPensa !== pensa) return;
        tiroBot(G.P, liv, function (c, pk) {
          if (!vivoL() || mioPensa !== pensa || questo !== G.gara + ":" + G.P.n) return;
          miraBot(c, function () { if (vivoL() && mioPensa === pensa) tiro(c, pk); }, mioPensa);
        });
      }, Math.max(400, ms));
    }
    function miraBot(c, poi, mioPensa) {
      var b = G.P.b, a0 = Math.atan2(b.y[1] - b.y[0], b.x[1] - b.x[0]), cx0 = b.x[0], cy0 = b.y[0];
      var l = B.legali(G.P, 1); if (l && l.length) { var n0 = l[0]; a0 = Math.atan2(b.y[n0] - cy0, b.x[n0] - cx0); }
      var da = c.a - a0; while (da > Math.PI) da -= 2 * Math.PI; while (da < -Math.PI) da += 2 * Math.PI;
      var mano = !!G.P.mano, T = [mano ? 650 : 0, 750 + Math.min(500, Math.abs(da) * 300), 450, 120], t0 = ora();
      function liscio(x) { return x < 0 ? 0 : x > 1 ? 1 : x * x * (3 - 2 * x); }
      (function giro() {
        if (!vivoL() || mioPensa !== pensa) return;
        var e = ora() - t0, m = { a: c.a, cx: c.cx, cy: c.cy, p: 0, ex: c.ex || 0, ey: c.ey || 0, k: c.buca, tm: Math.round(adessoMs()) };
        var f1 = liscio(e / Math.max(1, T[0])), f2 = liscio((e - T[0]) / T[1]), f3 = liscio((e - T[0] - T[1]) / T[2]);
        m.cx = cx0 + (c.cx - cx0) * (T[0] ? f1 : 1); m.cy = cy0 + (c.cy - cy0) * (T[0] ? f1 : 1);
        m.a = a0 + da * f2; m.p = c.p * f3;
        G.mira = m; render(true);
        if (e < T[0] + T[1] + T[2] + T[3]) tm = setTimeout(giro, 45);
        else { G.mira = null; poi(); }
      })();
    }
    function nuova(prima) {
      via();
      if (!prima) apre = 1 - apre;
      G = nuovaGara(reg, bot && prima ? 0 : apre, Math.floor(Math.random() * 1e9), ++gare);
      if (!render()) return;
      prossimo(900);
    }
    function rivincita() {
      if (!G || G.P.fase !== "fine") return;
      if (coda.length) { var esce = 1 - G.P.vincitore; coda.push(sedia[esce]); sedia[esce] = coda.shift(); }
      nuova(false);
    }
    nuova(true);
  }

  // =========================================================
  //  ONLINE — chi tiene la partita (host) gioca col posto 0, l'altro col posto 1
  // =========================================================
  function host(t) {
    if (!(window.SGNet && SGNet.disponibile())) return senzaRete(t);
    var imp = t.impostazioni || {};
    var H = { fase: "lobby", codice: "…", pronta: false, reg: B.regoleDa(imp), G: null, gare: 0, apre: 1, conto: [0, 0],
      nome0: (t.giocatori && t.giocatori[0]) || t.nomeProfilo() || "Host", om0: t.mioOmino ? t.mioOmino() : null,
      nome1: null, avvId: null, om1: null, ultimo1: "", sospesa: false, avviso: "", scade: 0 };
    var ui = null, chiuso = false, rete = null, to = null, toPausa = null;
    var CAMPI = ["fase", "reg", "gare", "apre", "conto", "nome1", "avvId", "om1", "ultimo1", "sospesa", "avviso", "uscito", "uscitoId", "uscitoT"];
    var RIP = t.ripresa && t.ripresa.stato && t.ripresa.stato.biliardo, ricordata = !!RIP;
    if (RIP) {
      CAMPI.forEach(function (k) { if (RIP[k] !== undefined) H[k] = RIP[k]; });
      if (RIP.P) { H.G = { P: B.importa(RIP.P), gara: RIP.gara || H.gare, ult: null, best: RIP.best || null, mira: null }; quantizza(H.G.P); }
      if (H.fase === "gioco" && H.G) H.scade = ora() + 8000 + (H.reg.tempo || 0) * 1000;
      if (H.avvId) { H.avvVia = true; setTimeout(function () { if (!chiuso && H.avvVia && H.avvId) avvUscito(H.avvId); }, 30000); }
      if (!H.G && H.fase !== "lobby") H.fase = "lobby";
    }
    function nomi() { return [H.nome0, H.nome1 || H.ultimo1 || "Avversario"]; }
    function ricorda() {
      if (!t.ricorda) return;
      if (H.fase === "lobby" && !H.sospesa) { if (ricordata) { ricordata = false; t.ricorda(null); } return; }
      var o = {}; CAMPI.forEach(function (k) { o[k] = H[k]; });
      if (H.G) { o.P = B.esporta(H.G.P); o.gara = H.G.gara; o.best = H.G.best; }
      ricordata = true; t.ricorda({ biliardo: o });
    }
    function avvUscito(id) {
      if (id !== H.avvId) return;
      if (H.avvForse && H.fase === "gioco" && !H.avvDorme) {   // 📱 sparito senza salutare: lo si aspetta al tavolo (3 minuti)
        H.avvForse = false; H.avvDorme = true; bd();
        setTimeout(function () { if (!chiuso && H.avvDorme && H.avvId === id) { H.avvDorme = false; avvUscito(id); } }, 180000);
        return;
      }
      H.avvVia = false; H.avvDorme = false; H.avvForse = false;
      H.uscito = H.nome1 || ""; H.uscitoId = id; H.uscitoT = ora(); H.avvId = null; H.avviso = "😕 " + (H.nome1 || "L'avversario") + " ha lasciato la partita.";
      if (H.fase === "gioco" || H.fase === "pausa") H.sospesa = true;
      fermaTimer(); H.fase = "lobby"; H.nome1 = null; bd();
    }
    t.onRegole = function (im) { var r = B.regoleDa(im); H.reg = r; if (H.fase === "lobby") bd(); };
    var bRicomincia = t.el("button", { class: "btn btn-fantasma", text: "🔄 Ricomincia da capo", onclick: function () { if (H.fase === "lobby" && H.avvId) nuovaPartita(); } });
    rete = SGNet.ospita("biliardo", {
      onCodice: function (c) { H.codice = c; H.riserva = riservaAvv("biliardo", c); bd(); },
      onConnesso: function () { H.pronta = true; bd(); },
      onAddio: avvUscito,
      onForse: function (id) { if (id === H.avvId) H.avvForse = true; },
      onTornato: function (id) { if (id === H.avvId) H.avvForse = false; },
      onMsg: function (id, m) {
        if (!m || !m.t) return;
        if (H.avvDorme && id === H.avvId) { H.avvDorme = false; bd(); }
        if (H.avvVia && id === H.avvId) H.avvVia = false;
        if (m.t === "join") {
          var tienePosto = H.sospesa && H.uscitoId && id !== H.uscitoId && ora() - (H.uscitoT || 0) < 90000;
          var nome = String(m.nome || "Avversario").trim().slice(0, 16) || "Avversario";
          if (!H.avvId && !tienePosto && !postoRiservato(H.riserva, id) && (!t.puoSedersi || t.puoSedersi(id, nome))) {
            if (nome !== H.ultimo1) H.conto = [0, 0];
            H.avviso = H.uscito && H.uscito !== nome ? "🔄 " + H.uscito + " ha lasciato la partita: ora gioca " + nome + "." : "";
            H.avvId = id; H.nome1 = nome; H.ultimo1 = nome; H.om1 = avatarOk(m.omino); H.uscito = ""; H.uscitoId = null;
          }
          bd();
        } else if (m.t === "tiro") {
          if (id !== H.avvId || H.fase !== "gioco" || !H.G || H.G.P.turno !== 1 || m.id !== H.G.gara + ":" + H.G.P.n) return;
          if (H.reg.tempo && ora() > H.scade + 1500) return;
          if (!tiroValido(H.G.P, m.r)) { bd(); return; }
          tiro(m.c || {}, m.r);
        } else if (m.t === "mira") {
          if (id !== H.avvId || H.fase !== "gioco" || !H.G || H.G.P.turno !== 1 || m.id !== H.G.gara + ":" + H.G.P.n) return;
          rete.inviaVeloce({ t: "mira", id: m.id, m: m.m });
          if (ui) miraAltrui(ui, m.id, m.m);
        }
      },
      onErrore: function () { if (!chiuso && !H.pronta) { chiuso = true; errore(t, "Problema di collegamento. Controlla la connessione e riprova."); } }
    }, { ripresa: !!RIP });
    function vm() {
      var o = { codice: H.codice, pronta: H.pronta, nomi: nomi(), omini: [H.om0, H.om1], avversario: !!H.avvId, avvId: H.avvId, conto: H.conto,
        sospesa: H.sospesa, avviso: H.avviso, dorme: H.avvDorme ? 1 : 0, bot: [false, false],
        resta: H.fase === "gioco" && H.reg.tempo ? Math.max(0, H.scade - ora()) : null };
      if (!H.G) return Object.assign({ fase: "lobby", gara: 0, n: 0, reg: H.reg }, o);
      var v = vmDa(H.G, o); v.mira = null; if (H.fase === "lobby") v.fase = "lobby";
      return v;
    }
    function bd() {
      if (chiuso) return;
      ricordaAvv("biliardo", H.codice, H.avvId || (H.riserva && ora() < H.riserva.fino ? H.riserva.id : null));
      ricorda();
      if (rete) rete.invia({ t: "vm", vm: vm() });
      disegna();
    }
    function fermaTimer() { if (to) { clearTimeout(to); to = null; } }
    function armaTimer() {
      fermaTimer();
      if (H.fase !== "gioco" || !H.reg.tempo || !H.G) return;
      var questo = H.G.gara + ":" + H.G.P.n;
      to = setTimeout(function () {
        to = null;
        if (chiuso || H.fase !== "gioco" || !H.G || questo !== H.G.gara + ":" + H.G.P.n) return;
        B.tempoScaduto(H.G.P, nomi()); quantizza(H.G.P); H.G.mira = null;
        H.scade = ora() + H.reg.tempo * 1000; armaTimer(); bd();
      }, Math.max(0, H.scade - ora()) + 500);
    }
    function tiro(colpo, pk) {
      var r = eseguiTiro(H.G, pk, colpo, nomi()); if (!r) return;
      var P = H.G.P;
      if (P.fase === "fine") {
        H.fase = "fine"; fermaTimer(); H.conto[P.vincitore]++;
        if (t.risultato) t.risultato(classificaDi(nomi(), P.vincitore));
      } else if (P.fase === "pausa") {
        H.fase = "pausa"; fermaTimer();
        clearTimeout(toPausa); toPausa = setTimeout(function () {
          if (chiuso || H.fase !== "pausa") return;
          B.prossimaPartita(H.G.P); quantizza(H.G.P); H.fase = "gioco"; H.scade = ora() + 900 + H.reg.tempo * 1000; armaTimer(); bd();
        }, r.ms + 3300);
      } else { H.scade = ora() + r.ms + H.reg.tempo * 1000; armaTimer(); }
      bd();
    }
    function nuovaPartita() {
      H.apre = 1 - H.apre; H.G = nuovaGara(H.reg, H.apre, Math.floor(Math.random() * 1e9), ++H.gare);
      H.sospesa = false; H.avviso = ""; H.fase = "gioco"; H.scade = ora() + 1500 + H.reg.tempo * 1000; armaTimer(); bd();
    }
    var cb = {
      sonoHost: true, mio: 0, ricomincia: bRicomincia,
      onTiro: function (colpo, pk, id) { if (H.fase !== "gioco" || !H.G || H.G.P.turno !== 0 || id !== H.G.gara + ":" + H.G.P.n) return; tiro(colpo, pk); },
      onMira: function (m, id) { if (rete && H.G && id === H.G.gara + ":" + H.G.P.n) rete.inviaVeloce({ t: "mira", id: id, m: m }); },
      onComincia: function () {
        if (H.fase !== "lobby" || !H.avvId) return;
        if (H.sospesa && H.G && H.G.P.fase !== "fine") { H.sospesa = false; H.avviso = ""; H.fase = "gioco"; if (H.G.P.fase === "pausa") { B.prossimaPartita(H.G.P); quantizza(H.G.P); } H.scade = ora() + 1500 + H.reg.tempo * 1000; armaTimer(); return bd(); }
        nuovaPartita();
      },
      onRivincita: function () { if (H.fase === "fine" && H.avvId) nuovaPartita(); },
      onSaletta: function () { if (H.fase === "fine" && H.avvId) { H.fase = "lobby"; H.avviso = ""; bd(); } },
      onEsci: function () { if (chiuso) return; if (t.ricorda) t.ricorda(null); chiuso = true; fermaTimer(); clearTimeout(toPausa); if (rete) rete.chiudi(); t.esci(); }
    };
    t.onRivincita = cb.onSaletta;
    function disegna() {
      if (chiuso) return;
      var v = vm();
      if (v.fase === "lobby") { ui = null; return lobby(t, v, cb); }
      if (!ui || !vivo(ui)) ui = creaTavolo(t);
      aggiorna(ui, v, cb);
    }
    if (RIP && H.fase === "gioco") armaTimer();
    if (RIP && H.fase === "pausa" && H.G) toPausa = setTimeout(function () { if (chiuso || H.fase !== "pausa") return; B.prossimaPartita(H.G.P); quantizza(H.G.P); H.fase = "gioco"; H.scade = ora() + 900 + H.reg.tempo * 1000; armaTimer(); bd(); }, 2500);
    disegna();
  }

  function ospite(t, codice) {
    if (!(window.SGNet && SGNet.disponibile())) return senzaRete(t);
    var el = t.el, S = { myId: null, vm: null, rete: null, nome: "", msg: null, chiuso: false, scritta: null }, ui = null;
    function esci() { if (S.chiuso) return; S.chiuso = true; if (S.rete) S.rete.chiudi(); t.esci(); }
    var ultimoTiro = null;
    var cbG = { sonoHost: false, mio: 1, onEsci: esci,
      onTiro: function (colpo, pk, id) {
        if (!S.rete) return;
        ultimoTiro = { t: "tiro", id: id, c: colpo, r: pk, volte: 0 };
        S.rete.invia(ultimoTiro);
        (function riprova() { setTimeout(function () {
          if (S.chiuso || !ultimoTiro || ultimoTiro.id !== id || !S.vm || S.vm.gara + ":" + S.vm.n !== id || ++ultimoTiro.volte > 2) return;
          S.rete.invia({ t: "tiro", id: id, c: colpo, r: pk }); riprova();
        }, 3000); })();
      },
      onMira: function (m, id) { if (S.rete) S.rete.invia({ t: "mira", id: id, m: m }); } };
    var cbS = { spettatore: true, guarda: true, sonoHost: false, mio: null, onEsci: esci };
    function disegna() {
      if (S.chiuso || !S.vm) return;
      var vm = S.vm, cb = (!vm.avvId || vm.avvId === S.myId) ? cbG : cbS;
      cbG.myId = cbS.myId = S.myId;
      S.scritta = null;
      if (vm.fase === "lobby") { ui = null; return lobby(t, vm, cb); }
      if (!ui || !vivo(ui)) ui = creaTavolo(t);
      aggiorna(ui, vm, cb);
    }
    (function schermaNome() {
      var s = t.schermata({ icona: "🎱", titolo: "Entra nel Biliardo", sotto: "Stanza " + codice.toUpperCase(), indietro: t.esci });
      var input = el("input", { type: "text", placeholder: "Il tuo nome", maxlength: "16", class: "link-campo" });
      S.msg = el("div", { class: "link-avviso" });
      s._contenuto.appendChild(input); s._contenuto.appendChild(S.msg);
      var bEntra = el("button", { class: "btn btn-primario", text: "Entra ▶", onclick: function () {
        if (S.rete) return;
        try { SG.audioCtx && SG.audioCtx(); } catch (e) {}
        S.nome = (input.value || "Amico").trim() || "Amico"; S.msg.textContent = "Collegamento in corso…"; collega();
      } });
      s._piede.appendChild(bEntra);
      t.mostra(s);
      if (t.nomeProfilo && t.nomeProfilo()) { input.value = t.nomeProfilo(); bEntra.click(); }
    })();
    function collega() {
      S.rete = SGNet.entra(codice, {
        onAperto: function (id) { S.myId = id; S.rete.invia({ t: "join", nome: S.nome, omino: t.mioOmino ? t.mioOmino(S.nome) : null });
          setTimeout(function () { if (!S.vm && S.msg) S.msg.textContent = "Non trovo la partita: controlla il codice, o l'host non ha ancora aperto la stanza…"; }, 8000); },
        onMsg: function (m) {
          if (S.chiuso || !m) return;
          if (m.t === "mira") { if (ui && vivo(ui)) miraAltrui(ui, m.id, m.m); return; }
          if (m.t !== "vm" || !m.vm) return;
          S.vm = m.vm; disegna();
        },
        onHostVia: function (sparito) { cbG.hostVia = cbS.hostVia = !!sparito; disegna(); },
        onChiuso: function () { if (S.chiuso) return; S.chiuso = true; if (S.rete) S.rete.chiudi(); chiusa(t, S.vm, cbG.hostVia); },
        onErrore: function () { if (!S.chiuso && !S.vm) errore(t, "Problema di collegamento. Controlla la connessione e riprova."); }
      });
    }
  }

  // chi guarda soltanto (torneo a eliminazione, duello della Sala, «👀 Guarda»): la vede in diretta, senza toccare
  function guarda(t, codice) {
    if (!(window.SGNet && SGNet.disponibile())) return senzaRete(t);
    var rete = null, S = { scritta: null, chiuso: false }, ui = null;
    var cb = { guarda: true, sonoHost: false, mio: null, onEsci: function () { if (S.chiuso) return; S.chiuso = true; if (rete) rete.chiudi(); t.esci(); } };
    attesa(t, S, "👀 Mi collego alla partita…", cb.onEsci);
    rete = SGNet.entra(codice, {
      onMsg: function (m) {
        if (S.chiuso || !m) return;
        if (m.t === "mira") { if (ui && vivo(ui)) miraAltrui(ui, m.id, m.m); return; }
        if (m.t !== "vm" || !m.vm || m.vm.b == null && m.vm.fase !== "lobby") return;
        if (m.vm.fase === "lobby") { ui = null; return attesa(t, S, "👀 La partita sta per cominciare…", cb.onEsci); }
        S.scritta = null;
        if (!ui || !vivo(ui)) ui = creaTavolo(t);
        aggiorna(ui, m.vm, cb);
      },
      onChiuso: function () { cb.onEsci(); },
      onErrore: function () { if (!S.chiuso) errore(t, "Problema di collegamento. Controlla la connessione e riprova."); }
    });
  }

  function ricordaAvv(gioco, codice, id) { try { if (codice && codice !== "…") localStorage.setItem("sg-avv-" + gioco, JSON.stringify({ c: codice, id: id || null, t: Date.now() })); } catch (e) {} }
  function riservaAvv(gioco, codice) {
    try { var x = JSON.parse(localStorage.getItem("sg-avv-" + gioco) || "null"); if (x && x.c === codice && x.id && Date.now() - x.t < 20 * 60000) return { id: x.id, fino: Date.now() + 15000 }; } catch (e) {}
    return null;
  }
  function postoRiservato(r, id) { return !!(r && r.id !== id && Date.now() < r.fino); }
  function lobby(t, vm, cb) {
    var io = !cb.sonoHost && !!cb.myId && vm.avvId === cb.myId, guardo = !cb.sonoHost && !!vm.avvId && !io;
    var om = vm.omini || [], gio = [{ id: "host", nome: vm.nomi[0], omino: om[0] || null, host: true, tu: !!cb.sonoHost }];
    if (vm.avversario) gio.push({ id: vm.avvId || "avv", nome: vm.nomi[1], omino: om[1] || null, tu: io });
    var nota = null, extra = [];
    if (cb.sonoHost) {
      nota = vm.avviso ? vm.avviso + " " : "";
      if (vm.sospesa) nota += vm.avversario ? "La partita era a metà: riprendila da dove era rimasta, o ricomincia da capo." : "Quando rientra (o entra un altro), la partita riprende da dove era rimasta.";
      else nota += vm.avversario ? "✅ Avversario collegato! Quando vuoi, comincia." : "Invita il tuo avversario col tasto 📤.";
      if (vm.sospesa && vm.avversario && cb.ricomincia) extra.push(cb.ricomincia);
    }
    var att = guardo ? "👀 Giocano " + vm.nomi[0] + " e " + vm.nomi[1] + ": tu guardi."
      : (!cb.sonoHost && !io) ? "⏳ Entro nella partita…"
      : (vm.sospesa ? "La partita era a metà: aspetta che " + vm.nomi[0] + " la riprenda." : "Aspetta che " + vm.nomi[0] + " cominci.");
    t.lobby({ host: cb.sonoHost, codice: vm.codice, pronta: vm.pronta, min: 2, vuoti: vm.avversario ? 0 : 1, giocatori: gio, extra: extra,
      testoComincia: vm.sospesa ? "▶ Riprendi la partita" : null, nota: nota, attesa: att, onComincia: cb.onComincia, onEsci: cb.onEsci });
  }
  function attesa(t, S, txt, onEsci) {
    if (S.scritta === txt) return; S.scritta = txt;
    stile();
    var s = t.schermata({ indietro: onEsci });
    s._contenuto.appendChild(t.el("p", { class: "modulo-nota guarda-attesa bi-attesa", text: txt }));
    if (!t.linkParams || !t.linkParams.guarda) s._piede.appendChild(t.el("button", { class: "btn btn-fantasma", text: "🏠 Esci", onclick: onEsci }));
    else if (t.eliminazione && t.faccine) { var fa = t.faccine(); if (fa) s._piede.appendChild(fa); }
    t.mostra(s);
  }
  function chiusa(t, vm, sparito) {
    var host = (vm && vm.nomi && vm.nomi[0]) || "L'host";
    var s = t.schermata({ icona: "🏁", titolo: "Partita chiusa" });
    s._contenuto.appendChild(t.el("p", { style: "font-size:1.1rem;line-height:1.5;text-align:center", text: sparito ? host + " non risponde più: la partita è finita." : host + " ha chiuso la partita." }));
    if (vm && vm.conto && (vm.conto[0] || vm.conto[1])) s._contenuto.appendChild(t.el("p", { style: "font-size:1.35rem;font-weight:900;text-align:center;margin-top:10px", text: vm.nomi[0] + " " + cifre(vm.conto[0]) + " – " + cifre(vm.conto[1]) + " " + vm.nomi[1] }));
    s._piede.appendChild(t.el("button", { class: "btn btn-primario", text: "🏠 Torna all'inizio", onclick: t.esci }));
    t.mostra(s);
  }
  function errore(t, txt) {
    var s = t.schermata({ icona: "⚠️", titolo: "Ops" });
    s._contenuto.appendChild(t.el("p", { text: txt, style: "font-size:1.05rem;line-height:1.5" }));
    s._piede.appendChild(t.el("button", { class: "btn btn-primario", text: "🏠 Torna all'inizio", onclick: t.esci }));
    t.mostra(s);
  }
  function senzaRete(t) {
    var s = t.schermata({ icona: "🔗", titolo: "Serve il sito pubblicato", indietro: t.esci });
    s._contenuto.appendChild(t.el("p", { style: "font-size:1.05rem;line-height:1.5", text: "La modalità online funziona quando il gioco è aperto dal sito pubblicato. Da un file locale non è disponibile: intanto gioca contro il Bot o in due sullo stesso telefono." }));
    s._piede.appendChild(t.el("button", { class: "btn btn-primario", text: "Ok", onclick: t.esci }));
    t.mostra(s);
  }

  // per le prove
  window.__BI = { B: B, D: D, spacchetta: spacchetta, impacchetta: impacchetta, tiroValido: tiroValido, eseguiTiro: eseguiTiro, nuovaGara: nuovaGara, vmDa: vmDa, tiroBot: tiroBot,
    ui: function () { return UIORA; },
    miraVista: function () { var ui = UIORA; return ui && ui.miraLive ? (ui.miraLive.vista || ui.miraLive.m) : null; },   // (la stecca dell'altro come si vede adesso)
    ridisegna: function () { var ui = UIORA; if (ui && vivo(ui)) { ui.firme.misura = null; misura(ui); sporca(ui); } },   // (per le foto: dopo aver spostato le palle a mano)
    puoi: function () { return !!(UIORA && vivo(UIORA) && puoi(UIORA)); },
    // tira come farebbe il dito: c = { a, p, ex, ey, cx, cy, buca } (quello che manca resta com'è)
    tira: function (c) {
      var ui = UIORA; if (!ui || !vivo(ui) || !puoi(ui)) return false;
      c = c || {}; ["a", "p", "ex", "ey", "cx", "cy"].forEach(function (k) { if (c[k] != null) ui.ctrl[k] = c[k]; });
      if (c.buca != null) { ui.ctrl.buca = c.buca; ui.ctrl.bucaFissa = true; }
      spara(ui); return true;
    },
    // il colpo che sceglierebbe il Bot per chi ha il turno adesso
    pensa: function (liv, fatto) {
      var ui = UIORA; if (!ui || !ui.vm) return fatto(null);
      var P = { b: B.copiaB(ui.b), turno: ui.vm.turno, apertura: ui.vm.apertura, gruppi: ui.vm.gruppi, mano: ui.vm.mano, reg: ui.vm.reg };
      B.sceltaBot(P, ui.vm.turno, liv || "difficile", fatto);
    },
    stato: function () {
      var ui = UIORA; if (!ui || !ui.vm) return null; var v = ui.vm;
      return { fase: v.fase, n: v.n, turno: v.turno, gara: v.gara, partitaN: v.partitaN, vinte: v.vinte, vincitore: v.vincitore, motivo: v.motivo, nAnim: ui.nAnim || 0, anim: !!ui.anim, attesa: !!ui.inAttesa,
        b: B.codStato({ x: ui.st.x, y: ui.st.y, on: ui.st.on }), gruppi: v.gruppi, mano: v.mano, apertura: v.apertura, msg: v.msg };
    } };
})();

