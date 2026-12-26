// 🏟️ L'Arena · il motore della partita (2 dic 2026).
// Solo regole, niente disegno: chi tiene la partita calcola una fase alla volta (il bagno di sangue, un giorno, una notte)
// e manda a tutti gli eventi. Lo stato è un oggetto semplice (si salva per la ripresa e passa al vice).
// Gira anche fuori dal browser (simulazioni: D:\SG-arena-prove\motore\sim.js).
(function (radice) {
  "use strict";

  // ---------------- il caso col seme (lo stato del caso sta nella partita: P.rs) ----------------
  function R(P) { P.rs = (P.rs + 0x6D2B79F5) >>> 0; var t = P.rs; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }
  function prob(P, p) { return R(P) < p; }
  function pesca(P, lista) { return lista[Math.floor(R(P) * lista.length)]; }
  function pescaPeso(P, lista, peso) {
    var tot = 0, i, w = [];
    for (i = 0; i < lista.length; i++) { w.push(Math.max(0, peso(lista[i]))); tot += w[i]; }
    if (tot <= 0) return null;
    var r = R(P) * tot;
    for (i = 0; i < lista.length; i++) { r -= w[i]; if (r < 0) return lista[i]; }
    return lista[lista.length - 1];
  }
  function mescola(P, a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(R(P) * (i + 1)), x = a[i]; a[i] = a[j]; a[j] = x; } return a; }

  // ---------------- la mappa: i luoghi e i sentieri ----------------
  var POSTI = ["forz", "vetta", "vulc", "bosco", "lago", "palude", "rovine", "grotte", "relitto"];
  var ARCHI = [["forz", "vetta"], ["forz", "bosco"], ["forz", "lago"], ["forz", "rovine"], ["forz", "grotte"], ["vetta", "bosco"], ["vetta", "vulc"],
    ["vulc", "lago", "ponte"], ["bosco", "palude"], ["palude", "rovine"], ["grotte", "relitto"], ["lago", "relitto"]];
  // acqua, cibo, nascondersi, riparo, oggetti (0-3); freddo di notte, vista lontano, gas, malattia
  var LUOGO = {
    forz: { acqua: 0, cibo: 1, nasc: 0, riparo: 0, ogg: 3 },
    vetta: { acqua: 0, cibo: 0, nasc: 1, riparo: 1, ogg: 0, freddo: 1, vista: 1 },
    vulc: { acqua: 0, cibo: 0, nasc: 1, riparo: 1, ogg: 2, gas: 1 },
    bosco: { acqua: 1, cibo: 3, nasc: 2, riparo: 2, ogg: 1 },
    lago: { acqua: 3, cibo: 2, nasc: 0, riparo: 0, ogg: 0 },
    palude: { acqua: 2, cibo: 1, nasc: 3, riparo: 0, ogg: 0, malattia: 1 },
    rovine: { acqua: 0, cibo: 0, nasc: 2, riparo: 2, ogg: 2 },
    grotte: { acqua: 1, cibo: 0, nasc: 3, riparo: 3, ogg: 1 },
    relitto: { acqua: 0, cibo: 2, nasc: 1, riparo: 1, ogg: 3 }
  };
  // le 12 pedane intorno al Forziere: dove scappa chi non corre alle armi
  var PEDANA = ["vetta", "vetta", "lago", "lago", "lago", "grotte", "grotte", "rovine", "rovine", "bosco", "bosco", "vetta"];

  // ---------------- gli oggetti ----------------
  var OGG = {
    coltello: { arma: 1.0 }, lancia: { arma: 1.3 }, ascia: { arma: 1.7 }, arco: { arma: 1.2, lontano: 1 }, pistola: { arma: 2.4, lontano: 1 },
    kit: { cura: 1 }, cibo: { cibo: 1 }, borraccia: { acqua: 1 }, corda: { utile: 1 }, tagliola: { trappola: 1 }
  };
  var DONI = ["coltello", "arco", "pistola", "kit", "cibo", "borraccia", "corda", "tagliola"];
  var BOTTINO = {
    forz: ["coltello", "coltello", "lancia", "lancia", "ascia", "ascia", "arco", "arco", "kit", "kit", "kit", "cibo", "cibo", "cibo", "borraccia", "borraccia", "borraccia", "corda", "corda", "tagliola", "tagliola"],
    relitto: ["pistola", "cibo", "cibo", "corda", "kit", "coltello"], rovine: ["coltello", "lancia", "tagliola", "corda", "ascia"],
    vulc: ["ascia", "pistola", "tagliola"], bosco: ["lancia", "cibo", "corda"], grotte: ["coltello", "kit", "borraccia"],
    vetta: ["corda"], lago: ["borraccia"], palude: ["cibo"]
  };
  var BANCHETTO = ["ascia", "arco", "pistola", "kit", "kit", "cibo", "cibo", "borraccia", "borraccia", "lancia"];

  // ---------------- i quattro tipi ----------------
  // forza in combattimento, voglia di attaccare, furbizia (agguati, trappole, nascondersi, rubare, tradire), fortuna, simpatia (alleanze)
  var TIPO = {
    forte: { forza: 3.0, aggr: .50, furbo: .2, fort: .2, simp: .3 },
    furbo: { forza: 2.3, aggr: .32, furbo: 1, fort: .3, simp: .4 },
    fortuna: { forza: 2.0, aggr: .26, furbo: .3, fort: .85, simp: .5 },
    simpa: { forza: 2.0, aggr: .18, furbo: .3, fort: .4, simp: 1 }
  };

  var MAX_GRUPPO = 4;

  // ---------------- la partita ----------------
  // lista: 24 sfidanti { nome, gen: "m"|"f", tipo: "forte"|"furbo"|"fortuna"|"simpa", cp: 0-11 } (due per coppia)
  function nuova(lista, opz) {
    opz = opz || {};
    var P = {
      v: 1, rs: (opz.seme >>> 0) || 1, f: 0, g: 0, tipo: "via", n: 0, fine: 0, vince: -1,
      pr: 1, crudo: opz.crudo !== false,
      s: [], posti: {}, rotti: [], gruppi: {}, gid: 0, alleanze: [], chiusi: [], fatti: {},
      ultimaVista: {}, storia: []
    };
    lista.forEach(function (x, i) {
      P.s.push({ i: i, nome: x.nome, gen: x.gen === "f" ? "f" : "m", tipo: TIPO[x.tipo] ? x.tipo : "simpa", cp: x.cp, vivo: 1, posto: "forz",
        hp: 3, sete: 0, fame: 0, ogg: [], nasc: 0, gruppo: -1, uccisi: 0, rancore: {}, riparo: "", morto: null, ped: x.cp });
    });
    POSTI.forEach(function (p) { P.posti[p] = { ogg: (BOTTINO[p] || []).slice(), trappole: [] }; });
    return P;
  }

  // ---------------- aiuti ----------------
  function vivi(P) { return P.s.filter(function (s) { return s.vivo; }); }
  function aperto(P, p) { return P.chiusi.indexOf(p) < 0; }
  function vicini(P, p) {
    var r = [];
    ARCHI.forEach(function (a) {
      var rotto = a[2] === "ponte" && P.rotti.indexOf("ponte") >= 0;
      if (rotto) return;
      if (a[0] === p && aperto(P, a[1])) r.push(a[1]);
      if (a[1] === p && aperto(P, a[0])) r.push(a[0]);
    });
    return r;
  }
  function distanze(P, da) {
    var d = {}; d[da] = 0; var coda = [da];
    while (coda.length) { var p = coda.shift(); vicini(P, p).forEach(function (q) { if (d[q] === undefined) { d[q] = d[p] + 1; coda.push(q); } }); }
    return d;
  }
  function verso(P, da, a) { // il primo passo da «da» verso «a» (o null)
    if (da === a) return null;
    var d = distanze(P, a), best = null;
    vicini(P, da).forEach(function (q) { if (d[q] !== undefined && (best === null || d[q] < d[best])) best = q; });
    return best;
  }
  function armaDi(s, lontano) {
    var b = null;
    s.ogg.forEach(function (o) { var x = OGG[o]; if (x && x.arma && (!lontano || x.lontano) && (!b || x.arma > OGG[b].arma)) b = o; });
    return b;
  }
  function potenza(s) {
    var t = TIPO[s.tipo], a = armaDi(s);
    return (t.forza + (a ? OGG[a].arma : 0)) * (.55 + .15 * s.hp);
  }
  function togli(s, o) { var k = s.ogg.indexOf(o); if (k >= 0) s.ogg.splice(k, 1); }
  function alleati(P, a, b) { return a.gruppo >= 0 && a.gruppo === b.gruppo; }
  // pos: dove sono tutti in quel momento (una cifra per sfidante, l'indice in POSTI; «9» = già fuori), per la mappa
  function ev(P, E, o) { o.n = ++P.n; o.f = P.f; o.imp = o.imp || 0; o.pos = P.s.map(function (s) { return s.vivo ? POSTI.indexOf(s.posto) : 9; }).join(""); E.push(o); return o.n; }

  function lasciaGruppo(P, s) {
    if (s.gruppo < 0) return;
    var g = P.gruppi[s.gruppo];
    if (g) {
      g.m = g.m.filter(function (i) { return i !== s.i; });
      if (g.m.length < 2) {
        P.alleanze.push({ m: g.tutti.slice(), da: g.nato, a: P.f });
        g.m.forEach(function (i) { P.s[i].gruppo = -1; });
        delete P.gruppi[s.gruppo];
      }
    }
    s.gruppo = -1;
  }
  function unisci(P, a, b) { // b entra nel gruppo di a (o nasce un gruppo)
    if (a.gruppo < 0) { var id = ++P.gid; P.gruppi[id] = { m: [a.i], tutti: [a.i], nato: P.f }; a.gruppo = id; }
    var g = P.gruppi[a.gruppo];
    if (b.gruppo >= 0) lasciaGruppo(P, b);
    g.m.push(b.i); if (g.tutti.indexOf(b.i) < 0) g.tutti.push(b.i); b.gruppo = a.gruppo;
  }
  function muore(P, E, s, da, come, o, extra) {
    if (!s.vivo) return;
    s.vivo = 0; s.hp = 0;
    s.morto = { f: P.f, n: P.n, da: da ? da.i : -1, come: come, o: o || "" }; // n: il momento che l'ha messo fuori (l'ultimo creato)
    P.posti[s.posto].ogg = P.posti[s.posto].ogg.concat(s.ogg); s.ogg = [];
    if (da) da.uccisi++;
    lasciaGruppo(P, s);
    // il compagno di coppia non dimentica
    P.s.forEach(function (c) { if (c.vivo && c.cp === s.cp && c.i !== s.i && da && da.i !== c.i) c.rancore[da.i] = { k: "compagno", n: extra && extra.n || 0, chi: s.i }; });
  }

  // ---------------- il combattimento ----------------
  // esiti: uccide, ferisce (la vittima scappa ferita), scappa (la vittima scappa illesa), respinge (chi attacca resta ferito), ribalta (chi attacca muore)
  function scontro(P, E, a, b, opz) {
    opz = opz || {};
    var pa = potenza(a) * (opz.sorpresa ? 1.6 : 1) * (opz.rancore ? 1.15 : 1), pb = potenza(b) * (b.nasc ? 1.1 : 1);
    var fb = TIPO[b.tipo].fort, arma = opz.arma || armaDi(a, opz.lontano) || "";
    var x = { lontano: opz.lontano ? 1 : 0 }, n;
    if (opz.lg) x.lg = opz.lg;
    if (opz.perche) x.perche = opz.perche;
    if (opz.chi !== undefined) x.chi = opz.chi; // vendetta: il compagno eliminato
    if (opz.ro) x.ro = opz.ro; // vendetta: la cosa rubata
    if (opz.sorpresa) x.sorp = 1;
    var vince = R(P) < pa / (pa + pb * (opz.sorpresa ? .6 : 1));
    if (vince) {
      var uccide = R(P) < (opz.lontano ? .55 : opz.via ? .78 : .62) * P.pr * (b.hp <= 1 ? 1.6 : 1) * (1 - .25 * fb) + (opz.sorpresa ? .2 : 0);
      if (uccide) {
        x.esito = "uccide";
        n = ev(P, E, { k: opz.k || "attacca", a: [a.i], v: [b.i], o: arma, p: a.posto, p2: b.posto, x: x, imp: 3 });
        muore(P, E, b, a, opz.k || "attacca", arma, { n: n });
        return "uccide";
      }
      if (R(P) < .65) {
        b.hp -= 1 + (R(P) < .3 ? 1 : 0);
        x.esito = "ferisce";
        n = ev(P, E, { k: opz.k || "attacca", a: [a.i], v: [b.i], o: arma, p: a.posto, p2: b.posto, x: x, imp: 2 });
        if (b.hp <= 0) { muore(P, E, b, a, "ferite", arma, { n: n }); x.esito = "uccide"; return "uccide"; }
        b.rancore[a.i] = { k: "ferito", n: n };
        if (!opz.lontano) scappa(P, b);
        return "ferisce";
      }
      x.esito = "scappa";
      n = ev(P, E, { k: opz.k || "attacca", a: [a.i], v: [b.i], o: arma, p: a.posto, p2: b.posto, x: x, imp: 1 });
      b.rancore[a.i] = { k: "attacco", n: n };
      if (!opz.lontano) scappa(P, b);
      return "scappa";
    }
    if (opz.lontano) { x.esito = "manca"; ev(P, E, { k: opz.k || "attacca", a: [a.i], v: [b.i], o: arma, p: a.posto, p2: b.posto, x: x, imp: 1 }); b.rancore[a.i] = { k: "attacco", n: P.n }; return "manca"; }
    if (R(P) < .18 * Math.min(1.5, P.pr)) {
      x.esito = "ribalta";
      var ab = armaDi(b) || "";
      n = ev(P, E, { k: opz.k || "attacca", a: [a.i], v: [b.i], o: arma, o2: ab, p: a.posto, x: x, imp: 3 });
      muore(P, E, a, b, "ribalta", ab, { n: n });
      return "ribalta";
    }
    x.esito = "respinge";
    a.hp -= 1;
    n = ev(P, E, { k: opz.k || "attacca", a: [a.i], v: [b.i], o: arma, p: a.posto, x: x, imp: 2 });
    if (a.hp <= 0) { muore(P, E, a, b, "ribalta", armaDi(b) || "", { n: n }); x.esito = "ribalta"; return "ribalta"; }
    b.rancore[a.i] = { k: "attacco", n: n };
    return "respinge";
  }
  function scappa(P, s) {
    var v = vicini(P, s.posto);
    if (v.length) { s.posto = pesca(P, v); s.nasc = 0; if (s.gruppo >= 0) lasciaGruppo(P, s); }
  }

  // ---------------- il regista ----------------
  // quanti dovrebbero essere ancora in gara alla fase f (0 = via, 1 = giorno 1, 2 = notte 1, …): così la partita dura 10-15 minuti
  function attesi(f) { if (f <= 0) return 24; return Math.max(1.6, 2 + 15 * Math.pow(Math.max(0, 1 - (f - 1) / 11), 1.1)); }
  function regola(P) {
    var n = vivi(P).length, t = attesi(P.f), d = n - t, pr = 1 + .055 * (P.f > 0 ? Math.min(P.f, 14) : 0);
    if (d > 0) pr *= Math.min(2.4, 1 + .11 * d); else pr *= Math.max(.35, Math.pow(.86, -d));
    P.pr = pr;
  }

  // ---------------- gli eventi speciali (la stretta) ----------------
  function chiudi(P, E, posti, tipo) {
    posti = posti.filter(function (p) { return aperto(P, p); });
    if (!posti.length) return;
    P.chiusi = P.chiusi.concat(posti);
    var dentro = vivi(P).filter(function (s) { return posti.indexOf(s.posto) >= 0; });
    var n = ev(P, E, { k: "speciale", x: { tipo: tipo, posti: posti }, a: dentro.map(function (s) { return s.i; }), imp: 3 });
    dentro.forEach(function (s) {
      var via = vicini(P, s.posto);
      var resta = !via.length || R(P) < (s.hp <= 1 ? .45 : .14) * (1 - .6 * TIPO[s.tipo].fort);
      if (resta) {
        var m = ev(P, E, { k: "stretta", a: [s.i], p: s.posto, x: { tipo: tipo, lg: n }, imp: 3 });
        muore(P, E, s, null, tipo, "", { n: m });
      } else {
        var da = s.posto; s.posto = pesca(P, via); s.nasc = 0;
        if (R(P) < .35) ev(P, E, { k: "fuga", a: [s.i], p: da, p2: s.posto, x: { tipo: tipo, lg: n }, imp: 1 });
      }
    });
    P.posti[posti[0]].trappole = [];
  }
  function speciali(P, E) {
    var n = vivi(P).length, giorno = P.tipo === "giorno", F = P.fatti;
    if (giorno && !F.banchetto && P.g >= 2 && P.g <= 3 && n >= 9 && (P.g === 3 || R(P) < .5)) {
      F.banchetto = 1;
      P.posti.forz.ogg = P.posti.forz.ogg.concat(BANCHETTO);
      ev(P, E, { k: "speciale", x: { tipo: "banchetto" }, p: "forz", imp: 3 });
      P.banchetto = P.f;
    }
    if (giorno && !F.mare && (n <= 13 || P.g >= 4)) { F.mare = 1; chiudi(P, E, ["palude", "relitto"], "mare"); return; }
    if (giorno && !F.eruzione && F.mare && (n <= 10 || P.g >= 5)) { F.eruzione = 1; chiudi(P, E, ["vulc"], "eruzione"); return; }
    if (giorno && !F.frana && F.eruzione && (n <= 8 || P.g >= 6)) { F.frana = 1; chiudi(P, E, ["vetta"], "frana"); return; }
    if (giorno && !F.nebbia && F.frana && (n <= 5 || P.g >= 7)) { F.nebbia = 1; chiudi(P, E, ["bosco", "grotte"], "nebbia"); return; }
    if (giorno && !F.ultima && F.nebbia && (n <= 3 || P.g >= 8)) { F.ultima = 1; chiudi(P, E, ["rovine", "lago"], "ultima"); return; }
    // le bestie: di notte, dalla seconda, una volta ogni tanto, in un posto con gente
    if (!giorno && P.g >= 2 && (F.bestie || 0) < 2 && R(P) < .22 * Math.min(1.6, P.pr)) {
      var pieni = POSTI.filter(function (p) { return p !== "forz" && aperto(P, p) && vivi(P).some(function (s) { return s.posto === p; }); });
      if (pieni.length) {
        F.bestie = (F.bestie || 0) + 1;
        var p = pesca(P, pieni), k = ev(P, E, { k: "speciale", x: { tipo: "bestie" }, p: p, imp: 3 });
        vivi(P).filter(function (s) { return s.posto === p; }).forEach(function (s) {
          var salvo = (s.riparo === p ? .5 : 0) + (s.nasc ? .2 : 0) + .3 * TIPO[s.tipo].fort;
          if (R(P) < salvo) return;
          if (R(P) < .42 * Math.min(1.5, P.pr)) { var m = ev(P, E, { k: "bestie", a: [s.i], p: p, x: { esito: "uccide", lg: k }, imp: 3 }); muore(P, E, s, null, "bestie", "", { n: m }); }
          else { s.hp -= 1; var mb = ev(P, E, { k: "bestie", a: [s.i], p: p, x: { esito: s.hp <= 0 ? "uccide" : "ferisce", lg: k }, imp: s.hp <= 0 ? 3 : 2 }); if (s.hp <= 0) muore(P, E, s, null, "bestie", "", { n: mb }); }
        });
      }
    }
  }

  // ---------------- il bagno di sangue ----------------
  function via(P, E) {
    var tutti = vivi(P), corre = [], scappano = [];
    tutti.forEach(function (s) {
      var t = TIPO[s.tipo], pc = .32 + .45 * t.aggr + .15 * t.fort;
      if (R(P) < pc) corre.push(s); else scappano.push(s);
    });
    // le coppie che scappano insieme si alleano (spesso)
    var perCp = {};
    scappano.forEach(function (s) { (perCp[s.cp] = perCp[s.cp] || []).push(s); });
    Object.keys(perCp).forEach(function (cp) {
      var c = perCp[cp];
      if (c.length === 2 && R(P) < .62) { unisci(P, c[0], c[1]); c[1].posto = c[0].posto = PEDANA[c[0].ped]; ev(P, E, { k: "via_insieme", a: [c[0].i, c[1].i], p: c[0].posto, imp: 2 }); c[0].fatto = c[1].fatto = 1; }
    });
    scappano.forEach(function (s) {
      if (s.fatto) return;
      s.posto = PEDANA[s.ped];
      var preso = R(P) < .35 + .3 * TIPO[s.tipo].fort ? prendi(P, s, "forz") : "";
      ev(P, E, { k: "via_scappa", a: [s.i], p: s.posto, o: preso, imp: preso && OGG[preso].arma ? 1 : 0 });
    });
    // al Forziere: si prende e ci si scontra
    mescola(P, corre).forEach(function (s) { var o = prendi(P, s, "forz"); s.preso = o; });
    var giri = 0;
    while (giri++ < 3) {
      var qui = corre.filter(function (s) { return s.vivo && s.posto === "forz"; });
      if (qui.length < 2) break;
      mescola(P, qui).forEach(function (a) {
        if (!a.vivo || a.posto !== "forz") return;
        var bers = qui.filter(function (b) { return b.vivo && b !== a && b.posto === "forz" && b.cp !== a.cp && !alleati(P, a, b); });
        if (!bers.length) return;
        var voglia = (.58 + .6 * TIPO[a.tipo].aggr) * (armaDi(a) ? 1.25 : .8) / giri;
        if (R(P) < voglia) scontro(P, E, a, pescaPeso(P, bers, function (b) { return 1 / potenza(b); }), { k: "via_scontro", via: true });
      });
    }
    corre.forEach(function (s) {
      if (!s.vivo) return;
      if (s.posto === "forz" && R(P) < .55) { var v = vicini(P, "forz"); s.posto = pesca(P, v); }
      if (s.preso && !s.evVia) ev(P, E, { k: "via_prende", a: [s.i], o: s.preso, p: s.posto, imp: OGG[s.preso].arma ? 1 : 0 });
      delete s.preso;
    });
    tutti.forEach(function (s) { delete s.fatto; });
  }
  function prendi(P, s, p) {
    var mucchio = P.posti[p].ogg;
    if (!mucchio.length) return "";
    var t = TIPO[s.tipo];
    var o = pescaPeso(P, mucchio, function (x) {
      var d = OGG[x];
      if (d.arma) return (armaDi(s) ? .3 : 1.6) * (1 + t.aggr);
      if (d.cura) return s.hp < 3 ? 2 : .6;
      if (d.trappola) return .4 + t.furbo;
      return .8;
    });
    if (!o) return "";
    mucchio.splice(mucchio.indexOf(o), 1);
    if (s.ogg.length >= 3) { // si tiene le cose migliori
      var peggio = s.ogg.reduce(function (m, x) { return (OGG[x].arma || .5) < (OGG[m].arma || .5) ? x : m; });
      togli(s, peggio); P.posti[p].ogg.push(peggio);
    }
    s.ogg.push(o);
    return o;
  }

  // ---------------- un giorno o una notte ----------------
  function muovi(P, E) {
    var notte = P.tipo === "notte";
    var gruppiFatti = {};
    vivi(P).forEach(function (s) {
      if (s.gruppo >= 0 && gruppiFatti[s.gruppo]) return;
      var t = TIPO[s.tipo], qui = s.posto;
      // di notte ci si muove poco
      if (notte && R(P) > .25) return;
      var opz = [qui].concat(vicini(P, qui));
      var dove = pescaPeso(P, opz, function (p) {
        if (!aperto(P, p)) return 0;
        var L = LUOGO[p], gente = vivi(P).filter(function (x) { return x.posto === p && x !== s && !alleati(P, s, x); }).length;
        var w = p === qui ? 1.6 : 1;
        w *= 1 + .9 * Math.max(0, s.sete - 1) * L.acqua / 3;
        w *= 1 + .5 * Math.max(0, s.fame - 2) * L.cibo / 3;
        if (s.hp <= 1) w *= 1 + .5 * (L.nasc + L.riparo) / 3;
        var caccia = t.aggr * P.pr * (armaDi(s) ? 1.3 : .7);
        w *= Math.max(.3, 1 + gente * (caccia - .35) * .5);
        if (P.banchetto === P.f && p === "forz") w *= 1 + 2.5 * t.aggr + .8 * t.fort;
        Object.keys(s.rancore).forEach(function (k) { var b = P.s[k]; if (b.vivo && b.posto === p) w *= 1.8; });
        if (L.gas) w *= .7;
        if (P.chiusi.length && p === "forz") w *= 1 + .25 * P.chiusi.length;
        return w;
      });
      if (dove && dove !== qui) {
        var chi = s.gruppo >= 0 ? P.gruppi[s.gruppo].m.map(function (i) { return P.s[i]; }) : [s];
        if (s.gruppo >= 0) gruppiFatti[s.gruppo] = 1;
        // il ponte: chi lo attraversa può trovarci qualcuno che taglia le corde
        var ponte = (qui === "vulc" && dove === "lago") || (qui === "lago" && dove === "vulc");
        if (ponte && P.rotti.indexOf("ponte") < 0) {
          var taglia = vivi(P).filter(function (x) { return (x.posto === qui || x.posto === dove) && chi.indexOf(x) < 0 && !alleati(P, x, s) && (armaDi(x) === "coltello" || armaDi(x) === "ascia") && TIPO[x.tipo].furbo >= .3; });
          if (taglia.length && R(P) < .5) {
            var c = pesca(P, taglia);
            P.rotti.push("ponte");
            var cade = chi.filter(function () { return R(P) > .45 * (1 + TIPO[s.tipo].fort) / 2; });
            var n = ev(P, E, { k: "ponte", a: [c.i], v: chi.map(function (x) { return x.i; }), m: cade.map(function (x) { return x.i; }), p: qui, p2: dove, imp: 3 });
            cade.forEach(function (x) { muore(P, E, x, c, "ponte", armaDi(c), { n: n }); });
            chi.forEach(function (x) { if (x.vivo) { x.hp = Math.max(1, x.hp - 1); x.rancore[c.i] = { k: "ponte", n: n }; } });
            return;
          }
        }
        chi.forEach(function (x) { x.posto = dove; x.nasc = 0; });
        if (R(P) < .18) ev(P, E, { k: "muove", a: chi.map(function (x) { return x.i; }), p: qui, p2: dove, imp: 0 });
      }
    });
  }

  function trappole(P, E) {
    vivi(P).forEach(function (s) {
      var T = P.posti[s.posto].trappole;
      for (var i = 0; i < T.length; i++) {
        var tr = T[i];
        if (tr.di === s.i || alleati(P, s, P.s[tr.di])) continue;
        if (R(P) < .3 * (1 - .55 * TIPO[s.tipo].furbo) * (1 - .3 * TIPO[s.tipo].fort)) {
          T.splice(i, 1);
          var di = P.s[tr.di];
          if (R(P) < .55 * P.pr || s.hp <= 1) { var n = ev(P, E, { k: "trappola", a: [tr.di], v: [s.i], p: s.posto, x: { esito: "uccide", lg: tr.n }, imp: 3 }); muore(P, E, s, di, "trappola", "tagliola", { n: n }); }
          else { s.hp -= 2; var m = ev(P, E, { k: "trappola", a: [tr.di], v: [s.i], p: s.posto, x: { esito: "ferisce", lg: tr.n }, imp: 2 }); if (s.hp <= 0) muore(P, E, s, di, "trappola", "tagliola", { n: m }); else s.rancore[tr.di] = { k: "trappola", n: m }; }
          return;
        }
      }
    });
  }

  function incontri(P, E) {
    var notte = P.tipo === "notte";
    POSTI.forEach(function (p) {
      var qui = mescola(P, vivi(P).filter(function (s) { return s.posto === p; }));
      if (qui.length < 2) return;
      qui.forEach(function (a) {
        if (!a.vivo || a.posto !== p || a.agito) return;
        var t = TIPO[a.tipo];
        var altri = qui.filter(function (b) { return b.vivo && b !== a && b.posto === p && !b.agito; });
        if (!altri.length) return;
        // tradire un alleato
        var amici = altri.filter(function (b) { return alleati(P, a, b); });
        var nVivi = vivi(P).length;
        if (amici.length && P.g >= 2) {
          var g = P.gruppi[a.gruppo], durata = P.f - g.nato;
          var pt = (.02 + .07 * t.furbo) * (nVivi <= 6 ? 3.2 : nVivi <= 10 ? 1.6 : 1) * Math.min(2, .5 + durata / 6) * P.pr * (notte ? 1.3 : 1);
          if (R(P) < pt) {
            var b = pesca(P, amici), lg = g.n || 0;
            lasciaGruppo(P, a);
            a.agito = 1;
            if (R(P) < .75) scontro(P, E, a, b, { k: "tradisce", sorpresa: true, lg: lg, perche: durata });
            else { var o = b.ogg.length ? pesca(P, b.ogg) : ""; if (o) { togli(b, o); a.ogg.push(o); } scappa(P, a); var n = ev(P, E, { k: "abbandona", a: [a.i], v: [b.i], o: o, p: p, x: { lg: lg, durata: durata }, imp: 2 }); b.rancore[a.i] = { k: "abbandona", n: n }; }
            return;
          }
        }
        var nemici = altri.filter(function (b) { return !alleati(P, a, b) && !b.nasc; });
        var nascosti = altri.filter(function (b) { return !alleati(P, a, b) && b.nasc; });
        if (nascosti.length && R(P) < .25 + .5 * t.furbo) nemici = nemici.concat(nascosti);
        if (!nemici.length) return;
        // vendetta
        var odiati = nemici.filter(function (b) { return a.rancore[b.i]; });
        if (odiati.length && R(P) < .55 * Math.min(1.6, P.pr)) {
          var v = pesca(P, odiati), r = a.rancore[v.i];
          a.agito = 1; v.agito = 1;
          scontro(P, E, a, v, { k: "vendetta", lg: r.n, perche: r.k, chi: r.chi, ro: r.o, rancore: true, sorpresa: notte && R(P) < .5 });
          delete a.rancore[v.i];
          return;
        }
        // attaccare
        var stessa = function (b) { return b.cp === a.cp ? .35 : 1; };
        var voglia = t.aggr * P.pr * (armaDi(a) ? 1.25 : .6) * (notte ? (.6 + .8 * t.furbo) : 1) * (a.hp <= 1 ? .4 : 1) * .62;
        if (R(P) < voglia) {
          var bersaglio = pescaPeso(P, nemici, function (b) { return stessa(b) / Math.pow(potenza(b), 1.3) * (TIPO[b.tipo].simp > .9 ? .7 : 1); });
          if (bersaglio) {
            a.agito = 1; bersaglio.agito = 1;
            scontro(P, E, a, bersaglio, { sorpresa: notte && R(P) < .25 + .5 * t.furbo });
            return;
          }
        }
        // allearsi
        var liberi = nemici.filter(function (b) { return !b.agito; });
        if (liberi.length && (a.gruppo < 0 || P.gruppi[a.gruppo].m.length < MAX_GRUPPO)) {
          var b2 = pesca(P, liberi);
          var pa = (.06 + .14 * t.simp + .1 * TIPO[b2.tipo].simp) * (b2.cp === a.cp ? 2.2 : 1) * (nVivi > 8 ? 1 : .35) * (a.rancore[b2.i] || b2.rancore[a.i] ? .1 : 1);
          if (b2.gruppo >= 0 && P.gruppi[b2.gruppo].m.length + (a.gruppo >= 0 ? P.gruppi[a.gruppo].m.length : 1) > MAX_GRUPPO) pa = 0;
          if (R(P) < pa) {
            if (b2.gruppo >= 0 && a.gruppo < 0) unisci(P, b2, a); else unisci(P, a, b2);
            var g2 = P.gruppi[a.gruppo];
            var n2 = ev(P, E, { k: "alleanza", a: [a.i, b2.i], m: g2.m.slice(), p: p, x: { coppia: b2.cp === a.cp ? 1 : 0 }, imp: 2 });
            if (!g2.n) g2.n = n2;
            a.agito = b2.agito = 1;
            return;
          }
        }
        // rubare
        if (R(P) < .07 * t.furbo * P.pr) {
          var ricchi = nemici.filter(function (b) { return b.ogg.length; });
          if (ricchi.length) {
            var c = pesca(P, ricchi), o = pesca(P, c.ogg);
            togli(c, o); a.ogg.push(o); a.agito = 1;
            var n3 = ev(P, E, { k: "ruba", a: [a.i], v: [c.i], o: o, p: p, imp: 2 });
            c.rancore[a.i] = { k: "ruba", n: n3, o: o };
          }
        }
      });
    });
  }

  function lontano(P, E) { // arco e pistola: anche il posto accanto
    vivi(P).forEach(function (a) {
      if (!a.vivo || a.agito) return;
      var arma = armaDi(a, true);
      if (!arma) return;
      if (R(P) > .14 * TIPO[a.tipo].aggr * 2 * P.pr) return;
      var bers = vivi(P).filter(function (b) { return vicini(P, a.posto).indexOf(b.posto) >= 0 && !alleati(P, a, b) && !b.nasc && b.cp !== a.cp; });
      if (!bers.length) return;
      var b = pesca(P, bers);
      a.agito = 1;
      scontro(P, E, a, b, { lontano: true, arma: arma });
    });
  }

  function attivita(P, E) {
    var notte = P.tipo === "notte";
    vivi(P).forEach(function (s) {
      var L = LUOGO[s.posto], t = TIPO[s.tipo], cose = [];
      // bere e mangiare
      if (L.acqua && s.sete >= 1) { s.sete = 0; if (L.malattia && R(P) < .18 * (1 - .5 * t.fort)) { s.hp -= 1; ev(P, E, { k: "natura", a: [s.i], p: s.posto, x: { causa: "malattia", esito: s.hp <= 0 ? "uccide" : "ferisce" }, imp: s.hp <= 0 ? 3 : 2 }); if (s.hp <= 0) muore(P, E, s, null, "malattia"); } else cose.push("beve"); }
      else if (s.sete >= 2 && s.ogg.indexOf("borraccia") >= 0) { s.sete = 0; togli(s, "borraccia"); cose.push("borraccia"); }
      if (!s.vivo) return;
      if (L.cibo && s.fame >= 2 && R(P) < .4 + .15 * L.cibo) { s.fame = 0; cose.push(s.posto === "lago" ? "pesca" : s.posto === "bosco" ? "caccia" : "mangia"); }
      else if (s.fame >= 3 && s.ogg.indexOf("cibo") >= 0) { s.fame = 0; togli(s, "cibo"); cose.push("mangia"); }
      if (s.hp <= 1 && s.ogg.indexOf("kit") >= 0) { s.hp = 3; togli(s, "kit"); ev(P, E, { k: "cura", a: [s.i], o: "kit", p: s.posto, imp: 1 }); }
      if (s.agito) return;
      // una cosa da fare
      var scelta = pescaPeso(P, ["cerca", "riparo", "nascondi", "trappola", "niente"], function (c) {
        if (c === "cerca") return notte ? .2 : .8 * (P.posti[s.posto].ogg.length ? 1.4 : .5) * (1 + t.fort);
        if (c === "riparo") return L.riparo && s.riparo !== s.posto ? (notte ? 1 : .5) * L.riparo / 2 : 0;
        if (c === "nascondi") return L.nasc ? (.3 + .7 * t.furbo) * L.nasc / 2 * (s.hp <= 1 ? 2 : 1) : 0;
        if (c === "trappola") return s.ogg.indexOf("tagliola") >= 0 ? .5 + 1.5 * t.furbo : 0;
        return .7;
      });
      if (scelta === "cerca") {
        var o = "";
        if (P.posti[s.posto].ogg.length && R(P) < .45 + .4 * t.fort) o = prendi(P, s, s.posto);
        if (o) ev(P, E, { k: "trova", a: [s.i], o: o, p: s.posto, imp: OGG[o].arma ? 1 : 0 });
        else if (cose.length && R(P) < .5) ev(P, E, { k: cose[0], a: [s.i], p: s.posto, imp: 0 });
      } else if (scelta === "riparo") { s.riparo = s.posto; ev(P, E, { k: "riparo", a: [s.i], p: s.posto, imp: 0 }); }
      else if (scelta === "nascondi") { s.nasc = 1; if (R(P) < .4) ev(P, E, { k: "nascondi", a: [s.i], p: s.posto, imp: 0 }); }
      else if (scelta === "trappola") { togli(s, "tagliola"); var n = ev(P, E, { k: "trappola_mette", a: [s.i], o: "tagliola", p: s.posto, imp: 1 }); P.posti[s.posto].trappole.push({ di: s.i, n: n }); }
      else if (cose.length && R(P) < .35) ev(P, E, { k: cose[0], a: [s.i], p: s.posto, imp: 0 });
    });
  }

  function corpo(P, E) {
    var notte = P.tipo === "notte";
    vivi(P).forEach(function (s) {
      var L = LUOGO[s.posto], t = TIPO[s.tipo];
      s.sete += notte ? .5 : 1; s.fame += notte ? .3 : .6;
      if (s.sete >= 4 && R(P) < .45) { s.hp -= 1; ev(P, E, { k: "natura", a: [s.i], p: s.posto, x: { causa: "sete", esito: s.hp <= 0 ? "uccide" : "ferisce" }, imp: s.hp <= 0 ? 3 : 1 }); if (s.hp <= 0) muore(P, E, s, null, "sete"); }
      else if (s.fame >= 6 && R(P) < .3) { s.hp -= 1; ev(P, E, { k: "natura", a: [s.i], p: s.posto, x: { causa: "fame", esito: s.hp <= 0 ? "uccide" : "ferisce" }, imp: s.hp <= 0 ? 3 : 1 }); if (s.hp <= 0) muore(P, E, s, null, "fame"); }
      if (!s.vivo) return;
      if (notte && L.freddo && s.riparo !== s.posto && R(P) < .45 * (1 - .4 * t.fort)) { s.hp -= 1; ev(P, E, { k: "natura", a: [s.i], p: s.posto, x: { causa: "freddo", esito: s.hp <= 0 ? "uccide" : "ferisce" }, imp: s.hp <= 0 ? 3 : 1 }); if (s.hp <= 0) muore(P, E, s, null, "freddo"); }
      else if (L.gas && R(P) < .1) { s.hp -= 1; ev(P, E, { k: "natura", a: [s.i], p: s.posto, x: { causa: "gas", esito: s.hp <= 0 ? "uccide" : "ferisce" }, imp: s.hp <= 0 ? 3 : 1 }); if (s.hp <= 0) muore(P, E, s, null, "gas"); }
      if (!s.vivo) return;
      if (notte && s.hp < 3 && s.riparo === s.posto && R(P) < .5) s.hp++;
      if (!notte) s.nasc = 0;
    });
  }

  function colore(P, E) { // chi non si è visto da un po' ha una riga sua (senza conseguenze)
    var visti = {};
    E.forEach(function (e) { (e.a || []).concat(e.v || []).forEach(function (i) { visti[i] = 1; }); });
    vivi(P).forEach(function (s) {
      if (visti[s.i]) return;
      var at = P.f - (P.ultimaVista[s.i] === undefined ? -1 : P.ultimaVista[s.i]);
      if (at >= 2 || R(P) < .2) ev(P, E, { k: "colore", a: [s.i], p: s.posto, x: { hp: s.hp, sete: s.sete >= 3 ? 1 : 0, solo: s.gruppo < 0 ? 1 : 0 }, imp: 0 });
    });
  }

  // il regista sceglie cosa si vede: tutti gli eventi importanti, più qualcuno di contorno per chi non si vede da un po'
  function scegli(P, E) {
    var maxF = P.tipo === "via" ? 18 : P.tipo === "notte" ? 7 : 11, minF = P.tipo === "notte" ? 3 : 5;
    E.forEach(function (e) { e.vis = e.imp >= 2 ? 1 : 0; });
    var nVis = E.filter(function (e) { return e.vis; }).length;
    var resto = E.filter(function (e) { return !e.vis; }).sort(function (a, b) {
      var pa = a.imp * 10 + attesa(P, a), pb = b.imp * 10 + attesa(P, b); return pb - pa;
    });
    for (var i = 0; i < resto.length; i++) {
      var at = attesa(P, resto[i]);
      if (nVis < minF || at >= 3 || ((resto[i].imp >= 1 || at >= 3) && nVis < maxF)) { resto[i].vis = 1; nVis++; }
    }
    E.forEach(function (e) { if (e.vis) (e.a || []).concat(e.v || []).forEach(function (i) { P.ultimaVista[i] = P.f; }); });
    return E;
  }
  function attesa(P, e) { var m = 0; (e.a || []).forEach(function (i) { m = Math.max(m, P.f - (P.ultimaVista[i] === undefined ? -1 : P.ultimaVista[i])); }); return m; }

  // i regali del pubblico: arrivano all'inizio del giorno
  function regali(P, E, lista) {
    var dati = [];
    (lista || []).forEach(function (r) {
      var s = P.s[r.a];
      if (!s || !s.vivo || DONI.indexOf(r.o) < 0) return;
      if (r.o === "kit" && s.hp < 3) s.hp = 3; else if (r.o === "borraccia") { s.sete = 0; s.hp = Math.min(3, s.hp + 1); } else if (r.o === "cibo") { s.fame = 0; s.hp = Math.min(3, s.hp + 1); }
      else { if (s.ogg.length >= 4) s.ogg.shift(); s.ogg.push(r.o); }
      dati.push({ a: s.i, o: r.o, da: r.da || "" });
    });
    if (dati.length) ev(P, E, { k: "regali", a: dati.map(function (d) { return d.a; }), x: { lista: dati }, imp: 2 });
  }

  // il duello degli ultimi due (al Forziere)
  function duello(P, E) {
    var d = vivi(P);
    d.forEach(function (s) { s.posto = "forz"; });
    var a = d[0], b = d[1];
    var pa = potenza(a) * (1 + .15 * TIPO[a.tipo].fort), pb = potenza(b) * (1 + .15 * TIPO[b.tipo].fort);
    var vA = R(P) < pa / (pa + pb), w = vA ? a : b, l = vA ? b : a;
    var arma = armaDi(w) || "";
    var n = ev(P, E, { k: "duello", a: [w.i], v: [l.i], o: arma, o2: armaDi(l) || "", p: "forz", imp: 3, vis: 1 });
    muore(P, E, l, w, "duello", arma, { n: n });
    P.fine = 1; P.vince = w.i;
  }

  // ---------------- una fase ----------------
  // regali: [{ a: indice dello sfidante, o: dono, da: nome di chi lo manda }] (si danno all'inizio del giorno)
  function fase(P, doni) {
    if (P.fine) return [];
    var E = [];
    P.s.forEach(function (s) { s.agito = 0; });
    var n0 = vivi(P).length;
    if (P.f === 0) { P.pr = 1; via(P, E); }
    else if (n0 === 2 && P.f >= 3) duello(P, E);
    else {
      regola(P);
      if (P.tipo === "giorno") regali(P, E, doni);
      speciali(P, E);
      muovi(P, E);
      trappole(P, E);
      incontri(P, E);
      lontano(P, E);
      attivita(P, E);
      corpo(P, E);
      colore(P, E);
    }
    var vv = vivi(P);
    if (!P.fine && vv.length <= 1) { P.fine = 1; P.vince = vv.length ? vv[0].i : ultimoMorto(P); }
    scegli(P, E);
    E.forEach(function (e) { if (e.vis === undefined) e.vis = 1; });
    P.storia = P.storia.concat(E.filter(function (e) { return e.imp >= 2; }).map(function (e) { return { n: e.n, f: e.f, k: e.k, a: e.a, v: e.v, x: e.x }; }));
    // avanti: via → giorno 1 → notte 1 → giorno 2 …
    P.f++;
    if (P.tipo === "via") { P.tipo = "giorno"; P.g = 1; }
    else if (P.tipo === "giorno") P.tipo = "notte";
    else { P.tipo = "giorno"; P.g++; }
    P.s.forEach(function (s) { delete s.agito; });
    return E;
  }
  function ultimoMorto(P) { var m = null; P.s.forEach(function (s) { if (s.morto && (!m || s.morto.f >= m.morto.f)) m = s; }); return m ? m.i : 0; }

  // ---------------- i premi a fine partita ----------------
  function premi(P) {
    var r = [];
    var killer = P.s.slice().sort(function (a, b) { return b.uccisi - a.uccisi; })[0];
    if (killer && killer.uccisi) r.push({ k: "eliminazioni", a: [killer.i], n: killer.uccisi });
    var al = P.alleanze.concat(Object.keys(P.gruppi).map(function (k) { var g = P.gruppi[k]; return { m: g.tutti, da: g.nato, a: P.f }; }));
    var lunga = al.sort(function (a, b) { return (b.a - b.da) - (a.a - a.da); })[0];
    if (lunga && lunga.a - lunga.da >= 2) r.push({ k: "alleanza", a: lunga.m, n: Math.ceil((lunga.a - lunga.da) / 2) });
    var trad = P.storia.filter(function (e) { return e.k === "tradisce" || e.k === "abbandona"; });
    if (trad.length) r.push({ k: "traditore", a: [trad[trad.length - 1].a[0]] });
    return r;
  }

  var M = { nuova: nuova, fase: fase, vivi: vivi, premi: premi, vicini: vicini, attesi: attesi, POSTI: POSTI, ARCHI: ARCHI, LUOGO: LUOGO, OGG: OGG, DONI: DONI, TIPO: TIPO };
  if (typeof module !== "undefined" && module.exports) module.exports = M; else radice.SGArenaMotore = M;
})(typeof window !== "undefined" ? window : this);

// 🏟️ L'Arena · il racconto (2 dic 2026).
// Sceglie la frase giusta per ogni evento del motore (arena-motore.js) e la scrive coi nomi, le armi e i posti.
// Le frasi stanno in data/arena-frasi.js: { "tipo1,tipo2|cond=val,val|cond=val": ["frase", …] }.
// Regole: una frase esce solo se TUTTE le sue condizioni valgono per quell'evento; tra quelle che vanno bene
// vince la più precisa (più condizioni, senza contare il tono); mai una frase già uscita finché ce n'è una nuova.
// Gira anche fuori dal browser (prove e controlli: D:\SG-arena-prove\frasi).
(function (radice) {
  "use strict";

  // ---------------- le parole ----------------
  var POSTO = { // il, in (stare e arrivare), da
    forz: ["il Forziere", "al Forziere", "dal Forziere"],
    vetta: ["la Vetta", "sulla Vetta", "dalla Vetta"],
    vulc: ["il Vulcano", "sul Vulcano", "dal Vulcano"],
    bosco: ["il Bosco", "nel Bosco", "dal Bosco"],
    lago: ["il Lago", "al Lago", "dal Lago"],
    palude: ["la Palude", "nella Palude", "dalla Palude"],
    rovine: ["le Rovine", "tra le Rovine", "dalle Rovine"],
    grotte: ["le Grotte", "nelle Grotte", "dalle Grotte"],
    relitto: ["il Relitto", "al Relitto", "dal Relitto"]
  };
  var COSA = { // un, il, col
    mani: ["le mani", "le mani", "a mani nude"],
    niente: ["niente", "niente", "a mani vuote"],
    coltello: ["un coltello", "il coltello", "col coltello"],
    lancia: ["una lancia", "la lancia", "con la lancia"],
    ascia: ["un'ascia", "l'ascia", "con l'ascia"],
    arco: ["un arco", "l'arco", "con l'arco"],
    pistola: ["una pistola", "la pistola", "con la pistola"],
    kit: ["un kit medico", "il kit medico", "col kit medico"],
    cibo: ["del cibo", "il cibo", "col cibo"],
    borraccia: ["una borraccia", "la borraccia", "con la borraccia"],
    corda: ["una corda", "la corda", "con la corda"],
    tagliola: ["una tagliola", "la tagliola", "con la tagliola"]
  };
  var NUMERO = ["zero", "uno", "due", "tre", "quattro", "cinque", "sei", "sette", "otto", "nove", "dieci", "undici", "dodici"];
  var ORDINALE = ["", "primo", "secondo", "terzo", "quarto", "quinto", "sesto", "settimo", "ottavo", "nono", "decimo", "undicesimo", "dodicesimo"];
  var LOTTA = { via_scontro: 1, attacca: 1, vendetta: 1, tradisce: 1, duello: 1 };

  // ---------------- cosa può dire una frase, tipo per tipo ----------------
  // c = le condizioni che può avere (oltre a t, p, tono), s = i segnaposto che può usare
  var TIPI = {
    via_scappa: { c: "o", s: "A o p" },
    via_prende: { c: "o", s: "A o p" },
    via_insieme: { c: "", s: "A B p" },
    via_scontro: { c: "e o o2 cp", s: "A V o o2" },
    attacca: { c: "e o o2 cp lont sorp p2", s: "A V o o2 p p2" },
    vendetta: { c: "e o o2 perche sorp", s: "A V C o o2 ro p" },
    tradisce: { c: "e o o2 cp dur", s: "A V o o2 p durata" },
    abbandona: { c: "o cp dur", s: "A V o p durata" },
    alleanza: { c: "n cp", s: "A B AB gruppo n p" },
    ruba: { c: "o", s: "A V o p" },
    trappola_mette: { c: "", s: "A p" },
    trappola: { c: "e", s: "A V p" },
    trova: { c: "o", s: "A o p" },
    beve: { c: "", s: "A p" },
    mangia: { c: "", s: "A p" },
    pesca: { c: "", s: "A p" },
    caccia: { c: "", s: "A p" },
    borraccia: { c: "", s: "A p" },
    cura: { c: "", s: "A p" },
    riparo: { c: "", s: "A p" },
    nascondi: { c: "", s: "A p" },
    muove: { c: "n p2", s: "A gruppo n p p2" },
    natura: { c: "causa e", s: "A p" },
    speciale: { c: "tipo n", s: "gruppo n p" },
    stretta: { c: "tipo", s: "A p" },
    fuga: { c: "tipo p2", s: "A p p2" },
    bestie: { c: "e", s: "A p" },
    ponte: { c: "n", s: "A gruppo caduti n p p2" },
    regalo: { c: "o", s: "A o D" },
    colore: { c: "ferito sete solo", s: "A p" },
    duello: { c: "o o2", s: "A V o o2" },
    vince: { c: "u", s: "A u" }
  };
  var VALORI = {
    t: "via giorno notte", tono: "crudo leggero",
    p: "forz vetta vulc bosco lago palude rovine grotte relitto", p2: "forz vetta vulc bosco lago palude rovine grotte relitto",
    e: "uccide ferisce scappa respinge ribalta manca",
    o: "mani niente coltello lancia ascia arco pistola kit cibo borraccia corda tagliola",
    o2: "mani coltello lancia ascia arco pistola",
    cp: "0 1", lont: "1", sorp: "1",
    perche: "compagno attacco ferito ruba abbandona ponte trappola",
    dur: "breve lunga", causa: "sete fame freddo gas malattia",
    tipo: "banchetto mare eruzione frana nebbia ultima bestie",
    ferito: "0 1", sete: "0 1", solo: "0 1", n: "", u: ""
  };
  var NOMI = "A B V C D AB gruppo caduti o o2 ro"; // si possono accordare: {A:o/a}, {o:lo/la}; {AB:i/e} = A e B insieme
  var GEN_OGG = { coltello: "m", lancia: "f", ascia: "f", arco: "m", pistola: "f", kit: "m", cibo: "m", borraccia: "f", corda: "f", tagliola: "f", mani: "f", niente: "m" };

  // ---------------- leggere le frasi ----------------
  function hash(s) { var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0).toString(36); }
  function leggiChiave(chiave) { // "attacca,via_scontro|e=uccide|o=coltello,lancia" → { k: [...], c: { e: [...], o: [...] } }
    var pezzi = chiave.split("|"), c = {};
    pezzi.slice(1).forEach(function (q) { var i = q.indexOf("="); c[q.slice(0, i)] = q.slice(i + 1).split(","); });
    return { k: pezzi[0].split(","), c: c };
  }
  function prepara(FRASI) {
    var I = {};
    Object.keys(FRASI).forEach(function (chiave) {
      var q = leggiChiave(chiave), spec = Object.keys(q.c).filter(function (x) { return x !== "tono"; }).length;
      FRASI[chiave].forEach(function (testo) {
        var f = { c: q.c, t: testo, id: hash(chiave + "#" + testo), spec: spec, lf: dividi(testo)[0].replace(/{[^}]*}/g, "XXXXXXXX").length };
        q.k.forEach(function (k) { (I[k] = I[k] || []).push(f); });
      });
    });
    return I;
  }

  // ---------------- l'evento come lo vede una frase ----------------
  function faseDi(f) { return f === 0 ? "via" : f % 2 ? "giorno" : "notte"; }
  function contesto(e, P, tono) {
    var x = e.x || {}, s = P.s, A = e.a && s[e.a[0]], V = e.v && s[e.v[0]], k = e.k;
    var c = { t: faseDi(e.f), tono: tono || (P.crudo ? "crudo" : "leggero"), p: e.p || "", p2: e.p2 || "" };
    c.o = e.o || (LOTTA[k] ? "mani" : "niente");
    c.o2 = e.o2 || "mani";
    c.e = x.esito || "";
    c.lont = x.lontano ? "1" : "0";
    c.sorp = x.sorp ? "1" : "0";
    if (k === "alleanza" || k === "via_insieme") c.cp = A && s[e.a[1]] && A.cp === s[e.a[1]].cp ? "1" : "0";
    else c.cp = A && V && A.cp === V.cp ? "1" : "0";
    c.perche = x.perche && typeof x.perche === "string" ? x.perche : "";
    var durata = k === "tradisce" ? x.perche : x.durata;
    c.dur = typeof durata === "number" ? (durata <= 2 ? "breve" : "lunga") : "";
    c.causa = x.causa || "";
    c.tipo = x.tipo || "";
    c.n = k === "alleanza" || k === "ponte" ? (e.m || []).length : k === "muove" || k === "speciale" ? (e.a || []).length : 0;
    c.ferito = x.hp !== undefined && x.hp <= 1 ? "1" : "0";
    c.sete = x.sete ? "1" : "0";
    c.solo = x.solo ? "1" : "0";
    c.u = x.u || 0;
    c.durata = typeof durata === "number" ? durata : 0;
    return c;
  }
  function vale(f, c) {
    if (f.c.lont ? c.lont !== "1" : c.lont === "1") return false; // da lontano solo con le frasi da lontano
    for (var q in f.c) {
      if (q === "lont") continue;
      var lista = f.c[q], v = c[q];
      if (q === "n" || q === "u") { // numeri: "2", "3+"
        var ok = lista.some(function (w) { return w.slice(-1) === "+" ? v >= +w.slice(0, -1) : v === +w; });
        if (!ok) return false;
      } else if (lista.indexOf(String(v)) < 0) return false;
    }
    return true;
  }

  // ---------------- scrivere la frase ----------------
  function elenco(nomi) { return nomi.length <= 1 ? (nomi[0] || "") : nomi.slice(0, -1).join(", ") + " e " + nomi[nomi.length - 1]; }
  function durataTesto(f) {
    var g = f / 2;
    if (g < 1) return "mezza giornata";
    if (g === 1) return "un giorno";
    if (g === 1.5) return "un giorno e mezzo";
    var n = Math.floor(g), mezzo = g > n;
    return (NUMERO[n] || n) + " giorni" + (mezzo ? " e mezzo" : "");
  }
  function scrivi(testo, e, P, c) {
    var s = P.s, x = e.x || {};
    var chi = { A: e.a && s[e.a[0]], V: e.v && s[e.v[0]], B: e.a && e.a.length > 1 ? s[e.a[1]] : null, C: x.chi !== undefined ? s[x.chi] : null };
    var gruppo = e.k === "ponte" ? (e.v || []) : e.k === "alleanza" ? (e.m || []) : (e.a || []);
    var liste = { gruppo: gruppo.map(function (i) { return s[i]; }), caduti: (e.k === "ponte" ? e.m || [] : []).map(function (i) { return s[i]; }) };
    liste.AB = [chi.A, chi.B].filter(Boolean);
    if (e.D) chi.D = { nome: e.D, gen: "m" }; // chi manda il regalo: il genere non si sa, le frasi non lo accordano
    function f(m, nome, forme) {
      if (forme !== undefined) { // accordo: {A:o/a}
        var due = forme.split("/"), donna;
        if (nome === "o" || nome === "o2" || nome === "ro") donna = GEN_OGG[nome === "ro" ? x.ro : c[nome]] === "f";
        else if (liste[nome]) donna = liste[nome].length && liste[nome].every(function (q) { return q.gen === "f"; });
        else donna = chi[nome] && chi[nome].gen === "f";
        return donna ? due[1] : due[0];
      }
      if (chi[nome] !== undefined) return chi[nome] ? chi[nome].nome : "";
      if (liste[nome]) return elenco(liste[nome].map(function (q) { return q.nome; }));
      var m2 = /^(il_|in_|da_|col_)?(o2|o|ro|p2|p)$/.exec(nome);
      if (m2) {
        var pre = m2[1] || "", cosa = m2[2];
        if (cosa === "p" || cosa === "p2") { var P3 = POSTO[c[cosa]] || ["", "", ""]; return pre === "da_" ? P3[2] : pre === "in_" ? P3[1] : P3[0]; }
        var o = cosa === "ro" ? x.ro || "niente" : c[cosa], C3 = COSA[o] || COSA.niente;
        return pre === "col_" ? C3[2] : pre === "il_" ? C3[1] : C3[0];
      }
      if (nome === "n") return NUMERO[c.n] || String(c.n);
      if (nome === "u") return NUMERO[c.u] || String(c.u);
      if (nome === "durata") return durataTesto(c.durata);
      if (nome === "giorno") return ORDINALE[Math.ceil(e.f / 2)] || "";
      return m;
    }
    var r = testo.replace(/\{([A-Za-z_0-9]+)(?::([^}]*))?\}/g, f);
    return r.charAt(0).toUpperCase() + r.slice(1);
  }

  // ---------------- il fatto e la battuta (3 dic 2026) ----------------
  // Ogni frase è «fatto ¦ battuta»: il fatto (chi fa cosa a chi e come finisce) esce sempre, la battuta in fondo
  // solo ogni tanto (il proprietario: «diventa proprio lungo da leggere»), e sempre più spesso man mano che restano in meno
  // («nel primo round che ci sono 24 vivi non ha senso tenere le scritte lunghe»).
  // CURVA_BATTUTA: [quanti sono vivi, quante frasi su cento con la battuta]; in mezzo si fa la media. Fino a metà, mai due di fila.
  var CURVA_BATTUTA = [[24, 3], [18, 10], [12, 25], [6, 45], [3, 70], [2, 70]];
  // CURVA_CORTE: [quanti sono vivi, quante frasi su cento tra le più corte si possono scegliere] (con tanti vivi solo le più corte)
  var CURVA_CORTE = [[24, 50], [18, 70], [12, 100]];
  function curva(C, vivi) {
    if (vivi >= C[0][0]) return C[0][1] / 100;
    for (var i = 1; i < C.length; i++) if (vivi >= C[i][0]) { var a = C[i - 1], b = C[i]; return (b[1] + (a[1] - b[1]) * (vivi - b[0]) / (a[0] - b[0])) / 100; }
    return C[C.length - 1][1] / 100;
  }
  function quotaBattuta(vivi) { return curva(CURVA_BATTUTA, vivi); }
  function quotaCorte(vivi) { return curva(CURVA_CORTE, vivi); }
  function dividi(t) { var i = t.indexOf("¦"); return i < 0 ? [t.trim(), ""] : [t.slice(0, i).trim(), t.slice(i + 1).trim()]; }
  // stato: { b: 1 se l'ultima frase mostrata aveva la battuta } (lo tiene chi tiene la partita); f: quello che dà scegli;
  // r: quante su una (0-1) devono avere la battuta, in media (quotaBattuta). Fino a 0,5 mai due di fila; sopra, solo quando serve.
  function conBattuta(stato, f, rnd, r) {
    if (!f) return "";
    if (!f.battuta) { stato.b = 0; return f.fatto; }
    if (r === undefined) r = 0.25;
    var p = r <= 0.5 ? (stato.b ? 0 : r / (1 - r)) : (stato.b ? 2 - 1 / r : 1);
    var si = (rnd || Math.random)() < p;
    stato.b = si ? 1 : 0;
    return si ? f.testo : f.fatto;
  }

  // usate: { id: numero dell'ultima volta } (la memoria di chi tiene la partita); rnd: il caso (0-1)
  function scegli(I, e, P, opz) {
    opz = opz || {};
    var usate = opz.usate || {}, rnd = opz.rnd || Math.random, c = contesto(e, P, opz.tono);
    if (opz.u !== undefined) c.u = opz.u;
    var tutte = (I[e.k] || []).filter(function (f) { return vale(f, c); });
    if (!tutte.length) return null;
    var livelli = {};
    tutte.forEach(function (f) { (livelli[f.spec] = livelli[f.spec] || []).push(f); });
    var scelta = null, livs = Object.keys(livelli).map(Number).sort(function (a, b) { return b - a; });
    // opz.corte (0-1): di ogni livello si tiene solo quella parte delle frasi, le più corte (quotaCorte: con tanti in gara)
    var corte = opz.corte !== undefined && opz.corte < 1 ? opz.corte : 1;
    function pool(l) {
      var p = livelli[l];
      return corte < 1 && p.length > 1 ? p.slice().sort(function (a, b) { return a.lf - b.lf || (a.id < b.id ? -1 : 1); }).slice(0, Math.max(1, Math.ceil(p.length * corte))) : p;
    }
    livs.some(function (l) {
      var nuove = pool(l).filter(function (f) { return !usate[f.id]; });
      if (nuove.length) { scelta = nuove[Math.floor(rnd() * nuove.length)]; return true; }
      return false;
    });
    if (!scelta) scelta = (corte < 1 ? [].concat.apply([], livs.map(pool)) : tutte).slice().sort(function (a, b) { return usate[a.id] - usate[b.id]; })[0]; // tutte già uscite: la più vecchia
    usate.__n = (usate.__n || 0) + 1; usate[scelta.id] = usate.__n;
    var pz = dividi(scelta.t), fatto = scrivi(pz[0], e, P, c), battuta = pz[1] ? scrivi(pz[1], e, P, c) : "";
    return { id: scelta.id, fatto: fatto, battuta: battuta, testo: battuta ? fatto + " " + battuta : fatto };
  }

  // gli eventi da raccontare: un regalo per riga, e alla fine chi vince
  function righe(e) {
    if (e.k !== "regali") return [e];
    return e.x.lista.map(function (r) { return { k: "regalo", a: [r.a], o: r.o, f: e.f, n: e.n, x: {}, D: r.da }; });
  }

  var API = { POSTO: POSTO, COSA: COSA, GEN_OGG: GEN_OGG, TIPI: TIPI, VALORI: VALORI, NOMI: NOMI, LOTTA: LOTTA, prepara: prepara, leggiChiave: leggiChiave, contesto: contesto, vale: vale, scrivi: scrivi, scegli: scegli, righe: righe, hash: hash, dividi: dividi, conBattuta: conBattuta, quotaBattuta: quotaBattuta, quotaCorte: quotaCorte, CURVA_BATTUTA: CURVA_BATTUTA, CURVA_CORTE: CURVA_CORTE };
  if (typeof module !== "undefined" && module.exports) module.exports = API; else radice.SGArenaRacconto = API;
})(typeof window !== "undefined" ? window : this);

// 🏟️ L'Arena · le frasi (2547). Le legge js/games/arena-racconto.js: { "tipi|cond=val|…": [frasi] }.
// Non si scrive a mano: si rifà con D:\SG-arena-prove\frasi\unisci.js dai pezzi (guida e controlli lì).
window.SG_ARENA_FRASI = {
  "abbandona|cp=1": [
    "{A} lascia {V} e se ne va: la coppia è finita. ¦ Il cuore ha le sue ragioni, la strada anche.",
    "{A} abbandona {V} {in_p}: coppia finita. ¦ Non si volta indietro.",
    "{V} cerca {A}, ma {A} è già lontan{A:o/a}. ¦ Ognuno per sé, anche tra compagni di coppia.",
    "{A} lascia {V}, che resta sol{V:o/a}. ¦ Erano una coppia, ma per {A} adesso basta così.",
    "{A}, compagn{A:o/a} di coppia, se ne va e lascia {V} lì. ¦ Senza spiegazioni: {V} resta a farsi due domande.",
    "{A} saluta {V} e prende un sentiero diverso. ¦ L'abbraccio si scioglie in fretta."
  ],
  "abbandona|dur=lunga": [
    "Dopo {durata} insieme, {A} lascia {V}. ¦ Un'alleanza lunga, un addio corto.",
    "{A} lascia {V} dopo tanta strada insieme. ¦ Ne fa ancora, ma da sol{A:o/a} e a passo più svelto.",
    "Dopo {durata} di alleanza {A} lascia {V}. ¦ {V} è sicur{V:o/a}: {A} è andat{A:o/a} a vedere come si vive senza {V}.",
    "{A} lascia {V} dopo {durata} di alleanza. ¦ Motivazione: nessuna. Spiegazione: in arrivo, quando {A} avrà tempo.",
    "{A} abbandona {V} dopo {durata} insieme. ¦ {V} deve abituarsi alla solitudine: più economica, meno chiacchierona."
  ],
  "abbandona|o=coltello,lancia,ascia,arco,pistola,kit,cibo,borraccia,corda,tagliola": [
    "{A} lascia {V} e si porta via {il_o}. ¦ {durata} di alleanza, ma {il_o} era meglio.",
    "{A} prende {il_o} e sparisce: {V} resta. ¦ Per {A} l'alleanza era solo un modo gentile di sorvegliar{o:lo/la}.",
    "{A} dice a {V} «arrivo» e va con {il_o}. ¦ {V} aspetta, ottimista per natura e per mancanza di alternative.",
    "{V} si volta: {A} non c'è più, né {il_o}. ¦ Almeno viaggiano in compagnia.",
    "{A} chiude con {V} e se ne va con {il_o}. ¦ Dopo {durata}. Il preavviso era incluso nel prezzo: zero.",
    "{A} molla {V} e se ne va con {o}. ¦ «Serve più a me», deve aver pensato.",
    "{A} divide: {il_o} a sé, i ricordi a {V}. ¦ Una divisione che solo uno dei due sa apprezzare.",
    "{A} se ne va con {il_o} e lascia {V}. ¦ Un abbandono con bottino, e una scrollata di spalle.",
    "{A} se la fila con {il_o} e lascia {V}. ¦ {V} fa l'inventario: addio alleato, addio {il_o}, niente spiegazioni.",
    "{A} lascia {V} e porta con sé {o}. ¦ L'alleanza finisce, la proprietà privata comincia.",
    "{A} dice addio a {V} e si porta via {il_o}. ¦ Con un sorriso. Il sorriso è tutto ciò che resta a {V}.",
    "{A} lascia {V} e sparisce con {il_o}. ¦ {V} aveva un'alleanza e {il_o}. Ora non ha più niente."
  ],
  "abbandona|o=niente": [
    "{A} lascia {V} senza biglietto d'addio. ¦ Non è maleducazione: la carta, qui, costa troppo.",
    "{A} saluta {V} e prende un'altra strada. ¦ Con il passo di chi ha finalmente avuto una buona idea.",
    "{A} chiude l'alleanza con {V}: ognuno per sé. ¦ {V} lo scopre quando {A} è già lontan{A:o/a}.",
    "{V} si gira per parlare a {A}: non c'è più. ¦ L'ultima frase di {V} resta senza destinatario, e senza grande pubblico.",
    "{A} lascia {V} senza spiegare. ¦ Dopo {durata} insieme. Il motivo esiste: se lo tiene per sé, come ricordo.",
    "{A} dice «torno subito» e lascia {V}. ¦ Non tornerà. {V} aspetta, e poi capisce.",
    "{A} lascia {V} {in_p} senza dire perché. ¦ Le spiegazioni arriveranno quando {A} avrà un motivo, cioè mai.",
    "{A} saluta con un cenno e lascia {V}. ¦ Il cenno vale come preavviso, firma e liquidazione.",
    "{A} chiude l'alleanza con {V} a passo sostenuto. ¦ Lo dice con le gambe. {V} ci arriva con un attimo di ritardo.",
    "{A} abbandona {V} senza rimpianti. ¦ Dopo {durata} di alleanza, i rimpianti restano tutti a {V}."
  ],
  "alleanza|n=2": [
    "{A} e {B} si alleano con una stretta di mano. ¦ Da notaio: firmata, timbrata e già contestata.",
    "{A} porge a {B} una mano sputata: si alleano. ¦ {B} la guarda un attimo, poi la stringe lo stesso.",
    "{A} e {B} si alleano e restano unit{AB:i/e}. ¦ Si danno anche un nome di squadra: «{AB:I Due/Le Due} Che Non Sanno Cosa Fanno».",
    "{A} e {B} si abbracciano e sono alleat{AB:i/e}. ¦ Abbraccio impacciato, due pacche: nessuno sa dove mettere le mani.",
    "{A} e {B} si alleano con un contratto a voce. ¦ «Io non ti attacco e tu non attacchi me.» Senza clausole né fiducia.",
    "{A} si avvicina a {B} a mani alzate: si alleano. ¦ Chi alza le mani, qui, di solito pensa a qualcosa di brutto.",
    "{A} e {B} si alleano: patto fatto. ¦ Primo atto: chi assaggia per primo ciò che sembra commestibile.",
    "{A} e {B} si studiano per un po', poi si alleano. ¦ Hanno scoperto di non avere nulla da nascondere. Tranne tutto.",
    "Un cenno del capo e {A} e {B} sono alleat{AB:i/e}. ¦ È un patto tra sfidanti: dura meno del cenno.",
    "{B} accetta di fare strada con {A}. ¦ Da quel momento {B} cammina sempre un passo dietro.",
    "{A} e {B} si giurano fedeltà con grande cerimonia. ¦ Durerà quanto dura, ma intanto è bellissima.",
    "{A} e {B} si giurano di guardarsi le spalle. ¦ Si stringono la mano e già si controllano a vicenda.",
    "{A} e {B} si alleano e si dividono tutto. ¦ Anche i sospetti, in parti uguali.",
    "{A} e {B} si guardano, ridono e si alleano. ¦ Non hanno trovato di meglio.",
    "«Insieme?» «Insieme.» {A} e {B} si alleano. ¦ E ognuno pensa di aver fregato l'altro.",
    "{A} e {B} battono il cinque e si alleano. ¦ Il cinque va a vuoto, ma il patto regge.",
    "{A} propone un'alleanza a {B}, che accetta. ¦ Con tanto di discorso: {B} dice sì solo per {A:farlo/farla} smettere.",
    "{A} e {B} si alleano: un patto traballante. ¦ Solido come un tavolo a tre gambe: sta in piedi, nessuno ci appoggia i gomiti.",
    "{A} e {B} temono la solitudine e si alleano. ¦ Finché non arriva la fame.",
    "{A} e {B} si alleano senza fiatare. ¦ Parlare sarebbe un impegno.",
    "{A} e {B} si stringono la mano: patto firmato. ¦ Valido finché uno dei due non ha fame.",
    "{A} e {B} si alleano: «Se mi tradisci ti trovo.» ¦ «Anch'io.» È così che si dicono che si vogliono bene.",
    "{A} e {B} si alleano mostrando le mani vuote. ¦ Quelle di sinistra, almeno.",
    "{A} e {B} si mettono d'accordo in due parole. ¦ Insieme, e se uno cade che l'altro faccia finta di niente.",
    "{A} e {B} si alleano con un segnale segreto. ¦ Poi lo spiegano a voce alta, per sicurezza.",
    "{A} e {B} si guardano e si alleano. ¦ Con l'espressione di due che hanno appena firmato un mutuo.",
    "{A} e {B} giurano sull'onore e si alleano. ¦ Qualcuno dovrebbe avvisare che in Arena non ne hanno portato nemmeno un po'.",
    "{A} e {B} finiscono spalla a spalla e si alleano. ¦ Basta un'occhiata: alleanza nata sul campo.",
    "{A} e {B} si alleano con una stretta troppo lunga. ¦ Chi molla per primo ammette di avere paura.",
    "{A} e {B} si alleano dividendo un pezzo di pane. ¦ Si dividono anche una promessa. Sul pane non ci sono dubbi.",
    "{A} e {B} si alleano con un cenno, senza parole. ¦ Si capiscono benissimo, finché non devono dividere qualcosa.",
    "{A} e {B} chiudono un affare e si alleano. ¦ «Ti propongo un affare.» «Dimmi.» «Non ci facciamo la guerra.» «Mi piace.»",
    "{A} batte sul petto, {B} sul ginocchio: alleat{gruppo:i/e}. ¦ Nessuno ha capito.",
    "{A} e {B} si allacciano le mani e giurano. ¦ Poi si accorgono di essersi allacciati le mani e si staccano ridendo.",
    "{A} insiste e {B} cede: si alleano. ¦ Un dialogo da manuale: alleanza fatta per stanchezza.",
    "{A} e {B} scoprono di essere uguali e si alleano. ¦ Stessa fame, stessa paura, stesso numero di amici: zero.",
    "{B} porge una mano, {A} un ulivo: si alleano. ¦ Gesto strano, patto valido.",
    "{A} e {B} giurano di dividere tutto: si alleano. ¦ Si guardano intorno: non c'è niente da dividere. Alleanza perfetta.",
    "{A} e {B} si alleano: insieme è meglio. ¦ Ognuno per conto suo non ce la fa. Insieme, forse, un po' meno peggio.",
    "{A} e {B} fanno un patto di non belligeranza. ¦ Scritto solo a voce: ci vuole mezza giornata a metterlo insieme.",
    "{A} e {B} si alleano e fanno strada insieme. ¦ Per sicurezza, ognuno cammina dove può vedere le mani dell'altro."
  ],
  "alleanza|n=2|cp=1": [
    "{A} e {B} si ritrovano {in_p}. ¦ Un solo piano: non perdersi più. Più di quanto abbiano gli altri sfidanti.",
    "{A} e {B} si ritrovano e si accusano a vicenda. ¦ «Ti sei pers{B:o/a} tu!» «No, tu!». Una coppia sanissima.",
    "{A} e {B} si corrono incontro e si abbracciano. ¦ A velocità piena. Il pubblico gradirebbe il replay.",
    "«Finalmente!» dicono {A} e {B}, ritrovandosi. ¦ È l'unica cosa su cui sono d'accordo da quando si sono pers{AB:i/e}.",
    "{A} e {B} si ritrovano {in_p}. ¦ Per fortuna: ognuno per conto suo non sapeva cosa fare.",
    "{A} e {B} si ritrovano dopo un po'. ¦ Si erano pers{AB:i/e} di vista: fingono di non aver avuto paura.",
    "{A} vede {B} in lontananza e {B:gli/le} corre incontro. ¦ Sbracciandosi: per essere un'Arena, discrezione zero.",
    "{A} e {B} si incontrano {in_p} per caso. ¦ {A} cercava {B} dove {B} era appena stat{B:o/a}. E viceversa.",
    "{A} e {B} si ritrovano: mai più divis{AB:i/e}. ¦ Giurano di non lasciarsi più, almeno fino al prossimo rumore sospetto.",
    "{A} e {B} tornano insieme, con cautela. ¦ Stavolta, prima di abbracciarsi, si controllano le mani.",
    "{A} e {B} si abbracciano commoss{AB:i/e}. ¦ Gli altri sfidanti prendono nota: ora i problemi sono due, e insieme.",
    "{A} e {B} si ritrovano. ¦ Regola nuova della coppia: nessuno si allontana, nemmeno per i bisogni.",
    "{A} e {B} si ritrovano e fanno un patto. ¦ Chi si perde di nuovo offre da bere. Nell'Arena, un'offerta generosissima.",
    "{A} fischia il segnale segreto e {B} risponde. ¦ Era segreto fino a un secondo fa: ora lo sanno tutti.",
    "{B} urla il nome di {A} e si ritrovano. ¦ Ma ora lo sa tutta l'Arena.",
    "{A} e {B} si ritrovano, tutt{AB:i/e} e due viv{AB:i/e}. ¦ Nessun piano. Come inizio, non è male.",
    "{A} e {B} si rimettono insieme {in_p}. ¦ Il vantaggio della coppia: ogni errore ha finalmente un colpevole.",
    "{A} e {B} si ritrovano e litigano di nuovo. ¦ «Dove eri finit{B:o/a}?» «Dove sono sempre stat{A:o/a}. E tu?» La discussione di sempre.",
    "{A} e {B} si ritrovano in due secondi. ¦ {B} aspettava solo {A}, e {A} solo {B}.",
    "{A} e {B} tornano coppia con un sorriso. ¦ Un cenno e non servono altre parole."
  ],
  "alleanza|n=2|t=notte": [
    "{A} e {B} bisbigliano nel buio e si alleano. ¦ Il patto è così sottovoce che domani non lo ricorderà nessuno.",
    "{A} e {B} giurano di vegliare a turno. ¦ Sotto le stelle. {A:Il primo/La prima} a dormire è {A}, e si vede.",
    "{A} e {B} si alleano per scaldarsi. ¦ Il calore umano vale un'alleanza; all'alba rivaluteranno.",
    "Al buio {A} e {B} si alleano. ¦ Si riconoscono dal respiro: fiducia che regge fino all'alba.",
    "Nel buio {A} e {B} si alleano senza vedersi. ¦ «Sei da sol{B:o/a}?» «Sì.» «Anch'io.» Una voce nel buio.",
    "{A} e {B} si alleano per la notte: uno veglia. ¦ L'altro fa finta di dormire e veglia lo stesso.",
    "{A} e {B} si alleano nell'ombra con una stretta. ¦ Un patto fatto al buio: se qualcuno si pente, almeno non si vedrà.",
    "La notte è lunga e {A} e {B} si alleano. ¦ In due ci si annoia meno, e si litiga sul turno di guardia."
  ],
  "alleanza|n=3": [
    "Alleanza a {n}: {gruppo}. ¦ In {n}, un solo piano: restare insieme finché conviene.",
    "Il gruppo cresce: {gruppo}. ¦ In {n}: più forti, ma più facili da trovare. Un gruppo è un faro con le gambe.",
    "Nasce un trio: {gruppo}. ¦ Ora i discorsi sulla fiducia si fanno a tre, ed è subito un'assemblea.",
    "{gruppo} si alleano in {n}. ¦ «Più siamo, meglio è,» dice {A}. {B} annuisce.",
    "{gruppo} uniscono le forze. ¦ La prima decisione di gruppo è non decidere niente.",
    "{gruppo} fanno squadra. ¦ Si presentano con un cenno: tutti fingono di ricordare i nomi degli altri.",
    "{gruppo} si mettono insieme. ¦ Un nome da banda inventato al volo, e già litigano.",
    "Ora sono in {n}: {gruppo}. ¦ Nessuno è sicuro di chi abbia invitato chi, ma ormai sono dentro.",
    "Trio fatto: {gruppo}. ¦ Con un pane solo e tanti sospetti.",
    "{gruppo} si alleano: sono in {n}. ¦ Ormai è una riunione di condominio più che una squadra.",
    "{gruppo} si presentano: sono un trio. ¦ A nessuno viene in mente di fare un nome di squadra.",
    "{gruppo} ora girano insieme. ¦ «Posso unirmi?» «Anch'io.» Nessuno ha osato dire no.",
    "{gruppo} si siedono insieme. ¦ Sono in {n}: una tavolata piccola, ma rumorosa.",
    "{gruppo} fanno fronte comune. ¦ In {n}: più gente, più opinioni, più motivi per non fidarsi.",
    "{gruppo} formano un trio. ¦ Sono in {n}. I più sorridenti sono quelli che hanno già un piano.",
    "{gruppo} da ora stanno insieme. ¦ Il gruppo accetta senza domande: l'Arena toglie ogni schizzinosità.",
    "Il gruppo arriva a {n}: {gruppo}. ¦ Qualcuno già pensa a chi tradirà per primo.",
    "{gruppo} si giurano fedeltà. ¦ Sono in {n}. Nessuno ci crede troppo, ma la scena è bella.",
    "Abbracci per tutti: {gruppo}. ¦ Sono in {n}: tutti contenti, nessuno disarmato.",
    "{gruppo} si coprono le spalle a vicenda. ¦ In {n}: per il pubblico è una squadra, per l'Arena un bersaglio più grosso."
  ],
  "alleanza|n=3+|cp=1": [
    "{A} e {B} si ritrovano e il gruppo si stringe. ¦ Per fare posto. Si litiga già su chi farà il primo turno di guardia.",
    "{A} e {B} tornano insieme, nel gruppo. ¦ Ora sono in {n}: {gruppo}. Nessuno ha deciso chi comanda.",
    "{A} e {B} si ricompongono nel gruppo. ¦ In {n}: {gruppo}. Nei film è l'inizio di un'amicizia. Qui, di una lista dei sospetti.",
    "{A} e {B} si ritrovano nel gruppo. ¦ Il resto fa finta di niente, ma sorride.",
    "{A} e {B} sono di nuovo insieme. ¦ Il gruppo ora è {gruppo}: ognuno calcola già chi tradire per ultimo.",
    "{B} corre ad abbracciar{A:lo/la} e il gruppo applaude. ¦ Peccato: in {n} si fa più rumore, e il rumore qui è sconsigliato."
  ],
  "alleanza|n=4": [
    "Ora sono in {n}: {gruppo}. ¦ Un gruppo così in cammino fa rumore come un trasloco.",
    "Alleanza a {n}: {gruppo}. ¦ Abbastanza per una partita a carte e per un ottimo alibi.",
    "{gruppo} si mettono in cammino insieme. ¦ Sembrano una gita scolastica con le armi.",
    "Il gruppo arriva a {n}: {gruppo}. ¦ Nascondersi, adesso, richiede una foresta intera.",
    "{gruppo} uniscono le forze. ¦ In {n}: chiunque li incontri deciderà di avere un altro impegno.",
    "{gruppo} si alleano in {n}. ¦ {n} persone, {n} idee su dove andare.",
    "Gruppo al completo: {gruppo}. ¦ In {n}: lo spazio per i segreti è finito.",
    "{gruppo} dividono il pane. ¦ Sono in {n}, e a ognuno spetta un pezzo di pane in meno.",
    "{gruppo} si siedono in cerchio. ¦ Il pubblico scommette su quanti arriveranno in fondo.",
    "Il gruppo si allarga: {gruppo}. ¦ Sono in {n}, e i sospetti sono distribuiti equamente.",
    "{gruppo} fanno squadra. ¦ Più amici, più testimoni per il prossimo tradimento.",
    "{gruppo} si mettono insieme. ¦ Ora il gruppo può litigare con la serenità di una vera famiglia.",
    "{gruppo} viaggiano insieme. ¦ In {n}, per scegliere una strada ci vuole una votazione, e una commissione.",
    "{gruppo} si giurano fedeltà. ¦ La parola d'ordine è che nessuno tradisce prima di cena.",
    "{gruppo} formano un gruppo da {n}. ¦ Un'alleanza così è bella finché c'è una cosa sola da dividere."
  ],
  "alleanza|p=bosco": [
    "Nel Bosco {A} e {B} si alleano in silenzio. ¦ Spariscono insieme tra le frasche.",
    "{A} e {B} si alleano nel Bosco. ¦ Gli alberi sono tanti, i nemici anche."
  ],
  "alleanza|p=forz": [
    "{A} e {B} si alleano al Forziere. ¦ Stretta lunga: nessuno vuole mollare per primo, né voltarsi per primo.",
    "{A} e {B} si alleano proprio al Forziere. ¦ Dove nessuno si fida di nessuno, un patto di fiducia: coraggios{AB:i/e}."
  ],
  "alleanza|p=grotte": [
    "Nelle Grotte {A} e {B} si cercano e si alleano. ¦ Al buio, con le mani: un patto tra i sassi.",
    "{A} e {B} restano insieme nelle Grotte. ¦ L'eco aiuta a tenersi d'occhio, anche senza vedersi."
  ],
  "alleanza|p=lago": [
    "Al Lago {A} e {B} si alleano. ¦ Senza nascondigli capiscono che essere in tanti è l'unica difesa.",
    "{A} e {B} si alleano sulla riva del Lago. ¦ Con i piedi a mollo e la fiducia ancora tutta da asciugare."
  ],
  "alleanza|p=palude": [
    "Nella Palude {A} e {B} si alleano. ¦ A voce bassa, tra le canne: un patto di fango e di sospetti.",
    "{A} e {B} restano unit{AB:i/e} nella Palude. ¦ Da soli ci si perde, in compagnia si affonda più piano."
  ],
  "alleanza|p=relitto": [
    "Al Relitto {A} e {B} si alleano. ¦ Tra le casse e il legno umido: un patto da marinai, per quanto dura.",
    "{A} e {B} si alleano sul ponte del Relitto. ¦ Il patto non fa acqua, per ora."
  ],
  "alleanza|p=rovine": [
    "Tra le Rovine {A} e {B} fanno un patto. ¦ All'ombra dei muri crollati: meno solido di un muro, ma ci provano.",
    "{A} e {B} restano insieme tra le Rovine. ¦ Almeno uno ha un tetto, l'altro un amico."
  ],
  "alleanza|p=vetta": [
    "Sulla Vetta {A} e {B} si alleano. ¦ Per scaldarsi: fa un freddo cane, e insieme si sta meglio.",
    "Sulla Vetta {A} e {B} si guardano le spalle. ¦ Utile, con quel panorama."
  ],
  "alleanza|p=vulc": [
    "Sul Vulcano {A} e {B} si alleano. ¦ Per respirare tra i fumi: da sol{AB:i/e} non ce la fanno.",
    "{A} e {B} si alleano sul Vulcano con una stretta. ¦ Intorno le pietre scottano. Un patto caldo, in tutti i sensi."
  ],
  "attacca,via_scontro|e=ferisce": [
    "{A} colpisce {V}, che si libera e scappa ferit{V:o/a}.",
    "{V} incassa un brutto colpo da {A} e fugge ferit{V:o/a}. ¦ Decide di vivere per fuggire un altro giorno.",
    "{A} ferisce {V} al fianco: {V} scatta via. ¦ Un grido, uno scatto: non resta a vedere cosa fa {A} dopo.",
    "{A} ha la meglio, ma {V} scappa ferit{V:o/a}. ¦ Fugge a gambe levate: il sentiero {V:lo/la} porta via.",
    "{A} ferisce {V}, che scappa. ¦ Lascia un po' di dignità, ma è viv{V:o/a} e corre.",
    "{A} colpisce {V}, che se ne va zoppicando. ¦ {A} resta lì, soddisfatt{A:o/a} a metà.",
    "{A} colpisce {V}, che scappa malconci{V:o/a}. ¦ {A} non {V:lo/la} segue.",
    "{A} ferisce {V}, che sparisce tenendosi il fianco. ¦ Con una mano il fianco e con l'altra le speranze."
  ],
  "attacca,via_scontro|e=ferisce|o=arco": [
    "{A} ferisce {V} a un braccio: fugge. ¦ La freccia sfiora il petto, ci ripensa e si accomoda nel braccio. Non era il posto prenotato.",
    "{A} scocca a due passi: {V} è ferit{V:o/a} e scappa. ¦ La freccia {V:lo/la} prende di striscio.",
    "{V} cade, si rialza e scappa, ferit{V:o/a} da {A}. ¦ {A} ha centrato per metà: il pubblico dà mezzo applauso.",
    "{V} fugge ferit{V:o/a} dal tiro di {A}. ¦ Un sibilo, un grido e la freccia ancora a metà strada tra il braccio e l'orgoglio.",
    "{A} ferisce {V}, che riesce a svignarsela. ¦ Non ha mirato male, ha mirato corto.",
    "La freccia di {A} ferisce {V}, che corre via. ¦ {V} scopre di saper correre molto più forte di quanto pensasse.",
    "{A} ferisce {V} alla gamba: zoppica via. ¦ Un vantaggio: a questo ritmo il pubblico riesce a seguir{V:lo/la}.",
    "{A} ferisce {V} con un graffio profondo: scappa. ¦ {A} ha centrato, ma non quanto voleva: {V} non ha nessuna voglia di {A:rivederlo/rivederla}."
  ],
  "attacca,via_scontro|e=ferisce|o=ascia": [
    "{A} ferisce {V}, che scappa ferit{V:o/a}. ¦ «Di striscio», dice {A}. «Di striscio», dice {V}: ognuno ha la sua scala.",
    "{A} prende {V} alla spalla: scappa ferit{V:o/a}. ¦ Resta in gara, e con una storia da aperitivo.",
    "{A} colpisce {V}, che grida e scappa ferit{V:o/a}. ¦ Resta {A} con {il_o} in mano e la faccia da {A:duro/dura}.",
    "{A} colpisce {V} al fianco: scappa ferit{V:o/a}. ¦ «Ahi», e via: la reazione più rapida dell'Arena.",
    "{A} taglia {V}, che sparisce ferit{V:o/a}. ¦ Una gran voglia di non esserci, e {A} resta a guardare.",
    "{il_o} di {A} ferisce {V}, che scappa. ¦ Sbaglia di un dito. {V} urla cose in ordine sparso.",
    "{A} ferisce {V} a un braccio: scappa. ¦ Mezzo colpo, mezza fortuna, e la pelle salva.",
    "{V} lascia {A} con {il_o} e scappa ferit{V:o/a}. ¦ Si promette di non farsi più prendere così."
  ],
  "attacca,via_scontro|e=ferisce|o=coltello": [
    "{A} taglia il braccio di {V}, che scappa ferit{V:o/a}. ¦ Una firma di {A}: il pubblico decide che è autentica.",
    "{A} taglia la gamba di {V}, che scappa ferit{V:o/a}. ¦ «Darsela a gambe» è un modo di dire: {V} lo prende alla lettera.",
    "Un fendente di {A} sul fianco: {V} scappa ferit{V:o/a}. ¦ Si tiene la ferita con una mano e fugge con l'altra.",
    "{V} para {A} con l'avambraccio e scappa ferit{V:o/a}. ¦ Perde un bel po' di pelle: via prima del secondo colpo.",
    "{A} taglia la spalla di {V}, che fugge ferit{V:o/a}. ¦ {A} resta con il coltello e un grande senso di incompiuto.",
    "{A} graffia il fianco di {V}, che se ne va ferit{V:o/a}. ¦ Capisce di essere in svantaggio e non perde tempo.",
    "{A} segna un braccio a {V}, che scappa. ¦ {A} ne è soddisfatt{A:o/a}. Il braccio resta, la dignità vediamo.",
    "La lama di {A} prende {V} alla spalla: scappa. ¦ Manca il collo di un dito: un dito, e una partita ancora aperta."
  ],
  "attacca,via_scontro|e=ferisce|o=lancia": [
    "{A} graffia la coscia di {V}, che zoppica via. ¦ Tecnicamente è un graffio, ma {V} lo racconterà come una battaglia.",
    "{A} infila la lancia nel fianco di {V}, che fugge. ¦ {V} la considera una proposta da rifiutare.",
    "{A} colpisce {V} di striscio alla spalla: scappa. ¦ {V} non ha voglia di vedere il secondo.",
    "La punta di {A} ferisce {V} al braccio: scappa. ¦ {V} para con il braccio, che non era stato avvisato.",
    "{A} punzecchia {V} al polpaccio: salta via. ¦ Su un piede solo.",
    "{A} ferisce al fianco {V}, che scappa. ¦ Preciso, e {V} non ha voglia di restare.",
    "La lancia di {A} ferisce {V} alla mano: scappa. ¦ Lascia cadere ciò che teneva e corre via.",
    "{A} colpisce {V} col manico e la punta: scappa. ¦ Ammaccat{V:o/a} e dolorante."
  ],
  "attacca,via_scontro|e=ferisce|o=mani": [
    "{A} calcia {V} al fianco: {V} zoppica via. ¦ Il pubblico ha sentito un crac: forse era l'orgoglio.",
    "{A} colpisce {V} al sopracciglio: scappa ferit{V:o/a}. ¦ L'occhio si chiude per lutto, ma con l'altro {V} trova la via di fuga.",
    "{A} storce il polso di {V}, che scappa. ¦ Per un po' stringerà la mano solo con la sinistra.",
    "{A} spinge {V}, che atterra male e se ne va. ¦ Sulla spalla. Si rialza come se niente fosse: dignità intatta, spalla in sciopero.",
    "{A} colpisce {V} due volte: {V} scappa. ¦ {V} si divincola. Il livido enorme se lo porta via: souvenir gratuito.",
    "{A} dà una testata a {V}, che si libera e fugge. ¦ Agguantat{V:o/a} per i capelli, {V} si ritrova pure con il naso rotto.",
    "{A} dà una ginocchiata a {V}, che scappa. ¦ Nelle costole. {V} ha il fiato spezzato, ma ha le gambe buone.",
    "Un pugno di {A} apre il labbro di {V}, che fugge. ¦ Il sorriso per la foto ricordo andrà rifatto."
  ],
  "attacca,via_scontro|e=ferisce|o=pistola": [
    "{A} colpisce {V} alla spalla: scappa ferit{V:o/a}. ¦ Si porta via il dolore.",
    "{A} spara a due passi: {V} scappa ferit{V:o/a}. ¦ Si gira all'ultimo.",
    "{A} colpisce {V} alla gamba: zoppica via. ¦ Di corsa, più veloce di quanto si possa zoppicare.",
    "{V} salta, ma {A} {V:lo/la} prende: scappa ferit{V:o/a}. ¦ Sente il colpo e qualcosa brucia.",
    "Colpo di striscio di {A}: {V} sparisce ferit{V:o/a}. ¦ Ha il dito svelto, ma {V} ha il corpo ancora più svelto.",
    "Sparo di {A}, urlo: {V} schizza via ferit{V:o/a}. ¦ {A} resta con la pistola in mano.",
    "{V} incassa il colpo di {A} al braccio e scappa. ¦ È andata male, ma poteva andare peggio.",
    "{A} non centra bene: {V} è ferit{V:o/a} ma corre via."
  ],
  "attacca,via_scontro|e=respinge": [
    "{V} risponde e {A} resta ferit{A:o/a}. ¦ {V} era pront{V:o/a}.",
    "{V} regge l'attacco: {A} resta ferit{A:o/a}. ¦ Ci rimette il fiato e un po' di pelle.",
    "{V} resiste: {A} indietreggia dolorante. ¦ Non se l'aspettava.",
    "{V} schiva e ricambia: {A} resta ferit{A:o/a}. ¦ Nessuno cade, ma {A} sente il colpo.",
    "{V} si sposta all'ultimo e {A} resta dolorante. ¦ Era una buona idea, finché {V} non si è spostat{V:o/a}.",
    "{V} blocca e contrattacca: {A} resta ferit{A:o/a}. ¦ Nell'orgoglio e nel fianco.",
    "{V} difende lucid{V:o/a}: {A} resta ferit{A:o/a}. ¦ Un livido bello grosso.",
    "{A} sbaglia il tempo: {V} {A:lo/la} ferisce. ¦ Fa male.",
    "{V} rimanda il colpo: {A} si piega di lato. ¦ {V} si tiene stretto il fiato.",
    "Primo round a {V}: {A} resta ferit{A:o/a}. ¦ Non è conten{A:to/ta} di quello che trova.",
    "Zuffa rapida: {A} resta ammaccat{A:o/a}, {V} no. ¦ Quando la polvere si posa.",
    "{V} aveva già visto l'attacco: {A} resta ferit{A:o/a}. ¦ Lo scopre a sue spese."
  ],
  "attacca,via_scontro|e=respinge|o=arco": [
    "{V} rimanda la freccia a {A}, che resta ferit{A:o/a}. ¦ L'ha afferrata al volo, a mano, senza ricevuta.",
    "{V} si butta a terra: la corda ferisce {A}. ¦ Frusta la mano, per colpa dell'attrezzatura: niente reclami.",
    "{V} è già addosso a {A}, che è ferit{A:o/a}. ¦ Prima che incocchi, una botta: ora guarda il suo arco.",
    "{V} gira l'arco di {A}: {A} è ferit{A:o/a}. ¦ Un arco serve anche a farsi male: {A} ne ha la prova, ancora in piedi.",
    "{V} rimanda la freccia e ferisce {A}. ¦ Torna al mittente, puntuale come un corriere. {V} non ha neanche firmato.",
    "{A} sbaglia e {V} risponde: {A} è ferit{A:o/a}. ¦ Incocca troppo in fretta e la freccia parte in basso: {V} ringrazia.",
    "{V} blocca l'arco di {A}: {A} è ferit{A:o/a}. ¦ Con uno strattone: l'unica corda tesa è quella dei nervi.",
    "{V} colpisce {A}, che mirava troppo: ferit{A:o/a}. ¦ {V} usa bene quel secondo di troppo: un colpo secco.",
    "{V} devia la freccia e colpisce {A}: ferit{A:o/a}. ¦ Con l'avambraccio, poi un pugno. A due passi l'arco è un soprammobile.",
    "{A} sbaglia da due passi e {V} risponde: ferit{A:o/a}. ¦ Fatto raro.",
    "{V} schiva la freccia: {A} è ferit{A:o/a}. ¦ Tre direzioni e una sola ferita: quella di {A}.",
    "{V} spezza la freccia e risponde: {A} è ferit{A:o/a}. ¦ Come uno stuzzicadenti. Il colpo di risposta è meno gentile.",
    "{A} indietreggia, {V} avanza: {A} è ferit{A:o/a}. ¦ La distanza resta un'idea.",
    "{A} sbaglia e {V} no: {A} è ferit{A:o/a}. ¦ Sbaglia la freccia. Uno a zero, e senza rimborso."
  ],
  "attacca,via_scontro|e=respinge|o=ascia": [
    "{V} si scansa e risponde: {A} è ferit{A:o/a}. ¦ Cala {il_o} con grande speranza, e anche la speranza è ferita.",
    "{V} para il fendente: {A} è ferit{A:o/a}. ¦ Restituisce il favore. {A} indietreggia, un po' offes{A:o/a}.",
    "{A} sbaglia, {V} no: {A} è ferit{A:o/a}. ¦ Colpisce l'aria con grande precisione. {V} con la stessa.",
    "{V} respinge {il_o} di {A}: ferit{A:o/a}. ¦ Succede, ma non lo dice nessuno.",
    "{V} blocca il manico a mezz'aria: {A} è ferit{A:o/a}. ¦ {V} ci mette del suo: una botta che non era in programma.",
    "{V} si abbassa e {A} inciampa: ferit{A:o/a}. ¦ Si lancia con {il_o} alzata e si ferisce da sol{A:o/a}: figura impeccabile.",
    "{V} para {il_o} e {A} è ferit{A:o/a}. ¦ Fa un suono bellissimo. {A} no: si stringe il braccio.",
    "{V} para, gira, colpisce: {A} è ferit{A:o/a}. ¦ {V} non si fa sorprendere, e {A} resta senza più slancio.",
    "{V} conosce la mossa di {A}, che resta ferit{A:o/a}. ¦ Una mossa vista fare a qualcuno, non ricorda chi.",
    "{V} legge il fendente e risponde: {A} è ferit{A:o/a}. ¦ Lo legge come un menù: scontato. Passa all'incasso.",
    "{V} sguscia e risponde: {A} è ferit{A:o/a}. ¦ Sotto {il_o} di {A}, con gli interessi: l'ascia è intatta.",
    "{A} non aveva previsto che {V} reagisse: è ferit{A:o/a}. ¦ Adesso prende appunti.",
    "{V} incastra il manico: {A} è ferit{A:o/a} a una mano. ¦ Nessuno molla.",
    "{A} perde l'equilibrio, {V} {A:lo/la} ferisce. ¦ Perde anche il colpo e la faccia. {V} chiude il conto."
  ],
  "attacca,via_scontro|e=respinge|o=coltello": [
    "{V} disarma {A} e {A:lo/la} calcia: resta ferit{A:o/a}.",
    "{A} manca {V} e si graffia il fianco. ¦ È un lavoro in autonomia.",
    "{V} si sposta e {A} si ferisce la mano. ¦ Primo infortunio fai-da-te dell'Arena.",
    "{V} schiva di lato e {A} si graffia un braccio. ¦ Elegante come a un ballo, ma la coreografia era un'altra.",
    "{A} pianta il coltello a terra e {V} {A:lo/la} ferisce. ¦ La terra trattiene l'arma, {V} non trattiene niente.",
    "{V} gira il polso di {A}, che resta ferit{A:o/a}. ¦ Come si gira una maniglia.",
    "{A} manca {V} col coltello e si prende un pugno. ¦ Il coltello saluta l'aria, il pugno saluta {A}: cortesie a senso unico.",
    "{A} inciampa e si ferisce da sol{A:o/a}: {V} guarda. ¦ Ci pensa il coltello a graffiare {A}.",
    "{V} devia il colpo: il coltello ferisce {A}. ¦ Il coltello è tornato a casa.",
    "{V} getta sabbia a {A}, che si taglia da sol{A:o/a}. ¦ Alla cieca.",
    "{V} si sposta e {A} cade, ferendosi al ginocchio. ¦ {A} ci aveva messo tutta la forza, {V} solo un passo di lato.",
    "{V} vince la lotta di polsi: {A} resta ferit{A:o/a}. ¦ Col suo stesso coltello, di cui andava tanto fier{A:o/a}.",
    "{V} para con un ramo: {A} resta ferit{A:o/a}. ¦ Ne esce con il coltello storto.",
    "{V} urla a {A} «{A:Fermo/Ferma}!» e {A:gli/le} molla un pugno. ¦ {A} si ferma davvero, e il pugno fa male lo stesso."
  ],
  "attacca,via_scontro|e=respinge|o=lancia": [
    "{V} afferra la lancia e tira: {A} cade ferit{A:o/a}. ¦ Sbatte il naso contro il terreno.",
    "{V} scarta e {A} si ferisce con la lancia. ¦ {A} prova entrambe le estremità: la seconda {A:lo/la} prende alle costole.",
    "{V} torce l'asta e ferisce {A} al polso. ¦ {A} si tiene alla lancia fino all'ultimo, il polso un po' meno.",
    "{A} strappa la lancia da terra: {V} {A:lo/la} colpisce. ¦ Alle spalle.",
    "{V} salta di lato: {A} si storce una spalla. ¦ L'aria ha una difesa migliore di quanto sembri.",
    "{V} restituisce la lancia di taglio: {A} è ferit{A:o/a}. ¦ «Posso?» chiede {V}. Il prestito è chiuso.",
    "{V} para: l'asta ferisce {A} sulla fronte. ¦ Il colpo più preciso del giorno, e non era previsto.",
    "{V} spezza la lancia: {A} resta ferit{A:o/a}. ¦ Rimane con mezz'asta e un grosso livido.",
    "{V} schiva {A} e {A:lo/la} colpisce al fianco. ¦ Corto il pugno, lunga la lezione.",
    "{V} gira l'asta: {A} atterra male, ferit{A:o/a}. ¦ Come una porta: ci passa attraverso.",
    "{V} si sposta e {A} si ferisce con la lancia. ¦ Attacco a sé stess{A:o/a}.",
    "{A} urla e {V} colpisce: ferit{A:o/a} a terra. ¦ Un urlo di guerra, senza fiato, sul più bello.",
    "{V} schiva e colpisce {A}, ferit{A:o/a} alla spalla. ¦ Tutto di fila.",
    "{A} cerca di infilzare {V}, ma resta ferit{A:o/a}. ¦ {A} cerca di infilzare, {V} di non esserlo. Vince la seconda."
  ],
  "attacca,via_scontro|e=respinge|o=mani": [
    "{V} schiva {A} e risponde: {A} è ferit{A:o/a}. ¦ Un calcio, e {A} incassa senza chiedere lo scontrino.",
    "{V} ferma {A} stringendo il polso con due dita. ¦ L'attacco si annulla, la voglia pure.",
    "{A} manca {V}, che {A:lo/la} colpisce allo stomaco. ¦ Il pugno di {A} non trova niente. L'Arena premia il senso dell'orientamento.",
    "{V} si sposta: {A} finisce contro un tronco. ¦ {A} ci aveva provato con una spallata.",
    "{V} risponde con un montante a {A}. ¦ {A} fa due passi indietro, con la faccia di chi ha letto male il menù.",
    "{V} prende {A} al volo e {A:lo/la} schianta di lato. ¦ Niente di rotto, solo orgoglio e una spalla.",
    "{V} schiaffeggia {A}: è più svelt{V:o/a}. ¦ Gioco di mani, con la prova a cinque dita stampata in faccia.",
    "{A} placca {V}, che {A:lo/la} manda a rotolare. ¦ {A} si rialza zoppicando e dice che era una mossa di danza.",
    "{V} morde {A}, che urla. ¦ {A} si guarda il braccio e scopre che i denti non erano previsti dal regolamento.",
    "{V} dà un calcio basso: {A} si piega in due. ¦ Da laggiù l'Arena ha tutto un altro panorama.",
    "{A} parte forte ma trova il ginocchio di {V}. ¦ Resta piegat{A:o/a} in due, in attesa del respiro.",
    "{A} cerca di afferrare {V}, che {A:lo/la} spinge via. ¦ {A} atterra sul gomito: primo minuto e già un gomito fuori servizio.",
    "{V} tira polvere e {A} prende un pugno. ¦ {A} colpisce l'aria con convinzione. Il pugno di risposta, invece, ci prende benissimo.",
    "Una testata di {V} e {A} si siede a riflettere. ¦ In testa {A:gli/le} suona una campana: non è ancora quella del conto.",
    "{A} carica a testa bassa e trova il gomito di {V}. ¦ Il gomito non ha avuto fretta e ha fatto tutto da solo.",
    "{V} schiva il destro di {A} e risponde. ¦ Da manuale: risponde con un manuale più lungo.",
    "{V} torce un dito a {A}, che si ritira ferit{A:o/a}. ¦ Fino a {A:fargli/farle} cambiare idea. Se ne va soffiandosi sulla mano.",
    "{A} minaccia {V}, che {A:lo/la} ferma con un calcio. ¦ «Ora ti sistemo!» dice {A}, e resta a terra a ripensare alla frase.",
    "{V} si sposta e {A} abbraccia il terreno. ¦ {V} applaude piano, per non disturbare.",
    "{V} si divincola e {A} resta a terra. ¦ Si afferrano, rotolano, si graffiano: forse bastava fare stretching.",
    "{V} fa cadere {A} con un tronco tra le caviglie. ¦ Un bel volo e un brutto atterraggio.",
    "{A} colpisce la roccia al posto di {V}: ferit{A:o/a}. ¦ Si sente un crac: non è l'osso di {V}, è quello di {A}."
  ],
  "attacca,via_scontro|e=respinge|o=pistola": [
    "{V} blocca il polso di {A}: {A} è ferit{A:o/a}. ¦ Il colpo parte a vuoto. Ha sparato al nulla e ha preso il resto.",
    "La pistola di {A} si inceppa, {V} {A:lo/la} ferisce. ¦ Nel momento peggiore: {V} ringrazia e restituisce il favore.",
    "{V} schiva il colpo e ferisce {A}. ¦ Il colpo fischia a vuoto. Il primo «ahi» è di chi ha sparato.",
    "{A} spara in fretta e {V} {A:lo/la} colpisce: ferit{A:o/a}. ¦ Il colpo va sopra, {V} va sotto, con un pugno.",
    "{V} scosta la canna: {A} è ferit{A:o/a}. ¦ Il colpo parte in aria. {A} ci ha messo la pistola, il contraccolpo la mano.",
    "{A} manca {V}, che risponde: ferit{A:o/a}. ¦ Di mezzo centimetro. Quanto basta.",
    "{A} sfiora {V}, che colpisce: ferit{A:o/a}. ¦ Il proiettile fa un buco nel nulla. {V} non sfiora.",
    "{V} alza la pistola con un calcio: {A} è ferit{A:o/a}. ¦ Il colpo va a salutare le nuvole. Resta in piedi.",
    "{A} spara al cielo, {V} {A:lo/la} colpisce: ferit{A:o/a}. ¦ Risponde con un pugno: scambio non alla pari.",
    "{V} si abbassa, scatta e ferisce {A}. ¦ {A} ha il dito sul grilletto, {V} la testa sulle spalle. Nessuno se ne va.",
    "Il rinculo sorprende {A} e {V} {A:lo/la} ferisce. ¦ La pistola ha preso le parti di {V}.",
    "{A} spara sopra {V}, che risponde: ferit{A:o/a}. ¦ Restano lì a guardarsi in cagnesco.",
    "{A} spara a vuoto, {V} risponde: ferit{A:o/a}. ¦ Col pugno. Sparare è facile, incassare è un altro mestiere.",
    "{A} spara a {V}, sbaglia e si ferisce al braccio. ¦ Brutta idea fidarsi di una pistola a due passi da {V}."
  ],
  "attacca,via_scontro|e=ribalta": [
    "{A} attacca, {V} ribalta: {A} è fuori. ¦ In due mosse.",
    "{V} stanca {A} e {A:lo/la} elimina {col_o2}. ¦ Con un solo gesto.",
    "{A} attacca, {V} rimbalza: {A} è fuori. ¦ Il pubblico approva, {A} no.",
    "{A} sbaglia mossa e {V} {A:lo/la} punisce: fuori. ¦ Nel momento peggiore.",
    "{V} vince in fretta: {A} è fuori. ¦ {A} credeva di vincere in fretta.",
    "{V} aspetta, schiva, rovescia: {A} è fuori. ¦ {A} guarda il cielo e capisce di aver perso.",
    "{V} elimina {A} {col_o2}. ¦ Un bel tentativo, finito male.",
    "{A} vince per tre secondi, poi {V} {A:lo/la} elimina. ¦ Il quarto è di {V}, e vale tutto.",
    "{V} scivola via e manda {A} a terra: fuori. ¦ Non si rialza.",
    "{V} ribalta lo scontro: {A} è fuori. ¦ Una difesa che diventa attacco."
  ],
  "attacca,via_scontro|e=ribalta|o=arco": [
    "{V} si getta sull'arco di {A}: {A} è fuori. ¦ Lo usa come bastone. Come arma è pessimo; come lezione, funziona.",
    "{A} incocca, ma {V} è già lì: {A} è fuori. ¦ Con calma da manuale. Il manuale non diceva che {V} fosse già lì.",
    "{V} non scappa e mette fuori {A}. ¦ La freccia se ne va per conto suo. {V} fa i conti.",
    "{V} aggira l'arco di {A}: {A} è fuori. ¦ Ribalta tutto: a due passi un arco serve come un ombrello sotto la doccia.",
    "{V} usa le sue due mani: {A} è elimin{A:ato/ata}. ¦ {A} se l'era dimenticato.",
    "{V} intercetta la freccia: {A} esce di scena. ¦ La restituisce al mittente.",
    "{V} è già lì, {A} è fuori. ¦ Non fa in tempo a incoccare.",
    "{V} ribalta tutto: {A} è fuori gioco. ¦ Un arco è meraviglioso a distanza. Peccato che qui non ce ne sia."
  ],
  "attacca,via_scontro|e=ribalta|o=arco|tono=crudo": [
    "{V} è già addosso a {A}, che muore. ¦ La freccia non parte: in mano {A:gli/le} resta un bastone con aspirazioni.",
    "{V} rimanda la freccia a {A}, che muore. ¦ La afferra a mezz'aria: il servizio di consegna funziona.",
    "{V} sbatte {A} a terra: {A} muore. ¦ Con l'arco in mano, che da vicino serve quanto un violino.",
    "{V} è più vicin{V:o/a} del previsto: {A} muore. ¦ Con la corda ancora tesa."
  ],
  "attacca,via_scontro|e=ribalta|o=ascia": [
    "{A} attacca {col_o}, ma {V} {A:lo/la} manda fuori. ¦ {A} aveva già pronto il discorso della vittoria. Non lo pronuncia.",
    "{V} afferra {A} e, {col_o2}, {A:lo/la} manda fuori. ¦ Si sposta e rovescia la situazione.",
    "{V}, {col_o2}, manda fuori {A}. ¦ {A} voleva fare scena. {V} ha riscritto il finale.",
    "{A} colpisce l'aria, {V} {A:lo/la} manda fuori. ¦ Un fendente potentissimo. L'aria non reagisce, {V} sì.",
    "{A} carica, {V} risponde: {A} è fuori. ¦ Con un urlo da eroe, e un gesto sbrigativo.",
    "{A} inciampa e {V} {A:lo/la} manda fuori. ¦ Esce con {il_o} ancora in pugno.",
    "{V} risponde a {A}: {A} è fuori. ¦ L'attacco dura un secondo. La risposta dura meno.",
    "{V} restituisce tutto a {A}, che esce di scena. ¦ Para il colpo, con tanto di ricevuta. Reso non accettato."
  ],
  "attacca,via_scontro|e=ribalta|o=ascia|tono=crudo": [
    "{V} è più rapid{V:o/a} di {A}, che muore. ¦ Sul posto, con l'aria di chi non se lo aspettava.",
    "{V} ne approfitta: {A} muore. ¦ Alza {il_o} un secondo di troppo, e ci resta per eccesso di scena.",
    "{V} colpisce una volta sola: {A} muore. ¦ {il_o} di {A} sbatte nel vuoto. E basta.",
    "{A} attacca per uccidere ma muore: vince {V}. ¦ {V} combatteva per sopravvivere. Vince chi ne ha più voglia."
  ],
  "attacca,via_scontro|e=ribalta|o=coltello": [
    "{V} rigira il coltello contro {A}, che è fuori. ¦ Nel punto sbagliato.",
    "{V} schiva e chiude: {A} è fuori. ¦ Come un taxi occupato.",
    "{A} perde il coltello e {V} {A:lo/la} elimina. ¦ {V} non perde l'occasione.",
    "{V} aspetta {A} e {A:lo/la} elimina. ¦ {A} ci credeva; {V} ancora di più.",
    "{V} para e gira: {A} finisce fuori. ¦ Il pubblico applaude la piroetta, {A} chiede il replay.",
    "{A} si lancia, {V} spinge: {A} è fuori. ¦ Esce ancora in volo.",
    "{A} colpisce l'aria, {V} {A:lo/la} elimina. ¦ Questione di tempi.",
    "{V} blocca il coltello e rovescia {A}: è fuori. ¦ L'attacco c'era, il piano B no."
  ],
  "attacca,via_scontro|e=ribalta|o=coltello|tono=crudo": [
    "{V} gira il coltello contro {A}, che muore. ¦ Cade e non si muove più.",
    "{A} attacca {V} ma si infilza da sol{A:o/a}: muore. ¦ Cercava la gola, ha trovato il proprio coltello.",
    "{V} sopravvive, {A} muore. ¦ Il taglio era profondo, ma sul braccio sbagliato.",
    "{V} pianta il coltello in {A}, che muore. ¦ Cade e resta lì."
  ],
  "attacca,via_scontro|e=ribalta|o=lancia": [
    "{V} gira la lancia contro {A}: è fuori dai giochi. ¦ Idea di {A}, esecuzione di {V}.",
    "{V} scarta e risponde {col_o2}: {A} è fuori. ¦ {A} aveva messo tutto il peso nell'attacco, ed è con quel peso che esce.",
    "{A} attacca, {V} schiva: {A} è fuori. ¦ Come nei libri. {V} i libri li ha letti.",
    "{V} si sposta e {A} esce di scena da sol{A:o/a}. ¦ {V} non deve fare altro.",
    "{A} perde la lancia e {V} {A:lo/la} elimina. ¦ Per essere una restituzione è stata brutale.",
    "{V} blocca l'asta: {A} è fuori. ¦ Senza fare in tempo a capire.",
    "{V} storce la lancia e ribalta tutto: {A} è fuori. ¦ {A} prende nota: la lancia ha due estremità.",
    "{V} schiva e risponde {col_o2}: {A} è fuori. ¦ Disarmat{A:o/a} due volte."
  ],
  "attacca,via_scontro|e=ribalta|o=lancia|tono=crudo": [
    "{V} risponde con un colpo: {A} muore. ¦ Con l'espressione di chi aveva un piano B.",
    "{V} spinge, {A} si infilza e muore.",
    "{A} si lancia sulla punta di {V} e muore.",
    "{V} si difende: {A} muore con {il_o} in mano. ¦ E un reclamo da presentare a nessuno."
  ],
  "attacca,via_scontro|e=ribalta|o=mani": [
    "{V} ribalta {A}: {A} è fuori dai giochi. ¦ {A} si butta su {V}, ma in due mosse è servit{A:o/a} a domicilio.",
    "{V} sa lottare: {A} è a terra e fuori dai giochi. ¦ {A} attacca senza leggere il curriculum.",
    "{A} carica, {V} alza il ginocchio: {A} esce. ¦ Era già alzato, ad aspettare: record di brevità.",
    "{V} manda {A} a gambe all'aria: fuori dai giochi. ¦ Sfrutta lo slancio. Vince la gravità.",
    "{V} devia l'attacco di {A} e {A:lo/la} mette fuori. ¦ Cambia solo la direzione: {A} cade con grande slancio.",
    "{V} rovescia la presa di {A} e {A:lo/la} mette fuori. ¦ Un attimo dopo {A} guarda il cielo da sdraiat{A:o/a}.",
    "{V} elimina {A} con un controcolpo. ¦ Il pugno di {A} arriva piano, il controcolpo arriva tutto.",
    "{V} ha l'ultima mossa: {A} è fuori. ¦ {A} credeva di avere la prima mossa. {V} la seconda, e anche l'ultima."
  ],
  "attacca,via_scontro|e=ribalta|o=mani|tono=crudo": [
    "{V} si libera con un pugno: {A} muore. ¦ La presa di {A} era buona, il finale meno.",
    "{A} attacca {V} a mani nude e muore. ¦ Tutt{A:o/a} entusiasmo: {V} ha più tecnica, e l'entusiasmo non fa punteggio.",
    "{V} colpisce {A} alla tempia e {A} muore. ¦ Cade di schianto. {V} {A:lo/la} guarda: non respira più.",
    "{V} butta a terra {A}, che muore. ¦ Ci resta sopra: le discussioni da sotto si vincono raramente."
  ],
  "attacca,via_scontro|e=ribalta|o=pistola": [
    "{V} disarma {A}, che è fuori gioco. ¦ La pistola salta via e {A} resta a guardarsi le mani vuote. Per poco.",
    "{V} risponde {col_o2}: {A} è fuori. ¦ {A} spara e manca di poco. In questo mestiere «di poco» non esiste.",
    "{V} si fa sotto e {A} è elimin{A:ato/ata}. ¦ Prima che possa sparare di nuovo. La pistola vola via e {A} la segue.",
    "{V} chiude lo scontro: {A} è fuori. ¦ Clic. {A} guarda la pistola, la pistola guarda {A}.",
    "{A} spara, {V} risponde: {A} è fuori. ¦ {A} spara per {A:primo/prima}: vince chi risponde per ultimo.",
    "{V} chiude il conto con {A}: {A} è fuori. ¦ {A} tiene la pistola in alto per la posa. {V} apprezza la posa.",
    "{V} è più rapid{V:o/a}, {col_o2}: {A} è fuori. ¦ Punta con la sicurezza di chi ha già vinto. {V} ha la mano più rapida.",
    "{V} aggira il colpo: {A} è fuori gioco. ¦ Arriva alle sue spalle, dove nessuno guarda mai."
  ],
  "attacca,via_scontro|e=ribalta|o=pistola|tono=crudo": [
    "{A} sfiora {V}, che risponde: {A} muore.",
    "{V} strappa la pistola a {A}, che muore. ¦ La gira: un colpo.",
    "{A} sbaglia il tiro, {V} no: {A} muore. ¦ Senza aver capito come sia andata.",
    "{A} manca, {V} no: {A} muore. ¦ Due colpi: uno a vuoto, uno dritto."
  ],
  "attacca,via_scontro|e=scappa": [
    "{A} sta per chiudere, ma {V} scatta e scappa.",
    "{V} sgattaiola via: {A} prende solo aria.",
    "{V} sfugge all'attacco di {A}, illes{V:o/a}. ¦ L'attacco c'è, ma {V} non c'è più.",
    "{V} evita il colpo di {A} e si dà alla macchia. ¦ {A} resta a guardare le impronte.",
    "{A} sfiora {V}, che accelera e sparisce. ¦ Per un soffio.",
    "{V} scappa e lascia {A} a bocca asciutta. ¦ Le gambe buone e la testa migliore.",
    "{A} vince lo scontro, {V} la corsa e scappa. ¦ Per ora la corsa è l'unica che conta.",
    "{V} si libera di {A} e scappa nel fango. ¦ {A} non {V:lo/la} raggiunge più."
  ],
  "attacca,via_scontro|e=scappa|o=arco": [
    "{A} scocca, ma {V} si è spostat{V:o/a}: sparisce illes{V:o/a}. ¦ Con la sicurezza di chi conosce solo bersagli fermi. Freccia a vuoto.",
    "{V} si abbassa e scappa: la freccia di {A} passa. ¦ {A} resta con l'arco e la faccia lunga.",
    "{A} sbaglia e {V} ne approfitta per scappare. ¦ A due passi, la freccia passa tra le sue braccia.",
    "{A} mira con calma, ma {V} è andat{V:o/a} via. ¦ La freccia parte a salutare l'aria.",
    "{A} ha la mira, {V} le gambe: scappa illes{V:o/a}. ¦ Vincono le gambe.",
    "{A} scocca ma {V} non c'è più: bersaglio mancato. ¦ Resta {A}, imbarazzat{A:o/a}."
  ],
  "attacca,via_scontro|e=scappa|o=ascia": [
    "{A} cala {il_o}, ma {V} scatta via illes{V:o/a}. ¦ {A} resta con un pugno di aria.",
    "{V} schiva il fendente di {A} e fugge illes{V:o/a}. ¦ {A} resta con {il_o} piantata per terra e l'aria di chi ha inaugurato un orto.",
    "{A} ha la meglio, ma {V} trova un varco e scappa. ¦ Neanche un taglio, solo fretta.",
    "{V} si abbassa, rotola e scappa da {A}. ¦ {il_o} di {A} non prende niente.",
    "{A} è a un passo dal colpo, ma {V} scappa illes{V:o/a}. ¦ {V} ha fatto un passo in più, nella direzione opposta.",
    "{V} si china e sparisce: {A} {V:lo/la} manca. ¦ {il_o} sibila. {A} si guarda intorno e dà la colpa al vento."
  ],
  "attacca,via_scontro|e=scappa|o=coltello": [
    "{A} affonda, {V} è già altrove: scappa illes{V:o/a}.",
    "{A} colpisce il vuoto e {V} scappa illes{V:o/a}. ¦ Esecuzione perfetta, bersaglio assente.",
    "{V} lancia la giacca in faccia a {A} e scappa. ¦ {A} resta con in mano un bel niente.",
    "Un affondo di {A} manca {V}, che rotola e scappa. ¦ Per un dito: si rialza e sparisce.",
    "{V} sfugge al coltello di {A} correndo via. ¦ Il coltello ce l'ha {A}, i piedi più veloci {V}: chi corre vince.",
    "{V} sguscia da {A} e scappa illes{V:o/a}. ¦ Resta un rumore di passi che si allontanano."
  ],
  "attacca,via_scontro|e=scappa|o=lancia": [
    "{A} fa un affondo a vuoto: {V} scappa illes{V:o/a}. ¦ Non chiede il bis.",
    "{V} scappa da {A} e dalla sua lancia. ¦ {A} ha l'asta, {V} le gambe. Le gambe sono più utili.",
    "{V} scivola sotto la punta di {A} e scappa illes{V:o/a}. ¦ Come un gatto sotto una porta.",
    "{A} infilza un tronco al posto di {V}, che scappa. ¦ {V} se la ride a distanza di sicurezza.",
    "{A} affonda, {V} salta di lato e scappa illes{V:o/a}. ¦ La convinzione resta lì, da sola.",
    "{V} lascia la giacca sulla lancia di {A} e fugge. ¦ In maniche corte."
  ],
  "attacca,via_scontro|e=scappa|o=mani": [
    "{V} sguscia via illes{V:o/a} dalla presa di {A}. ¦ {A} resta a mani vuote e fa finta di controllare l'etichetta.",
    "{V} tira terra in faccia a {A} e scappa. ¦ Prima che {A} ci veda di nuovo.",
    "{V} scivola dalla presa di {A} e se ne va illes{V:o/a}. ¦ {A} stava per farcela, ma era come tenere un'anguilla.",
    "{V} sguscia via mentre {A} abbraccia il terreno. ¦ Un tuffo mancato per un soffio.",
    "{V} schiva {A} e scappa. ¦ Senza un livido. {A} ha placcato l'aria con grande convinzione.",
    "{V} si abbassa e scatta via dalla mano di {A}. ¦ {A} resta con la mano in aria, a salutare nessuno."
  ],
  "attacca,via_scontro|e=scappa|o=pistola": [
    "{A} spara, ma {V} si è chinat{V:o/a} e fugge illes{V:o/a}. ¦ Il colpo si perde.",
    "{A} spara e manca: {V} scappa intatt{V:o/a}. ¦ Il proiettile fora l'aria e niente altro.",
    "{A} spara e sbaglia mira: {V} è già lontan{V:o/a}. ¦ Un botto, uno scatto.",
    "{V} svicola da {A} e scappa illes{V:o/a}. ¦ {A} spara dove c'era: fuga perfetta.",
    "{A} spara e manca: {V} sparisce illes{V:o/a}. ¦ {A} guarda la pistola: scarica? No, solo storta."
  ],
  "attacca,via_scontro|e=uccide": [
    "{A} attacca {col_o} e {V} è eliminat{V:o/a}. ¦ {A} non ci pensa due volte, e {V} non capisce cosa succede.",
    "{A} vince lo scontro, {V} esce dalla partita. ¦ Senza storia, senza voltarsi.",
    "{V} esita, {A} no: {V} è fuori. ¦ La differenza si vede.",
    "{A} sceglie il momento e {V} è fuori. ¦ {V} ha scelto male il posto dove stare.",
    "Per {V} la festa è finita: {A} {V:lo/la} elimina. ¦ {A} lo ha saputo con un attimo di anticipo.",
    "{A} colpisce {col_o} e {V} è fuori. ¦ Nessun discorso, nessun avviso.",
    "{V} cerca una via di fuga e {A} {V:lo/la} elimina. ¦ La trova nell'unico punto sbagliato.",
    "{A} colpisce {V}: è fuori. ¦ Una cosa semplice, fatta bene.",
    "{A} resta in piedi, {V} lascia l'Arena.",
    "{V} prova a trattare, {A} no: eliminat{V:o/a}. ¦ {A} non era in vena di negoziati.",
    "{V} gira la testa e {A} {V:lo/la} mette fuori.",
    "Un attacco preciso di {A}: {V} è fuori dai giochi. ¦ Furioso, per giunta.",
    "{V} pensava di avere più tempo: {A} {V:lo/la} elimina. ¦ Il tempo, in compenso, ha deciso di stare con {A}.",
    "{A} è più veloce di {V}, che è fuori. ¦ Più veloce, più decis{A:o/a}, più fortunat{A:o/a}: tutte e tre le cose insieme.",
    "Un colpo di {A}: {V} è fuori gara. ¦ Il silenzio dopo dice tutto."
  ],
  "attacca,via_scontro|e=uccide|o=arco": [
    "A due passi, {A} scocca e {V} è fuori dai giochi. ¦ Con la fatica di chi saluta da lontano.",
    "{V} vede {il_o} di {A} ed è fuori. ¦ Fa i conti: la distanza, la freccia, la fuga. Ha sbagliato l'ordine.",
    "{A} scocca da due passi e {V} esce di scena. ¦ Non serve un campione.",
    "L'arco di {A} vibra: {V} è fuori. ¦ La freccia parte e {V} pensa «ma guarda»: è il suo ultimo pensiero in gara.",
    "{A} tira la corda e molla: {V} è fuori dai giochi. ¦ Lo schiocco è l'ultima cosa che {V} sente in gara.",
    "{A} scocca: la freccia colpisce {V}, che è fuori. ¦ La freccia sa benissimo dove andare. {V} no.",
    "{A} scocca: {V} è eliminat{V:o/a} prima di «aspetta».",
    "{A} impugna {il_o} e scocca: {V} è fuori. ¦ Come se avesse letto le istruzioni. Le ha lette.",
    "La freccia di {A} arriva a {V}: è fuori. ¦ Un solo indirizzo. Consegna riuscita, la firma non serve.",
    "{V} guarda {A}, la freccia arriva: è fuori. ¦ Non guarda l'arco. Errore: arriva lo stesso.",
    "{A} manda avanti la freccia e {V} è fuori. ¦ Non {V:lo/la} rincorre: la freccia arriva prima.",
    "Un sibilo, un tonfo: {A} elimina {V}. ¦ {A} abbassa {il_o} senza fretta, come chi ha appena aperto una finestra."
  ],
  "attacca,via_scontro|e=uccide|o=arco|tono=crudo": [
    "La freccia di {A} entra e {V} esce dall'Arena. ¦ Dai giochi e da tutto il resto.",
    "{A} scocca da due passi: {V} muore. ¦ Cercando con lo sguardo l'arciere, che è proprio lì davanti.",
    "{V} muore con la freccia di {A} nel petto. ¦ {A} ne incocca già un'altra.",
    "Un solo sibilo, un solo colpo di {A}: {V} muore.",
    "{A} non sbaglia a quella distanza: {V} muore. ¦ Il silenzio pesa più di prima.",
    "La freccia di {A} trapassa {V}: è mort{V:o/a}.",
    "{V} cade con la freccia di {A}: non si rialza.",
    "{A} tira una freccia e fa centro: {V} muore. ¦ {A} parte con il cento per cento di successo.",
    "{A} fissa {V}, lascia la corda e {V} muore. ¦ Con la soddisfazione di non aver battuto ciglio.",
    "Un colpo pulito di {A}: {V} muore. ¦ Di quelli che non si discutono. {A} raccoglie i pensieri."
  ],
  "attacca,via_scontro|e=uccide|o=arco|tono=leggero": [
    "La freccia di {A} fa cadere {V}: fuori gioco. ¦ Ha la ventosa in punta, ma {V} ci mette tutta la teatralità.",
    "{A} scocca e {V} finisce in barella, fuori gioco. ¦ Si accascia con un «ahi» lunghissimo.",
    "{A} colpisce {V} sul sedere: è fuori. ¦ Lancia un urlo da cartone animato e torna a casa saltellando.",
    "{A} colpisce {V}, che cade: fuori gioco. ¦ Mano sul cuore e lingua fuori: recita esagerata, il pubblico applaude.",
    "{A} sfiora {V}, che sviene: è elimin{V:ato/ata}. ¦ Con la freccia, per lo spavento: barella e tè caldo."
  ],
  "attacca,via_scontro|e=uccide|o=ascia": [
    "{A} fa roteare {il_o}: {V} è fuori. ¦ Per darsi un tono. Il tono funziona.",
    "Un solo colpo di {A} e {V} è fuori dai giochi. ¦ Chiede la moviola, ma qui non c'è.",
    "{V} para, ma {il_o} di {A} passa: fuori. ¦ Con grande dignità, da entrambe le parti.",
    "{A} spacca la guardia di {V}: è eliminat{V:o/a}. ¦ Insieme alla guardia se ne va la partita.",
    "{il_o} di {A} cala su {V}: è eliminat{V:o/a}. ¦ {V} si accorge del problema quando è già risolto.",
    "{V} scappa, ma {A} {V:lo/la} elimina {col_o}. ¦ La fuga è durata mezzo passo.",
    "{il_o} di {A} parla: {V} è fuori. ¦ Senza chiacchiere.",
    "{A} alza {il_o}: {V} è eliminat{V:o/a}. ¦ Ma è tardi.",
    "Un colpo {col_o} di {A} e {V} è fuori gioco. ¦ {V} perde ogni diritto di replica.",
    "{il_o} di {A} zittisce {V}: è fuori. ¦ Convincente. {V} non ribatte.",
    "{A} cala {il_o} su {V}: è fuori dai giochi. ¦ {V} non era un ceppo.",
    "Un tonfo e un attimo di silenzio: {A} elimina {V}. ¦ {A} si pulisce {il_o} sulla manica."
  ],
  "attacca,via_scontro|e=uccide|o=ascia|tono=crudo": [
    "{il_o} di {A} affonda: {V} è mort{V:o/a}. ¦ Il pubblico si alza in piedi. {V} no.",
    "{A} colpisce {V} senza esitare: {V} è mort{V:o/a}. ¦ Nessun discorso prima, nessun applauso dopo.",
    "Due fendenti di {A}, spalla e petto: {V} muore. ¦ La spalla non ha fatto in tempo a lamentarsi.",
    "{A} cala {il_o} su {V}: è mort{V:o/a}. ¦ Come chi spacca la legna. {V} non è legna, ma il risultato è simile.",
    "Un colpo d'ascia di {A} e {V} è mort{V:o/a}. ¦ Neanche il tempo di scegliere un'ultima frase a effetto.",
    "{A} abbatte {V} con un colpo solo: è mort{V:o/a}. ¦ Il conto dell'Arena ne segna uno in più.",
    "{il_o} di {A} è più veloce di {V}, che muore. ¦ Prova a gridare e resta a metà di una parola.",
    "{il_o} di {A} colpisce {V}, che muore. ¦ Si pianta dove deve e {A} non si volta nemmeno.",
    "{A} colpisce {V} due volte: già mort{V:o/a} alla prima. ¦ La seconda era di troppo. Zelo, lo chiamano.",
    "{col_o}, {A} elimina {V}. ¦ L'Arena ne tiene uno di meno."
  ],
  "attacca,via_scontro|e=uccide|o=ascia|tono=leggero": [
    "{A} spedisce {V} fuori dai giochi con {il_o}. ¦ {il_o} vola, {V} vola più lontano: con un bel bernoccolo.",
    "{A} colpisce {V} col manico: fuori gioco. ¦ Dong! Il suono è così bello che {V} resta a sentirlo.",
    "{A} manda {V} fuori dall'Arena con un colpetto. ¦ Saluto ricambiato con un volo e un «ciao» debole.",
    "{A} fa roteare {il_o} e manda {V} fuori. ¦ Come un direttore d'orchestra, a colpi di manico. Il pubblico chiede il bis.",
    "{A} butta {V} fuori gioco: crolla con un «pof». ¦ {V} fa la faccia di chi ha capito tutto troppo tardi. {A} nemmeno si volta."
  ],
  "attacca,via_scontro|e=uccide|o=coltello": [
    "Una stoccata di {A} e {V} è fuori dai giochi. ¦ {V} è ancora indecis{V:o/a} sul da farsi. {A} decide al suo posto.",
    "Il coltello di {A} fa centro: {V} è fuori. ¦ Al primo tentativo, il secondo non serve.",
    "{V} nota la lama di {A} ed è eliminat{V:o/a}. ¦ Stava ancora decidendo cosa dire. Prima della frase.",
    "{A} scatta prima del previsto: {V} è fuori. ¦ {V} aveva calcolato tre secondi, {A} ne aspetta solo due.",
    "Un fendente secco di {A} e {V} è fuori dai giochi. ¦ {V} fa una pausa. Lunga.",
    "{A} colpisce due volte, {V} para una: è fuori. ¦ Il secondo arriva e basta. {A} abbassa il coltello e va avanti.",
    "{A} inganna {V} con una finta: è fuori. ¦ Finta a destra, e {V} la segue. Il coltello va a sinistra.",
    "{A} tira fuori il coltello: {V} è fuori. ¦ {V} tira fuori una scusa. Vince il coltello.",
    "{V} indietreggia, {A} {col_o} {V:lo/la} elimina. ¦ Finché c'è spazio, poi lo spazio finisce.",
    "{A} si avvicina in silenzio: {V} è eliminat{V:o/a}. ¦ Così in silenzio che sembra un favore. Un solo gesto.",
    "{V} si distrae e {A} {V:lo/la} elimina. ¦ Un secondo a guardare {il_o}: il secondo di troppo.",
    "{A} usa il coltello come un timbro: {V} è fuori. ¦ Un gesto, e la pratica di {V} è chiusa."
  ],
  "attacca,via_scontro|e=uccide|o=coltello|tono=crudo": [
    "{A} affonda il coltello in {V}, che muore. ¦ In silenzio, che da queste parti è un lusso.",
    "{A} mette il coltello alla gola di {V}: muore. ¦ Prima una domanda. Non c'è risposta giusta.",
    "Due colpi svelti di {A}: {V} muore. ¦ Con la mano di chi timbra un cartellino: ufficio chiuso.",
    "Il coltello di {A} colpisce {V}, che muore. ¦ Prima resta in piedi ancora un momento, per decenza.",
    "{V} blocca {A}, ma il coltello colpisce: muore. ¦ Il coltello non era d'accordo.",
    "{A} tocca {V} alla spalla e {V:lo/la} colpisce: muore. ¦ {V} si voltava per vedere chi fosse.",
    "{A} pugnala {V} alla schiena: cade mort{V:o/a}. ¦ Senza avvisare. {A} ripulisce la lama.",
    "{A} ci mette un coltello e due secondi: {V} muore. ¦ {V} ci mette il resto della vita.",
    "{A} colpisce {V} prima che capisca: muore. ¦ Con la faccia di chi cerca le istruzioni.",
    "{A} colpisce {V} dritto al cuore: {V} muore. ¦ Indignat{V:o/a}, come chi ha appena visto rubare il parcheggio."
  ],
  "attacca,via_scontro|e=uccide|o=coltello|tono=leggero": [
    "{A} finta col coltello e {V} sviene: è fuori. ¦ Per l'emozione. {V:Lo/La} portano via in barella.",
    "{V} cade per il coltello di {A}: fuori gioco. ¦ Il coltello si ferma a un dito dal naso, ma {V} per sicurezza va giù lo stesso.",
    "{V} indietreggia dal coltello di {A}, fuori. ¦ E indietreggia, e indietreggia, fin fuori. Eliminat{V:o/a} senza un graffio.",
    "{A} colpisce {V} di piatto: vola fuori dall'Arena. ¦ Atterra con un bernoccolo e molta dignità in meno.",
    "{A} minaccia, {V} sviene: fuori gioco. ¦ Il pubblico premia l'interpretazione."
  ],
  "attacca,via_scontro|e=uccide|o=lancia": [
    "{A} spinge la lancia su {V}: è fuori. ¦ {V} aspettava un invito formale; è arrivata la punta.",
    "La lancia di {A} raggiunge {V}: fuori dai giochi. ¦ Arriva dove le braccia di {V} non arrivano: la geometria non perdona.",
    "{A} ritira la lancia e {V} esce dai giochi. ¦ {V} se ne va con tutto il discorso che aveva preparato.",
    "{A} fa inciampare {V} con la lancia: è fuori. ¦ Come un bastone da pastore.",
    "{A} infila una stoccata a {V}: è fuori. ¦ La guardia era bellissima, ma non basta.",
    "{A} avanza con la lancia e {V} è fuori dai giochi. ¦ L'Arena è piccola e la lancia è lunga.",
    "Un affondo di {A} e {V} è fuori. ¦ Chiude il primo litigio dell'Arena: nessuno chiede il bis.",
    "{A} prende la mira e colpisce {V}: è fuori. ¦ {V} stava salutando il pubblico e ora lo saluta da fuori.",
    "{V} blocca la lancia, ma {A} {V:lo/la} elimina. ¦ La presa, almeno, era perfetta.",
    "La punta di {A} colpisce {V}: fuori dai giochi. ¦ {V} guarda {A} come a dire «davvero?».",
    "{A} fa roteare la lancia e {V} è fuori. ¦ Come una majorette: il pubblico dà otto per lo stile.",
    "Un solo affondo di {A}: {V} è fuori dai giochi. ¦ Il regolamento restava da leggere, ma ormai è tardi."
  ],
  "attacca,via_scontro|e=uccide|o=lancia|tono=crudo": [
    "La lancia di {A} colpisce {V}, che cade mort{V:o/a}.",
    "{A} pianta la lancia nel petto di {V}: muore. ¦ La lancia, almeno, ha trovato casa.",
    "La lancia di {A} colpisce {V} alla schiena: muore. ¦ Cade in avanti. {A} non dice una parola.",
    "La punta di {A} prende {V} alla gola: muore. ¦ {V} cercava di afferrare l'asta con le mani.",
    "{A} scaglia la lancia da vicino: {V} muore subito. ¦ Prima di toccare terra e di dire «ahi». Tempi da primato.",
    "{V} guarda il cielo e la lancia di {A} {V:lo/la} finisce. ¦ Almeno il panorama era bello: il pubblico approva.",
    "{V} parla, la lancia di {A} risponde: muore. ¦ Il dialogo più breve dell'Arena.",
    "{A} spinge la lancia con due mani: {V} muore. ¦ Come chi sposta un armadio. L'armadio è {V}.",
    "{A} infilza {V} con la lancia: muore.",
    "Un affondo di {A} al collo e {V} muore. ¦ Senza il tempo di una battuta. Sarebbe stata una buona, dicono dal pubblico."
  ],
  "attacca,via_scontro|e=uccide|o=lancia|tono=leggero": [
    "{A} punzecchia {V} fin nel cespuglio: è fuori. ¦ {V} voleva un nascondiglio: l'ha trovato.",
    "{A} pianta la lancia vicino a {V}: è fuori gioco. ¦ Si siede a terra e chiude la carriera. Per sensibilità.",
    "{A} tocca {V} con la lancia: vola fuori. ¦ Un salto di tre metri.",
    "{A} manda {V} fuori con un salto con l'asta. ¦ Primato personale per {V}: mai stat{V:o/a} così in alto.",
    "{V} scivola sull'asta di {A} e finisce fuori. ¦ {V} ride, poi «Non vale!»: ma vale."
  ],
  "attacca,via_scontro|e=uccide|o=mani": [
    "{A} placca {V} a terra: è fuori dai giochi. ¦ Ci resta sopra, per non lasciare dubbi.",
    "Una spinta di {A} e {V} è fuori dai giochi. ¦ Un passo falso. {A} giura di non aver fatto niente, ma il pubblico ha visto tutto.",
    "{A} stringe: la corsa di {V} finisce qui. ¦ {V} prova a dire la sua, ma il discorso resta a metà.",
    "Un pugno solo di {A} e {V} è fuori gioco. ¦ Preciso come un preventivo.",
    "{A} tiene la presa e {V} è fuori dai giochi. ¦ {V} si divincola con una certa convinzione, {A} ne ha una maggiore.",
    "{A} sbatte {V} contro una roccia: è fuori. ¦ Una volta sola. Basta e avanza.",
    "{A} usa una mossa sporca e {V} è fuori dai giochi. ¦ Lotta corta: nessun manuale oserebbe stamparla.",
    "{A} scaraventa {V} a terra: {V} è eliminat{V:o/a}. ¦ Un «tump» che sente tutto il pubblico, e il terreno chiede i danni.",
    "{A} piega {V} e {V:lo/la} lascia fuori dai giochi. ¦ Come un lenzuolo. {A} non ha armi e non ne sente la mancanza.",
    "{V} inciampa e {A} {V:lo/la} mette fuori. ¦ Tutta colpa della sua stessa fretta: il resto è silenzio.",
    "{A} apre le braccia, {V} ci casca ed è fuori. ¦ Quando le braccia si aprono, è finita.",
    "{A} colpisce per prim{A:o/a}: {V} esce di scena. ¦ {A} non si ferma: fa quello che si fa nelle risse vere.",
    "Un gancio di {A} e {V} è eliminat{V:o/a}. ¦ {V} guarda in su, in cerca di un soffitto che non c'è.",
    "{A} chiude il discorso: {V} è fuori. ¦ {V} cerca di prendere tempo parlando. {A} non ascolta.",
    "{A} spinge {V}: volo corto, è fuori dai giochi. ¦ Con la forza di chi ha fretta, e un atterraggio definitivo.",
    "Gomitata di {A} alla gola: {V} è fuori. ¦ {V} perde ogni argomento.",
    "{A} atterra {V}: è fuori dai giochi. ¦ {V} fa in tempo a dire «aspetta». {A} non aspetta.",
    "{A} piega {V} a faccia in giù: fuori dai giochi. ¦ Un esercizio di yoga: la posizione del rospo."
  ],
  "attacca,via_scontro|e=uccide|o=mani|tono=crudo": [
    "{A} abbraccia {V} da dietro: {V} è mort{V:o/a}. ¦ Con troppa convinzione. Un abbraccio che non si ripeterà.",
    "{A} dà due testate a {V}: {V} è mort{V:o/a}. ¦ La prima bastava.",
    "{A} cala una pietra su {V}: è finita. ¦ La corsa di {V} si ferma qui, per sempre.",
    "{V} muore sotto i pugni di {A}. ¦ I regali col paracadute arrivano sempre tardi, e questa volta troppo.",
    "{A} si siede su {V} e {V} è mort{V:o/a}. ¦ Il peso è tutto. Mai sottovalutare un buon posto a sedere.",
    "Un calcio di {A} alla testa e {V} è mort{V:o/a}. ¦ Il regolamento non prevedeva il secondo round, e neanche il primo.",
    "{A} spinge {V}, che cade male ed è mort{V:o/a}. ¦ Cadere è un'arte: ha preso zero in stile.",
    "{A} uccide {V} a mani nude, nel fango. ¦ Fa più danni di mille lame.",
    "{A} raggiunge {V} in fuga: {V} è mort{V:o/a}. ¦ {A} finisce il discorso a pugni. Scappare era un'idea; non una buona.",
    "Due ginocchiate di {A}: {V} è mort{V:o/a}. ¦ Al petto, alla testa: fa tutto in ordine, come da programma."
  ],
  "attacca,via_scontro|e=uccide|o=mani|tono=leggero": [
    "Una sberla di {A}: {V} fa tre giri ed è fuori. ¦ Una sberla da cartone, e {V} saluta il pubblico prima di cadere.",
    "{A} fa il solletico a {V}: eliminat{V:o/a} dal ridere. ¦ Fino a farl{V:o/a} svenire. Con onore.",
    "Una spinta di {A} e {V} vola via: è fuori. ¦ Come un fazzoletto. Gli organizzatori {V:lo/la} ripescano in barella.",
    "{V} prova una mossa da film: {A} {V:lo/la} manda fuori. ¦ Non era quella giusta.",
    "{A} porta {V} in braccio fuori dall'Arena. ¦ Come un sacco di patate. Fine della partita."
  ],
  "attacca,via_scontro|e=uccide|o=pistola": [
    "{A} spara e {V} è fuori dai giochi. ¦ La frase brillante di {V} resta inedita.",
    "{A} spara a due passi: {V} esce di scena. ¦ Un solo sparo, e {A} resta con la pistola ancora calda.",
    "{V} alza le mani, {A} spara: {V} è fuori. ¦ {A} le prende per un applauso e ringrazia.",
    "La pistola di {A} spara: {V} è fuori dai giochi. ¦ Quello che resta di {V} nella partita è zero.",
    "{A} punta, preme: elimina {V}. ¦ Senza nemmeno fare la faccia da duro.",
    "{A} vince il duello: {V} esce. ¦ {V} cerca una scusa, {A} cerca il grilletto.",
    "Il colpo di {A} parte: {V} è fuori. ¦ Prima si sente il colpo, poi si capisce chi non c'è più.",
    "{A} spara a due passi e {V} esce. ¦ Il regolamento è semplice: chi ha la pistola in mano spara.",
    "{A} spara a due passi senza mirare: {V} è fuori. ¦ Sarebbe stata un'ottima occasione per sbagliare.",
    "{V} si ripara con le mani, {A} spara e {V:lo/la} elimina. ¦ Le mani come scudo hanno il vantaggio di essere già in dotazione.",
    "{A} spara senza pensarci: {V} è fuori dai giochi. ¦ Pensarci una sola volta sarebbe già stato troppo.",
    "Clic, botto: {A} spara e {V} è fuori dai giochi. ¦ Meno di una pubblicità. {A} si rimette la pistola alla cintola."
  ],
  "attacca,via_scontro|e=uccide|o=pistola|tono=crudo": [
    "Un colpo secco di {A} e {V} muore. ¦ Il pubblico fa un respiro lungo, mezzo pena e mezzo noia.",
    "{A} spara a {V} a due passi: muore. ¦ Col dubbio se fosse un duello o una consegna a domicilio.",
    "{A} colpisce {V} in pieno: muore in piedi. ¦ Per un attimo, quel tanto che basta per farsi ammirare.",
    "{A} abbassa la pistola: {V} muore. ¦ Con gli occhi aperti. {A} respira.",
    "Due passi, un colpo di {A}: {V} muore. ¦ {A} ci mette un po' a capire che il fischio nelle orecchie è suo.",
    "{A} preme il grilletto e {V} muore. ¦ Cade all'indietro, prima ancora di sapere perché.",
    "{V} si scansa dalla pistola di {A}, ma muore. ¦ Un'idea geniale: peccato che il colpo sia più veloce delle idee.",
    "Un botto, un tonfo: {A} spara e {V} muore. ¦ {A} non si volta: la campana del conto pensa a tutti.",
    "{A} spara un solo colpo: {V} muore. ¦ {A} ha già in tasca il record di munizioni risparmiate.",
    "{A} spara a due passi: {V} muore. ¦ Il proiettile non fa distinzioni e non perde tempo."
  ],
  "attacca,via_scontro|e=uccide|o=pistola|tono=leggero": [
    "{A} spara e {V} cade fuori gioco. ¦ Dalla pistola esce un cartellino «BANG» e {V} cade teatralmente.",
    "Bang! {A} fa fuoco: {V} è fuori, in barella. ¦ Si lancia a terra come in un film e si sistema i capelli.",
    "{A} colpisce {V}, che vola via: eliminat{V:o/a}. ¦ Un fischio comico e un «oooh» d'altri tempi.",
    "{A} spara: {V} sviene ed è fuori gioco. ¦ Dà un'occhiata al buco nella manica, si accascia con garbo e finisce in barella.",
    "{A} spara e {V} sparisce con un «plop». ¦ Dopo un giro su sé stess{V:o/a} come in un cartone."
  ],
  "attacca,via_scontro|e=uccide|tono=crudo": [
    "{A} colpisce {col_o} senza pietà: {V} muore. ¦ Cade e non si muove più.",
    "{A} uccide {V}: sangue sul terreno. ¦ {A} non {V:lo/la} guarda neanche mentre se ne va.",
    "{A} colpisce {V}, che muore con gli occhi aperti. ¦ Sorpres{V:o/a} quanto basta. {A} aveva già deciso.",
    "{A} colpisce {V} due volte: è a terra, mort{V:o/a}. ¦ {A} ha già altro a cui pensare.",
    "{A} non lascia scampo: {V} muore subito.",
    "Lo scontro con {A} dura pochi secondi: {V} muore. ¦ Finisce a terra, immobile per sempre.",
    "{V} urla e {A} {V:lo/la} uccide. ¦ L'urlo si spegne subito. {A} abbassa le braccia: è fatta.",
    "{A} ferisce {V} troppo in profondità: muore. ¦ Nel punto esatto in cui è cadut{V:o/a}."
  ],
  "attacca,via_scontro|e=uccide|tono=leggero": [
    "{A} placca {V}: finisce in un cespuglio, fuori. ¦ Con tanto entusiasmo. {V:Lo/La} portano fuori col fiatone.",
    "{V} sviene per lo spavento di {A}: è fuori. ¦ Gli organizzatori {V:lo/la} caricano su una barella.",
    "{A} spinge {V} fuori dall'Arena, rotolando. ¦ Gli organizzatori {V:lo/la} ripescano con un'aria piuttosto offesa.",
    "{A} manda {V} fuori con un bernoccolo. ¦ {A} alza le mani al pubblico.",
    "{A} manda {V} a casa con un tonfo e un cerotto. ¦ Un «ahi!» e {A} offre scuse a nome di tutti.",
    "{A} ferma {V} con una mossa vista in tv: fuori. ¦ Funziona benissimo."
  ],
  "attacca|cp=1|e=ferisce": [
    "{A} ferisce {V}, che scappa ferit{V:o/a}. ¦ E sono della stessa coppia: {V} si chiede dove sia finita la fiducia.",
    "{A} ferisce {V} a tradimento: fugge. ¦ Senza voltarsi.",
    "{A} ferisce {V}, partit{V:o/a} dalla sua pedana: scappa. ¦ Se la dà a gambe levate."
  ],
  "attacca|cp=1|e=respinge": [
    "{A} attacca {V} {col_o}, ma resta ferit{A:o/a}. ¦ {V} si difende, e sono della stessa pedana. Imbarazzo.",
    "{V} respinge {A}, che resta ferit{A:o/a}. ¦ Mossa a sorpresa, risposta a sorpresa: {A} è un po' imbarazzat{A:o/a}.",
    "{A} attacca {V} e si becca una ferita. ¦ {A} credeva di conoscere {V}, e viceversa. Nessuno aveva ragione.",
    "{V} respinge {A}, ferit{A:o/a}: restano lì a guardarsi. ¦ Tra gente della stessa coppia ci si aspetta di più.",
    "{V} risponde all'attacco: {A} è ferit{A:o/a}. ¦ «Niente di personale», dice {A}. {V} risponde che è personalissimo."
  ],
  "attacca|cp=1|e=ribalta": [
    "{V} se l'aspettava: {A} è fuori. ¦ La pedana, adesso, è tutta di {V}.",
    "{A} attacca {V}, che {A:lo/la} manda fuori dai giochi. ¦ {V} conosce tutte le mosse di {A}, perché le ha viste da vicino.",
    "{V} ribalta l'attacco di {A}: {A} è fuori."
  ],
  "attacca|cp=1|e=scappa": [
    "{A} attacca {V} {col_o}: sfugge illes{V:o/a}. ¦ {V} è più lest{V:o/a} del previsto.",
    "{V} scappa da {A} senza un graffio. ¦ Compagni di pedana, avversari di corsa.",
    "{V} schiva {A} e fugge, illes{V:o/a}. ¦ {V} conosce {A} fin troppo bene."
  ],
  "attacca|cp=1|e=uccide": [
    "{V} è eliminat{V:o/a} da {A} {col_o}. ¦ Partiti insieme, ma {A} ha cambiato idea. Niente di personale.",
    "{A} elimina {V} {col_o}: pedana tutta sua. ¦ Partiti insieme, stesso destino? No: {A} sceglie per tutti e due.",
    "{A} manda {V} fuori dai giochi {col_o}.",
    "{A} elimina {V} {col_o}. ¦ {V} dava per scontato di essere al sicuro vicino a {A}. Errore.",
    "Della coppia resta solo {A}: {V} è fuori. ¦ {V} non ha avuto voce in capitolo.",
    "{A} colpisce {V} {col_o}: {V} è fuori. ¦ Si sono guardati un secondo, forse per la nostalgia.",
    "{A} elimina {V} {col_o}: era la sua coppia. ¦ Adesso {A} divide solo i ricordi.",
    "{A} elimina {V} {col_o} e prende la gloria. ¦ Il patto non c'era, il rancore sì."
  ],
  "attacca|e=uccide|p=bosco": [
    "Dietro un albero c'è {A}: {V} è fuori. ¦ Il tronco era largo, la pazienza di {A} di più.",
    "{V} si nasconde dietro un tronco: {A} {V:lo/la} elimina. ¦ Non basta.",
    "Un ramo scricchiola: è {A}, e {V} è fuori. ¦ Pensava a un cervo. {A}: più pericolos{A:o/a}, meno buon{A:o/a} da mangiare."
  ],
  "attacca|e=uccide|p=forz": [
    "Al Forziere {A} sorprende {V}: è fuori. ¦ Un coperchio si chiude. Anche la partita di {V}.",
    "{V} frugava nel Forziere: {A} {V:lo/la} elimina. ¦ {A} ha apprezzato la concentrazione.",
    "{A} aspetta {V} al Forziere: {V} è fuori. ¦ {V} era lì per prendere qualcosa, {A} per prendere {V}."
  ],
  "attacca|e=uccide|p=grotte": [
    "Nelle Grotte {A} avanza piano: {V} è fuori. ¦ Si muove solo quando gocciola l'acqua, e {V} non sente niente.",
    "Nelle Grotte {V} trova {A}, che {V:lo/la} elimina.",
    "Nelle Grotte {A} vede al buio: {V} è fuori. ¦ Non c'è luce. {A} vede lo stesso quello che serve."
  ],
  "attacca|e=uccide|p=lago": [
    "Sulla riva del Lago {A} elimina {V}. ¦ Non c'è un solo cespuglio dove nascondersi. {A} non ne ha bisogno.",
    "{V} si china a bere al Lago e {A} {V:lo/la} elimina. ¦ {A} aspettava che abbassasse la guardia, e anche la testa.",
    "{A} manda {V} a fare il bagno nel Lago: è fuori. ¦ Senza asciugamano, ma almeno è pulit{V:o/a}."
  ],
  "attacca|e=uccide|p=palude": [
    "Nella Palude {A} sbuca dalle canne: {V} è fuori. ¦ Coprono tutto: {V} non vede arrivare niente.",
    "Il fango ferma {V}: {A} {V:lo/la} elimina. ¦ Proprio quando serviva correre.",
    "Tra le canne {A} colpisce e {V} è fuori. ¦ {V} sparisce tra le erbe alte."
  ],
  "attacca|e=uccide|p=relitto": [
    "Sul Relitto {V} scivola e {A} {V:lo/la} elimina. ¦ {A} approfitta del dislivello: {V} non risale.",
    "Tra le casse del Relitto {A} elimina {V}. ¦ {V} cercava qualcosa di utile.",
    "{A} colpisce {V} al Relitto: esce di scena. ¦ Il legno scricchiola: {A} aspetta il rumore giusto."
  ],
  "attacca|e=uccide|p=rovine": [
    "{A} sbuca da una finestra: {V} è fuori. ¦ Nessun vetro da rompere, tra i muri crollati delle Rovine.",
    "Tra le Rovine {A} aspetta all'angolo: {V} è fuori. ¦ {V} svolta e la sua partita finisce.",
    "In una cantina {A} colpisce {V}: è fuori. ¦ {V} resta tra le macerie."
  ],
  "attacca|e=uccide|p=vetta": [
    "Sulla Vetta {A} sorprende {V}: eliminat{V:o/a}. ¦ Il vento copre ogni rumore: {V} non fa in tempo ad accorgersene.",
    "{A} spinge {V} dal bordo della Vetta: è fuori. ¦ Un passo di troppo.",
    "Sulla Vetta {A} elimina {V}: niente vie di fuga. ¦ {A} sceglie il momento, {V} il precipizio."
  ],
  "attacca|e=uccide|p=vulc": [
    "Nei fumi del Vulcano {A} sorprende {V}: è fuori. ¦ {V} tossisce, non vede, e non reagisce.",
    "Sul Vulcano {A} colpisce {V}: eliminat{V:o/a}. ¦ Le rocce calde bruciano i piedi, ma il colpo è peggio.",
    "Nel fumo del Vulcano {V} perde {A}: è fuori. ¦ È l'ultima cosa che perde."
  ],
  "attacca|lont=1|o=arco|e=ferisce": [
    "{A} tira e ferisce {V} alla spalla. ¦ La freccia parte {da_p} e arriva {in_p2}. Il mittente è anonimo, la ferita no.",
    "{A} ferisce {V} a un braccio, {in_p2}. ¦ {V} non sa neppure da dove: la freccia è venuta {da_p}.",
    "Una freccia di {A} ferisce {V} a una gamba. ¦ D'ora in poi {V} fa tutto con calma: l'Arena no.",
    "La freccia di {A} ferisce {V}, {in_p2}. ¦ Non basta, ma fa male: {V} stringe i denti e cerca {A} con gli occhi.",
    "{A} sfiora e punge {V}, {in_p2}: ferit{V:o/a}. ¦ La freccia va dritta {da_p} verso {il_p2}. {V} è ferm{V:o/a}, per ora.",
    "{V}, {in_p2}, è ferit{V:o/a} al fianco da {A}. ¦ Adesso sa da che parte guardare: verso {il_p}, con rancore.",
    "{V}, {in_p2}, ha un braccio ferito da {A}. ¦ La freccia è partita {da_p}. Come accessorio non è il massimo.",
    "{A} ferisce {V} da lontano, {in_p2}. ¦ {V} non vede {A}. La freccia partita {da_p} vede {V} benissimo."
  ],
  "attacca|lont=1|o=arco|e=scappa,manca": [
    "{A} scocca e manca {V}, {in_p2}. ¦ Incocca di nuovo, convint{A:o/a} di aver colpito: {V} non ha cambiato espressione.",
    "La freccia di {A} manca {V}, {in_p2}. ¦ {A} grida «preso!» {da_p}. Il pubblico applaude lo stesso, per l'entusiasmo.",
    "{A} tira ma {V}, {in_p2}, è illes{V:o/a}. ¦ Il tiro va a vuoto: {V} ha starnutito al momento giusto.",
    "{A} tira e manca {V}, {in_p2}: illes{V:o/a}. ¦ Si congratula già da sol{A:o/a}: la freccia trova solo aria e {V} è ignar{V:o/a}.",
    "Una freccia di {A} sibila {in_p2} e manca {V}. ¦ {V} pensa a un uccello, {A} pensa ai prossimi tiri.",
    "{V} si china {in_p2}: la freccia di {A} passa. ¦ {V} stava solo allacciando la scarpa. La vita è strana.",
    "La freccia di {A} non scalfisce {V}, {in_p2}. ¦ Parte {da_p}, vola bene e atterra male.",
    "Una freccia di {A} vibra a un passo da {V}. ¦ È il modo di {A} di dire «ti ho visto».",
    "La freccia di {A} fa il giro largo: {V} è illes{V:o/a}. ¦ Non è stat{V:o/a} mancat{V:o/a}, solo snobbat{V:o/a}.",
    "{V} si butta a terra: la freccia di {A} passa. ¦ {V} sente un «fiuuu» vicinissimo. {A}, {da_p}, impreca."
  ],
  "attacca|lont=1|o=arco|e=uccide": [
    "{A} colpisce {V}, {in_p2}: è fuori. ¦ La freccia fa mezza Arena {da_p}. Biglietto di sola andata.",
    "{A} scocca e {V}, {in_p2}, è fuori. ¦ {A} tende l'arco {da_p}, trattiene il fiato. {V} non saprà mai da dove.",
    "{A} tira e {V}, {in_p2}, esce dalla partita. ¦ Mira lunga, tiro perfetto: la freccia arriva {da_p}.",
    "La freccia di {A} elimina {V} {in_p2}. ¦ A un'incredibile distanza dall'arco, ma la freccia non ha problemi.",
    "La freccia di {A} vola fino a {V}: è fuori. ¦ Vola, vola, vola {da_p}: un bel viaggio che finisce male.",
    "{V}, {in_p2}, è fuori: una freccia di {A}. ¦ Parte {da_p}. {V} sente un sibilo e si volta: curiosità punita.",
    "{A} fa centro: {V}, {in_p2}, è fuori. ¦ Stava per dire «che bel posto». Ora non lo dice più.",
    "La freccia di {A} arriva prima: {V} è fuori. ¦ {V} aveva camminato fin lì per arrivare puntuale.",
    "La freccia di {A} colpisce {V}: è fuori. ¦ {V} si godeva la pausa {in_p2}. La freccia ha deciso che era finita.",
    "{A} tira verso {il_p2}: {V} è fuori. ¦ Un tiro da manuale. {V} non ha nemmeno il tempo di dire «ehi».",
    "{V} alza lo sguardo: la freccia di {A} {V:lo/la} elimina. ¦ Solo una punta che scende: è l'ultima cosa che vede in gara.",
    "{A} centra {V} da lontano: è fuori. ¦ Dal punto di vista di {V}, {in_p2}, la freccia è arrivata dal nulla."
  ],
  "attacca|lont=1|o=arco|e=uccide|tono=crudo": [
    "La freccia di {A} arriva {da_p}: {V} muore. ¦ {V:Lo/La} trova {in_p2}: non saprà mai chi è stato.",
    "{A} tira {da_p}: {V} muore. ¦ Cade {in_p2} con la freccia in pieno petto. Non si rialza.",
    "{A} non si muove: {V} muore {in_p2}. ¦ Un fischio, poi un tonfo.",
    "{V} muore per una freccia di {A}. ¦ Partita {da_p}. Distanza lunga, risultato corto.",
    "Una freccia di {A} da lontano: {V} muore. ¦ Cade {in_p2} e non vede mai {A}.",
    "{A} mira {da_p}: {V}, {in_p2}, muore. ¦ {A} non aveva nessuna fretta."
  ],
  "attacca|lont=1|o=arco|e=uccide|tono=leggero": [
    "La freccia di {A} manda {V} fuori dall'Arena. ¦ Centra {V} sul cappello: svolazza via, sbalordit{V:o/a}.",
    "La freccia di {A} fa cadere {V}: fuori gioco. ¦ Con un «fiuuu» buffo, come un birillo. Tutt{V:o/a} int{V:ero/era}.",
    "La ventosa di {A} attacca {V}: fuori gioco. ¦ {V} resta appiccicat{V:o/a} dove capita. Poi gli organizzatori {V:lo/la} staccano.",
    "Un «tac» di {A}: {V}, {in_p2}, è fuori. ¦ Un «ahi» da vicino, con un bernoccolo a forma di freccia."
  ],
  "attacca|lont=1|o=pistola|e=ferisce": [
    "{A} ferisce {V} alla gamba, {in_p2}. ¦ Spara {da_p}. {V} resta dov'è e si guarda intorno.",
    "{A} spara e ferisce {V} al braccio. ¦ La mira non era perfetta, e {V} non sa da dove.",
    "Il proiettile di {A} ferisce {V}. ¦ Da lontano, {in_p2}: {V} caccia un grido, ma resta in piedi.",
    "Lo sparo di {A} ferisce {V} al fianco. ¦ {V} si accascia tenendosi la ferita. Il resto lo capirà più tardi.",
    "Colpo di striscio di {A}: {V} è ferit{V:o/a}. ¦ È partito {da_p}: {V} sente il bruciore, non vede nessuno e non si muove.",
    "{V}, {in_p2}, è ferit{V:o/a} alla spalla da {A}. ¦ {A}, {da_p}, non ha centrato bene, ma ha centrato."
  ],
  "attacca|lont=1|o=pistola|e=scappa,manca": [
    "{A} spara: il colpo manca {V}, {in_p2}. ¦ Si pianta lontano. {V} non se ne accorge.",
    "Il colpo di {A} manca {V}, {in_p2}. ¦ {V} si butta a terra al rumore: il colpo era già lontano, ma intanto sta comod{V:o/a}.",
    "Il colpo di {A} va largo di {V}, {in_p2}. ¦ {V} resta immobile: coraggio o paralisi? Il pubblico scommette sulla seconda.",
    "{A} spara e manca {V}, {in_p2}. ¦ Colpisce il paesaggio: {V} è illes{V:o/a}, il paesaggio meno.",
    "Un proiettile di {A} manca {V}. ¦ Fischia {in_p2} e sbatte contro il niente. {V} tira avanti.",
    "Il colpo di {A} manca {V} e prende un sasso. ¦ Un «bang» lontano e un «ping» vicino.",
    "Il colpo di {A} cade a metà strada verso {V}. ¦ Parte {da_p}: la distanza è un'ambizione. {V} non ne sa niente.",
    "{A} spara ma {V} si è appena spostat{V:o/a}. ¦ Per fortuna sua: il colpo passa dov'era un attimo prima."
  ],
  "attacca|lont=1|o=pistola|e=uccide": [
    "{A} spara {da_p}: {V}, {in_p2}, è fuori. ¦ Una pallottola sola. Ottimo rapporto qualità-prezzo, per {A}; meno per {V}.",
    "Lo sparo di {A} arriva {in_p2}: {V} è fuori. ¦ Prima del suo rumore.",
    "{A} spara e raggiunge {V}: è fuori. ¦ Stava organizzando il resto della partita. Piani annullati.",
    "{A} spara e {V} è elimin{V:ato/ata}. ¦ {A} ha appoggiato la pistola, controllato il bersaglio e premuto il grilletto {da_p}.",
    "Il colpo di {A} arriva a {V}: è fuori. ¦ Consegna espressa partita {da_p}: non serve la firma.",
    "{A} spara con calma: {V}, {in_p2}, è fuori. ¦ Una calma da fare paura. {V} non se ne accorge.",
    "{A} spara {da_p}: {V} è fuori gioco. ¦ Resta lì un attimo, come a controllare di essere ancora in gara. Non lo è.",
    "Un colpo di {A}: {V}, {in_p2}, è elimin{V:ato/ata}. ¦ {A} aveva detto «un colpo e basta»: un colpo e basta.",
    "{A} smentisce {V}, {in_p2}: è fuori. ¦ Giurava di essere al sicuro. È bastato un colpo solo {da_p}.",
    "{A} spara da lontanissimo e {V} è fuori. ¦ {A} già si prepara a raccontare che erano il doppio dei metri."
  ],
  "attacca|lont=1|o=pistola|e=uccide|tono=crudo": [
    "Un colpo di {A}: {V}, {in_p2}, cade e muore. ¦ È partito {da_p}: sembrava un rumore qualunque.",
    "{A} spara {da_p}: {V}, {in_p2}, muore. ¦ Senza sapere da dove.",
    "Il proiettile di {A} trova {V}: muore sul colpo. ¦ In pieno petto, {in_p2}.",
    "{V} muore per un colpo di {A}. ¦ Partito {da_p}. Nessun rimorso, solo un po' di fumo.",
    "{V} cade e muore: {A} abbassa la pistola. ¦ Lontano, secco, definitivo."
  ],
  "attacca|lont=1|o=pistola|e=uccide|tono=leggero": [
    "Il colpo di {A} fa «poc»: {V} finisce fuori. ¦ Sul sedere, {in_p2}: {V} salta e strilla.",
    "{A} spara e {V} è fuori gioco. ¦ Da lontano, {in_p2}: una caduta da applauso. Barella, tè caldo.",
    "{A} spara e manda {V} fuori dall'Arena. ¦ Un proiettile col fiocco: finisce in orbita."
  ],
  "attacca|lont=1|p=vetta|e=uccide": [
    "Dalla Vetta {A} elimina {V} {col_o}. ¦ Si vede tutta l'Arena, e {A} sceglie con calma.",
    "{A} elimina {V} {in_p2} {col_o}. ¦ Dalla Vetta {V} sembra una formica.",
    "{A} vede {V} e {V:lo/la} elimina {col_o}. ¦ Il panorama della Vetta ha un vantaggio, e {A} non si scomoda.",
    "{A} colpisce {V} {col_o} dall'alto: è fuori. ¦ Dall'alto della Vetta non ha fretta."
  ],
  "attacca|t=notte|sorp=1|e=ferisce": [
    "{A} colpisce {V} nel buio: scappa ferit{V:o/a}. ¦ Sveglia e ginnastica in un colpo solo.",
    "{A} colpisce {V} nel sonno: scappa ferit{V:o/a}. ¦ Si alza di scatto e corre: il risveglio più rapido dell'Arena.",
    "{V} si sveglia con una ferita e scappa da {A}. ¦ Un solo pensiero: {A}. Cerca un posto dove pensarci meglio.",
    "{A} sbaglia di poco: {V} si sveglia ferit{V:o/a}. ¦ Zero stelle per il servizio sveglia."
  ],
  "attacca|t=notte|sorp=1|e=respinge": [
    "{V} accoglie {A} con un calcio: ferit{A:o/a}. ¦ {V} era svegli{V:o/a}.",
    "{V} sorprende {A} con un pugno al fianco. ¦ L'agguato finisce e {A} rivede il piano.",
    "{V} finge di dormire e ferisce {A}. ¦ {A} ci casca: il colpo {A:gli/le} toglie il fiato.",
    "{A} inciampa su {V} e si prende un livido. ¦ Attacco furtivo: durata un tonfo."
  ],
  "attacca|t=notte|sorp=1|e=scappa": [
    "Un rametto si spezza: {V} scappa da {A}. ¦ {V} si sveglia e sparisce nel buio.",
    "{V} scatta via prima che {A} faccia un gesto. ¦ Che gambe svelte.",
    "{V} vede l'ombra di {A} e scappa illes{V:o/a}. ¦ Era proprio sopra il sacco a pelo, nel buio.",
    "{A} colpisce il giaciglio vuoto: {V} è lontan{V:o/a}. ¦ Con il fiato in gola."
  ],
  "attacca|t=notte|sorp=1|e=uccide": [
    "{A} sorprende {V} nel buio: {V} è fuori. ¦ {A} è solo un'ombra in più, {V} non fa domande.",
    "{A} trova {V} dal russare: è fuori dai giochi. ¦ Russare è il miglior navigatore della notte.",
    "{V} dormiva: {A} {V:lo/la} elimina nel sonno. ¦ Con un orecchio solo aperto: non è bastato.",
    "{A} aspetta tra due respiri e {V} è fuori.",
    "{V} dorme profondamente e {A} {V:lo/la} manda fuori. ¦ L'istinto di sopravvivenza era in ferie. {A} ringrazia.",
    "{A} sfrutta il buio come un mantello: {V} è fuori. ¦ Quando {V} apre gli occhi, è già finita.",
    "{A} elimina {V} senza fare rumore. ¦ Una notte tranquilla per tutti, tranne che per {V}.",
    "{A} manda {V} fuori dai giochi in punta di piedi. ¦ {V} dorme con un sorriso e {A} non vuole rovinar{V:gli/le} il sogno.",
    "{A} arriva di notte: {V} è fuori dai giochi. ¦ Una sola mossa, accanto al sacco a pelo.",
    "{V} sente un fruscio: era {A}. {V} è fuori.",
    "{A} elimina {V} sotto le stelle. ¦ Le stelle non dicono niente: {A} ha scelto bene il pubblico.",
    "{A} elimina {V} senza farsi sentire. ¦ {A} si è allenat{A:o/a} a non respirare forte. {V} non sentirà altro."
  ],
  "attacca|t=notte|sorp=1|e=uccide|tono=crudo": [
    "{A} colpisce {col_o}: {V} muore nel sonno. ¦ Senza sapere di aver perso. Almeno non rosicherà.",
    "{A} colpisce {V} nel sonno: {V} muore. ¦ Sul più bello del sogno: stava vincendo l'Arena.",
    "{A} trova {V} addormentat{V:o/a} e colpisce: muore. ¦ Ora è l'unic{V:o/a} sfidante che riposa davvero.",
    "Nel buio il colpo di {A} non fa rumore: {V} muore. ¦ {V} neppure.",
    "{A} si china su {V} e colpisce: muore. ¦ Non dovrà più puntare la sveglia.",
    "Un colpo di {A} nel buio: {V} muore. ¦ Stanotte la campana suona per {V}, che non ha fatto in tempo a offendersi."
  ],
  "bestie|e=ferisce": [
    "{A} scappa dalle bestie con un graffio sul braccio. ¦ Il cuore batte in gola, ma è ancora in gara.",
    "Un morso alla gamba e {A} scappa, zoppicando. ¦ Uno strattone, una corsa folle.",
    "{A} sfonda il cerchio delle bestie: ne esce malconci{A:o/a}. ¦ Tutto merito di una spallata.",
    "{A} perde una scarpa, la maglia e un po' di pelle. ¦ Le bestie si accontentano della scarpa.",
    "{A} si difende col bastone finché le bestie si stancano. ¦ Resta in piedi, con più lividi che fiato.",
    "{A} sale su un masso: una zampata {A:lo/la} prende di striscio. ¦ Di striscio si sopravvive.",
    "{A} urla e le bestie si fermano: scappa, ma non intatt{A:o/a}. ¦ Un secondo di silenzio: è bastato.",
    "Le bestie se ne vanno e {A} si medica i graffi. ¦ Uno, due, tre, e poi il silenzio.",
    "{A} rotola giù per un pendio e sfugge alle bestie. ¦ Non era morbido per niente.",
    "Le bestie mordono lo zaino di {A}: una botta al fianco. ¦ Quasi una fortuna: se la cava così.",
    "{A} fa scudo con una pietra: solo una zampata. ¦ Brucia, ma è viv{A:o/a} e in gara.",
    "Le bestie inseguono {A} a lungo: ferit{A:o/a}, ma c'è. ¦ Stanc{A:o/a}, ma in piedi."
  ],
  "bestie|e=ferisce|p=bosco": [
    "I cani mordono {A} a una gamba: si salva ferit{A:o/a}. ¦ Un ramo li tiene a bada, e ora {A} ha più rispetto per i cani.",
    "{A} scappa dai cani selvatici: si salva ferit{A:o/a}. ¦ Non li chiamerà mai più «cagnolini».",
    "Un cane stringe il polpaccio di {A}, che lo scrolla via. ¦ Ferit{A:o/a}, ma ancora in piedi.",
    "{A} sale su un albero, ferit{A:o/a}, e il branco resta sotto. ¦ Ha un braccio da medicare e molta pazienza."
  ],
  "bestie|e=ferisce|p=grotte": [
    "Un'ala di pipistrello taglia {A} sul braccio: ferit{A:o/a}. ¦ Con una scusa originale per la cicatrice.",
    "{A} si butta a terra e i pipistrelli passano: ferit{A:o/a}. ¦ Ne esce con la spalla graffiata e una passione per il pavimento.",
    "Un pipistrello morde {A} al polso: scappa ferit{A:o/a}. ¦ Il pipistrello {A:lo/la} molla subito: non era di suo gusto.",
    "{A} urla e i pipistrelli scappano: ferit{A:o/a}, ma salv{A:o/a}. ¦ A volte il fiato serve più dell'arma."
  ],
  "bestie|e=ferisce|p=lago": [
    "Un'anguilla sfiora {A}: una scossa, risale ferit{A:o/a}. ¦ Con i capelli dritti.",
    "{A} sfugge alle anguille: ferit{A:o/a}, ma viv{A:o/a}. ¦ Ci lascia un po' di pelle.",
    "Una scarica scuote {A} nel Lago: esce dall'acqua ferit{A:o/a}.",
    "Un'anguilla pizzica {A}: se la cava con una ferita. ¦ Le altre {A:lo/la} mancano per un soffio."
  ],
  "bestie|e=ferisce|p=palude": [
    "Due bestie viscide attaccano {A}: si salva ferit{A:o/a}. ¦ Le stacca con un grido, e resta viscid{A:o/a}.",
    "{A} esce dal fango con le ventose addosso: ferit{A:o/a}. ¦ Con un'espressione da film dell'orrore, ma fuori pericolo.",
    "Una bestia morde {A} alla caviglia: si libera, ferit{A:o/a}.",
    "{A} semina le bestie viscide: ferit{A:o/a}, ma viv{A:o/a}."
  ],
  "bestie|e=ferisce|p=relitto": [
    "Un granchio afferra {A} al piede: si salva ferit{A:o/a}. ¦ Zoppicante.",
    "Una chela sfiora la caviglia di {A}: ferit{A:o/a} ma liber{A:o/a}. ¦ Accerchiat{A:o/a} dai granchi giganti, salta su una cassa.",
    "{A} scappa sulla sabbia dai granchi: un graffio. ¦ Avanzano di lato, ma ce la fa.",
    "Una chela si chiude sul braccio di {A}: scappa ferit{A:o/a}. ¦ Urla e ritrova le forze."
  ],
  "bestie|e=ferisce|p=rovine": [
    "Le scimmie lanciano sassi: {A} si ripara, ferit{A:o/a}. ¦ Hanno un braccio da campioni.",
    "{A} perde cappello e scarpa tra le scimmie: ferit{A:o/a}. ¦ Perde anche un po' di dignità, ma resta in piedi.",
    "Una scimmia tira i capelli di {A}: fugge ferit{A:o/a}. ¦ Si libera, e resta spettinat{A:o/a}.",
    "{A} si rifugia in una cantina: solo un graffio. ¦ Le scimmie restano fuori a fare confusione: è l'unic{A:o/a} con un tetto."
  ],
  "bestie|e=ferisce|p=vetta": [
    "I corvi beccano {A} su braccia e testa: si salva ferit{A:o/a}. ¦ {A:lo/la} lasciano andare, spennacchiat{A:o/a}.",
    "{A} si butta tra le rocce: i corvi beccano il vuoto. ¦ Un graffio: la parte peggiore è l'orgoglio.",
    "Un corvo strappa i capelli a {A}: scappa ferit{A:o/a}. ¦ Il corvo vince il premio.",
    "{A} scaccia lo stormo: un graffio sul braccio. ¦ Ora ha una storia migliore dei fatti."
  ],
  "bestie|e=ferisce|p=vulc": [
    "Le formiche pungono {A}: si salva bruciacchiat{A:o/a}. ¦ Formiche di fuoco: {A} balla, urla e le scrolla via.",
    "{A} calpesta un formicaio e scappa tra le rocce calde. ¦ Con la pelle in fiamme e il cuore pure.",
    "{A} sfugge alle formiche di fuoco: ferit{A:o/a}, ma in gara. ¦ Qualche morso di troppo.",
    "Le formiche di fuoco assaggiano {A}: corre via ferit{A:o/a}. ¦ Poi cambiano idea."
  ],
  "bestie|e=uccide": [
    "Le bestie puntano dritte su {A}: la sua corsa è finita. ¦ Arrivano tutte insieme.",
    "{A} sente dieci versi: le bestie {A:lo/la} mettono fuori. ¦ Non c'è nemmeno il tempo di contarli.",
    "Le bestie non ci cascano: {A} finisce fuori. ¦ Il trucco: fingersi svenut{A:o/a}.",
    "{A} salta tra le rocce, ma le bestie arrivano: è fuori. ¦ Al terzo salto sono già lì.",
    "{A} agita le braccia, le bestie attaccano: è fuori. ¦ Voleva sembrare più {A:grosso/grossa}: le bestie lo prendono come un invito.",
    "Le bestie circondano {A} in silenzio: è fuori.",
    "{A} cade dal ramo tra le bestie: è fuori. ¦ Aveva scelto il ramo peggiore: le bestie aspettavano proprio quello.",
    "{A} lancia tutto alle bestie: non basta, è fuori. ¦ Comprese le briciole che aveva in tasca.",
    "{A} crede di avercela fatta: fine dei giochi. ¦ Poi si gira, e le bestie sono di più.",
    "{A} trova il riparo occupato dalle bestie: è fuori. ¦ Non fa in tempo a cambiare idea.",
    "Le bestie sono più veloci di {A}: è fuori. ¦ Oggi le gambe non c'erano: la campana suonerà anche per {A}.",
    "{A} prova a parlare con le bestie: è fuori. ¦ Con calma, come si fa coi cani dei vicini. Non funziona."
  ],
  "bestie|e=uccide|p=bosco": [
    "I cani selvatici accerchiano {A}: è fuori. ¦ Tra gli alberi. Il Bosco è bellissimo, peccato per la compagnia.",
    "{A} prova a parlare ai cani selvatici: è fuori.",
    "I cani selvatici scelgono {A} come cena: è fuori. ¦ La sua partita finisce tra le foglie.",
    "I cani selvatici sono troppi per {A}: è fuori. ¦ {A} scopre che sono più numerosi, più veloci e più affamati."
  ],
  "bestie|e=uccide|p=bosco|tono=crudo": [
    "I cani selvatici saltano su {A}: finisce lì. ¦ Tutti insieme: è un attimo.",
    "Il branco si chiude su {A} nel Bosco: non si rialza. ¦ Quando si riapre, {A} è mort{A:o/a}."
  ],
  "bestie|e=uccide|p=grotte": [
    "I pipistrelli giganti calano su {A} nel buio: è fuori. ¦ Il silenzio che segue è tutto.",
    "{A} accende una luce: i pipistrelli {A:lo/la} mettono fuori. ¦ Erano giganti, e aspettavano proprio quella.",
    "Un vortice di ali si chiude su {A}: è eliminat{A:o/a}. ¦ Senza nemmeno capire cos'è stato.",
    "Un gran battere d'ali nelle Grotte e {A} è fuori. ¦ Poi tornano le gocce."
  ],
  "bestie|e=uccide|p=grotte|tono=crudo": [
    "I pipistrelli circondano {A} nel buio: è finita. ¦ Un grido, poi più nulla.",
    "Le ali nere avvolgono {A} nella grotta: è mort{A:o/a}. ¦ Prima di capire da dove vengono."
  ],
  "bestie|e=uccide|p=lago": [
    "Le anguille trascinano {A} sott'acqua: è fuori. ¦ Il Lago è rilassante, ma non per tutti.",
    "{A} si china a bere: le anguille {A:lo/la} mettono fuori.",
    "Una scossa, un tuffo: le anguille mettono fuori {A}. ¦ Un gorgoglio.",
    "Le anguille scaricano una scossa su {A}: è fuori. ¦ {A} si illumina come un albero di Natale."
  ],
  "bestie|e=uccide|p=lago|tono=crudo": [
    "Le anguille trascinano {A} giù: non riemerge, è fuori.",
    "Una scarica azzurra e {A} scompare nel Lago: è mort{A:o/a}."
  ],
  "bestie|e=uccide|p=palude": [
    "Le bestie viscide salgono su {A} nel fango: è fuori. ¦ Lente e inesorabili.",
    "{A} inciampa tra le bestie viscide: è fuori. ¦ Una figuraccia da manuale, e anche l'ultima.",
    "Le ventose giganti si prendono {A}: è fuori. ¦ La Palude ringrazia.",
    "Il fango blocca {A}, le bestie {A:lo/la} mettono fuori gioco."
  ],
  "bestie|e=uccide|p=palude|tono=crudo": [
    "Le sanguisughe giganti ricoprono {A} nel fango: è mort{A:o/a}.",
    "Le sanguisughe coprono {A}: la Palude {A:lo/la} inghiotte."
  ],
  "bestie|e=uccide|p=relitto": [
    "I granchi accerchiano {A} tra le casse: è fuori. ¦ Chele in alto.",
    "{A} scappa di lato come i granchi giganti: è fuori. ¦ Loro sono più bravi.",
    "Una chela, due chele: {A} è fuori dalla partita. ¦ I granchi giganti sono contenti.",
    "I granchi giganti scelgono {A}: è fuori gioco. ¦ Per festeggiare sulla spiaggia."
  ],
  "bestie|e=uccide|p=relitto|tono=crudo": [
    "Le chele dei granchi si chiudono su {A}: è finita. ¦ Tutto in un istante.",
    "I granchi sommergono {A} sulla sabbia: muore sul colpo."
  ],
  "bestie|e=uccide|p=rovine": [
    "Le scimmie piovono su {A}: per {A} è finita. ¦ Dai muri, urlando di gioia.",
    "{A} si finge scimmia per mimetizzarsi: è fuori. ¦ Non funziona.",
    "Le scimmie delle Rovine battono {A}: è fuori gioco. ¦ Per numero e per dispetto.",
    "Un branco di scimmie si prende {A}: la partita è finita. ¦ Come un giocattolo nuovo."
  ],
  "bestie|e=uccide|p=rovine|tono=crudo": [
    "Le scimmie piombano su {A}: è finita. ¦ Non si muove più, in un fracasso di urla.",
    "Il branco di scimmie sommerge {A}: è finita. ¦ Tra le macerie."
  ],
  "bestie|e=uccide|p=vetta": [
    "{A} tratta con i corvi: è fuori dai giochi. ¦ I corvi della Vetta non accettano scambi.",
    "Lo stormo di corvi cala su {A}: è fuori. ¦ Sulla Vetta. Tanto cielo e nemmeno un posto dove scappare.",
    "{A} prova a spaventare i corvi: perde ed è fuori. ¦ Urlando più forte di loro.",
    "I corvi hanno la meglio su {A}: è fuori dai giochi. ¦ Sulla Vetta gracchiano soddisfatti."
  ],
  "bestie|e=uccide|p=vetta|tono=crudo": [
    "I corvi si avventano su {A}: non si rialza. ¦ In un nero turbine.",
    "I becchi fanno il lavoro: {A} muore sulla Vetta. ¦ In pochi secondi."
  ],
  "bestie|e=uccide|p=vulc": [
    "Formiche di fuoco su {A}: è fuori. ¦ In un baleno.",
    "Un mare di formiche di fuoco ricopre {A}: eliminat{A:o/a}. ¦ Non riesce nemmeno a cominciare a correre.",
    "Le formiche di fuoco battono {A}: fuori gioco. ¦ Tra le rocce calde vincono mille a uno.",
    "Le formiche di fuoco non fanno prigionieri: {A} è fuori. ¦ Il Vulcano chiude il conto."
  ],
  "bestie|e=uccide|p=vulc|tono=crudo": [
    "Le formiche di fuoco coprono {A}: un urlo e muore.",
    "Il suolo del Vulcano si fa rosso: {A} muore sepolt{A:o/a}."
  ],
  "bestie|e=uccide|tono=crudo": [
    "Le bestie trascinano via {A}: è finita. ¦ Un urlo, poi niente.",
    "{A} cade e le bestie {A:gli/le} sono sopra: non si rialza più.",
    "Il branco non lascia scampo e {A} muore.",
    "{A} si difende, ma le bestie sono troppe: è finita. ¦ Di {A} resta solo uno zaino strappato.",
    "Le bestie finiscono {A} in pochi secondi: è fuori. ¦ Un morso, poi un altro.",
    "Le bestie sbranano {A}: è finita. ¦ Gli altri, da lontano, sentono tutto."
  ],
  "beve": [
    "{A} beve a lunghe sorsate. ¦ Si sente di nuovo una persona. In un'Arena, ma meglio di niente.",
    "{A} beve a mani giunte e sorride. ¦ La sete se n'è andata, il resto dei problemi no.",
    "{A} beve chiudendo gli occhi e dimentica tutto. ¦ Quando li riapre, è tutto ancora lì: purtroppo.",
    "{A} beve piano, guardandosi intorno a ogni sorso. ¦ Chi beve si distrae, e chi si distrae diventa un'occasione.",
    "{A} beve a lungo e si asciuga la bocca con la manica. ¦ L'ultima buona maniera prima della prossima lite.",
    "{A} beve come per recuperare un anno di sete. ¦ Poi si ferma, ride e riprova: nessuno controlla il conto.",
    "{A} si sciacqua la faccia e beve. ¦ Per un secondo sembra in gita. Poi ricorda che la gita ha un pubblico.",
    "{A} alza le mani a coppa e beve come a un brindisi. ¦ Alla salute di {A}: unic{A:o/a} invitat{A:o/a}, per ora.",
    "{A} beve e conta i sorsi come un tesoriere. ¦ Ne trova sempre uno in più. Si perdona: è acqua gratis.",
    "{A} beve senza rumore e senza fretta. ¦ E pensa a una cucina con le piastrelle a quadretti.",
    "{A} beve a piccoli sorsi, trattenendo il fiato. ¦ Se ne accorge solo dopo: qui pure bere diventa un'attività a rischio.",
    "{A} beve e riparte come se avesse cambiato corpo. ¦ Purtroppo il corpo è lo stesso, e ha gli stessi nemici."
  ],
  "beve|p=bosco": [
    "{A} beve al ruscello nel Bosco con le mani a coppa. ¦ L'acqua sa di muschio: per l'Arena è già un'ottima recensione.",
    "Nel Bosco {A} beve al ruscello e ascolta il mormorio. ¦ Poi ricorda che il mormorio potrebbe coprire dei passi.",
    "{A} si accovaccia accanto al ruscello e beve. ¦ Uno scoiattolo {A:lo/la} fissa con aria di rimprovero.",
    "{A} trova un ruscello nel Bosco e beve. ¦ Si bagna la fronte."
  ],
  "beve|p=grotte": [
    "{A} beve una a una le gocce che cadono nelle Grotte. ¦ È la bevuta più lenta dell'Arena, ma nessuno gliela ruba.",
    "{A} succhia un filo d'acqua dal muro delle Grotte. ¦ Mai stat{A:o/a} così vicin{A:o/a} a baciare una roccia, e per un buon motivo.",
    "{A} si ferma a bere nelle Grotte. ¦ Il gocciolio è l'unico rumore che non minaccia nessuno.",
    "{A} beve la pozza minuscola delle Grotte. ¦ Fino all'ultima goccia: era l'acqua di tutti, e se ne accorge solo dopo."
  ],
  "beve|p=lago": [
    "{A} beve al Lago. ¦ Nel riflesso si vede com'è ridott{A:o/a}. Almeno l'acqua non fa commenti.",
    "{A} beve dal Lago e si bagna la nuca. ¦ L'acqua è fresca e limpida: sospira di piacere.",
    "{A} beve dal Lago e un pesce si avvicina a guardare. ¦ Un attimo di imbarazzo reciproco.",
    "{A} beve al Lago e si concede un minuto di calma. ¦ Intanto fa scorrere l'acqua tra le dita.",
    "{A} beve al Lago con le ginocchia nel fango. ¦ I pantaloni sono rovinati: dettaglio che pesa poco, nel bilancio generale."
  ],
  "beve|p=palude": [
    "{A} beve a denti stretti l'acqua della Palude. ¦ La meno torbida. Verdetto: meglio di niente, ma di poco.",
    "{A} beve nella Palude senza guardare dentro. ¦ Il bicchiere sono le sue mani, ma il principio vale.",
    "{A} beve nella Palude con una smorfia. ¦ L'acqua ha un sapore che non si può dire in diretta.",
    "Tra le canne {A} beve guardando altrove. ¦ Se non vede cosa c'è nell'acqua, nell'acqua non c'è niente: logica da Palude."
  ],
  "borraccia": [
    "{A} beve e scuote la borraccia vuota. ¦ Vicino all'orecchio, sperando in un'eco di acqua. C'è solo l'eco.",
    "{A} beve e la borraccia è vuota. ¦ Ne fissa il fondo, convint{A:o/a} che sia solo questione di pazienza.",
    "{A} vuota la borraccia con un sospiro e la richiude. ¦ Per abitudine, anche se non c'è più niente dentro.",
    "{A} lecca l'ultima goccia della borraccia. ¦ La raccoglie con la lingua e fa finta di non essere stat{A:o/a} vist{A:o/a}.",
    "{A} svuota la borraccia e la scrolla due volte. ¦ Per scrupolo. La seconda è già puro ottimismo.",
    "{A} beve dalla borraccia fino all'ultima goccia. ¦ Poi la tiene stretta, come un portafortuna.",
    "{A} beve l'ultimo sorso e rovescia la borraccia: vuota. ¦ Da adesso la sete è la sua compagna di squadra.",
    "{A} ripone la borraccia vuota e cerca acqua. ¦ Promette di trovarla. È un impegno solenne, e senza garanzie."
  ],
  "caccia": [
    "{A} divide bacche e funghi in due pile. ¦ «Mangiabili» e «forse mangiabili». La seconda cresce a vista d'occhio.",
    "{A} trova nel Bosco un cespuglio di more. ¦ Se le mangia quasi tutte prima di decidere cosa conservare.",
    "{A} segue un coniglio e poi lo lascia andare. ¦ Lo perde, lo ritrova e alla fine è troppo tenero.",
    "{A} esce dal Bosco con le mani piene di cibo. ¦ Il pubblico approva: ha appena fatto la spesa senza carrello.",
    "{A} insegue un fagiano ma ottiene solo funghi. ¦ Più una bella scivolata.",
    "{A} raccoglie nel Bosco una radice, bacche e un fungo. ¦ Sembra tutto commestibile: spesa fatta.",
    "{A} scuote un ramo e cade con una pioggia di mele. ¦ Selvatiche, ma sempre mele.",
    "{A} si perde in un cespuglio di lamponi nel Bosco. ¦ Ne esce ross{A:o/a} fino alle orecchie."
  ],
  "colore": [
    "{A} prova a fischiare. ¦ Esce solo aria, ma riprova con la faccia di chi ha appena inventato la musica.",
    "{A} confida i suoi piani a un sasso a forma di patata. ¦ Il sasso non commenta: già meglio di certi consiglieri.",
    "{A} si intreccia una corona di foglie e la indossa. ¦ Con la serietà di una cerimonia ufficiale.",
    "{A} si allena a fare le facce cattive. ¦ Quella da lupo è venuta bene, quella da gatto offeso è un capolavoro.",
    "{A} si convince che una nuvola {A:lo/la} stia seguendo. ¦ Poi si accorge che la nuvola ha ragione.",
    "{A} dà un nome al proprio stivale. ¦ Ora gli stivali sono due, e litigano.",
    "{A} conta fino a cento e si distrae a settantadue. ¦ Ricomincia da capo, fier{A:o/a} del metodo.",
    "{A} prova un inchino davanti a un cespuglio. ¦ Il cespuglio rimane impassibile, e questo ferisce {A} più di una lancia.",
    "{A} ripassa a voce alta un discorso di vittoria. ¦ Per scaramanzia, salta la parte dei ringraziamenti.",
    "{A} strofina due legnetti per fare il fuoco. ¦ Ne esce un applauso a se stess{A:o/a} e nient'altro.",
    "{A} rotola giù per una piccola discesa senza motivo. ¦ Si rialza, si spolvera e finge che fosse tutto previsto.",
    "{A} cerca di ricordare la canzone che aveva in testa. ¦ Ricorda solo il ritornello, e lo ripete finché non lo odia.",
    "{A} fa il verso a un uccello. ¦ L'uccello risponde con un verso peggiore, e la gara è aperta.",
    "{A} osserva una formica che porta un sasso enorme. ¦ Decide di prenderla come esempio di vita.",
    "{A} si specchia in una pozzanghera e si dà un cinque. ¦ Un cinque un po' bagnato, ma sentito.",
    "{A} prova la camminata sicura di chi ha già vinto. ¦ Dopo tre passi inciampa, e la camminata torna normale.",
    "{A} sistema i sassi in fila per grandezza. ¦ Quando ha finito, li rimette a caso: a {A} piaceva di più prima.",
    "{A} inventa una danza della vittoria. ¦ Non ha vinto niente, ma meglio farsi trovare pront{A:o/a}.",
    "{A} lancia un sasso il più lontano possibile. ¦ Lo guarda atterrare con l'aria soddisfatta di {A:un campione olimpico/una campionessa olimpica}.",
    "{A} sussurra «adesso o mai più» a un fungo. ¦ Il fungo, saggio, non risponde.",
    "{A} pensa al pranzo preferito, con l'acquolina in bocca. ¦ Con tanto dettaglio. Poi smette di pensarci, per rispetto.",
    "{A} sbadiglia così forte da spaventarsi.",
    "{A} cerca di capire se quell'ombra ha fatto rumore. ¦ Alla fine era il suo stomaco.",
    "{A} ripete il proprio nome al contrario. ¦ Suona malissimo, ma ormai a {A} piace.",
    "{A} prova a camminare solo sulle linee delle pietre. ¦ Perché sennò perde, anche se nessuno sa cosa.",
    "{A} prende la rincorsa per saltare una pozza minuscola. ¦ Salta, atterra e si inchina al pubblico che non c'è.",
    "{A} si convince di aver capito il segreto dell'Arena. ¦ Cinque minuti dopo ha cambiato idea, tre volte.",
    "{A} infila un filo d'erba tra i denti. ¦ Fa il misterioso: ci riesce, a parte la smorfia per il sapore.",
    "{A} si gratta il naso e poi lo guarda male. ¦ Come se fosse colpa sua.",
    "{A} organizza un matrimonio con trentadue invitati. ¦ Mentalmente. Non sa nemmeno chi sposa.",
    "{A} fa un nodo a un bastoncino per allenarsi. ¦ Poi lo scioglie e se ne vergogna un pochino.",
    "{A} sente un rumore e si mette in posa da eroe. ¦ Scopre che era una foglia. Si toglie la posa con classe.",
    "{A} decide per mezz'ora da che parte guardare. ¦ Alla fine sceglie sinistra, per principio.",
    "{A} racconta una barzelletta a un tronco. ¦ Aspetta la risata, poi spiega la battuta, e ride per tutti e due.",
    "{A} prova a reggersi su una gamba sola per un minuto. ¦ Dopo quaranta secondi il record è suo e di nessun altro.",
    "{A} dà il benvenuto a una lumaca sul proprio piede. ¦ Per educazione, resta fer{A:mo/ma} finché non se ne va.",
    "{A} si ripete «ce la posso fare» davanti a una discesa. ¦ In fondo innocua. Ce la fa.",
    "{A} tira a indovinare quante pietre ci sono lì intorno. ¦ Sbaglia di brutto, ma la sicurezza è tutta da applaudire.",
    "{A} si siede a gambe incrociate e prova a meditare. ¦ Dura quattro secondi, poi si ricorda di avere fame.",
    "{A} sceglie il sasso più bello e lo adotta. ¦ Finché dura, ha compagnia."
  ],
  "colore|ferito=1": [
    "{A} zoppica, ma con grande convinzione. ¦ Sembra una nuova andatura alla moda.",
    "{A} stringe i denti e si dice che è solo un graffio. ¦ Il graffio non è d'accordo, ma è maleducato a dirlo.",
    "{A} cerca una posizione comoda da ferit{A:o/a}. ¦ Non c'è, ma prova tutte e dodici quelle che ha in mente.",
    "{A} si lamenta a mezza voce con un sasso.",
    "{A} si siede con calma, ferit{A:o/a}, e non si rialza. ¦ È un piano: restare lì finché il dolore non cambia idea.",
    "{A} fa sei passi dritt{A:o/a}, poi si appoggia a un masso. ¦ Finge di averlo deciso.",
    "{A} si promette di non dire «ahi» per un'ora. ¦ Lo dice dopo undici minuti, ma è un ottimo tempo per {A:un/una} principiante.",
    "{A} si guarda la ferita e le dice di guarire in fretta. ¦ La ferita, per ora, non risponde.",
    "{A} prova a sembrare minaccios{A:o/a}, ma zoppica. ¦ Ha l'aria {A:del cattivo/della cattiva} al terzo atto: {A:quello/quella} che sta per perdere.",
    "{A} fa tre respiri profondi per calmare il dolore. ¦ Al terzo scopre che anche respirare fa male: ottimo, un'altra cosa da evitare.",
    "{A} racconta a se stess{A:o/a} che i veri eroi si rialzano. ¦ Intanto, per sicurezza, resta a sedere.",
    "{A} canta per distrarsi dal dolore.",
    "{A} si trascina in un angolo e lo elegge ufficio. ¦ Orari di ricevimento: mai. L'unico cliente è il dolore.",
    "{A} si ripete che un po' di dolore tiene svegli. ¦ È vero, e infatti non si addormenta, nemmeno volendo.",
    "{A} fa la lista dei guai: ferita, sfidanti, Arena. ¦ La ferita almeno è già arrivata."
  ],
  "colore|p=bosco": [
    "Nel Bosco {A} abbraccia un tronco e si sente robust{A:o/a}. ¦ Dura finché non scopre un nido.",
    "{A} imita il canto di un uccello. ¦ Riceve in cambio uno sguardo di profondo disprezzo da un ramo.",
    "{A} cerca di non far rumore sulle foglie secche. ¦ Il risultato è un crepitio che sembra un applauso.",
    "{A} ascolta il ruscello e prova a rispondergli in rima. ¦ Il ruscello è più veloce."
  ],
  "colore|p=forz": [
    "{A} gira attorno al Forziere con le mani in tasca. ¦ Chi ci mette le mani, di solito, ci lascia il posto in classifica.",
    "Al Forziere {A} fa un passo avanti e due indietro. ¦ Da fuori sembra una danza; da dentro, una trattativa con la paura.",
    "{A} immagina cosa c'è al Forziere: un'arma o del cibo. ¦ O un biglietto con scritto «torna a casa». Nessuno l'ha mai trovato.",
    "{A} si siede vicino al Forziere e fa la guardia. ¦ Nessuno l'ha chiesto, e il ruolo ha uno svantaggio: tutti sanno dove trovarl{A:o/a}."
  ],
  "colore|p=grotte": [
    "{A} trova un momento di pace nelle Grotte. ¦ In Arena la pace è un coupon: vale poco e scade presto.",
    "{A} sente una goccia nel buio e comincia a contarle. ¦ A venti scopre che sono venti e basta.",
    "{A} fa un verso strano per sentirne l'eco. ¦ Poi si accorge che l'eco è migliore del verso.",
    "{A} e una stalattite si fissano a vicenda. ¦ Per un po' nessuno cede."
  ],
  "colore|p=lago": [
    "Al Lago {A} fa rimbalzare un sasso: due volte. ¦ Per {A:lui/lei} è già una vittoria storica.",
    "{A} si specchia nell'acqua e si trova un po' cambiat{A:o/a}. ¦ Decide che è il riflesso a dover migliorare.",
    "Un pesce salta fuori dall'acqua e {A} applaude. ¦ Poi nota che il pesce si è girato a guardar{A:lo/la}. Cala un silenzio imbarazzato.",
    "{A} bagna un piede nel Lago e guarda i cerchi. ¦ Il pesce là sotto non ha ancora capito di essere nel menu."
  ],
  "colore|p=palude": [
    "Nella Palude {A} cerca un posto asciutto e si siede. ¦ Era il dorso di una tartaruga.",
    "Una canna si muove, {A} si gira di scatto: è il vento. ¦ Nella Palude ormai ha paura anche dell'aria.",
    "{A} sente un gorgoglio nel fango e risponde. ¦ Con un gorgoglio suo. Il fango, evidentemente, si sente sfidato.",
    "{A} prova a camminare nella Palude senza sprofondare. ¦ Il fango non è d'accordo e si prende una scarpa."
  ],
  "colore|p=relitto": [
    "Sul Relitto {A} sale su un'asse e fa il capitano. ¦ Gli ordini sono urlati a un gabbiano, che fa finta di niente.",
    "Il legno scricchiola e {A} risponde «aye aye». ¦ Per prudenza. La nave, forse, apprezza.",
    "{A} si mette a prua del Relitto e guarda il largo. ¦ Naviga di fantasia: l'unica rotta senza sfidanti.",
    "{A} prova a girare il timone arrugginito. ¦ Non gira, ma {A} si sente comunque al comando."
  ],
  "colore|p=rovine": [
    "Tra le Rovine {A} bussa a una porta che non c'è più. ¦ Aspetta una risposta con grande cortesia.",
    "{A} si siede su un muretto crollato e osserva le Rovine. ¦ È convint{A:o/a} di essere il nuovo proprietario.",
    "{A} legge una vecchia scritta sul muro e annuisce. ¦ Non capisce nulla, ma con grande autorevolezza.",
    "{A} scopre un'eco curiosa tra due muri. ¦ Ci passa un po' di tempo a litigare con se stess{A:o/a}."
  ],
  "colore|p=vetta": [
    "Dalla Vetta {A} ammira l'Arena e la trova splendida. ¦ Peccato per gli abitanti.",
    "{A} grida il proprio nome verso la valle. ¦ L'eco lo ripete, un po' storpiato, e a {A:lui/lei} piace di più.",
    "Sulla Vetta {A} prova una posa da conquistatore. ¦ La roccia è scivolosa, quindi la posa dura il tempo di un respiro.",
    "{A} lancia un sassolino dalla Vetta e lo ascolta. ¦ Da qui, una discussione finirebbe in modo molto breve."
  ],
  "colore|p=vulc": [
    "{A} si siede su una roccia tiepida, ottimo termosifone. ¦ Dopo poco la rivaluta.",
    "Sul Vulcano {A} soffia su una pietra calda. ¦ Per raffreddarla. Non cambia niente, ma è molto concentrat{A:o/a}.",
    "{A} osserva il fumo salire e prova a leggerci il futuro. ¦ Dice «si fa nuvoloso» e lo chiama previsione.",
    "{A} lancia un sasso in una crepa e aspetta il rumore. ¦ Il Vulcano sbuffa, che sembra una risposta educata."
  ],
  "colore|sete=1": [
    "{A} ha una sete tale che guarda gli altri come borracce. ¦ Borracce con le gambe.",
    "{A} sogna un bicchiere d'acqua con tanto di cannuccia. ¦ La cannuccia è esagerata, ma ci tiene.",
    "{A} ha la lingua così secca da non poter più insultare. ¦ Per l'Arena è l'unica buona notizia.",
    "{A} scambia una pietra lucida per una goccia gigante. ¦ Dopo averla toccata, ritira la candidatura.",
    "{A} elenca tutto ciò che berrebbe volentieri. ¦ Verso la fine ci finiscono pure le lacrime di un coccodrillo.",
    "{A} sente il rumore di un ruscello. ¦ È il proprio orecchio che si diverte.",
    "{A} prova a sputare per vedere se c'è ancora qualcosa. ¦ C'è un po' di vergogna, per il resto no.",
    "{A} smette di parlare per risparmiare saliva. ¦ Il primo risparmio della sua vita, e arriva proprio ora.",
    "{A} chiede a una nuvola se ha intenzione di piovere. ¦ Con garbo. La nuvola fa finta di non sentire.",
    "{A} immagina una vasca di limonata. ¦ Poi ricorda dove si trova e toglie anche il limone.",
    "{A} cerca una goccia in ogni tasca, di nuovo. ¦ Non è speranza: è che le altre idee sono finite.",
    "{A} si ripete «non pensare all'acqua». ¦ Naturalmente, non pensa ad altro."
  ],
  "colore|solo=0": [
    "Nell'alleanza si litiga sulla guardia, e {A} si offre. ¦ Guardare gli altri per tutto il turno è un'occasione imperdibile.",
    "{A} racconta il suo giorno più bello all'alleanza. ¦ Tutti ascoltano in silenzio, intenti a calcolare chi tradirà per primo.",
    "{A} e gli alleati si dividono un sasso come un tesoro. ¦ Teatro puro.",
    "{A} propone di dividere il cibo in parti uguali. ¦ L'alleanza approva e intanto controlla chi ha la mano più vicina all'arma.",
    "{A} propone un segnale segreto: alzare la mano. ¦ Lo vede anche il pericolo.",
    "{A} propone un grido di battaglia: bocciato. ¦ Gridare è un ottimo modo per farsi trovare.",
    "{A} e gli alleati giocano a indovinare il meteo. ¦ Perdono tutti, il che è un modo di restare uniti.",
    "{A} cede il posto più comodo agli alleati e se ne pente. ¦ Sorride, però, per l'immagine.",
    "{A} giura fedeltà all'alleanza con la mano sul cuore. ¦ L'altra mano, per abitudine, resta in tasca.",
    "{A} fa notare agli alleati che nessuno ha detto grazie. ¦ Ricevono tutti un grazie collettivo, e si finisce lì."
  ],
  "colore|solo=1": [
    "{A} parla da sol{A:o/a} e a un certo punto si dà ragione. ¦ Con tanta convinzione.",
    "{A} fa amicizia con un sasso. ¦ Non tradisce, non attacca, non chiede la sua parte di cibo: l'alleato ideale.",
    "Da sol{A:o/a}, {A} fa tutte le facce che vuole. ¦ Quella di chi scopre un tesoro è la più riuscita.",
    "{A} si organizza una festa per sé: un sasso come torta. ¦ Un bastoncino come candelina.",
    "{A} calcola quanti giorni regge senza mangiare. ¦ Il risultato non piace, e allora rifà il conto con numeri più ottimisti.",
    "{A} saluta ad alta voce chiunque sia lì intorno. ¦ Nessuno risponde, e sembra una buona notizia.",
    "{A} sente un tonfo e dice ad alta voce «è un coniglio». ¦ Lo ripete per un po': a forza di dirlo, ci crede quasi.",
    "{A} pensa che gli altri siano già andati a casa. ¦ E che nessuno gliel'abbia detto.",
    "{A} controlla ogni minuto di essere ancora sol{A:o/a}. ¦ Lo è sempre: sollievo e tristezza si alternano, il sollievo vince di poco.",
    "{A} improvvisa un monologo sul senso dell'Arena. ¦ Dura dodici secondi e finisce con «boh».",
    "{A} si siede e pensa a qualcosa di bello: un panino. ¦ Il secondo pensiero è un panino più grande.",
    "{A} fischietta per coraggio, poi smette a metà nota. ¦ Si ricorda che gli sfidanti hanno orecchie.",
    "{A} racconta a un albero i suoi problemi. ¦ L'albero, visto che non può scappare, ascolta con ammirevole pazienza.",
    "{A} conta i nemici vicini: zero. I lontani: tutti. ¦ Per ora la media è accettabile.",
    "{A} cerca un compagno di giochi e ripiega su una pigna. ¦ Giocano a nascondino. La pigna ci mette poco a farsi trovare."
  ],
  "colore|t=giorno": [
    "{A} nasconde la propria ombra dietro un sasso. ¦ Ci prova, e il sole osserva, divertito.",
    "{A} si mette la mano a visiera e guarda lontano. ¦ Non vede niente, ma lo fa con stile.",
    "{A} cerca un posto in cui l'ombra è più generosa. ¦ Il sole è alto: alla fine si accontenta della propria.",
    "{A} segue una farfalla con gli occhi. ¦ Vola dove vuole, senza guardarsi alle spalle: invidia pura.",
    "{A} gioca a scacciare le mosche con la mano. ¦ Le mosche vincono ai punti.",
    "{A} raccoglie un fiore e gli dice che è bellissimo. ¦ Poi lo posa, perché fa strano parlare con un fiore in mezzo a tutto questo.",
    "{A} sente il caldo e pensa a un gelato. ¦ Con un'intensità che dovrebbe essere vietata.",
    "{A} passa dieci minuti a guardare le nuvole. ¦ Ne trova una a forma di coniglio e, subito dopo, la stessa a forma di pentola.",
    "{A} chiude gli occhi un attimo e li riapre di scatto. ¦ Qui chi chiude gli occhi perde il posto in classifica.",
    "{A} proietta ombre con le dita sul terreno. ¦ Il cane viene benissimo, il resto è mistero."
  ],
  "colore|t=notte": [
    "{A} prova a contare le pecore. ¦ Ma ogni pecora ha la faccia di uno sfidante. Niente sonno stanotte.",
    "{A} dà un nome a ogni stella che riesce a vedere. ¦ Alla settima ha finito la fantasia e comincia con i nomi dei cugini.",
    "La luna sembra puntare proprio {A}. ¦ Per non sembrare scortese, {A} ricambia con un cenno della mano.",
    "{A} cerca di capire quale ombra è la sua. ¦ Dopo un po' si accorge di averne due e decide di non indagare.",
    "{A} sente un fruscio nel buio e decide che è un gufo. ¦ Non controlla: ai gufi si dà fiducia.",
    "{A} si addormenta in piedi e si sveglia di scatto. ¦ Dura un secondo. Giura di non aver mai chiuso gli occhi.",
    "{A} prova a contare gli sfidanti rimasti. ¦ Per non rovinarsi la notte, conta solo i simpatici: finisce subito.",
    "{A} saluta un cespuglio scambiandolo per un alleato. ¦ Il buio è così fitto. Il cespuglio non risponde, ma è gentile.",
    "{A} vede una stella cadente ed esprime un desiderio. ¦ Dimentica quale fosse.",
    "{A} si racconta una favola della buonanotte. ¦ Ma toglie il lieto fine: qui non è previsto.",
    "{A} ordina a occhi chiusi una cena a tre portate. ¦ Il locale è ottimo: manca solo il cibo.",
    "Si alza un vento freddo e {A} si abbraccia da sol{A:o/a}. ¦ Per stanotte le braccia sono una coperta.",
    "{A} sente il proprio stomaco brontolare nel silenzio. ¦ Per un attimo pensa che sia una bestia in agguato.",
    "{A} si chiede quale sia il premio dell'Arena. ¦ Risposta di mezzanotte: restare qui. Niente scontrino, niente reso.",
    "{A} fissa un punto buio finché non ci vede dei disegni. ¦ Ora ha una galleria d'arte personale.",
    "{A} si ripete a mezza voce di non fare rumore. ¦ Il rumore lo fa proprio dirlo.",
    "{A} cerca il carro e trova una padella. ¦ La costellazione di una padella: la tiene, è più utile.",
    "{A} sbadiglia e pensa al proprio letto, quello vero. ¦ Qui il letto è un sasso e la sveglia può essere uno sfidante.",
    "{A} sente un passo nel buio e si prepara al peggio. ¦ È il suo cuore. Ormai è nemico anche quello.",
    "{A} pensa alla campana della notte e si tocca. ¦ Dappertutto, per scaramanzia. Almeno è sicur{A:o/a} di esserci ancora."
  ],
  "cura": [
    "{A} apre il kit medico e si cura. ¦ Con la serietà di un primario: quel kit vale più di un'alleanza.",
    "{A} si cura con bende e disinfettante. ¦ Poi fa un inchino: il pubblico non sa se applaudire o scommettere sul prossimo guaio.",
    "{A} si cura da sol{A:o/a} e si guarda le mani, soddisfatt{A:o/a}. ¦ Medico, paziente e {A:unico/unica} a congratularsi.",
    "{A} si medica in fretta col kit. ¦ Meglio finire prima che qualcuno si chieda dove l'ha trovato.",
    "{A} si fascia come una mummia. ¦ Poi si accorge di aver fasciato un braccio che non ne aveva bisogno. Pazienza.",
    "{A} usa il kit medico e si sente invincibile. ¦ Il kit è fatto di garze, non di magia: il pubblico sorride.",
    "{A} si cura col kit medico. ¦ Per ora è l'oggetto più prezioso dell'Arena, e gli altri sfidanti lo sanno.",
    "{A} mette un cerotto qui, una fascia là e si medica. ¦ Per un momento si crede in corsia d'ospedale.",
    "{A} si cura col kit medico e il dolore sparisce. ¦ Restano gli altri sfidanti, che di solito il dolore lo portano loro.",
    "{A} si cura da capo a piedi. ¦ Finisce per sembrare una statua di bende, ma sta benissimo.",
    "{A} si cura col kit medico e torna in forma. ¦ Gli altri sfidanti, ancora ammaccati, {A:lo/la} trovano molto antipatic{A:o/a}.",
    "{A} sbaglia due volte la fasciatura e azzecca la terza. ¦ Il kit medico ne esce più provato {A:del/della} paziente.",
    "{A} si fascia con ordine maniacale e ammira il lavoro. ¦ Per fortuna gli altri sfidanti guardano altro.",
    "{A} si cura col kit medico e fischietta. ¦ Meglio abbassare la voce: stare bene è il modo più rapido per essere bersaglio.",
    "{A} mette in ordine bende e disinfettante e si cura. ¦ Ci sono sfidanti ovunque, ma l'ordine prima di tutto.",
    "{A} si cura col kit medico e respira a fondo. ¦ Nell'Arena, un'ora di salute è un'ora di vantaggio.",
    "{A} stringe l'ultimo nodo alla fascia e salta. ¦ Ottimo: ora può anche scappare più in fretta degli altri.",
    "{A} si cura col kit e smette di sentire male. ¦ Poi si ricorda dove si trova.",
    "{A} si cura con calma. ¦ Come se avesse un appuntamento. Ce l'ha: con la prossima botta.",
    "{A} si cura senza fretta, come in sala d'attesa. ¦ Qui però il prossimo paziente arriva senza appuntamento."
  ],
  "duello": [
    "{A} batte {V} {col_o}: {V} è fuori. ¦ Due sfidanti, nessun posto dove scappare: il Forziere ha un nome solo da ricordare.",
    "{A} {col_o} è più lest{A:o/a}: {V} è fuori. ¦ L'ultimo scontro dell'Arena dura pochi secondi.",
    "{A} scatta {col_o} e {V} esce di scena. ¦ Il pubblico trattiene il fiato mentre i due si girano intorno.",
    "Un colpo di {A} {col_o}: {V} è fuori. ¦ {A} e {V} si guardano: non serve altro.",
    "{A} {col_o} spegne l'ultima speranza di {V}. ¦ È il momento che tutti aspettavano.",
    "{A} {V:lo/la} elimina {col_o}, senza farsi convincere. ¦ {V} prova tutto: un bluff, una supplica in rima, perfino un inchino.",
    "{A} {col_o} vince il duello: {V} è fuori. ¦ Uno contro uno al centro dell'Arena: {V} esce a testa alta.",
    "{A} {col_o} chiude il conto con {V}. ¦ Tutti guardano: l'ultima porta si richiude.",
    "{V} è fuori, {A} resta in gioco. ¦ Hanno fatto tanta strada per arrivare qui: solo {A} ne farà ancora un po'.",
    "Terzo affondo di {A} {col_o}: {V} è fuori. ¦ Un affondo, una parata, un altro affondo: il terzo è quello buono.",
    "{A} {col_o} ha la meglio: {V} è fuori. ¦ La campana suona sul destino di {V}, e l'Arena ha il suo nome.",
    "{A} colpisce {V} {col_o}: {V} è fuori. ¦ {V} sfida {A} sul serio, e {A} risponde con ancora più serietà.",
    "Un colpo di {A} {col_o} e {V} è fuori. ¦ Dopo giorni di fughe e di fame, il duello è un lampo.",
    "{A} gira e {V} cade: fuori dal duello. ¦ {A} salta, {V} para: il duello finale è una danza, e balla meglio {A}.",
    "{A} elimina {V} con un ultimo gesto {col_o}. ¦ {V} chiede un attimo di pausa. E poi tutto tace."
  ],
  "duello|o=arco": [
    "{A} incocca la freccia: {V} è fuori. ¦ {V} chiede un minuto per pensare: il minuto è finito.",
    "{A} scocca con l'arco e {V} esce dal gioco. ¦ {V} giura che è questione di fortuna: {A} è fortunatissim{A:o/a}.",
    "La freccia di {A} ferma {V} che zigzaga: è fuori. ¦ {A} aspetta con l'arco in mano, e la freccia segna il punto finale."
  ],
  "duello|o=ascia": [
    "{A} alza l'ascia e {V} è fuori dal gioco. ¦ {V} alza le mani, l'ascia vince.",
    "{V} schiva l'ascia di {A} una volta sola: è fuori. ¦ Con un saltello elegante. L'ascia non giudica lo stile.",
    "L'ascia di {A} chiude il duello e {V} se ne va. ¦ Più pesante di qualunque discorso."
  ],
  "duello|o=coltello": [
    "Il coltello di {A} basta: {V} è fuori.",
    "{A} avanza col coltello e {V} è fuori. ¦ {V} indietreggia. Conta i passi, perché sono gli ultimi.",
    "Col coltello {A} chiude il duello: {V} è fuori. ¦ Nessun fendente scenografico: lo usa come si usa un coltello vero."
  ],
  "duello|o=lancia": [
    "La lancia di {A} arriva prima: {V} è fuori. ¦ La lancia è lunga, il braccio di {V} no: una piccola differenza di misura.",
    "{V} non si avvicina alla lancia di {A}: è fuori. ¦ La lancia tiene le distanze meglio di chiunque.",
    "{A} con la lancia, un solo affondo: {V} è fuori. ¦ {V} ha solo le buone intenzioni."
  ],
  "duello|o=mani": [
    "{A} mette {V} in ginocchio a mani nude: è fuori. ¦ La dignità {V:lo/la} aveva già lasciat{V:o/a} prima.",
    "{A} e {V} si prendono a pugni: {V} è fuori. ¦ Finché hanno fiato. {A} ne ha un pugno in più, {V} uno in meno.",
    "{A} vince a mani nude: {V} è fuori. ¦ Col gancio migliore. {V} lo scopre con la faccia."
  ],
  "duello|o=pistola": [
    "{A} ha la pistola: uno sparo e {V} è fuori. ¦ {V} aveva preparato un discorso.",
    "{A} ha la pistola e {V} no: {V} è fuori. ¦ La matematica dell'Arena è semplice.",
    "Un colpo di pistola di {A} e {V} è fuori. ¦ Nel Forziere torna il silenzio."
  ],
  "duello|tono=crudo": [
    "{A} uccide {V} {col_o} al Forziere. ¦ L'ultima goccia di sangue che serviva a stabilire chi vince.",
    "{V} cade, {A} resta in piedi tra le casse vuote. ¦ Nessuna pietà nell'ultimo duello.",
    "{V} muore sotto il colpo di {A} {col_o}. ¦ Davanti a tutti: non resta nessun altro da affrontare.",
    "{A} colpisce {col_o}: {V} si spegne. ¦ {A} ci ha messo l'ultima forza che ha. Il silenzio inghiotte l'Arena.",
    "{V} muore: l'ultimo respiro è per {A}. ¦ {A} è {A:il suo avversario e il suo vincitore/la sua avversaria e la sua vincitrice}.",
    "{A} chiude il discorso {col_o}: {V} cade. ¦ Non c'è più nessun altro da battere.",
    "{A} finisce {V} {col_o}. ¦ {V:L'ultimo morto/L'ultima morta} dell'Arena fa meno rumore del primo.",
    "{A} uccide {V} {col_o}. ¦ {V} muore dove tutto è iniziato, ai piedi delle casse.",
    "{A} {V:lo/la} uccide {col_o} in fretta. ¦ Il duello finisce male per {V} e l'Arena trattiene un solo respiro.",
    "{V} resta a terra, {A} resta in piedi. ¦ Sangue sulla polvere del Forziere, e basta così."
  ],
  "duello|tono=leggero": [
    "{A} {col_o} manda {V} a rotolare fuori. ¦ Giù dalle casse del Forziere, con un tuffo e un gran «uff».",
    "{A} vince: {V} è fuori, sedut{V:o/a} in una cassa. ¦ Duello all'ultimo fiato, e {A} alza le braccia al cielo.",
    "{A} {col_o} dà la spinta: {V} è fuori. ¦ {V} si impiglia nei propri lacci. {A} ha vinto, si direbbe, con classe.",
    "{A} {V:lo/la} manda fuori con un colpetto. ¦ {V} scivola su una buccia: il duello finale finisce con una risata.",
    "{A} fa una finta, {V} guarda in alto: fuori gioco. ¦ La trappola più vecchia del mondo, con un bernoccolo.",
    "{V} dice a {A} «hai vinto» ed è fuori. ¦ {A} sorride, un po' imbarazzat{A:o/a}. Applausi."
  ],
  "fuga": [
    "{A} scappa {da_p} e arriva {in_p2}. ¦ Senza fiato, con le gambe che vanno da sole, ma {A:intero/intera}.",
    "{A} corre {da_p} verso {il_p2} e non si volta. ¦ Non c'è tempo di prendere niente.",
    "{A} lascia {il_p} in tempo e arriva {in_p2}. ¦ Un attimo prima che sia troppo tardi, col cuore in gola.",
    "{A} scivola, si rialza e arriva {in_p2}: salv{A:o/a}. ¦ Tutto si chiude alle spalle. Per ora.",
    "{A} è l'ultim{A:o/a} a lasciare {il_p} e corre {in_p2}.",
    "{A} guarda {il_p}, poi scappa {in_p2}. ¦ Un'ultima volta. Nessun rimpianto, solo fiatone.",
    "{A} corre {da_p} verso {il_p2} e ce la fa. ¦ Per un pelo, e se ne accorge solo dopo.",
    "{A} scappa senza una meta e finisce {in_p2}. ¦ Sa solo da dove deve andare via. Va benissimo.",
    "{A} arriva {in_p2} sfinit{A:o/a}. ¦ Trascina quello che riesce. L'Arena è più piccola, ma {A} c'è ancora.",
    "Fuga perfetta: {A} lascia {il_p} e arriva {in_p2}. ¦ Senza un graffio, come se fosse una passeggiata. Quasi."
  ],
  "fuga|tipo=eruzione": [
    "{A} scatta {da_p} e arriva {in_p2}. ¦ Una bomba di lava {A:gli/le} passa a un palmo: meglio non guardare più in alto.",
    "La lava si prende {il_p}: {A} arriva {in_p2}. ¦ Prende le gambe in spalla, con la cenere nei capelli come ricordino.",
    "{A} corre via {da_p}, dritt{A:o/a} {in_p2}. ¦ Prende l'avviso sul serio. Gli altri aspettano la seconda puntata.",
    "{A} salta tra le pietre e arriva {in_p2}. ¦ Lascia {il_p} con le suole che fumano.",
    "{A} batte la lava in corsa e si salva {in_p2}. ¦ Per una volta più veloce: via {da_p}.",
    "{A} esita davanti alla lava, poi corre {in_p2}. ¦ Capisce che ogni secondo costa caro."
  ],
  "fuga|tipo=frana": [
    "{A} corre meglio della frana e arriva {in_p2}. ¦ I sassi {A:lo/la} inseguono con impegno e restano a litigare tra loro.",
    "{A} sloggia {da_p} e arriva {in_p2}. ¦ Prima del resto del pendio. La montagna si muove: un invito.",
    "{A} lascia {il_p} e si rifugia {in_p2}. ¦ La frana è veloce, ma {A} è più testard{A:o/a}.",
    "{A} passa tra i massi e finisce {in_p2}. ¦ Un masso a sinistra, uno a destra, nel mezzo come una pallina del flipper.",
    "{A} sbuca dalla polvere {in_p2}, grigi{A:o/a}. ¦ Da capo a piedi: sembra una statua, ma una che ha corso più forte della frana.",
    "Il sentiero crolla dietro {A}, che arriva {in_p2}. ¦ Un secondo dopo il passaggio: abbastanza per vantarsene."
  ],
  "fuga|tipo=mare": [
    "{A} scappa {da_p} e trova posto {in_p2}. ¦ Con l'acqua alle ginocchia. Il mare sfratta tutti senza preavviso.",
    "{A} molla tutto {da_p} e corre {in_p2}. ¦ Ha visto il mare salire e non si è più voltat{A:o/a}.",
    "{A} esce {da_p} di corsa e arriva {in_p2}. ¦ Un'onda {A:gli/le} sfiora le spalle. Risultato: scarpe zuppe.",
    "{A} lascia {il_p} e corre {in_p2}. ¦ Cercava di restare con dignità. Il mare non è d'accordo: la dignità annega.",
    "{A} scappa {da_p} verso {il_p2}. ¦ Il mare sale, {A} no.",
    "{A} arriva {in_p2} gocciolando. ¦ Come un ombrello. Doccia gratis, offerta dal mare.",
    "{A} cede {il_p} alle onde e va {in_p2}. ¦ Per fortuna il mare non chiede la caparra.",
    "{A} scappa {in_p2} saltellando. ¦ Il mare si prende un calzino di {A}, ma non la partita."
  ],
  "fuga|tipo=nebbia": [
    "{A} scappa {da_p} e respira di nuovo {in_p2}. ¦ Vede la nebbia salire e si copre il naso.",
    "{A} tossisce e si butta {in_p2}. ¦ Un colpo di tosse, poi un altro. Al terzo smette di chiedersi cosa sia.",
    "{A} corre a occhi chiusi e arriva {in_p2}. ¦ Riapre gli occhi con tutti i polmoni ancora al loro posto.",
    "La nebbia invade {il_p}, {A} invade {il_p2}. ¦ Più veloce, insomma.",
    "{A} sguscia via {da_p} e arriva {in_p2}. ¦ Con la manica sul naso, in apnea. Record personale, nessuno ha cronometrato.",
    "{A} lascia {il_p} e si ferma {in_p2}. ¦ Se n'è andat{A:o/a} appena la nebbia si è fatta verde. Ora vuole solo prendere aria."
  ],
  "fuga|tipo=ultima": [
    "{A} scappa {da_p} e corre verso {il_p2}. ¦ Col fuoco alle calcagna: l'Arena sta finendo i posti.",
    "{A} attraversa le fiamme e si lancia {in_p2}. ¦ Lascia {il_p}. I capelli ringraziano a metà.",
    "{A} scatta {da_p} e si ferma {in_p2}. ¦ Non si volta: ha visto abbastanza film per sapere che chi si volta perde tempo.",
    "{A} scivola fuori dal fuoco e raggiunge {il_p2}. ¦ L'anello si stringe come un abbraccio di parenti. Senza salutare.",
    "{A} salta sopra il fuoco e atterra {in_p2}. ¦ Come un saltimbanco, un po' arrostit{A:o/a} ai bordi.",
    "{A} passa tra due lingue di fuoco: finisce {in_p2}. ¦ Un ultimo scatto {da_p}."
  ],
  "mangia": [
    "{A} mangia in fretta, poi piano, poi in fretta. ¦ Lo stomaco ha le sue opinioni.",
    "{A} fa un pasto vero, a occhi chiusi. ¦ Finalmente. Mastica come davanti a una cena di gala.",
    "{A} si siede a mangiare e per un attimo scorda la gara. ¦ Il pubblico, invece, non scorda nulla.",
    "{A} divora ciò che ha trovato. ¦ Si pulisce la bocca con la manica. Le buone maniere sono rimaste a casa.",
    "{A} mangia tutto da sol{A:o/a}. ¦ Un boccone lo offre a nessuno, poi finisce il resto.",
    "{A} mangia poco ma buono. ¦ Poi si dà un colpetto alla pancia per ringraziare.",
    "{A} mangia guardandosi alle spalle. ¦ Un boccone ogni dieci occhiate: un pasto così dura quanto un'alleanza.",
    "{A} mangia un morso dopo l'altro e ha la pancia piena. ¦ Un vantaggio, in un'Arena con le dispense vuote.",
    "{A} mangia come se il cibo potesse scappare. ¦ In effetti, qui scappa tutto.",
    "{A} divide la razione in tre pasti. ¦ Il primo sparisce prima che finisca di dividerla.",
    "{A} assapora ogni briciola. ¦ In un'Arena a stomaco vuoto, la cosa più cattiva è mangiare con gusto.",
    "{A} si siede su un sasso per mangiare. ¦ Il sasso fa da sedia, il pericolo da cameriere."
  ],
  "muove|n=1": [
    "{A} lascia {il_p} e si incammina verso {il_p2}. ¦ Un passo alla volta e una paura per volta.",
    "{A} esce {da_p} e punta dritt{A:o/a} verso {il_p2}. ¦ Dritt{A:o/a} come chi non ha ancora incontrato nessuno.",
    "{A} si lascia alle spalle {il_p} e va verso {il_p2}. ¦ Con la faccia di chi ha un piano. Forse.",
    "{A} parte {da_p} verso {il_p2}. ¦ Un cenno a nessuno: nessuno {A:lo/la} saluta e nessuno {A:lo/la} ferma.",
    "{A} si mette in marcia verso {il_p2}. ¦ Il sentiero non è lungo, il coraggio sì.",
    "{A} lascia {il_p} e si dirige verso {il_p2}. ¦ Zaino in spalla (immaginario).",
    "{A} cambia aria: {da_p} verso {il_p2}. ¦ L'aria sarà la stessa, la compagnia peggiore.",
    "{A} va {da_p} verso {il_p2} fischiettando. ¦ Fischiettare tiene lontani i pensieri e attira tutto il resto.",
    "{A} si sposta verso {il_p2} camminando in fretta. ¦ Non corre per non attirare l'attenzione: è più dignitoso.",
    "{A} va verso {il_p2}, guardando dietro a ogni passo. ¦ Nel dubbio, si parte.",
    "{A} va verso {il_p2} parlando da sol{A:o/a}. ¦ Lascia {il_p}, ma almeno qualcuno risponde.",
    "{A} si sposta verso {il_p2}. ¦ Troppa pace {in_p}: là di pace ce n'è meno.",
    "{A} saluta {il_p} e si avvia verso {il_p2}. ¦ Stava ferm{A:o/a} da troppo tempo.",
    "{A} lascia {il_p} a testa alta verso {il_p2}. ¦ Lo sguardo in alto non aiuta a vedere dove si mettono i piedi.",
    "{A} se ne va {da_p} di soppiatto verso {il_p2}. ¦ Nessuno guarda, ma il pubblico sì.",
    "{A} lascia {il_p} e punta verso {il_p2}. ¦ Zitt{A:o/a} zitt{A:o/a}. Chi ha visto, ha visto.",
    "{A} esce {da_p} verso {il_p2}. ¦ Stringe i denti: è tutto il piano.",
    "{A} lascia {il_p} per {il_p2} dopo una riflessione. ¦ Lunga: tre secondi. Per ora sembra una buona idea.",
    "{A} si incammina verso {il_p2} voltandosi di continuo. ¦ Non c'è nessuno dietro, ma prima o poi ci sarà.",
    "{A} sospira e parte verso {il_p2}. ¦ Il sospiro è la cosa più pesante che ha con sé."
  ],
  "muove|n=1|p2=bosco": [
    "{A} si infila nel Bosco, dove è facile nascondersi. ¦ Il problema è che lo pensano tutti.",
    "{A} entra nel Bosco e ogni scricchiolio è uno sfidante. ¦ Per ora sono solo rami."
  ],
  "muove|n=1|p2=forz": [
    "{A} torna al Forziere. ¦ Dove tutto è cominciato e dove è meglio non finire.",
    "{A} entra al Forziere. ¦ Passo da riunione di condominio dove tutti ce l'hanno con tutti."
  ],
  "muove|n=1|p2=grotte": [
    "{A} entra nelle Grotte. ¦ Il buio non è un'emergenza: è l'arredamento.",
    "{A} avanza nelle Grotte e si sente seguit{A:o/a}. ¦ Ogni passo fa eco e ogni goccia rimbomba: un'orchestra."
  ],
  "muove|n=1|p2=lago": [
    "{A} arriva al Lago, acqua a perdita d'occhio. ¦ Nemmeno un sasso dietro cui nascondersi: bel posto per farsi vedere.",
    "{A} guarda il Lago e pensa a un bagno. ¦ Poi ricorda che non è in vacanza."
  ],
  "muove|n=1|p2=palude": [
    "{A} affonda nella Palude fino alle caviglie. ¦ Il fango trattiene: pochi altri ospiti sono così affettuosi.",
    "{A} avanza piano tra le canne della Palude. ¦ Evita le pozze. Qualcosa fa «ploc» poco lontano."
  ],
  "muove|n=1|p2=relitto": [
    "{A} pensa di salire a bordo del Relitto. ¦ Essendo una nave arenata, non si andrà lontano.",
    "{A} arriva al Relitto, una nave che ha sbagliato rotta. ¦ {A} spera di non fare lo stesso."
  ],
  "muove|n=1|p2=rovine": [
    "{A} entra tra le Rovine. ¦ Ogni angolo è un nascondiglio, quindi ogni angolo è un problema.",
    "Tra le Rovine {A} guarda ogni angolo due volte. ¦ Alla terza smette di fidarsi anche dei muri."
  ],
  "muove|n=1|p2=vetta": [
    "{A} sale sulla Vetta e da lassù tutto sembra piccolo. ¦ Gli altri sfidanti sì, la paura no.",
    "{A} si ferma a respirare in cima, tra vento e rocce. ¦ Da qui si vede lontano, ma anche gli altri {A:lo/la} vedono."
  ],
  "muove|n=1|p2=vulc": [
    "{A} arriva sul Vulcano, dove la roccia è calda. ¦ L'aria sa di zolfo. Meglio non sedersi.",
    "{A} avanza tra i fumi del Vulcano. ¦ Con gli occhi che lacrimano. Almeno ha una scusa per piangere."
  ],
  "muove|n=2+": [
    "{gruppo} camminano verso {il_p2} in gruppo. ¦ Nessuno vuole stare per ultimo e nessuno vuole stare per primo.",
    "{gruppo} puntano verso {il_p2}. ¦ Escono {da_p}. In gruppo si è più sicur{gruppo:i/e} e più facili da trovare.",
    "{gruppo} marciano verso {il_p2}. ¦ E litigano in silenzio su chi deve stare in coda.",
    "{gruppo} vanno verso {il_p2} in fila indiana. ¦ Si fidano del primo. Il primo non si fida di nessuno.",
    "{gruppo} lasciano {il_p} in formazione. ¦ Si dividono i turni di guardia e i sospetti.",
    "{gruppo} partono verso {il_p2}. ¦ Con un cenno d'intesa. Nessuno ha capito l'intesa, nessuno lo ammette.",
    "{gruppo} fanno una gita verso {il_p2}. ¦ Non richiesta, {da_p}, con l'aria di chi sa dove va.",
    "{gruppo} partono per {il_p2} con un piano. ¦ Il piano dura fino alla prima salita.",
    "{gruppo} vanno compatt{gruppo:i/e} verso {il_p2}. ¦ L'unione fa la forza, o almeno la compagnia.",
    "{gruppo} votano: si va verso {il_p2}. ¦ All'unanimità. È l'ultima volta che saranno d'accordo.",
    "{gruppo} vanno verso {il_p2} litigando. ¦ Su chi porta cosa. Nessuno ha niente da portare.",
    "{gruppo} si spostano verso {il_p2}. ¦ Convint{gruppo:i/e} che a proteggere gli altri sarà qualcun altro.",
    "{gruppo} partono verso {il_p2} tutt{gruppo:i/e} insieme. ¦ Così, se qualcuno cade, ha almeno dei testimoni.",
    "{gruppo} lasciano {il_p} verso {il_p2}. ¦ A passo deciso. La direzione l'hanno scelta a maggioranza, cioè a caso.",
    "{gruppo} salutano {il_p} e vanno su {il_p2}. ¦ Senza rimpianti: il rimpianto arriva alla prima fame."
  ],
  "nascondi": [
    "{A} si nasconde con cura. ¦ Come chi gioca a nascondino per un premio. Nessuno {A:lo/la} trova, per ora.",
    "{A} fa un passo indietro, uno di lato e sparisce. ¦ Se qualcuno passa, vedrà solo un posto vuoto.",
    "{A} si acquatta e trattiene il respiro. ¦ Il piano è semplice: restare fermi più a lungo degli altri.",
    "{A} resta immobile come un sasso. ¦ I sassi hanno un vantaggio: nessuno chiede loro dove sono le provviste.",
    "{A} si fa piccol{A:o/a} piccol{A:o/a} in un angolo. ¦ E spera che il mondo si dimentichi di {A:lui/lei}.",
    "{A} si nasconde dietro un riparo di fortuna. ¦ Si convince di essere invisibile. Funziona, per ora.",
    "{A} sparisce così bene che sembra non esserci mai stat{A:o/a}.",
    "{A} si siede ad aspettare che il pericolo passi. ¦ Il pericolo, per ora, non ha fretta.",
    "{A} si infila in un angolo scomodo ma sicuro. ¦ I crampi arriveranno dopo, la paura è già passata.",
    "{A} si mimetizza così bene che quasi si perde da sol{A:o/a}. ¦ Tra poco dovrà ricordarsi dov'è.",
    "{A} si nasconde dietro un sasso e un po' d'ombra. ¦ Basta crederci, e infatti ci crede moltissimo."
  ],
  "nascondi|p=bosco": [
    "{A} si infila in un cespuglio fitto del Bosco. ¦ Aspetta immobile: il cespuglio deve solo essere più convincente di {A}.",
    "{A} sale su un ramo del Bosco e si fa piccol{A:o/a}. ¦ Tra le foglie: da lassù tutto è più bello, a patto di non cadere.",
    "{A} si copre di foglie nel Bosco e non si muove. ¦ Un cespuglio con le scarpe: perfetto, finché nessuno guarda in basso."
  ],
  "nascondi|p=grotte": [
    "{A} si infila in un anfratto delle Grotte. ¦ Trattiene il fiato. Il buio fa il resto: per una volta, essere nessuno conviene.",
    "{A} si ritira in fondo a una galleria delle Grotte. ¦ Se qualcuno {A:lo/la} cerca, dovrà portarsi una torcia.",
    "Nelle Grotte {A} si appiattisce contro la parete. ¦ E diventa parte della roccia."
  ],
  "nascondi|p=palude": [
    "{A} si nasconde tra le canne della Palude. ¦ Pur di non farsi trovare, accetta di puzzare di fango fino alla fine.",
    "{A} si infila nelle canne della Palude. ¦ Naso appena fuori dall'acqua. Che schifo, che sicurezza.",
    "{A} si fa invisibile tra fango e canne nella Palude. ¦ Qualcosa sfiora la gamba di {A}: meglio non guardare."
  ],
  "nascondi|p=relitto": [
    "{A} si nasconde in una cassa vuota del Relitto. ¦ Chiude il coperchio. Un po' stretto, ma efficace.",
    "{A} si acquatta tra le assi del Relitto. ¦ Ogni scricchiolio è la nave o uno sfidante, e {A} non sa quale preferire.",
    "{A} si nasconde dietro una paratia del Relitto. ¦ La nave è ferma da anni: adesso anche {A}."
  ],
  "nascondi|p=rovine": [
    "{A} si nasconde dietro un muro delle Rovine. ¦ Per una volta, un muro crollato fa il suo dovere.",
    "{A} si infila in una cantina senza tetto delle Rovine. ¦ Nascondiglio perfetto, se nessuno guarda in alto.",
    "{A} si schiaccia dietro un arco delle Rovine. ¦ Per fortuna gli sfidanti sono distratti: l'arco è rotto, non invisibile."
  ],
  "nascondi|p=vetta": [
    "Sulla Vetta {A} si accuccia dietro un masso. ¦ Il vento copre ogni rumore, compreso il suo stomaco che brontola.",
    "{A} si nasconde in una crepa della Vetta. ¦ Nessuno {A:lo/la} cercherà quassù, e nessuno {A:lo/la} scalderà.",
    "{A} si nasconde dietro una roccia della Vetta. ¦ Guarda l'Arena dall'alto. Gli sfidanti sembrano formiche, ma con più armi."
  ],
  "nascondi|p=vulc": [
    "{A} si nasconde nel fumo del Vulcano. ¦ Nessuno {A:lo/la} vede, ma nemmeno {A} vede dove mette i piedi.",
    "{A} si incastra in una fessura del Vulcano. ¦ Scotta, ma è l'unico posto dell'Arena con un solo inquilino.",
    "{A} sparisce nel fumo del Vulcano. ¦ Se qualcuno tossisce, la sorpresa è rovinata."
  ],
  "natura|causa=fame|e=ferisce": [
    "{A} non mangia da giorni e trema, ma resta in gara. ¦ Lo stomaco fa un rumore da bestia.",
    "La fame piega {A}, che si siede e mastica aria. ¦ Vede puntini e il mondo ondeggia, ma ci si accontenta.",
    "{A} ha la pancia vuota e parla con un fungo. ¦ È indecis{A:o/a} se mangiarlo o chiedere consiglio.",
    "Lo stomaco di {A} si stringe in una morsa. ¦ Per un po' riesce solo a camminare piegato, come un punto interrogativo.",
    "La fame rende {A} debole e un po' cattiv{A:o/a}. ¦ Fissa un sasso come se fosse un panino.",
    "{A} ha le ginocchia molli per la fame e si ferma. ¦ Per un po' non è una persona raccomandabile.",
    "Per la fame, {A} vede cosce di pollo ovunque. ¦ Sono radici, ma ci resta male lo stesso.",
    "La fame mette in ginocchio {A}, che si rialza lent{A:o/a}. ¦ Con la dignità di chi non vuole darla vinta alla pancia."
  ],
  "natura|causa=fame|e=uccide": [
    "La fame vince su {A}, che non si rialza: è fuori.",
    "Troppi giorni a stomaco vuoto: {A} è fuori.",
    "Il corpo di {A} dice basta: è fuori dalla gara. ¦ Aveva ancora un'idea di pranzo in testa.",
    "{A} perde contro la fame: è fuori gioco. ¦ È stata l'avversaria più testarda: nessuna lotta, solo l'ultimo passo.",
    "Senza energie, {A} cade a terra ed è fuori. ¦ Il pubblico trattiene il fiato, poi è tutto finito."
  ],
  "natura|causa=freddo|e=ferisce": [
    "Il gelo arriva fino alle ossa di {A}, che resta in gara. ¦ Ora le ossa scricchiolano a ogni passo, con il fascino di una porta.",
    "{A} trema a intervalli regolari. ¦ Come un telefono in vibrazione. Nessuno risponde, ma la chiamata continua.",
    "{A} si raggomitola per conservare il calore. ¦ Il calore, ormai, vive altrove e non ha lasciato l'indirizzo.",
    "{A} infila le mani sotto le ascelle per scaldarle. ¦ Le ascelle, gelate, non sono state consultate.",
    "{A} ha labbra viola e naso rosso. ¦ Sembra un semaforo in crisi. Nessuno attraversa, e meno male.",
    "{A} cammina con le gambe rigide come un manichino. ¦ Almeno ha trovato il modo di sembrare molto sicur{A:o/a} di sé.",
    "{A} non sente più le dita e le conta per controllare. ¦ Come un contabile in ansia.",
    "{A} cerca di scaldarsi saltellando. ¦ Dopo cinque salti il freddo vince il primo round, ma {A} è ancora lì.",
    "Il freddo prende {A} per i piedi, che non rispondono. ¦ Sciopero improvviso: nessun preavviso, nessun sindacato.",
    "{A} batte i denti così forte da non riuscire a parlare. ¦ Peccato: aveva una battuta pronta contro il freddo.",
    "{A} si abbraccia da sol{A:o/a} per scaldarsi. ¦ È l'unico abbraccio dell'Arena senza secondi fini.",
    "{A} ha una goccia al naso che gela prima di cadere. ¦ Il freddo ormai si occupa anche dei gioielli.",
    "{A} insulta il freddo con fantasia, senza ripetersi mai. ¦ Il freddo ascolta, impassibile, e continua.",
    "Il freddo fa danzare {A}: passo, brivido, passo. ¦ Il pubblico non sa se applaudire.",
    "{A} ha la voce rotta dal freddo. ¦ Se chiedesse aiuto, uscirebbe un tintinnio. Per fortuna non è tipo da chiedere."
  ],
  "natura|causa=freddo|e=uccide": [
    "{A} aveva smesso di sentire il freddo, ed è fuori. ¦ Era il segnale, e nessuno {A:gli/le} aveva detto niente.",
    "{A} smette di tremare: la sua corsa finisce qui. ¦ Pensava fosse un miglioramento. Non lo è.",
    "{A} credeva di reggere il freddo, ma è fuori. ¦ Il freddo la pensava diversamente.",
    "{A} è eliminat{A:o/a} dal gelo, senza armi né rumore. ¦ Il suo posto in gara è libero, e anche piuttosto fresco.",
    "{A} si raggomitola per scaldarsi ed è fuori dai giochi. ¦ Il freddo scambia il gesto per un invito a restare.",
    "Il freddo non si stanca mai, e {A} sì: fuori dai giochi. ¦ Battut{A:o/a} da un avversario senza nome né arma.",
    "Il gelo batte {A}: è fuori, senza sprecare un colpo. ¦ Le armi, a questo punto, sembrano un lusso."
  ],
  "natura|causa=gas|e=ferisce": [
    "{A} esce tossendo dalla nube di gas. ¦ Lacrime, tosse e una promessa: la prossima volta annusa prima di entrare.",
    "{A} respira un'ondata di gas e vede puntini colorati. ¦ Per un attimo crede sia uno spettacolo di fuochi in suo onore.",
    "Il fumo prende {A} alla gola: esce carponi. ¦ Sputa e giura di non tornare.",
    "Il gas colpisce {A}: occhi in lacrime, gola in fiamme. ¦ Come un ceffone invisibile. Ora sa da che parte non andare.",
    "Il gas del Vulcano fa girare la testa a {A}. ¦ Ride senza motivo per qualche secondo, poi ricorda di avere un problema.",
    "{A} inala un soffio di gas e cede sulle ginocchia. ¦ Si rialza con un ronzio in testa: il pubblico applaude, o è il gas.",
    "{A} tossisce dopo un'esalazione improvvisa. ¦ Come un vecchio motore. Nascondersi, così, è fuori discussione.",
    "{A} esce dal gas con le lacrime agli occhi. ¦ Piangere in diretta senza vergogna: per una volta, la colpa è del gas.",
    "{A} esce di corsa dal gas con la maglia sulla bocca. ¦ Si salva, anche se con i polmoni in sciopero.",
    "Il gas stordisce {A}, che si siede. ¦ Osserva il mondo girare: un giro in giostra gratis, l'unico vantaggio."
  ],
  "natura|causa=gas|e=uccide": [
    "I fumi avvolgono {A}, che cade ed è fuori.",
    "{A} respira un'ultima boccata e si accascia: è fuori. ¦ Il Vulcano ha vinto.",
    "Una nube densa copre {A}, che è fuori dall'Arena. ¦ Prova a correre ma non ce la fa, con la gola chiusa.",
    "Il gas prende {A}, che cade ed è fuori gioco. ¦ Resta immobile sulla pietra calda.",
    "Il Vulcano sbuffa e {A} è eliminat{A:o/a} dai fumi. ¦ Per {A} è troppo."
  ],
  "natura|causa=malattia|e=ferisce": [
    "Lo stomaco di {A} si ribella: fronte calda, viso verde. ¦ Sembra una pianta d'appartamento che ha capito di essere in un'Arena.",
    "{A} sta male: sudore freddo, crampi, pensieri tristi. ¦ Prova a trattare con la malattia, che non è in vena.",
    "Lo stomaco di {A} dichiara sciopero e {A} negozia. ¦ Nessuna delle due parti ottiene niente, tranne qualche crampo.",
    "A {A} la febbre scambia i colori. ¦ Il verde è rosso, il blu è giallo. I guai, invece, restano dello stesso colore.",
    "{A} ignora un brutto presentimento e ora ha brividi. ¦ Capogiro compreso: il presentimento ha l'aria soddisfatta.",
    "{A} ha la febbre alta e il fiato corto. ¦ In compenso, nessun freddo qui oserà avvicinarsi.",
    "I crampi bloccano {A} a metà passo, su una gamba sola. ¦ Come una gru: l'equilibrio è l'unica cosa che {A:gli/le} resta.",
    "{A} ha lo stomaco sottosopra e si siede. ¦ La testa pesa dieci chili e la gravità sembra accanirsi.",
    "{A} rimpiange l'acqua stagnante: trema, ma non è fuori. ¦ Non era un affare.",
    "La febbre prende {A}: cammina come un armadio. ¦ Un armadio con la nausea."
  ],
  "natura|causa=malattia|e=uccide": [
    "La febbre vince su {A}, che cade ed è fuori. ¦ Si abbandona tra le canne della Palude.",
    "L'acqua torbida vince: {A} cade ed è fuori. ¦ La Palude ha fatto il suo dovere, senza una parola.",
    "{A} cede alla malattia ed è fuori. ¦ Esce dalla gara in silenzio, dopo aver resistito ancora un po'.",
    "La Palude si prende {A}: febbre ed eliminat{A:o/a}.",
    "L'acqua stagnante vince: {A} cede ed è fuori. ¦ Il male arriva fino in fondo, tra le canne."
  ],
  "natura|causa=sete|e=ferisce": [
    "{A} barcolla per la sete ma non cade. ¦ Il pubblico scommetteva sul contrario e adesso pretende il rimborso.",
    "{A} prova a gridare di avere sete, ma esce un sibilo. ¦ Almeno nessuno {A:lo/la} scambia per una minaccia.",
    "{A} per la sete vede doppio: sassi, problemi, sfidanti. ¦ Tutto raddoppiato, tranne l'acqua.",
    "La sete piega {A} in due. ¦ Per distrarsi, {A} elenca i fiumi che conosce. Ne conosce quattro.",
    "{A} prova a sorridere con le labbra secche. ¦ Mezzo sorriso: il massimo che la sete concede.",
    "A {A} gira la testa: si siede ad aspettare. ¦ Il mondo non collabora. Come l'acqua.",
    "{A} ha la bocca secca e prova a deglutire. ¦ Ottiene solo un rumore triste.",
    "La sete martella la testa di {A}. ¦ È l'unica compagnia che non {A:lo/la} abbandona.",
    "{A} cammina a zig-zag per la sete. ¦ Non è tattica, è che le gambe hanno smesso di fidarsi della testa.",
    "La sete rende {A} irritabile: litiga con un sasso. ¦ E perde, ma fa finta che il sasso si sia fatto da parte.",
    "{A} lecca il dorso della mano in cerca di umidità. ¦ Scopre il sapore di sé stess{A:o/a}, e non è un granché.",
    "{A} pensa a un bicchiere con il ghiaccio e la cannuccia. ¦ Pessima idea: ora ha sete e anche nostalgia.",
    "La lingua di {A} sembra cartone: parlare è escluso. ¦ Restano i gesti, che peraltro offendono più delle parole.",
    "{A} scavalca un ostacolo che non c'è e atterra male. ¦ La sete non si limita a seccare: ha anche senso dell'umorismo.",
    "{A} cerca una goccia in tasca e succhia un sassolino. ¦ Il capogiro arriva comunque.",
    "La sete cala su {A} e gli sfidanti sembrano bibite. ¦ Il mondo si trasforma in un menù.",
    "{A} saluta una roccia chiamandola «dottore». ¦ La roccia, per fortuna, non prescrive niente.",
    "{A} vacilla per un giramento di testa e si appoggia. ¦ Giura di essere solo stanc{A:o/a}.",
    "{A} sente scorrere dell'acqua e segue il rumore. ¦ Era il suo stomaco, che chiedeva la stessa cosa.",
    "{A} chiede acqua a nessuno in particolare. ¦ Ha la pelle tirata e la voce di un cancello arrugginito.",
    "La sete rende ogni passo di {A} un'impresa. ¦ Alla decima, comincia a contarle come medaglie.",
    "{A} si siede e fissa il vuoto: pensa solo all'acqua. ¦ Per una volta, la concentrazione è perfetta.",
    "{A} sente il cuore battere nelle orecchie. ¦ È la sete, che bussa forte per essere ascoltata.",
    "{A} si ferma ogni dieci passi per la sete. ¦ Alla quarta sosta la chiama «strategia».",
    "La sete mette a dura prova {A}: tremano le mani. ¦ Il fisico regge, anche se con riserva."
  ],
  "natura|causa=sete|e=uccide": [
    "{A} viene battut{A:o/a} dalla sete: è fuori dai giochi. ¦ Nessun trucco, nessun nemico. Fuori per carenza di bevande.",
    "L'acqua era un'idea e la corsa di {A} finisce qui. ¦ A bocca asciutta.",
    "Senza acqua, {A} si siede «solo un minuto» ed è fuori. ¦ L'Arena non concede minuti.",
    "{A} ha resistito, ma la sete vince: è fuori. ¦ La sete non perde mai una scommessa.",
    "{A} cercava acqua prima di finire le forze, ma è fuori. ¦ Il piano era ottimo, il finale meno.",
    "{A} cerca acqua, fa tre passi e si ferma: è fuori. ¦ Aspetta che arrivi. Non arriva.",
    "{A} promette di resistere, ma è fuori. ¦ Peccato che la sete non legga le promesse.",
    "{A} è fuori per la sete: nessuna arma, nessun rumore. ¦ L'eliminazione più economica dell'Arena."
  ],
  "natura|causa=sete|e=uccide|tono=crudo": [
    "La sete ha vinto: {A} cade e non si muove più. ¦ Nessun nemico, nessuna lotta. Un lavoro pulito.",
    "{A} muore di sete. ¦ Senza armi, senza assassini, senza nemmeno un colpevole da denunciare.",
    "{A} cade a metà di un passo e non si rialza più. ¦ La sete lavora per tutti, gratis, e non vuole nemmeno il merito."
  ],
  "pesca": [
    "{A} costruisce una canna con un ramo e pesca un pesce. ¦ Abbastanza grosso da farsi rispettare.",
    "{A} aspetta con pazienza e tira su un pesce. ¦ Per una volta, qualcuno nell'Arena ha vinto senza battersi.",
    "{A} prende un pesce a mani nude, come un orso. ¦ Il pesce sembra più sorpreso di {A}.",
    "Al Lago {A} sbaglia cinque volte e azzecca la sesta. ¦ Pesca, e urla di gioia sottovoce.",
    "{A} pesca un pesciolino. ¦ Piccolo, ma l'orgoglio è da balena.",
    "{A} sta immobile sulla riva finché un pesce abbocca. ¦ Il pesce ha scelto il Lago peggiore.",
    "Un guizzo argentato e {A} ha un pesce tra le mani. ¦ Alla prima occasione dirà che era grosso il doppio.",
    "{A} pesca con un cappello rovesciato e prende un pesce. ¦ Non è elegante ma funziona: il pesce nuota dentro, ignaro."
  ],
  "ponte|n=0": [
    "Ponte tagliato da {A}, ma nessuno cade. ¦ Chi era sopra ({gruppo}) ricorda chi ha tagliato.",
    "{A} taglia, ma chi c'è sopra arriva a riva. ¦ Si trascina: lividi tanti, cadute nessuna.",
    "{A} taglia, {gruppo} sopra: nessuno cade. ¦ Un piano perfetto, tranne per il risultato.",
    "{A} taglia il Ponte, ma nessuno precipita. ¦ Chi c'era sopra trova una presa. Taglio perfetto, risultato zero.",
    "{A} taglia, ma chi c'è sopra si aggrappa. ¦ Il Ponte dondola come un'altalena impazzita: si arriva col batticuore.",
    "{A} taglia il Ponte: chi c'è sopra si arrampica a riva. ¦ Corde che si schiantano, assi che volano: {A} ci aveva provato.",
    "{A} taglia le corde, ma nessuno vola giù. ¦ Chi era sopra ({gruppo}) arriva dall'altra parte come un pacco spedito male.",
    "{A} taglia il Ponte, ma chi c'è sopra si salva. ¦ Per un soffio: il pubblico voleva un tuffo e resta a bocca asciutta."
  ],
  "ponte|n=1": [
    "{A} taglia il Ponte e {caduti} cade: è fuori. ¦ Come strategia costa poco: un taglio e nessun rimorso.",
    "{A} taglia le corde: {caduti} precipita, è fuori. ¦ Un taglio e un paio di secondi di urla.",
    "{A} taglia il Ponte: {caduti} scende, è fuori. ¦ Nel modo più veloce: verso il basso.",
    "{A} colpisce le corde e {caduti} sparisce di sotto. ¦ Il Ponte dondola ancora, come per salutare.",
    "Il Ponte crolla per {A}: {caduti} esce dai giochi. ¦ {A} guarda giù e pensa che tagliare costa meno che combattere.",
    "{A} taglia, il Ponte cede, {caduti} cade. ¦ Il Ponte non c'è più e l'Arena è un po' più piccola.",
    "{A} taglia le corde e {caduti} cade nel vuoto: fuori. ¦ Un attraversamento a senso unico.",
    "{A} taglia e il Ponte porta via {caduti}: fuori. ¦ {A} sorride e se ne va."
  ],
  "ponte|n=2+": [
    "{A} taglia: {caduti} precipitano, eliminat{caduti:i/e}. ¦ Un colpo solo, un bel pasticcio.",
    "{A} spezza il Ponte e {caduti} cadono nel burrone. ¦ Giù insieme: il volo è lungo e senza applausi.",
    "{A} taglia il Ponte: {caduti} cadono giù. ¦ Chi può si aggrappa alle corde.",
    "{A} taglia il Ponte e {caduti} cadono nel burrone. ¦ La gravità ha fatto il resto.",
    "{A} taglia e il Ponte crolla: {caduti} fuori gioco. ¦ Un solo taglio, e il Ponte non esiste più.",
    "{A} spezza il Ponte: {caduti} precipitano. ¦ Non ce la fanno: un volo senza ritorno."
  ],
  "regalo": [
    "Un paracadute scende: {D} manda {o} a {A}. ¦ Con un biglietto: «in bocca al lupo». Qui i lupi sono parecchi.",
    "{D} ha pensato a {A} e {A:gli/le} manda {o}. ¦ Chi ha amici così non ha bisogno di nemici.",
    "{A} vede un paracadute: {D} {A:gli/le} manda {o}. ¦ Da lassù tutto sembra più facile.",
    "{D} spedisce {o} a {A} con un paracadute. ¦ Gesto commovente, se non fosse che {D} guarda da casa.",
    "Dal cielo scende {o} da {D} per {A}. ¦ Con un fiocchetto. {D} ha evidentemente scambiato l'Arena per una festa.",
    "{D} fa arrivare {o} a {A}. ¦ Fruscio di tela, un pacco che tocca terra: consegna puntuale, senza mancia.",
    "{D} manda {o} a {A}, con affetto. ¦ «Con affetto e un po' di speranza»: la speranza è sulle spalle di {A}.",
    "{D} consegna dall'alto: {il_o} è per {A}. ¦ Senza spese di spedizione.",
    "{D} manda {o} a {A} con un nodo. ¦ Il pubblico applaude il nodo, fatto con amore.",
    "Dal cielo scende {o}, spedit{o:o/a} da {D} a {A}. ¦ {D} ha faticato quanto basta per pagare la consegna.",
    "Pacco per {A}: dentro {o}, mittente {D}. ¦ Ora si aspetta una recensione a cinque stelle.",
    "Grazie a {D}, {A} ha {o}. ¦ Si dice che gli amici si vedano nel bisogno: qui si vedono anche dal paracadute.",
    "{A} prende {il_o} dal paracadute di {D}. ¦ {D} firma, e gli altri iniziano a sognare un amico più generoso.",
    "Niente biglietto: {D} manda {o} a {A}. ¦ Tra amici veri bastano i fatti, e un paracadute.",
    "Dal cielo cade {o} per {A}, mittente {D}. ¦ Sulla scatola niente «fragile»: qui gli oggetti reggono più degli sfidanti."
  ],
  "regalo|o=arco": [
    "Un arco con la faretra arriva a {A} da {D}. ¦ Le istruzioni sono tre parole: «punta e spera».",
    "{A} impugna l'arco di {D} al contrario e lo gira. ¦ E finge che fosse riscaldamento.",
    "{D} manda un arco e {A} lo impugna da film. ¦ Chi ha visto un film crede che basti.",
    "Un arco scende dal cielo: lo manda {D} a {A}. ¦ Con le frecce. {A} fa finta di sapere come si usa.",
    "{D} manda un arco a {A}: «mira dritto». ¦ Detto da chi guarda da casa è facilissimo.",
    "{D} manda un arco nuovo a {A}, con l'etichetta. ¦ Ha speso, adesso aspetta che {A} faccia rendere l'investimento.",
    "{A} prova l'arco di {D} senza frecce: fa «pew». ¦ A mezza voce. Il pubblico finge di non aver sentito.",
    "{D} manda a {A} un arco e una dozzina di frecce. ¦ Abbastanza per sperare, poche per sbagliare.",
    "Dal cielo scende un arco per {A}: biglietto di {D}. ¦ «Auguri», che per uno sfidante vuol dire «ne avrai bisogno».",
    "{D} regala un arco a {A}. ¦ Il regalo giusto per chi ha sempre sostenuto che il problema è la distanza."
  ],
  "regalo|o=borraccia": [
    "Da {D} arriva una borraccia piena per {A}. ¦ Non è uno yacht, ma {A} la tratta come se lo fosse.",
    "{D} manda una borraccia a {A}: acqua e tappo. ¦ Zero consigli: quelli li dà l'Arena, e fanno più male.",
    "Dal paracadute una borraccia: {A} ringrazia {D}. ¦ Come si ringrazia un idraulico di domenica.",
    "{D} manda una borraccia a {A}. ¦ In un'Arena dove tutti rubano, almeno questa è arrivata gratis.",
    "Borraccia per {A}: «bevi senza fretta», scrive {D}. ¦ Detto da chi non è nell'Arena, un consiglio facilissimo.",
    "Una borraccia di {D} per {A}. ¦ La prova che si può comprare la gratitudine di uno sfidante con pochissimo.",
    "{A} alza la borraccia di {D} per un brindisi. ¦ Nessuno risponde: sono tutti impegnati a sopravvivere.",
    "{D} spedisce una borraccia a {A}. ¦ C'è tutto: affetto, premura e zero fiducia che {A} trovi l'acqua.",
    "{D} firma la borraccia con una goccia: per {A}. ¦ Finalmente un regalo che non ha bisogno di istruzioni.",
    "La borraccia di {D} piove e {A} la prende. ¦ Dal cielo con un tintinnio, con la grazia di un portiere in uscita."
  ],
  "regalo|o=cibo": [
    "{D} manda del cibo e perfino un dolce a {A}. ¦ Perché affronti l'Arena con la glicemia a posto.",
    "{D} manda del cibo e lo stomaco di {A} applaude. ¦ È l'unico pubblico che non ha mai tradito.",
    "Il cibo di {D} arriva ancora tiepido a {A}. ¦ {A} si chiede chi l'abbia cucinato dentro un paracadute, poi smette.",
    "{D} spedisce cibo da campioni a {A}. ¦ Per ora l'unica cosa da campioni in questa storia.",
    "{A} trova del cibo di {D}: «mangia tutto». ¦ Una raccomandazione da genitore.",
    "Del cibo col tovagliolino arriva a {A} da {D}. ¦ {D} sa come si trattano gli ospiti.",
    "{D} manda del cibo: {A} si commuove. ¦ Un'emozione che di solito si riserva ai parenti ricchi.",
    "Del cibo atterra vicino a {A}, regalo di {D}. ¦ Non c'è il dolce, ma c'è l'affetto.",
    "{D} manda una scatola di cibo a {A}. ¦ Una forchetta disegnata è la firma: {A} apprezza il cibo, tollera l'arte.",
    "Il cibo di {D} atterra intatto e {A} lo mangia. ¦ In un modo che nessun galateo aveva previsto."
  ],
  "regalo|o=coltello": [
    "{D} manda un coltello a {A}: «ti servirà». ¦ {A} spera di no, ma il coltello ne è certo.",
    "{D} manda un coltello e {A} lo prende al volo. ¦ Dice «lo sapevo» a nessuno in particolare.",
    "Il pacco di {D} contiene un coltello, per {A}. ¦ Nessun biglietto, nessun fiocco: solo un messaggio chiaro.",
    "Il coltello di {D} scende: {A} lo raccoglie. ¦ Con l'educazione di chi non vuole sembrare contento.",
    "{A} apre il paracadute: dentro un coltello di {D}. ¦ E una nota: «non farlo cadere».",
    "Un coltello di {D} atterra a un passo da {A}. ¦ Lo raccoglie con la cura di chi sa dove andrà a finire.",
    "{D} manda un coltello a {A}. ¦ I fiori erano finiti.",
    "{D} manda un coltello col nastrino: lo trova {A}. ¦ Il nastrino è sul manico: non si sa chi dei due abbia più fantasia.",
    "Sul coltello, a penna: «da {D}». Lo trova {A}. ¦ Se {A} lo perde, almeno chi lo trova sa a chi riportarlo.",
    "Il coltello di {D} cade a terra e {A} lo afferra. ¦ Un tonfo gentile: ora si sente un po' più tranquill{A:o/a}."
  ],
  "regalo|o=corda": [
    "{A} riceve una corda robusta dal cielo, da {D}. ¦ {D} ha pensato a tutto: nodi inclusi.",
    "{D} manda una corda dal cielo e {A} la guarda. ¦ Già immagina mille usi, almeno la metà innocui.",
    "Il pacco di {D} contiene una corda e {A} sorride. ¦ Come chi trova la soluzione a un problema che non ha ancora.",
    "{D} spedisce una corda a {A}. ¦ Utile per salire, per scendere e per fare brutta figura.",
    "Una corda per {A}: biglietto di {D}. ¦ «Per legare quello che vuoi»: a {A} piace l'ambiguità, agli altri meno.",
    "{A} riceve una corda da {D}. ¦ Ponte, arma, cintura: l'unico uso che manca è «bella da vedere».",
    "{D} manda una corda, e {A} la accoglie. ¦ Come si accoglie un vecchio amico che sa fare nodi.",
    "{D} manda una corda a {A}. ¦ Serve a tutto, ma per ora {A} ha in mente solo di non annodarsi i piedi.",
    "{D} annoda un fiocco alla corda e la manda a {A}. ¦ L'unico nodo ben fatto che vedrà in tutta l'Arena.",
    "La corda di {D} piove dal cielo e {A} la raccoglie. ¦ Arrotolata come un serpente buono: {A} già la sistema."
  ],
  "regalo|o=kit": [
    "Dal cielo arriva un kit medico di {D} per {A}. ¦ {D} ha pensato a tutto, perfino a un cerotto con i disegnini.",
    "{D} manda un kit medico e {A} lo apre. ¦ Dentro tre cerotti per l'ego e uno per tutto il resto.",
    "{A} tiene a portata il kit medico di {D}. ¦ Sul kit c'è scritto «aprire in caso di errore».",
    "{D} manda a {A} un kit medico. ¦ Nessuna richiesta, nessuna ricevuta, solo un forte sospetto di pessimismo.",
    "Kit medico per {A}: biglietto di {D}, «resisti». ¦ «Ho puntato su di te»: più che un augurio, una scommessa.",
    "{D} manda un kit medico a {A}: garze e cerotti. ¦ E la certezza che {A:gli/le} serviranno.",
    "{D} manda un kit medico a {A}: non ferma gli altri. ¦ È il tifo di chi non sa menare.",
    "Un kit medico per {A}, firmato {D}. ¦ Gentile, certo, ma anche una previsione: {D} sa come vanno queste cose.",
    "Dal cielo un kit medico di {D}: {A} ringrazia. ¦ Intanto si chiede: che cosa sa {D} che io non so?"
  ],
  "regalo|o=pistola": [
    "Una pistola per {A} col paracadute: la manda {D}. ¦ Scolorito: {D} ha speso il budget per l'arma, non per la tela.",
    "{D} manda una pistola e {A} la raccoglie. ¦ Per non sbagliare, ringrazia anche il paracadute.",
    "{A} infila nella cintura la pistola di {D}. ¦ Come nei film, e la cintura protesta.",
    "Il pacco di {D} contiene una pistola per {A}. ¦ Con un fiocco storto e nessun biglietto: {A} capisce lo stesso.",
    "{D} spedisce una pistola a {A}. ¦ Il pubblico applaude: finalmente qualcuno gioca a carte scoperte.",
    "Una pistola atterra vicino a {A}: la manda {D}. ¦ {A} la raccoglie con due dita, come un calzino altrui.",
    "{D} manda una pistola a {A}, con stima. ¦ Una stima che da ora gli altri sfidanti dovranno sopportare.",
    "{D} sceglie una pistola per {A}. ¦ In un'Arena dove tutti si arrangiano, vuol dire pensare in grande.",
    "Fruscio di tela, un tonfo: pistola per {A} da {D}. ¦ {D} si gode il merito dal divano.",
    "Dal cielo cala una pistola di {D}: {A} la prende. ¦ Capisce di essere stat{A:o/a} promoss{A:o/a} a minaccia."
  ],
  "regalo|o=tagliola": [
    "{D} manda una tagliola a {A}, appesa al paracadute. ¦ Ha pensato alla trappola più cattiva del catalogo.",
    "{D} manda una tagliola e {A} la tiene lontana. ¦ A distanza di braccio, come un cane che ringhia in confezione regalo.",
    "{D} manda una tagliola e {A} la maneggia piano. ¦ Con la cura di chi non vuole farsi male.",
    "Una tagliola scende lenta per {A}, da parte di {D}. ¦ L'unico regalo che morde prima di essere scartato.",
    "{A} apre il paracadute di {D} e trova una tagliola. ¦ «Attenzione alle dita», dice il biglietto.",
    "Per {A} arriva una tagliola: il mittente è {D}. ¦ Che certo non pensava a un compleanno.",
    "{A} gira la tagliola di {D}: cerca le istruzioni.",
    "Una tagliola atterra vicino a {A}: la manda {D}. ¦ Non si vede, ma si sente.",
    "Il pubblico ricorda {A}: tagliola firmata {D}. ¦ Sulla scatola, un morso disegnato.",
    "{D} manda una tagliola e {A} la raccoglie piano. ¦ Come chi sa che anche i regali mordono."
  ],
  "riparo": [
    "{A} costruisce un riparo con ciò che trova. ¦ Non è elegante, ma regge il vento e le brutte idee.",
    "{A} monta un riparo con uno straccio e due pietre. ¦ Con tanta fiducia. Il riparo regge: nessuno ha il coraggio di soffiarci.",
    "{A} sistema un riparo e prova a entrarci. ¦ Sta in piedi, è già un successo.",
    "{A} fa un riparo in fretta e ci si siede dentro. ¦ Si sente al sicuro: è la sensazione più pericolosa dell'Arena.",
    "{A} si costruisce un rifugio piccolo e ben nascosto. ¦ Dentro c'è posto per una persona e mezza.",
    "{A} trasforma pochi rami in un rifugio. ¦ Il tetto perde ma l'idea è buona.",
    "{A} costruisce un riparo curatissimo, quasi una villa. ¦ Un po' storta, ma pur sempre una villa.",
    "{A} improvvisa un riparo con tre pali e ci si infila. ¦ Tre pali e un sogno. Poi tira un sospiro.",
    "{A} costruisce un riparo ben nascosto. ¦ Lo troverà solo chi ci inciampa. Probabilmente {A}, al ritorno.",
    "{A} costruisce un riparo e lo scuote. ¦ Lo trova all'altezza. Più o meno.",
    "{A} finisce il tetto del riparo e lo inaugura. ¦ Nessun invitato, ma tanti futuri ospiti: gli altri sfidanti.",
    "{A} sistema l'ultimo ramo del riparo e annuisce da sol{A:o/a}."
  ],
  "riparo|p=bosco": [
    "Nel Bosco {A} intreccia rami e foglie per un riparo. ¦ Un tetto vero dura più di qualsiasi alleanza.",
    "{A} monta un riparo tra le radici di un albero enorme. ¦ L'albero non ha detto sì, ma nemmeno ha detto no.",
    "{A} prepara con rami e muschio un riparo nel Bosco. ¦ Così nascosto che nemmeno un uccello lo vede."
  ],
  "riparo|p=grotte": [
    "Nelle Grotte {A} si ricava un angolo asciutto. ¦ Lo chiude con sassi: una stanza tutta per sé, senza luce.",
    "{A} costruisce un riparo in fondo a una grotta. ¦ Pietre impilate e un telo. Fa un po' paura, ma è suo.",
    "{A} spazza un angolo delle Grotte e lo chiama casa. ¦ {A:Padrone e inquilino/Padrona e inquilina} insieme: il mutuo dura quanto la partita."
  ],
  "riparo|p=relitto": [
    "{A} sistema un angolo del Relitto con assi e vele. ¦ Una cabina tutta sua, con vista sulla sabbia.",
    "{A} costruisce un riparo sotto il ponte del Relitto. ¦ Rovesciato: scricchiola a ogni respiro, ma regge.",
    "{A} si fa una cuccia nel Relitto. ¦ Con una vela strappata e qualche cassa. Qui comanda {A}."
  ],
  "riparo|p=rovine": [
    "Tra le Rovine {A} fa un riparo sotto un arco. ¦ Ancora in piedi: un tetto, finalmente.",
    "{A} sistema con travi e pietre un angolo delle Rovine. ¦ Una casa con molte porte.",
    "{A} appoggia un riparo di assi a un muro mezzo crollato. ¦ Due strutture pericolanti che si reggono a vicenda: un matrimonio."
  ],
  "riparo|p=vetta": [
    "Sulla Vetta {A} costruisce un riparo di sassi. ¦ Panorama perfetto: anche da fuori si vede benissimo chi c'è dentro.",
    "Sulla Vetta {A} si ripara dietro un muretto di sassi. ¦ Dove l'aria taglia, un po' di pace.",
    "{A} fa un riparo tra due massi sulla Vetta. ¦ Chiude il varco e ha vista su tutta l'arena."
  ],
  "riparo|p=vulc": [
    "Sul Vulcano {A} si ricava un riparo tra rocce tiepide. ¦ Il pavimento fuma ma è accogliente.",
    "{A} costruisce un riparo di lastre scure sul Vulcano. ¦ Ottima posizione, finché il Vulcano non cambia idea.",
    "{A} spazza la cenere e si ripara sul Vulcano. ¦ Una casa sul vulcano: l'agente immobiliare l'avrebbe chiamata «panoramica»."
  ],
  "ruba": [
    "{A} striscia dietro {V} e {V:gli/le} ruba {il_o}. ¦ Un lavoro da applausi, anche se nessuno ha applaudito.",
    "Mentre {V} è distratt{V:o/a}, {A} {V:gli/le} sfila {il_o}. ¦ Con la delicatezza di chi svuota un tavolo senza far tintinnare i bicchieri.",
    "{V} si volta e {A} {V:gli/le} ruba {il_o}. ¦ Un secondo di troppo: quando si rigira, {A} è già lontan{A:o/a}.",
    "Un tocco leggero e {il_o} di {V} passa a {A}. ¦ {A} non ha nemmeno fatto rumore col respiro.",
    "{A} prende {il_o} a {V} in punta di piedi. ¦ Il tempo di un battito di ciglia.",
    "{A} prende {il_o} di {V} e se ne va. ¦ Furto da manuale, con la camminata di chi non ha visto niente.",
    "{A} approfitta di {V} e {V:gli/le} porta via {il_o}. ¦ Con un sorriso da santo.",
    "{A} prende {il_o} di {V} fingendo di cercare. ¦ La mano sale piano e {il_o} cambia tasca.",
    "{A} ruba {il_o} dalle mani di {V}. ¦ {V} continua a guardare l'orizzonte.",
    "{A} sgancia {il_o} di {V} e {o:lo/la} nasconde. ¦ Sotto la maglia: un perfetto gioco di prestigio.",
    "{V} lascia {il_o} incustodit{o:o/a}: {A} {o:lo/la} prende. ¦ Sbaglio fatale: {A} se ne va fischiettando.",
    "{A} sfiora {V} e se ne va con {il_o}. ¦ Come un'ombra. L'unica prova del furto è un leggero profumo di sfacciataggine.",
    "{V} guarda un rumore e {A} sfila {il_o}. ¦ Approfitta della distrazione e scompare tra le pieghe dell'Arena.",
    "{A} porta via {il_o} a {V}. ¦ Mossa da borseggiatore esperto: la vittima non sente neanche un brivido.",
    "{A} chiacchiera con {V} e ruba {il_o}. ¦ Si alza con {il_o} in tasca. Educatissim{A:o/a}.",
    "{V} si sposta e {A} afferra {il_o}. ¦ Si chiama tempismo.",
    "{V} russa piano e {A} {V:gli/le} ruba {il_o}. ¦ Il sonno di {V} resta indisturbato.",
    "{A} si avvicina a {V} e {V:gli/le} sottrae {il_o}. ¦ Un'opera d'arte della discrezione.",
    "{A} passa rasente a {V} e prende {il_o}. ¦ Mentre {V} sistema lo zaino. Nessun rumore, solo l'aria che si sposta.",
    "{A} sfiora {V} e riparte con {il_o}. ¦ Con la scusa di aggiustarsi i lacci. Gli applausi, per ora, restano dentro."
  ],
  "ruba|o=arco": [
    "{A} soffia via l'arco dalle mani distratte di {V}. ¦ Un furto che sembra una magia.",
    "{A} allunga la mano e si prende l'arco di {V}. ¦ {V} non protesta: nessuno {V:gli/le} ha detto niente.",
    "{V} posa l'arco e {A} lo prende. ¦ {V} voleva solo grattarsi il naso. Errore che costa caro: {A} è già lì."
  ],
  "ruba|o=ascia": [
    "{A} porta via l'ascia di {V} con due dita. ¦ Peso piuma: chi ne farà le spese lo scopre dopo.",
    "{V} posa l'ascia un attimo e {A} se la porta via. ¦ La lezione costa un'ascia.",
    "{A} stacca l'ascia dalla cintura di {V}. ¦ Con un gesto così fluido che l'ascia stessa non protesta."
  ],
  "ruba|o=borraccia": [
    "{A} prende la borraccia di {V} e la scuote. ¦ Sorride: è mezza piena, ha il suono giusto.",
    "{A} sfila la borraccia a {V} come un cameriere. ¦ Con grazia. Il conto, però, lo paga {V}.",
    "{V} posa la borraccia a terra e {A} la fa sparire. ¦ Come un cappello da un prestigiatore."
  ],
  "ruba|o=cibo": [
    "{A} prende le provviste di {V} e le divide. ¦ Metà per sé, metà per l'indignazione.",
    "{A} prende le provviste di {V} e svanisce. ¦ Profumano, e {A} non resiste: bocca già pronta.",
    "{A} porta via il cibo di {V} senza far rumore. ¦ A {V} resta la parte migliore: l'immaginazione."
  ],
  "ruba|o=coltello": [
    "{A} sfila il coltello di {V} senza un tintinnio. ¦ Peccato per {V}: il pubblico ha visto tutto, {V} no.",
    "Il coltello di {V} sparisce: l'ha preso {A}. ¦ Sotto la giacca: il trucco è vecchio, ma {V} non l'aveva mai visto.",
    "{A} prende il coltello di {V}, che guarda altrove. ¦ Guardare altrove, in Arena, è un lusso: costa un coltello."
  ],
  "ruba|o=corda": [
    "{A} arrotola la corda di {V} un giro alla volta. ¦ Quando {V} se ne accorge, ha già perso il filo: letteralmente.",
    "{A} prende la corda di {V} e se ne va. ¦ {V} resta a mani vuote, con molti nodi nella testa.",
    "La corda di {V} non c'è più: {A} l'ha presa. ¦ Se l'è messa a tracolla, con l'aria di chi aveva sempre fatto così."
  ],
  "ruba|o=kit": [
    "{A} sfila il kit medico a {V}. ¦ Per {V} il prossimo graffio sarà una questione di principio.",
    "{A} prende il kit medico di {V}. ¦ Con la delicatezza di chi non vuole svegliare un neonato.",
    "{V} si distrae e {A} {V:gli/le} prende il kit medico. ¦ {A} è stat{A:o/a} così rapid{A:o/a} che {V} cerca ancora una spiegazione."
  ],
  "ruba|o=lancia": [
    "{A} prende la lancia di {V} e se ne va. ¦ Era appoggiata a un sasso: una carezza e via, con la lancia sulla spalla.",
    "{A} porta via la lancia di {V} senza farsi vedere. ¦ Prima o poi {V} la rivedrà: dalla parte della punta.",
    "{V} lascia la lancia in terra e {A} la prende. ¦ È il secondo in cui {A} fa il suo mestiere."
  ],
  "ruba|o=pistola": [
    "{A} sfila la pistola dalla cintura di {V}. ¦ Con due dita. {V} la sente ancora lì: la testa arriva sempre in ritardo.",
    "{A} sfila la pistola di {V} da vicinissimo. ¦ Ora {V} ha un ottimo motivo per fare amicizia con tutti.",
    "La pistola di {V} cambia mano: la prende {A}. ¦ Senza un fiato. {A} ringrazia in silenzio, {V} se ne accorge dopo."
  ],
  "ruba|o=tagliola": [
    "{A} sfila la tagliola dallo zaino di {V}. ¦ Con i guanti di velluto. Punge solo il rimorso.",
    "{A} stacca la tagliola dalla cintura di {V}. ¦ Senza farla scattare, con tutta la grazia di un artificiere.",
    "{A} ruba la tagliola di {V}. ¦ Cambia il proprietario, non il carattere: morde chiunque capiti."
  ],
  "speciale|tipo=banchetto": [
    "Banchetto al centro dell'Arena, offerto dal pubblico. ¦ Il pubblico non ha specificato se sia un regalo o un esperimento.",
    "Buffet al centro dell'Arena: cibo, armi e bende. ¦ Si mangia in piedi, sedersi è sconsigliato.",
    "Il banchetto è servito! Al Forziere provviste e armi. ¦ Nessuno ha detto che sia gratis.",
    "Banchetto in mezzo all'Arena: provviste e armi. ¦ Menù fisso, con un po' di sana diffidenza.",
    "Banchetto in mezzo all'Arena: provviste per tutti. ¦ A patto di arrivare interi al dolce.",
    "Casse aperte al Forziere: si mangia e ci si arma. ¦ Il posto più pericoloso dell'Arena ha appena messo l'insegna «Entrate pure».",
    "Banchetto in mezzo all'Arena: la fame spinge ad andare. ¦ Il buon senso consiglia di restare. Di solito vince la fame.",
    "Al Forziere casse piene di roba buona. ¦ La musica cambia: chi ha fame ci va, chi ha giudizio guarda da lontano.",
    "Menu del giorno al Forziere: armi e kit medici. ¦ Un bel po' di rischi. Contorno a scelta.",
    "Banchetto aperto al centro dell'Arena. ¦ Chi arriva primo sceglie le armi, chi arriva ultimo trova tutti già in guardia.",
    "Banchetto al centro dell'Arena, con regole di galateo. ¦ Gomiti giù dal tavolo, armi sul tavolo.",
    "Si apre il banchetto! Al Forziere ora c'è di tutto. ¦ E proprio per questo ci sarà anche tutta la gente sbagliata."
  ],
  "speciale|tipo=bestie|p=bosco": [
    "Nel Bosco un ululato, poi un coro: i cani selvatici. ¦ Si stanno mettendo d'accordo, e il menù non ha vegetariani.",
    "I cani selvatici escono dagli alberi del Bosco. ¦ Scodinzolano, ma da come guardano non è per giocare.",
    "Scricchiolio di rami nel Bosco: i cani selvatici attaccano. ¦ Chi si nasconde farebbe bene a nascondere anche il respiro.",
    "Il Bosco si riempie di occhi gialli: i cani selvatici. ¦ Sono usciti e stanno decisamente contando."
  ],
  "speciale|tipo=bestie|p=grotte": [
    "Un frullare di ali enormi dalle Grotte: pipistrelli giganti. ¦ Vanno a caccia. Almeno loro hanno un piano.",
    "I pipistrelli giganti escono dalle Grotte in formazione. ¦ Stretta, e non è una parata.",
    "Squittii dalle Grotte, poi un volo di pipistrelli giganti. ¦ Se è un benvenuto, è di quelli che lasciano il segno.",
    "I pipistrelli giganti si staccano dal soffitto delle Grotte. ¦ Come una nuvola di mantelli."
  ],
  "speciale|tipo=bestie|p=lago": [
    "Il Lago si illumina: arrivano le anguille giganti. ¦ Un bagno con scossa inclusa, senza supplemento.",
    "Scintille blu dal fondo del Lago: le anguille giganti. ¦ Hanno scoperto l'elettricità e sono entusiaste di condividerla.",
    "Lunghe ombre sotto il pelo del Lago: anguille giganti. ¦ Fanno la ronda. Chi sta a riva guarda l'acqua con nuovo interesse.",
    "Il Lago ribolle piano: le anguille giganti sono sveglie. ¦ Il bagno serale è sconsigliato."
  ],
  "speciale|tipo=bestie|p=palude": [
    "Dall'acqua torbida della Palude emergono sagome giganti. ¦ Molli, con mille ventose e una fame vera.",
    "Le bestie viscide della Palude strisciano fuori. ¦ Con l'aria di chi dice «posso favorire?».",
    "Nella Palude il fango borbotta: arrivano i mostri a ventosa. ¦ Hanno aperto la caccia.",
    "Tra le canne della Palude si agitano le bestie viscide. ¦ Se avete stivali alti, è il momento di sentirsi fortunati."
  ],
  "speciale|tipo=bestie|p=relitto": [
    "Dalla sabbia del Relitto spuntano i granchi giganti. ¦ Con chele grandi come pale.",
    "I granchi giganti escono dalla nave arenata del Relitto. ¦ In fila e di traverso.",
    "Al Relitto un clac clac sinistro: escono i granchi giganti. ¦ Chele in alto.",
    "Sulla spiaggia del Relitto marciano i granchi giganti. ¦ Camminano di lato, ma puntano dritti."
  ],
  "speciale|tipo=bestie|p=rovine": [
    "Strilli tra i muri delle Rovine: arrivano le scimmie. ¦ Hanno aperto le trattative, e nessuno ha capito di cosa.",
    "Le scimmie saltano giù dalle Rovine. ¦ Con una sola idea: i dispetti. Il resto del programma lo improvvisano.",
    "Dalle cantine delle Rovine sciamano le scimmie. ¦ Come comitato di accoglienza fanno schifo, ma sono puntuali.",
    "Le scimmie delle Rovine escono in branco. ¦ E fanno il tifo per il caos."
  ],
  "speciale|tipo=bestie|p=vetta": [
    "Sulla Vetta i corvi escono tutti insieme, in un frullare nero. ¦ Hanno già diviso i tavoli.",
    "I corvi calano dalla Vetta come una nuvola scura. ¦ Con l'aria di chi ha prenotato.",
    "Cielo nero sopra la Vetta: i corvi scendono in stormo. ¦ A loro la vista non interessa.",
    "Dalla Vetta arrivano grida rauche: i corvi sono qui. ¦ Stanno consultando il menù dell'Arena. È vasto."
  ],
  "speciale|tipo=bestie|p=vulc": [
    "Una colonna rossa scende dal Vulcano: formiche di fuoco. ¦ Marciano. Il picnic di qualcuno è appena stato annullato.",
    "Il terreno del Vulcano si muove: le formiche di fuoco. ¦ Sono in giro. Camminare in punta di piedi non aiuta.",
    "Il Vulcano vomita un esercito di formiche di fuoco. ¦ Piccole, rosse e molto, molto scontente.",
    "Un tappeto di formiche di fuoco ricopre le rocce. ¦ Non guardatele troppo: guardano voi."
  ],
  "speciale|tipo=eruzione": [
    "Boato dal Vulcano e lava ovunque. ¦ Se cercavi un posto tranquillo per una passeggiata, quel posto non esiste più.",
    "Cenere dal cielo e lava dai fianchi del Vulcano. ¦ Chiuso per eruzione. Orari di riapertura non pervenuti.",
    "Il Vulcano perde la pazienza e la lava scende. ¦ Le pietre calde, ora, sono semplicemente troppo calde.",
    "Il Vulcano erutta e appende un cartello: «chiuso per lava».",
    "Il Vulcano esplode e la lava chiude il suo versante. ¦ Ha avuto un'idea geniale.",
    "Il terreno trema e il Vulcano tossisce fuoco. ¦ Le rocce bollenti, ora, sono lava: hanno fatto carriera.",
    "Boom: il Vulcano esplode e l'Arena ha un posto in meno. ¦ Si sveglia male e cancella se stesso.",
    "Lingue di lava dal Vulcano: il passaggio è chiuso. ¦ E la pioggia di cenere rovina i capelli di tutti."
  ],
  "speciale|tipo=eruzione|n=1+": [
    "Il Vulcano esplode su {gruppo}. ¦ Non c'è tempo per i saluti, solo per le gambe.",
    "Tuona il Vulcano e la lava scende su {gruppo}. ¦ Si cercava un posto accogliente e con vista: eccolo.",
    "La lava parte con {gruppo} in prima fila. ¦ Biglietto gratis, uscita a pagamento."
  ],
  "speciale|tipo=frana": [
    "La Vetta frana e si porta via il panorama. ¦ Da lassù si vedevano tutti gli sfidanti: ora si vedranno da molto più vicino.",
    "Rombo, polvere: la Vetta si siede di colpo. ¦ Il punto più panoramico dell'Arena è ora un punto come un altro, ma più sassoso.",
    "La Vetta cede tutta insieme, senza preavviso. ¦ Alle montagne il preavviso non è mai piaciuto.",
    "La Vetta scende a valle, un masso alla volta. ¦ Si stufa di stare in alto. La vista era bella, ma la montagna non c'è più.",
    "Polvere, poi silenzio: la Vetta è franata. ¦ Il punto più alto dell'Arena adesso è l'ego di qualcuno.",
    "Pietre e neve scendono: la Vetta chiude. ¦ Niente reclami: l'ufficio informazioni stava sulla cima.",
    "Il versante cede e la Vetta si accorcia di colpo. ¦ Chi si vantava della quota dovrà trovarsi un altro vanto.",
    "Frana! La Vetta scende a valle da sola. ¦ Risparmia agli sfidanti la fatica di scalarla. Gentile."
  ],
  "speciale|tipo=frana|n=1+": [
    "Un rombo sulla Vetta: frana su {gruppo}. ¦ Ora si ammira la discesa, in diretta e a velocità massima.",
    "Un masso, poi cento, sul percorso di {gruppo}. ¦ Il pubblico apprezza il ritmo, soprattutto da lontano.",
    "Frana dalla Vetta, con {gruppo} ancora lassù. ¦ La discesa non è mai stata così rapida né così poco volontaria."
  ],
  "speciale|tipo=mare": [
    "Il mare sale e si prende la Palude e il Relitto. ¦ Le canne nascondevano bene, ma contro l'acqua alta niente da fare.",
    "Un'onda enorme cancella la Palude e il Relitto. ¦ Chi li aveva segnati sulla mappa può cancellarli con la gomma.",
    "Il mare avanza: Palude e Relitto sott'acqua. ¦ Chi voleva restare all'asciutto ha già perso la scommessa.",
    "La marea inghiotte Palude e Relitto. ¦ Non chiede permesso. L'Arena resta più piccola e molto più affollata.",
    "Un muro d'acqua si mangia la Palude e il Relitto. ¦ Senza dire grazie. Resta tutto il resto, per ora.",
    "Il mare si prende la Palude e il Relitto. ¦ La nave arenata ora è solo una nave, e per una volta galleggia.",
    "L'acqua sale e ingoia la Palude e il Relitto. ¦ Le casse della nave sono andate a fare un giro.",
    "Un rombo dal mare: Palude e Relitto vanno sott'acqua. ¦ Chi teneva le scarpe asciutte come strategia ha un problema."
  ],
  "speciale|tipo=mare|n=1+": [
    "Il mare raggiunge {gruppo} su Palude e Relitto. ¦ L'acqua entra senza bussare.",
    "Il mare mangia Palude e Relitto, con {gruppo}. ¦ Ancora in mezzo: nuotare non basta, serve correre.",
    "Marea alta su Palude e Relitto con {gruppo}. ¦ Ancora là sotto. Sarebbe ora di cambiare indirizzo.",
    "Palude e Relitto sott'acqua con {gruppo} dentro. ¦ Un bagno non previsto, e senza asciugamano."
  ],
  "speciale|tipo=nebbia": [
    "Una nebbia verdastra scende sul Bosco e sulle Grotte. ¦ Odora di uova marce, ed è solo l'inizio.",
    "Nebbia velenosa su Bosco e Grotte. ¦ Chi ha scelto proprio lì per fare una pausa ha di sicuro una buona spiegazione.",
    "Una nebbia che brucia i polmoni copre Bosco e Grotte. ¦ Respirare è ancora gratis, ma non conviene.",
    "Fumo pallido dal suolo: Bosco e Grotte chiusi. ¦ Come nascondino, adesso vince chi esce per primo.",
    "Nebbia velenosa, fitta come panna, su Bosco e Grotte. ¦ Si taglia col coltello, ma non si assaggia.",
    "Una nuvola verdastra inghiotte il Bosco e le Grotte. ¦ Segnale chiarissimo: l'aria lì dentro è scaduta.",
    "Nebbia tossica tra gli alberi e dentro le Grotte. ¦ Tutto molto suggestivo, ma non respirate.",
    "Una foschia amara riempie il Bosco e le Grotte. ¦ Gli scoiattoli sono già scappati: potete imitarli."
  ],
  "speciale|tipo=nebbia|n=1+": [
    "Nebbia su Bosco e Grotte, con {gruppo} dentro. ¦ Una nebbia da non vedersi i piedi. Da qui in poi si va a orecchio.",
    "Nebbia attorno a {gruppo} tra Bosco e Grotte. ¦ Trovare la strada è semplice: basta sapere dov'è.",
    "Nebbia su Bosco e Grotte, {gruppo} nel mezzo. ¦ Unica certezza: ogni direzione sembra quella sbagliata."
  ],
  "speciale|tipo=ultima": [
    "L'anello di fuoco si accende: Rovine e Lago bruciano. ¦ Il Forziere resta il solo posto dove non si arrostisce, per ora.",
    "Una cintura di fiamme chiude le Rovine e il Lago. ¦ Il Forziere è l'unica uscita, e come tutte le uscite sarà affollata.",
    "Il fuoco corre in cerchio e si mangia Rovine e Lago. ¦ Resta il Forziere: la mappa non è mai stata così corta.",
    "Anello di fuoco chiuso: Rovine e Lago non rispondono. ¦ Il Forziere ha ancora posti, ma non per molto.",
    "Rovine e Lago ridotti a falò. ¦ Il Forziere resta in piedi, l'unico locale con la porta ancora aperta.",
    "L'anello di fuoco divora le Rovine e il Lago. ¦ L'ultima chiamata: ora l'Arena ha un solo indirizzo, ed è il Forziere.",
    "Rovine e Lago in fiamme: tutte le strade portano al Forziere. ¦ Nessuno ha mai desiderato tanto tornare dove era partito.",
    "L'anello di fuoco brucia le Rovine e la riva del Lago. ¦ Chi voleva un posto tranquillo ora ha il Forziere, rumoroso ma intero."
  ],
  "speciale|tipo=ultima|n=1+": [
    "Fuoco su Rovine e Lago, con {gruppo} ancora là. ¦ L'anello di fuoco si chiude. Il Forziere accetta ospiti, il fuoco no.",
    "Fiamme su Lago e Rovine con {gruppo} in mezzo. ¦ Si corre verso il Forziere o non si corre più.",
    "Il fuoco si stringe attorno a {gruppo}. ¦ Ancora a distanza dal Forziere: un po' di fretta non guasterebbe."
  ],
  "stretta|tipo=eruzione": [
    "{A} guarda esplodere il Vulcano: la lava {A:lo/la} elimina. ¦ Con curiosità scientifica.",
    "Una pioggia di cenere ricopre {A}: fuori dai giochi. ¦ Non fa in tempo a scappare. La sua corsa finisce qui.",
    "{A} sceglie la roccia sbagliata per ripararsi: è fuori. ¦ La lava ha altre idee.",
    "Il Vulcano chiede il bis: {A} è fuori. ¦ Si prende anche chi era rimasto un passo indietro.",
    "{A} è eliminat{A:o/a} dalla lava. ¦ La lava non guarda in faccia nessuno.",
    "{A} salta su una pietra calda: fuori gioco. ¦ Un ultimo salto: atterra dall'altra parte del mondo.",
    "Troppo caldo per {A}: la lava {A:lo/la} porta fuori.",
    "{A} cerca l'uscita, ma il Vulcano la chiude: fuori."
  ],
  "stretta|tipo=eruzione|tono=crudo": [
    "La lava raggiunge {A} prima di un urlo: fine.",
    "Un fiotto di fuoco travolge {A}. ¦ Non resta nulla da raccontare.",
    "Il Vulcano esplode: {A} muore sul colpo. ¦ Era sul suo cammino."
  ],
  "stretta|tipo=frana": [
    "Un masso grande come una porta ferma {A}: fuori. ¦ A metà strada, la sua partita finisce qui.",
    "La frana ha il passo più lungo: {A} è eliminat{A:o/a}. ¦ Confidava nelle sue gambe.",
    "La frana prende {A}: la corsa è finita. ¦ Sassi, neve e un po' di sfortuna.",
    "{A} è sotto la montagna: fuori gioco. ¦ Nel punto sbagliato al momento sbagliato.",
    "La Vetta cede: {A} è fuori con tutta la polvere. ¦ L'Arena applaude in silenzio.",
    "{A} si ripara dietro un sasso ed esce di scena. ¦ Ma la frana ne ha portati altri mille.",
    "Un boato, una nuvola di polvere: {A} è fuori. ¦ Sul sentiero non c'è più traccia.",
    "{A} scivola insieme alla frana, fuori dalla partita. ¦ In buona compagnia: mezza montagna."
  ],
  "stretta|tipo=frana|tono=crudo": [
    "La frana travolge {A}: non si rialza. ¦ Schiacciat{A:o/a} sotto i massi.",
    "Un macigno colpisce {A} in pieno. ¦ Fine.",
    "{A} sparisce sotto la valanga di pietre. ¦ Mort{A:o/a} prima ancora di capire."
  ],
  "stretta|tipo=mare": [
    "{A} guarda l'onda arrivare e il mare {A:lo/la} porta fuori. ¦ Decide che c'è tempo. Non c'era.",
    "Un'onda più grande delle altre prende {A}: fuori gioco. ¦ Come fa il vento con un cappello.",
    "Il mare vince ai punti: {A} è fuori dai giochi. ¦ Con un po' di sale tra i capelli.",
    "Il mare sale più in fretta delle gambe di {A}: fuori. ¦ L'acqua {A:gli/le} fa compagnia.",
    "{A} si volta ad ammirare l'onda: fuori dai giochi. ¦ L'onda ricambia l'interesse.",
    "Nuotare non era nel piano di {A}: finisce fuori gioco. ¦ Il mare non accetta ripensamenti.",
    "Il mare si prende {A} in un attimo: fuori dai giochi. ¦ Almeno pulit{A:o/a} per una volta.",
    "{A} corre e inciampa: il mare {A:lo/la} ha eliminat{A:o/a}. ¦ Riemerge solo per vedere il Forziere lontano.",
    "L'acqua sale e il mare elimina {A}. ¦ Prova la nuotata della vita. Il mare vince, senza sforzo.",
    "L'onda cancella la riva e porta {A} fuori dai giochi. ¦ L'Arena {A:lo/la} saluta con un gorgoglio."
  ],
  "stretta|tipo=mare|tono=crudo": [
    "Il mare sorprende {A} e {A:lo/la} trascina sotto. ¦ Non risale più.",
    "L'onda travolge {A}, la corrente fa il resto. ¦ La sua partita è chiusa.",
    "{A} affoga tra le onde. ¦ Il mare è uscito vincitore: {A:uno sfidante/una sfidante} in meno."
  ],
  "stretta|tipo=nebbia": [
    "{A} respira la nebbia: tosse, vertigini, fuori gioco. ¦ Nel posto giusto al momento sbagliato.",
    "{A} guarda la nebbia verde con curiosità: è fuori. ¦ Curiosità punita.",
    "{A} chiede indicazioni al vuoto nella nebbia: fuori. ¦ Il vuoto non risponde.",
    "{A} perde l'orientamento nella nebbia e poi la partita.",
    "{A} trattiene il fiato: fuori dai giochi. ¦ Peccato che la nebbia abbia più fiato.",
    "Il fumo tossico porta {A} fuori dai giochi. ¦ Una chiacchierata breve: tosse, giramento di testa.",
    "{A} annusa l'aria: «che strano odore». Fuori gioco. ¦ Non pensa altro.",
    "La nebbia chiude il sentiero e poi la partita di {A}."
  ],
  "stretta|tipo=nebbia|tono=crudo": [
    "La nebbia soffoca {A}: non si muove più.",
    "Il gas velenoso raggiunge {A}: un respiro e muore.",
    "{A} inala veleno e crolla. ¦ La nebbia si chiude, per sempre."
  ],
  "stretta|tipo=ultima": [
    "L'anello di fuoco elimina {A}. ¦ Si chiude con {A} dalla parte sbagliata.",
    "{A} salta una fiamma, due fiamme, alla terza è fuori. ¦ La corsa finisce qui.",
    "Una parete di fuoco ferma {A}: fuori dai giochi. ¦ Il Forziere era così vicino.",
    "{A} corre verso il Forziere: il fuoco {A:lo/la} elimina.",
    "Il cerchio di fuoco si stringe e {A} è fuori. ¦ Fuori dal cerchio buono. Sipario.",
    "{A} era a tre passi dal Forziere: fuori dai giochi. ¦ Aveva quasi finito: le fiamme avevano più fretta.",
    "Troppo tardi per {A}: fuori dai giochi. ¦ L'anello di fuoco passa e cancella ogni speranza.",
    "{A} si ferma un attimo: il fuoco {A:lo/la} elimina. ¦ L'attimo era uno di troppo."
  ],
  "stretta|tipo=ultima|tono=crudo": [
    "Le fiamme avvolgono {A}: nessuno {A:lo/la} salva.",
    "L'anello di fuoco si richiude su {A} e {A:lo/la} brucia. ¦ È la fine.",
    "{A} cade nel fuoco e non si rialza."
  ],
  "tradisce|e=ferisce": [
    "{A} tradisce e ferisce {V}, che scappa. ¦ {V} se ne va tradit{V:o/a} e incredul{V:o/a}.",
    "{V} fugge ferit{V:o/a}: {A} colpisce alle spalle. ¦ Dopo {durata} insieme, ma ancora in partita.",
    "{A} tradisce {V}, che scappa col braccio ferito. ¦ Il tradimento lascia il segno.",
    "{A} spezza l'alleanza: {V} zoppica via. ¦ {V} mormora qualcosa di poco gentile.",
    "{A} colpisce {V}, che scappa ferit{V:o/a}. ¦ {V} capisce subito tutto: meglio correre."
  ],
  "tradisce|e=respinge": [
    "{A} tradisce {V}, ma resta ferit{A:o/a}. ¦ Dopo {durata}, nel piano mancava la parte in cui va male.",
    "{A} colpisce {V} alle spalle, ma resta ferit{A:o/a}. ¦ Dopo {durata} certe mosse si riconoscono.",
    "{V} smaschera {A}, che resta ferit{A:o/a}. ¦ {V} lo preparava da {durata}, e non fa male solo all'orgoglio.",
    "«Lo sapevo,» dice {V}, e {A:lo/la} ferisce {col_o2}. ¦ Dopo {durata} di sospetti.",
    "{A} attacca {V} a sorpresa e resta ferit{A:o/a}. ¦ La sorpresa è tutta sua.",
    "{V} respinge il tradimento: {A} è ferit{A:o/a}. ¦ {V} {A:lo/la} aspettava al varco da {durata}: puntualità reciproca.",
    "{V} ha i riflessi pronti: {A} è ferit{A:o/a}. ¦ {A} resta lì con un sacco di silenzio.",
    "{V} para il tradimento di {A} e {A:lo/la} ferisce. ¦ Restituzione immediata, senza ricevuta.",
    "{A} attacca {V}, che sa dove far male: ferit{A:o/a}. ¦ Dopo {durata} insieme, {V} lo dimostra.",
    "Tradimento fallito: {A} è ferit{A:o/a}, {V} in guardia. ¦ Alleanza finita. L'unica cosa che hanno ancora in comune è il fiatone."
  ],
  "tradisce|e=respinge|cp=1": [
    "{A} prova a liberarsi di {V}: resta ferit{A:o/a}. ¦ Il divorzio è rimandato.",
    "{V} para il colpo di {A}: {A} resta ferit{A:o/a}. ¦ La fiducia reciproca ha ancora dei margini.",
    "{A} tradisce {V}, ma {V} para: ferit{A:o/a}. ¦ Sapere dove fa male vale per due.",
    "{A} ritira la mano ferit{A:o/a} e si allontana da {V}. ¦ Erano una coppia, e per un attimo ancora lo sono."
  ],
  "tradisce|e=ribalta": [
    "{V} ribalta il tradimento ed elimina {A}. ¦ {V} aspettava proprio questo. Piano buono, vittima sbagliata.",
    "{V} risponde {col_o2}: {A} è eliminat{A:o/a}. ¦ Il colpo alle spalle di {A} torna indietro: effetto boomerang.",
    "{V} sorprende {A}: {A:il traditore/la traditrice} è fuori. ¦ {A} credeva di sorprendere {V}.",
    "{V} risponde: {A} è fuori dai giochi. ¦ Dopo {durata} {V} sa quando {A} sta per tradirl{V:o/a}: sorride troppo.",
    "{V} {A:lo/la} respinge {col_o2}: {A:il traditore/la traditrice} è fuori. ¦ {A} sbaglia il momento e sbaglia alleat{V:o/a}.",
    "{A} ci prova con {V}, che {A:lo/la} elimina. ¦ Chi tradisce rischia, dicono: rischio calcolato male.",
    "{V} ribalta {A} {col_o2}: {A} è fuori. ¦ {V} aveva già un occhio aperto da {durata}.",
    "{V} ferma {A}: {A} è fuori dai giochi. ¦ {A} rompe l'alleanza e {V} rompe i progetti di {A}."
  ],
  "tradisce|e=scappa": [
    "{V} scappa illes{V:o/a} dal tradimento di {A}. ¦ Ha le gambe buone e lascia {A} a bocca aperta.",
    "{V} sente il tradimento arrivare e scappa da {A}. ¦ {A} si ritrova sol{A:o/a}, a tradire l'aria.",
    "{A} prova a colpire {V}, che scivola via. ¦ Dopo {durata}, un'anguilla: la loro alleanza è finita.",
    "{A} ha la meglio, ma {V} sparisce nel nulla. ¦ Il tradimento è fatto, la vittima no."
  ],
  "tradisce|e=uccide": [
    "{A} tradisce {V} {col_o}: {V} è fuori. ¦ {A} e {V} si volevano bene da {durata}. Ma l'Arena premia uno solo.",
    "{A} colpisce {V} {col_o}: è fuori. ¦ La fiducia di {V} è durata {durata}; il colpo, un secondo.",
    "{A} sistema il bavero a {V}, poi {V:lo/la} manda fuori. ¦ Alleanza di {durata}, un po' meno adesso.",
    "{A} chiude il viaggio a due: {V} è fuori. ¦ Strada fatta insieme per {durata}. {V} non vedrà il finale.",
    "{A} colpisce {V}: è fuori al primo litigio. ¦ Dopo {durata} senza un litigio, il primo è anche l'ultimo.",
    "{A} approfitta della posizione: {V} è fuori. ¦ Per {durata} {V} tiene {A} alle spalle senza pensieri.",
    "{A} rompe l'alleanza {col_o}: {V} è fuori. ¦ Durava da {durata}, record personale di {A}.",
    "«Mi dispiace,» dice {A}, ed elimina {V}. ¦ Il dispiacere è chiaramente relativo.",
    "{A} colpisce {V} {col_o} comunque: è fuori. ¦ {A} aspetta {durata} il momento giusto, poi si accorge che non esiste.",
    "{A} licenzia {V} {col_o}: è fuori. ¦ Nessun preavviso: il contratto prevedeva solo la sorpresa.",
    "{A} corregge l'errore {col_o}: {V} è fuori. ¦ Per {durata} {V} ha chiamato {A} «amic{A:o/a}».",
    "{A} elimina {V} {in_p}: è fuori. ¦ Dopo {durata}: per {A} «restare insieme» valeva solo fino a lì.",
    "{A} risponde alla domanda di {V}: è fuori. ¦ Finisce così un'alleanza di {durata}.",
    "{A} stringe la mano a {V}, poi {V:lo/la} manda fuori. ¦ Come sempre da {durata}, ma stavolta la tiene di più, per prendere la mira."
  ],
  "tradisce|e=uccide|cp=1": [
    "{A} lascia la coppia {col_o}: {V} è fuori. ¦ La separazione è consensuale per metà: {A} ha deciso.",
    "{A} tiene il premio ed elimina {V} {col_o}. ¦ In coppia si divide tutto, dicevano. Il premio no.",
    "{A} manda {V} fuori {col_o}: si fidava. ¦ {V} pensava che {A} fosse {A:l'ultimo/l'ultima} da temere. Si sbagliava.",
    "{A} cambia formazione: da due a uno, {V} è fuori. ¦ Dopo {durata} in coppia, un annuncio sbrigativo.",
    "Divorzio: {A} manda fuori {V:il suo compagno/la sua compagna}. ¦ Niente avvocati: il pubblico fa da testimone.",
    "{A} manda {V} fuori {col_o}: coppia a uno. ¦ Era la più affiatata dell'Arena.",
    "{A} {V:lo/la} sorprende {col_o}: {V} è fuori. ¦ {V} controllava ogni angolo, tranne il pericolo vero: {A:il suo compagno/la sua compagna}.",
    "{A} accelera la fine {col_o}: {V} è fuori. ¦ «Insieme fino alla fine,» dicevano {A} e {V}."
  ],
  "tradisce|e=uccide|cp=1|tono=crudo": [
    "{A} uccide {V:il suo compagno/la sua compagna} {col_o}. ¦ Dopo {durata}, un tradimento spietato.",
    "{A} abbatte {V} {col_o}: è fuori. ¦ Niente aiuto dalla coppia, stavolta.",
    "{A} tradisce {V} {col_o}: {V} muore. ¦ Tradit{V:o/a} da {A:un compagno/una compagna} di coppia."
  ],
  "tradisce|e=uccide|dur=lunga": [
    "{A} si volta e colpisce {V} {col_o}: è fuori. ¦ Dopo {durata} insieme nessuno se l'aspettava. Un'amicizia solida, finita male.",
    "{V} è eliminat{V:o/a} da {A} {col_o}. ¦ Tutta quella strada fatta insieme, per {durata}, buttata via.",
    "{A} colpisce {V}: {V} è fuori in un secondo. ¦ {A} aspetta {durata} prima di colpire: tutta quella pazienza.",
    "{A} manda {V} fuori dai giochi {col_o}. ¦ Dopo {durata}, decide che {V} è un peso e riparte con meno bagaglio.",
    "{A} chiude i conti {col_o}: {V} è fuori. ¦ Bilancio dell'alleanza dopo {durata}: ottimi rapporti, nessun guadagno.",
    "{A} chiude l'alleanza {in_p}: {V} è fuori. ¦ Dopo {durata}, e gli altri, a casa, urlano."
  ],
  "tradisce|e=uccide|tono=crudo": [
    "{A} uccide {V} alle spalle {col_o}. ¦ Dopo {durata}, {V} si fida ancora una volta: l'ultima.",
    "{A} spezza tutto {col_o}: {V} muore. ¦ Dopo {durata} insieme, {V} ha ancora la faccia di chi non ci crede.",
    "{A} uccide {V}, come si taglia un filo. ¦ {V} si fidava di {A}.",
    "{A} uccide {V}: niente «ci vediamo dopo». ¦ Dopo {durata} {V} lo diceva ancora. Previsione sbagliata.",
    "{A} colpisce {V} come previsto: {V} muore. ¦ {A} progetta il colpo da {durata}: almeno non ha dovuto improvvisare.",
    "{A} abbatte {V} alle spalle: {V} cade. ¦ Senza avvisare. Dopo {durata}, un addio piuttosto sbrigativo."
  ],
  "tradisce|e=uccide|tono=leggero": [
    "{A} scaraventa {V} fuori gioco {col_o}. ¦ {V} finisce con le gambe all'aria e un broncio enorme.",
    "{A} tradisce {V}: {V} è fuori dall'Arena. ¦ Dopo {durata}, come un tappo di spumante.",
    "«Niente di personale!» {A} manda {V} fuori. ¦ In barella, con un cerotto e un giro su sé stess{V:o/a}.",
    "{A} risponde: {V} è fuori con un bernoccolo. ¦ {V} credeva che un'amicizia di {durata} contasse qualcosa."
  ],
  "trappola_mette": [
    "{A} nasconde la tagliola e si allontana soddisfatt{A:o/a}. ¦ Annotando mentalmente dove non andare.",
    "{A} mette la tagliola dove passano tutti. ¦ Cioè dove passerà qualcuno di sfortunato.",
    "{A} apre una tagliola e la nasconde sotto i detriti. ¦ Con pazienza da artigiano. Il tocco finale è un piccolo inchino.",
    "{A} fissa la tagliola con due sassi. ¦ Un investimento: prima o poi qualcuno paga.",
    "{A} prepara la tagliola con la cura di una torta. ¦ Ora basta che qualcuno ci metta il piede.",
    "La tagliola sparisce nella polvere e {A} ammira. ¦ Come si ammira un quadro.",
    "{A} apre una tagliola e la lascia ben nascosta. ¦ Un regalo per il primo sfidante che passa.",
    "{A} sparge terra su una tagliola e fa un passo indietro. ¦ Si convince che nessuno la noterà.",
    "{A} nasconde una tagliola dove nessuno guarda. ¦ Fischietta mentre lo fa: la trappola ha l'aria di un sasso innocuo.",
    "{A} sistema e mimetizza una tagliola. ¦ Si pulisce le mani come dopo una lunga giornata di lavoro.",
    "Un colpetto alla molla e la tagliola di {A} è pronta. ¦ Cerca solo un piede con cui fare amicizia.",
    "{A} nasconde una tagliola con cura. ¦ Chi ci cadrà avrà almeno il conforto di un lavoro fatto bene.",
    "La tagliola di {A} è ormai invisibile. ¦ Il momento più bello è adesso: nessuno ci ha ancora messo il piede.",
    "{A} piazza una tagliola con un sorrisetto. ¦ Se qualcuno passa di qui, il sorrisetto diventa una promessa.",
    "{A} mimetizza una tagliola e se ne va all'indietro. ¦ La punta con un bastoncino per non lasciare orme.",
    "{A} seppellisce una tagliola quasi del tutto. ¦ Quel «quasi» è lì per dare una chance a chi sa guardare.",
    "{A} nasconde la tagliola e torna a controllarla. ¦ Ogni due minuti. Le trappole sono come le pentole: a guardarle non scattano.",
    "{A} mette la tagliola dove sembrerà una scorciatoia. ¦ Un passo largo qui, un ramo spostato là.",
    "{A} apre la tagliola e la ricopre di terra. ¦ Con un grugnito. Non è un gesto elegante, ma dovrebbe funzionare.",
    "{A} dedica alla tagliola più tempo che a sé stess{A:o/a}. ¦ Ora è la cosa più curata dell'Arena.",
    "La tagliola di {A} è pronta: aspetta il primo piede. ¦ Non ha preferenze: lo adotta.",
    "{A} lascia una tagliola e se ne va. ¦ Regalo senza biglietto: il destinatario lo riceverà di persona."
  ],
  "trappola_mette|p=bosco": [
    "Nel Bosco {A} copre una tagliola con foglie e rametti. ¦ In mezzo a tanto verde, un po' di cattiveria in più passa inosservata."
  ],
  "trappola_mette|p=forz": [
    "{A} nasconde una tagliola tra le casse. ¦ Sotto un velo di polvere. Chi viene per un bottino rischia di prenderne un altro."
  ],
  "trappola_mette|p=grotte": [
    "Nelle Grotte {A} piazza una tagliola nell'ombra. ¦ Il buio fa il lavoro sporco e la tagliola si prende il merito."
  ],
  "trappola_mette|p=lago": [
    "Al Lago {A} affonda una tagliola nella sabbia. ¦ Nessuno guarda dove cammina quando guarda l'acqua."
  ],
  "trappola_mette|p=palude": [
    "Nella Palude {A} nasconde una tagliola tra le canne. ¦ Il fango fa il resto del lavoro di mimetizzazione."
  ],
  "trappola_mette|p=relitto": [
    "Sul Relitto {A} sistema una tagliola sotto un'asse. ¦ Mezza marcia: su una nave arenata, ogni scricchiolio sembra normale."
  ],
  "trappola_mette|p=rovine": [
    "Tra le Rovine {A} infila una tagliola nei calcinacci. ¦ Qui niente è a posto, quindi niente insospettisce."
  ],
  "trappola_mette|p=vetta": [
    "Sulla Vetta {A} nasconde una tagliola tra i sassi. ¦ Il panorama è mozzafiato e la tagliola vuole fare la sua parte."
  ],
  "trappola_mette|p=vulc": [
    "{A} infila una tagliola in una crepa del Vulcano. ¦ Se non scatta la tagliola, prima o poi scatta il Vulcano."
  ],
  "trappola|e=ferisce": [
    "{V} mette il piede nella tagliola di {A}. ¦ Si libera, e zoppica con la dignità di chi finge che sia colpa del terreno.",
    "{V} pesta la tagliola di {A} e si libera ferit{V:o/a}. ¦ Ha imparato una parola nuova: ora ha un lessico arricchito.",
    "{V} cade nel tranello di {A} e si sgancia. ¦ Porta via un livido e una rabbia da consegnare a {A}.",
    "La tagliola di {A} stringe il piede di {V}. ¦ Si libera con l'unico argomento che ha: la forza. Ferit{V:o/a}, ma in gara.",
    "{V} inciampa nella trappola di {A}: ferit{V:o/a}. ¦ Urla qualcosa di poco elegante e si libera con le mani sporche.",
    "{V} pesta la tagliola di {A} e si strappa via. ¦ Zoppica, furios{V:o/a}. {A} non c'è, ma la furia ha già un indirizzo.",
    "La tagliola di {A} chiude la caviglia di {V}. ¦ {V} resta in gara, ma con un piede di cattivo umore.",
    "La tagliola di {A} morde la gamba di {V}. ¦ {V} la apre a forza e se ne va zoppicando: la gamba è offesa, l'orgoglio pure.",
    "{V} sbaglia un passo: {A} {V:lo/la} ferisce di tagliola. ¦ Esce dalla morsa con un piede malconcio e un nuovo rispetto per il terreno.",
    "La tagliola di {A} morde il polpaccio di {V}. ¦ Dopo un po' di sforzi e di brutte parole, {V:lo/la} lascia andare.",
    "{V} cade nella trappola di {A}: gamba malconcia. ¦ Se la cava e resta in gara. L'Arena è così: il conto lo presenta a rate.",
    "La tagliola di {A} prende {V}, ferit{V:o/a}. ¦ {A} avrebbe pagato per vedere la scena. {V} si libera con un sibilo.",
    "La tagliola di {A} ferisce il piede di {V}. ¦ {V} calcola male un passo, la tagliola benissimo. Ma resta in gara.",
    "La tagliola di {A} scatta su {V}: ferit{V:o/a}. ¦ Urla, e per un attimo tutta l'Arena sa dove si trova. Ma in piedi.",
    "{V} si libera dalla tagliola di {A}, zoppicando. ¦ Con uno strattone e grande convinzione: come se fosse una scelta di stile."
  ],
  "trappola|e=uccide": [
    "{V} pesta la tagliola di {A} ed è fuori. ¦ Piede messo dove non doveva.",
    "La tagliola di {A} scatta su {V}: è fuori. ¦ Quella trappola aspettava da un pezzo di essere utile: desiderio avverato.",
    "{V} finisce nella tagliola di {A} ed è fuori. ¦ Chi l'ha messa se n'è andat{A:o/a} a fare altro.",
    "Un clac: {V} è fuori per la tagliola di {A}. ¦ La tagliola aveva ragione.",
    "La tagliola di {A} mette fuori {V}. ¦ Cammina distratt{V:o/a}: lezione sul guardare dove si mette il piede. Costo: la gara.",
    "Il tranello di {A} si chiude: {V} è fuori. ¦ Pensava ad altro: un colpo secco e l'Arena perde un altro sfidante.",
    "{V} cade nella tagliola di {A}: è fuori. ¦ Qualcuno doveva avvisar{V:lo/la}. L'Arena ha pensato che fosse più divertente di no.",
    "{V} mette il piede nella trappola di {A}: fuori. ¦ Come in una pantofola. Poi la pantofola morde.",
    "{V} inciampa nella tagliola di {A}: fuori gioco. ¦ Il rumore è un clac, la sorpresa è totale.",
    "{V} arriva sulla tagliola di {A}: è fuori. ¦ La tagliola aveva aspettato con pazienza: {V} le fa la sorpresa.",
    "La tagliola di {A} lavora da sola: {V} è fuori. ¦ {A} non c'è nemmeno: ha delegato tutto.",
    "Il tranello di {A} aspetta {V}: arriva ed è fuori. ¦ Più pazienza di tutti gli sfidanti messi insieme, e la pazienza è premiata.",
    "{V} passa dove {A} ha messo la tagliola: è fuori. ¦ Convint{V:o/a} che il posto fosse libero. Lo era, ma non da tagliole.",
    "Clac: la tagliola di {A} chiude la gara di {V}. ¦ Era sicur{V:o/a} di non fare rumore. La tagliola ha obiettato.",
    "{V} sbaglia passo sulla tagliola di {A}: fuori. ¦ Ne chiedeva mezzo, ne ha avuto uno intero: troppa generosità."
  ],
  "trappola|e=uccide|tono=crudo": [
    "La tagliola di {A} si chiude su {V}: fine. ¦ Un colpo secco. Una lezione sul guardare dove si cammina: costosa, e senza bis.",
    "{V} pesta la trappola di {A} e muore all'istante. ¦ Le fauci si serrano. Il pubblico applaude la tagliola più di {V}.",
    "La trappola di {A} morde e {V} crolla. ¦ Quella trappola ha lavorato gratis, e ha lavorato bene.",
    "{V} muore al primo colpo della tagliola di {A}. ¦ Urla una volta. Nessuna replica, nessuna lamentela.",
    "La trappola di {A} scatta e {V} cade, mort{V:o/a}. ¦ {A} ne sarebbe orgoglios{A:o/a}, se lo venisse a sapere.",
    "La trappola di {A} scatta: {V} muore. ¦ Un clac sordo: quella trappola ha fatto una cosa in vita sua, e benissimo."
  ],
  "trappola|e=uccide|tono=leggero": [
    "{V} pesta la tagliola di {A}: fuori, in barella. ¦ Clac! Vola in aria, ricade con un bernoccolo e {V:lo/la} portano via gli organizzatori.",
    "{V} resta appes{V:o/a} alla tagliola di {A}: fuori. ¦ Per l'orlo dei pantaloni. Sventola bandiera bianca e lascia la gara.",
    "Clac! {V} resta agganciat{V:o/a} per la scarpa ed è fuori. ¦ I giudici fischiano: niente ricorso.",
    "{V} finisce nella tagliola di {A} ed esce. ¦ Tonfo da cartone animato, poi saluta il pubblico con la faccia schiacciata."
  ],
  "trova": [
    "{A} trova {o}. ¦ Non era in programma, ma le partite danno anche queste sorprese.",
    "{A} vede per caso {il_o}, mezz{o:o/a} copert{o:o/a} di foglie. ¦ {A} si chiede quanti ci siano passati accanto.",
    "{A} inciampa su qualcosa: è {o}. ¦ Sarebbe stato più bello senza il ruzzolone.",
    "Qualcuno ha perso {o} e {A} {o:lo/la} tiene. ¦ {A} fa finta di essere dispiaciut{A:o/a}.",
    "{A} guarda intorno, poi si china: {o}. ¦ Nessuno ha visto niente.",
    "{A} trova {o} proprio quando serviva. ¦ Fortuna cieca o fortuna furba?",
    "{A} rigira {il_o} tra le mani. ¦ Si chiede che storia abbia. Non lo sa e non lo saprà mai.",
    "{A} trova {o} abbandonat{o:o/a} e {o:lo/la} prende. ¦ Nessun biglietto, nessun cartello. {A} non fa domande.",
    "{A} scova {o} tra le cose abbandonate. ¦ Una piccola vittoria in una giornata che non regala nulla.",
    "{A} trova {o} e scoppia in una risatina. ¦ Nessuno l'ha mai vist{A:o/a} così content{A:o/a}.",
    "Qualcosa luccica: {A} si avvicina e scopre {o}. ¦ Il cuore riprende a battere.",
    "{A} fa un passo in più del previsto e trova {o}. ¦ A volte la curiosità paga.",
    "Dopo una lunga ricerca {A} trova {o}. ¦ Non è quello che sognava, ma {o:lo/la} accetta senza storie.",
    "{A} trova {o} sotto una pietra. ¦ Aveva dato per persa la speranza: guarda il cielo e ringrazia.",
    "{A} trova {o} e {o:lo/la} mette via. ¦ Con la fretta di chi teme che qualcuno cambi idea."
  ],
  "trova|o=arco": [
    "{A} trova un arco e tende la corda. ¦ La lascia andare e il «tong» rimbalza ovunque: tanto per annunciarsi.",
    "{A} raccoglie un arco {in_p}, senza faretra. ¦ L'ottimismo non costa niente.",
    "{A} trova un arco e si mette in posa da {A:eroe/eroina}. ¦ Manca solo la colonna sonora e qualcuno che {A:lo/la} riprenda.",
    "{A} trova un arco di legno chiaro e lo mette a tracolla. ¦ Prova a camminare con disinvoltura: ci riesce a metà.",
    "{A} trova un arco tra le pietre e mira a una nuvola.",
    "{A} trova un arco e non sa da che parte si tiene. ¦ Ci mette un minuto a capirlo, poi sorride come se l'avesse sempre saputo.",
    "{A} trova un arco {in_p} e ne pizzica la corda. ¦ Nota perfetta, ma qui non si fa musica.",
    "{A} trova un arco e lo accarezza. ¦ Come un animale domestico: tra le cose che non mordono, è già al primo posto."
  ],
  "trova|o=ascia": [
    "{A} trova un'ascia. ¦ Manico liscio, peso perfetto: finalmente un attrezzo che non fa domande.",
    "{A} trova un'ascia conficcata in un ceppo. ¦ Tira, tira, tira e alla fine il ceppo viene via con l'ascia.",
    "{A} scopre un'ascia tra le cose abbandonate. ¦ Ci passa il pollice sul filo. Ahi.",
    "{A} trova un'ascia e pensa alla legna per il fuoco. ¦ Il secondo pensiero è meglio non dirlo.",
    "{A} raccoglie un'ascia dimenticata a terra. ¦ Con la cura di chi porta un bambino addormentato.",
    "{A} trova un'ascia e la soppesa. ¦ Il peso è giusto per spaccare la legna e per ogni altra idea che {A:gli/le} venga.",
    "{A} sposta un telo e sotto trova un'ascia. ¦ Pesante come un'idea cattiva. La prende lo stesso.",
    "{A} prova a mezz'aria un'ascia dal manico scheggiato. ¦ Non sarà affilata, ma bastano il peso e l'espressione."
  ],
  "trova|o=borraccia": [
    "{A} trova una borraccia con dentro un dito d'acqua. ¦ In un'Arena così, è un patrimonio.",
    "{A} scuote la borraccia trovata: dentro qualcosa balla. ¦ Se è acqua, è una festa; se è altro, è una sorpresa.",
    "{A} scova una borraccia e la bacia sul tappo. ¦ Prima di rendersene conto.",
    "{A} trova una borraccia ammaccata ma intera. ¦ Come tutti qui: ammaccata ma intera. Il paragone non porta fortuna.",
    "{A} trova una borraccia e fantastica di cascate.",
    "{A} battezza una borraccia dal nome illeggibile. ¦ Ne sceglie uno suo: ora è ufficialmente sua.",
    "{A} trova una borraccia e se la lega alla cintura. ¦ Con aria da {A:veterano/veterana}.",
    "{A} trova una borraccia e pensa solo ad acqua. ¦ Il primo pensiero è: acqua. Il secondo è: ancora acqua."
  ],
  "trova|o=cibo": [
    "{A} trova del cibo e lo stomaco gorgoglia di gioia. ¦ Così forte che lo sentono anche i vicini di Arena.",
    "{A} trova una sacca di provviste {in_p}. ¦ La apre e rimane in silenzio, come davanti a un tesoro. Poi addenta.",
    "{A} scioglie il nodo di un pacco di cibo. ¦ Con calma, come se dentro ci fosse un regalo: c'è, in effetti.",
    "{A} scova del cibo seguendo il naso. ¦ Il naso fa da bussola, lo stomaco da capitano. La dignità è rimasta indietro.",
    "{A} trova pane duro, una mela e qualcosa di secco. ¦ Lo chiama banchetto.",
    "{A} trova un fagotto di provviste e lo annusa. ¦ Decide di non fare domande sulla data.",
    "{A} trova del cibo e pensa a una cena a lume di candela. ¦ Poi torna al presente.",
    "{A} trova la merenda che qualcuno ha perso. ¦ Ne approfitta con gratitudine e senza nessun rimorso."
  ],
  "trova|o=coltello": [
    "{A} trova un coltello e gli promette fedeltà. ¦ È la prima alleanza della partita, ed è già la più solida.",
    "{A} scova un coltello. ¦ Finora la sua arma migliore era l'aria da dur{A:o/a}: ora almeno ha una punta vera.",
    "Un coltello spunta {in_p}: {A} lo raccoglie. ¦ Con due dita, come se potesse mordere.",
    "{A} trova un coltello e si sente più sicur{A:o/a}. ¦ Che è pericoloso quanto un coltello.",
    "{A} trova un coltello da cucina. ¦ Si sente a casa, ma qui non c'è nessuno da invitare, solo da evitare.",
    "Un coltello luccica {in_p} e {A} lo raccoglie. ¦ Con garbo: a quanto pare un luccichio è l'unica cosa gratis nell'Arena.",
    "{A} trova un coltello arrugginito. ¦ Farebbe paura anche solo per l'igiene. La punta, però, c'è.",
    "{A} raccoglie un coltello abbandonato {in_p}. ¦ Non si chiede di chi fosse: le domande sono per chi ha tempo."
  ],
  "trova|o=corda": [
    "{A} trova una corda e pensa a mille usi. ¦ Poi pensa agli altri sfidanti e ne restano due.",
    "{A} raccoglie una corda e guarda gli altri sfidanti. ¦ Con occhio nuovo: ognuno ha almeno una caviglia.",
    "{A} scova una corda e prova un nodo. ¦ Il nodo si scioglie da solo: bene, ci sarà tempo per esercitarsi.",
    "{A} trova una corda robusta e se la mette a tracolla. ¦ Ora ha l'aspetto di {A:un alpinista/un'alpinista} e l'anima di {A:un malintenzionato/una malintenzionata}.",
    "{A} trova una corda e la tende tra i pugni: regge. ¦ Manca solo un volontario per il collaudo vero.",
    "{A} trova una corda e comincia a tirarla. ¦ Non finisce più: ormai non è un ritrovamento, è un impegno.",
    "{A} districa una corda aggrovigliata nodo per nodo. ¦ Con pazienza infinita. Serve per fare altri nodi, più cattivi.",
    "{A} trova una corda e non ha ancora un piano. ¦ In compenso ha già la faccia di chi ne avrà uno brutto."
  ],
  "trova|o=kit": [
    "{A} trova un kit medico. ¦ Con la croce quasi sbiadita. Chi l'ha lasciato qui? Meglio non chiedere.",
    "{A} trova un kit medico sigillato e lo stringe al petto. ¦ Finalmente una cosa, qui dentro, che non cerca di fare male.",
    "{A} trova un kit medico e si sente invincibile. ¦ Dura finché non ricorda che il kit cura, ma non para i colpi.",
    "{A} trova un kit medico: una scatola con la croce. ¦ In un'Arena dove tutto fa male sembra uno scherzo.",
    "{A} trova un kit medico, lo apre, annusa, richiude. ¦ Odore di farmacia, il più bell'odore possibile.",
    "{A} trova un kit medico e lo nasconde subito. ¦ Nell'Arena una garza vale più di un amico, e costa meno.",
    "{A} trova un kit medico dimenticato da uno sfidante. ¦ Ringrazia chi l'ha perso, in silenzio.",
    "{A} trova un kit medico con le istruzioni illustrate. ¦ Ottimo, a patto di restare in gara abbastanza da leggerle."
  ],
  "trova|o=lancia": [
    "{A} trova una lancia più alta di sé. ¦ Per ora è difficile dire chi porta chi.",
    "{A} trova una lancia lasciata lì e la prende. ¦ Era un'attesa lunga, e finalmente ha un lavoro.",
    "{A} inciampa in una lancia e finisce a terra. ¦ Il primo scontro dell'Arena l'ha vinto la lancia.",
    "{A} scova una lancia con la punta lucida. ¦ Come uno specchio: ci si vede dentro la propria faccia preoccupata.",
    "{A} trova una lancia e prova a camminarci insieme. ¦ Fa un rumore da pellegrino, ma è un inizio.",
    "{A} trova una lancia mezza nascosta e la sfila piano. ¦ Trattenendo il fiato. Neanche fosse una bomba.",
    "{A} trova una lancia {in_p} e la fa roteare. ¦ Per poco non infilza un cespuglio innocente.",
    "{A} trova una lancia dritta e solida. ¦ Ha subito l'aria di chi sa usarla, finché non deve usarla."
  ],
  "trova|o=pistola": [
    "{A} trova una pistola. ¦ Non sa nemmeno se è carica, ma tenerla in mano cambia l'aria intorno.",
    "{A} tira fuori una pistola nascosta in un sacco. ¦ Con due dita, come un pesce da non toccare.",
    "{A} scopre una pistola tra le cose lasciate da altri. ¦ Controlla tre volte che nessuno guardi.",
    "{A} prende una pistola abbandonata. ¦ La guarda e si chiede perché non l'abbiano data a tutti, all'inizio.",
    "{A} trova una pistola e se la infila in tasca. ¦ Con aria innocente. Peccato che ora cammini come una persona armata.",
    "{A} trova una pistola e prova la faccia da dur{A:o/a}. ¦ Riesce solo a sembrare molto concentrat{A:o/a}.",
    "{A} prende una pistola, la posa, la riprende. ¦ Il galateo delle armi richiede tre ripensamenti.",
    "{A} trova una pistola dentro uno stivale vuoto. ¦ Strana scelta di nascondiglio, ottima scelta di ritrovamento."
  ],
  "trova|o=tagliola": [
    "{A} trova una tagliola e la tiene a distanza di braccio. ¦ Come un animale che potrebbe svegliarsi.",
    "{A} prende una tagliola arrugginita, aperta. ¦ Con la delicatezza di chi disinnesca una bomba senza saperlo fare.",
    "{A} scova una tagliola sotto un mucchio di foglie. ¦ Per fortuna l'ha vista prima di inciampare.",
    "{A} trova una tagliola vedendola, non calpestandola. ¦ Una differenza che apprezza moltissimo.",
    "{A} solleva una tagliola con due dita.",
    "{A} trova una tagliola e decide di tenerla. ¦ Il primo istinto è lanciarla via. Il secondo è tenerla. Vince il secondo.",
    "{A} trova una tagliola con la molla ancora tesa. ¦ Ha il carattere di un cane da guardia e la pazienza di un creditore.",
    "{A} raccoglie una tagliola lasciata {in_p}. ¦ Fa i conti: un oggetto, tanti sfidanti, zero rimorsi."
  ],
  "trova|p=bosco": [
    "Sotto il muschio del Bosco {A} trova {o}. ¦ Per anni nessuno ne ha avuto bisogno; adesso {o:lo/la} vogliono tutti.",
    "Un raggio tra i rami punta {o}: {A} {o:lo/la} trova. ¦ {A} pensa a un segno del destino: di solito il destino è meno puntuale."
  ],
  "trova|p=forz": [
    "{A} pesca {o} tra le casse sfondate. ¦ Il Forziere è un disastro: nel caos, anche i resti sono un affare.",
    "{A} trova {o} negli angoli del Forziere. ¦ Sembra vuoto. Tutti guardano le casse grandi: gli angoli sono per i furbi."
  ],
  "trova|p=grotte": [
    "{A} inciampa su {o} nelle Grotte. ¦ Nessuno ha visto la figuraccia: le Grotte, almeno, sanno tacere.",
    "In fondo alle Grotte {A} trova {o}. ¦ Ci arriva a quattro zampe: dignità zero, bottino uno."
  ],
  "trova|p=lago": [
    "{A} entra nel Lago a prendere {o}. ¦ Acqua fino alle ginocchia, e scarpe che fanno glu glu a ogni passo.",
    "Un'onda del Lago deposita {o} ai piedi di {A}. ¦ Il Lago non regala niente: sta ancora decidendo cosa chiedere in cambio."
  ],
  "trova|p=palude": [
    "Dal fango della Palude {A} tira fuori {o}. ¦ Con uno schiocco e una smorfia di disgusto.",
    "{A} pesca {o} tra le canne della Palude. ¦ Braccio fino alla spalla: meglio non chiedere cos'ha toccato."
  ],
  "trova|p=relitto": [
    "Tra le assi del Relitto {A} trova {o}. ¦ La nave non è mai arrivata in porto; il carico, a quanto pare, sì.",
    "{A} apre un baule del Relitto e trova {o}. ¦ Mezzo marcio: è l'unica cosa della nave che abbia ancora un futuro."
  ],
  "trova|p=rovine": [
    "{A} trova {o} sotto un muro delle Rovine. ¦ Il villaggio non ce l'ha fatta, {o} sì.",
    "{A} trova {o} avvolt{o:o/a} in uno straccio. ¦ In una cantina senza tetto. Chi l'ha mess{o:o/a} lì aveva dei progetti."
  ],
  "trova|p=vetta": [
    "Sulla Vetta {A} trova {o} tra le rocce. ¦ La vista da quassù è splendida: peccato che si veda anche chi arriva.",
    "Lassù {A} trova {o} tra le rocce. ¦ Il vento fa lacrimare, ma {A} giura che è per l'emozione."
  ],
  "trova|p=vulc": [
    "{A} afferra {o} sul Vulcano e {o:lo/la} molla: scotta. ¦ Riprova con la manica, e funziona.",
    "{A} vede {o} nella cenere e corre a prender{o:lo/la}. ¦ Il Vulcano sbuffa e {A} salta come un gatto."
  ],
  "vendetta|e=ferisce": [
    "{A} ferisce {V}, che scappa. ¦ Lascia una scia e un sacco di scuse.",
    "{A} ferisce {V}, che si trascina via. ¦ {V} mormora che non era niente di personale.",
    "{V} scappa ferit{V:o/a} dal colpo di {A}. ¦ Il conto si salda a metà.",
    "{V} incassa il colpo di {A} e scappa. ¦ Se la dà a gambe con il resto del rispetto.",
    "{A} lascia il segno su {V}, che scappa ferit{V:o/a}. ¦ Lasciando indietro la dignità.",
    "{A} ferisce {V} e {V:lo/la} lascia andare. ¦ L'avviso era chiaro.",
    "{A} versa un acconto a {V}, che scappa. ¦ Sul vecchio torto, in attesa del saldo.",
    "{V} scappa ferit{V:o/a} e {A} lascia correre. ¦ {V} giura che era un malinteso: {A} ha già detto la sua."
  ],
  "vendetta|e=respinge": [
    "{A} attacca {V} e resta ferit{A:o/a}. ¦ Per un vecchio torto si prende un torto nuovo.",
    "{V} respinge {A} e {A:lo/la} lascia ferit{A:o/a}. ¦ A rivedere i piani di vendetta.",
    "{A} vuole la rivincita su {V} e resta ferit{A:o/a}. ¦ Se ne riparla a data da destinarsi.",
    "{V} ferisce {A} con un colpo vero. ¦ {A} ci mette la rabbia, {V} la mira. Vince la mira.",
    "{V} respinge {A}, che si tiene il fianco, ferit{A:o/a}. ¦ {V} è ancora in piedi, e un po' soddisfatt{V:o/a}.",
    "{V} respinge {A}, che indietreggia ferit{A:o/a}. ¦ {A} sperava di chiudere il debito: {V} non è dello stesso avviso.",
    "{A} passa da {V} per vendicarsi e riparte ferit{A:o/a}. ¦ Servizio pessimo: voto uno.",
    "{A} resta ferit{A:o/a}, {V} perde un po' di fiato. ¦ Tra i due stavolta non c'è un vincitore vero."
  ],
  "vendetta|e=ribalta": [
    "{V} fa un passo di lato: {A} è fuori dai giochi. ¦ {A} era lanciat{A:o/a} per la vendetta.",
    "{V} rispedisce {A} {col_o2}: è fuori. ¦ Una vendetta con ricevuta di ritorno.",
    "{V} manda fuori {A}, che attacca per rancore. ¦ Il rancore resta nell'Arena, {A} no.",
    "{V} sorprende {A} {col_o2}: è fuori. ¦ «Peggio non può andare», pensa {A}. {V} dimostra il contrario.",
    "{V} risponde alla vendetta ed elimina {A}. ¦ {A} puntava a una vendetta in grande stile: finita in un'uscita di scena.",
    "{V} ribalta il tavolo: {A} lascia l'Arena. ¦ {A} credeva di avere il vantaggio.",
    "{V} respinge {A} {col_o2}: è fuori. ¦ Mai attaccare con la rabbia e basta: {A} lo impara da {V}.",
    "La vendetta si spegne: {V} elimina {A}. ¦ Dura il tempo di un respiro.",
    "{V} si difende {col_o2}: {A} è fuori. ¦ {A} aveva pianificato tutto, tranne {V} che sapeva difendersi.",
    "{A} attacca {V}, che {A:lo/la} congeda: è fuori. ¦ Almeno ci prova."
  ],
  "vendetta|e=scappa": [
    "{V} sfugge a {A} e schizza via, illes{V:o/a}. ¦ {A} resta con la vendetta in mano e nessuno a cui consegnarla.",
    "{V} scappa da {A}, illes{V:o/a}. ¦ {V} ha un solo allenamento: scappare. {A} guarda la polvere.",
    "{V} sparisce nel nulla: {A} abbraccia l'aria. ¦ La vendetta di {A} prende il vento.",
    "{A} ha {V} a un passo, ma {V} sfugge illes{V:o/a}. ¦ {V} è un'anguilla.",
    "{V} sente {A} arrivare e scappa in tempo. ¦ {V} ha il fiuto per i guai.",
    "{A} insegue {V}, che ha più fiato e scappa. ¦ {A} resta con la vendetta in canna."
  ],
  "vendetta|e=uccide": [
    "{A} salda il conto con {V} {col_o}: è fuori. ¦ {A} aspettava da tempo.",
    "{A} chiude con {V} {col_o}: è fuori. ¦ Non perde tempo.",
    "{A} fa uscire di scena {V} {col_o}. ¦ Certe storie si chiudono presto.",
    "{A} non ha dimenticato: {col_o}, {V} è fuori. ¦ {V} sperava nella sua cattiva memoria.",
    "{A} incrocia {V}: {col_o}, è eliminat{V:o/a}. ¦ Era scritto che le loro strade si sarebbero incrociate. Il saluto è breve.",
    "{A} punisce {V} {col_o}: è fuori dall'Arena. ¦ {A} si ricorda ogni torto. {V} ne ha fatto uno di troppo.",
    "{A} si vendica {in_p}: {V} è fuori. ¦ Vendetta servita fredda: {A} ci mette il rancore, {V} la faccia.",
    "{A} ritrova {V} e {V:lo/la} manda fuori. ¦ «Sapevo che ci saremmo rivisti.»",
    "{V} rivede {A} ed è subito eliminat{V:o/a}. ¦ {V} non si aspettava di rivedere {A} così presto.",
    "{A} e {V} si guardano: {V} è fuori. ¦ Nessuna grande parola."
  ],
  "vendetta|e=uccide|tono=crudo": [
    "{A} abbatte {V} {col_o} e {V} cade. ¦ Aveva aspettato questo momento: non c'è più niente da dire.",
    "{A} colpisce {V} {col_o} e {V} muore. ¦ Aveva un vecchio rancore: un solo colpo, e senza un respiro.",
    "{A} si avvicina a {V}: {col_o}, è fuori. ¦ Fa quello che aveva giurato di fare: tutto finito.",
    "{A} colpisce {V} {col_o}: resta a terra. ¦ {V} aveva fatto la sua scelta e adesso {A} fa la sua."
  ],
  "vendetta|perche=abbandona|e=uccide": [
    "{A} manda {V} fuori {col_o}, dopo l'addio. ¦ Ha avuto tanto tempo per pensare.",
    "{A} ritrova {V} {in_p}: è fuori. ¦ {V} era sparit{V:o/a} senza dire niente. {A} {V:gli/le} dice tutto.",
    "{A} lascia {V} fuori dai giochi {col_o}. ¦ Prima {V} lascia {A} in asso: una storia di abbandoni in due atti.",
    "{A} saluta {V} {col_o}: {V} è fuori. ¦ {V} aveva mollato {A} senza nemmeno salutare.",
    "{A} chiude l'alleanza: {V} esce di scena. ¦ L'alleanza era durata poco, il rancore molto di più."
  ],
  "vendetta|perche=attacco|e=respinge": [
    "{A} torna da {V}, che {A:lo/la} ferisce. ¦ Stavolta {V} è pront{V:o/a}.",
    "{V} respinge {A}, che resta ferit{A:o/a}. ¦ Una ferita in cambio, e il conto in sospeso resta dov'è.",
    "{A} cerca vendetta su {V} e si prende una ferita. ¦ Una vendetta così costa più di quanto rende.",
    "{A} insiste con {V} e resta ferit{A:o/a}. ¦ {A} era sicur{A:o/a} di vincere. {V} la pensa diversamente.",
    "{A} prova la rivincita su {V} e finisce ferit{A:o/a}.",
    "{V} non si fa sorprendere: {A} è ferit{A:o/a}. ¦ Con l'orgoglio ammaccato.",
    "Round due: vince {V}, {A} è ferit{A:o/a}. ¦ Tra {A} e {V}, una ferita come souvenir.",
    "{V} para il colpo di {A}, che resta ferit{A:o/a}. ¦ {A} aveva giurato di restituirlo: ora si lecca l'orgoglio."
  ],
  "vendetta|perche=attacco|e=uccide": [
    "{A} risponde a {V} {col_o}: è fuori. ¦ E chiude la conversazione.",
    "{A} manda {V} fuori {col_o}, per l'attacco. ¦ {A} ha una memoria eccellente per i torti subiti.",
    "{A} vuole il bis {col_o}: {V} è fuori. ¦ {V} aveva attaccato {A} e aveva perso.",
    "{A} ritrova {V} e {V:lo/la} manda fuori {col_o}. ¦ «Ti ricordi di me?»",
    "{A} archivia {V} {col_o}: {V} è fuori. ¦ C'era una pratica aperta: l'attacco di {V}.",
    "{A} corregge {V} {col_o}: è fuori dai giochi. ¦ {V} aveva attaccato {A}: un errore da scrivere sulla lavagna.",
    "{A} serve la vendetta {col_o}: {V} è fuori. ¦ Si dice che la vendetta sia un piatto da servire freddo.",
    "{A} chiude il conto con {V} {col_o}: è fuori. ¦ {A} aspettava questo momento da quando {V} si era fatt{V:o/a} avanti.",
    "{A} fa cambiare idea a {V}: è eliminat{V:o/a}. ¦ {V} credeva di averla fatta franca. {A} no.",
    "{A} riconosce {V} e {V:lo/la} manda fuori {col_o}. ¦ Da lontano, e senza dubbi su cosa fare.",
    "{V} assaggia il rancore di {A}: è fuori. ¦ Il rancore è fresco e ben conservato.",
    "{A} chiude la lite {col_o}: {V} è fuori. ¦ {V} l'aveva cominciata."
  ],
  "vendetta|perche=attacco|e=uccide|tono=crudo": [
    "{A} colpisce {V} {col_o}: non si rialza. ¦ {V} aveva voluto la guerra con {A}, e {A} gliel'ha portata.",
    "{A} colpisce {V} {col_o}: {V} muore. ¦ Attaccare {A}, sul momento, sembrava un'ottima idea.",
    "{A} non sbaglia {col_o}: {V} muore. ¦ {V} aveva puntato {A} e aveva fallito. Adesso tocca a {A}.",
    "{A} finisce il lavoro {col_o}: {V} muore. ¦ {V} aveva attaccato {A} a metà: i lavori a metà non pagano.",
    "{A} colpisce {V} {col_o}: cade. ¦ {A} ha una vecchia ruggine con {V}."
  ],
  "vendetta|perche=attacco|e=uccide|tono=leggero": [
    "{A} stende {V} {col_o}: fuori dai giochi. ¦ {V} aveva attaccato {A} e ora ha le stelline intorno alla testa.",
    "{A} ricambia la cortesia: {V} è fuori. ¦ {V} fa tre capriole, finisce nel cespuglio e viene ripescat{V:o/a}.",
    "«Ti avevo avvisat{V:o/a}!» {A} manda {V} fuori. ¦ {V} esce dall'Arena camminando di lato come un granchio."
  ],
  "vendetta|perche=compagno|e=respinge": [
    "{A} attacca {V} per {C}, ma resta ferit{A:o/a}. ¦ {V} si difende bene, e nessuno cade.",
    "Per {C}, {A} attacca {V} e ne esce ferit{A:o/a}. ¦ {A} ha l'entusiasmo, {V} il tempismo: vince il tempismo.",
    "{V} ferisce {A}, venut{A:o/a} per {C}. ¦ {V} vuole solo tenere la pelle. Vince {V}.",
    "{A} parla di {C}, ma {V} {A:lo/la} ferisce. ¦ {A} resta ferit{A:o/a} a metà frase.",
    "{A} grida «{C}!», ma {V} {A:lo/la} ferisce. ¦ Il grido diventa «ahi».",
    "{A} grida «per {C}!», ma {V} {A:lo/la} ferisce. ¦ «Non oggi,» risponde {V}: {A} si ritrova ferit{A:o/a} e senza fiato.",
    "{V} ferisce {A}, che voleva vendicare {C}. ¦ {C} resta da vendicare e {A} ferit{A:o/a}: due arretrati.",
    "{A} attacca {V} per {C} e resta ferit{A:o/a}. ¦ Prende un colpo non previsto: il programma è da rifare."
  ],
  "vendetta|perche=compagno|e=ribalta": [
    "{A} vuole vendicare {C}, ma {V} {A:lo/la} elimina. ¦ Almeno {C} non è più sol{C:o/a}.",
    "{A} attacca {V} per {C} ed esce di scena. ¦ {A} ci mette il cuore, ma il cuore da solo non basta.",
    "{V} manda fuori {A}, venut{A:o/a} per {C}. ¦ {A} segue {C} fuori dall'Arena.",
    "{A} grida «{C}!» e {V} {A:lo/la} manda fuori. ¦ Il grido finisce lì."
  ],
  "vendetta|perche=compagno|e=uccide": [
    "{A} vendica {C} {col_o}: {V} è fuori. ¦ «Ti ricordi di {C}?» {V} finge di no: la memoria è rinfrescata.",
    "{V} paga per {C}: {A} {V:lo/la} elimina. ¦ {V} credeva che eliminare {C} fosse gratis: ecco lo scontrino.",
    "{A} spunta {V} {col_o}: è fuori. ¦ La lista di {A} aveva un nome solo, quello di {V}.",
    "«È per {C}.» {A} elimina {V} {col_o}. ¦ {A} lo dice piano, {col_o} lo fa in fretta.",
    "{A} manda {V} da {C}, fuori dai giochi. ¦ Almeno {C} non si annoia.",
    "{V} è fuori {in_p}: {A} vendica {C}. ¦ {V} fa come se {C} non fosse mai esistit{C:o/a}. Idea sbagliata.",
    "Il problema era {A}: {V} è fuori {col_o}. ¦ {V} pensava di essersi liberat{V:o/a} del problema, e adesso è risolto.",
    "Per {C}, {A} mette fuori {V} {col_o}. ¦ {V} ha dedicato a {C} dieci minuti di rimorso e si crede a posto.",
    "{A} vendica {C} in silenzio: {V} è fuori. ¦ Non urla, non minaccia: {C} può stare tranquill{C:o/a}.",
    "{A} va al sodo per {C}: {V} è fuori. ¦ {V} protesta, ma il sodo è {col_o}.",
    "{A} fa l'appello per {C}: {V} è fuori. ¦ {V} aveva eliminato {C} e sperava di farla franca.",
    "{A} manda {V} fuori: scuse a {C} risparmiate. ¦ {V} pensava a come scusarsi. {A} {V:gli/le} risparmia la fatica.",
    "{A} è più svelt{A:o/a}: {V} è fuori, per {C}. ¦ {A} vede {V} e pensa a {C}. {V} pensa alle gambe.",
    "{A} porta i saluti di {C} a {V}: è fuori. ¦ Li consegna {in_p}."
  ],
  "vendetta|perche=compagno|e=uccide|tono=crudo": [
    "Un colpo di {A} per {C}: {V} muore. ¦ Il più breve funerale dell'Arena.",
    "{A} chiede i danni per {C}: {V} muore. ¦ {V} non fa in tempo a compilare il modulo.",
    "{A} pareggia per {C}: {V} muore {in_p}. ¦ {V} ha ucciso {C} e si credeva in vantaggio.",
    "{A} presenta {C} a {V}: {V} muore. ¦ {V} pensava che {C} fosse sol{C:o/a}. {A} {V:gli/le} presenta la famiglia.",
    "{A} vendica {C}: {V} muore {in_p}. ¦ Con la faccia di chi aveva letto male il regolamento.",
    "{A} colpisce {V} {col_o} per {C}: muore. ¦ {V} non capisce nemmeno da dove sia arrivato il colpo."
  ],
  "vendetta|perche=compagno|e=uccide|tono=leggero": [
    "{A} vendica {C} e manda {V} fuori gioco. ¦ Con le orecchie rosse e i capelli all'aria.",
    "{A} vendica {C}: {V} è fuori in barella. ¦ «Hai toccato {C:il mio compagno/la mia compagna}!» {A} ci mette tutta la rabbia che ha.",
    "{A} ripaga {V} per {C}: è fuori in barella. ¦ {V} aveva fatto fuori {C} ridendo: adesso ride meno.",
    "{A} manda {V} a rotoloni fuori, per {C}. ¦ Prima una ramanzina col dito puntato, poi la lezione è finita."
  ],
  "vendetta|perche=ferito|e=uccide": [
    "{A} ringrazia {V} a modo suo: è fuori. ¦ {V} aveva ferito {A}.",
    "{A} elimina {V} {col_o}. ¦ La ferita di {A} brucia ancora, ma {V} brucia di più.",
    "{A} rende il favore a {V} {col_o}: è fuori. ¦ {A} ha ancora il segno di {V} addosso.",
    "{A} restituisce il livido a {V}: è fuori. ¦ Con gli interessi.",
    "{A} zoppica fino a {V} e {V:lo/la} mette fuori. ¦ Per restituir{V:gli/le} il favore, {col_o}.",
    "«Mi hai fatto male.» {A} manda fuori {V}. ¦ Non aggiunge altro: finisce quello che {V} aveva cominciato."
  ],
  "vendetta|perche=ponte|e=uccide": [
    "{A} si vendica del ponte: {V} è fuori. ¦ Un tuffo che {A} non scorda.",
    "{A} incontra {V}: {col_o}, è fuori. ¦ Il ponte è crollato, ma {A} ha tenuto stretto il rancore.",
    "{V} non si salva da {A}: è fuori {col_o}. ¦ {A} si era salvat{A:o/a} per un pelo dal ponte tagliato.",
    "{A} salda i conti con {V} {col_o}: è fuori. ¦ Chi taglia le corde, prima o poi incontra chi ci era appeso."
  ],
  "vendetta|perche=ruba|e=uccide": [
    "{A} riscuote {il_ro} da {V}: è fuori. ¦ Il furto meno redditizio dell'Arena.",
    "{A} punisce {V:il ladro/la ladra} {V}: è fuori. ¦ {A} non perdona i ladri: {V} paga fino all'ultimo centesimo.",
    "{V} ha toccato {il_ro} di {A}: è fuori. ¦ Chi tocca la roba di {A} firma la sua condanna.",
    "{A} riprende {il_ro}: {V} è fuori. ¦ Con quella roba in tasca, {V} si sentiva in vacanza.",
    "{A} {V:lo/la} corregge {col_o}: {V} esce di scena. ¦ Rubare {il_ro} era stato lo sbaglio di {V}.",
    "{A} si fa risarcire: {V} è fuori. ¦ Per {il_ro} non accetta scuse, solo risarcimenti."
  ],
  "vendetta|perche=trappola|e=uccide": [
    "{A} elimina {V} {col_o} dopo la tagliola. ¦ {A} era finit{A:o/a} nella tagliola di {V}. Bel gioco del destino.",
    "{A} salda la tagliola {col_o}: {V} è fuori. ¦ {V} aveva piantato una tagliola e {A} ci era capitat{A:o/a} sopra.",
    "{A} arriva {in_p} {col_o}: {V} è fuori. ¦ {A} zoppica ancora per quella trappola, e {V} capisce subito.",
    "{A} risponde alla tagliola: {V} è fuori. ¦ La tagliola era un bel colpo, ma quello di {A} è ancora meglio."
  ],
  "vendetta|sorp=1|e=uccide": [
    "{A} esce dal buio {col_o} e {V} è fuori. ¦ Con un vecchio torto sotto braccio: {V} non fa in tempo a dire «eh?».",
    "{A} arriva nella notte {col_o}: {V} è fuori. ¦ {V} dormiva con un occhio solo, ma non è bastato.",
    "{A} vendica il torto di notte: {V} è fuori. ¦ {A} ha aspettato la notte. {V} aspettava solo l'ora di dormire.",
    "{A} sorprende {V} nel buio {col_o}: è fuori. ¦ {V} non ha paura del buio: doveva averne di {A}.",
    "{A} colpisce {V} nel sonno {col_o}: è fuori. ¦ {V} credeva il torto dimenticato: {A} ha un'ottima memoria."
  ],
  "via_insieme": [
    "{A} e {B} spariscono insieme al gong. ¦ Un cenno d'intesa.",
    "{A} afferra {B} per un braccio e corre. ¦ Gli altri combattano pure: loro hanno un appuntamento altrove.",
    "{A} e {B} scappano nella stessa direzione. ¦ Si guardano un secondo: un'intesa perfetta, o due paure identiche.",
    "Al gong, {A} e {B} fuggono insieme. ¦ Il resto della strategia è in revisione.",
    "{A} e {B} escono insieme dalla mischia. ¦ Gomito contro gomito: per ora la coppia è l'unica cosa intatta del Forziere.",
    "{A} e {B} partono insieme nello stesso istante. ¦ Non hanno bisogno di parlare.",
    "{A} e {B} lasciano il Forziere spalla a spalla. ¦ Primo obiettivo raggiunto: la coppia è ancora fuori dal menu.",
    "{A} e {B} scappano insieme. ¦ Hanno provato questa fuga mille volte nella testa. Oggi funziona al primo colpo.",
    "{A} e {B} spariscono tra i sentieri. ¦ Uno sguardo, e via. Un trucco che funziona una volta sola.",
    "{A} e {B} corrono insieme, in silenzio. ¦ Il primo che chiede «dove andiamo?» dovrà inventarsi una risposta.",
    "«Via!» urla {A}. «Dove?» chiede {B}. «Lontano!» ¦ Funziona.",
    "{A} ride nervos{A:o/a}, {B} pure: scappano. ¦ Le risate restano indietro.",
    "{A} e {B} scelgono la discrezione e se ne vanno. ¦ La mischia ruggisce, e loro scelgono l'unica cosa che nessuno sceglie.",
    "{A} e {B} si prendono per mano e scappano. ¦ Qualcuno nel pubblico singhiozza di commozione.",
    "{A} e {B} escono dal caos, scivolando insieme. ¦ Una spinta, una scivolata, ancora insieme e con le scarpe ai piedi.",
    "{A} fa strada, {B} segue a un passo.",
    "{A} e {B} restano insieme e corrono veloci. ¦ Il piano: litigare dopo.",
    "{A} e {B} escono insieme dal Forziere. ¦ Come una pubblicità di assicurazioni. Qui l'assicurazione non copre nessuno.",
    "{A} e {B} escono di corsa dal Forziere. ¦ Come chi ha dimenticato il forno acceso a casa: senza guardare indietro.",
    "{A} e {B} capiscono al volo e se ne vanno. ¦ Il Forziere non è posto per restare. Capire per primi, qui, è già un premio.",
    "{A} e {B} sgusciano via dalla mischia. ¦ La mischia non se n'è accorta: aveva da fare.",
    "{A} chiama {B}, che è vicin{B:o/a}: corrono via.",
    "Al gong {A} e {B} scappano per un sentiero. ¦ Si dividono un sorriso nervoso e un sentiero.",
    "{A} e {B} corrono in sincrono perfetto. ¦ Un passo, un respiro, una vaga paura.",
    "{A} e {B} ignorano le casse e se ne vanno. ¦ Fanno cose più furbe, tipo andarsene.",
    "{A} afferra {B} al volo e scappano. ¦ Mentre il caos esplode: si tengono, si guardano.",
    "{A} e {B} lasciano il Forziere a mezza voce. ¦ Una parola e via. La paura? Più avanti, quando c'è tempo.",
    "{A} e {B} si buttano fuori dalla mischia. ¦ Come due gatti sotto la pioggia: veloci e con l'aria offesa.",
    "{A} e {B} trovano un varco e passano insieme. ¦ Un varco nella ressa. Fortuna o tutto studiato: loro per primi non lo sanno.",
    "{A} e {B} scappano senza separarsi. ¦ La loro regola è non lasciarsi mai. Finora ha retto per tutto il gong.",
    "{A} e {B} scappano pestandosi i piedi. ¦ Non è elegante, ma il galateo dell'Arena prevede altri tipi di danno.",
    "{A} e {B} sono già fuori dalla ressa. ¦ Pochi passi. Debutto da manuale, almeno per i primi trenta secondi.",
    "{B} indica, {A} annuisce e se ne vanno. ¦ Senza una parola: il dialogo più sensato del Forziere.",
    "{A} e {B} sigillano il patto: scappare insieme. ¦ Il secondo punto del contratto è ancora in discussione.",
    "{A} e {B} corrono con calma tra le urla. ¦ Come chi ha letto le istruzioni. Le istruzioni dicono: via.",
    "{A} e {B} mettono al sicuro la coppia correndo. ¦ Per loro il tesoro del Forziere è la coppia.",
    "{A} e {B} corrono via dal Forziere e dal rumore. ¦ Il silenzio, dopo, è la loro prima conquista.",
    "{A} e {B} saltano ostacoli e atterrano lontano. ¦ Dalla parte giusta del caos: quella lontana.",
    "{A} e {B} scappano in tandem. ¦ Così sincroni che il pubblico applaude. Fuga o danza? Fino al conto, è uguale.",
    "{A} e {B} si guardano intorno e scappano. ¦ Poi si guardano tra loro. Un secondo di panico condiviso."
  ],
  "via_insieme|p=bosco": [
    "{A} e {B} si tuffano verso {il_p}. ¦ Acqua, cibo e mille nascondigli. Il piano migliore, finché lo sanno solo loro.",
    "{A} e {B} si infilano verso {il_p}. ¦ Tra gli alberi si trovano riparo, cibo e radici su cui inciampare."
  ],
  "via_insieme|p=grotte": [
    "{A} e {B} si infilano insieme verso {il_p}. ¦ Il buio è un amico che si fa pagare solo in brividi.",
    "{A} e {B} scappano verso {il_p}. ¦ Umido, freddo, nessuna vista. Ma almeno saranno al buio in due."
  ],
  "via_insieme|p=lago": [
    "{A} e {B} corrono verso {il_p}. ¦ Così in sintonia che sembrano un solo sfidante con quattro gambe e zero piani.",
    "{A} e {B} si dirigono verso {il_p}. ¦ Lì niente nascondigli, ma l'acqua non manca. Piano da gita in un posto da battaglia."
  ],
  "via_insieme|p=rovine": [
    "{A} e {B} si buttano verso {il_p}. ¦ Dietro i muri crollati ci si nasconde, a patto che il muro regga.",
    "{A} e {B} filano verso {il_p}. ¦ Muri crollati, cantine e un tetto in meno. L'ideale per chi ha poche pretese."
  ],
  "via_insieme|p=vetta": [
    "{A} e {B} si arrampicano verso {il_p}. ¦ Su, su, su, come due capre ostinate.",
    "{A} e {B} puntano {il_p}. ¦ Dall'alto si vede chi arriva, e chi arriva di solito è un problema."
  ],
  "via_prende|o=arco": [
    "{A} trova un arco e lo imbraccia. ¦ Con l'espressione di chi ha sempre sognato questo momento.",
    "{A} imbraccia l'arco. ¦ La corda vibra, il pubblico trattiene il fiato.",
    "{A} prova un arco nuovo di zecca. ¦ Lo tende, lo molla, lo tende ancora. Il concerto può cominciare."
  ],
  "via_prende|o=ascia": [
    "{A} solleva un'ascia dalla cassa. ¦ Il peso la fa sembrare un destino.",
    "{A} trova un'ascia pesante. ¦ Mani decise: ha trovato quello che cercava.",
    "{A} stringe l'ascia. ¦ Il caos intorno improvvisamente si fa più rispettoso."
  ],
  "via_prende|o=borraccia": [
    "{A} prende una borraccia tra colpi e grida. ¦ Con la serenità di chi ha già in testa il lungo periodo.",
    "{A} sfila una borraccia dalla cassa e la scuote. ¦ Gluglu. Il suono della speranza.",
    "{A} prende la borraccia e sorride. ¦ Mentre gli altri sognano spade, sogna una bella sorsata."
  ],
  "via_prende|o=cibo": [
    "{A} ignora le armi e sceglie delle provviste. ¦ La pancia, un giorno, ringrazierà.",
    "{A} arraffa delle provviste tra lame e archi. ¦ Con aria da gourmet in missione.",
    "{A} prende delle provviste con calma sospetta. ¦ Pensa già alla cena."
  ],
  "via_prende|o=coltello": [
    "{A} trova un coltello e lo infila in cintura. ¦ Con un gesto da vecchio pirata.",
    "{A} acchiappa per primo il coltello tra la paglia. ¦ Brilla, e nessuno è più veloce.",
    "{A} impugna un coltello. ¦ È poco, ma tra le mani giuste sembra un piano."
  ],
  "via_prende|o=coltello,lancia,ascia,arco,pistola,kit,cibo,borraccia,corda,tagliola": [
    "{A} riemerge da una cassa con {o}. ¦ Il gong vibra ancora, e {A} ha già addosso una bella dose di paglia.",
    "{A} si fa largo a gomitate e arraffa {o}. ¦ Le scuse arriveranno, forse.",
    "Tra urla e spintoni {A} mette le mani su {o}. ¦ Ha capito che qui le buone maniere sono un peso.",
    "{A} sceglie {o} senza pensarci. ¦ Pensare, al gong, è per chi vuole restare indietro.",
    "Alla quarta cassa {A} trova {o}. ¦ Smette di cercare. Le altre tre restano aperte: cortesia che nessuno ricambierà.",
    "{A} rovescia una cassa: paglia e {o}. ¦ È un inizio, tanto vale prenderlo.",
    "{A} sceglie con calma {o} e se ne va. ¦ Mentre gli altri sbirciano le casse grosse.",
    "{A} si tuffa tra le casse e riemerge con {o}. ¦ Con un sorriso da jackpot.",
    "{A} si tuffa nel caos e pesca {o}. ¦ Il via è un buffet libero.",
    "{A} apre una cassa e prende {o}. ¦ Tre gesti rapidi, come un rapinatore da film.",
    "A spallate {A} arriva alla cassa e afferra {o}. ¦ Le presentazioni: dopo, se resta qualcuno.",
    "{A} scarta casse vuote e trova {o}.",
    "{A} stringe già {o} mentre il gong vibra ancora. ¦ Partenza lanciata: gli altri partiranno dopo la pubblicità.",
    "{A} intravede {o} nel caos e ci si fionda sopra. ¦ Il metodo è rozzo, ma efficace.",
    "{A} afferra {o}. ¦ Prendere o essere presi.",
    "{A} afferra {o} sotto una pioggia di coperchi. ¦ E comincia a considerarsi un genio della logistica.",
    "{A} scova {o} in una cassa mezza rotta. ¦ Se la cava con dignità. La cassa, meno.",
    "{A} fa in tempo a prendere {o} dalle casse. ¦ Le casse si svuotano a velocità record: ultimo ordine, prima della chiusura.",
    "{A} schiva tutti e tira fuori {o} da una cassa. ¦ Atletica leggera, tecnica da rissa.",
    "{A} spalanca una cassa e trova {o}. ¦ Chi ben comincia è a metà dell'opera: restano ventitré sfidanti.",
    "Tra urla e cadute {A} prende {o}. ¦ Con l'aria di chi sta facendo l'inventario.",
    "{A} ha un solo obiettivo, {o}, e lo raggiunge. ¦ Prima che gli altri capiscano le regole.",
    "{A} pesca {o} con sicurezza. ¦ Come chi sa cosa vuole dalla vita.",
    "{A} afferra {o} nel disordine delle casse. ¦ E ringrazia il destino. Il destino, per ora, annuisce.",
    "{A} spinge, viene spint{A:o/a} e stringe {o}. ¦ Bilancio: un oggetto e una dignità a metà."
  ],
  "via_prende|o=corda": [
    "{A} afferra una corda e se la arrotola al braccio. ¦ Qualcosa da legare, prima o poi, si trova.",
    "{A} prende una corda. ¦ Una corda è un'arma per chi ha fantasia, e {A} ne ha in abbondanza.",
    "{A} prende la corda e ci fa un nodo. ¦ Tanto per: l'Arena sa già che sarà una giornata ingegnosa."
  ],
  "via_prende|o=kit": [
    "{A} prende un kit medico mentre tutti cercano lame. ¦ {A:Il più furbo/La più furba} del Forziere.",
    "{A} acchiappa il kit medico tra i coperchi. ¦ Con un'espressione da lungimirante.",
    "{A} sceglie il kit medico tra tante armi. ¦ Ha l'occhio lungo. Vedremo se ha ragione."
  ],
  "via_prende|o=lancia": [
    "{A} estrae una lancia dalla cassa. ¦ Come la spada dalla roccia: nessuno applaude, ma il momento c'è.",
    "{A} impugna la lancia, determinat{A:o/a}. ¦ È lunga: i primi che passano troppo vicino lo scopriranno.",
    "{A} impugna una lancia. ¦ Una lancia tra le mani cambia tutto: ci si sente alti di mezzo metro."
  ],
  "via_prende|o=pistola": [
    "{A} apre una cassa e trova una pistola. ¦ Se la rigira tra le mani come una posata sconosciuta.",
    "{A} impugna una pistola nel caos. ¦ Sceglie di non farsi illusioni, ma di farsi rispettare.",
    "{A} estrae una pistola dalla paglia. ¦ Il pubblico mormora."
  ],
  "via_prende|o=tagliola": [
    "{A} solleva una tagliola dalla cassa con due dita. ¦ A debita distanza dai denti.",
    "{A} prende una tagliola con cura. ¦ Meglio non sbagliare il verso.",
    "{A} stringe la tagliola e sorride da lontano. ¦ Qualcuno, presto, avrà una brutta sorpresa."
  ],
  "via_prende|p=forz": [
    "{A} prende {o} e resta al Forziere. ¦ Schiena alle casse, occhi su chiunque si muova.",
    "{A} si pianta al Forziere con {o}. ¦ Non scappa nessuno: aspetta che arrivi il prossimo.",
    "{A} stringe {o} e non si muove dal Forziere. ¦ Il centro dell'Arena è la strada più corta per tutto, compresi i guai.",
    "{A} resta tranquill{A:o/a} al Forziere con {o}. ¦ Il caos infuria, ma ha un posto in prima fila.",
    "{A} prende {o} e resta al centro. ¦ Chi si avvicina ha tutto il tempo di pentirsene.",
    "{A} resta al Forziere con {o}. ¦ Mentre il resto scappa, sceglie il coraggio (o l'incoscienza).",
    "{A} raccatta {o} e non si sposta. ¦ Aspetta clienti: quelli che arrivano di solito non pagano.",
    "{A} tiene {o} e il suo posto al Forziere. ¦ Il Forziere si svuota intorno. O è coraggio, o è l'unic{A:o/a} a non aver capito."
  ],
  "via_prende|p=vetta,lago,grotte,rovine,bosco": [
    "{A} afferra {o} e arriva {in_p}. ¦ Alla prima sosta controlla se ha un piano. Non ce l'ha.",
    "{A} punta {il_p} col bottino in mano. ¦ Senza voltarsi: voltarsi è per chi ha un piano B.",
    "{A} arraffa {o} e sbuca {in_p}. ¦ Col fiatone: via dal caos, per ora.",
    "{A} lascia il macello con {o} verso {il_p}.",
    "{A} prende {o} e fugge verso {il_p}. ¦ Dietro il Forziere, davanti {il_p}, in mano {o}: ha ripassato la geografia.",
    "{A} prende {o} e taglia verso {il_p}. ¦ Il fiato è un dettaglio: si recupera dopo.",
    "{A} esce con {o} e corre verso {il_p}. ¦ Meta: {il_p}. Il fiato è optional.",
    "{A} infila il sentiero verso {il_p} con {o}. ¦ Zitt{A:o/a} zitt{A:o/a}, lascia gli altri alle loro botte.",
    "{A} prende quel che serve e va verso {il_p}. ¦ I ripensamenti sono rimasti al Forziere.",
    "{A} arriva {in_p} con {o} in mano. ¦ Col fiatone. Primo respiro vero dell'Arena."
  ],
  "via_scappa|o=arco": [
    "{A} prende un arco al volo e corre via. ¦ Con l'aria di chi ha visto troppi film e adesso si diverte.",
    "{A} corre via con l'arco che sbatte sulla schiena. ¦ Sembra una percussione ambulante.",
    "{A} sfila l'arco da una cassa e scompare tra i sentieri. ¦ Silenzios{A:o/a} come un gatto."
  ],
  "via_scappa|o=ascia": [
    "{A} acchiappa un'ascia e corre. ¦ Pesante da portare, ma già così ci si sente più forti.",
    "{A} scappa con l'ascia, a passo pesante. ¦ Pesa più del previsto, ma il passo è deciso.",
    "{A} lascia il Forziere con l'ascia sulla spalla. ¦ Come un boscaiolo che ha sbagliato bosco."
  ],
  "via_scappa|o=borraccia": [
    "{A} prende una borraccia al volo e scappa. ¦ È l'unic{A:o/a} che ha pensato alla sete mentre gli altri pensano ai coltelli.",
    "{A} scappa con la borraccia che fa gluglu. ¦ La colonna sonora della fuga.",
    "{A} corre con la borraccia che dondola. ¦ Sembra una gita scolastica finita male."
  ],
  "via_scappa|o=cibo": [
    "{A} sgraffigna delle provviste e scappa. ¦ Le armi si spuntano, la fame no.",
    "{A} porta via delle provviste, non le spade. ¦ Mentre tutti pensano a menarsi, ha un piano a lungo termine.",
    "{A} lascia le armi e va via con le provviste. ¦ La cena è salva."
  ],
  "via_scappa|o=coltello": [
    "{A} prende il coltello e corre via. ¦ È piccolo, ma lo stringe come fosse una spada.",
    "{A} sfila un coltello da una cassa e scappa. ¦ Lo nasconde nella manica senza fermarsi. Per qualcuno sarà una sorpresa.",
    "{A} prende un coltello al volo ed è già lontan{A:o/a}. ¦ Piccolo, affilato e senza manuale: promette bene."
  ],
  "via_scappa|o=coltello,lancia,ascia,arco,pistola,kit,cibo,borraccia,corda,tagliola": [
    "{A} afferra {o} da una cassa e scappa. ¦ L'ha pres{o:o/a} al volo e non si ferma più.",
    "{A} si porta via {o} e scappa. ¦ La prima cosa che ha toccato. Nessuna strategia: solo dita veloci.",
    "{A} mette le mani su {o} tra la ressa e corre. ¦ Educazione zero, prospettive migliorate.",
    "{A} lascia la ressa con {o} sotto il braccio. ¦ Agli altri la parte dove servono più i gomiti che la testa.",
    "Al gong {A} pesca {o} da una cassa e scompare. ¦ Così in fretta che la cassa non fa in tempo a lamentarsi.",
    "{A} corre via abbracciando {o}. ¦ Come un tesoro. Nessuno osa chiedere di dare un'occhiata.",
    "{A} si tuffa su una cassa e se ne va con {o}. ¦ Il resto, che se lo litighino gli altri.",
    "{A} prende {o} e scappa. ¦ La prima cosa che tocca. Il piano B è sperare che basti.",
    "{A} mette le mani su {o} e le gambe in moto. ¦ Le due cose arrivano insieme.",
    "{A} sceglie {o} ed esce con eleganza. ¦ Le casse grandi restano lì, con troppi pretendenti e poca dignità.",
    "{A} prende {o} e corre senza fare domande. ¦ Il piano funziona.",
    "{A} schiva spinte e gomiti e porta a casa {o}. ¦ Schiva anche una cassa volante.",
    "Dalla ressa esce {A} con {o}. ¦ Spettinat{A:o/a} ma intatt{A:o/a}.",
    "{A} strappa {o} alla confusione e scappa. ¦ Ha già capito che il bottino migliore è restare in piedi.",
    "{A} esita, poi acchiappa {o} e corre. ¦ L'esitazione, qui, è un'abitudine che costa cara.",
    "{A} scappa con {o} e un sorriso storto. ¦ Il primo punto della giornata è suo.",
    "{A} lascia il Forziere con {o}. ¦ È un campo di battaglia: ci vuole il buon senso di chi sa uscire in tempo.",
    "{A} raccoglie {o} tra le urla e si dilegua. ¦ Come una gazza ladra.",
    "{A} esce da una cassa con {o} e scappa. ¦ Con la faccia di chi ha trovato la sorpresa nei cereali.",
    "{A} lascia le zuffe con {o} e fugge.",
    "{A} adocchia {o} in un angolo e se ne va. ¦ Se ne impossessa prima che qualcuno cambi idea.",
    "{A} esce dalla mischia con {o}. ¦ E finge che fosse tutto previsto.",
    "{A} si stringe {o} addosso e corre via. ¦ Lascia le casse a chi ama i rischi.",
    "Tra gong e caos {A} prende {o} e fugge. ¦ Fa due più due.",
    "{A} arraffa {o}, non saluta nessuno e se ne va. ¦ In Arena il fiato serve per correre, non per le presentazioni.",
    "{A} se ne va con {o}. ¦ Non è il bottino perfetto, ma in Arena la perfezione dura poco comunque.",
    "{A} pesca {o} da una cassa e corre via. ¦ Poteva uscire una scarpa. Meglio sparire prima che la sorte ci ripensi.",
    "{A} corre via con {o} tra le urla. ¦ Con la coscienza pulita.",
    "{A} afferra {o} e se la dà a gambe. ¦ Le casse perdono un pezzo, la fuga ci guadagna.",
    "{A} vede {o}, scatta e se ne va. ¦ Quando gli altri alzano la testa restano la cassa vuota e un po' di imbarazzo."
  ],
  "via_scappa|o=corda": [
    "{A} acchiappa una corda e se la mette a tracolla. ¦ Ora deve solo scoprire cosa ci si fa.",
    "{A} scappa con la corda arrotolata a tracolla. ¦ Arma? Attrezzo? Ci penserà dopo.",
    "{A} lascia il Forziere con una corda. ¦ Una corda, un'idea vaga, tante gambe."
  ],
  "via_scappa|o=kit": [
    "{A} prende un kit medico al volo e corre. ¦ Non ferisce nessuno, ma lo stringe come oro.",
    "{A} scappa col kit medico sotto il braccio. ¦ La vera arma dei saggi.",
    "{A} sceglie il kit medico e se ne va. ¦ Le armi le vogliano gli altri: {A} vuole stare in pace."
  ],
  "via_scappa|o=lancia": [
    "{A} scappa con una lancia sulle spalle. ¦ Urta ogni ramo: il problema ora è girare gli angoli.",
    "{A} raccoglie una lancia al volo e corre. ¦ Con l'aria di chi sa cosa farne. Non lo sa ancora.",
    "{A} fugge con la lancia in pugno. ¦ La porta orizzontale e i rami ne pagano il prezzo."
  ],
  "via_scappa|o=niente": [
    "{A} scappa a mani vuote appena suona il gong. ¦ Casse niente, gambe sì, e non si volta.",
    "{A} guarda le casse e decide di scappare. ¦ La folla ci si lancia sopra: meglio essere altrove.",
    "Al gong gli altri corrono al centro, {A} scappa. ¦ Nella direzione esattamente opposta.",
    "{A} non prende niente e scappa senza salutare nessuno. ¦ Il piano è arrivare intatt{A:o/a} alla fine del primo minuto.",
    "{A} sparisce dal Forziere mentre il gong vibra. ¦ A mani vuote ma con le scarpe allacciate bene.",
    "{A} lascia gli altri a litigare e va via. ¦ Mentre si azzuffano per un coltello, li supera a passo di maratona.",
    "{A} inciampa alla partenza, si rialza e scappa. ¦ Senza guardare nessuno, fingendo che fosse una mossa studiata.",
    "{A} vede la ressa, rinuncia all'arma e scappa. ¦ Il piano era prendere un'arma. Dura tre secondi: poi cambia in «correre».",
    "{A} scappa senza aprire una cassa. ¦ Convint{A:o/a} che il vero tesoro sia restare interi.",
    "{A} imbocca un sentiero a mani vuote e non lo molla più. ¦ Nessuna arma, nessun amico, nessun rimpianto.",
    "{A} sente le urla alle spalle e accelera. ¦ Il baccano, per fortuna, resta indietro.",
    "{A} esce dal caos del via a mani alzate e gambe in fuga. ¦ A una velocità che non sapeva di avere.",
    "{A} lascia il Forziere agli altri e se ne va. ¦ Ci tengono tanto: che se lo tengano.",
    "{A} scavalca tutto e si butta fuori dalla mischia. ¦ Un sasso, un respiro, un salto.",
    "{A} scappa dal via con una scarpa slacciata. ¦ La sistema mentre corre, che è già un'impresa.",
    "{A} non ha armi né un piano: corre e basta. ¦ Ha solo gambe, e le usa tutte fino all'ultimo centimetro di sentiero.",
    "Vola una cassa, qualcuno urla e {A} è già lontan{A:o/a}. ¦ Finge di non aver mai partecipato.",
    "{A} scatta via dal Forziere prima degli altri. ¦ Prima regola secondo {A}: chi corre per primo litiga per ultimo.",
    "{A} vede il macello al via e se ne va. ¦ Si volta una volta sola e rinuncia ai saluti.",
    "«Via, via, via!»: {A} si ripete la parola e scappa. ¦ Come un mantra, e le gambe ubbidiscono."
  ],
  "via_scappa|o=niente|p=bosco": [
    "{A} fugge verso {il_p}. ¦ Tra gli alberi si respira meglio e si litiga meno.",
    "{A} si tuffa verso {il_p} a mani vuote. ¦ Le foglie si chiudono alle sue spalle.",
    "{A} fila verso {il_p}. ¦ Schiva radici e pensieri cattivi.",
    "{A} va verso {il_p}, a mani vuote. ¦ Convint{A:o/a} che un albero sia un'ottima arma di distrazione di massa."
  ],
  "via_scappa|o=niente|p=grotte": [
    "{A} scappa verso {il_p}. ¦ Il buio fa da mantello e nessuno chiede il biglietto.",
    "{A} si infila verso {il_p} a mani vuote. ¦ Con quel buio, il via sembrerà già lontano.",
    "{A} corre verso {il_p}, senza arma. ¦ {il_p} aspettano e {A} corre ad abbracciarle, senza dignità.",
    "{A} corre verso {il_p}. ¦ Buio, umido, silenzio: ha già deciso che sono tutte qualità."
  ],
  "via_scappa|o=niente|p=lago": [
    "{A} corre verso {il_p} senza armi. ¦ Se serve, almeno l'acqua è lì.",
    "{A} scende verso {il_p}, a mani vuote. ¦ L'acqua brilla e nessuno ha ancora avuto idee brutte.",
    "{A} sfreccia verso {il_p}. ¦ Niente armi, ma una gran voglia di bere e di non litigare.",
    "Via verso {il_p}: {A} scappa a mani vuote. ¦ Sceglie la strada dove al massimo si bagna."
  ],
  "via_scappa|o=niente|p=rovine": [
    "{A} punta dritt{A:o/a} verso {il_p}. ¦ Muri crollati e angoli bui: il posto ideale per sparire.",
    "{A} corre verso {il_p}, a mani vuote. ¦ Sperando che i vecchi muri siano ancora in piedi quanto basta.",
    "Dal Forziere in rissa {A} fila verso {il_p}. ¦ Con l'aria di chi ha già un indirizzo.",
    "{A} se ne va verso {il_p}. ¦ Un villaggio crollato è comunque più accogliente di una rissa."
  ],
  "via_scappa|o=niente|p=vetta": [
    "{A} scappa verso {il_p} salendo quasi a quattro zampe. ¦ Poco elegante, molto efficace.",
    "{A} segue il sentiero che sale, a mani vuote. ¦ Di corsa, con il cuore che batte più forte dei passi.",
    "{A} sale verso {il_p} mentre giù iniziano i guai. ¦ Meglio in alto che in mezzo.",
    "{A} sceglie la salita a mani vuote. ¦ Se arriva in cima, almeno vedrà gli altri litigare da lontano."
  ],
  "via_scappa|o=pistola": [
    "{A} acchiappa una pistola, la guarda e corre. ¦ Capisce che il momento è sbagliato per {A:fare il pistolero/fare la pistolera}.",
    "{A} lascia il Forziere con una pistola in mano. ¦ Preferisce usare il fiato, per ora.",
    "{A} stringe la pistola e si dà alla fuga. ¦ La tiene come un portafortuna."
  ],
  "via_scappa|o=tagliola": [
    "{A} scappa con una tagliola in braccio. ¦ Attenzione a non inciampare, sarebbe una beffa.",
    "{A} tiene una tagliola tra le mani e scappa. ¦ Un sorriso storto: chissà dove la metterà, {A}.",
    "{A} corre con la tagliola ben distante dal corpo. ¦ Non è un'arma da stringere al petto."
  ],
  "via_scontro|e=ferisce": [
    "{A} ferisce {V} {col_o} e {V:lo/la} mette in fuga. ¦ Lasciando una scia di imprecazioni.",
    "{A} ferisce {V}, che se la dà a gambe. ¦ Tenendosi il fianco.",
    "Un colpo di {A} {col_o} e {V} scappa ferit{V:o/a}. ¦ Ma viv{V:o/a}.",
    "{V} si divincola da {A} e scappa ferit{V:o/a}. ¦ {A} non finisce il lavoro: la ferita è brutta.",
    "{A} la spunta su {V}, che corre via ferit{V:o/a}. ¦ {V} tenta di difendersi, poi indietreggia.",
    "{V} si getta di lato e scappa, ferit{V:o/a} da {A}. ¦ Il colpo arriva, ma non basta: {V} sparisce nella confusione.",
    "{A} ferisce {V}, che se ne va barcollando. ¦ Con l'orgoglio a pezzi.",
    "{A} colpisce {V}, che fugge ferit{V:o/a}. ¦ {V} cerca di coprirsi, e il Forziere resta dietro.",
    "{V} scappa, ferit{V:o/a} da {A}. ¦ Una mano sul fianco e un'espressione di rabbia.",
    "{V} sfugge a {A} ma resta ferit{V:o/a}. ¦ All'ultimo istante, non indenne: la ferita se la porterà dietro."
  ],
  "via_scontro|e=respinge": [
    "{V} respinge {A}, che è ferit{A:o/a}. ¦ {A} si butta {col_o} e trova un muro: si ritira massaggiandosi le ossa.",
    "{V} para e rimanda il colpo: {A} è ferit{A:o/a}. ¦ L'attacco {col_o} finisce male: {A} resta a terra con un bel graffio.",
    "{A} attacca {V} per prim{A:o/a} ma resta ferit{A:o/a}. ¦ Voleva il primo punto del via: prende una lezione e se la porta in giro.",
    "{V} para {A}, che è ferit{A:o/a}. ¦ Il piano era perfetto, il braccio di {V} un po' meno previsto: {V} se la cava.",
    "{V} intercetta il colpo di {A}, che resta ferit{A:o/a}. ¦ A un soffio dal bersaglio, e {V} lo ripaga con gli interessi.",
    "{V} risponde alla carica: {A} ha un fianco ferito. ¦ {V} si sposta di un passo e rimanda indietro il colpo.",
    "{V} si difende e {A} resta ferit{A:o/a}. ¦ Con il fiato corto e una gran voglia di cambiare bersaglio.",
    "{V} respinge {A}, che se ne va ferit{A:o/a}. ¦ Doveva essere facile: {V} aveva altre idee, e {A} impreca in silenzio.",
    "{V} para {col_o2} e ferisce {A}. ¦ Un affondo, una parata, un controcolpo, e un braccio dolorante.",
    "{A} attacca {V}, che ribatte: {A} è ferit{A:o/a}. ¦ Aveva scelto la vittima sbagliata, e si defila leccandosi le ferite.",
    "{V} fa scudo e respinge {A}, che è ferit{A:o/a}. ¦ Scudo improvvisato. {A} indietreggia un po' più saggi{A:o/a}.",
    "{A} attacca, {V} risponde: {A} resta ferit{A:o/a}. ¦ Botta e risposta, e la risposta di {V} fa più male.",
    "{V} blocca {A}, che è ferit{A:o/a}. ¦ Tra i coperchi che volano {V} {A:lo/la} rimette al suo posto, nell'orgoglio e non solo.",
    "{V} respinge {A} e {A:lo/la} ferisce. ¦ Sicur{A:o/a} di avere la meglio {col_o}, smentit{A:o/a} in tre secondi.",
    "{V} sfugge e risponde: {A} cade ferit{A:o/a}. ¦ {V} gira su sé stess{V:o/a} e restituisce il colpo; {A} si trascina via.",
    "Al via {A} sceglie {V}, ma ne esce ferit{A:o/a}. ¦ {V} sceglie di difendersi meglio.",
    "{V} schiva e gira l'attacco: {A} è ferit{A:o/a}. ¦ Un urlo e uno scarto: l'attacco di {A} torna contro chi l'ha fatto.",
    "{V} resta in piedi e {A} si trascina via ferit{A:o/a}."
  ],
  "via_scontro|e=respinge|o=mani": [
    "{V} risponde con un gancio: {A} è ferit{A:o/a}. ¦ {A} si butta su {V} a mani nude come in un film. Qui niente montaggio.",
    "{A} dà una spallata a {V}, rimbalza ed è ferit{A:o/a}. ¦ Come contro un muro: il muro resta, e la spalla di {A} pulsa.",
    "{V} si sposta: {A} sbatte ed è ferit{A:o/a}. ¦ Contro una cassa: un placcaggio andato male, con la spalla in fiamme.",
    "{V} schiva {A} e {A:lo/la} ferisce con un calcio. ¦ Un calcio, uno scatto, e {A} ruzzola via.",
    "{V} si divincola e picchia {A}, ferit{A:o/a}. ¦ {A} afferra {V} per la maglia: fuori combattimento, ma non dal gioco.",
    "{V} blocca {A} e {A:lo/la} posa a terra, ferit{A:o/a}. ¦ Come un pacco fragile. {A} rilegge il piano: sbagliato dal titolo.",
    "{A} tira un pugno, {V} schiva: {A} è ferit{A:o/a}. ¦ {V} risponde e non ha neanche un capello fuori posto.",
    "{A} fa {A:il duro/la dura}, {V} di più: {A} è ferit{A:o/a}. ¦ {V} è più dur{V:o/a}, e {A} si rassegna.",
    "Mischia tra le casse: {V} illes{V:o/a}, {A} ferit{A:o/a}. ¦ {V} ne esce con un po' di polvere, {A} con un polso da raddrizzare.",
    "{V} schiva {A} e risponde: {A} è ferit{A:o/a}. ¦ Spintone, gomito e {A} riconsidera i propri hobby.",
    "Un gancio di {V} ferma {A}, ferit{A:o/a}. ¦ {A} era sicur{A:o/a} di sorprendere {V}: {V} del contrario.",
    "{A} salta su {V}: un calcio e {A} è ferit{A:o/a}. ¦ A mani nude, e scopre che {V} ha anche le gambe."
  ],
  "via_scontro|e=ribalta": [
    "{V} ribalta lo scontro {col_o2}: {A} è fuori. ¦ {A} attacca e trova un osso duro.",
    "{V} risponde {col_o2} e {A} è fuori gioco. ¦ {A} pensava di aver scelto una preda facile.",
    "{V} {col_o2} elimina {A}, che attaccava. ¦ Caccia e preda si scambiano il ruolo, e il gong suona ancora.",
    "{V} colpisce {col_o2}: {A} esce di scena. ¦ {A} si lancia, ma {V} è più rapid{V:o/a}.",
    "Al via {V} elimina {A} {col_o2}. ¦ Colpo di scena: {A}, che attaccava, finisce fuori, e {V} non ha perso tempo.",
    "{V} chiude {col_o2}: {A} è fuori. ¦ {A} attacca per prim{A:o/a} ma l'ultima parola è di {V}.",
    "{V} gira l'agguato {col_o2}: {A} è fuori. ¦ L'agguato di {A} fallisce clamorosamente.",
    "{V} si difende {col_o2}: {A} è fuori. ¦ {A} si ritrova eliminat{A:o/a} da chi voleva eliminare.",
    "{V} {col_o2} manda {A} fuori gioco. ¦ {A} ha scelto male la vittima: prima ancora del primo caffè.",
    "{V} risponde {col_o2}: {A} è fuori. ¦ Il piano di {A} svanisce in un attimo e il Forziere perde un'altra persona."
  ],
  "via_scontro|e=ribalta|tono=crudo": [
    "{V} reagisce {col_o2}: {A} muore. ¦ {A} si getta su {V} e cade al primo scambio, tra le casse.",
    "{V} accoglie l'attacco {col_o2}: {A} muore. ¦ Cade senza un grido: a morire è proprio chi voleva uccidere.",
    "{V} uccide {A} {col_o2}. ¦ E riprende a respirare.",
    "{V} uccide {A} {col_o2} in mezzo ai coperchi. ¦ {A} sbaglia bersaglio e prezzo.",
    "{V} risponde {col_o2}: {A} è mort{A:o/a}. ¦ Un attacco, una risposta, un morto."
  ],
  "via_scontro|e=ribalta|tono=leggero": [
    "{V} {col_o2} manda {A} fuori in capriola. ¦ Tra gli applausi degli organizzatori.",
    "{V} risponde {col_o2} e {A} esce di scena. ¦ Con un bernoccolo e un «ops». Brutta idea.",
    "{A} voleva spaventare {V}, ma rotola fuori. ¦ Lo spavento è tornato indietro, e {A} esce con le stelline intorno alla testa."
  ],
  "via_scontro|e=scappa": [
    "{V} sguscia via da {A} e sparisce. ¦ {A} aveva {V} a un passo: via come un'anguilla.",
    "{V} schiva l'affondo di {A} e scappa. ¦ Un affondo {col_o} taglia l'aria: {V} è già altrove, e corre ancora.",
    "{V} scarta {A} all'ultimo e scappa illes{V:o/a}. ¦ E pure un po' offes{V:o/a}.",
    "{V} scappa da {A} con una finta e uno scatto. ¦ {A} aveva già l'occhio sul premio, ma {V} è più furb{V:o/a}.",
    "{V} sfugge alla presa di {A} e scappa lontano. ¦ La presa si chiude sul vuoto, e {V} ride nervos{V:o/a}.",
    "{V} sfugge a {A} con una scivolata e un salto. ¦ Si perde tra i coperchi in volo.",
    "{A} caccia {V}, che scappa. ¦ Per ora la caccia è solo una corsa a vuoto.",
    "{A} è più forte, ma {V} è più veloce e scappa.",
    "{V} sguscia via da {A} senza un graffio. ¦ Si butta in un varco tra due sfidanti.",
    "{A} blocca la strada a {V}, che sfreccia via. ¦ Il blocco dura un attimo, e {A} resta con un palmo di naso."
  ],
  "via_scontro|e=uccide": [
    "{A} si getta su {V} {col_o}: è fuori. ¦ Il gioco finisce prima di cominciare.",
    "{A} manda {V} fuori {col_o} nel caos. ¦ Uno in meno, un brivido in più.",
    "{A} mette {V} fuori {col_o} al via. ¦ La partita dura meno di un gong, e tutti guardano altrove.",
    "{A} colpisce {V} {col_o}: è già fuori. ¦ Il gong, un urto: {A} ha già preso le misure.",
    "{A} trova {V} tra le casse e {V:lo/la} mette fuori gioco. ¦ L'incontro dura quanto un battito.",
    "{A} colpisce {V} {col_o}: è eliminat{V:o/a}. ¦ Nessun discorso, nessun saluto.",
    "{V} si china su una cassa: {A} {V:lo/la} mette fuori. ¦ Partita finita prima di aver aperto il coperchio.",
    "{A} mette {V} fuori {col_o} e riparte. ¦ Il via fa il suo mestiere, e {A} non fa una piega.",
    "{A} piomba su {V} da dietro una cassa: è fuori. ¦ Il resto è polvere, e la scena si chiude lì.",
    "Colpo secco di {A}: {V} è fuori. ¦ E il gong suona ancora.",
    "Il gong suona e {A} manda {V} fuori. ¦ Aveva deciso in anticipo chi eliminare per primo: {V} è la risposta.",
    "{A} ferma {V} {col_o} al via: è fuori.",
    "{A} mette {V} fuori gioco al primo passo. ¦ La corsa finisce lì.",
    "{A} sceglie la battaglia al via: {V} è fuori. ¦ Prima ancora del caffè: {V} paga il conto.",
    "{A} va su {V} {col_o}: è fuori. ¦ Le casse possono aspettare."
  ],
  "via_scontro|e=uccide|o=mani": [
    "{A} sceglie le mani e {V} è fuori in un attimo. ¦ Casse piene di armi lì davanti, e {V} non capisce di essere stat{V:o/a} il pacco dono.",
    "{A} butta fuori {V} con un abbraccio da lottatore.",
    "{A} spinge e afferra {V}: è fuori. ¦ {A} controlla le mani: sono ancora due, bene.",
    "{A} placca {V} e {V:lo/la} manda fuori dai giochi. ¦ Prima che il gong finisca: il pubblico non ha fatto in tempo a sedersi.",
    "{A} manda {V} fuori dai giochi con una spallata. ¦ Due mosse in tutto: era un riscaldamento.",
    "{A} afferra {V} per il bavero e {V:lo/la} porta fuori. ¦ Fuori gioco prima che il gong smetta di suonare.",
    "{A} non ha armi e {V} è fuori. ¦ Non ne sente la mancanza: {V} non capisce nemmeno quale delle due mani sia stata.",
    "{A} si tuffa su {V} e {V:lo/la} manda fuori. ¦ Come un fulmine. Quando la polvere si posa, {A} si pulisce le mani."
  ],
  "via_scontro|e=uccide|o=mani|tono=crudo": [
    "{A} atterra {V} e {V:lo/la} finisce con un colpo secco. ¦ In prima fila al pubblico è caduto il pop-corn.",
    "{V} muore sotto i pugni di {A}, a mani nude. ¦ Nessuna arma: il regolamento non lo vieta e {A} ne approfitta.",
    "{A} finisce {V} con un colpo alla nuca. ¦ A mani nude. Il Forziere è ancora chiuso e per {V} non si apre più.",
    "{A} sbatte {V} contro una cassa: non si rialza. ¦ La cassa è intatta: roba buona, il Forziere."
  ],
  "via_scontro|e=uccide|tono=crudo": [
    "{A} affonda il colpo {col_o}: {V} muore. ¦ Prima ancora di capire cosa succede.",
    "{A} uccide {V} {col_o}: primo sangue. ¦ L'Arena non perdona, e il gong non è nemmeno finito.",
    "{A} uccide {V} tra le casse e riparte. ¦ {V} cade con gli occhi aperti: {A} non si volta.",
    "{A} uccide {V} {col_o}: un nome in meno. ¦ Un colpo, un tonfo. L'Arena prende nota.",
    "{A} colpisce {V} alle spalle e {V:lo/la} uccide. ¦ Si spegne tra i coperchi in frantumi.",
    "{A} uccide {V} {col_o} e passa oltre. ¦ Non ci sono parole per {V}: {A} scavalca come davanti a un ostacolo.",
    "{A} è più veloce e {V} muore sulle assi sporche. ¦ Con la corsa spezzata.",
    "Con un colpo rapido {A} uccide {V} {col_o}. ¦ Il gong non è ancora finito.",
    "{V} muore al via, steso da {A} {col_o}. ¦ Nessuno ha tempo di piangere.",
    "{A} uccide {V} {col_o}, senza una parola. ¦ In mezzo ai coperchi volanti.",
    "{V} cerca un'arma e trova {A}, che {V:lo/la} uccide.",
    "{V} è uccis{V:o/a} da {A} {col_o}. ¦ Tra le urla del via una voce si ferma."
  ],
  "via_scontro|e=uccide|tono=leggero": [
    "{A} spinge {V} oltre una cassa: è fuori dal gioco. ¦ Atterra con un «ops» appena sussurrato.",
    "{A} {col_o} manda {V} a rotolare: è fuori. ¦ Gli organizzatori {V:lo/la} recuperano con una carriola.",
    "{A} manda {V} in un cesto di mele: fuori. ¦ Un volo di tre metri.",
    "{A} elimina {V}, che cade con un «oh no!». ¦ Eliminat{V:o/a} prima di colazione: arriva la barella.",
    "{A} colpisce {V} {col_o}: è fuori. ¦ Fa tre piroette, saluta il pubblico e se ne va barcollando.",
    "{V} è fuori per un bernoccolo, grazie a {A}. ¦ Gli organizzatori accorrono con una barella per una cosa grande come una noce."
  ],
  "vince": [
    "{A} è l'ultim{A:o/a} in piedi. ¦ L'Arena ha il suo nome.",
    "{A} vince l'Arena: fine dei giochi. ¦ Il pubblico impazzisce.",
    "Sipario. {A} resta sol{A:o/a} in mezzo all'Arena. ¦ Con tutti gli occhi addosso.",
    "La campana suona per l'ultima volta: {A}. ¦ Porta un solo nome.",
    "{A} alza le braccia e vince: l'Arena applaude. ¦ C'è chi vince, e ha un nome.",
    "Ha vinto {A}. ¦ E per una volta nessuno chiede di rifare.",
    "{A} vince l'Arena. ¦ Una corona d'alloro invisibile si posa su {A}.",
    "Gli sfidanti sono finiti, resta {A}. ¦ E a quanto pare basta.",
    "Vince {A}. ¦ Con quella faccia da «non capisco cos'è successo» che è la più bella di tutte.",
    "Il pubblico urla il nome di {A}: ha vinto. ¦ La serata ha chi vince, e un ricordo.",
    "{A} vince: l'Arena ha {A:un campione/una campionessa}. ¦ {A} guarda il cielo, il cielo guarda {A}.",
    "{A} vince: il suo è l'unico nome. ¦ Trofeo? Corona? Niente: solo un nome in cima alla lista."
  ],
  "vince|u=0": [
    "{A} vince senza aver eliminato nessuno. ¦ L'Arena premia chi si è fatto da parte (e ha corso molto bene).",
    "Zero eliminazioni, una vittoria: {A} vince. ¦ Ha dimostrato che anche nascondersi è un'arte.",
    "{A} vince senza aver messo fuori nessuno. ¦ Il pubblico non sa se applaudire o indignarsi.",
    "{A} vince senza eliminare neanche una persona. ¦ Mani pulite e Arena conquistata.",
    "{A} resta in piedi senza toccare nessuno e vince. ¦ Gli altri sono usciti uno alla volta.",
    "{A} vince l'Arena con zero eliminazioni. ¦ Tra fughe, nascondigli e una buona dose di fortuna."
  ],
  "vince|u=1,2": [
    "{A} vince l'Arena. Conto degli eliminati: {u}. ¦ Ogni tanto basta poco.",
    "{A} vince l'Arena. Eliminati: {u}. ¦ Il segreto: arrivare per ultim{A:o/a} e far finta che fosse il piano.",
    "Il conto dei colpi di {A}: {u}. Vince. ¦ Il conto delle vittorie: l'unica che serviva.",
    "Eliminazioni di {A}: {u}. Alla fine vince. ¦ Sottovalutat{A:o/a} fino alla fine.",
    "{A} vince l'Arena con un conto di {u}. ¦ La media è bassa, ma la media non riceve la corona.",
    "{A} vince senza fretta: eliminati {u}. ¦ Gli sfidanti più veloci sono già fuori a spiegare come mai.",
    "Vince {A}. Eliminati in tutto: {u}. ¦ Sobrio.",
    "{A} sale sul gradino più alto: eliminati {u}. ¦ Un curriculum snello, applausi per tutti."
  ],
  "vince|u=3+": [
    "{A} vince l'Arena e ne ha eliminati {u}. ¦ Una campagna, non una passeggiata.",
    "{A} vince a modo suo: {u} eliminati sul cammino. ¦ Una serie di scontri vinti.",
    "{A} ne mette fuori {u} e resta l'unic{A:o/a}. ¦ La matematica dell'Arena è spietata.",
    "{A} vince l'Arena con {u} eliminati alle spalle. ¦ Serata faticosa: il pubblico chiede il bis, {A} chiede un divano.",
    "{A} vince l'Arena e {u} eliminati guardano. ¦ Dalla tribuna. L'unico premio per loro: la vista migliore.",
    "{u} eliminati e un solo nome rimasto: {A}. ¦ La campana ha finito il lavoro, almeno per oggi.",
    "{A} vince l'Arena con {u} eliminati all'attivo. ¦ Saldo finale: un titolo, nessuna amicizia, il resto da chiarire.",
    "{A} mette fuori {u} sfidanti e vince l'Arena. ¦ Nel curriculum scrive «brav{A:o/a} con la gente»: la gente non è disponibile a confermare."
  ]
};

// 🏟️ L'Arena · i famosi a caso e la ricerca delle foto (2 dic 2026).
// «🎲 A caso»: una ricerca su Wikidata (con QLever, il servizio gratuito dell'Università di Friburgo: risponde in 0,3-3 s,
// senza chiave, e si può usare dalle pagine web) dà fino a 500 famosi con nome italiano, genere e foto libera (Commons).
// Nessun filtro (deciso dal proprietario il 2 dic 2026: «non teniamo fuori nessuno»). Si sceglie solo il mondo e il paese.
// Le liste restano sul telefono un giorno; senza rete esce un nome dalla piccola riserva qui sotto (senza foto, col gettone).
// «🔍 Cerca la foto»: Wikipedia in italiano (solo le foto libere delle pagine) e Commons. Niente di nostro viaggia: solo il nome cercato.
(function () {
  "use strict";
  var QL = "https://qlever.dev/api/wikidata";
  var PRE = "PREFIX wd: <http://www.wikidata.org/entity/>\nPREFIX wdt: <http://www.wikidata.org/prop/direct/>\nPREFIX wikibase: <http://wikiba.se/ontology#>\n" +
    "PREFIX rdfs: <http://www.w3.org/2000/01/rdf-schema#>\nPREFIX schema: <http://schema.org/>\n";
  // i mondi: quello che fa una persona (P106) o quando è nata; i cartoni sono personaggi (P31)
  var MONDI = [
    { k: "tutti", n: "Tutti", e: "🎲", q: "" },
    { k: "cinema", n: "Cinema", e: "🎬", q: "?p wdt:P106 ?o . VALUES ?o { wd:Q33999 wd:Q10800557 wd:Q10798782 wd:Q2526255 wd:Q3282637 }" },
    { k: "musica", n: "Musica", e: "🎤", q: "?p wdt:P106 ?o . VALUES ?o { wd:Q177220 wd:Q639669 wd:Q36834 wd:Q2252262 wd:Q488205 wd:Q753110 wd:Q855091 wd:Q130857 wd:Q183945 }" },
    { k: "sport", n: "Sport", e: "⚽", q: "?p wdt:P106 ?o . VALUES ?o { wd:Q937857 wd:Q3665646 wd:Q10833314 wd:Q378622 wd:Q11338576 wd:Q2309784 wd:Q11513337 wd:Q10843402 wd:Q11774891 wd:Q19204627 wd:Q10871364 wd:Q15117302 wd:Q4009406 wd:Q11607585 wd:Q13474373 wd:Q628099 wd:Q13381753 wd:Q15972912 wd:Q13382576 } . { ?p wdt:P54 ?sq } UNION { ?p wdt:P1532 ?pp } UNION { ?p wdt:P641 ?sp }" },
    { k: "tv", n: "TV e web", e: "📺", q: "?p wdt:P106 ?o . VALUES ?o { wd:Q947873 wd:Q13590141 wd:Q245068 wd:Q18545066 wd:Q17125263 wd:Q94791573 wd:Q2906862 wd:Q2722764 }" },
    { k: "storia", n: "Storia", e: "🏛️", q: "?p wdt:P569 ?d . FILTER(YEAR(?d) < 1900)" },
    { k: "cartoni", n: "Cartoni e giochi", e: "🐭", cartoni: 1 }
  ];
  var PAESI = [{ k: "mondo", n: "Tutto il mondo", e: "🌍" }, { k: "italia", n: "Italia", e: "🇮🇹" }];
  var GEN = { m: "FILTER(?gg IN (wd:Q6581097, wd:Q2449503))", f: "FILTER(?gg IN (wd:Q6581072, wd:Q1052281))" };
  var DONNA = { Q6581072: 1, Q1052281: 1 };
  function query(mondo, paese, gen) {
    var M = MONDI.filter(function (x) { return x.k === mondo; })[0] || MONDI[0];
    var g = GEN[gen] || "";
    if (M.cartoni) return PRE + "SELECT ?p (SAMPLE(?n) AS ?nome) (SAMPLE(?gg) AS ?g) (SAMPLE(?im) AS ?img) (MAX(?s) AS ?sl) WHERE {\n" +
      "?p wdt:P31 ?c . VALUES ?c { wd:Q15711870 wd:Q1114461 wd:Q1569167 wd:Q80447738 wd:Q15773347 wd:Q95074 wd:Q15632617 wd:Q15773317 wd:Q3658341 wd:Q2088357 }\n" +
      "?p wikibase:sitelinks ?s . FILTER(?s > 25)\n?p rdfs:label ?n . FILTER(LANG(?n) = \"it\")\n" +
      "?it schema:about ?p ; schema:isPartOf <https://it.wikipedia.org/> .\nOPTIONAL { ?p wdt:P18 ?im } OPTIONAL { ?p wdt:P21 ?gg }\n" + g +
      "\n} GROUP BY ?p ORDER BY DESC(?sl) LIMIT 400";
    return PRE + "SELECT ?p (SAMPLE(?n) AS ?nome) (SAMPLE(?gg) AS ?g) (SAMPLE(?im) AS ?img) (MAX(?s) AS ?sl) WHERE {\n" +
      "?p wdt:P31 wd:Q5 ; wdt:P18 ?im ; wikibase:sitelinks ?s . FILTER(?s > " + (paese === "italia" ? 15 : 40) + ")\n" +
      "?p rdfs:label ?n . FILTER(LANG(?n) = \"it\")\n?it schema:about ?p ; schema:isPartOf <https://it.wikipedia.org/> .\nOPTIONAL { ?p wdt:P21 ?gg }\n" +
      (M.q || "") + "\n" + (paese === "italia" ? "?p wdt:P19/wdt:P17 wd:Q38 ." : "") + "\n" + g +
      "\n} GROUP BY ?p ORDER BY DESC(?sl) LIMIT 500";
  }
  // il nome per la partita: «Wolfgang Amadeus Mozart» → «Mozart»; quelli corti restano interi
  var ROMANI = /^[IVXLCDM]+$/;
  function nomeCorto(n) {
    n = String(n || "").replace(/\s*\([^)]*\)\s*/g, " ").replace(/\s+/g, " ").trim();
    if (n.length <= 20) return n;
    var dt = /^(\S+) .+? detto (.+)$/.exec(n); // «Lorenzo de' Medici detto il Magnifico» → «Lorenzo il Magnifico»
    if (dt && (dt[1] + " " + dt[2]).length <= 20) return dt[1] + " " + dt[2];
    var di = /^(.+?) (di|da|del|della|dello|dei|degli|delle|d') /.exec(n); // «Madre Teresa di Calcutta» → «Madre Teresa», «Elisabetta II del Regno Unito» → «Elisabetta II»
    if (di && di[1].length <= 20 && di[1].split(" ").length <= 3) return di[1];
    var p = n.split(" ");
    while (p.length > 2 && /^[a-zà-ù]/.test(p[p.length - 1])) p.pop(); // «Alexandre Dumas padre» → «Alexandre Dumas»
    if (p.join(" ").length <= 20) return p.join(" ");
    var u = p[p.length - 1];
    if (p.length >= 2 && u.length >= 4 && /^[A-ZÀ-Ý]/.test(u) && !ROMANI.test(u)) return u;
    return n;
  }
  function fotoDa(img) {
    if (!img) return "";
    var f = String(img).replace(/^https?:\/\/commons\.wikimedia\.org\/wiki\/Special:FilePath\//, "");
    return "https://commons.wikimedia.org/wiki/Special:FilePath/" + f + "?width=200";
  }
  var LISTE = {}, CODA = {};
  function chiave(mondo, paese, gen) { return [mondo || "tutti", mondo === "cartoni" ? "mondo" : (paese || "mondo"), gen || "x"].join("|"); }
  function leggi(k) {
    if (LISTE[k]) return LISTE[k];
    try { var x = JSON.parse(localStorage.getItem("sg-arena-famosi") || "{}")[k]; if (x && Date.now() - x.t < 864e5 && x.l && x.l.length) return (LISTE[k] = x.l); } catch (e) {}
    return null;
  }
  function salva(k, l) {
    LISTE[k] = l;
    try { var tutto = JSON.parse(localStorage.getItem("sg-arena-famosi") || "{}"); Object.keys(tutto).forEach(function (q) { if (Date.now() - tutto[q].t > 864e5) delete tutto[q]; });
      tutto[k] = { t: Date.now(), l: l }; localStorage.setItem("sg-arena-famosi", JSON.stringify(tutto)); } catch (e) {}
  }
  // cb(lista o null): la lista di un mondo; le richieste uguali aspettano la stessa risposta
  function carica(mondo, paese, gen, cb) {
    var k = chiave(mondo, paese, gen), l = leggi(k);
    if (l) return cb(l);
    if (CODA[k]) return CODA[k].push(cb);
    CODA[k] = [cb];
    var finito = false, fine = function (lista) { if (finito) return; finito = true; var c = CODA[k] || []; delete CODA[k]; c.forEach(function (f) { try { f(lista); } catch (e) {} }); };
    var tempo = setTimeout(function () { fine(null); }, 12000);
    try {
      fetch(QL, { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded", Accept: "application/sparql-results+json" },
        body: "query=" + encodeURIComponent(query(mondo, paese, gen)) })
        .then(function (r) { return r.json(); })
        .then(function (j) {
          clearTimeout(tempo);
          var visti = {}, lista = [];
          ((j.results || {}).bindings || []).forEach(function (b) {
            var n = nomeCorto(b.nome && b.nome.value); if (!n || visti[n]) return; visti[n] = 1;
            var g = b.g ? String(b.g.value).split("/").pop() : "";
            lista.push([n, DONNA[g] ? "f" : "m", b.img ? String(b.img.value).replace(/^https?:\/\/commons\.wikimedia\.org\/wiki\/Special:FilePath\//, "") : "", +(b.sl && b.sl.value) || 1]);
          });
          if (lista.length) salva(k, lista);
          fine(lista.length ? lista : null);
        })
        .catch(function () { clearTimeout(tempo); fine(null); });
    } catch (e) { clearTimeout(tempo); fine(null); }
  }
  // la riserva senza rete: nomi che tutti conoscono, col gettone
  var RISERVA = [["Napoleone", "m", "👑"], ["Cleopatra", "f", "🐍"], ["Leonardo", "m", "🎨"], ["Giulio Cesare", "m", "🏛️"], ["Marie Curie", "f", "🧪"], ["Mozart", "m", "🎻"],
    ["Frida Kahlo", "f", "🌺"], ["Galileo", "m", "🔭"], ["Giovanna d'Arco", "f", "⚔️"], ["Dante", "m", "📜"], ["Colombo", "m", "⛵"], ["Garibaldi", "m", "🧣"],
    ["Caravaggio", "m", "🖌️"], ["Maria Antonietta", "f", "🍰"], ["Totò", "m", "🎩"], ["Sophia Loren", "f", "🎬"], ["Einstein", "m", "💡"], ["Elisabetta I", "f", "👑"],
    ["Michelangelo", "m", "🗿"], ["Nefertiti", "f", "🏺"], ["Marco Polo", "m", "🧭"], ["Rita Levi-Montalcini", "f", "🧠"], ["Verdi", "m", "🎼"], ["Caterina de' Medici", "f", "💍"],
    ["Pelé", "m", "⚽"], ["Serena Williams", "f", "🎾"], ["Elvis", "m", "🎸"], ["Madonna", "f", "🎤"], ["Topolino", "m", "🐭"], ["Wonder Woman", "f", "🦸"],
    ["Sherlock Holmes", "m", "🔎"], ["Lara Croft", "f", "🏹"], ["Super Mario", "m", "🍄"], ["Biancaneve", "f", "🍎"], ["Batman", "m", "🦇"], ["Mulan", "f", "🗡️"]];
  function scegliPeso(l, usati) {
    var ok = l.filter(function (x) { return !usati[x[0].toLowerCase()]; });
    if (!ok.length) ok = l;
    var pesi = ok.map(function (x) { return Math.pow(x[3] || 1, 1.6) * (x[2] ? 1 : .45); }), tot = pesi.reduce(function (a, b) { return a + b; }, 0), r = Math.random() * tot;
    for (var i = 0; i < ok.length; i++) { r -= pesi[i]; if (r <= 0) return ok[i]; }
    return ok[ok.length - 1];
  }
  // cb({ nome, gen, foto, em }): un famoso a caso (usati: { "nome in minuscolo": 1 } da non ripetere)
  function prendi(o, usati, cb) {
    o = o || {}; usati = usati || {};
    carica(o.mondo, o.paese, o.gen, function (l) {
      if (!l || !l.length) {
        var r = RISERVA.filter(function (x) { return (!o.gen || x[1] === o.gen) && !usati[x[0].toLowerCase()]; });
        if (!r.length) r = RISERVA;
        var x = r[Math.floor(Math.random() * r.length)];
        return cb({ nome: x[0], gen: x[1], foto: "", em: x[2], senzaRete: true });
      }
      var y = scegliPeso(l, usati);
      cb({ nome: y[0], gen: y[1], foto: fotoDa(y[2]), em: "" });
    });
  }
  // 🔍 la ricerca della foto: cb([{ src, nome }]) (al massimo 12; le prime dalle pagine di Wikipedia, poi Commons)
  function cercaFoto(q, cb) {
    q = String(q || "").trim(); if (!q) return cb([]);
    var out = [], visti = {}, conta = 0;
    function metti(src, nome) { if (!src || visti[src] || out.length >= 12) return; visti[src] = 1; out.push({ src: src, nome: nome || "" }); }
    function fatto() { if (++conta === 2) cb(out); }
    function prendiJ(url, f) {
      var tm = setTimeout(function () { tm = null; fatto(); }, 9000);
      fetch(url).then(function (r) { return r.json(); }).then(function (j) { if (!tm) return; clearTimeout(tm); try { f(j); } catch (e) {} fatto(); })
        .catch(function () { if (!tm) return; clearTimeout(tm); fatto(); });
    }
    var wiki = [], com = [];
    prendiJ("https://it.wikipedia.org/w/api.php?action=query&format=json&origin=*&generator=search&gsrlimit=8&prop=pageimages&piprop=thumbnail&pithumbsize=240&pilicense=free&gsrsearch=" + encodeURIComponent(q), function (j) {
      var p = (j.query || {}).pages || {};
      Object.keys(p).map(function (k) { return p[k]; }).sort(function (a, b) { return (a.index || 0) - (b.index || 0); }).forEach(function (x) { if (x.thumbnail) wiki.push([x.thumbnail.source, x.title]); });
    });
    prendiJ("https://commons.wikimedia.org/w/api.php?action=query&format=json&origin=*&generator=search&gsrnamespace=6&gsrlimit=12&prop=imageinfo&iiprop=url&iiurlwidth=240&gsrsearch=" + encodeURIComponent(q + " filetype:bitmap"), function (j) {
      var p = (j.query || {}).pages || {};
      Object.keys(p).map(function (k) { return p[k]; }).sort(function (a, b) { return (a.index || 0) - (b.index || 0); }).forEach(function (x) { var ii = (x.imageinfo || [])[0]; if (ii && ii.thumburl) com.push([ii.thumburl, ""]); });
    });
    var cbVero = cb; cb = function () { wiki.forEach(function (x) { metti(x[0], x[1]); }); com.forEach(function (x) { metti(x[0], x[1]); }); cbVero(out); };
  }
  window.SGArenaFamosi = { MONDI: MONDI, PAESI: PAESI, prendi: prendi, carica: carica, cercaFoto: cercaFoto, nomeCorto: nomeCorto, query: query, RISERVA: RISERVA };
})();

// 🏟️ L'ARENA (2 dic 2026, chat «🏟️ L'Arena»; ramo arena, NON pubblicato): il simulatore raccontato alla Hunger Games.
// 24 sfidanti in 12 coppie (le fanno i giocatori: amici, famosi a caso, Bot), il motore (arena-motore.js) gioca da solo,
// il racconto (arena-racconto.js, frasi in data/arena-frasi.js) lo racconta, e noi guardiamo: sopra la mappa coi posti e i
// sentieri (proposta A, mappa 2 scelte dal proprietario), sotto un momento alla volta. Tappa 3: sullo stesso telefono.
// Studio, proposte e decisioni: D:\SG-arena-prove (studio.md, piano.md, proposte/LEGGIMI.md).
(function () {
  "use strict";
  var ID = "arena";
  var M = window.SGArenaMotore, RAC = window.SGArenaRacconto, F = window.SGArenaFamosi;
  var IDX = null;   // le frasi pronte (RAC.prepara), fatte una volta
  function indice() { if (!IDX) IDX = RAC.prepara(window.SG_ARENA_FRASI || {}); return IDX; }

  // ---------------- le coppie e i colori ----------------
  var STEMMI = [["🐺", "Lupi"], ["🦅", "Aquile"], ["🐉", "Draghi"], ["🐻", "Orsi"], ["🐍", "Serpi"], ["🦂", "Scorpioni"],
    ["🐝", "Vespe"], ["🐗", "Cinghiali"], ["🐊", "Coccodrilli"], ["🦌", "Cervi"], ["🐆", "Leopardi"], ["🦏", "Rinoceronti"]];
  var COL_GIOCO = "#c9cee6";   // chi porta il gioco (Bot e famosi a caso): argento
  var COL_GIOCATORI = ["#ff4d4d", "#ff2e88", "#48c8ff", "#a6e84a", "#ffd23f", "#9a6bff", "#ff9a3c", "#2fe0c8", "#2fd06f", "#4f7bff", "#e05cff", "#f2f3fa"];
  var BOT_GEN = { matt: "m", angela: "f", rosa: "f", peppe: "m", gina: "f", toto: "m", ciro: "m", lella: "f" };
  var TIPI = ["forte", "furbo", "fortuna", "simpa"];

  // ---------------- la mappa (posti, coordinate della proposta L) ----------------
  var LU = { forz: [172, 176], vetta: [170, 54], vulc: [300, 54], bosco: [54, 108], lago: [306, 212], palude: [46, 252], rovine: [110, 300], grotte: [226, 300], relitto: [318, 318] };
  var ZN = {
    forz: { n: "Forziere", e: "🧰", c: "#ffc247", f: ["#4a3c16", "#231b0a"] }, vetta: { n: "Vetta", e: "🏔️", c: "#b39bff", f: ["#2c3060", "#191b38"] },
    vulc: { n: "Vulcano", e: "🌋", c: "#ff6a55", f: ["#4a1a14", "#200b09"] }, bosco: { n: "Bosco", e: "🌲", c: "#3ee0a8", f: ["#0f3a28", "#0b2a1e"] },
    lago: { n: "Lago", e: "🐟", c: "#4fd8ff", f: ["#0f3a5c", "#08203a"] }, palude: { n: "Palude", e: "🍄", c: "#b8d45a", f: ["#2a3312", "#151a08"] },
    rovine: { n: "Rovine", e: "🏛️", c: "#e9d3a0", f: ["#3a3320", "#1f1b10"] }, grotte: { n: "Grotte", e: "🦇", c: "#ff9a4a", f: ["#36210f", "#21140a"] },
    relitto: { n: "Relitto", e: "🚢", c: "#c89a6a", f: ["#2e2216", "#17110a"] }
  };
  var BESTIE = { vetta: ["🐦", "i corvi"], vulc: ["🐜", "le formiche di fuoco"], bosco: ["🐕", "i cani selvatici"], lago: ["🐍", "le anguille giganti"],
    palude: ["🪱", "le sanguisughe"], rovine: ["🐒", "le scimmie"], grotte: ["🦇", "i pipistrelli giganti"], relitto: ["🦀", "i granchi giganti"], forz: ["🐾", "le bestie"] };
  var STRETTA = { mare: ["🌊", "Il mare sale", "il mare"], eruzione: ["🌋", "L'eruzione", "la lava"], frana: ["🪨", "La frana", "la frana"],
    nebbia: ["🌫️", "La nebbia velenosa", "la nebbia"], ultima: ["🔥", "L'anello di fuoco", "l'anello di fuoco"], banchetto: ["🎁", "Il banchetto", ""], bestie: ["🐾", "Le bestie", ""] };
  var OGG_E = { coltello: "🔪", ascia: "🪓", arco: "🏹", kit: "🩹", cibo: "🍖", borraccia: "💧", corda: "🪢", tagliola: "🪤", mani: "💥", niente: "💥" };
  var CAUSA = { fame: "la fame", sete: "la sete", freddo: "il freddo della notte", gas: "il gas del Vulcano", malattia: "la febbre della Palude", ferite: "le ferite" };

  // ---------------- piccoli aiuti di disegno ----------------
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>'"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", "\"": "&quot;" }[c]; }); }
  function emoUrl(ch) { return window.SGGettone && SGGettone.url ? SGGettone.url(ch) : null; }
  // un'emoji 3D (le immagini dell'app); se l'immagine non c'è, quella del telefono
  function em(ch, px) {
    if (ch === "pistola") return '<span class="ar-em" style="width:' + px + 'px;height:' + px + 'px">' + PISTOLA + "</span>";
    if (ch === "lancia") return '<span class="ar-em" style="width:' + px + 'px;height:' + px + 'px">' + LANCIA + "</span>";
    var u = emoUrl(ch);
    if (!u) return '<span class="ar-em t" style="font-size:' + Math.round(px * .82) + 'px">' + ch + "</span>";
    return '<img class="ar-em" alt="" src="' + u + '" style="width:' + px + "px;height:" + px + 'px" onerror="this.outerHTML=\'<span class=&quot;ar-em t&quot; style=&quot;font-size:' + Math.round(px * .82) + 'px&quot;>' + ch + '</span>\'">';
  }
  function emOgg(o, px) { return o === "pistola" || o === "lancia" ? em(o, px) : em(OGG_E[o] || "💥", px); }
  var PISTOLA = '<svg viewBox="0 0 64 64" width="100%" height="100%"><path d="M6 18h48a4 4 0 0 1 4 4v6a3 3 0 0 1-3 3H26l-3 4h-6z" fill="#8f98b5" stroke="#2a2f45" stroke-width="1.5"/>' +
    '<path d="M17 35h7l2 4c0 4-2 6-5 7l-4 14H6l7-22z" fill="#6a4426" stroke="#2a1a0e" stroke-width="1.5"/><path d="M27 31c0 6 2 8 6 8" fill="none" stroke="#454c66" stroke-width="3" stroke-linecap="round"/>' +
    '<rect x="8" y="21" width="44" height="3" rx="1.5" fill="#fff" opacity=".35"/></svg>';
  var LANCIA = '<svg viewBox="0 0 64 64" width="100%" height="100%"><path d="M10 56L48 18" stroke="#8a5a35" stroke-width="5" stroke-linecap="round"/>' +
    '<path d="M44 14l14-8-8 14-6 2z" fill="#cfd6ea" stroke="#3a4060" stroke-width="1.5"/><path d="M40 22l6-6" stroke="#2a2f45" stroke-width="3"/></svg>';
  // la faccia di uno sfidante (foto o gettone), col contorno del colore di chi l'ha portato
  function facciaHTML(sl, px, cls) {
    var dentro = sl && sl.foto ? '<img alt="" src="' + esc(sl.foto) + '" loading="lazy" onerror="this.parentNode.classList.add(\'rotta\');this.remove()">' :
      sl && sl.em ? em(sl.em, Math.round(px * .7)) : '<span class="ar-piu">＋</span>';
    return '<span class="ar-tk ' + (cls || "") + (sl && sl.foto ? "" : " gt") + '" style="--c:' + (sl && sl.col || COL_GIOCO) + ";width:" + px + "px;height:" + px + 'px">' + dentro +
      (sl && sl.foto && sl.em ? "" : "") + "</span>";
  }

  // ---------------- lo stile ----------------
  var cssFatto = false;
  function stile() {
    if (cssFatto) return; cssFatto = true;
    var st = document.createElement("style");
    st.textContent = [
      ".schermata.ar-piena{padding:0!important;min-height:0;height:var(--alt,100dvh);overflow:hidden;background:#0d1020}",
      ".schermata.ar-piena>.testa,.schermata.ar-piena>.piede{display:none}",
      ".schermata.ar-piena>.contenuto{height:100%;margin:0;padding:0}",
      ".ar-scena{position:relative;height:var(--alt,100dvh);box-sizing:border-box;display:flex;flex-direction:column;overflow:hidden;color:#f4f5fb;user-select:none;-webkit-user-select:none;padding-top:env(safe-area-inset-top);background:radial-gradient(120% 50% at 50% 0%,rgba(224,34,90,.13),transparent 62%),#0d1020}",
      ".ar-barra{flex:none;height:46px;display:flex;align-items:center;gap:6px;padding:0 8px}",
      ".ar-tondo{width:36px;height:36px;flex:none;border-radius:50%;border:1px solid rgba(255,255,255,.1);background:rgba(30,36,62,.6);color:inherit;font:inherit;font-size:1.15rem;font-weight:900;cursor:pointer;display:flex;align-items:center;justify-content:center;padding:0}",
      ".ar-fase{flex:1;min-width:0;font-weight:850;font-size:1.02rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;display:flex;align-items:center;gap:6px}",
      ".ar-vivi{flex:none;display:flex;align-items:center;gap:3px;height:30px;padding:0 9px;border-radius:15px;background:rgba(10,12,24,.72);box-shadow:inset 0 0 0 1px rgba(255,255,255,.12);font-size:.78rem;font-weight:700;color:#a6acc8;white-space:nowrap}",
      ".ar-vivi b{color:#f4f5fb;font-size:.95rem}",
      ".ar-em{display:inline-block;vertical-align:middle;object-fit:contain;flex:none}.ar-em.t{line-height:1;width:auto;height:auto}",
      // la faccia
      ".ar-tk{position:relative;display:inline-flex;align-items:center;justify-content:center;flex:none;border-radius:50%;overflow:hidden;background:#20243e;box-shadow:0 0 0 2px var(--c),0 2px 6px rgba(0,0,0,.55)}",
      ".ar-tk img:not(.ar-em){width:100%;height:100%;object-fit:cover;object-position:50% 22%;display:block}",
      ".ar-tk.gt{background:radial-gradient(circle at 50% 35%,#2a3052,#151a2e)}",
      ".ar-tk.vuota{background:rgba(255,255,255,.04);box-shadow:0 0 0 1.5px rgba(255,255,255,.28);border:1.5px dashed transparent}",
      ".ar-tk.rotta:after{content:'🙂';font-size:60%}",
      ".ar-piu{font-size:1.2em;font-weight:900;color:#ff5c8a}",
      ".ar-tk.fuori>*{filter:grayscale(1) brightness(.55)}",
      ".ar-tk.fuori:before{content:'';position:absolute;inset:0;z-index:2;background:linear-gradient(45deg,transparent 46.5%,#ff3b4f 46.5%,#ff3b4f 53.5%,transparent 53.5%),linear-gradient(-45deg,transparent 46.5%,#ff3b4f 46.5%,#ff3b4f 53.5%,transparent 53.5%);opacity:.9}",
      // la mappa
      ".ar-mappa{flex:none;position:relative;margin:0 auto;overflow:hidden;border-radius:16px}",
      ".ar-isola{position:absolute;left:0;top:0;width:360px;height:372px;transform-origin:0 0}",
      ".ar-isola>svg{position:absolute;inset:0;width:100%;height:100%}",
      ".ar-zlab{position:absolute;transform:translate(-50%,-50%);height:20px;padding:0 7px;border-radius:10px;display:flex;align-items:center;gap:3px;font-size:10px;font-weight:800;letter-spacing:.02em;background:rgba(8,10,22,.82);box-shadow:inset 0 0 0 1.2px var(--zc);color:var(--zc);white-space:nowrap;z-index:3;transition:opacity .5s}",
      ".ar-zlab .ar-em{width:13px;height:13px}",
      ".ar-zlab.chiuso{color:#bfefff;background:rgba(6,30,50,.92)}",
      ".ar-qui{position:absolute;left:0;top:0;width:76px;height:76px;margin:-38px 0 0 -38px;border-radius:50%;z-index:2;pointer-events:none;opacity:0;border:2px solid var(--zc,#ffc247);box-shadow:0 0 18px var(--zc,#ffc247),inset 0 0 14px var(--zc,#ffc247);transition:opacity .4s}",
      ".ar-qui.si{opacity:.85;animation:arQui 1.6s ease-in-out infinite}",
      "@keyframes arQui{50%{transform:var(--qt) scale(1.12);opacity:.5}}",
      ".ar-p{position:absolute;left:0;top:0;z-index:4;transition:transform .85s cubic-bezier(.4,.1,.25,1),opacity .5s;will-change:transform}",
      ".ar-p .ar-tk{transition:transform .5s}",
      ".ar-p.spento{opacity:.5}.ar-p.via{opacity:0;pointer-events:none}",
      ".ar-p.acc{z-index:6}",
      ".ar-p .nm{position:absolute;left:50%;top:100%;transform:translate(-50%,2px);font-size:9.5px;font-weight:850;white-space:nowrap;text-shadow:0 0 3px #000,0 0 3px #000,0 1px 2px #000;opacity:0;transition:opacity .4s}",
      ".ar-p.acc.nomi .nm{opacity:1}",
      ".ar-p.morto .nm{color:#ff8a95}",
      ".ar-notte{position:absolute;inset:0;z-index:5;pointer-events:none;background:radial-gradient(120% 90% at 70% 10%,rgba(20,24,70,.25),rgba(3,5,20,.62));opacity:0;transition:opacity 1.2s}",
      ".ar-mappa.notte .ar-notte{opacity:1}",
      ".ar-luna{position:absolute;left:8px;top:6px;z-index:6;opacity:0;transition:opacity 1.2s}.ar-mappa.notte .ar-luna{opacity:1}",
      // la scheda del momento
      ".ar-giu{flex:1;min-height:0;display:flex;padding:8px 10px calc(10px + env(safe-area-inset-bottom))}",
      ".ar-ev{position:relative;flex:1;min-height:0;display:flex;flex-direction:column;gap:9px;padding:12px 14px 10px;border-radius:20px;background:rgba(30,36,62,.62);border:1px solid rgba(255,255,255,.09);box-shadow:inset 0 1px 0 rgba(255,255,255,.07),0 10px 26px rgba(0,0,0,.35);overflow:hidden;cursor:pointer}",
      ".ar-ev-testa{flex:none;display:flex;align-items:center;gap:8px;font-size:.78rem;font-weight:750;color:#a6acc8;min-height:24px}",
      ".ar-ev-testa .dx{margin-left:auto}",
      ".ar-pill{display:inline-flex;align-items:center;gap:5px;height:24px;padding:0 10px;border-radius:12px;font-size:.78rem;font-weight:750;color:#fff;background:rgba(10,12,24,.72);box-shadow:inset 0 0 0 1.3px var(--zc,rgba(255,255,255,.2));white-space:nowrap}",
      ".ar-pill .ar-em{width:15px;height:15px}",
      ".ar-chi{flex:none;display:flex;align-items:center;justify-content:center;gap:12px;min-height:40px}",
      ".ar-chi .lato{display:flex;align-items:center}.ar-chi .lato .ar-tk+.ar-tk{margin-left:-8px}",
      ".ar-frase{flex:none;font-size:var(--fs,17px);line-height:1.38;font-weight:560}",
      ".ar-frase b{font-weight:850}",
      ".ar-pills{flex:none;display:flex;align-items:center;gap:8px;flex-wrap:wrap}",
      ".ar-campana{display:inline-flex;align-items:center;gap:6px;padding:5px 12px 5px 8px;border-radius:14px;font-weight:800;font-size:.86rem;color:#ffd7dc;background:rgba(214,60,74,.2);box-shadow:inset 0 0 0 1px rgba(255,107,120,.5)}",
      ".ar-campana .ar-em{width:18px;height:18px}",
      ".ar-punti{margin-top:auto;flex:none;display:flex;justify-content:center;gap:5px;padding-top:2px}",
      // ◀ ▶ avanti e indietro tra i momenti (3 dic 2026): in fondo alla scheda; i puntini vanno in mezzo, «Torna al punto» quando si guarda indietro
      ".ar-giu{position:relative}",
      ".ar-ev.nav{padding-bottom:52px}",
      ".ar-ev.nav .ar-punti{position:absolute;left:58px;right:58px;bottom:22px;margin:0;padding:0;flex-wrap:nowrap;overflow:hidden}",
      ".ar-ev.nav.dietro .ar-punti{visibility:hidden}",
      ".ar-nav{position:absolute;left:10px;right:10px;bottom:calc(10px + env(safe-area-inset-bottom));height:52px;z-index:31;display:flex;align-items:center;justify-content:space-between;padding:0 7px;box-sizing:border-box;pointer-events:none}",
      ".ar-nav.no{display:none}",
      ".ar-nv{pointer-events:auto;width:42px;height:42px;flex:none;border-radius:50%;border:1px solid rgba(255,255,255,.13);background:rgba(13,16,32,.72);color:#f4f5fb;font:inherit;font-size:1rem;font-weight:900;cursor:pointer;display:flex;align-items:center;justify-content:center;padding:0;box-shadow:0 4px 12px rgba(0,0,0,.3)}",
      ".ar-nv:disabled{visibility:hidden}",
      ".ar-nv.via{visibility:hidden}",
      ".ar-nv-m{flex:1;min-width:0;display:flex;align-items:center;justify-content:center;position:relative}",
      ".ar-torna{pointer-events:auto;position:relative;border:none;border-radius:999px;padding:9px 15px;background:#e0225a;color:#fff;font:inherit;font-size:.86rem;font-weight:850;cursor:pointer;white-space:nowrap;box-shadow:0 4px 14px rgba(224,34,90,.35)}",
      ".ar-nuovo{position:absolute;right:-6px;top:-13px;padding:2px 7px;border-radius:999px;background:#ffc247;color:#0d1020;font-size:.66rem;font-weight:900;line-height:1.3;animation:arNuovo 1.4s ease-in-out infinite}",
      "@keyframes arNuovo{0%,100%{opacity:1}50%{opacity:.55}}",
      ".ar-nv-dice{font-size:.78rem;font-weight:750;color:#a6acc8;text-align:center;animation:arEntra .25s ease both}",
      ".ar-nv-t{position:absolute;left:22px;right:22px;bottom:4px;height:2px;border-radius:1px;background:rgba(255,255,255,.28);transform-origin:left center;transform:scaleX(0)}",
      ".ar-punti i{width:6px;height:6px;border-radius:3px;background:rgba(255,255,255,.18);transition:width .3s,background .3s}",
      ".ar-punti i.fatto{background:rgba(255,92,138,.55)}.ar-punti i.si{width:18px;background:#ff2e88}",
      ".ar-intro{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;text-align:center}",
      ".ar-intro .big{font-size:1.9rem;font-weight:900;display:flex;align-items:center;gap:10px}",
      ".ar-intro .sotto{font-size:1rem;color:#a6acc8;font-weight:650;line-height:1.35;max-width:300px}",
      ".ar-conto-t{display:flex;align-items:center;gap:10px}.ar-conto-t b{display:block;font-size:1.25rem;font-weight:900}.ar-conto-t span{font-size:.82rem;color:#a6acc8;font-weight:650}",
      ".ar-conto-g{flex:1;min-height:0;width:100%;margin:0 auto;display:grid;grid-template-columns:repeat(var(--cc,3),minmax(0,1fr));gap:8px;align-content:safe center}",
      ".ar-caduto{display:flex;flex-direction:column;align-items:center;gap:4px;padding:8px 4px;border-radius:14px;background:rgba(10,12,24,.45);box-shadow:inset 0 0 0 1px rgba(255,255,255,.08);text-align:center;min-width:0}",
      ".ar-caduto .n{font-weight:850;font-size:.86rem;line-height:1.15;max-width:100%;overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow-wrap:anywhere}",
      ".ar-caduto .c{font-size:.72rem;color:#ff9aa5;font-weight:700;line-height:1.2}",
      ".ar-conto-t.picc .ar-em{width:26px!important;height:26px!important}.ar-conto-t.picc b{font-size:1.05rem}.ar-conto-t.picc span{font-size:.76rem}",
      ".ar-conto-l{flex:1;min-height:0;display:grid;grid-template-columns:1fr 1fr;gap:5px 8px;align-content:safe center}",
      ".ar-conto-l .r{display:flex;align-items:center;gap:7px;min-width:0;padding:4px 6px;border-radius:12px;background:rgba(10,12,24,.45)}",
      ".ar-conto-l .tx{min-width:0;display:flex;flex-direction:column;line-height:1.12}",
      ".ar-conto-l b{font-size:.8rem;font-weight:850;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
      ".ar-conto-l span{font-size:.68rem;font-weight:700;color:#ff9aa5;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
      ".ar-conto-l.tre{grid-template-columns:1fr 1fr 1fr}.ar-conto-l.tre .r{gap:4px;padding:2px 3px}.ar-conto-l.tre b{font-size:.68rem}.ar-conto-l.tre span{font-size:.58rem}",
      ".ar-conto-l.picc{gap:3px 6px}.ar-conto-l.picc .r{padding:2px 5px}.ar-conto-l.picc b{font-size:.74rem}.ar-conto-l.picc span{font-size:.62rem}",
      ".ar-conto-g.picc{gap:5px}.ar-conto-g.picc .ar-caduto{padding:5px 2px;gap:2px}.ar-conto-g.picc .ar-caduto .n{font-size:.74rem}.ar-conto-g.picc .ar-caduto .c{font-size:.64rem}",
      ".ar-nessuno{flex:1;display:flex;align-items:center;justify-content:center;text-align:center;font-size:1rem;color:#a6acc8;font-weight:650;line-height:1.4}",
      // il duello e chi vince (a tutto schermo)
      ".ar-tutto{position:absolute;inset:0;z-index:30;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:calc(20px + env(safe-area-inset-top)) 18px calc(18px + env(safe-area-inset-bottom));text-align:center;background:radial-gradient(90% 60% at 50% 35%,rgba(255,194,71,.18),transparent 70%),radial-gradient(120% 80% at 50% 100%,rgba(224,34,90,.18),transparent 70%),#0b0e1c;animation:arEntra .5s ease both}",
      "@keyframes arEntra{from{opacity:0;transform:scale(.97)}to{opacity:1;transform:none}}",
      ".ar-vs{display:flex;align-items:flex-start;justify-content:center;gap:10px;width:100%}",
      ".ar-vs .lato{display:flex;flex-direction:column;align-items:center;gap:8px;flex:1;min-width:0}",
      ".ar-vs .lato b{font-size:1.12rem;font-weight:900;line-height:1.15;max-width:100%;overflow-wrap:anywhere}",
      ".ar-vs .lato span{font-size:.8rem;color:#a6acc8;font-weight:700;display:flex;flex-direction:column;align-items:center;gap:2px}.ar-vs .lato span i{font-style:normal;display:flex;align-items:center;gap:4px;white-space:nowrap}",
      ".ar-vs .vs{margin-top:28px;font-size:2.6rem;font-weight:950;color:#ffc247;text-shadow:0 0 18px rgba(255,194,71,.6);animation:arPulsa 1.2s ease-in-out infinite}",
      "@keyframes arPulsa{50%{transform:scale(1.12)}}",
      ".ar-tit{font-size:.9rem;font-weight:800;color:#ffe2b0;display:flex;align-items:center;gap:6px}",
      ".ar-corona{font-size:2.6rem;line-height:1;margin-bottom:-14px;position:relative;z-index:2}",
      ".ar-vince-n{font-size:2rem;font-weight:950;line-height:1.1}",
      ".ar-tutto>*{flex:none}",
      // telefono basso e nomi lunghi: tutto un filo più raccolto, così «Avanti» resta intero
      ".ar-tutto.fitto{gap:8px;padding-top:calc(8px + env(safe-area-inset-top));padding-bottom:calc(12px + env(safe-area-inset-bottom))}.ar-tutto.fitto .ar-vince-n{font-size:1.5rem}.ar-tutto.fitto .ar-vince-s{font-size:.8rem}.ar-tutto.fitto .ar-vince-f{font-size:.86rem;line-height:1.3}.ar-tutto.fitto .ar-premi{gap:5px}.ar-tutto.fitto .ar-premio{padding:5px 10px}.ar-tutto.fitto .ar-premio .tx b{font-size:.84rem}",
      ".ar-vince-s{font-size:.9rem;color:#a6acc8;font-weight:700}",
      ".ar-vince-f{font-size:1rem;line-height:1.4;font-weight:560;max-width:330px}",
      ".ar-premi{width:100%;max-width:360px;display:flex;flex-direction:column;gap:7px}",
      ".ar-premio{display:flex;align-items:center;gap:10px;padding:8px 12px;border-radius:14px;background:rgba(30,36,62,.62);border:1px solid rgba(255,255,255,.09);text-align:left}",
      ".ar-premio .tx{flex:1;min-width:0}.ar-premio .tx span{display:block;font-size:.72rem;color:#a6acc8;font-weight:700}.ar-premio .tx b{display:block;font-size:.92rem;font-weight:850;line-height:1.2}",
      ".ar-premio .tks{display:flex}.ar-premio .tks .ar-tk+.ar-tk{margin-left:-8px}",
      ".ar-btn{min-height:50px;border:0;border-radius:16px;font:inherit;font-weight:850;font-size:1.02rem;cursor:pointer;color:#fff;background:linear-gradient(180deg,#ff3f78,#e0225a);box-shadow:0 8px 22px rgba(224,34,90,.35);padding:0 18px}",
      ".ar-btn.vetro{background:rgba(30,36,62,.7);box-shadow:inset 0 0 0 1px rgba(255,255,255,.12)}",
      // le coppie (prima della partita: qui si può scorrere)
      ".ar-lista{flex:1;min-height:0;overflow-y:auto;-webkit-overflow-scrolling:touch;padding:2px 10px 10px}",
      ".ar-nota{font-size:.8rem;color:#a6acc8;font-weight:650;line-height:1.35;margin:2px 4px 10px}",
      ".ar-et{font-size:.72rem;font-weight:850;letter-spacing:.08em;color:#ff5c8a;margin:12px 4px 6px}",
      ".ar-cps{display:grid;grid-template-columns:1fr 1fr;gap:8px}",
      ".ar-cp{min-width:0;border-radius:16px;padding:8px 8px 7px;background:rgba(30,36,62,.6);border:1px solid rgba(255,255,255,.08);box-shadow:inset 0 2px 0 -1px var(--c)}",
      ".ar-cp-t{display:flex;align-items:center;gap:5px;font-size:.78rem;font-weight:850;margin-bottom:6px;min-width:0}",
      ".ar-cp-t .ar-em{width:18px;height:18px}.ar-cp-t .di{margin-left:auto;font-size:.68rem;color:var(--c);font-weight:800;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:60%}",
      ".ar-cp-due{display:grid;grid-template-columns:1fr 1fr;gap:4px}",
      ".ar-sl{min-width:0;display:flex;flex-direction:column;align-items:center;gap:4px;padding:4px 2px;border-radius:12px;cursor:pointer}",
      ".ar-sl:active{background:rgba(255,255,255,.05)}",
      ".ar-sl .n{max-width:100%;font-size:.76rem;font-weight:800;line-height:1.12;text-align:center;overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow-wrap:anywhere}",
      ".ar-sl .n.vuoto{color:#ff5c8a}.ar-sl .n.lungo,.ar-caduto .n.lungo{font-size:.66rem}.ar-sl .n.lungo{-webkit-line-clamp:3}",
      ".ar-gen{display:flex;gap:3px}",
      ".ar-gen button{width:28px;height:24px;border-radius:8px;border:0;font:inherit;font-size:.82rem;font-weight:900;cursor:pointer;color:#a6acc8;background:rgba(10,12,24,.55);box-shadow:inset 0 0 0 1px rgba(255,255,255,.12);padding:0}",
      ".ar-gen button.si{color:#fff;background:#e0225a;box-shadow:none}",
      ".ar-gen.manca button{box-shadow:inset 0 0 0 1.5px #ffc247;color:#ffe2b0}",
      ".ar-cerca{font-size:.72rem;color:#a6acc8;font-weight:700}",
      ".ar-piede{flex:none;display:flex;gap:8px;padding:8px 10px calc(10px + env(safe-area-inset-bottom));border-top:1px solid rgba(255,255,255,.06);background:rgba(13,16,32,.92)}",
      ".ar-fine-foto{display:flex;justify-content:center;margin-top:12px}.ar-fine-foto .btn{width:auto;min-width:0;padding:0 26px}",
      ".ar-vince-piede{display:flex;gap:8px;width:100%;max-width:360px;flex:none}.ar-vince-piede .ar-btn{flex:1;white-space:nowrap}.ar-vince-piede .ar-btn.vetro{flex:none;padding:0 16px}",
      ".ar-piede .ar-btn{flex:1;min-width:0;padding:0 8px;white-space:nowrap}.ar-piede .ar-btn.vetro{flex:none;padding:0 14px}",
      // il foglio per fare uno sfidante
      ".ar-velo{position:absolute;inset:0;z-index:40;background:rgba(3,5,14,.62);display:flex;align-items:flex-end;animation:arVelo .25s ease both}",
      "@keyframes arVelo{from{opacity:0}to{opacity:1}}",
      ".ar-foglio{width:100%;max-height:92%;overflow-y:auto;box-sizing:border-box;padding:12px 14px calc(14px + env(safe-area-inset-bottom));border-radius:22px 22px 0 0;background:#151a2e;box-shadow:0 -10px 30px rgba(0,0,0,.5),inset 0 1px 0 rgba(255,255,255,.08);display:flex;flex-direction:column;gap:10px;animation:arSu .28s cubic-bezier(.2,.9,.3,1) both}",
      "@keyframes arSu{from{transform:translateY(40px)}to{transform:none}}",
      ".ar-f-su{display:flex;align-items:center;gap:12px}",
      ".ar-f-su input{flex:1;min-width:0;height:46px;border-radius:14px;border:1px solid rgba(255,255,255,.14);background:rgba(10,12,24,.6);color:#fff;font:inherit;font-size:1.08rem;font-weight:750;padding:0 12px;outline:none}",
      ".ar-f-su input:focus{border-color:#ff2e88}",
      ".ar-f-riga{display:flex;gap:8px;flex-wrap:wrap;align-items:center}",
      ".ar-chip{height:36px;padding:0 12px;border-radius:18px;border:0;font:inherit;font-size:.86rem;font-weight:750;cursor:pointer;color:#f4f5fb;background:rgba(30,36,62,.8);box-shadow:inset 0 0 0 1px rgba(255,255,255,.12);display:inline-flex;align-items:center;gap:5px;white-space:nowrap}",
      ".ar-chip.si{background:rgba(224,34,90,.25);box-shadow:inset 0 0 0 1.5px #ff2e88}",
      ".ar-chip.picc{height:30px;padding:0 10px;font-size:.78rem}",
      ".ar-chip .ar-em{width:18px;height:18px}",
      ".ar-tri{display:inline-block;width:18px;height:13px;border-radius:3px;background:linear-gradient(90deg,#1fa654 33.3%,#fff 33.3%,#fff 66.6%,#e5323e 66.6%);box-shadow:0 0 0 1px rgba(0,0,0,.25)}",
      ".ar-f-et{font-size:.7rem;font-weight:850;letter-spacing:.08em;color:#a6acc8;margin-top:2px}",
      ".ar-caso{width:100%}",
      ".ar-f-chi{display:flex;gap:8px}.ar-f-chi .ar-caso{width:auto;flex:1;min-width:0;white-space:nowrap}.ar-f-chi .ar-bot{flex:none;padding:0 14px;white-space:nowrap}",
      ".ar-foto-g{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}",
      ".ar-incolla{min-height:58px;margin:8px 0 0;border-radius:14px;border:1.5px dashed rgba(255,46,136,.7);background:rgba(224,34,90,.08);outline:0;display:flex;align-items:center;justify-content:center;color:#a6acc8;font-weight:700;font-size:.9rem;caret-color:transparent;overflow:hidden;max-height:58px}",
      ".ar-incolla:empty::before{content:\"📋 Tieni premuto qui\"}",
      "@media (max-height:700px){.ar-incolla{min-height:48px;max-height:48px}}",
      ".ar-gbox{margin-top:8px}.ar-gbox:empty{display:none}",
      ".ar-gcerca{width:100%;border:0;border-radius:16px;padding:11px 14px;font:inherit;color:#f4f5fb;background:rgba(30,36,62,.8);box-shadow:inset 0 0 0 1.5px rgba(79,216,255,.5);display:flex;flex-direction:column;align-items:flex-start;gap:3px;text-align:left;cursor:pointer}",
      ".ar-gcerca b{font-size:1rem;font-weight:850}.ar-gcerca span{font-size:.84rem;color:#a6acc8;font-weight:650;line-height:1.3}",
      ".ar-gincolla{width:100%;box-shadow:inset 0 0 0 1.5px #ff2e88!important}",
      ".ar-gnota{font-size:.84rem;color:#a6acc8;font-weight:650;line-height:1.35;text-align:center;margin:8px 4px 0}",
      ".ar-glink{border:0;background:none;color:#ff7aa8;font:inherit;font-weight:800;padding:0;cursor:pointer;text-decoration:underline}",
      ".ar-foto-g button{position:relative;aspect-ratio:1;border:0;border-radius:12px;overflow:hidden;padding:0;cursor:pointer;background:#20243e}",
      ".ar-foto-g img{width:100%;height:100%;object-fit:cover;object-position:50% 22%;display:block}",
      ".ar-foto-g span{position:absolute;left:0;right:0;bottom:0;padding:10px 4px 3px;font-size:.62rem;font-weight:750;color:#fff;background:linear-gradient(transparent,rgba(0,0,0,.8));text-align:left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
      ".ar-msg{font-size:.82rem;color:#a6acc8;font-weight:650;text-align:center;padding:4px}",
      ".ar-avviso{position:absolute;left:50%;bottom:calc(84px + env(safe-area-inset-bottom));transform:translateX(-50%);z-index:45;max-width:86%;padding:10px 16px;border-radius:14px;background:#2a1220;color:#ffe2ea;font-weight:750;font-size:.9rem;box-shadow:0 8px 24px rgba(0,0,0,.5),inset 0 0 0 1px #ff2e88;text-align:center;animation:arVelo .2s ease both}",
      // online: le coppie degli altri, chi è pronto, il posto della targhetta di chi guarda
      ".ar-cp.ferma .ar-sl{cursor:default}.ar-cp.ferma .ar-sl:active{background:none}",
      ".ar-gen button:disabled{cursor:default}",
      ".ar-pronti{flex:none;display:flex;justify-content:space-between;gap:8px;padding:6px 14px 0;font-size:.8rem;font-weight:750;color:#a6acc8;min-height:22px}",
      ".ar-pr-c{color:#ffe2b0}",
      ".ar-scena.targa{padding-bottom:calc(62px + env(safe-area-inset-bottom))}",
      ".schermata.ar-fine-targa{padding-bottom:calc(58px + env(safe-area-inset-bottom))}",
      ".ar-attesa{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;text-align:center;font-size:1.1rem;padding:20px}",
      ".ar-conto-x{display:flex;flex-direction:column;align-items:center;gap:4px;margin-top:6px;font-size:.92rem;font-weight:750;color:#a6acc8}.ar-cx-n{color:#f4f5fb}.ar-cx-c{color:#ffe2b0}",
      // i fogli: la scommessa, il regalo
      ".ar-sh{gap:9px}",
      ".ar-sh-t{flex:none;display:flex;align-items:center;gap:10px}.ar-sh-t>div{flex:1;min-width:0}.ar-sh-t b{display:block;font-size:1.12rem;font-weight:900;line-height:1.2}.ar-sh-t span{display:block;font-size:.8rem;color:#a6acc8;font-weight:650;line-height:1.3}",
      ".ar-sh-g{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:5px 4px}",
      ".ar-sh-c{min-width:0;display:flex;flex-direction:column;align-items:center;gap:3px;padding:5px 1px 4px;border:0;border-radius:12px;background:none;color:inherit;font:inherit;cursor:pointer}",
      ".ar-sh-c span{max-width:100%;font-size:.62rem;font-weight:800;line-height:1.1;text-align:center;overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}.ar-sh-c span.lungo{font-size:.56rem}.ar-sh-c span.lungo2{font-size:.5rem}",
      ".ar-sh-c.si{background:rgba(224,34,90,.25);box-shadow:inset 0 0 0 1.5px #ff2e88}",
      ".ar-sh-doni{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px}",
      ".ar-sh-d{min-width:0;height:56px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;border:0;border-radius:14px;background:rgba(30,36,62,.8);box-shadow:inset 0 0 0 1px rgba(255,255,255,.12);color:#f4f5fb;font:inherit;font-size:.7rem;font-weight:800;cursor:pointer;padding:0 2px}",
      ".ar-sh-d span{max-width:100%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
      ".ar-sh-d.si{background:rgba(224,34,90,.25);box-shadow:inset 0 0 0 1.5px #ff2e88}",
      ".ar-sh-p{flex:none;display:flex;gap:8px}.ar-sh-p .ar-btn{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.ar-sh-p .ar-btn.vetro{flex:none;padding:0 16px}",
      ".ar-btn:disabled{opacity:.55;cursor:default}",
      // 📜 Rileggi
      ".ar-foglio.ar-leggi{height:88%;max-height:88%;overflow:hidden;padding-bottom:calc(8px + env(safe-area-inset-bottom))}",
      ".ar-lg-l{flex:1;min-height:0;overflow-y:auto;-webkit-overflow-scrolling:touch;display:flex;flex-direction:column;gap:6px;padding:2px 2px 8px}",
      ".ar-lg-f{flex:none;display:flex;align-items:center;gap:6px;margin-top:8px;font-size:.86rem;font-weight:900;color:#ffe2b0}",
      ".ar-lg-e{flex:none;display:flex;align-items:flex-start;gap:8px;padding:7px 9px;border-radius:12px;background:rgba(30,36,62,.55)}",
      ".ar-lg-e.morte{box-shadow:inset 3px 0 0 #ff3b4f}",
      ".ar-lg-e .tks{display:flex;flex:none;padding-top:2px}.ar-lg-e .tks .ar-tk+.ar-tk{margin-left:-7px}",
      ".ar-lg-e .tx{flex:1;min-width:0;font-size:.84rem;line-height:1.36;font-weight:560}.ar-lg-e .tx b{font-weight:850}",
      ".ar-lg-c{flex:none;display:flex;align-items:center;gap:8px;padding:7px 9px;border-radius:12px;background:rgba(214,60,74,.14);box-shadow:inset 0 0 0 1px rgba(255,107,120,.35)}",
      ".ar-lg-c.oro{background:rgba(255,194,71,.12);box-shadow:inset 0 0 0 1px rgba(255,194,71,.4)}",
      ".ar-lg-c .tx{min-width:0}.ar-lg-c b{display:block;font-size:.84rem;font-weight:900}.ar-lg-c span{display:block;font-size:.78rem;color:#ffc3ca;font-weight:650;line-height:1.3}"
    ].join("");
    document.head.appendChild(st);
  }

  // =====================================================================
  //   1 · LE COPPIE (chi entra nell'arena)
  // =====================================================================
  var ULTIME = null;   // le coppie dell'ultima partita (stessi giocatori: si ritrovano alla Rivincita)
  function prefCaso() { try { var x = JSON.parse(localStorage.getItem("sg-arena-caso") || "{}"); return { mondo: x.mondo || "tutti", paese: x.paese || "mondo" }; } catch (e) { return { mondo: "tutti", paese: "mondo" }; } }
  function salvaCaso(o) { try { localStorage.setItem("sg-arena-caso", JSON.stringify(o)); } catch (e) {} }

  // le 12 coppie: prima quelle dei giocatori (ognuno la sua: lui e un posto da riempire), poi i Bot a due a due, poi i famosi a caso.
  // gioc: [{ nome, e (l'emoji del suo gettone), id (online) }]
  function nuoveCoppie(gioc) {
    gioc = gioc.slice(0, 12);
    var C = [];
    for (var i = 0; i < 12; i++) C.push({ st: STEMMI[i], da: i < gioc.length ? i : -1, di: i < gioc.length ? String(gioc[i].nome).slice(0, 16) : "", pid: i < gioc.length ? gioc[i].id || "" : "", s: [{}, {}] });
    gioc.forEach(function (g, i) { C[i].s[0] = { nome: String(g.nome).slice(0, 18), gen: "", em: g.e || "🙂" }; C[i].s[1] = {}; });
    var bot = [];
    try { bot = (SG.bot && SG.bot.prendi) ? SG.bot.prendi(8, { escludi: gioc.map(function (g) { return g.nome; }) }) : []; } catch (e) {}
    // (24 dic 2026) mai un Bot col gettone di chi gioca: al suo posto entra un famoso a caso (il gettone di un Bot non cambia mai)
    bot = bot.map(slotBot).filter(function (b) { return !gioc.some(function (g) { return (g.e || "🙂") === b.em; }); });
    var k = gioc.length;
    for (var b = 0; b < bot.length && k < 12; b += 2, k++) C[k].s = [bot[b], bot[b + 1] || { caso: 1 }];
    for (; k < 12; k++) C[k].s = [{ caso: 1 }, { caso: 1 }];
    return C;
  }
  // l'emoji del gettone di un giocatore: il mio dal profilo, gli altri quello che mandano (o quello di riserva)
  function emojiDi(t, nome, omino) {
    if (omino && omino.g && omino.e) return omino.e;
    var g = null;
    try { if (t && t.nomeProfilo && nome === t.nomeProfilo() && t.mioOmino) g = t.mioOmino(nome); } catch (e) {}
    if (!(g && g.e)) try { g = window.SGGettone ? SGGettone.riserva(nome) : null; } catch (e) {}
    return g && g.e || "🙂";
  }
  function colCoppia(c) { return c.da >= 0 ? COL_GIOCATORI[c.da % 12] : COL_GIOCO; }
  function slotBot(b) { return { nome: b.nome, gen: BOT_GEN[b.id] || "m", em: (b.omino && b.omino.e) || "🤖", bot: b.id }; }
  // (24 dic 2026) un cognome lungo resta su una riga sola: si rimpicciolisce solo quel nome, finché la parola più lunga ci sta (mai «Kovalevskaj-a»)
  function stringiNomi(box, sel, min) {
    [].forEach.call(box.querySelectorAll(sel), function (n) {
      if (!n.clientWidth) return;
      for (var p = parseFloat(getComputedStyle(n).fontSize); n.scrollWidth > n.clientWidth && p > min; ) { p = Math.max(min, p - .25); n.style.fontSize = p + "px"; }
      if (n.scrollWidth > n.clientWidth && min < 7) { n.style.maxWidth = "calc(100% + 6px)"; n.style.margin = "0 -3px"; }   // («Schwarzenegger»: un filo oltre la sua colonna)
      if (n.scrollWidth > n.clientWidth) n.style.overflowWrap = "anywhere";   // (una parola smisurata: meglio a capo che tagliata)
    });
  }
  function lungo(n) { n = String(n || ""); return n.length > 13 || n.split(" ").some(function (w) { return w.length >= 9; }); }
  function pieno(sl) { return !!(sl && sl.nome); }
  function nomiUsati(C) { var u = {}; C.forEach(function (c) { c.s.forEach(function (s) { if (s.nome) u[s.nome.toLowerCase()] = 1; }); }); return u; }
  // uno sfidante che arriva da un altro telefono: solo campi semplici e corti (la foto: Wikimedia o una foto piccola del telefono)
  function slotPulito(x) {
    x = x || {};
    var f = typeof x.foto === "string" ? x.foto : "";
    var foto = /^https:\/\/(commons|upload)\.wikimedia\.org\//.test(f) && f.length < 700 || /^data:image\/jpeg;base64,/.test(f) && f.length < 24000 ? f : "";
    var nome = String(x.nome || "").replace(/\s+/g, " ").trim().slice(0, 24);
    if (!nome) return {};
    var o = { nome: nome, gen: x.gen === "f" ? "f" : x.gen === "m" ? "m" : "", foto: foto, em: String(x.em || "").slice(0, 16) };
    if (x.caso) o.caso = 1;
    if (x.bot) o.bot = String(x.bot).slice(0, 16);
    return o;
  }
  function coppiePulite(C) {
    if (!Array.isArray(C) || C.length !== 12) return null;
    return C.map(function (c, i) {
      c = c || {};
      var s = Array.isArray(c.s) ? c.s : [];
      return { st: STEMMI[i], da: +c.da >= 0 && +c.da < 12 ? +c.da : -1, di: String(c.di || "").slice(0, 16), pid: String(c.pid || "").slice(0, 40), s: [slotPulito(s[0]), slotPulito(s[1])] };
    });
  }

  // «Le coppie». on (solo online): { mio (la mia coppia, -1 = nessuna), host, cambia(i, k, sl) (uno sfidante cambiato da me),
  //   pronto(si), onVia() (chi tiene la partita fa cominciare, a posti pieni), onEsci, targa }.
  // Torna { sc, aggiorna(C nuove), slot(i, k), info(vm), vai(forza) } per quello che arriva dalla rete.
  function schermataCoppie(t, C, on) {
    stile();
    var el = t.el, s = t.schermata({}); s.classList.add("ar-piena");
    var sc = el("div", { class: "ar-scena" + (on && on.targa ? " targa" : "") });
    var bar = el("div", { class: "ar-barra" }, [
      el("button", { class: "ar-tondo", text: "‹", onclick: function () { if (on) on.onEsci(); else t.esci(); } }),
      el("div", { class: "ar-fase", html: em("🏟️", 22) + " Le coppie" }),
      el("span", { class: "ar-vivi", html: "🧍 <b>24</b> sfidanti" })
    ]);
    var lista = el("div", { class: "ar-lista" });
    var dei = C.filter(function (c) { return c.da >= 0; }).length;
    function puo(i) { return !on || (on.mio >= 0 && i === on.mio) || (on.host && C[i].da < 0); }
    function cambiato(i, k) { if (on && on.cambia) on.cambia(i, k, C[i].s[k]); }
    lista.appendChild(el("div", { class: "ar-nota", text: !on ? "Tocca una faccia per cambiarla: un famoso a caso, la foto, un Bot. Con ♂ e ♀ dici lui o lei. Le coppie del gioco le cambi uguale." :
      on.mio >= 0 ? "Fai la tua coppia: tocca una faccia per cambiarla (un famoso a caso, la foto, un Bot) e dì lui o lei con ♂ e ♀." + (on.host ? " Le coppie del gioco le cambi tu." : "") :
      "Gli altri fanno le loro coppie: questa partita la guardi." }));
    var nodi = [];
    function blocco(titolo, filtro) {
      var idx = []; C.forEach(function (c, i) { if (filtro(c, i)) idx.push(i); });
      if (!idx.length) return;
      lista.appendChild(el("div", { class: "ar-et", text: titolo }));
      var g = el("div", { class: "ar-cps" });
      idx.forEach(function (i) { g.appendChild(cartaCoppia(i)); });
      lista.appendChild(g);
    }
    function cartaCoppia(i) {
      var c = C[i], col = colCoppia(c);
      var di = c.da >= 0 ? (on && i === on.mio ? "tu" : "di " + c.di) : "";   // (le coppie del gioco lo dice già il titolo sopra)
      var card = el("div", { class: "ar-cp" + (puo(i) ? "" : " ferma"), style: "--c:" + col }, [
        el("div", { class: "ar-cp-t", html: em(c.st[0], 18) + "<span>" + esc(c.st[1]) + "</span><span class='di'>" + esc(di) + "</span>" })
      ]);
      var due = el("div", { class: "ar-cp-due" });
      [0, 1].forEach(function (k) { var n = el("div", { class: "ar-sl" }); nodi[i * 2 + k] = n; disegnaSlot(i, k); due.appendChild(n); });
      card.appendChild(due);
      return card;
    }
    function disegnaSlot(i, k) {
      var n = nodi[i * 2 + k], sl = C[i].s[k]; if (!n) return;
      n.innerHTML = "";
      sl.col = colCoppia(C[i]);
      var mio = puo(i);
      n.appendChild(el("span", { html: pieno(sl) ? facciaHTML(sl, 46) : facciaHTML(null, 46, "vuota") }));
      n.appendChild(el("span", { class: "n" + (pieno(sl) ? "" : " vuoto") + (pieno(sl) && lungo(sl.nome) ? " lungo" : ""), text: pieno(sl) ? sl.nome : sl.attesa ? "Cerco…" : mio ? "Aggiungi" : "…" }));
      if (pieno(sl)) {
        var gb = el("div", { class: "ar-gen" + (sl.gen || !mio ? "" : " manca") });
        [["m", "♂"], ["f", "♀"]].forEach(function (x) {
          if (!mio && sl.gen !== x[0]) return;   // (le coppie degli altri: solo il segno scelto)
          var b = el("button", { class: sl.gen === x[0] ? "si" : "", text: x[1], "aria-label": x[0] === "m" ? "lui" : "lei", onclick: function (ev) {
            ev.stopPropagation(); if (!mio) return; sl.gen = x[0]; disegnaSlot(i, k); cambiato(i, k);
          } });
          gb.appendChild(b);
        });
        n.appendChild(gb);
      } else if (sl.attesa) n.appendChild(el("span", { class: "ar-cerca", text: "🎲" }));
      n.onclick = mio ? function () { apriFoglio(i, k); } : null;
    }
    if (!on) blocco(dei > 1 ? "LE VOSTRE COPPIE" : "LA TUA COPPIA", function (c) { return c.da >= 0; });
    else {
      blocco("LA TUA COPPIA", function (c, i) { return c.da >= 0 && i === on.mio; });
      blocco("LE COPPIE DEGLI AMICI", function (c, i) { return c.da >= 0 && i !== on.mio; });
    }
    blocco("LE COPPIE DEL GIOCO", function (c) { return c.da < 0; });

    // i famosi a caso che mancano (in fila, uno alla volta, senza doppioni). Online lo fa solo chi tiene la partita
    function riempiCaso(soloVuoti, poi) {
      if (on && !on.host) return poi && poi();
      var da = [];
      C.forEach(function (c, i) { c.s.forEach(function (sl, k) { if (!pieno(sl) && (soloVuoti || sl.caso)) da.push([i, k]); }); });
      if (!da.length) return poi && poi();
      da.forEach(function (x) { C[x[0]].s[x[1]].attesa = 1; disegnaSlot(x[0], x[1]); });
      var p = prefCaso(), q = 0, gm = Math.random() < .5;
      (function uno() {
        if (!document.body.contains(sc)) return;
        if (q >= da.length) return poi && poi();
        var x = da[q++], sl = C[x[0]].s[x[1]];
        if (pieno(sl)) return uno();   // (intanto l'ha fatto qualcuno)
        gm = !gm;
        F.prendi({ mondo: p.mondo, paese: p.paese, gen: sl.gen || (gm ? "m" : "f") }, nomiUsati(C), function (f) {
          if (!pieno(C[x[0]].s[x[1]])) { C[x[0]].s[x[1]] = { nome: f.nome, gen: f.gen, foto: f.foto, em: f.em, caso: 1 }; cambiato(x[0], x[1]); }
          disegnaSlot(x[0], x[1]);
          uno();
        });
      })();
    }

    // il foglio per fare uno sfidante
    function apriFoglio(i, k) {
      var sl = C[i].s[k], bozza = { nome: sl.nome || "", gen: sl.gen || "", foto: sl.foto || "", em: sl.em || "", bot: sl.bot || "", caso: sl.caso || 0, col: colCoppia(C[i]) };
      var velo = el("div", { class: "ar-velo", onclick: function (e) { if (e.target === velo) chiudi(); } });
      var fg = el("div", { class: "ar-foglio" });
      var anteprima = el("span", { html: facciaHTML(bozza.nome ? bozza : null, 64, bozza.nome ? "" : "vuota") });
      var campo = el("input", { type: "text", maxlength: "20", placeholder: k ? "Il compagno" : "Lo sfidante", value: bozza.nome, autocomplete: "off", enterkeyhint: "done" });
      campo.addEventListener("input", function () { bozza.nome = campo.value.replace(/\s+/g, " ").slice(0, 20); bozza.caso = 0; bozza.bot = ""; });
      fg.appendChild(el("div", { class: "ar-f-su" }, [anteprima, campo]));
      var gen = el("div", { class: "ar-f-riga" });
      function disegnaGen() { gen.innerHTML = ""; [["m", "♂ Lui"], ["f", "♀ Lei"]].forEach(function (x) { gen.appendChild(el("button", { class: "ar-chip" + (bozza.gen === x[0] ? " si" : ""), text: x[1], onclick: function () { bozza.gen = x[0]; disegnaGen(); } })); }); }
      disegnaGen(); fg.appendChild(gen);
      function rifaiAnteprima() { anteprima.innerHTML = facciaHTML(bozza.nome || bozza.foto || bozza.em ? bozza : null, 64, bozza.nome || bozza.foto || bozza.em ? "" : "vuota"); }
      // 🎲 un famoso a caso
      var p = prefCaso();
      var bCaso = el("button", { class: "ar-btn ar-caso", text: "🎲 Un famoso a caso", onclick: function () {
        bCaso.disabled = true; bCaso.textContent = "🎲 Cerco…";
        var u = nomiUsati(C); if (bozza.nome) u[bozza.nome.toLowerCase()] = 1;
        F.prendi({ mondo: p.mondo, paese: p.paese, gen: bozza.gen }, u, function (f) {
          bCaso.disabled = false; bCaso.textContent = "🎲 Un altro a caso";
          bozza.nome = f.nome; bozza.gen = f.gen; bozza.foto = f.foto; bozza.em = f.em; bozza.caso = 1; bozza.bot = "";
          campo.value = f.nome; disegnaGen(); rifaiAnteprima(); griglia.innerHTML = "";
          if (f.senzaRete) msg.textContent = "📶 Senza rete: esce un nome della riserva, senza foto.";
        });
      } });
      // 🤖 un Bot sceglie CHI è lo sfidante (nome, lui/lei, faccia): sta accanto al famoso a caso, non sotto «La foto» (3 dic 2026)
      var bBot = el("button", { class: "ar-btn vetro ar-bot", text: "🤖 Un Bot", onclick: function () {
        var u = nomiUsati(C), tutti = []; try { tutti = SG.bot.tutti(); } catch (e) {}
        var ug = {}; C.forEach(function (c) { c.s.forEach(function (x) { if (x !== sl && x.em && !x.bot) ug[x.em] = 1; }); });
        var liberi = tutti.filter(function (b) { return !u[b.nome.toLowerCase()] || b.nome === sl.nome; }), soli = liberi.filter(function (b) { return !(b.gettone && ug[b.gettone.e]); });
        if (soli.length) liberi = soli;   // (prima i Bot con un gettone che non ha nessuno)
        var b = liberi[Math.floor(Math.random() * liberi.length)] || tutti[0];
        if (!b) return; var x = slotBot(b); bozza.nome = x.nome; bozza.gen = x.gen; bozza.em = x.em; bozza.foto = ""; bozza.bot = x.bot; bozza.caso = 0;
        campo.value = x.nome; disegnaGen(); rifaiAnteprima(); griglia.innerHTML = ""; gbox.innerHTML = ""; togliZona(); msg.textContent = "";
      } });
      fg.appendChild(el("div", { class: "ar-f-chi" }, [bCaso, bBot]));
      var mondi = el("div", { class: "ar-f-riga" }), paesi = el("div", { class: "ar-f-riga" });
      function disegnaPref() {
        mondi.innerHTML = ""; paesi.innerHTML = "";
        F.MONDI.forEach(function (m) { mondi.appendChild(el("button", { class: "ar-chip picc" + (p.mondo === m.k ? " si" : ""), html: em(m.e, 18) + " " + esc(m.n), onclick: function () { p.mondo = m.k; salvaCaso(p); disegnaPref(); } })); });
        if (p.mondo !== "cartoni") F.PAESI.forEach(function (m) { paesi.appendChild(el("button", { class: "ar-chip picc" + (p.paese === m.k ? " si" : ""), html: (m.k === "italia" ? '<span class="ar-tri"></span>' : em(m.e, 18)) + " " + esc(m.n), onclick: function () { p.paese = m.k; salvaCaso(p); disegnaPref(); } })); });
      }
      disegnaPref();
      fg.appendChild(mondi); fg.appendChild(paesi);
      // la foto: cerca su Wikipedia, dal telefono, un'emoji, un Bot
      fg.appendChild(el("div", { class: "ar-f-et", text: "LA FOTO" }));
      var file = el("input", { type: "file", accept: "image/*", style: "display:none" });
      file.addEventListener("change", function () { var f = file.files && file.files[0]; if (f) fotoDaFile(f, function (u) { if (u) { bozza.foto = u; bozza.em = ""; rifaiAnteprima(); } }, on ? 96 : 240); file.value = ""; });
      // 🌐 la foto da Google (3 dic 2026, il proprietario: «un tasto che mi porta su Google, copio la foto, torno e la incollo»)
      // (scelta B del proprietario: Google sta in fondo alle foto trovate, «Nessuna va bene? Cerca su Google», poi «Incolla la foto copiata»)
      var zona = null, gbox = el("div", { class: "ar-gbox" });
      var NON_FOTO = "Non hai copiato una foto: su Google tienila premuta, tocca «Copia immagine» e torna qui.";
      function boxGoogle(trovate) {
        gbox.innerHTML = ""; togliZona();
        gbox.appendChild(el("button", { class: "ar-gcerca", onclick: apriGoogle }, [
          el("b", { text: trovate ? "🌐 Nessuna va bene? Cerca su Google" : "🌐 Cercala su Google" }),
          el("span", { text: "Tieni premuta la foto, tocca «Copia immagine» e torna qui." }) ]));
      }
      function apriGoogle() {
        var q = (campo.value || "").trim(); if (!q) { msg.textContent = "Scrivi prima il nome."; campo.focus(); return; }
        window.open("https://www.google.com/search?udm=2&q=" + encodeURIComponent(q), "_blank");
        gbox.innerHTML = ""; togliZona();
        gbox.appendChild(el("button", { class: "ar-btn vetro ar-gincolla", text: "📋 Incolla la foto copiata", onclick: function () { incolla(); } }));
        gbox.appendChild(el("div", { class: "ar-gnota" }, ["Su Google tieni premuta la foto e tocca «Copia immagine». ", el("button", { class: "ar-glink", text: "Riapri Google", onclick: apriGoogle })]));
      }
      function togliZona() { if (zona && zona.parentNode) zona.parentNode.removeChild(zona); zona = null; }
      function presa(u) {
        if (!document.body.contains(fg)) return;
        if (!u) { msg.textContent = NON_FOTO; return; }
        bozza.foto = u; bozza.em = ""; rifaiAnteprima(); griglia.innerHTML = ""; gbox.innerHTML = ""; togliZona(); msg.textContent = "✓ Foto incollata";
      }
      function daBlob(b) { if (!b || !/^image\//.test(b.type || "image/")) return presa(null); fotoDaFile(b, presa, on ? 96 : 240); }
      // un indirizzo copiato («Copia indirizzo immagine»): prima come file; se il sito non lo lascia leggere, la foto col suo indirizzo
      function daTesto(tx) {
        tx = String(tx || "").trim();
        if (/^data:image\//.test(tx)) { fetch(tx).then(function (r) { return r.blob(); }).then(daBlob, function () { presa(null); }); return; }
        if (!/^https?:\/\/\S+$/.test(tx)) return presa(null);
        fetch(tx).then(function (r) { if (!r.ok) throw 0; return r.blob(); }).then(function (b) { if (!/^image\//.test(b.type)) throw 0; daBlob(b); }).catch(function () {
          var im = new Image(); im.onload = function () { presa(tx.length < 700 ? tx : null); }; im.onerror = function () { presa(null); }; im.src = tx;
        });
      }
      // dove il telefono non lascia leggere gli appunti dal tasto: un riquadro dove tenere premuto e scegliere «Incolla»
      function chiediZona() {
        if (!zona) { zona = el("div", { class: "ar-incolla", contenteditable: "true", inputmode: "none", text: "" }); gbox.appendChild(zona); }
        msg.textContent = "Tieni premuto nel riquadro qui sotto e scegli «Incolla».";
        try { zona.focus(); } catch (e) {}
      }
      function incolla() {
        var cl = navigator.clipboard;
        if (!cl || !cl.read) return chiediZona();
        msg.textContent = "📋 Incollo…";
        cl.read().then(function (items) {
          var img = null, txt = null;
          (items || []).forEach(function (it) { (it.types || []).forEach(function (ty) { if (!img && /^image\//.test(ty)) img = [it, ty]; if (!txt && ty === "text/plain") txt = it; }); });
          if (img) return img[0].getType(img[1]).then(daBlob);
          if (txt) return txt.getType("text/plain").then(function (b) { return b.text(); }).then(daTesto);
          presa(null);
        }).catch(function () { chiediZona(); });
      }
      function suIncolla(e) {
        if (!document.body.contains(fg)) return document.removeEventListener("paste", suIncolla, true);
        var d = e.clipboardData; if (!d) return;
        var f = null, it = d.items || [];
        for (var j = 0; j < it.length && !f; j++) if (it[j].kind === "file" && /^image\//.test(it[j].type)) f = it[j].getAsFile();
        if (!f && d.files && d.files[0] && /^image\//.test(d.files[0].type)) f = d.files[0];
        if (f) { e.preventDefault(); return daBlob(f); }
        if (zona && (e.target === zona || zona.contains(e.target))) {
          e.preventDefault();
          var m = /<img[^>]+src="([^"]+)"/i.exec(d.getData("text/html") || "");
          daTesto(m ? m[1].replace(/&amp;/g, "&") : d.getData("text/plain"));
        }
      }
      document.addEventListener("paste", suIncolla, true);
      var riga = el("div", { class: "ar-f-riga ar-f-foto" }, [
        el("button", { class: "ar-chip", text: "🔍 Cerca la foto", onclick: function () {
          var q = (campo.value || "").trim(); if (!q) { msg.textContent = "Scrivi prima il nome, poi cerca la foto."; campo.focus(); return; }
          msg.textContent = "🔍 Cerco «" + q + "» su Wikipedia…"; griglia.innerHTML = ""; gbox.innerHTML = ""; togliZona();
          F.cercaFoto(q, function (l) {
            if (!document.body.contains(fg)) return;
            msg.textContent = l.length ? "Tocca la foto giusta:" : "📶 Nessuna foto trovata per «" + q + "».";
            boxGoogle(l.length > 0);
            l.forEach(function (x) { griglia.appendChild(el("button", { html: '<img alt="" loading="lazy" src="' + esc(x.src) + '">' + (x.nome ? "<span>" + esc(x.nome) + "</span>" : ""), onclick: function () { bozza.foto = x.src; bozza.em = ""; rifaiAnteprima(); msg.textContent = "✓ Foto scelta"; } })); });
          });
        } }),
        el("button", { class: "ar-chip", text: "📷 Dalla galleria", onclick: function () { file.click(); } }),
        el("button", { class: "ar-chip", text: "🙂 Emoji", onclick: function () {
          var l = window.SGGettone ? SGGettone.lista() : [{ e: "🙂" }]; bozza.em = l[Math.floor(Math.random() * l.length)].e; bozza.foto = ""; rifaiAnteprima();
        } }),
        file
      ]);
      fg.appendChild(riga);
      var msg = el("div", { class: "ar-msg" }), griglia = el("div", { class: "ar-foto-g" });
      fg.appendChild(msg); fg.appendChild(griglia); fg.appendChild(gbox);
      fg.appendChild(el("button", { class: "ar-btn", text: "✓ Fatto", onclick: function () {
        bozza.nome = (campo.value || "").replace(/\s+/g, " ").trim().slice(0, 20);
        if (!bozza.nome) { msg.textContent = "Scrivi un nome o tocca «🎲 Un famoso a caso»."; return; }
        if (!bozza.foto && !bozza.em) bozza.em = window.SGGettone ? SGGettone.riserva(bozza.nome).e : "🙂";
        C[i].s[k] = { nome: bozza.nome, gen: bozza.gen, foto: bozza.foto, em: bozza.em };
        if (bozza.bot) C[i].s[k].bot = bozza.bot;
        if (bozza.caso) C[i].s[k].caso = 1;
        disegnaSlot(i, k); chiudi(); cambiato(i, k);
      } }));
      velo.appendChild(fg); sc.appendChild(velo);
      function chiudi() { document.removeEventListener("paste", suIncolla, true); if (velo.parentNode) velo.parentNode.removeChild(velo); }
    }

    var avviso = null;
    function dici(tx) {
      if (avviso && avviso.parentNode) avviso.parentNode.removeChild(avviso);
      avviso = el("div", { class: "ar-avviso", text: tx }); sc.appendChild(avviso);
      var a = avviso; setTimeout(function () { if (a.parentNode) a.parentNode.removeChild(a); }, 2600);
    }
    // prima lui/lei di tutti quelli fatti da me; i posti vuoti li riempie il gioco
    function mancaGenere() {
      for (var i = 0; i < 12; i++) for (var k = 0; k < 2; k++) {
        var sl = C[i].s[k];
        if (puo(i) && pieno(sl) && !sl.gen) { dici("♂ o ♀? Tocca lui o lei per " + sl.nome); if (nodi[i * 2 + k]) nodi[i * 2 + k].scrollIntoView({ block: "center", behavior: "smooth" }); return true; }
      }
      return false;
    }
    var stato = el("div", { class: "ar-pronti" }), piede = el("div", { class: "ar-piede" }), bVia = null, bPronto = null, sonoPronto = false, avviato = false;
    // si comincia: i posti vuoti li riempie il gioco. forza = è finito il tempo (niente domande: chi non ha lui/lei lo sceglie il gioco)
    function vai(forza) {
      if (avviato) return;
      if (!forza && mancaGenere()) return;
      avviato = true;
      if (bVia) { bVia.disabled = true; bVia.textContent = "🎲 Arrivano gli ultimi…"; }
      riempiCaso(true, function () {
        if (on) return on.onVia();
        ULTIME = { chi: (t.giocatori || []).join("|"), C: C }; partita(t, C);
      });
    }
    if (!on || on.host) {
      bVia = el("button", { class: "ar-btn", text: "▶ Si comincia", onclick: function () { vai(false); } });
      piede.appendChild(el("button", { class: "ar-btn vetro", text: on ? "🎲 A caso" : "🎲 Tutti a caso", onclick: function () {
        t.conferma("Rifare a caso le coppie del gioco?", on ? "Le coppie dei giocatori restano come sono." : "Le vostre coppie restano come sono.", "🎲 Rifai", function () {
          C.forEach(function (c, i) { if (c.da < 0) { c.s = [{ caso: 1 }, { caso: 1 }]; cambiato(i, 0); cambiato(i, 1); } c.s.forEach(function (x, k) { disegnaSlot(i, k); }); });
          riempiCaso(false);
        });
      } }));
      piede.appendChild(bVia);
    } else if (on.mio >= 0) {
      bPronto = el("button", { class: "ar-btn", text: "✅ La mia coppia è pronta", onclick: function () {
        if (!sonoPronto && mancaGenere()) return;
        sonoPronto = !sonoPronto; disegnaPronto(); on.pronto(sonoPronto);
      } });
      piede.appendChild(bPronto);
    }
    function disegnaPronto() { if (bPronto) { bPronto.textContent = sonoPronto ? "↩ Cambio ancora qualcosa" : "✅ La mia coppia è pronta"; bPronto.classList.toggle("vetro", sonoPronto); } }
    sc.appendChild(bar); sc.appendChild(lista);
    if (on) sc.appendChild(stato);
    if (piede.firstChild) sc.appendChild(piede);
    s._contenuto.appendChild(sc);
    t.mostra(s);
    riempiCaso(false);
    var kConto = null;
    return {
      sc: sc, C: C, vai: vai,
      // uno sfidante cambiato da un altro telefono (o da chi tiene la partita): solo quello si ridisegna
      slot: function (i, k, sl) { if (sl) C[i].s[k] = sl; disegnaSlot(i, k); },
      // tutte le coppie da chi tiene la partita (chi entra, chi ricarica): si ridisegna solo chi è cambiato, mai la mia coppia
      aggiorna: function (C2) {
        C2.forEach(function (c, i) {
          if (on && i === on.mio) return;
          [0, 1].forEach(function (k) {
            if (JSON.stringify(slotPulito(C[i].s[k])) !== JSON.stringify(slotPulito(c.s[k]))) { C[i].s[k] = c.s[k]; disegnaSlot(i, k); }
          });
        });
      },
      // chi è pronto e quanto manca (dalla foto della partita online)
      info: function (vm) {
        var chi = vm.players.filter(function (p) { return !p.via && p.id !== vm.tiene; }), n = chi.filter(function (p) { return (vm.pronti || []).indexOf(p.id) >= 0; }).length;
        var tx = chi.length ? "✅ " + n + " su " + chi.length + (n === 1 && chi.length === 1 ? " è pronto" : " pronti") : "";
        var k = "cp|" + vm.gid + "|" + (vm.rip || 0);
        if (k !== kConto) {
          kConto = k;
          stato.innerHTML = ""; stato.appendChild(el("span", { class: "ar-pr-n" })); stato.appendChild(el("span", { class: "ar-pr-c" }));
          if (bVia) t.contoAvanti(bVia, vm.resta || 120, function () { vai(true); }, k);
          else t.contoAvanti(stato.lastChild, vm.resta || 120, null, k, "Si comincia tra ");
        }
        if (stato.firstChild.textContent !== tx) stato.firstChild.textContent = tx;
      }
    };
  }
  // una foto del telefono: piccola (240 px; online 96 px, perché viaggia a tutti)
  function fotoDaFile(f, cb, L) {
    try {
      var r = new FileReader();
      r.onload = function () {
        var im = new Image();
        im.onload = function () {
          L = L || 240; var k = Math.min(1, L / Math.min(im.width, im.height)), w = Math.round(im.width * k), h = Math.round(im.height * k);
          var c = document.createElement("canvas"); c.width = Math.min(w, L); c.height = Math.min(h, L);
          c.getContext("2d").drawImage(im, (c.width - w) / 2, (c.height - h) / 4, w, h);
          try { cb(c.toDataURL("image/jpeg", L < 200 ? .72 : .82)); } catch (e) { cb(null); }
        };
        im.onerror = function () { cb(null); };
        im.src = r.result;
      };
      r.onerror = function () { cb(null); };
      r.readAsDataURL(f);
    } catch (e) { cb(null); }
  }

  // =====================================================================
  //   2 · LA MAPPA
  // =====================================================================
  var ARCHI = M.ARCHI;
  function deco(id, x, y) {
    if (id === "vetta") return [[-24, 26], [0, 38], [24, 28]].map(function (q) { var b = y + 12, t = b - q[1], X = x + q[0];
      return '<path d="M' + (X - 18) + "," + b + " L" + X + "," + t + " L" + (X + 18) + "," + b + ' Z" fill="#454a85"/><path d="M' + X + "," + t + " L" + (X + 18) + "," + b + " L" + (X + 3) + "," + b + ' Z" fill="#2c3062"/><path d="M' + X + "," + t + " L" + (X - 6) + "," + (t + 10) + " L" + X + "," + (t + 8) + " L" + (X + 6) + "," + (t + 10) + ' Z" fill="#eef0ff" opacity=".85"/>'; }).join("");
    if (id === "vulc") return '<circle cx="' + x + '" cy="' + (y - 14) + '" r="26" fill="url(#ar_lava)"/><path d="M' + (x - 38) + "," + (y + 28) + " L" + (x - 10) + "," + (y - 14) + " L" + (x + 10) + "," + (y - 14) + " L" + (x + 38) + "," + (y + 28) + ' Z" fill="#3a1612"/>' +
      '<ellipse cx="' + x + '" cy="' + (y - 14) + '" rx="10" ry="3.5" fill="#ff8a3a"/>';
    if (id === "lago") return '<ellipse cx="' + x + '" cy="' + (y + 10) + '" rx="44" ry="25" fill="#0c4a74"/><ellipse cx="' + (x - 6) + '" cy="' + (y + 6) + '" rx="27" ry="12" fill="#1a6c9c" opacity=".55"/>';
    if (id === "grotte") return [[-22, 16, 15], [20, 4, 12], [2, 30, 9]].map(function (q) { return '<path d="M' + (x + q[0] - q[2]) + "," + (y + q[1]) + " a" + q[2] + "," + q[2] + " 0 0 1 " + 2 * q[2] + ",0 v6 h-" + 2 * q[2] + ' z" fill="#080404" stroke="#ff9a4a" stroke-opacity=".5"/>'; }).join("");
    if (id === "rovine") return [[-30, 30], [-14, 18], [12, 26], [28, 12]].map(function (q) { return '<rect x="' + (x + q[0] - 4) + '" y="' + (y + 22 - q[1]) + '" width="8" height="' + q[1] + '" fill="#8a7a55"/><rect x="' + (x + q[0] - 6) + '" y="' + (y + 20 - q[1]) + '" width="12" height="3.5" fill="#b8a676"/>'; }).join("");
    if (id === "bosco") return [[-30, -6], [-12, -16], [8, -10], [28, -2], [-26, 22], [32, 24], [-4, 34], [14, 30]].map(function (q) { var X = x + q[0], Y = y + q[1];
      return '<path d="M' + X + "," + (Y - 15) + ' l-9,15 h18 z" fill="#1f7a54"/><path d="M' + X + "," + (Y - 22) + ' l-7,12 h14 z" fill="#2a9a6a"/>'; }).join("");
    if (id === "palude") return [[-24, 4], [16, 14], [-4, 26], [26, -6]].map(function (q) { return '<ellipse cx="' + (x + q[0]) + '" cy="' + (y + q[1]) + '" rx="12" ry="5" fill="#2e3a14"/>'; }).join("");
    if (id === "relitto") return '<path d="M' + (x - 30) + "," + (y + 6) + " L" + (x + 26) + "," + (y - 4) + " L" + (x + 20) + "," + (y + 14) + " L" + (x - 24) + "," + (y + 22) + ' Z" fill="#4a3220"/><path d="M' + (x - 4) + "," + (y + 2) + " L" + (x - 2) + "," + (y - 28) + '" stroke="#7a5a3a" stroke-width="2.5"/>';
    if (id === "forz") return '<circle cx="' + x + '" cy="' + (y - 6) + '" r="54" fill="url(#ar_luce)"/>';
    return "";
  }
  // V = { chiusi: { posto: tipo }, ponte: rotto }
  function svgIsola(V) {
    V = V || { chiusi: {} };
    var ids = Object.keys(LU);
    var defs = '<radialGradient id="ar_luce" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#ffc247" stop-opacity=".5"/><stop offset="1" stop-color="#ffc247" stop-opacity="0"/></radialGradient>' +
      '<radialGradient id="ar_lava" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#ff6a2a" stop-opacity=".55"/><stop offset="1" stop-color="#ff6a2a" stop-opacity="0"/></radialGradient>' +
      '<radialGradient id="ar_mare" cx="50%" cy="45%" r="75%"><stop offset="0" stop-color="#0f3561"/><stop offset=".6" stop-color="#091f3d"/><stop offset="1" stop-color="#050f22"/></radialGradient>' +
      '<radialGradient id="ar_terra" cx="50%" cy="45%" r="60%"><stop offset="0" stop-color="#17301f"/><stop offset="1" stop-color="#0e1f16"/></radialGradient>' +
      '<linearGradient id="ar_bur" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a1d10"/><stop offset=".35" stop-color="#05060b"/><stop offset=".7" stop-color="#05060b"/><stop offset="1" stop-color="#2a1d10"/></linearGradient>' +
      ids.map(function (id) { return '<linearGradient id="ar_g_' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + ZN[id].f[0] + '"/><stop offset="1" stop-color="' + ZN[id].f[1] + '"/></linearGradient>'; }).join("");
    function sentiero(a) {
      var p1 = LU[a[0]], p2 = LU[a[1]], x1 = p1[0], y1 = p1[1], x2 = p2[0], y2 = p2[1];
      if (a[2] === "ponte") {
        var X = function (y) { return x1 + (x2 - x1) * (y - y1) / (y2 - y1); };
        var assi = function (ya, yb) { var s = ""; for (var y = ya; y <= yb; y += 6) s += '<rect x="' + (X(y) - 7).toFixed(1) + '" y="' + y + '" width="14" height="3.2" rx="1" fill="#b08a5a"/>'; return s; };
        var corde = function (ya, yb) { return '<path d="M' + (X(ya) - 8).toFixed(1) + "," + ya + " L" + (X(yb) - 8).toFixed(1) + "," + yb + " M" + (X(ya) + 8).toFixed(1) + "," + ya + " L" + (X(yb) + 8).toFixed(1) + "," + yb + '" stroke="#d9c08a" stroke-width="1.3" opacity=".8"/>'; };
        var fuori = '<path d="M' + x1 + "," + y1 + " L" + X(96).toFixed(1) + ",96 M" + X(172).toFixed(1) + ",172 L" + x2 + "," + y2 + '" stroke="#d9c08a" stroke-width="2.4" stroke-dasharray="1 7" stroke-linecap="round" opacity=".75"/>';
        if (V.ponte) return fuori + assi(96, 116) + corde(94, 118) + assi(152, 172) + corde(150, 174) +
          '<g transform="translate(' + X(134).toFixed(1) + ',134)"><circle r="11" fill="#2a0c12" stroke="#ff6b78" stroke-width="1.6"/><path d="M-5,-5 L5,5 M5,-5 L-5,5" stroke="#ff6b78" stroke-width="2.4" stroke-linecap="round"/></g>';
        return fuori + assi(96, 172) + corde(94, 174);
      }
      var mx = (x1 + x2) / 2 + (y2 - y1) * .08, my = (y1 + y2) / 2 - (x2 - x1) * .08, op = V.chiusi[a[0]] || V.chiusi[a[1]] ? .3 : 1;
      return '<g opacity="' + op + '"><path d="M' + x1 + "," + y1 + " Q" + mx + "," + my + " " + x2 + "," + y2 + '" fill="none" stroke="#120d06" stroke-width="7" opacity=".55" stroke-linecap="round"/>' +
        '<path d="M' + x1 + "," + y1 + " Q" + mx + "," + my + " " + x2 + "," + y2 + '" fill="none" stroke="#d9c08a" stroke-width="2.4" stroke-dasharray="1 7" stroke-linecap="round" opacity=".75"/></g>';
    }
    var CHIUSO = { mare: ["#0a3a5e", "#4fd8ff", "#9fe4ff"], eruzione: ["#4a0e08", "#ff6a2a", "#ffb07a"], frana: ["#2a2620", "#a89a80", "#d8ccb0"], nebbia: ["#25302a", "#9fb8a8", "#d0e0d6"], ultima: ["#4a1206", "#ff7a2a", "#ffd07a"] };
    function nodo(id) {
      var p = LU[id], x = p[0], y = p[1], z = ZN[id], r = id === "forz" ? 27 : 21, ch = V.chiusi[id];
      if (ch) { var c = CHIUSO[ch] || CHIUSO.mare;
        return '<g><circle cx="' + x + '" cy="' + y + '" r="' + (r + 14) + '" fill="' + c[0] + '" opacity=".92"/><circle cx="' + x + '" cy="' + y + '" r="' + (r + 14) + '" fill="none" stroke="' + c[1] + '" stroke-width="1.4" stroke-dasharray="5 4"/>' +
          [[-16, -10], [8, 2], [-6, 14], [14, -16], [18, 18]].map(function (q) { return '<path d="M' + (x + q[0] - 8) + "," + (y + q[1]) + ' q4,-3.5 8,0 t8,0" fill="none" stroke="' + c[2] + '" stroke-width="1.4" opacity=".7"/>'; }).join("") + "</g>"; }
      var u = emoUrl(z.e);
      return '<g><g transform="translate(' + x + " " + (y - 4) + ") scale(.72) translate(" + (-x) + " " + (-y) + ')" opacity=".55">' + deco(id, x, y) + "</g>" +
        '<circle cx="' + x + '" cy="' + y + '" r="' + (r + 3) + '" fill="none" stroke="' + z.c + '" stroke-width="5" opacity=".3"/>' +
        '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="url(#ar_g_' + id + ')" stroke="' + z.c + '" stroke-width="1.8"/>' +
        (u ? '<image href="' + u + '" x="' + (x - r * .62) + '" y="' + (y - r * .62) + '" width="' + r * 1.24 + '" height="' + r * 1.24 + '"/>' : "") + "</g>";
    }
    var isola = "M30,70 C62,18 140,10 200,14 C262,18 332,26 346,82 C358,134 354,200 348,262 C342,322 332,358 280,364 C220,370 140,368 88,352 C38,336 12,300 10,240 C8,180 4,112 30,70 Z";
    var burrone = "M236,124 L252,117 L270,125 L288,116 L306,124 L324,115 L342,123 L356,118 L356,146 L340,152 L322,143 L304,153 L286,144 L268,152 L250,143 L236,149 Z";
    var stelle = ""; for (var i = 0; i < 26; i++) stelle += '<circle cx="' + ((i * 97 + 13) % 360) + '" cy="' + ((i * 53 + 7) % 372) + '" r="' + (i % 3 ? .6 : 1) + '" fill="#fff" opacity="' + (.12 + (i % 4) * .06) + '"/>';
    return '<svg viewBox="0 0 360 372" xmlns="http://www.w3.org/2000/svg"><defs>' + defs + '</defs><rect width="360" height="372" fill="url(#ar_mare)"/>' + stelle +
      '<path d="' + isola + '" fill="none" stroke="#c9b07a" stroke-width="12" opacity=".28"/><path d="' + isola + '" fill="url(#ar_terra)"/>' +
      '<ellipse cx="300" cy="222" rx="40" ry="28" fill="#0c3d60" opacity=".5"/><path d="' + burrone + '" fill="url(#ar_bur)" stroke="#6a5236" stroke-width="1.2"/>' +
      ARCHI.map(sentiero).join("") + ids.map(nodo).join("") + "</svg>";
  }
  function labHTML(V) {
    V = V || { chiusi: {} };
    return Object.keys(LU).map(function (id) {
      var p = LU[id], x = p[0], y = id === "relitto" ? p[1] + 36 : p[1] - (id === "forz" ? 41 : 35), ch = V.chiusi[id];
      var e = ch ? (STRETTA[ch] || STRETTA.mare)[0] : ZN[id].e;
      return '<div class="ar-zlab' + (ch ? " chiuso" : "") + '" style="--zc:' + (ch ? "#4fd8ff" : ZN[id].c) + ";left:" + x + "px;top:" + y + 'px">' + em(e, 13) + esc(ZN[id].n) + "</div>";
    }).join("") + '<div class="ar-zlab" style="--zc:#d9c08a;left:262px;top:134px;height:18px;font-size:9px">🌉 Ponte</div>';
  }
  // dove mettere le facce intorno a un posto (anelli, senza coprire l'etichetta in alto)
  var ANELLI = (function () {
    var out = [];
    [[31, [145, 35, 180, 0, 215, 325, 110, 70]], [52, [160, 20, 125, 55, 195, 345, 230, 310, 90, 250, 290, 0]], [72, [140, 40, 170, 10, 110, 70, 200, 340, 230, 310, 90, 255, 285, 180, 0, 150]]].forEach(function (a) {
      a[1].forEach(function (g) { out.push([a[0], g]); });
    });
    return out;
  })();
  function postiFacce(pos, ordine) {
    var per = {}, out = {};
    ordine.forEach(function (i) { var c = pos.charAt(i); if (c === "9" || c === "") return; var p = M.POSTI[+c]; (per[p] = per[p] || []).push(i); });
    Object.keys(per).forEach(function (p) {
      var c = LU[p], extra = p === "forz" ? 6 : 0;
      per[p].forEach(function (i, k) {
        var a = ANELLI[k % ANELLI.length], r = a[0] + extra + Math.floor(k / ANELLI.length) * 8, g = a[1] * Math.PI / 180;
        var x = Math.max(13, Math.min(347, c[0] + r * Math.cos(g))), y = Math.max(13, Math.min(359, c[1] + r * Math.sin(g)));
        out[i] = [x, y];
      });
    });
    return out;
  }
  // il nome sulla mappa: corto («Johannes Brahms» → «Brahms», «Vincent van Gogh» → «van Gogh»)
  function nomeMappa(n) {
    var p = String(n || "").split(" ");
    if (p.length > 2 && /^(Papa|San|Santo|Santa|Re|Regina|Sir|Lady|Madre)$/.test(p[0])) { p = p.slice(1); n = p.join(" "); }   // «Papa Benedetto XVI» → «Benedetto XVI»
    if (p.length < 2) return n;
    for (var j = 1; j < p.length; j++) if (/^[IVX]+$/.test(p[j])) return p.slice(0, j + 1).join(" ");   // «Pietro I di Russia» → «Pietro I»
    if (/^(di|del|della|dei|degli|da)$/.test(p[1]) || /^d['’]/i.test(p[1])) return p[0];   // «Vittoria del Regno Unito» → «Vittoria»
    var u = p[p.length - 1], i = p.length - 1;
    if (u.length < 3 || /^[IVX]+$/.test(u)) { var d = p.slice(0, 2).join(" "); return n.length <= 13 ? n : d.length <= 13 ? d : p[0]; }
    while (i > 1 && /^(van|von|de|di|da|del|della|der|le|la|du|dos|do)$/.test(p[i - 1])) i--;
    var c = p.slice(i).join(" ");
    return c.length <= 13 ? c : u;
  }
  var ANG_PED = [255, 285, 315, 345, 15, 45, 75, 105, 135, 165, 195, 225];
  function postiPedane() { // prima del via: ogni coppia sulla sua pedana intorno al Forziere
    var out = {}, c = LU.forz;
    for (var cp = 0; cp < 12; cp++) {
      var g = ANG_PED[cp] * Math.PI / 180, cs = Math.cos(g), sn = Math.sin(g);
      out[cp * 2] = [c[0] + 57 * cs, c[1] + 57 * sn]; out[cp * 2 + 1] = [c[0] + 80 * cs, c[1] + 80 * sn];
    }
    return out;
  }

  // =====================================================================
  //   3 · LA PARTITA: il regista (solo dati: uguale sullo stesso telefono e online, e si ricorda)
  // =====================================================================
  function caricaUsate() { try { var u = JSON.parse(localStorage.getItem("sg-arena-usate") || "{}"); return u && typeof u === "object" ? u : {}; } catch (e) { return {}; } }
  function salvaUsate(u) {
    try {
      var k = Object.keys(u).filter(function (x) { return x !== "__n"; });
      if (k.length > 4000) { k.sort(function (a, b) { return u[a] - u[b]; }).slice(0, k.length - 4000).forEach(function (x) { delete u[x]; }); }
      localStorage.setItem("sg-arena-usate", JSON.stringify(u));
    } catch (e) {}
  }
  function mescola(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), x = a[i]; a[i] = a[j]; a[j] = x; } return a; }
  var DONI_N = { coltello: "Coltello", arco: "Arco", pistola: "Pistola", kit: "Kit medico", cibo: "Cibo", borraccia: "Borraccia", corda: "Corda", tagliola: "Tagliola" };

  // gli sfidanti: indice = coppia × 2 + posto; i tipi li dà il gioco (sei per tipo, a caso). Chi non ha lui/lei: a caso
  function sfidantiDa(C) {
    var tipi = mescola([].concat(TIPI, TIPI, TIPI, TIPI, TIPI, TIPI)), S = [], visti = {};
    C.forEach(function (c, cp) { c.s.forEach(function (sl, k) {
      var n = sl.nome || "Sfidante", base = n, j = 2; while (visti[n.toLowerCase()]) n = base + " " + (j++); visti[n.toLowerCase()] = 1;
      S.push({ nome: n, gen: sl.gen === "f" ? "f" : sl.gen === "m" ? "m" : Math.random() < .5 ? "m" : "f", foto: sl.foto || "", em: sl.em || "", col: colCoppia(c),
        da: c.da, di: c.di || "", pid: c.pid || "", cp: cp, tipo: tipi[cp * 2 + k] });
    }); });
    return S;
  }
  // chi gioca, dalle coppie: gioc[da] = { nome, id }
  function giocDa(C) { var g = []; C.forEach(function (c) { if (c.da >= 0) g[c.da] = { nome: c.di, id: c.pid || "" }; }); return g; }
  function posDi(P) { return P.s.map(function (s) { return s.vivo ? M.POSTI.indexOf(s.posto) : 9; }).join(""); }

  // il regista: il motore gioca una fase alla volta, il racconto la scrive, e ne escono i «momenti» da mostrare (q), uno dopo l'altro.
  // Ogni momento ha tutto quello che serve per disegnarlo (posizioni, posti chiusi, chi esce): chi arriva a metà lo vede giusto.
  function nuovoRegista(S, opz) {
    var tono = opz.tono === "leggero" ? "leggero" : "crudo";
    var P = M.nuova(S.map(function (x) { return { nome: x.nome, gen: x.gen, tipo: x.tipo, cp: x.cp }; }), { seme: (Math.random() * 4294967295) >>> 0, crudo: tono === "crudo" });
    return { P: P, tono: tono, regali: opz.regali !== false, coda: [], id: 0, V: { chiusi: {}, ponte: false }, prima: S.map(function (x, i) { return i; }), doni: [], pos: null };
  }
  function itemMs(q) {
    if (q.k === "intro") return q.tipo === "via" ? 4200 : 2600;
    if (q.k === "ev") return Math.max(4200, Math.min(9000, 2300 + q.testo.length * 46)) + (q.morti.length ? 600 : 0);
    if (q.k === "conto") return Math.max(4400, 2800 + q.caduti.length * 900);
    if (q.k === "vs") return 4600;
    return 0;
  }
  function rgFase(D, S, I, usate) {
    var P = D.P; if (P.fine) return false;
    var tipo = P.tipo, g = P.g, prima = M.vivi(P).length, pos0 = P.f === 0 ? null : posDi(P);
    function vc() { return JSON.parse(JSON.stringify(D.V)); }
    var E = M.fase(P, D.doni); D.doni = [];
    var duello = E.filter(function (e) { return e.k === "duello"; })[0], q = [];
    if (duello) q.push({ k: "vs", a: duello.a[0], b: duello.v[0], pos: pos0, V: vc() });
    else q.push({ k: "intro", tipo: tipo, g: g, n: prima, pos: pos0, V: vc() });
    var vis = [];
    E.forEach(function (e) { if (e.vis) RAC.righe(e).forEach(function (x) { x.pos = e.pos; vis.push(x); }); });
    vis.forEach(function (e, j) {
      var vivi = e.pos ? e.pos.split("").filter(function (c) { return c !== "9"; }).length : M.vivi(P).length;   // (quanti in gara in quel momento)
      var f = RAC.scegli(I, e, P, { usate: usate, tono: D.tono, corte: RAC.quotaCorte(vivi) }), x = e.x || {};
      var morti = e.k === "regalo" ? [] : P.s.filter(function (s) { return s.morto && s.morto.n === e.n; }).map(function (s) { return s.i; });
      if (e.k === "speciale" && x.posti && STRETTA[x.tipo] && x.tipo !== "banchetto" && x.tipo !== "bestie") x.posti.forEach(function (p) { if (!D.V.chiusi[p]) D.V.chiusi[p] = x.tipo; });
      if (e.k === "ponte") D.V.ponte = true;
      D.pos = e.pos;
      q.push({ k: "ev", e: { k: e.k, a: e.a, v: e.v, m: e.m, p: e.p, p2: e.p2, o: e.o, D: e.D, pos: e.pos, x: { tipo: x.tipo, posti: x.posti, causa: x.causa } },
        testo: RAC.conBattuta(D.bat || (D.bat = {}), f, null, RAC.quotaBattuta(vivi)), morti: morti, num: j + 1, tot: vis.length, tipo: tipo, g: g, V: vc() });
    });
    if (!P.fine && (tipo === "via" || tipo === "notte")) {
      var cad = D.prima.filter(function (i) { return !P.s[i].vivo; }).sort(function (a, b) { return P.s[a].morto.n - P.s[b].morto.n; });
      D.prima = D.prima.filter(function (i) { return cad.indexOf(i) < 0; });
      q.push({ k: "conto", tipo: tipo, g: g, caduti: cad.map(function (i) { var m = P.s[i].morto || {}; return { i: i, come: m.come || "", da: m.da >= 0 ? m.da : -1, p: P.s[i].posto }; }),
        resto: D.prima.length, pos: posDi(P), V: vc() });
      // 🪂 ogni tanto (dopo la prima notte e poi una notte sì e una no) chi è fuori o guarda manda un regalo: arriva al mattino
      if (tipo === "notte" && D.regali && g % 2 === 1 && D.prima.length >= 3) q.push({ k: "sponsor", g: g, pos: posDi(P), vivi: D.prima.slice(), V: vc() });
    }
    if (P.fine) {
      // chi vince: la frase intera, col fatto e la battuta (è il finale)
      var w = P.vince, fv = RAC.scegli(I, { k: "vince", a: [w], f: P.f, x: { u: P.s[w].uccisi } }, P, { usate: usate, tono: D.tono });
      var ord = P.s.slice().sort(function (a, b) { if (a.i === w) return -1; if (b.i === w) return 1; return (b.morto ? b.morto.n : 1e9) - (a.morto ? a.morto.n : 1e9); });
      var posti = []; ord.forEach(function (s, k) { posti[s.i] = k + 1; });
      q.push({ k: "vince", w: w, giorni: P.g, uccisi: P.s[w].uccisi, testo: fv ? fv.testo : "", premi: M.premi(P), posti: posti, pos: posDi(P), V: vc() });
    }
    q.forEach(function (x) { x.ms = itemMs(x); });
    D.coda = D.coda.concat(q);
    return true;
  }
  function rgProssimo(D, S, I, usate) {
    if (!D.coda.length && !rgFase(D, S, I, usate)) return null;
    var q = D.coda.shift(); q.id = ++D.id; return q;
  }
  function viviDi(D) { return D.P.s.filter(function (s) { return s.vivo; }).map(function (s) { return s.i; }); }
  // la classifica dei giocatori: conta lo sfidante loro che è andato più avanti (🎯 = ha indovinato chi vince)
  function classificaGioc(gioc, S, posti, punte, w) {
    var out = [];
    gioc.forEach(function (g, j) {
      if (!g) return;
      var miei = S.map(function (x, i) { return i; }).filter(function (i) { return S[i].da === j; }).sort(function (a, b) { return posti[a] - posti[b]; });
      var best = miei.length ? miei[0] : -1, pp = best >= 0 ? posti[best] : 99;
      var indov = (punte || []).some(function (p) { return p.k === (g.id || g.nome) && p.i === w; });
      out.push({ nome: g.nome, id: g.id, pos: pp, punti: (best >= 0 ? (pp === 1 ? "👑 " + S[best].nome + " vince" : S[best].nome + " · " + pp + "°") : "") + (indov ? " · 🎯" : "") });
    });
    out.sort(function (a, b) { return a.pos - b.pos; });
    var p = 0, prec = null; out.forEach(function (x, k) { if (x.pos !== prec) { p = k + 1; prec = x.pos; } x.pos = p; });
    return out;
  }
  function elencoNomi(l) { return l.length > 1 ? l.slice(0, -1).join(", ") + " e " + l[l.length - 1] : l[0] || ""; }

  // =====================================================================
  //   📸 LA FOTO DELLA PARTITA da mandare nel gruppo: chi vince (grande, con la sua foto), il podio, i premi della partita,
  //   chi l'aveva detto e com'è finita tra di voi. Disegnata su un'immagine; sul telefono si apre la condivisione (WhatsApp…),
  //   se non c'è l'immagine si scarica. Le foto dei famosi vengono da Wikimedia (si possono disegnare: rispondono a tutti);
  //   se una non arriva, o l'immagine non si può salvare, al suo posto il gettone col colore della coppia.
  //   f = { w, giorni, uccisi, testo, premi, presi (null = niente scommessa), p2, p3 }; cl = [{ nome, pos, punti }]
  // =====================================================================
  var SITO = "revelhouse.it", FONT_F = "'SG Testo',system-ui,-apple-system,'Segoe UI',Roboto,sans-serif";
  function datiFoto(q, S, presi) {
    var p2 = -1, p3 = -1; (q.posti || []).forEach(function (p, i) { if (p === 2) p2 = i; if (p === 3) p3 = i; });
    return { w: q.w, giorni: q.giorni, uccisi: q.uccisi, testo: q.testo || "", premi: q.premi || [], presi: presi || null, p2: p2, p3: p3 };
  }
  function fotoArena(S, f, cl, fatto) {
    var caratteri = document.fonts && document.fonts.load ? document.fonts.load("800 40px 'SG Testo'") : null;   // (prima di disegnare, il carattere dell'app)
    var serve = [f.w, f.p2, f.p3].filter(function (i) { return i >= 0 && S[i]; }), img = {}, manca = serve.length * 2, finito = false;
    (f.premi || []).forEach(function (r) { (r.a || []).slice(0, 1).forEach(function (i) { if (serve.indexOf(i) < 0 && S[i]) { serve.push(i); manca += 2; } }); });
    // una foto da disegnare: quelle di Commons «Special:FilePath» passano da un rimando che non si può disegnare, quindi si chiede
    // a Commons l'indirizzo vero della miniatura (upload.wikimedia.org, che risponde a tutti); al massimo 7 s, poi niente foto
    function carica(src, cb0) {
      var ok = false, tm = setTimeout(function () { cb(null); }, 7000);
      function cb(x) { if (ok) return; ok = true; clearTimeout(tm); cb0(x); }
      function prendi(u) {
        if (!u) return cb(null);
        var im = new Image();
        if (!/^data:/.test(u)) im.crossOrigin = "anonymous";
        im.onload = function () { cb(im); }; im.onerror = function () { cb(null); };
        im.src = u;
      }
      var m = src && /commons\.wikimedia\.org\/wiki\/Special:FilePath\/([^?#]+)/.exec(src);
      if (!m || !window.fetch) return prendi(src);
      var nome; try { nome = decodeURIComponent(m[1]); } catch (e) { nome = m[1]; }
      fetch("https://commons.wikimedia.org/w/api.php?action=query&format=json&origin=*&prop=imageinfo&iiprop=url&iiurlwidth=400&titles=" + encodeURIComponent("File:" + nome))
        .then(function (r) { return r.json(); })
        .then(function (j) { var p = j && j.query && j.query.pages, k = p && Object.keys(p)[0], ii = k && p[k].imageinfo && p[k].imageinfo[0]; prendi(ii && (ii.thumburl || ii.url)); }, function () { cb(null); });
    }
    function pronto() { if (--manca > 0 || finito) return; finito = true; disegna(true); }
    serve.forEach(function (i) {
      carica(S[i].foto, function (im) { img["f" + i] = im; pronto(); });
      carica(S[i].em ? emoUrl(S[i].em) : null, function (im) { img["e" + i] = im; pronto(); });
    });
    if (!manca) { finito = true; disegna(true); }
    function disegna(conFoto) {
      if (caratteri && conFoto === true) { var c0 = caratteri; caratteri = null; return c0.then(function () { disegna(true); }, function () { disegna(true); }); }
      var W = 1080, cv = document.createElement("canvas"); cv.width = W; cv.height = 2600;
      var x = cv.getContext("2d"), F = FONT_F;
      function font(p, px) { x.font = p + " " + px + "px " + F; }
      function corto(s, max) { s = String(s || ""); if (x.measureText(s).width <= max) return s; while (s.length > 1 && x.measureText(s + "…").width > max) s = s.slice(0, -1); return s + "…"; }
      function righe(s, max, n) {
        var par = String(s || "").split(" "), out = [], cur = "";
        par.forEach(function (p) { var pr = cur ? cur + " " + p : p; if (x.measureText(pr).width <= max || !cur) cur = pr; else { out.push(cur); cur = p; } });
        if (cur) out.push(cur);
        if (out.length > n) { out = out.slice(0, n); out[n - 1] = corto(out[n - 1] + " …", max); }
        return out.map(function (r) { return corto(r, max); });
      }
      function rett(X, Y, w, h, r) { x.beginPath(); x.moveTo(X + r, Y); x.arcTo(X + w, Y, X + w, Y + h, r); x.arcTo(X + w, Y + h, X, Y + h, r); x.arcTo(X, Y + h, X, Y, r); x.arcTo(X, Y, X + w, Y, r); x.closePath(); }
      function vetro(X, Y, w, h) { rett(X, Y, w, h, 26); x.fillStyle = "rgba(30,36,62,.62)"; x.fill(); x.strokeStyle = "rgba(255,255,255,.1)"; x.lineWidth = 2; x.stroke(); }
      // la faccia: foto (tagliata a cerchio) o gettone (fondo scuro e l'emoji), col contorno del colore della coppia
      function faccia(i, cx, cy, r) {
        var s = S[i] || {}, fo = conFoto && img["f" + i], e = img["e" + i];
        x.save(); x.beginPath(); x.arc(cx, cy, r, 0, Math.PI * 2); x.closePath();
        x.fillStyle = "#151a2e"; x.fill(); x.clip();
        if (fo) { var k = Math.max(2 * r / fo.width, 2 * r / fo.height), w = fo.width * k, h = fo.height * k; x.drawImage(fo, cx - w / 2, cy - h / 2.4, w, h); }
        else if (e) x.drawImage(e, cx - r * .72, cy - r * .72, r * 1.44, r * 1.44);
        else if (s.em) { x.textAlign = "center"; x.textBaseline = "middle"; x.font = Math.round(r * 1.2) + "px " + F; x.fillStyle = "#fff"; x.fillText(s.em, cx, cy + r * .06); x.textBaseline = "alphabetic"; }
        else { x.textAlign = "center"; x.textBaseline = "middle"; font("900", Math.round(r * .9)); x.fillStyle = "#a6acc8"; x.fillText((s.nome || "?").charAt(0).toUpperCase(), cx, cy + r * .04); x.textBaseline = "alphabetic"; }
        x.restore();
        x.beginPath(); x.arc(cx, cy, r, 0, Math.PI * 2); x.lineWidth = Math.max(4, r * .07); x.strokeStyle = s.col || COL_GIOCO; x.stroke();
      }
      // lo sfondo: la notte dell'app, una luce lampone in alto e una oro dietro chi vince
      var g = x.createLinearGradient(0, 0, 0, 2600); g.addColorStop(0, "#151a2e"); g.addColorStop(1, "#0d1020"); x.fillStyle = g; x.fillRect(0, 0, W, 2600);
      var rg = x.createRadialGradient(W / 2, 0, 20, W / 2, 0, 700); rg.addColorStop(0, "rgba(224,34,90,.32)"); rg.addColorStop(1, "rgba(224,34,90,0)"); x.fillStyle = rg; x.fillRect(0, 0, W, 800);
      var y = 84;
      x.textAlign = "center"; x.fillStyle = "#f4f5fb"; font("900", 54); x.fillText("🏟️ L'Arena", W / 2, y);
      y += 44; font("700", 28); x.fillStyle = "#a6acc8"; x.fillText("24 sfidanti, un'isola, un solo vincitore", W / 2, y);
      // chi vince
      var Wv = S[f.w] || {}, R = 160, cy = y + 128 + R;
      var og = x.createRadialGradient(W / 2, cy, R * .6, W / 2, cy, R * 2.1); og.addColorStop(0, "rgba(255,194,71,.30)"); og.addColorStop(1, "rgba(255,194,71,0)"); x.fillStyle = og; x.fillRect(0, cy - R * 2.2, W, R * 4.4);
      faccia(f.w, W / 2, cy, R);
      font("400", 92); x.fillText("👑", W / 2, cy - R - 8);
      y = cy + R + 88;
      x.fillStyle = "#ffc247";
      var nm = Wv.nome + " vince!", px = 70; font("900", px); while (px > 40 && x.measureText(nm).width > W - 100) { px -= 4; font("900", px); }
      var rn = righe(nm, W - 100, 2); rn.forEach(function (r, k) { x.fillText(r, W / 2, y + k * (px + 8)); }); y += (rn.length - 1) * (px + 8);
      y += 50; font("700", 32); x.fillStyle = "#a6acc8";
      var chi = Wv.da >= 0 ? "l'ha portat" + (Wv.gen === "f" ? "a " : "o ") + Wv.di : "del gioco";
      x.fillText(corto(f.giorni + (f.giorni === 1 ? " giorno" : " giorni") + " · " + f.uccisi + (f.uccisi === 1 ? " eliminato" : " eliminati") + " · " + chi, W - 100), W / 2, y);
      // la frase di chi vince
      if (f.testo) {
        font("650", 32); var rt = righe(f.testo.replace(/\*\*/g, ""), W - 180, 3), h = rt.length * 44 + 46;
        y += 34; vetro(60, y, W - 120, h); x.fillStyle = "#f4f5fb";
        rt.forEach(function (r, k) { x.fillText(r, W / 2, y + 56 + k * 44); }); y += h;
      }
      // il podio: 2° e 3°
      var pod = [[f.p2, "🥈", "2°"], [f.p3, "🥉", "3°"]].filter(function (p) { return p[0] >= 0 && S[p[0]]; });
      if (pod.length) {
        y += 36; var bw = (W - 120 - 24) / 2, bh = 132;
        pod.forEach(function (p, k) {
          var X = pod.length === 1 ? (W - bw) / 2 : 60 + k * (bw + 24), s = S[p[0]] || {};
          vetro(X, y, bw, bh); faccia(p[0], X + 26 + 46, y + bh / 2, 46);
          x.textAlign = "left"; font("400", 34); x.fillText(p[1], X + 140, y + 54);
          font("850", 32); x.fillStyle = "#f4f5fb"; x.fillText(corto(s.nome, bw - 200), X + 186, y + 54);
          font("650", 24); x.fillStyle = "#a6acc8"; x.fillText(corto(s.da >= 0 ? "di " + s.di : "del gioco", bw - 160), X + 140, y + 94);
        });
        x.textAlign = "center"; y += bh;
      }
      // i premi della partita e la scommessa
      var pr = [];
      (f.premi || []).forEach(function (r) {
        var a = r.a || [], n0 = S[a[0]] ? S[a[0]].nome : "";
        if (r.k === "eliminazioni") pr.push(["⚔️", "Più eliminazioni", n0 + " · " + r.n, a[0]]);
        if (r.k === "alleanza") { var nn = a.map(function (i) { return S[i] ? S[i].nome : ""; }); pr.push(["🤝", "L'alleanza più lunga", (nn.length > 3 ? nn.slice(0, 2).join(", ") + " e altri " + (nn.length - 2) : elencoNomi(nn)) + " · " + r.n + (r.n === 1 ? " giorno" : " giorni"), a[0]]); }
        if (r.k === "traditore") pr.push(["🐍", "Il traditore", n0, a[0]]);
      });
      if (f.presi) pr.push(["🎯", "La scommessa", f.presi.length ? "L'avevano detto: " + elencoNomi(f.presi) : "Nessuno l'aveva indovinato", -1]);
      if (pr.length) {
        y += 24;
        pr.forEach(function (r) {
          var conF = r[3] >= 0 && S[r[3]], mx = W - 120 - 106 - (conF ? 110 : 30);
          font("850", 32); var rr = righe(r[2], mx, 2), bh = rr.length > 1 ? 146 : 104;   // (un premio lungo va a capo, mai tagliato a metà)
          y += 14; vetro(60, y, W - 120, bh);
          x.textAlign = "center"; font("400", 44); x.fillText(r[0], 60 + 56, y + bh / 2 + 16);
          x.textAlign = "left"; font("650", 24); x.fillStyle = "#a6acc8"; x.fillText(r[1], 60 + 106, y + 42);
          font("850", 32); x.fillStyle = "#f4f5fb"; rr.forEach(function (l, k) { x.fillText(l, 60 + 106, y + 82 + k * 42); });
          if (conF) faccia(r[3], W - 60 - 60, y + bh / 2, 36);
          y += bh;
        });
        x.textAlign = "center";
      }
      // com'è finita tra di voi
      if (cl && cl.length) {
        y += 58; font("900", 36); x.fillStyle = "#f4f5fb"; x.fillText("🏆 Tra di voi", W / 2, y); y += 18;
        var due = cl.length > 6, cw = due ? (W - 120 - 20) / 2 : W - 120, rh = due ? 70 : 76, nr = due ? Math.ceil(cl.length / 2) : cl.length;
        var med = cl.map(function (r) { var posto = 1 + cl.filter(function (z) { return z.pos < r.pos; }).length; return ["🥇", "🥈", "🥉"][posto - 1] || posto + "°"; });
        cl.forEach(function (r, k) {
          var col = due ? (k < nr ? 0 : 1) : 0, rr = due ? k % nr : k, X = 60 + col * (cw + 20), Y = y + 14 + rr * (rh + 10);
          rett(X, Y, cw, rh, 20); x.fillStyle = r.pos === 1 ? "rgba(255,194,71,.14)" : "rgba(30,36,62,.55)"; x.fill();
          x.textAlign = "center"; font(/°/.test(med[k]) ? "850" : "400", /°/.test(med[k]) ? 28 : 34); x.fillStyle = "#a6acc8"; x.fillText(med[k], X + 40, Y + rh / 2 + 11);
          x.textAlign = "left"; font("850", due ? 27 : 31); x.fillStyle = "#f4f5fb";
          var nome = corto(r.nome, due ? cw * .42 : cw * .34); x.fillText(nome, X + 78, Y + rh / 2 + 10);
          var wn = x.measureText(nome).width; font("650", due ? 21 : 25); x.fillStyle = r.pos === 1 ? "#ffc247" : "#a6acc8";
          x.textAlign = "right"; x.fillText(corto(String(r.punti || "").replace(/^👑 /, ""), cw - 78 - wn - 40), X + cw - 22, Y + rh / 2 + 9);
        });
        x.textAlign = "center"; y += 14 + nr * (rh + 10);
      }
      // il piede: il nome dell'app
      y += 66; font("900", 34); x.fillStyle = "rgba(255,255,255,.92)"; x.fillText("🏟️ L'Arena · Revel House", W / 2, y);
      y += 42; font("700", 25); x.fillStyle = "rgba(166,172,200,.95)"; x.fillText("Giocate con noi: " + SITO, W / 2, y);
      y += 46;
      var out = document.createElement("canvas"); out.width = W; out.height = y; out.getContext("2d").drawImage(cv, 0, 0);
      var url;
      try { url = out.toDataURL("image/jpeg", .92); }
      catch (e) { if (conFoto) return disegna(false); if (fatto) fatto(false); return; }   // (una foto non si può salvare: senza foto)
      if (window.__ARENA_FOTO) window.__ARENA_FOTO.ultima = url;   // (per le prove)
      condividiFoto(url, "arena.jpg", (Wv.nome || "Chi") + " vince L'Arena 🏟️");
      if (fatto) fatto(true);
    }
  }
  function condividiFoto(url, nomeFile, testo) {
    if (window.__ARENA_FOTO && window.__ARENA_FOTO.finta) return window.__ARENA_FOTO.finta(url);   // (le prove: niente condivisione vera)
    try {
      var bin = atob(url.split(",")[1]), arr = new Uint8Array(bin.length);
      for (var i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
      var file = typeof File === "function" ? new File([arr], nomeFile, { type: url.slice(5, url.indexOf(";")) }) : null;
      if (file && navigator.share && navigator.canShare && navigator.canShare({ files: [file] })) {
        navigator.share({ files: [file], text: testo + " · " + SITO }).catch(function () {});
        return;
      }
    } catch (e) {}
    try { var a = document.createElement("a"); a.href = url; a.download = nomeFile; document.body.appendChild(a); a.click(); a.parentNode.removeChild(a); } catch (e2) {}
  }
  // il tasto «📸 Foto»: mentre la prepara dice «Preparo…», se non riesce «Riprova»
  function tastoFoto(t, cls, fai) {
    var b = t.el("button", { class: cls, text: "📸 Foto", onclick: function () {
      if (b.disabled) return; b.disabled = true; b.textContent = "📸 Preparo…";
      fai(function (ok) { b.disabled = false; b.textContent = ok ? "📸 Foto" : "📸 Riprova"; });
    } });
    return b;
  }

  // =====================================================================
  //   lo schermo della partita: la mappa sopra, il momento sotto, 📜 Rileggi, la scommessa e i regali
  // =====================================================================
  // I momenti tra cui si va avanti e indietro (◀ ▶, o col dito). Guardando indietro, dopo NAV_TORNA secondi senza toccare si torna al punto.
  var NAVIGA = { intro: 1, ev: 1, conto: 1, vs: 1 }, NAV_TORNA = 40;
  // opz: { extra: [tasti in più nella barra], onEsci, onLeggi(aperto), targa, diario (lista da usare),
  //        nav: { avanti(id): va avanti la partita (null = la manda avanti un altro), cambia(dietro): si guarda indietro sì/no, chi(): chi la manda avanti } }
  function vista(t, S, opz) {
    stile();
    var el = t.el;
    var s = t.schermata({}); s.classList.add("ar-piena");
    var sc = el("div", { class: "ar-scena" + (opz.targa ? " targa" : "") });
    var fase = el("div", { class: "ar-fase" }), vivi = el("span", { class: "ar-vivi" });
    var bLeggi = el("button", { class: "ar-tondo", html: em("📜", 20), "aria-label": "Rileggi", title: "Rileggi", onclick: function () { rileggi(); } });
    sc.appendChild(el("div", { class: "ar-barra" }, [el("button", { class: "ar-tondo", text: "‹", onclick: function () { opz.onEsci(); } }), fase, vivi, bLeggi].concat(opz.extra || [])));
    var mappa = el("div", { class: "ar-mappa" }), isola = el("div", { class: "ar-isola" });
    var A = { V: { chiusi: {}, ponte: false }, rifai: null, diario: opz.diario || [], leggi: null, fogli: [] };
    var svgBox = el("div", { html: svgIsola(A.V) }), labs = el("div", { html: labHTML(A.V) });
    isola.appendChild(svgBox); isola.appendChild(labs);
    var qui = el("div", { class: "ar-qui" }); isola.appendChild(qui);
    var facce = S.map(function (x) {
      var f = el("div", { class: "ar-p", html: facciaHTML(x, 22) + '<span class="nm">' + esc(nomeMappa(x.nome)) + "</span>" });
      isola.appendChild(f); return f;
    });
    isola.appendChild(el("div", { class: "ar-notte" }));
    isola.appendChild(el("div", { class: "ar-luna", html: em("🌙", 26) }));
    mappa.appendChild(isola);
    var giu = el("div", { class: "ar-giu" }), ev = el("div", { class: "ar-ev", onclick: function () { if (Date.now() - NAV.sw > 500) prossimo(); } });
    giu.appendChild(ev);
    // ◀ ▶ avanti e indietro tra i momenti già visti; «▶ Torna al punto» = dove è arrivata la partita
    var NAV = { st: [], i: -1, live: null, nuovo: 0, sw: 0, da: 0, idle: null, dice: null, tm: null };
    var bInd = el("button", { class: "ar-nv", text: "◀", "aria-label": "Indietro", onclick: function (e) { e.stopPropagation(); indietro(); } });
    var bAv = el("button", { class: "ar-nv", text: "▶", "aria-label": "Avanti", onclick: function (e) { e.stopPropagation(); prossimo(); } });
    var bTorna = el("button", { class: "ar-torna", html: "▶ Torna al punto", onclick: function (e) { e.stopPropagation(); torna(); } });
    var nuovoEl = el("span", { class: "ar-nuovo", text: "Nuovo ▶" });
    var mid = el("div", { class: "ar-nv-m" }), barT = el("div", { class: "ar-nv-t" });
    var navEl = el("div", { class: "ar-nav no" }, [bInd, mid, bAv, barT]);
    giu.appendChild(navEl);
    sc.appendChild(mappa); sc.appendChild(giu);
    s._contenuto.appendChild(sc);
    t.mostra(s);

    // misure: la mappa larga quanto lo schermo, ma lascia alla scheda almeno ~240 px
    function misura() {
      if (!document.body.contains(sc)) return window.removeEventListener("resize", misura);
      var W = sc.clientWidth || 360, H = sc.clientHeight || 640, k = Math.min(W / 360, Math.max(170, H - 46 - 278 - (opz.targa ? 62 : 0)) / 372, 1.3);
      mappa.style.width = Math.round(360 * k) + "px"; mappa.style.height = Math.round(372 * k) + "px";
      isola.style.transform = "scale(" + k + ")";
      if (A.rifai) A.rifai(); else adattaFrase();
    }
    window.addEventListener("resize", misura);
    misura();

    // le facce sulla mappa: pos = una cifra a testa (null = sulle pedane); acc = chi c'entra (più grandi, col nome); morti = chi esce adesso
    function metti(pos, acc, morti) {
      acc = acc || []; morti = morti || [];
      var dove = pos ? postiFacce(pos, S.map(function (x, i) { return i; })) : postiPedane();
      facce.forEach(function (f, i) {
        var d = dove[i], morto = morti.indexOf(i) >= 0;
        if (!d) { if (!f.classList.contains("via")) f.classList.add("via"); return; }
        var a = acc.indexOf(i) >= 0;
        f.style.transform = "translate(" + d[0].toFixed(1) + "px," + d[1].toFixed(1) + "px) translate(-50%,-50%) scale(" + (a ? 1.36 : 1) + ")";
        f.classList.toggle("via", false);
        f.classList.toggle("acc", a);
        f.classList.toggle("nomi", a && acc.length <= 3);
        f.classList.toggle("spento", !!acc.length && !a);
        f.classList.toggle("morto", morto);
        var tk = f.firstChild; if (tk && tk.classList) tk.classList.toggle("fuori", morto);
      });
    }
    function contaVivi(pos) { var n = 0; for (var i = 0; i < 24; i++) if (pos.charAt(i) !== "9") n++; return n; }
    function mettiV(V) {
      if (!V) return;
      if (JSON.stringify(V) === JSON.stringify(A.V)) return;
      A.V = JSON.parse(JSON.stringify(V)); svgBox.innerHTML = svgIsola(A.V); labs.innerHTML = labHTML(A.V);
    }
    function testa(htmlFase, n, corto) { fase.innerHTML = htmlFase; vivi.innerHTML = "🧍 <b>" + n + "</b>" + (corto ? "" : " in gara"); }
    function via() { var x = sc.querySelector(".ar-tutto"); while (x) { x.parentNode.removeChild(x); x = sc.querySelector(".ar-tutto"); } }
    function vibra(p) { try { if (navigator.vibrate) navigator.vibrate(p); } catch (e) {} }
    function grassetto(testo, nomi) {
      var h = esc(testo);
      nomi.filter(Boolean).sort(function (a, b) { return b.length - a.length; }).forEach(function (n) {
        var r = new RegExp("(^|[^\\wÀ-ÿ])(" + esc(n).replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")(?![\\wÀ-ÿ])", "g");
        h = h.replace(r, "$1\u0001$2\u0002");
      });
      return h.replace(/\u0001/g, "<b>").replace(/\u0002/g, "</b>");
    }
    function nomiIn(testo) { return S.map(function (x) { return x.nome; }).filter(function (n) { return testo.indexOf(n) >= 0; }); }
    function pillDi(e) {
      var k = e.k, x = e.x || {};
      if (/^via_/.test(k)) return '<span class="ar-pill" style="--zc:#ffc247">' + em("🔔", 15) + " Il via</span>";
      if (k === "speciale" && x.tipo === "bestie") { var bb = BESTIE[e.p] || BESTIE.forz; return '<span class="ar-pill" style="--zc:' + (ZN[e.p] || ZN.forz).c + '">' + em(bb[0], 15) + " " + esc(bb[1].replace(/^./, function (c) { return c.toUpperCase(); })) + "</span>"; }
      if (k === "speciale" || k === "stretta" || k === "fuga") { var st = STRETTA[x.tipo] || STRETTA.mare; return '<span class="ar-pill" style="--zc:#4fd8ff">' + em(st[0], 15) + " " + esc(st[1]) + "</span>"; }
      if (k === "ponte") return '<span class="ar-pill" style="--zc:#d9c08a">🌉 Il Ponte di corda</span>';
      if (k === "regalo") return '<span class="ar-pill" style="--zc:#ff9a4a">' + em("🪂", 15) + " Un regalo dal cielo</span>";
      if (k === "duello") return '<span class="ar-pill" style="--zc:#ffc247">⚔️ Il duello</span>';
      if (k === "muove" && e.p2) return '<span class="ar-pill" style="--zc:' + ZN[e.p2].c + '">' + em(ZN[e.p].e, 15) + " " + esc(ZN[e.p].n) + " → " + esc(ZN[e.p2].n) + "</span>";
      var p = e.p && ZN[e.p] ? e.p : null;
      return p ? '<span class="ar-pill" style="--zc:' + ZN[p].c + '">' + em(ZN[p].e, 15) + " " + esc(RAC.POSTO[p][0].replace(/^./, function (c) { return c.toUpperCase(); })) + "</span>" : "";
    }
    function mezzoDi(e) {
      var k = e.k, x = e.x || {};
      if (k === "regalo") return em("🪂", 30) + emOgg(e.o, 30);
      if (k === "bestie") return em((BESTIE[e.p] || BESTIE.forz)[0], 38);
      if (k === "natura") return em({ sete: "💧", fame: "🍖", freddo: "🧊", gas: "🌫️", malattia: "🦠" }[x.causa] || "🌫️", 36);
      if (k === "trappola" || k === "trappola_mette") return em("🪤", 36);
      if (k === "speciale" && x.tipo === "bestie") return em((BESTIE[e.p] || BESTIE.forz)[0], 40);
      if (k === "speciale" || k === "stretta" || k === "fuga") return em((STRETTA[x.tipo] || STRETTA.mare)[0], 38);
      if (k === "ponte") return em("🪓", 34);
      if (k === "alleanza" || k === "via_insieme") return em("🤝", 34);
      if (k === "abbandona") return em("💨", 32);
      if (k === "cura") return em("🩹", 34);
      if (k === "beve" || k === "borraccia") return em("💧", 34);
      if (k === "mangia") return em("🍖", 34);
      if (k === "pesca") return em("🎣", 34);
      if (k === "caccia") return em("🏹", 34);
      if (k === "riparo") return em("⛺", 34);
      if (k === "nascondi") return em("🌿", 34);
      if (k === "muove") return em(ZN[e.p2] ? ZN[e.p2].e : "🧭", 32);
      if (k === "colore") return em(ZN[e.p] ? ZN[e.p].e : "🌙", 30);
      if (e.o) return emOgg(e.o, 36);
      if (RAC.LOTTA[k] || k === "via_scontro") return em("💥", 34);
      return "";
    }
    function chiDi(e) { // [sinistra, destra]
      var k = e.k;
      if (k === "alleanza") return [e.m || e.a || [], []];
      if (k === "ponte") return [e.a || [], e.v || []];
      if (k === "speciale") { var x = e.x || {}, in_ = x.posti ? [] : (e.a || []).slice(); if (x.posti && e.pos) for (var i = 0; i < 24; i++) { var c = e.pos.charAt(i); if (c !== "9" && x.posti.indexOf(M.POSTI[+c]) >= 0) in_.push(i); } return [[], in_.slice(0, 6)]; }
      if (k === "regalo") return [[], e.a || []];
      return [e.a || [], e.v || []];
    }
    function causa(c, corto) {
      var da = c.da >= 0 ? (corto ? nomeMappa(S[c.da].nome) : S[c.da].nome) : "";
      if (c.come === "trappola") return "la tagliola" + (da ? " di " + da : "");
      if (c.come === "ponte") return "il Ponte, tagliato" + (da ? " da " + da : "");
      if (c.come === "bestie") return (BESTIE[c.p] || BESTIE.forz)[1];
      if (STRETTA[c.come] && STRETTA[c.come][2]) return STRETTA[c.come][2];
      if (CAUSA[c.come] && !da) return CAUSA[c.come];
      return da ? "da " + da : "l'Arena";
    }
    function adattaFrase() {
      var f = ev.querySelector(".ar-frase"); if (!f) return;
      var fs = ev.clientHeight > 330 ? 19 : 17.5; f.style.setProperty("--fs", fs + "px");
      for (var n = 0; n < 14 && ev.scrollHeight > ev.clientHeight + 1 && fs > 12.5; n++) { fs -= .5; f.style.setProperty("--fs", fs + "px"); }
    }

    // ---- i momenti ----
    function mostraIntro(q) {
      A.rifai = null; qui.classList.remove("si");
      testa(nomeFase(q.tipo, q.g), q.n);
      mappa.classList.toggle("notte", q.tipo === "notte");
      var sotto = q.tipo === "via" ? "Ogni coppia sulla sua pedana. Al gong: chi corre al Forziere, chi prende un sentiero e scappa." :
        q.tipo === "giorno" ? (q.g === 1 ? "Il primo sole sull'Arena. Ognuno cerca acqua, cibo e un posto sicuro." : "Sorge il sole. In gara restano in " + q.n + ".") :
        "Cala il buio sull'Arena. Chi dorme, chi fa la guardia, chi va a caccia.";
      metti(q.pos, []);
      ev.innerHTML = '<div class="ar-intro"><div class="big">' + nomeFase(q.tipo, q.g) + '</div><div class="sotto">' + esc(sotto) + "</div></div>";
    }
    function mostraEv(q, zitto) {
      var e = q.e, lr = chiDi(e), tutti = lr[0].concat(lr[1]), morti = q.morti;
      testa(nomeFase(q.tipo, q.g), contaVivi(e.pos));
      mappa.classList.toggle("notte", q.tipo === "notte");
      metti(e.pos, tutti, morti);
      var dove = e.k === "muove" ? e.p2 : e.p;
      if (dove && LU[dove] && !/^via_/.test(e.k)) { var tq = "translate(" + LU[dove][0] + "px," + LU[dove][1] + "px)"; qui.style.setProperty("--qt", tq); qui.style.transform = tq; qui.style.setProperty("--zc", ZN[dove].c); qui.classList.add("si"); }
      else qui.classList.remove("si");
      A.rifai = carta; carta();
      if (morti.length && !zitto) vibra(morti.length > 1 ? [40, 60, 40] : 35);
      // (se la frase non ci sta nemmeno piccola, le facce si stringono)
      function carta() { for (var k = 0; k < 3; k++) { carta1([1, .8, .62][k]); if (ev.scrollHeight <= ev.clientHeight + 1) break; } }
      function carta1(sc) {
        var px = tutti.length <= 2 ? 58 : tutti.length <= 4 ? 46 : 36;
        if (giu.clientHeight < 270) px = Math.round(px * .78);
        px = Math.round(px * sc);
        function lato(l) { return '<div class="lato">' + l.map(function (i) { return facciaHTML(S[i], px, morti.indexOf(i) >= 0 ? "fuori" : ""); }).join("") + "</div>"; }
        ev.innerHTML = '<div class="ar-ev-testa">' + pillDi(e) + '<span class="dx">' + q.num + " / " + q.tot + "</span></div>" +
          '<div class="ar-chi">' + (lr[0].length ? lato(lr[0]) : "") + mezzoDi(e) + (lr[1].length ? lato(lr[1]) : "") + "</div>" +
          '<div class="ar-frase">' + grassetto(q.testo, tutti.map(function (i) { return S[i].nome; }).concat(e.k === "regalo" ? [e.D] : []).concat(nomiIn(q.testo))) + "</div>" +
          (morti.length ? '<div class="ar-pills">' + morti.map(function (i) { return '<span class="ar-campana">' + em("🔔", 18) + " " + esc(S[i].nome) + " è fuori</span>"; }).join("") + "</div>" : "") +
          '<div class="ar-punti">' + Array.apply(null, { length: Math.min(q.tot, 14) }).map(function (_, k) { var j = q.tot > 14 ? Math.round((q.num - 1) * 13 / (q.tot - 1)) : q.num - 1; return '<i class="' + (k < j ? "fatto" : k === j ? "si" : "") + '"></i>'; }).join("") + "</div>";
        adattaFrase();
      }
    }
    function mostraConto(q) {
      var caduti = q.caduti;
      testa(em("🔔", 20) + " Il conto", q.resto); qui.classList.remove("si");
      mappa.classList.toggle("notte", q.tipo === "notte");
      metti(q.pos, []);
      var titolo = q.tipo === "via" ? "Il conto del via" : "Il conto della notte";
      A.rifai = carta; carta();
      function carta() {
        var h = '<div class="ar-conto-t">' + em("🔔", 40) + "<div><b>" + titolo + "</b><span>" + (caduti.length ? caduti.length + (caduti.length === 1 ? " rintocco" : " rintocchi") + " · restano " + q.resto : "Restano " + q.resto) + "</span></div></div>";
        if (!caduti.length) { ev.innerHTML = h + '<div class="ar-nessuno">🔕 Nessun rintocco: ' + (q.tipo === "via" ? "al via non è uscito nessuno." : "da ieri non è uscito nessuno.") + "</div>"; return; }
        var prove = [[3, 58], [3, 48], [4, 44], [4, 38]], np = caduti.length;
        var griglia = function (cc, px) { cc = Math.min(cc, np); return '<div class="ar-conto-g' + (px < 40 ? " picc" : "") + '" style="--cc:' + cc + ";max-width:" + cc * 128 + 'px">' + caduti.map(function (c) {
          return '<div class="ar-caduto">' + facciaHTML(S[c.i], px, "fuori") + '<span class="n' + (lungo(S[c.i].nome) ? " lungo" : "") + '">' + esc(S[c.i].nome) + '</span><span class="c">' + esc(causa(c)) + "</span></div>"; }).join("") + "</div>"; };
        // tanti: una lista su due colonne (faccia piccola, nome e come)
        var lista = function (px, picc) { return '<div class="ar-conto-l' + (picc ? " picc" : "") + '">' + caduti.map(function (c) {
          return '<div class="r">' + facciaHTML(S[c.i], px, "fuori") + '<div class="tx"><b>' + esc(S[c.i].nome) + "</b><span>" + esc(causa(c, true)) + "</span></div></div>"; }).join("") + "</div>"; };
        var fatto = false;
        // ci sta: niente esce e l'ultima riga resta sopra le frecce ◀ ▶
        var ciSta = function () { var u = ev.lastElementChild.lastElementChild, sotto = parseFloat(getComputedStyle(ev).paddingBottom) || 0; return ev.scrollHeight <= ev.clientHeight + 1 && (!u || u.getBoundingClientRect().bottom <= ev.getBoundingClientRect().bottom - sotto + 2); };
        for (var t2 = 0; t2 < prove.length && !fatto; t2++) { ev.innerHTML = h + griglia(prove[t2][0], prove[t2][1]); fatto = ciSta(); }
        var hp = h.replace('class="ar-conto-t"', 'class="ar-conto-t picc"');
        if (!fatto) { ev.innerHTML = hp + lista(34); fatto = ciSta(); }
        if (!fatto) { ev.innerHTML = hp + lista(28, true); fatto = ciSta(); }
        if (!fatto) ev.innerHTML = hp + lista(24, true).replace('class="ar-conto-l picc"', 'class="ar-conto-l picc tre"');
        stringiNomi(ev, ".ar-conto-l b", 8);
      }
    }
    // la scheda dei regali (e quella della scommessa): un titolo grande e una riga che cambia
    function schedaAttesa(emo, titolo, sotto) {
      A.rifai = null; qui.classList.remove("si");
      ev.innerHTML = '<div class="ar-intro"><div class="big">' + em(emo, 34) + " " + esc(titolo) + '</div><div class="sotto">' + esc(sotto) + '</div><div class="ar-conto-x"></div></div>';
      return ev.querySelector(".ar-conto-x");
    }
    function mostraSponsor(q, ex) {
      testa(em("🪂", 20) + " I regali", viviDiPos(q.pos));
      mappa.classList.remove("notte");
      metti(q.pos, []);
      var chi = ex.chi || [];
      A.sponsor = schedaAttesa("🪂", "I regali dal cielo", chi.length ? elencoNomi(chi) + (chi.length === 1 ? " sceglie" : " scelgono") + " un regalo per chi è ancora in gara. Arriva al mattino." : "Arrivano i regali per chi è ancora in gara.");
    }
    function viviDiPos(pos) { return pos ? contaVivi(pos) : S.length; }
    function mostraVs(q, zitto) {
      A.rifai = null;
      var a = S[q.a], b = S[q.b];
      testa("⚔️ Ultimi due", 2);
      mappa.classList.remove("notte");
      metti(q.pos, []);
      ev.innerHTML = "";
      var tutto = el("div", { class: "ar-tutto vs", onclick: function () { if (Date.now() - NAV.sw > 500) prossimo(); }, html:
        '<div class="ar-tit">' + em("🧰", 18) + " Il Forziere · le altre zone sono chiuse</div>" +
        '<div class="ar-vs"><div class="lato">' + facciaHTML(a, 112) + "<b>" + esc(a.nome) + "</b><span>" + squadra(a) + '</span></div><div class="vs">VS</div><div class="lato">' + facciaHTML(b, 112) + "<b>" + esc(b.nome) + "</b><span>" + squadra(b) + "</span></div></div>" +
        '<div class="ar-vince-s">Tutti gli altri sono fuori. Ne resterà uno solo.</div>' });
      sc.appendChild(tutto);
      if (!zitto) vibra([30, 80, 30]);
    }
    function squadra(x) { var st = STEMMI[x.cp]; return "<i>" + em(st[0], 16) + " " + esc(st[1]) + "</i><i>" + esc(x.da >= 0 ? "di " + x.di : "del gioco") + "</i>"; }
    function diChi(x) { return x.da >= 0 ? "l'ha portat" + (x.gen === "f" ? "a " : "o ") + x.di : "del gioco"; }
    // ex: { presi: [chi l'aveva indovinato] (null = niente scommessa), piede: () => nodo (Avanti, conto) }
    function mostraVince(q, ex) {
      var w = q.w, W = S[w], giorni = q.giorni, righe = [];
      testa(em("👑", 20) + " Chi vince", 1); ev.innerHTML = "";
      (q.premi || []).forEach(function (r) {
        if (r.k === "eliminazioni") righe.push([em("⚔️", 24), "Più eliminazioni", S[r.a[0]].nome + " · " + r.n, r.a]);
        if (r.k === "alleanza") { var nn = r.a.map(function (i) { return S[i].nome; }), tx = nn.length > 3 ? nn.slice(0, 2).join(", ") + " e altri " + (nn.length - 2) : elencoNomi(nn);
          righe.push([em("🤝", 24), "L'alleanza più lunga", tx + " · " + r.n + (r.n === 1 ? " giorno" : " giorni"), r.a]); }
        if (r.k === "traditore") righe.push([em("🐍", 24), "Il traditore", S[r.a[0]].nome, r.a]);
      });
      if (ex.presi) righe.push([em("🎯", 24), "La scommessa", ex.presi.length ? "L'avevano detto: " + elencoNomi(ex.presi) : "Nessuno l'aveva indovinato", []]);
      var tutto = el("div", { class: "ar-tutto" }), pd = ex.piede ? ex.piede() : null;
      function fai(px) {
        tutto.innerHTML =
          '<div class="ar-corona">' + em("👑", Math.round(px / 3)) + "</div>" + facciaHTML(W, px) +
          '<div class="ar-vince-n">' + esc(W.nome) + " vince!</div>" +
          '<div class="ar-vince-s">' + giorni + (giorni === 1 ? " giorno" : " giorni") + " · " + q.uccisi + (q.uccisi === 1 ? " eliminato" : " eliminati") + " · " + esc(diChi(W)) + "</div>" +
          (q.testo ? '<div class="ar-vince-f">' + grassetto(q.testo, [W.nome]) + "</div>" : "") +
          '<div class="ar-premi">' + righe.map(function (r) { return '<div class="ar-premio">' + r[0] + '<div class="tx"><span>' + esc(r[1]) + "</span><b>" + esc(r[2]) + '</b></div><div class="tks">' + r[3].slice(0, 3).map(function (i) { return facciaHTML(S[i], 34); }).join("") + "</div></div>"; }).join("") + "</div>";
        if (pd) tutto.appendChild(pd);
      }
      sc.appendChild(tutto);
      // la faccia si rimpicciolisce finché tutto ci sta col suo margine (in alto la corona, in fondo i tasti)
      function ciSta() {
        var r = tutto.getBoundingClientRect(), a = tutto.firstElementChild.getBoundingClientRect(), b = tutto.lastElementChild.getBoundingClientRect();
        return tutto.scrollHeight <= tutto.clientHeight + 1 && a.top >= r.top + 8 && b.bottom <= r.bottom - 12;
      }
      A.rifai = function () {
        tutto.classList.remove("fitto");
        for (var px = 150; px >= 70; px -= 10) { fai(px); if (ciSta()) return; }
        tutto.classList.add("fitto");
        for (px = 90; px >= 50; px -= 10) { fai(px); if (ciSta()) return; }
      };
      A.rifai();
      vibra([60, 90, 60, 90, 120]);
    }

    // ---- 📜 Rileggi: tutto quello che è successo, dall'inizio ----
    function voce(q) {
      if (q.k === "intro") return { id: q.id, k: "f", tipo: q.tipo, g: q.g };
      if (q.k === "ev") { var lr = chiDi(q.e); return { id: q.id, k: "e", t: q.testo, a: lr[0].concat(lr[1]).slice(0, 6), m: q.morti, D: q.e.D || "" }; }
      if (q.k === "conto") return { id: q.id, k: "c", tipo: q.tipo, m: q.caduti.map(function (c) { return c.i; }) };
      if (q.k === "vs") return { id: q.id, k: "v", a: [q.a, q.b] };
      if (q.k === "vince") return { id: q.id, k: "w", a: [q.w] };
      return null;
    }
    function registra(q) {
      var v = voce(q); if (!v) return;
      if (A.diario.some(function (x) { return x.id === v.id; })) return;
      A.diario.push(v);
      if (A.leggi) { var r = rigaVoce(v); if (r) { var giuInFondo = A.leggi.l.scrollHeight - A.leggi.l.scrollTop - A.leggi.l.clientHeight < 40; A.leggi.l.appendChild(r); if (giuInFondo) A.leggi.l.scrollTop = A.leggi.l.scrollHeight; } }
    }
    function rigaVoce(v) {
      function tk(l, morti, px) { return '<div class="tks">' + l.map(function (i) { return S[i] ? facciaHTML(S[i], px, morti && morti.indexOf(i) >= 0 ? "fuori" : "") : ""; }).join("") + "</div>"; }
      if (v.k === "f") return el("div", { class: "ar-lg-f", html: nomeFase(v.tipo, v.g) });
      if (v.k === "e") return el("div", { class: "ar-lg-e" + (v.m && v.m.length ? " morte" : "") }, [el("div", { html: tk(v.a, v.m, 26) }), el("div", { class: "tx", html: grassetto(v.t, v.a.map(function (i) { return S[i] ? S[i].nome : ""; }).concat(v.D ? [v.D] : []).concat(nomiIn(v.t))) })]);
      if (v.k === "c") return el("div", { class: "ar-lg-c", html: em("🔔", 20) + '<div class="tx"><b>' + (v.tipo === "via" ? "Il conto del via" : "Il conto della notte") + "</b><span>" + (v.m.length ? esc(elencoNomi(v.m.map(function (i) { return S[i].nome; }))) : "Nessun rintocco") + "</span></div>" });
      if (v.k === "v") return el("div", { class: "ar-lg-c oro", html: "⚔️" + '<div class="tx"><b>Gli ultimi due</b><span>' + esc(S[v.a[0]].nome + " contro " + S[v.a[1]].nome) + "</span></div>" });
      if (v.k === "w") return el("div", { class: "ar-lg-c oro", html: em("👑", 20) + '<div class="tx"><b>' + esc(S[v.a[0]].nome) + " vince!</b></div>" });
      return null;
    }
    function rileggi() {
      if (A.leggi) return;
      var velo = el("div", { class: "ar-velo", onclick: function (e) { if (e.target === velo) chiudi(); } });
      var fg = el("div", { class: "ar-foglio ar-leggi" });
      var l = el("div", { class: "ar-lg-l" });
      fg.appendChild(el("div", { class: "ar-sh-t" }, [el("span", { html: em("📜", 28) }), el("div", { html: "<b>Com'è andata</b><span>" + (A.diario.length ? "Tutto quello che è successo, dall'inizio" : "Non è ancora successo niente") + "</span>" }),
        el("button", { class: "ar-tondo", text: "✕", "aria-label": "Chiudi", onclick: function () { chiudi(); } })]));
      A.diario.forEach(function (v) { var r = rigaVoce(v); if (r) l.appendChild(r); });
      fg.appendChild(l);
      velo.appendChild(fg); sc.appendChild(velo);
      l.scrollTop = l.scrollHeight;
      A.leggi = { velo: velo, l: l };
      if (opz.onLeggi) opz.onLeggi(true);
      function chiudi() { if (velo.parentNode) velo.parentNode.removeChild(velo); A.leggi = null; if (opz.onLeggi) opz.onLeggi(false); }
    }
    // il diario arrivato da chi tiene la partita (chi entra a metà): si uniscono, in ordine
    function caricaDiario(l) {
      if (!Array.isArray(l)) return;
      var per = {}; A.diario.concat(l).forEach(function (v) { if (v && v.id) per[v.id] = v; });
      var tutti = Object.keys(per).map(function (k) { return per[k]; }).sort(function (a, b) { return a.id - b.id; });
      A.diario.length = 0; tutti.forEach(function (v) { A.diario.push(v); });
    }

    // ---- i fogli: 🎯 la scommessa e 🪂 il regalo ----
    function foglio(cls) {
      var velo = el("div", { class: "ar-velo" }), fg = el("div", { class: "ar-foglio ar-sh " + cls });
      velo.appendChild(fg); sc.appendChild(velo);
      var f = { velo: velo, fg: fg, chiudi: function () { if (velo.parentNode) velo.parentNode.removeChild(velo); A.fogli = A.fogli.filter(function (x) { return x !== f; }); } };
      A.fogli.push(f);
      return f;
    }
    function testaFoglio(emo, titolo, sotto) { return el("div", { class: "ar-sh-t", html: em(emo, 30) + "<div><b>" + esc(titolo) + "</b><span>" + esc(sotto) + "</span></div>" }); }
    function grigliaFacce(lista, px, scegli) {
      var gr = el("div", { class: "ar-sh-g" });
      lista.forEach(function (i) {
        var x = S[i];
        gr.appendChild(el("button", { class: "ar-sh-c", "data-i": i, html: facciaHTML(x, px) + '<span class="' + (nomeMappa(x.nome).length >= 10 ? "lungo2" : nomeMappa(x.nome).length >= 8 ? "lungo" : "") + '">' + esc(nomeMappa(x.nome)) + "</span>", onclick: function () {
          [].forEach.call(gr.children, function (c) { c.classList.toggle("si", +c.getAttribute("data-i") === i); }); scegli(i);
        } }));
      });
      return gr;
    }
    // 🎯 chi vince? cb(i), oppure cb(-1) se salta
    function punta(titolo, sotto, cb) {
      var f = foglio("ar-punta"), scelto = -1;
      f.fg.appendChild(testaFoglio("🎯", titolo, sotto));
      var bOk = el("button", { class: "ar-btn", text: "Tocca chi vince", disabled: true, onclick: function () { if (scelto < 0) return; f.chiudi(); cb(scelto); } });
      f.fg.appendChild(grigliaFacce(S.map(function (x, i) { return i; }), 40, function (i) { scelto = i; bOk.disabled = false; bOk.textContent = "🎯 Punto su " + nomeMappa(S[i].nome); }));
      stringiNomi(f.fg, ".ar-sh-c span:last-child", 6.5);
      f.fg.appendChild(el("div", { class: "ar-sh-p" }, [el("button", { class: "ar-btn vetro", text: "Salta", onclick: function () { f.chiudi(); cb(-1); } }), bOk]));
      return f;
    }
    // 🪂 un regalo a uno sfidante in gara: cb(i, dono), oppure cb(-1, "") se salta
    function dono(titolo, sotto, vivi, cb) {
      var f = foglio("ar-dono"), a = -1, o = "";
      f.fg.appendChild(testaFoglio("🪂", titolo, sotto));
      var bOk = el("button", { class: "ar-btn", text: "Scegli chi e cosa", disabled: true, onclick: function () { if (a < 0 || !o) return; f.chiudi(); cb(a, o); } });
      function pronto() { bOk.disabled = a < 0 || !o; bOk.textContent = a >= 0 && o ? "🪂 " + DONI_N[o] + " a " + nomeMappa(S[a].nome) : a >= 0 ? "Scegli il regalo" : o ? "Scegli a chi" : "Scegli chi e cosa"; }
      f.fg.appendChild(grigliaFacce(vivi, 40, function (i) { a = i; pronto(); }));
      stringiNomi(f.fg, ".ar-sh-c span:last-child", 6.5);
      var dd = el("div", { class: "ar-sh-doni" });
      M.DONI.forEach(function (x) {
        dd.appendChild(el("button", { class: "ar-sh-d", "data-o": x, html: emOgg(x, 26) + "<span>" + esc(DONI_N[x] || x) + "</span>", onclick: function () {
          o = x; [].forEach.call(dd.children, function (c) { c.classList.toggle("si", c.getAttribute("data-o") === x); }); pronto();
        } }));
      });
      f.fg.appendChild(dd);
      f.fg.appendChild(el("div", { class: "ar-sh-p" }, [el("button", { class: "ar-btn vetro", text: "Salta", onclick: function () { f.chiudi(); cb(-1, ""); } }), bOk]));
      return f;
    }

    // ---- un momento sullo schermo ----
    function disegna(q, ex, zitto) {
      via();
      mettiV(q.V);
      if (q.k === "intro") mostraIntro(q);
      else if (q.k === "ev") mostraEv(q, zitto);
      else if (q.k === "conto") mostraConto(q);
      else if (q.k === "vs") mostraVs(q, zitto);
      else if (q.k === "sponsor") mostraSponsor(q, ex);
      else if (q.k === "vince") mostraVince(q, ex);
    }
    function mostra(q, ex) {
      ex = ex || {};
      var dietro = guardoDietro();
      NAV.live = q; registra(q);
      if (NAVIGA[q.k]) {
        if (!NAV.st.length || NAV.st[NAV.st.length - 1].id !== q.id) { NAV.st.push(q); if (NAV.st.length > 400) NAV.st.shift(); }
        if (dietro) { NAV.nuovo = 1; return navMostra(); }   // (si sta guardando indietro: solo il segno, mai il momento)
        NAV.i = NAV.st.length - 1;
      } else NAV.i = NAV.st.length - 1;   // (i regali e chi vince: sempre sullo schermo, per tutti)
      NAV.nuovo = 0; NAV.da = Date.now();
      ev.classList.toggle("nav", !!NAVIGA[q.k]);
      disegna(q, ex, false);
      navMostra();
    }
    // ---- ◀ ▶ ----
    function guardoDietro() { return !!NAV.live && NAVIGA[NAV.live.k] && NAV.i >= 0 && NAV.i < NAV.st.length - 1; }
    function navOk() { return !!NAV.live && NAVIGA[NAV.live.k] && !A.fogli.length && !A.leggi; }
    function navMostra() {
      var ok = !!NAV.live && NAVIGA[NAV.live.k], dietro = guardoDietro();
      navEl.classList.toggle("no", !ok); ev.classList.toggle("nav", ok); ev.classList.toggle("dietro", ok && dietro);
      if (!ok) { tempo(0); return; }
      bInd.disabled = NAV.i <= 0;
      bAv.classList.toggle("via", !dietro && !(opz.nav && opz.nav.avanti));
      bAv.disabled = false;
      if (dietro) { if (mid.firstChild !== bTorna) { mid.innerHTML = ""; mid.appendChild(bTorna); } if (NAV.nuovo) { if (nuovoEl.parentNode !== bTorna) bTorna.appendChild(nuovoEl); } else if (nuovoEl.parentNode) bTorna.removeChild(nuovoEl); }
      else if (mid.firstChild === bTorna) mid.innerHTML = "";
      barT.style.visibility = dietro ? "hidden" : "";
      if (dietro !== NAV.eraDietro) { NAV.eraDietro = dietro; if (opz.nav && opz.nav.cambia) opz.nav.cambia(dietro); }
      clearTimeout(NAV.idle);
      if (dietro) NAV.idle = setTimeout(function () { if (document.body.contains(sc) && guardoDietro()) torna(); }, NAV_TORNA * 1000);
    }
    function vai(i) {
      NAV.i = Math.max(0, Math.min(NAV.st.length - 1, i));
      var q = NAV.st[NAV.i];
      if (NAV.i === NAV.st.length - 1) NAV.nuovo = 0;
      disegna(q, {}, true);
      navMostra();
    }
    function indietro() { if (!navOk() || NAV.i <= 0) return; vai(NAV.i - 1); }
    function prossimo() {
      if (!navOk()) return;
      if (guardoDietro()) return vai(NAV.i + 1);
      if (Date.now() - NAV.da < 450) return;   // (un doppio tocco non salta un momento)
      if (opz.nav && opz.nav.avanti) return opz.nav.avanti(NAV.live.id);
      dice(opz.nav && opz.nav.chi ? "Va avanti " + opz.nav.chi() : "Va avanti chi tiene la partita");
    }
    function torna() { if (!guardoDietro()) return; vai(NAV.st.length - 1); }
    function dice(tx) {
      if (guardoDietro()) return;
      clearTimeout(NAV.tm); mid.innerHTML = ""; mid.appendChild(el("div", { class: "ar-nv-dice", text: tx }));
      NAV.tm = setTimeout(function () { if (!guardoDietro()) mid.innerHTML = ""; }, 1800);
    }
    // online: la barretta del tempo che resta prima che si vada avanti da soli
    function tempo(ms) {
      if (NAV.anim) { NAV.anim.cancel(); NAV.anim = null; }
      if (!ms || !barT.animate) { barT.style.transform = "scaleX(0)"; return; }
      NAV.anim = barT.animate([{ transform: "scaleX(1)" }, { transform: "scaleX(0)" }], { duration: ms, easing: "linear", fill: "forwards" });
    }
    // scorrere col dito: a sinistra avanti, a destra indietro
    var dito = null;
    sc.addEventListener("pointerdown", function (e) {
      if (e.button > 0 || !navOk() || (e.target.closest && e.target.closest(".ar-velo,.ar-barra"))) return (dito = null);
      dito = { x: e.clientX, y: e.clientY, t: Date.now(), id: e.pointerId };
    });
    function lascia(e) {
      if (!document.body.contains(sc)) return window.removeEventListener("pointerup", lascia);
      var d = dito; dito = null;
      if (!d || e.pointerId !== d.id) return;
      var dx = e.clientX - d.x, dy = e.clientY - d.y;
      if (Math.abs(dx) < 50 || Math.abs(dx) < 1.4 * Math.abs(dy) || Date.now() - d.t > 900) return;
      NAV.sw = Date.now();
      if (dx < 0) prossimo(); else indietro();
    }
    window.addEventListener("pointerup", lascia);
    window.addEventListener("pointercancel", function () { dito = null; });
    return {
      sc: sc, A: A, mostra: mostra, punta: punta, dono: dono, caricaDiario: caricaDiario, schedaAttesa: schedaAttesa,
      tempo: tempo, nav: { indietro: indietro, avanti: prossimo, torna: torna, dietro: guardoDietro, stato: function () { return { i: NAV.i, n: NAV.st.length, nuovo: NAV.nuovo, live: NAV.live && NAV.live.id, vedo: NAV.st[NAV.i] && NAV.st[NAV.i].id }; } },
      // prima del via: le coppie sulle pedane, la mappa di giorno
      pedane: function () { via(); NAV.live = null; navMostra(); A.rifai = null; qui.classList.remove("si"); mappa.classList.remove("notte"); metti(null, []); testa(em("🎯", 20) + " Scommessa", S.length, true); },
      sponsorConto: function () { return A.sponsor; },
      foglioAperto: function () { return A.fogli.length > 0; },
      chiudiFogli: function () { A.fogli.slice().forEach(function (f) { f.chiudi(); }); }
    };
  }
  function nomeFase(tipo, g) { return tipo === "via" ? em("🔔", 20) + " Il via" : tipo === "giorno" ? em("☀️", 20) + " Giorno " + g : em("🌙", 20) + " Notte " + g; }

  // =====================================================================
  //   la partita sullo stesso telefono
  // =====================================================================
  function partita(t, C) {
    var imp = t.impostazioni || {}, S = sfidantiDa(C), gioc = giocDa(C), I = indice(), usate = caricaUsate();
    var D = nuovoRegista(S, { tono: imp.tono, regali: imp.regali !== "no" });
    var G = { pausa: false, tm: null, q: null, fine: false, leggo: false, foglio: false, dietro: false, punte: [] };
    var bPausa = t.el("button", { class: "ar-tondo", text: "⏸", "aria-label": "pausa", onclick: function () { pausa(!G.pausa); } });
    function pausa(si) { G.pausa = si; bPausa.textContent = si ? "▶" : "⏸"; if (!si) programma(1200); else clearTimeout(G.tm); }
    var Vi = vista(t, S, {
      extra: [bPausa],
      onEsci: function () { pausa(true); t.conferma("Uscire dall'Arena?", "La partita finisce qui.", "Esci", function () { salvaUsate(usate); t.esci(); }); },
      onLeggi: function (aperto) { G.leggo = aperto; if (aperto) clearTimeout(G.tm); else programma(900); },
      // ◀ ▶: chi ha il telefono va avanti (o col dito); guardando indietro la partita aspetta, e riparte quando si torna al punto
      nav: { avanti: function () { if (!G.fine && !G.foglio) avanti(); },
        cambia: function (dietro) { G.dietro = dietro; if (dietro) clearTimeout(G.tm); else programma(G.q ? G.q.ms : 2500); } }
    });
    function programma(ms) { clearTimeout(G.tm); if (G.pausa || G.fine || G.leggo || G.foglio || G.dietro) return; G.tm = setTimeout(function () { if (!document.body.contains(Vi.sc)) return; avanti(); }, ms); }
    function avanti() {
      clearTimeout(G.tm);
      if (G.fine || G.foglio || !document.body.contains(Vi.sc)) return;
      var q = rgProssimo(D, S, I, usate); if (!q) return;
      G.q = q;
      if (q.k === "sponsor") return sponsor(q);
      if (q.k === "vince") return vince(q);
      Vi.mostra(q);
      programma(q.ms);
    }
    // 🎯 prima del via, ognuno punta su chi vince (passandosi il telefono)
    function scommesse(poi) {
      if (imp.scommessa === "no" || !gioc.length) return poi();
      Vi.pedane();
      Vi.schedaAttesa("🎯", "La scommessa", "Prima del via ognuno punta su chi vince. Alla fine si vede chi ha indovinato.");
      var j = 0; G.foglio = true;
      (function uno() {
        while (j < gioc.length && !gioc[j]) j++;
        if (j >= gioc.length) { G.foglio = false; return poi(); }
        var g = gioc[j++];
        Vi.punta(g.nome + ", chi vince?", gioc.length > 1 ? "Tocca lo sfidante su cui punti (gli altri non guardano!)." : "Tocca lo sfidante su cui punti.", function (i) {
          if (i >= 0) G.punte.push({ k: g.nome, nome: g.nome, i: i });
          uno();
        });
      })();
    }
    // 🪂 chi ha già tutti e due i suoi sfidanti fuori manda un regalo (arriva al mattino)
    function sponsor(q) {
      var chi = []; gioc.forEach(function (g, j) { if (g && !S.some(function (x, i) { return x.da === j && D.P.s[i].vivo; })) chi.push(j); });
      if (!chi.length) return avanti();
      Vi.mostra(q, { chi: chi.map(function (j) { return gioc[j].nome; }) });
      var k = 0; G.foglio = true;
      (function uno() {
        if (k >= chi.length) { G.foglio = false; return programma(1500); }
        var g = gioc[chi[k++]];
        Vi.dono(g.nome + ", manda un regalo", "I tuoi sfidanti sono fuori, ma puoi aiutare chi è ancora in gara.", viviDi(D), function (a, o) {
          if (a >= 0 && o) D.doni.push({ a: a, o: o, da: g.nome });
          uno();
        });
      })();
    }
    function vince(q) {
      G.fine = true; salvaUsate(usate);
      var presi = imp.scommessa === "no" ? null : G.punte.filter(function (p) { return p.i === q.w; }).map(function (p) { return p.nome; });
      Vi.mostra(q, { presi: presi,
        piede: function () {
          // 📸 la foto della partita da mandare nel gruppo, accanto ad «Avanti»
          return t.el("div", { class: "ar-vince-piede" }, [
            tastoFoto(t, "ar-btn vetro", function (fatto) { fotoArena(S, datiFoto(q, S, presi), classificaGioc(gioc, S, q.posti, G.punte, q.w), fatto); }),
            t.el("button", { class: "ar-btn", text: "Avanti ▶", onclick: function () { t.fine(classificaGioc(gioc, S, q.posti, G.punte, q.w)); } }) ]);
        } });
    }
    window.__arena = { P: D.P, D: D, S: S, G: G, avanti: avanti, Vi: Vi, foto: function (f, cl, cb) { fotoArena(S, f, cl, cb); } };   // (per le prove e le foto)
    scommesse(avanti);
  }

  // =====================================================================
  //   4 · ONLINE: ognuno dal suo telefono (dal modello del gioco online: ripresa, host di riserva, chi guarda)
  // =====================================================================
  var MIN = 2, MAX = 12, RESPIRO = 5, T_COPPIE = 150, T_PUNTA = 25, T_DONO = 20, T_VINCE = 20;
  // Online va avanti chi tiene la partita (▶ o col dito). Se non tocca, il momento resta FERMO_X volte il tempo per leggerlo,
  // tra FERMO_MIN e FERMO_MAX secondi, poi si va avanti da soli (nessuna schermata resta ferma).
  var FERMO_X = 1.7, FERMO_MIN = 9, FERMO_MAX = 18;
  function fermo(ms) { return Math.round(Math.min(FERMO_MAX * 1000, Math.max(FERMO_MIN * 1000, ms * FERMO_X))); }
  function avatarValido(o) { return o && typeof o === "object" && JSON.stringify(o).length < 3000 ? o : null; }
  // quello che questo telefono sa della partita (le coppie, gli sfidanti con le foto, il diario): per gid, uguale su tutti
  var ON = { gid: null };
  function onPer(gid) { if (ON.gid !== gid) ON = { gid: gid, C: null, cv: 0, S: null, diario: [], ui: null, vi: null, n: -1, chiesto: {}, punto: false, dono: -1, fin: null, att: null }; return ON; }
  function senzaFoto(sl) { var y = {}; for (var k in sl) y[k] = sl[k]; if (/^data:/.test(y.foto || "")) y.foto = ""; return y; }
  function coppieSenzaFoto(C) { return C.map(function (c) { return { st: c.st, da: c.da, di: c.di, pid: c.pid, s: c.s.map(senzaFoto) }; }); }
  // le foto del telefono tornano dove i nomi sono gli stessi
  function rimettiFoto(l, da) { if (!l || !da) return; l.forEach(function (x, i) { var y = da[i]; if (y && y.nome === x.nome && !x.foto && y.foto) x.foto = y.foto; }); }
  function rimettiFotoC(C, da) { if (!C || !da) return; C.forEach(function (c, i) { if (da[i]) rimettiFoto(c.s, da[i].s); }); }
  function nuovoGid() { return Date.now().toString(36) + Math.floor(Math.random() * 1e6).toString(36); }

  function host(t) {
    if (!(window.SGNet && SGNet.disponibile())) return senzaRete(t);
    var imp = t.impostazioni || {};
    var nomeHost = (t.giocatori && t.giocatori[0]) || t.nomeProfilo() || "Host";
    var IO = t.mioId || "host";
    var H = { fase: "lobby", codice: "…", pronta: false, partita: 0, gid: "", rip: 0, tono: imp.tono === "leggero" ? "leggero" : "crudo", punta: imp.scommessa !== "no", regali: imp.regali !== "no",
      players: [{ id: IO, nome: nomeHost, omino: t.mioOmino(nomeHost) }], guarda: [],
      C: null, cv: 0, pronti: [], scade: 0, S: null, gioc: null, D: null, item: null, punte: [], dono: null, cl: null, Cprec: null };
    var to = null, usate = caricaUsate(), I = indice(), uiC = null, tVm = null;
    // ----- la partita di prima (t.ripresa): l'host ha ricaricato, o (daRiserva) questo telefono la porta avanti -----
    var R = t.ripresa, riprendo = !!(R && R.stato && R.stato.fase && R.stato.fase !== "lobby" && R.stato.players);
    if (riprendo) {
      H = R.stato; H.pronta = false; H.rip = (H.rip || 0) + 1; H.Cprec = null;
      var o0 = onPer(H.gid), sq = R.soloQui || {};
      rimettiFotoC(H.C, sq.C || o0.C); rimettiFoto(H.S, sq.S || o0.S);
      if (sq.diario && sq.diario.length > o0.diario.length) o0.diario = sq.diario;
      H.players.forEach(function (p) { p.forse = false; p.via = p.id !== IO; if (p.id === IO) p.omino = t.mioOmino(p.nome); });   // (gli altri rientrano col loro join)
      H.scade = Math.max(Date.now() + RESPIRO * 1000, R.ora(H.scade || Date.now()));   // (le ore erano sull'orologio di chi teneva la partita)
    }
    function pById(id) { for (var i = 0; i < H.players.length; i++) if (H.players[i].id === id) return H.players[i]; return null; }
    function presenti() { return H.players.filter(function (p) { return !p.via; }); }
    function inGuarda(id) { return H.guarda.some(function (x) { return x.id === id; }); }
    function nomeDi(id) { var p = pById(id) || H.guarda.filter(function (x) { return x.id === id; })[0]; return p ? p.nome : ""; }
    function ferma() { if (to) { clearTimeout(to); to = null; } }
    t.onRegole = function (im) { if (H.fase !== "lobby") return; H.tono = im.tono === "leggero" ? "leggero" : "crudo"; H.punta = im.scommessa !== "no"; H.regali = im.regali !== "no"; bd(); };

    var rete = SGNet.ospita(ID, {
      onCodice: function (c) { H.codice = c; bd(); },
      onConnesso: function () { H.pronta = true; bd(); },
      onErrore: function () {
        if (H.pronta) return;
        ferma(); if (rete) rete.chiudi();
        erroreRete(t, "Non riesco ad aprire la stanza.", function () { host(t); });
      },
      onForse: function (id) { var p = pById(id); if (p && !p.forse) { p.forse = true; bd(); } },
      onTornato: function (id) { var p = pById(id); if (p && p.forse) { p.forse = false; bd(); } },
      onAddio: function (id) {
        if (inGuarda(id)) { H.guarda = H.guarda.filter(function (x) { return x.id !== id; }); bd(); controllaDono(); return; }
        var p = pById(id); if (!p) return;
        p.forse = false;
        if (H.fase === "lobby") { H.players = H.players.filter(function (x) { return x.id !== id; }); bd(); return; }
        p.via = true; H.pronti = H.pronti.filter(function (x) { return x !== id; });
        bd();
        if (H.fase === "punta" && tuttiPuntato()) finePunta();
        controllaDono();
      },
      onMsg: function (id, m) {
        if (!m || !m.t) return;
        if (m.t === "join") return join(id, m);
        if (m.t === "chiedi") return manda(id, m.c);
        var p = pById(id), dentro = p && !p.via;
        if (H.fase === "coppie" && dentro && m.t === "slot") return slot(id, m);
        if (H.fase === "coppie" && dentro && m.t === "pronto") { H.pronti = H.pronti.filter(function (x) { return x !== id; }); if (m.si) H.pronti.push(id); return bd(); }
        if (H.fase === "punta" && (dentro || inGuarda(id)) && m.t === "punta") return punta(id, m.i);
        if (H.fase === "gioco" && m.t === "dono") return dono(id, m);
      }
    }, { ripresa: riprendo });
    if (!rete) return senzaRete(t);
    if (riprendo && rete.codice) H.codice = rete.codice;

    function join(id, m) {
      var p = pById(id), nome = String(m.nome || "Amico").slice(0, 16);
      // nella Sala, chi non è tra gli scelti di «Chi gioca?» guarda (ma punta e manda regali); chi arriva a partita cominciata uguale
      if (!p && (!t.puoSedersi(id, nome) || H.fase !== "lobby" || H.players.length >= MAX)) {
        if (!inGuarda(id)) H.guarda.push({ id: id, nome: nome, tardi: H.fase !== "lobby" ? 1 : 0 });
        bd(); mandaTutto(id); return;
      }
      if (!p) H.players.push({ id: id, nome: nome, omino: avatarValido(m.omino) });
      else { p.forse = false; if (p.via && H.fase !== "lobby") p.via = false; if (!p.omino) p.omino = avatarValido(m.omino); }
      bd(); mandaTutto(id);
    }
    function mandaTutto(id) { if (H.C && (H.fase === "coppie")) manda(id, "cp"); if (H.S) { manda(id, "sf"); manda(id, "dr"); } }
    // coppie, sfidanti e diario a un telefono solo (chi entra, chi ricarica, chi ha perso un pezzo): inviaVeloce con «to»
    function manda(id, c) {
      if (id === IO) return;
      if (c === "cp" && H.C) rete.inviaVeloce({ t: "cp", to: id, p: H.gid, cv: H.cv, C: H.C });
      if (c === "sf" && H.S) rete.inviaVeloce({ t: "sf", to: id, p: H.gid, S: H.S });
      if (c === "dr") rete.inviaVeloce({ t: "dr", to: id, p: H.gid, l: onPer(H.gid).diario.slice(-200) });
    }

    // ----- le coppie -----
    function comincia() {
      if (H.fase !== "lobby" || presenti().length < MIN) return;
      ferma();
      H.partita++; H.gid = nuovoGid(); H.fase = "coppie"; H.pronti = []; H.punte = []; H.cl = null; H.item = null; H.dono = null; H.S = null; H.D = null;
      H.players = presenti().slice(0, 12);
      var C = nuoveCoppie(H.players.map(function (p) { return { nome: p.nome, e: emojiDi(t, p.nome, p.omino), id: p.id }; }));
      // la Rivincita: ognuno ritrova la sua coppia, e le coppie del gioco restano
      if (H.Cprec) {
        var gv = H.Cprec.filter(function (c) { return c.da < 0; }), j = 0;
        C.forEach(function (c) {
          var v = c.da >= 0 ? H.Cprec.filter(function (x) { return x.pid && x.pid === c.pid; })[0] : gv[j++];
          if (v) c.s = v.s.map(function (x) { return slotPulito(x).nome ? x : {}; });
        });
      }
      H.Cprec = null;
      H.C = C; H.cv = 1; H.scade = Date.now() + T_COPPIE * 1000;
      var o = onPer(H.gid); o.C = H.C;
      t.aCheSiamo("Si fanno le coppie");
      bd(); rete.inviaVeloce({ t: "cp", p: H.gid, cv: H.cv, C: H.C });
      to = setTimeout(scaduto, T_COPPIE * 1000);
    }
    function scaduto() { if (H.fase !== "coppie") return; if (uiC && document.body.contains(uiC.sc)) uiC.vai(true); else inizia(); }
    // un ospite ha cambiato uno sfidante della SUA coppia
    function slot(id, m) {
      var i = +m.i, k = +m.k; if (!(i >= 0 && i < 12 && (k === 0 || k === 1)) || !H.C || H.C[i].pid !== id) return;
      H.C[i].s[k] = slotPulito(m.sl);
      if (uiC && document.body.contains(uiC.sc)) uiC.slot(i, k);
      cambiato(i, k);
    }
    // uno sfidante cambiato (da un ospite o da me): a tutti solo quello; la foto della partita dopo un attimo
    function cambiato(i, k) {
      H.cv++;
      rete.inviaVeloce({ t: "cs", p: H.gid, cv: H.cv, i: i, k: k, sl: slotPulito(H.C[i].s[k]) });
      if (!tVm) tVm = setTimeout(function () { tVm = null; if (H.fase === "coppie") bd(); }, 600);
    }
    // ----- si comincia: gli sfidanti, poi la scommessa -----
    function inizia() {
      if (H.fase !== "coppie") return;
      ferma();
      H.C.forEach(function (c) { c.s.forEach(function (sl, k) { if (!pieno(sl)) c.s[k] = { nome: "Sfidante", gen: "", em: "🙂" }; }); });   // (senza rete: niente famosi)
      H.S = sfidantiDa(H.C); H.gioc = giocDa(H.C);
      H.D = nuovoRegista(H.S, { tono: H.tono, regali: H.regali });
      var o = onPer(H.gid); o.S = H.S; o.C = H.C; o.diario = [];
      rete.inviaVeloce({ t: "sf", p: H.gid, S: H.S });
      if (H.punta) { H.fase = "punta"; H.scade = Date.now() + T_PUNTA * 1000; t.aCheSiamo("La scommessa"); bd(); to = setTimeout(finePunta, T_PUNTA * 1000); }
      else { H.fase = "gioco"; passo(); }
    }
    function chiPunta() { return presenti().map(function (p) { return p.id; }).concat(H.guarda.map(function (x) { return x.id; })); }
    function tuttiPuntato() { return chiPunta().every(function (id) { return H.punte.some(function (x) { return x.k === id; }); }); }
    function punta(id, i) {
      i = +i; if (!(i >= -1 && i < 24) || H.punte.some(function (x) { return x.k === id; })) return;
      H.punte.push({ k: id, nome: nomeDi(id), i: i });
      bd(); if (tuttiPuntato()) { ferma(); to = setTimeout(finePunta, 900); }
    }
    function finePunta() { if (H.fase !== "punta") return; ferma(); H.fase = "gioco"; passo(); }
    // ----- la partita: un momento alla volta, coi tempi di chi tiene la partita -----
    function passo() {
      ferma();
      if (H.fase !== "gioco") return;
      var q = rgProssimo(H.D, H.S, I, usate);
      if (!q) return fine();
      H.dono = null;
      if (q.k === "sponsor") {
        // 🪂 chi ha i suoi due sfidanti fuori, e chi guarda
        var chi = presenti().filter(function (p) { return !H.S.some(function (x, i) { return x.pid === p.id && H.D.P.s[i].vivo; }); }).map(function (p) { return p.id; })
          .concat(H.guarda.map(function (x) { return x.id; }));
        if (!chi.length) return passo();
        H.dono = { chi: chi, fatti: [] }; q.ms = T_DONO * 1000;
      }
      if (q.k === "vince") { q.ms = T_VINCE * 1000; salvaUsate(usate); if (H.punta) q.presi = H.punte.filter(function (p) { return p.i === q.w; }).map(function (p) { return p.nome; }); }
      var dur = (NAVIGA[q.k] ? fermo(q.ms) : q.ms) / ((window.__ARENA_PROVA || {}).veloce || 1);   // (solo le prove corrono più in fretta)
      H.item = q; H.scade = Date.now() + dur; H.da = Date.now();
      if (q.k === "intro") t.aCheSiamo((q.tipo === "via" ? "Il via" : (q.tipo === "giorno" ? "Giorno " : "Notte ") + q.g) + " · in gara " + q.n);
      bd();
      to = setTimeout(q.k === "vince" ? fine : passo, dur);
    }
    function dono(id, m) {
      var d = H.dono; if (!d || d.chi.indexOf(id) < 0 || d.fatti.indexOf(id) >= 0) return;
      var a = +m.a, o = String(m.o || "");
      d.fatti.push(id);
      if (a >= 0 && a < 24 && H.D.P.s[a] && H.D.P.s[a].vivo && M.DONI.indexOf(o) >= 0) H.D.doni.push({ a: a, o: o, da: nomeDi(id) });
      bd(); controllaDono();
    }
    // tutti i regali scelti (o chi doveva sceglierli non c'è più): si va avanti
    function controllaDono() {
      var d = H.dono; if (H.fase !== "gioco" || !d || !H.item || H.item.k !== "sponsor") return;
      if (d.chi.every(function (x) { var p = pById(x); return d.fatti.indexOf(x) >= 0 || (p ? p.via : !inGuarda(x)); })) { ferma(); H.scade = Date.now() + 1500; to = setTimeout(passo, 1500); }
    }
    function fine() {
      ferma();
      var q = H.item && H.item.k === "vince" ? H.item : null; if (!q || H.fase !== "gioco") return;
      H.cl = classificaGioc(H.gioc, H.S, q.posti, H.punte, q.w); H.vq = datiFoto(q, H.S, q.presi);   // (vq: per la 📸 foto della partita)
      H.fase = "fine"; H.dono = null; bd();
      if (t.risultato) t.risultato(H.cl.map(function (r) { return { nome: r.nome, pos: r.pos }; }));
    }
    // «Nuova partita»: tutti nella saletta (chi era arrivato tardi entra), e alla prossima le coppie di prima
    function nuova() {
      if (H.fase !== "fine") return;
      ferma(); H.Cprec = H.C; H.fase = "lobby"; H.cl = null; H.vq = null; H.item = null;
      H.players = presenti();
      H.guarda = H.guarda.filter(function (x) {
        if (x.tardi && H.players.length < MAX && t.puoSedersi(x.id, x.nome)) { H.players.push({ id: x.id, nome: x.nome }); return false; }
        return true;
      });
      bd();
    }
    t.onRivincita = nuova;

    // la «foto» per tutti: MAI le scommesse degli altri (solo chi ha puntato), MAI le coppie intere (viaggiano a parte)
    function vm() {
      var v = { fase: H.fase, codice: H.codice, pronta: H.pronta, partita: H.partita, gid: H.gid, rip: H.rip, tiene: IO, tono: H.tono,
        resta: H.fase === "lobby" || H.fase === "fine" ? 0 : Math.max(1, Math.ceil((H.scade - Date.now()) / 1000)),
        players: H.players.map(function (p) { return { id: p.id, nome: p.nome, via: !!p.via, forse: !!p.forse, omino: H.fase === "lobby" ? (p.omino || null) : undefined }; }),
        guarda: H.guarda.map(function (x) { return { id: x.id, nome: x.nome }; }) };
      if (H.fase === "coppie") { v.cv = H.cv; v.pronti = H.pronti; }
      if (H.fase === "punta") v.puntati = H.punte.map(function (x) { return x.k; });
      if (H.fase === "gioco") { v.item = H.item; v.dono = H.dono; v.rm = Math.max(0, H.scade - Date.now()); }
      if (H.fase === "fine") { v.cl = H.cl; v.vq = H.vq || null; }
      return v;
    }
    // la partita da ricordare: senza le foto del telefono (pesano: restano su questo telefono, in soloQui) e senza timer
    function ricorda() {
      if (H.fase === "lobby") return t.ricorda(null);
      var s = {};
      Object.keys(H).forEach(function (k) { if (k !== "Cprec") s[k] = H[k]; });
      s.players = H.players.map(function (p) { return { id: p.id, nome: p.nome, via: !!p.via }; });
      if (H.C) s.C = coppieSenzaFoto(H.C);
      if (H.S) s.S = H.S.map(senzaFoto);
      t.ricorda(s, { C: H.C, S: H.S, diario: onPer(H.gid).diario });
    }
    function bd() { if (tVm) { clearTimeout(tVm); tVm = null; } var v = vm(); rete.invia({ t: "vm", vm: v }); ricorda(); disegnaOn(t, v, cbHost); }

    var cbHost = { sonoHost: true, myId: IO,
      dati: function () { return { C: H.C, S: H.S }; },
      coppie: function (ui) { uiC = ui; },
      onComincia: comincia, onNuova: nuova,
      onAvanti: function () { if (H.fase === "gioco" && H.item && H.item.k === "vince") fine(); },
      // ▶ di chi tiene la partita: il momento dopo, per tutti (id = il momento che vede: un tocco vecchio non salta niente)
      onPasso: function (id) { if (H.fase === "gioco" && H.item && H.item.id === id && NAVIGA[H.item.k] && Date.now() - (H.da || 0) > 600) passo(); },
      onSlot: function (i, k) { if (H.fase === "coppie") cambiato(i, k); },
      onVia: inizia,
      onPunta: function (i) { punta(IO, i); },
      onDono: function (a, o) { dono(IO, { a: a, o: o }); },
      onEsci: function () {
        function via() { ferma(); t.ricorda(null); rete.chiudi(); t.esci(); }
        if (H.fase !== "lobby" && H.fase !== "fine") return t.conferma("Chiudere la partita per tutti?", "Gli amici tornano alla home.", "Chiudi", via);
        via();
      } };

    if (riprendo) {
      // qualche secondo di respiro (gli amici rientrano da soli col loro join), poi si va avanti da dove si era
      var resto = Math.max(RESPIRO * 1000, H.scade - Date.now());
      if (H.fase === "coppie") to = setTimeout(scaduto, resto);
      else if (H.fase === "punta") to = setTimeout(finePunta, resto);
      else if (H.fase === "gioco") { H.scade = Date.now() + resto; to = setTimeout(H.item && H.item.k === "vince" ? fine : passo, resto); }
      bd();
      if (H.C && H.fase === "coppie") rete.inviaVeloce({ t: "cp", p: H.gid, cv: H.cv, C: H.C });
      if (H.S) rete.inviaVeloce({ t: "sf", p: H.gid, S: H.S });
    } else bd();
  }

  // ----- l'ospite: disegna le foto di chi tiene la partita e manda solo le sue mosse -----
  function ospite(t, codice) {
    if (!(window.SGNet && SGNet.disponibile())) return senzaRete(t);
    var O = { rete: null, myId: null, nome: "", vm: null };
    function manda(m) { if (O.rete) O.rete.invia(m); }
    var cb = { sonoHost: false, myId: null,
      dati: function () { var o = ON; return { C: o.C, S: o.S }; },
      chiedi: function (c) { manda({ t: "chiedi", c: c }); },
      onSlot: function (i, k, sl) { manda({ t: "slot", i: i, k: k, sl: slotPulito(sl) }); },
      onPronto: function (si) { manda({ t: "pronto", si: !!si }); },
      onPunta: function (i) { manda({ t: "punta", i: i }); },
      onDono: function (a, o) { manda({ t: "dono", a: a, o: o }); },
      onEsci: function () {
        function via() { if (O.rete) O.rete.chiudi(); t.esci(); }
        if (t.guarda) return t.conferma("Smetti di guardare?", null, "Esci", via);
        if (O.vm && O.vm.fase !== "lobby" && O.vm.fase !== "fine") return t.conferma("Uscire dalla partita?", null, "Esci", via);
        via();
      } };
    if (t.nomeProfilo()) { O.nome = t.nomeProfilo(); collega(); } else chiediNome();
    function chiediNome() {
      var s = t.schermata({ icona: "🏟️", titolo: "Entra nella partita", sotto: "Stanza " + String(codice).toUpperCase(), indietro: t.esci });
      var input = t.el("input", { type: "text", placeholder: "Il tuo nome", maxlength: "16", class: "link-campo" });
      s._contenuto.appendChild(input);
      s._piede.appendChild(t.el("button", { class: "btn btn-primario", text: "Entra ▶", onclick: function () { O.nome = (input.value || "").trim().slice(0, 16) || "Amico"; collega(); } }));
      t.mostra(s);
    }
    function collega() {
      attesaSchermo(t, "Entro nella partita…");
      O.rete = SGNet.entra(codice, {
        onAperto: function (id) { O.myId = id; cb.myId = id; O.rete.invia({ t: "join", nome: O.nome, omino: t.mioOmino(O.nome) }); },
        onMsg: function (m) {
          if (!m || !m.t) return;
          if (m.to && m.to !== O.myId) return;
          if (m.t === "vm") { O.vm = m.vm; return disegnaOn(t, m.vm, cb); }
          var o = onPer(m.p);
          if (m.t === "cp") {
            var C = coppiePulite(m.C); if (!C) return;
            o.cv = Math.max(o.cv, +m.cv || 0);
            if (o.ui && document.body.contains(o.ui.sc)) o.ui.aggiorna(C); else o.C = C;
            if (O.vm) disegnaOn(t, O.vm, cb);
          } else if (m.t === "cs") {
            if (!o.C) return cb.chiedi("cp");
            var i = +m.i, k = +m.k; if (!(i >= 0 && i < 12 && (k === 0 || k === 1))) return;
            o.cv = Math.max(o.cv, +m.cv || 0);
            if (o.C[i].pid === O.myId) return;   // (la mia coppia la so io)
            var sl = slotPulito(m.sl);
            if (o.ui && document.body.contains(o.ui.sc)) o.ui.slot(i, k, sl); else o.C[i].s[k] = sl;
          } else if (m.t === "sf") {
            if (!Array.isArray(m.S) || m.S.length !== 24) return;
            o.S = m.S.map(function (x, i) { var y = slotPulito(x); return { nome: y.nome || "Sfidante", gen: y.gen || "m", foto: y.foto || "", em: y.em || "", col: /^#[0-9a-f]{6}$/i.test(x.col) ? x.col : COL_GIOCO, da: +x.da >= 0 ? +x.da : -1, di: String(x.di || "").slice(0, 16), pid: String(x.pid || "").slice(0, 40), cp: Math.floor(i / 2) }; });
            if (O.vm) disegnaOn(t, O.vm, cb);
          } else if (m.t === "dr") {
            if (o.vi) o.vi.caricaDiario(m.l); else if (Array.isArray(m.l) && m.l.length > o.diario.length) o.diario = m.l;
          }
        },
        onChiuso: function (perche) { errore(t, perche && perche.sparito ? "Chi teneva la partita non è tornato: la stanza è chiusa." : "La partita è stata chiusa."); },
        onErrore: function () { if (O.rete) O.rete.chiudi(); erroreRete(t, "Non riesco a entrare nella stanza.", collega); }
      });
      if (!O.rete) senzaRete(t);
    }
  }

  // ----- il disegno (uguale per chi tiene la partita e per gli altri) -----
  function disegnaOn(t, vm, cb) {
    if (vm.fase === "lobby") { ON = { gid: null }; return lobbyOn(t, vm, cb); }
    var o = onPer(vm.gid), dati = cb.dati();
    // chi tiene la partita è cambiato (o il gioco è ripartito): le schermate si rifanno da capo
    var ruolo = cb.sonoHost ? "h" : "o";
    if (o.t !== t || o.ruolo !== ruolo) { o.t = t; o.ruolo = ruolo; o.ui = o.vi = o.fin = o.att = null; o.n = -1; o.kp = null; o.dono = -1; }
    if (cb.sonoHost) { o.C = dati.C; o.S = dati.S; }
    if (vm.fase === "fine") { if (vm.vq && !o.S && cb.chiedi && !o.sfFine) { o.sfFine = 1; cb.chiedi("sf"); } if (o.fin && document.body.contains(o.fin)) return; o.fin = finaleOn(t, vm, cb); return; }
    var mio = vm.players.filter(function (p) { return p.id === cb.myId; })[0], gioco = !!mio && !mio.via, guardo = (vm.guarda || []).some(function (x) { return x.id === cb.myId; });
    if (vm.fase === "coppie") {
      if (!o.C) { cb.chiedi("cp"); return attesaOn(t, o, "🏟️ Si fanno le coppie…"); }
      // un pezzo perso per strada: dopo un attimo si chiedono tutte
      if (!cb.sonoHost && vm.cv > o.cv && o.cvChk !== vm.cv) { var cv = o.cvChk = vm.cv; setTimeout(function () { if (ON === o && o.cv < cv) cb.chiedi("cp"); }, 2500); }
      if (!o.ui || !document.body.contains(o.ui.sc)) {
        var im = -1; o.C.forEach(function (c, i) { if (c.da >= 0 && c.pid === cb.myId) im = i; });
        o.ui = schermataCoppie(t, o.C, { mio: t.guarda ? -1 : im, host: cb.sonoHost, cambia: cb.onSlot, pronto: cb.onPronto, onVia: cb.onVia, onEsci: cb.onEsci, targa: !!t.guarda && !t.eliminazione });
        if (cb.coppie) cb.coppie(o.ui);
        o.C = o.ui.C;
      }
      o.ui.info(vm);
      return;
    }
    // la scommessa e la partita: servono gli sfidanti
    if (!o.S) { cb.chiedi("sf"); return attesaOn(t, o, "🏟️ Arrivano gli sfidanti…"); }
    if (!o.vi || !document.body.contains(o.vi.sc)) {
      if (!cb.sonoHost && !o.diario.length) cb.chiedi("dr");
      o.vi = vista(t, o.S, { onEsci: cb.onEsci, targa: !!t.guarda && !t.eliminazione, diario: o.diario,
        nav: { avanti: cb.onPasso ? function (id) { cb.onPasso(id); } : null,
          chi: function () { var v = o.vm, p = v && v.players.filter(function (x) { return x.id === v.tiene; })[0]; return p ? p.nome : "chi tiene la partita"; } } });
      o.n = -1; o.kp = null;
    }
    var vi = o.vi; o.vm = vm;
    if (vm.fase === "punta") {
      var chi = vm.players.filter(function (p) { return !p.via; }).length + (vm.guarda || []).length, n = (vm.puntati || []).length;
      var ho = (vm.puntati || []).indexOf(cb.myId) >= 0, posso = !t.guarda && (gioco || guardo);
      var kp = "pt|" + vm.gid + "|" + (vm.rip || 0);
      if (o.kp !== kp) {
        o.kp = kp; vi.pedane();
        var nodo = vi.schedaAttesa("🎯", "La scommessa", "Prima del via ognuno punta su chi vince. Alla fine si vede chi ha indovinato.");
        nodo.appendChild(t.el("span", { class: "ar-cx-n" })); nodo.appendChild(t.el("span", { class: "ar-cx-c" }));
        t.contoAvanti(nodo.lastChild, vm.resta || T_PUNTA, null, kp, "Si parte tra ");
        o.cx = nodo;
      }
      var tx = "✓ " + n + " su " + chi + (chi === 1 ? " ha puntato" : " hanno puntato");
      if (o.cx && o.cx.firstChild.textContent !== tx) o.cx.firstChild.textContent = tx;
      if (posso && !ho && !o.punto && !vi.foglioAperto()) vi.punta("Chi vince?", "Tocca lo sfidante su cui punti: alla fine si vede chi ha indovinato.", function (i) { o.punto = true; cb.onPunta(i); });
      return;
    }
    if (vm.fase === "gioco") {
      var q = vm.item; if (!q) return;
      if (q.id !== o.n) {
        o.n = q.id;
        vi.chiudiFogli();
        var ex = {};
        if (q.k === "sponsor") ex.chi = ((vm.dono && vm.dono.chi) || []).map(function (id) { var p = vm.players.filter(function (x) { return x.id === id; })[0] || (vm.guarda || []).filter(function (x) { return x.id === id; })[0]; return p ? (p.id === cb.myId ? "tu" : p.nome) : ""; }).filter(Boolean);
        if (q.k === "vince") {
          ex.presi = q.presi || null;
          ex.piede = function () {
            if (cb.sonoHost) { var b = t.el("button", { class: "ar-btn", text: "Avanti ▶", style: "width:100%;max-width:360px;flex:none", onclick: function () { cb.onAvanti(); } }); t.contoAvanti(b, vm.resta || T_VINCE, cb.onAvanti, "vi|" + vm.gid + "|" + (vm.rip || 0)); return b; }
            var p = t.el("div", { class: "ar-vince-s" }); t.contoAvanti(p, vm.resta || T_VINCE, null, "vi|" + vm.gid + "|" + (vm.rip || 0)); return p;
          };
        }
        vi.mostra(q, ex);
        vi.tempo(NAVIGA[q.k] ? Math.max(0, +vm.rm || 0) : 0);
        if (q.k === "sponsor") { var cx = vi.sponsorConto(); if (cx) { cx.appendChild(t.el("span", { class: "ar-cx-n" })); cx.appendChild(t.el("span", { class: "ar-cx-c" })); t.contoAvanti(cx.lastChild, vm.resta || T_DONO, null, "sp|" + vm.gid + "|" + q.id + "|" + (vm.rip || 0), "Arrivano tra "); } }
      }
      if (q.k === "sponsor" && vm.dono) {
        var cx2 = vi.sponsorConto(), d = vm.dono, txd = "✓ " + d.fatti.length + " su " + d.chi.length;
        if (cx2 && cx2.firstChild && cx2.firstChild.textContent !== txd) cx2.firstChild.textContent = txd;
        var tocca = !t.guarda && d.chi.indexOf(cb.myId) >= 0 && d.fatti.indexOf(cb.myId) < 0;
        if (tocca && o.dono !== q.id && !vi.foglioAperto()) {
          o.dono = q.id;
          vi.dono("Manda un regalo", gioco ? "I tuoi sfidanti sono fuori, ma puoi aiutare chi è ancora in gara." : "Guardi la partita: puoi aiutare chi è ancora in gara.",
            (q.vivi || []).filter(function (i) { return i >= 0 && i < 24; }), function (a, ob) { cb.onDono(a, ob); });
        }
      }
    }
  }
  function attesaOn(t, o, testo) {
    if (o.att && document.body.contains(o.att)) return;
    o.att = attesaSchermo(t, testo);
  }
  function attesaSchermo(t, testo) {
    stile();
    var s = t.schermata({}); s.classList.add("ar-piena");
    var sc = t.el("div", { class: "ar-scena" }, [t.el("div", { class: "ar-attesa", html: em("🏟️", 64) + "<b>" + esc(testo) + "</b>" })]);
    s._contenuto.appendChild(sc); t.mostra(s);
    return sc;
  }
  function lobbyOn(t, vm, cb) {
    var dentro = vm.players.some(function (p) { return p.id === cb.myId; });
    var guardano = vm.guarda || [], guardo = guardano.some(function (p) { return p.id === cb.myId; });
    var extra = [];
    if (guardano.length) extra.push(t.el("p", { class: "modulo-nota", text: "👀 Guardano: " + guardano.map(function (p) { return p.id === cb.myId ? "tu" : p.nome; }).join(", ") }));
    t.lobby({ host: cb.sonoHost, codice: vm.codice, pronta: vm.pronta, min: MIN,
      vuoti: Math.max(0, MIN - vm.players.length),
      giocatori: vm.players.map(function (p, i) { return { id: p.id, nome: p.nome, omino: p.omino || null, host: vm.tiene ? p.id === vm.tiene : i === 0, tu: p.id === cb.myId }; }),
      extra: extra,
      spettatore: t.guarda ? "👀 Guardi soltanto" : guardo ? "👀 Questa volta guardi" : !cb.sonoHost && !dentro && vm.players.length >= MAX ? "👀 La stanza è piena: guardi la partita" : false,
      attesa: "Aspetta che l'host cominci!", onComincia: cb.onComincia, onEsci: cb.onEsci });
  }
  function finaleOn(t, vm, cb) {
    stile();
    var s = t.schermata({ icona: "🏟️", titolo: "Com'è finita" });
    var targa = !!t.guarda && !t.eliminazione, cl = vm.cl || [], fac = targa ? null : t.faccine();
    if (targa) s.classList.add("ar-fine-targa");
    var ol = t.el("ol", { class: "classifica" + (cl.length > 6 ? " fitta" : "") });
    cl.forEach(function (r) {
      ol.appendChild(t.el("li", { class: r.pos === 1 ? "vincitore" : "" }, [
        t.el("span", { class: "pos", text: ["🥇", "🥈", "🥉"][r.pos - 1] || r.pos + "°" }),
        t.el("span", { class: "nome", text: r.id === cb.myId ? r.nome + " (tu)" : r.nome }),
        t.el("span", { class: "punti", text: r.punti }) ]));
    });
    s._contenuto.appendChild(ol);
    // 📸 la foto della partita da mandare nel gruppo (servono gli sfidanti: chi è arrivato alla fine li chiede)
    if (vm.vq) s._contenuto.appendChild(t.el("div", { class: "ar-fine-foto" }, [tastoFoto(t, "btn btn-fantasma", function (fatto) {
      var S2 = onPer(vm.gid).S; if (!S2) { if (cb.chiedi) cb.chiedi("sf"); return fatto(false); }
      fotoArena(S2, vm.vq, cl, fatto);
    })]));
    if (fac) { fac.classList.add("fine-faccine"); s._contenuto.appendChild(fac); }
    if (!cl.some(function (r) { return r.id === cb.myId; })) s._contenuto.appendChild(t.el("p", { class: "modulo-nota", style: "text-align:center;margin-top:10px", text: "Questa partita l'hai guardata." }));
    if (!t.tastiFine(s._piede, { host: cb.sonoHost, nuova: cb.sonoHost ? cb.onNuova : null, esci: cb.onEsci })) {
      if (cb.sonoHost) s._piede.appendChild(t.el("button", { class: "btn btn-primario", text: "↻ Nuova partita (stessi amici)", onclick: cb.onNuova }));
      else s._contenuto.appendChild(t.el("p", { class: "modulo-nota", style: "text-align:center;margin-top:10px", text: "Se l'host fa un'altra partita, torni da solo nella saletta." }));
      if (!targa) s._piede.appendChild(t.el("button", { class: "btn btn-fantasma", text: "🏠 Esci", onclick: cb.onEsci }));
    }
    t.mostra(s);
    return s;
  }
  function errore(t, testo) {
    var s = t.schermata({ icona: "⚠️", titolo: "Ops" });
    s._contenuto.appendChild(t.el("p", { style: "font-size:1.05rem;line-height:1.5", text: testo }));
    s._piede.appendChild(t.el("button", { class: "btn btn-primario", text: "🏠 Torna alla home", onclick: t.esci }));
    t.mostra(s);
  }
  function erroreRete(t, testo, riprova) {
    var s = t.schermata({ icona: "📶", titolo: "Niente rete?", indietro: t.esci });
    s._contenuto.appendChild(t.el("p", { style: "font-size:1.05rem;line-height:1.5", text: testo + " Controlla la connessione e riprova." }));
    s._piede.appendChild(t.el("button", { class: "btn btn-primario", text: "↻ Riprova", onclick: riprova }));
    s._piede.appendChild(t.el("button", { class: "btn btn-fantasma", text: "🏠 Torna alla home", onclick: t.esci }));
    t.mostra(s);
  }
  function senzaRete(t) {
    var s = t.schermata({ icona: "🔗", titolo: "Serve il sito pubblicato", indietro: t.esci });
    s._contenuto.appendChild(t.el("p", { style: "font-size:1.05rem;line-height:1.5", text: "Online si gioca quando l'app è aperta dal sito pubblicato." }));
    s._piede.appendChild(t.el("button", { class: "btn btn-primario", text: "Ok", onclick: t.esci }));
    t.mostra(s);
  }

  // =====================================================================
  SG.registra({
    id: ID, nome: "L'Arena", icona: "🏟️", tema: "oro",
    descrizione: "24 sfidanti, un'isola e un solo vincitore: fate le vostre coppie e guardate come va a finire.",
    giocatoriMin: 1, giocatoriMax: 12, difficolta: 1,
    modi: [{ modo: "telefono", icona: "📱", nome: "Su questo telefono", sotto: "Ognuno fa la sua coppia, poi si guarda tutti insieme", amici: true, min: 1 }],
    postiOnline: MAX,
    ritardatari: "partita",   // chi arriva a partita cominciata guarda (punta e manda regali) ed entra alla prossima
    riprende: true,           // l'host che ricarica ritrova la partita
    riserva: true,            // se l'host sparisce, un amico la porta avanti
    regole: [
      "Nell'Arena entrano <b>24 sfidanti in 12 coppie</b>. Ognuno di voi fa la sua coppia: un amico, un famoso, chi volete. Le coppie che restano le riempie il gioco con i Bot e con <b>famosi a caso</b>.",
      "Prima del via, <b>la scommessa</b>: ognuno punta su chi vince. Alla fine si vede chi l'aveva detto.",
      "Poi si guarda: l'Arena va avanti da sola, <b>giorno e notte</b>, e racconta cosa succede. Si corre al Forziere, ci si allea, ci si tradisce, si cade nelle trappole, si scappa dal mare che sale.",
      "La mappa dice sempre <b>dove sono tutti</b>: ci si incontra nello stesso posto, ma arco e pistola arrivano anche in quello accanto. Con 📜 rileggi tutto quello che è successo.",
      "Ogni notte suona <b>il conto</b>: chi è uscito e come. Chi ha già i suoi due sfidanti fuori, ogni tanto, manda <b>un regalo dal cielo</b> a chi è ancora in gara.",
      "Se alla fine restano in due, decide il duello. Vince chi ha portato <b>lo sfidante che arriva più avanti</b>."
    ],
    riassunto: function (imp) { return [imp.tono === "leggero" ? "😅 Leggero" : "🩸 Crudo", imp.scommessa === "no" ? "" : "🎯 Scommessa", imp.regali === "no" ? "" : "🪂 Regali"].filter(Boolean).join(" · "); },
    impostazioni: function (box, dove, aiuti) {
      var el = aiuti.el;
      function scelta(chiave, titolo, voci, prima) {
        dove[chiave] = prima;
        box.appendChild(el("div", { class: "etichetta", text: titolo }));
        var g = el("div", { class: "modo-griglia", style: "display:grid;grid-template-columns:1fr 1fr;gap:8px" });
        voci.forEach(function (x) {
          var b = el("button", { class: "modo-chip" + (x[0] === prima ? " attiva" : ""), style: "justify-content:center;flex-direction:column", onclick: function () {
            dove[chiave] = x[0]; [].forEach.call(g.children, function (c) { c.className = "modo-chip"; }); b.className = "modo-chip attiva";
          } }, [el("div", { class: "mt", text: x[1] }), el("div", { class: "ms", text: x[2] })]);
          g.appendChild(b);
        });
        box.appendChild(g);
      }
      scelta("tono", "Come si racconta", [["crudo", "🩸 Crudo", "Le eliminazioni come sono"], ["leggero", "😅 Leggero", "Niente sangue: si esce e basta"]], "crudo");
      scelta("scommessa", "🎯 La scommessa", [["si", "🎯 Sì", "Prima del via: chi vince?"], ["no", "🚫 No", "Si guarda e basta"]], "si");
      scelta("regali", "🪂 I regali dal cielo", [["si", "🪂 Sì", "Chi è fuori aiuta chi gioca"], ["no", "🚫 No", "L'Arena fa da sola"]], "si");
    },
    avvia: function (t) {
      stile();
      if (t.linkParams && t.linkParams.stanza) return ospite(t, t.linkParams.stanza);   // entrato da un invito (o dalla Sala)
      if ((t.impostazioni || {}).modo === "online") return host(t);
      var chi = (t.giocatori || []).join("|");
      var C = ULTIME && ULTIME.chi === chi ? ULTIME.C : nuoveCoppie((t.giocatori || []).map(function (n) { return { nome: n, e: emojiDi(t, n) }; }));
      schermataCoppie(t, C);
    }
  });
})();

