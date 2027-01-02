/* =========================================================
   DATI — Tema "Sopravvivenza Zombie" per il gioco "L'Asta"
   4 round; ogni round ha carte divise in tre fasce:
   A (le migliori), B (medie), C (scarti).
   Le fasce sono ragionate sul tema: conta ciò che è silenzioso,
   resistente, difendibile e senza bisogno di carburante o munizioni.
   Aggiungere un tema qui NON richiede di toccare il gioco.
   ========================================================= */
(window.SG_ASTA_TEMI = window.SG_ASTA_TEMI || []).push({
  id: "zombie",
  nome: "Sopravvivenza Zombie",
  icona: "🧟",
  sottotitolo: "Costruisci il kit che ti salva la pelle",
  scenari: [ { emoji: "🧟", testo: "Gli zombie sfondano la porta: chi arriva vivo a domani mattina?" }, { emoji: "🌉", testo: "Il ponte è crollato: chi attraversa la città infestata da solo?" }, { emoji: "🏚️", testo: "Un mese chiusi in cantina: chi resiste senza impazzire?" } ],
  round: [
    {
      nome: "L'Arma", icona: "🔪",
      A: [
        { nome: "Katana Affilata a Mano", emoji: "🗡️", f: "spade" },
        { nome: "Machete da Giungla", emoji: "🔪", f: "machete" },
        { nome: "Balestra Silenziosa con Dardi Infiniti", emoji: "🏹", f: "balestra" },
        { nome: "Ascia da Pompiere Pesante", emoji: "🪓", f: "asce" },
        { nome: "Lancia Artigianale in Acciaio", emoji: "🔱", f: "lunghe" },
        { nome: "Alabarda da Torre", emoji: "⚔️", f: "lunghe" },
        { nome: "Mazzafrusto Medievale", emoji: "🔗" },
        { nome: "Coltello da Sopravvivenza Militare", emoji: "🪒", f: "lama" },
        { nome: "Spranga da Cantiere in Titanio", emoji: "🔩" },
        { nome: "Martello da Fabbro", emoji: "🔨", f: "botta" },
        { nome: "Piccozza da Alpinista", emoji: "⛏️" },
        { nome: "Spada Bastarda Forgiata", emoji: "🗡️", f: "spade" },
        { nome: "Tridente da Gladiatore", emoji: "🔱", f: "lunghe" },
        { nome: "Spadone a Due Mani", emoji: "⚔️", f: "spade" },
        { nome: "Balestra a Ripetizione Automatica", emoji: "🏹", f: "balestra" },
        { nome: "Tomahawk da Combattimento", emoji: "🪓", f: "asce" },
        { nome: "Falcione Affilato", emoji: "🔪", f: "lunghe" },
        { nome: "Scudo Antisommossa e Manganello", emoji: "🛡️" },
        { nome: "Arco Composto Professionale", emoji: "🏹", f: "balestra" },
        { nome: "Machete Kukri Gurkha", emoji: "🔪", f: "machete" },
        { nome: "Arpione Subacqueo", emoji: "🎣" },
        { nome: "Bastone da Combattimento", emoji: "🎋" },
        { nome: "Lanciafiamme Militare", emoji: "🔥", f: "fuoco" },
        { nome: "Cassa di Granate", emoji: "💣", f: "fuoco" },
        { nome: "Trappole per Orsi", emoji: "🐻" },
        { nome: "Mazza da Demolizione", emoji: "🏗️", f: "botta" },
        { nome: "Fucile di Precisione col Silenziatore", emoji: "🎯" },
        { nome: "Pala da Trincea", emoji: "🕳️", f: "campagna" },
        { nome: "Cesoie Idrauliche da Soccorso", emoji: "✂️" },
        { nome: "Cannone Sparareti", emoji: "🕸️" },
        { nome: "Fucile d'Assalto Militare", emoji: "svg:mitra", f: "mitra" },
        { nome: "Armatura da Cavaliere con Spada", emoji: "🤺" },
        { nome: "Cannone ad Acqua dei Pompieri", emoji: "🚒" },
        { nome: "Ariete da Sfondamento", emoji: "🐏" },
        { nome: "Filo Spinato in Rotoli", emoji: "🌵" },
        { nome: "Catapulta Medievale", emoji: "🏰" },
        { nome: "Naginata Giapponese", emoji: "⛩️", f: "lunghe" },
        { nome: "Motosega Professionale", emoji: "🌲", f: "motosega" },
        { nome: "Ascia Bipenne Vichinga", emoji: "🧔", f: "asce" },
        { nome: "Pungolo Elettrico", emoji: "🐂" },
        { nome: "Sciabola da Cavalleria", emoji: "🐎", f: "spade" },
        { nome: "Cannone da Nave Pirata", emoji: "🏴‍☠️" }
      ],
      B: [
        { nome: "Mazza Chiodata", emoji: "🏏", f: "botta" },
        { nome: "Piede di Porco", emoji: "🛠️" },
        { nome: "Pistola 9mm con Pochi Colpi", emoji: "svg:pistola" },
        { nome: "Motosega Rumorosa con Poco Carburante", emoji: "🪚", f: "motosega" },
        { nome: "Estintore Pesante", emoji: "🧯" },
        { nome: "Coltello da Caccia", emoji: "🔪", f: "lama" },
        { nome: "Tirapugni in Ottone", emoji: "🥊" },
        { nome: "Fucile a Pompa che Fa Troppo Rumore", emoji: "svg:fucile", f: "fucili" },
        { nome: "Pistola Lanciarazzi", emoji: "🚨" },
        { nome: "Chiodatrice da Cantiere", emoji: "📌" },
        { nome: "Fionda Rinforzata", emoji: "🪨" },
        { nome: "Falce da Grano", emoji: "🌾", f: "campagna" },
        { nome: "Cacciavite Affilato", emoji: "🪛" },
        { nome: "Manganello Antisommossa in Legno", emoji: "🪵" },
        { nome: "Sciabola da Collezione Non Affilata", emoji: "🗡️", f: "spade" },
        { nome: "Frusta di Cuoio", emoji: "🪢" },
        { nome: "Zappa da Giardino", emoji: "⚒️", f: "campagna" },
        { nome: "Fucile da Caccia a Canna Mozza", emoji: "svg:mozza", f: "fucili" },
        { nome: "Tubo di Piombo Arrugginito", emoji: "⚙️" },
        { nome: "Catena di Ferro", emoji: "⛓️" },
        { nome: "Mitragliatrice Leggera", emoji: "svg:mitra", f: "mitra" },
        { nome: "Calzino Pieno di Sassi", emoji: "🧦" },
        { nome: "Mazza da Golf", emoji: "⛳", f: "sport" },
        { nome: "Idropulitrice a Batteria", emoji: "💦" },
        { nome: "Martello Pneumatico", emoji: "🚧" },
        { nome: "Remo di Legno", emoji: "🚣" },
        { nome: "Trapano a Batteria", emoji: "🔋" },
        { nome: "Mannaia del Macellaio", emoji: "🥩", f: "lama" },
        { nome: "Boomerang", emoji: "🔄" },
        { nome: "Forcone da Fienile", emoji: "🐄", f: "campagna" },
        { nome: "Bottiglie Incendiarie", emoji: "🍾", f: "fuoco" },
        { nome: "Fuochi d'Artificio", emoji: "🎆", f: "fuoco" },
        { nome: "Stecca da Biliardo", emoji: "🎱", f: "sport" },
        { nome: "Decespugliatore", emoji: "🌿", f: "campagna" },
        { nome: "Smerigliatrice Angolare", emoji: "✨" },
        { nome: "Bastone Accalappiacani", emoji: "🐶" },
        { nome: "Tagliasiepi", emoji: "🌳", f: "campagna" },
        { nome: "Rastrello da Giardino", emoji: "🍂", f: "campagna" },
        { nome: "Padella di Ghisa", emoji: "🥘", f: "padelle" },
        { nome: "Mattarello della Nonna", emoji: "👵" },
        { nome: "Mazza da Baseball", emoji: "⚾", f: "botta" },
        { nome: "Lazo da Cowboy", emoji: "🤠" },
        { nome: "Candelabro di Bronzo", emoji: "🕯️" },
        { nome: "Bastone da Passeggio", emoji: "🦯" },
        { nome: "Bocce di Metallo", emoji: "⚪", f: "sport" },
        { nome: "Chiave Inglese Gigante", emoji: "🔧" },
        { nome: "Fucile da Paintball", emoji: "🎨" }
      ],
      C: [
        { nome: "Padella Bucata", emoji: "🍳", f: "padelle" },
        { nome: "Righello di Plastica", emoji: "📏" },
        { nome: "Spazzolone per Cessi", emoji: "🚽" },
        { nome: "Ombrello Rotto", emoji: "☂️" },
        { nome: "Forchetta da Insalata", emoji: "🍴", f: "posate" },
        { nome: "Pistola Nerf Giocattolo", emoji: "🧸", f: "giochi" },
        { nome: "Spada di Legno Balsa", emoji: "🪵", f: "spade" },
        { nome: "Cucchiaio da Minestra", emoji: "🥄", f: "posate" },
        { nome: "Bacchetta Magica Giocattolo", emoji: "🪄", f: "giochi" },
        { nome: "Sciabola Gonfiabile", emoji: "🎈", f: "spade" },
        { nome: "Ciabatta Infradito", emoji: "🩴" },
        { nome: "Gruccia di Plastica", emoji: "🪝" },
        { nome: "Giornale Arrotolato", emoji: "📰" },
        { nome: "Pistola ad Acqua", emoji: "🔫", f: "giochi" },
        { nome: "Racchetta da Ping Pong", emoji: "🏓", f: "sport" },
        { nome: "Baguette Rafferma", emoji: "🥖", f: "cibo" },
        { nome: "Pesce Surgelato", emoji: "🐟", f: "cibo" },
        { nome: "Acchiappamosche", emoji: "🦟" },
        { nome: "Matita Spuntata", emoji: "✏️" },
        { nome: "Yo-Yo", emoji: "🪀", f: "giochi" },
        { nome: "Grattugia per il Formaggio", emoji: "🧀", f: "cibo" },
        { nome: "Scopa di Saggina", emoji: "🧹" },
        { nome: "Paletta da Spiaggia", emoji: "🏖️" },
        { nome: "Tagliaunghie", emoji: "💅" },
        { nome: "Palloncino d'Acqua", emoji: "💧" },
        { nome: "Mestolo Bucato", emoji: "🥣", f: "posate" },
        { nome: "Borsetta della Nonna", emoji: "👜" }
      ]
    },
    {
      nome: "Il Rifugio", icona: "🏠",
      A: [
        { nome: "Base Militare Fortificata", emoji: "🪖" },
        { nome: "Bunker Anti-Atomico Sotterraneo", emoji: "🛡️", f: "bunker" },
        { nome: "Carcere di Massima Sicurezza", emoji: "🔒", f: "prigioni" },
        { nome: "Faro sull'Isolotto", emoji: "🗼", f: "isole" },
        { nome: "Diga Idroelettrica con Energia Infinita", emoji: "🌊" },
        { nome: "Nave Cargo al Largo", emoji: "🚢", f: "navi" },
        { nome: "Piattaforma Petrolifera Oceanica", emoji: "🛢️" },
        { nome: "Castello Medievale con Mura Alte", emoji: "🏰" },
        { nome: "Silo Missilistico Dismesso", emoji: "🚀", f: "bunker" },
        { nome: "Base Segreta nel Ghiacciaio", emoji: "🧊", f: "gelo" },
        { nome: "Sottomarino Nucleare", emoji: "🛥️", f: "navi" },
        { nome: "Isola Privata Senza Ponti", emoji: "🏝️", f: "isole" },
        { nome: "Fortezza Volante Dirigibile", emoji: "🛩️" },
        { nome: "Bunker della Zecca dello Stato", emoji: "🏦", f: "soldi" },
        { nome: "Ospedale Fortificato e Sigillato", emoji: "🏥" },
        { nome: "Monastero sulla Rupe Inaccessibile", emoji: "🏯", f: "monte" },
        { nome: "Cittadella Sotterranea", emoji: "🧱", f: "bunker" },
        { nome: "Portaerei Militare", emoji: "⚓", f: "navi" },
        { nome: "Base Aerospaziale Chiusa", emoji: "🛰️" },
        { nome: "Caveau di una Banca Svizzera", emoji: "💰", f: "soldi" },
        { nome: "Torre di Controllo", emoji: "📡" },
        { nome: "Miniera Sotterranea", emoji: "🕳️", f: "bunker" },
        { nome: "Ambasciata Blindata", emoji: "🏛️" },
        { nome: "Fortezza nel Deserto", emoji: "🏜️" },
        { nome: "Palafitta in Mezzo al Lago", emoji: "🛶", f: "acqua" },
        { nome: "Osservatorio in Vetta", emoji: "🔭", f: "monte" },
        { nome: "Stazione di Ricerca in Antartide", emoji: "🐧", f: "gelo" },
        { nome: "Grotta Dietro la Cascata", emoji: "💧", f: "grotta" },
        { nome: "Cabina in Cima alla Pala Eolica", emoji: "🌬️", f: "alto" },
        { nome: "Funivia Ferma a Metà Montagna", emoji: "🚡", f: "alto" },
        { nome: "Cantina Scavata nella Roccia", emoji: "🍷", f: "grotta" },
        { nome: "Laboratorio di Massima Sicurezza", emoji: "🧪" },
        { nome: "Tempio in Cima a Mille Gradini", emoji: "🛕", f: "monte" },
        { nome: "Rifugio Antiaereo Arredato", emoji: "🥫", f: "bunker" },
        { nome: "Fortezza a Stella col Fossato", emoji: "⭐" },
        { nome: "Casa Galleggiante nella Laguna", emoji: "🦩", f: "acqua" },
        { nome: "Eremo Scavato nella Parete", emoji: "⛰️", f: "monte" },
        { nome: "Tenuta col Muro di Cinta", emoji: "🍇" },
        { nome: "Centrale Elettrica Recintata", emoji: "🔌" },
        { nome: "Attico con Ascensore Privato", emoji: "🌆", f: "alto" },
        { nome: "Cupola con l'Orto Dentro", emoji: "🥬" },
        { nome: "Centro Dati Blindato", emoji: "💾" },
        { nome: "Accademia Militare", emoji: "🎖️" },
        { nome: "Nave Ospedale in Rada", emoji: "⛑️", f: "navi" },
        { nome: "Rocca a Picco sul Mare", emoji: "🌅" },
        { nome: "Torre dell'Acquedotto", emoji: "🚰", f: "alto" },
        { nome: "Casa sul Ponte Levatoio", emoji: "🌉" },
        { nome: "Cava di Marmo con un Solo Ingresso", emoji: "⛏️" },
        { nome: "Commissariato Blindato", emoji: "👮" },
        { nome: "Yacht all'Ancora", emoji: "🍾", f: "navi" }
      ],
      B: [
        { nome: "Centro Commerciale", emoji: "🏬" },
        { nome: "Caserma dei Pompieri", emoji: "🚒" },
        { nome: "Fattoria con Recinto", emoji: "🏡" },
        { nome: "Baita in Montagna", emoji: "🏔️", f: "monte" },
        { nome: "Camper Blindato", emoji: "🚐" },
        { nome: "Chiesa di Pietra", emoji: "⛪" },
        { nome: "Scuola Media", emoji: "🏫", f: "scuole" },
        { nome: "Grattacielo Uffici", emoji: "🏢" },
        { nome: "Stadio di Calcio", emoji: "🏟️" },
        { nome: "Supermercato di Quartiere", emoji: "🏪" },
        { nome: "Università con Campus", emoji: "🎓", f: "scuole" },
        { nome: "Prigione Abbandonata da Pulire", emoji: "🔓", f: "prigioni" },
        { nome: "Villaggio Turistico Recintato", emoji: "🏖️" },
        { nome: "Molo Portuale con Barricate", emoji: "⚓" },
        { nome: "Magazzino Industriale", emoji: "🏭" },
        { nome: "Nave da Crociera con Potenziali Infetti", emoji: "🛳️", f: "navi" },
        { nome: "Villa del Sindaco", emoji: "🏘️" },
        { nome: "Concessionaria d'Auto con Vetrate", emoji: "🚗" },
        { nome: "Stazione della Metropolitana", emoji: "🚇", f: "treni" },
        { nome: "Deposito Ferroviario", emoji: "🚉", f: "treni" },
        { nome: "Rifugio Alpino Affollato", emoji: "🎿", f: "monte" },
        { nome: "Teatro Comunale", emoji: "🎭", f: "spettacolo" },
        { nome: "Cinema Multisala", emoji: "🎬", f: "spettacolo" },
        { nome: "Biblioteca", emoji: "📚" },
        { nome: "Museo di Storia Naturale", emoji: "🦖", f: "animali" },
        { nome: "Acquario", emoji: "🐠", f: "animali" },
        { nome: "Mulino a Vento", emoji: "🌾" },
        { nome: "Campanile del Paese", emoji: "🔔" },
        { nome: "Motel sulla Statale", emoji: "🛏️" },
        { nome: "Piscina Comunale Vuota", emoji: "🏊" },
        { nome: "Aeroporto di Provincia", emoji: "🛬" },
        { nome: "Ristorante con Cella Frigorifera", emoji: "🍽️" },
        { nome: "Soffitta con la Botola", emoji: "🕯️", f: "alto" },
        { nome: "Zoo Chiuso", emoji: "🦁", f: "animali" },
        { nome: "Palestra", emoji: "🏋️" },
        { nome: "Scuola di Danza", emoji: "🩰" },
        { nome: "Ufficio Postale", emoji: "📮" },
        { nome: "Tribunale", emoji: "⚖️" },
        { nome: "Pizzeria col Forno a Legna", emoji: "🍕" },
        { nome: "Terme coi Vapori", emoji: "♨️" },
        { nome: "Lavanderia a Gettoni", emoji: "🧺" },
        { nome: "Negozio di Strumenti Musicali", emoji: "🎸" },
        { nome: "Fabbrica di Cioccolato", emoji: "🍫" },
        { nome: "Municipio", emoji: "📜" },
        { nome: "Casello Autostradale", emoji: "🛣️" },
        { nome: "Sala Giochi", emoji: "🕹️" },
        { nome: "Pista di Pattinaggio", emoji: "⛸️" },
        { nome: "Cantiere con la Gru", emoji: "🚧" },
        { nome: "Discoteca", emoji: "🕺" },
        { nome: "Caseificio", emoji: "🧀" }
      ],
      C: [
        { nome: "Tenda da Campeggio", emoji: "⛺" },
        { nome: "Panchina al Parco", emoji: "🪑" },
        { nome: "Stanza di Cartone", emoji: "📦", f: "scatole" },
        { nome: "Casa sull'Albero", emoji: "🌳" },
        { nome: "Bagno Chimico", emoji: "🚻", f: "cabine" },
        { nome: "Gazebo da Giardino", emoji: "⛱️", f: "ombra" },
        { nome: "Cabina Telefonica", emoji: "☎️", f: "cabine" },
        { nome: "Casetta per Cani", emoji: "🐕" },
        { nome: "Igloo di Neve in Primavera", emoji: "⛄", f: "gelo" },
        { nome: "Fortino di Cuscini", emoji: "🛋️" },
        { nome: "Ombrellone da Spiaggia", emoji: "☂️", f: "ombra" },
        { nome: "Baracca di Lamiera", emoji: "🛖" },
        { nome: "Serra di Vetro Esposta", emoji: "🪟" },
        { nome: "Autolavaggio Abbandonato", emoji: "🚿" },
        { nome: "Castello Gonfiabile", emoji: "🎪" },
        { nome: "Buca nella Sabbia", emoji: "🏖️" },
        { nome: "Scatolone del Frigorifero", emoji: "🧊", f: "scatole" },
        { nome: "Cabina per Fototessere", emoji: "📸", f: "cabine" },
        { nome: "Cassonetto della Spazzatura", emoji: "🗑️" },
        { nome: "Fermata dell'Autobus", emoji: "🚏" },
        { nome: "Armadio a Due Ante", emoji: "🚪", f: "casa" },
        { nome: "Pollaio", emoji: "🐔" },
        { nome: "Vasca da Bagno", emoji: "🛁", f: "casa" },
        { nome: "Edicola", emoji: "🗞️", f: "cabine" },
        { nome: "Sotto il Letto", emoji: "🛌", f: "casa" },
        { nome: "Chiosco dei Gelati", emoji: "🍦", f: "cabine" },
        { nome: "Auto Senza Ruote", emoji: "🚙" },
        { nome: "Ascensore Bloccato", emoji: "🔼" },
        { nome: "Covone di Fieno", emoji: "🐄" },
        { nome: "Cespuglio", emoji: "🌿" },
        { nome: "Sotto il Tavolino del Bar", emoji: "🍹" },
        { nome: "Cabina della Spiaggia", emoji: "👙", f: "cabine" },
        { nome: "Barca in Secca", emoji: "⛵" },
        { nome: "Pozzo Asciutto", emoji: "⛲" },
        { nome: "Dietro la Tenda della Doccia", emoji: "🧼", f: "casa" },
        { nome: "Casetta degli Attrezzi", emoji: "🧰" },
        { nome: "Tubo di Cemento", emoji: "⭕" },
        { nome: "Camerino del Negozio", emoji: "👗", f: "cabine" },
        { nome: "Vetrina del Negozio", emoji: "👠" },
        { nome: "Cabina della Ruota Panoramica", emoji: "🎡", f: "alto" },
        { nome: "Labirinto di Siepi", emoji: "🌀" },
        { nome: "Guardiola del Parcheggio", emoji: "🅿️", f: "cabine" }
      ]
    },
    {
      nome: "Il Trasporto", icona: "🚗",
      A: [
        { nome: "Fuoristrada Corazzato", emoji: "🚙", f: "fuoristrada" },
        { nome: "Camion Militare Blindato", emoji: "🚛", f: "blindati" },
        { nome: "Barca a Motore Veloce", emoji: "🚤", f: "mare" },
        { nome: "Elicottero con Pilota", emoji: "🚁", f: "elic" },
        { nome: "Furgone Portavalori", emoji: "🚓", f: "blindati" },
        { nome: "Treno Merci Blindato", emoji: "🚂", f: "treni" },
        { nome: "Aereo Cargo Militare", emoji: "✈️", f: "aerei" },
        { nome: "Veicolo Anfibio", emoji: "🌊" },
        { nome: "Nave Rompighiaccio", emoji: "🧊" },
        { nome: "Slitta Cingolata delle Nevi", emoji: "❄️", f: "gelo" },
        { nome: "Autobotte con Carburante", emoji: "⛽", f: "cisterne" },
        { nome: "Carro Armato Leggero", emoji: "🛡️", f: "blindati" },
        { nome: "Veicolo Esplorazione Spaziale", emoji: "🛰️" },
        { nome: "Hovercraft Militare", emoji: "💨" },
        { nome: "Sottomarino Tascabile", emoji: "🛥️", f: "sotto" },
        { nome: "Jeep 4x4 con Mitragliatrice", emoji: "🪖", f: "fuoristrada" },
        { nome: "Furgone della SWAT", emoji: "👮", f: "blindati" },
        { nome: "Mezzo Blindato Antisommossa", emoji: "🛡️", f: "blindati" },
        { nome: "Elicottero d'Assalto", emoji: "🚁", f: "elic" },
        { nome: "Treno Blindato ad Alta Velocità", emoji: "🚄", f: "treni" },
        { nome: "Moto da Enduro", emoji: "🏍️" },
        { nome: "Jet Privato", emoji: "🛩️", f: "aerei" },
        { nome: "Idrovolante", emoji: "🛫", f: "aerei" },
        { nome: "Monster Truck", emoji: "💪" },
        { nome: "Autoscala dei Pompieri", emoji: "🚒", f: "camion" },
        { nome: "Spazzaneve Gigante", emoji: "🌨️", f: "camion" },
        { nome: "Dumper da Cava", emoji: "🏗️", f: "camion" },
        { nome: "Mietitrebbia", emoji: "🌽", f: "campi" },
        { nome: "Auto da Rally", emoji: "🏁" },
        { nome: "Aliscafo", emoji: "⛴️", f: "mare" },
        { nome: "Peschereccio d'Altura", emoji: "🐟", f: "mare" },
        { nome: "Autobus Blindato per Detenuti", emoji: "🔒", f: "bus" },
        { nome: "Dune Buggy", emoji: "🏖️" },
        { nome: "Berlina Blindata", emoji: "🕴️", f: "blindati" },
        { nome: "Auto Sportiva da Trecento all'Ora", emoji: "🚀" },
        { nome: "Traghetto", emoji: "🛳️", f: "mare" },
        { nome: "Camper Fuoristrada", emoji: "🏔️", f: "camper" },
        { nome: "Trattore Cingolato", emoji: "🐛", f: "campi" },
        { nome: "Elicottero Antincendio", emoji: "💧", f: "elic" },
        { nome: "Motoslitta", emoji: "⛄", f: "gelo" },
        { nome: "Autobus Anfibio", emoji: "🦆", f: "bus" },
        { nome: "Autotreno", emoji: "🛣️", f: "camion" },
        { nome: "Escavatore Cingolato", emoji: "🦾", f: "camion" },
        { nome: "Dirigibile", emoji: "☁️", f: "aerei" },
        { nome: "Motovedetta della Guardia Costiera", emoji: "⚓", f: "mare" },
        { nome: "Locomotiva a Vapore", emoji: "♨️", f: "treni" },
        { nome: "Camion da Rally nel Deserto", emoji: "🐫" },
        { nome: "Rimorchiatore", emoji: "🔗", f: "mare" },
        { nome: "Pala Caricatrice", emoji: "🚧", f: "camion" },
        { nome: "Deltaplano a Motore", emoji: "🦅", f: "aerei" }
      ],
      B: [
        { nome: "Trattore Robusto", emoji: "🚜", f: "campi" },
        { nome: "Cavallo Docile", emoji: "🐴", f: "animali" },
        { nome: "Bici da Corsa Veloce ma Vulnerabile", emoji: "🚲", f: "bici" },
        { nome: "Furgone del Pane", emoji: "🚚" },
        { nome: "Auto Familiare", emoji: "🚗" },
        { nome: "Scooter 50cc", emoji: "🛵" },
        { nome: "Gommone a Remi", emoji: "🛶", f: "mare" },
        { nome: "Pulmino Scolastico Giallo", emoji: "🚌", f: "bus" },
        { nome: "Pickup Arrugginito", emoji: "🛻" },
        { nome: "Roulotte Trainata Lenta", emoji: "🚐", f: "camper" },
        { nome: "Barca a Vela", emoji: "⛵", f: "mare" },
        { nome: "Rimorchio Agricolo", emoji: "🌾", f: "campi" },
        { nome: "Moto d'Acqua", emoji: "💦" },
        { nome: "Monopattino Elettrico", emoji: "⚡", f: "monop" },
        { nome: "Furgoncino dei Gelati con Sirena", emoji: "🍦" },
        { nome: "Betoniera da Cantiere", emoji: "🧱", f: "camion" },
        { nome: "Quad Fuoristrada Rumoroso", emoji: "🏜️" },
        { nome: "Auto Ibrida Silenziosa ma Bassa", emoji: "🔇" },
        { nome: "Camper degli Anni 80", emoji: "🏕️", f: "camper" },
        { nome: "Camion della Spazzatura", emoji: "🗑️", f: "camion" },
        { nome: "Zattera di Fortuna", emoji: "🪵", f: "mare" },
        { nome: "Autocisterna Civile", emoji: "🛢️", f: "cisterne" },
        { nome: "Ambulanza", emoji: "🚑" },
        { nome: "Taxi", emoji: "🚕" },
        { nome: "Mongolfiera", emoji: "🎏" },
        { nome: "Moto con Sidecar", emoji: "🥽" },
        { nome: "Autobus a Due Piani", emoji: "🚍", f: "bus" },
        { nome: "Carro Attrezzi", emoji: "🔧", f: "camion" },
        { nome: "Furgone dei Traslochi", emoji: "📦", f: "camion" },
        { nome: "Tram", emoji: "🚋" },
        { nome: "Muletto", emoji: "🏭" },
        { nome: "Limousine", emoji: "🎩" },
        { nome: "Carrello Ferroviario a Mano", emoji: "🛤️" },
        { nome: "Cammello", emoji: "🐪", f: "animali" },
        { nome: "Bici Elettrica", emoji: "🔌", f: "bici" },
        { nome: "Moto del Postino", emoji: "✉️" },
        { nome: "Canoa", emoji: "🚣", f: "mare" },
        { nome: "Carrozza coi Cavalli", emoji: "👑", f: "animali" },
        { nome: "Slitta coi Cani", emoji: "🐕", f: "animali" },
        { nome: "Furgone del Pescivendolo", emoji: "🐠" },
        { nome: "Auto della Nonna", emoji: "👵" },
        { nome: "Auto d'Epoca", emoji: "📻" },
        { nome: "Carro Funebre", emoji: "⚰️" },
        { nome: "Decappottabile", emoji: "😎" },
        { nome: "Parapendio", emoji: "🪂" },
        { nome: "Autobus di Linea", emoji: "🎫", f: "bus" },
        { nome: "Tre Ruote del Fruttivendolo", emoji: "🍉" },
        { nome: "Furgone a Fiori", emoji: "🌼" },
        { nome: "Auto della Scuola Guida", emoji: "🔰" },
        { nome: "Furgone degli Hamburger", emoji: "🍔" }
      ],
      C: [
        { nome: "Monopattino Scarico", emoji: "🛴", f: "monop" },
        { nome: "Pattini a Rotelle su Strada Sterrata", emoji: "🛼" },
        { nome: "Carrello della Spesa", emoji: "🛒" },
        { nome: "Skateboard Rotto", emoji: "🛹" },
        { nome: "Tandem Arrugginito", emoji: "🚴", f: "bici" },
        { nome: "Passeggino per Neonati", emoji: "🍼" },
        { nome: "Triciclo per Bambini", emoji: "👶" },
        { nome: "Sedia a Rotelle da Ufficio", emoji: "🪑" },
        { nome: "Auto a Pedali Giocattolo", emoji: "🧸" },
        { nome: "Slitta Senza Neve", emoji: "🛷", f: "gelo" },
        { nome: "Monociclo da Circo", emoji: "🤹" },
        { nome: "Carriola Bucata", emoji: "⚒️" },
        { nome: "Trampoli di Legno", emoji: "🦵" },
        { nome: "Bastone a Molla Pogo Stick", emoji: "🦘" },
        { nome: "Hoverboard Senza Batteria", emoji: "🔋" },
        { nome: "Go-Kart da Pista", emoji: "🏎️" },
        { nome: "Pedalò a Forma di Cigno", emoji: "🦢", f: "mare" },
        { nome: "Macchinina dell'Autoscontro", emoji: "🎡" },
        { nome: "Trenino Turistico", emoji: "🚞" },
        { nome: "Trattorino Tagliaerba", emoji: "🌱", f: "campi" },
        { nome: "Mucca", emoji: "🐮", f: "animali" },
        { nome: "Letto d'Ospedale con le Ruote", emoji: "🏥" },
        { nome: "Auto da Golf", emoji: "⛳" },
        { nome: "Risciò", emoji: "🧺" },
        { nome: "Struzzo", emoji: "🐦", f: "animali" },
        { nome: "Materassino Gonfiabile", emoji: "🌴", f: "mare" },
        { nome: "Bici Senza Catena", emoji: "⛓️", f: "bici" },
        { nome: "Pattini da Ghiaccio", emoji: "⛸️" },
        { nome: "Sci Senza Neve", emoji: "🎿", f: "gelo" },
        { nome: "Tavola da Surf", emoji: "🏄", f: "mare" },
        { nome: "Carretto dei Gelati", emoji: "🍧" },
        { nome: "Carrello dei Bagagli", emoji: "🛄" },
        { nome: "Pony", emoji: "🦄", f: "animali" }
      ]
    },
    {
      nome: "Il Compagno", icona: "🤝",
      A: [
        { nome: "Medico Chirurgo", emoji: "🩺", f: "medici" },
        { nome: "Soldato Scelto Addestrato", emoji: "🪖", f: "soldati" },
        { nome: "Meccanico Geniale", emoji: "🔧" },
        { nome: "Agricoltore Esperto in Colture", emoji: "🌾" },
        { nome: "Ex Cacciatore di Sopravvivenza", emoji: "🎯", f: "boschi" },
        { nome: "Infermiera di Guerra", emoji: "💉", f: "medici" },
        { nome: "Ingegnere Strutturale", emoji: "🏗️", f: "mastri" },
        { nome: "Botanico Esperto di Erbe Mediche", emoji: "🌿" },
        { nome: "Ex Ranger Forestale", emoji: "🌲", f: "boschi" },
        { nome: "Cecchino Addestrato", emoji: "🎖️", f: "soldati" },
        { nome: "Maestro di Sopravvivenza", emoji: "🏕️", f: "boschi" },
        { nome: "Fabbro Artigiano", emoji: "🔨" },
        { nome: "Esperto di Esplosivi Militari", emoji: "💥" },
        { nome: "Pilota di Elicotteri", emoji: "🚁" },
        { nome: "Ex Agente delle Forze Speciali", emoji: "🕶️", f: "soldati" },
        { nome: "Mastro Costruttore", emoji: "🧱", f: "mastri" },
        { nome: "Guida Alpina Esperta", emoji: "🧗" },
        { nome: "Tiratore con l'Arco Olimpionico", emoji: "🏹" },
        { nome: "Medico di Campo", emoji: "⛑️", f: "medici" },
        { nome: "Veterano di Guerra Sopravvissuto", emoji: "🎗️", f: "soldati" },
        { nome: "Veterinario Esperto", emoji: "🐾" },
        { nome: "Idraulico Esperto", emoji: "🚰", f: "idraulici" },
        { nome: "Ex Vigile del Fuoco", emoji: "🚒" },
        { nome: "Capitano di Lungo Corso", emoji: "⚓" },
        { nome: "Virologa", emoji: "🦠" },
        { nome: "Speleologo", emoji: "🔦" },
        { nome: "Cane Lupo Addestrato", emoji: "🐺", f: "bestie" },
        { nome: "Falconiere col Suo Falco", emoji: "🦅", f: "bestie" },
        { nome: "Astronauta", emoji: "🚀", f: "freddo" },
        { nome: "Campionessa di Scherma", emoji: "🤺" },
        { nome: "Esploratrice Polare", emoji: "🧊", f: "freddo" },
        { nome: "Scassinatore di Professione", emoji: "🔑" },
        { nome: "Campione di Parkour", emoji: "🏃‍♂️" },
        { nome: "Sommozzatrice", emoji: "🤿" },
        { nome: "Farmacista", emoji: "💊", f: "medici" },
        { nome: "Addestratrice di Cani da Soccorso", emoji: "🦮", f: "bestie" },
        { nome: "Comandante di Sottomarino", emoji: "🌊" },
        { nome: "Campionessa di Lotta", emoji: "🤼" },
        { nome: "Controfigura del Cinema", emoji: "🎬" },
        { nome: "Inventrice", emoji: "🧪" },
        { nome: "Cartografo", emoji: "🗺️" },
        { nome: "Paramedica dell'Elisoccorso", emoji: "🚑", f: "medici" },
        { nome: "Domatrice di Leoni", emoji: "🦁" },
        { nome: "Boscaiolo", emoji: "🪓", f: "boschi" },
        { nome: "Elefante del Circo", emoji: "🐘", f: "bestie" },
        { nome: "Genio dell'Informatica", emoji: "💻" },
        { nome: "Maestro Ninja", emoji: "🌑" }
      ],
      B: [
        { nome: "Cane Addestrato ma che Abbaia", emoji: "🐕", f: "bestie" },
        { nome: "Cuoco da Campo che Cerca Sempre Cibo", emoji: "🍲" },
        { nome: "Ex Poliziotto Troppo Rigido", emoji: "👮", f: "guardie" },
        { nome: "Elettricista", emoji: "💡" },
        { nome: "Campione di Atletica che Scappa Veloce", emoji: "🏃", f: "corsa" },
        { nome: "Pescatore Paziente", emoji: "🎣" },
        { nome: "Ex Detenuto Forzuto Poco Fidato", emoji: "💪" },
        { nome: "Prete di Paese che Prega ad Alta Voce", emoji: "⛪" },
        { nome: "Studente Universitario di Medicina", emoji: "🎒", f: "medici" },
        { nome: "Radioamatore", emoji: "📻" },
        { nome: "Idraulico di Quartiere", emoji: "🔧", f: "idraulici" },
        { nome: "Macellaio", emoji: "🔪" },
        { nome: "Falegname", emoji: "🪵" },
        { nome: "Autista di Camion", emoji: "🚚" },
        { nome: "Guardia Giurata del Centro Commerciale", emoji: "💂", f: "guardie" },
        { nome: "Maestro di Arti Marziali Senza Armi", emoji: "🥋" },
        { nome: "Gatto Indipendente", emoji: "🐈", f: "bestie" },
        { nome: "Insegnante di Scienze", emoji: "🔬" },
        { nome: "Infermiere Tirocinante", emoji: "🩹", f: "medici" },
        { nome: "Allenatore di Palestra", emoji: "🏋️" },
        { nome: "Amico Silenzioso", emoji: "🤫" },
        { nome: "Maratoneta in Pensione", emoji: "🥇", f: "corsa" },
        { nome: "Turista Straniero", emoji: "🧳" },
        { nome: "Cantante Rock", emoji: "🎤" },
        { nome: "Cavallerizzo Esperto", emoji: "🐎" },
        { nome: "Nonna che Cucina per Tutti", emoji: "👵" },
        { nome: "Postino in Bicicletta", emoji: "📬" },
        { nome: "Bagnino", emoji: "🏊" },
        { nome: "Sarta", emoji: "🧵" },
        { nome: "Investigatore Privato", emoji: "🕵️" },
        { nome: "Capra", emoji: "🐐", f: "bestie" },
        { nome: "Tassista di Notte", emoji: "🚕" },
        { nome: "Apicoltrice", emoji: "🐝" },
        { nome: "Giardiniere", emoji: "🌻" },
        { nome: "Pizzaiolo", emoji: "🍕" },
        { nome: "Pastore col Gregge", emoji: "🐑", f: "bestie" },
        { nome: "Autista dello Scuolabus", emoji: "🚌" },
        { nome: "Oca da Guardia", emoji: "🦢", f: "bestie" },
        { nome: "Capo Scout", emoji: "⚜️" }
      ],
      C: [
        { nome: "Quello che Urla Quando Vede uno Zombie", emoji: "😱" },
        { nome: "Il Finto Morso che Nasconde la Ferita", emoji: "🧟" },
        { nome: "Quello con l'Asma e Senza Inalatore", emoji: "😮‍💨" },
        { nome: "Influencer in Diretta Streaming", emoji: "📱" },
        { nome: "Il Sonnambulo che Esce di Notte", emoji: "😴" },
        { nome: "Quello che Russa Come un Trattore", emoji: "💤" },
        { nome: "Il Complottista che Pensa Siano Attori", emoji: "🛸" },
        { nome: "La Ex del Capogruppo Rancorosa", emoji: "💔" },
        { nome: "Il Vegano Convinto che Rifiuta le Scatolette", emoji: "🥦" },
        { nome: "Il Bambino Piccolo che Piange Sempre", emoji: "👶" },
        { nome: "Pappagallo Chiacchierone", emoji: "🦜", f: "bestie" },
        { nome: "Il Sindaco Corrotto che Pretende Rispetto", emoji: "🎩" },
        { nome: "L'Anziano Sordo che Non Sente i Pericoli", emoji: "🦻" },
        { nome: "L'Ipocondriaco in Panico", emoji: "🤒" },
        { nome: "Il Pacifista Estremo che Vuole Abbracciarli", emoji: "🕊️" },
        { nome: "L'Ubriacone Molesto", emoji: "🍺" },
        { nome: "Il Furfante che Ti Ruba le Scorte", emoji: "🦝" },
        { nome: "Quello che Starnutisce Fortissimo", emoji: "🤧" },
        { nome: "La Signora con Venti Gatti Dietro", emoji: "🐈" },
        { nome: "Quello che Si Fida degli Zombie", emoji: "🤝" },
        { nome: "Quello Sempre in Ritardo", emoji: "⏰" },
        { nome: "Il Cugino Sfortunato", emoji: "🙄" },
        { nome: "Il Tifoso con la Trombetta", emoji: "📯" },
        { nome: "Quello che Racconta i Finali dei Film", emoji: "🎞️" },
        { nome: "Quello che Pulisce Tutto", emoji: "🧹" },
        { nome: "Quello che Si Perde Sempre", emoji: "🧭" },
        { nome: "L'Adolescente Annoiato con le Cuffie", emoji: "🎧" },
        { nome: "Il Venditore Porta a Porta", emoji: "💼" },
        { nome: "Quello che Fa Sempre Scherzi", emoji: "🤡" },
        { nome: "Quello che Ha Paura del Buio", emoji: "🌙" },
        { nome: "Il Poeta", emoji: "✒️" },
        { nome: "Quello che Ha Sempre Fame", emoji: "🍔" },
        { nome: "Quello che Canta a Squarciagola", emoji: "🎶" },
        { nome: "Quello che Non Decide Mai", emoji: "🤔" },
        { nome: "Il Tirchio", emoji: "💰" },
        { nome: "Quello che Chiede Quanto Manca", emoji: "🥱" },
        { nome: "Quello che Inciampa Sempre", emoji: "🍌" },
        { nome: "Il Superstizioso", emoji: "🧿" },
        { nome: "Il Filosofo", emoji: "🦉" },
        { nome: "Quello che Ha Sempre Freddo", emoji: "🧣" },
        { nome: "L'Elegantone in Smoking", emoji: "🤵" },
        { nome: "Quello che Ride nei Momenti Sbagliati", emoji: "😂" }
      ]
    }
  ]
});

/* =========================================================
   LE CARTE MALEDETTE dell'Asta (regola «🧨 La carta maledetta», solo nell'asta a temi).
   Una volta a partita ne esce una: si paga per scansarla, e il primo che se la prende
   la mette nel suo kit (−0,5 ⭐ di media nel voto finale). Vanno bene con TUTTI i temi.
   ========================================================= */
window.SG_ASTA_MALEDETTE = [
  { nome: "Lo scarafaggio nel panino", emoji: "🪳" },
  { nome: "Il calzino puzzolente", emoji: "🧦" },
  { nome: "La suocera al telefono", emoji: "📞" },
  { nome: "La zanzara che ronza tutta la notte", emoji: "🦟" },
  { nome: "La multa sul parabrezza", emoji: "🧾" },
  { nome: "Il telefono all'1%", emoji: "🔋" },
  { nome: "La sveglia alle 5 di domenica", emoji: "⏰" },
  { nome: "Il vicino che suona la batteria", emoji: "🥁" },
  { nome: "La doccia gelata", emoji: "🥶" },
  { nome: "Il cugino che non se ne va mai", emoji: "🛋️" },
  { nome: "La gomma da masticare sotto la scarpa", emoji: "👟" },
  { nome: "Il piccione che ti ha preso di mira", emoji: "🐦" },
  { nome: "La puzzola in macchina", emoji: "🦨" },
  { nome: "Il Wi-Fi che non va", emoji: "📶" },
  { nome: "La cipolla cruda nel tiramisù", emoji: "🧅" }
];

/* =========================================================
   DATI — Tema «Il Colpo in Banca» per il gioco «L'Asta» (rifatto il 3 dic 2026 notte come «Sopravvivenza Zombie»:
   il proprietario: «facciamo il colpo in banca… meglio poche cose fatte bene che tante fatte a cazzo»).
   Si compra la banda per il colpo: 🧠 la Mente, 🎭 il Travestimento, 🚗 la Fuga, 🏚️ il Nascondiglio (prima era
   «Il Colpo del Secolo» col voto; i Muscoli sono diventati il Travestimento: niente botte). Alla fine non si vota:
   il racconto del colpo e della caccia (le regole in js/asta-zombie.js, il mondo e le frasi in data/asta-rapina-frasi.js).
   Carte divise in tre fasce: A (le migliori), B (medie), C (scarti). Marche e nomi veri cambiati (niente marche).
   ========================================================= */
(window.SG_ASTA_TEMI = window.SG_ASTA_TEMI || []).push({
  id: "rapina",
  nome: "Il Colpo in Banca",
  icona: "🏦",
  sottotitolo: "Metti su la banda per il colpo: vince chi la fa franca",
  scenari: [ { emoji: "🚨", testo: "Suona l'allarme: quale banda scappa col bottino?" }, { emoji: "🕵️", testo: "Il commissario indaga: chi la fa franca?" }, { emoji: "🎬", testo: "Ne fanno un film: quale colpo è il più spettacolare?" } ],
  round: [
    {
      nome: "La Mente", icona: "🧠",
      A: [
        { nome: "Genio dell'Informatica", emoji: "💻", f: "pc" },
        { nome: "Ex-Agente Segreto", emoji: "🕵️" },
        { nome: "Hacker d'Elite", emoji: "👾", f: "pc" },
        { nome: "Chimico degli Esplosivi", emoji: "⚗️", f: "chimica" },
        { nome: "Ex Rapinatore di Banche", emoji: "🏦" },
        { nome: "Falsario Geniale", emoji: "🖋️" },
        { nome: "Ingegnere dei Sistemi", emoji: "📡", f: "ingegneri" },
        { nome: "Criminologo Esperto", emoji: "🔍" },
        { nome: "Fisico Nucleare", emoji: "⚛️" },
        { nome: "Negoziatore Professionista", emoji: "🎙️" },
        { nome: "Contabile Forense", emoji: "🧮" },
        { nome: "Esperto di Casseforti", emoji: "🔐", f: "serrature" },
        { nome: "Stratega Militare", emoji: "♟️", f: "militari" },
        { nome: "Architetto degli Impianti", emoji: "📐" },
        { nome: "Ex Croupier di Las Vegas", emoji: "🎰", f: "carte" },
        { nome: "Illusionista Professionista", emoji: "🎩", f: "magia" },
        { nome: "Ladro Gentiluomo in Pensione", emoji: "🧐" },
        { nome: "Scassinatore Svizzero", emoji: "⌚", f: "serrature" },
        { nome: "Mago della Logistica", emoji: "📦" },
        { nome: "Professore di Matematica Geniale", emoji: "📊" },
        { nome: "Esperto di Allarmi", emoji: "🚨" },
        { nome: "Campionessa Mondiale di Scacchi", emoji: "👑", f: "scacchi" },
        { nome: "Ex Direttore della Banca", emoji: "👔", f: "banca" },
        { nome: "Esperto di Tunnel", emoji: "⛏️" },
        { nome: "Psicologa", emoji: "🛋️" },
        { nome: "Campionessa di Memoria", emoji: "🧠" },
        { nome: "Ex Commissario in Pensione", emoji: "👮", f: "guardie" },
        { nome: "Imitatrice di Voci", emoji: "🎤" },
        { nome: "Agente Assicurativa della Banca", emoji: "📑", f: "banca" },
        { nome: "Progettista di Caveau", emoji: "🧱", f: "serrature" },
        { nome: "Campionessa di Poker", emoji: "♠️", f: "carte" },
        { nome: "Avvocata Imbattibile", emoji: "💼" },
        { nome: "Esperta di Telecamere", emoji: "📷" },
        { nome: "Regina del Contrabbando", emoji: "🚤" },
        { nome: "Scrittrice di Gialli", emoji: "📕" },
        { nome: "Esperto di Codici Segreti", emoji: "🔢" }
      ],
      B: [
        { nome: "Studente di Ingegneria", emoji: "📘", f: "ingegneri" },
        { nome: "Elettricista di Quartiere", emoji: "🔌" },
        { nome: "Programmatore Junior", emoji: "⌨️", f: "pc" },
        { nome: "Appassionato di Enigmi", emoji: "🧩", f: "enigmi" },
        { nome: "Ex Guardia Giurata", emoji: "🛡️", f: "guardie" },
        { nome: "Perito Chimico", emoji: "🧪", f: "chimica" },
        { nome: "Fan di Film di Rapine", emoji: "🎬" },
        { nome: "Giocatore di Scacchi", emoji: "🏰", f: "scacchi" },
        { nome: "Cassiere di Banca Pentito", emoji: "💳", f: "banca" },
        { nome: "Studente di Giurisprudenza", emoji: "⚖️" },
        { nome: "Radioamatore", emoji: "📻" },
        { nome: "Riparatore di Cellulari", emoji: "📱" },
        { nome: "Impiegato Comunale", emoji: "🗂️" },
        { nome: "Cruciverbista Provetto", emoji: "📝", f: "enigmi" },
        { nome: "Appassionato di Droni", emoji: "🚁" },
        { nome: "Guardia Notturna", emoji: "🔦", f: "guardie" },
        { nome: "Perito Informatico", emoji: "🖨️", f: "pc" },
        { nome: "Organizzatore di Matrimoni", emoji: "💍" },
        { nome: "Giocatore di Poker della Domenica", emoji: "🃏", f: "carte" },
        { nome: "Appassionato di Escape Room", emoji: "🗝️", f: "enigmi" },
        { nome: "Fabbro di Paese", emoji: "🔧", f: "serrature" },
        { nome: "Segretaria Super Organizzata", emoji: "📇" },
        { nome: "Ex Militare di Leva", emoji: "🎖️", f: "militari" },
        { nome: "Idraulico del Palazzo Accanto", emoji: "🚰", f: "casa" },
        { nome: "Bibliotecaria", emoji: "📚" },
        { nome: "Postina che Conosce Tutti", emoji: "📬" },
        { nome: "Amministratore di Condominio", emoji: "🏢", f: "casa" },
        { nome: "Commercialista", emoji: "🧾" },
        { nome: "Barista di Fronte alla Banca", emoji: "☕" },
        { nome: "Vigile in Pensione", emoji: "🚦" },
        { nome: "Manutentore di Ascensori", emoji: "🔼", f: "casa" },
        { nome: "Tassista che Conosce Ogni Vicolo", emoji: "🚕" },
        { nome: "Portinaia", emoji: "🏠", f: "casa" },
        { nome: "Muratore", emoji: "👷" },
        { nome: "Giornalista di Provincia", emoji: "🗞️" },
        { nome: "Agente Immobiliare", emoji: "🏘️" }
      ],
      C: [
        { nome: "Il Cugino che Formatta i PC", emoji: "🖱️", f: "pc" },
        { nome: "Quello col Computer del Novantotto", emoji: "🖥️", f: "pc" },
        { nome: "Il Complottista del Bar", emoji: "🍺" },
        { nome: "La Cartomante di Quartiere", emoji: "🔮" },
        { nome: "Il Nipote Gamer", emoji: "🎮" },
        { nome: "Il Vicino Ficcanaso", emoji: "🚪" },
        { nome: "Quello che Parla Troppo", emoji: "🗣️" },
        { nome: "Quello delle Slide Assurde", emoji: "📽️" },
        { nome: "Quello che Perde le Chiavi", emoji: "🔑" },
        { nome: "Il Sonnellone in Riunione", emoji: "😴" },
        { nome: "Quello che Lascia le Impronte Ovunque", emoji: "🖐️" },
        { nome: "Il Cugino che Posta Tutto sui Social", emoji: "📲" },
        { nome: "Quello che Sbaglia Sempre Strada", emoji: "🗺️" },
        { nome: "Il Sonnambulo", emoji: "🌙" },
        { nome: "Quello che Ride nei Momenti Sbagliati", emoji: "🤭" },
        { nome: "Quello che Firma col Suo Nome", emoji: "✍️" },
        { nome: "Quello che Ha Paura di Tutto", emoji: "😱" },
        { nome: "Il Nonno che Racconta Sempre la Stessa Storia", emoji: "👴" },
        { nome: "Quello che Arriva Sempre Tardi", emoji: "⏰" },
        { nome: "Quello che Chiede Scusa a Tutti", emoji: "🙏" },
        { nome: "Lo Stagista al Primo Giorno", emoji: "📎" },
        { nome: "Quello che Starnutisce Sempre", emoji: "🤧" },
        { nome: "Quello che Conta con le Dita", emoji: "✋" },
        { nome: "Quello che Non Sa Dire Bugie", emoji: "😇" },
        { nome: "Quello che Canticchia Sempre", emoji: "🎵" },
        { nome: "Quello che Disegna Male le Mappe", emoji: "🖍️" },
        { nome: "Quello che Legge l'Oroscopo", emoji: "♈" },
        { nome: "L'Influencer in Diretta", emoji: "🤳", f: "social" },
        { nome: "Quello che Inciampa Sempre", emoji: "🤕" },
        { nome: "Quello che Litiga col Navigatore", emoji: "🧭" },
        { nome: "Il Superstizioso", emoji: "🧿" },
        { nome: "Quello che Racconta Barzellette", emoji: "😂" },
        { nome: "Quello che Non Decide Mai", emoji: "🤔" },
        { nome: "Quello che Dimentica i Nomi", emoji: "❓" }
      ]
    },
    {
      nome: "Il Travestimento", icona: "🎭",
      A: [
        { nome: "Gilet Arancione da Cantiere", emoji: "🦺" },
        { nome: "Uniforme da Guardia Giurata", emoji: "💂" },
        { nome: "Tuta da Tecnico degli Allarmi", emoji: "🔧", f: "tecnici" },
        { nome: "Divisa delle Pulizie col Carrello", emoji: "🧹" },
        { nome: "Completo da Direttore di Banca", emoji: "👔", f: "banca" },
        { nome: "Divisa da Corriere Espresso", emoji: "🚚", f: "consegne" },
        { nome: "Maschera di Silicone Iperrealistica", emoji: "🎭" },
        { nome: "Camice Bianco con la Cartellina", emoji: "🥼", f: "medici" },
        { nome: "Uniforme da Pilota di Linea", emoji: "🧑‍✈️", f: "volo" },
        { nome: "Divisa da Assistente di Volo", emoji: "✈️", f: "volo" },
        { nome: "Tuta da Disinfestatore con la Maschera", emoji: "🐜" },
        { nome: "Tuta da Tecnico del Gas", emoji: "🧰", f: "tecnici" },
        { nome: "Tuta da Imbianchino con la Scala", emoji: "🎨" },
        { nome: "Divisa da Pompiere", emoji: "🚒" },
        { nome: "Divisa da Cameriere di Gala", emoji: "🍽️" },
        { nome: "Trucco e Parrucca da Professionista", emoji: "💄", f: "parrucche" },
        { nome: "Pass da Giornalista con la Telecamera", emoji: "🎥" },
        { nome: "Camice da Ispettore Sanitario", emoji: "🩺", f: "medici" },
        { nome: "Uniforme da Facchino d'Albergo", emoji: "🛎️" },
        { nome: "Badge da Dipendente della Banca", emoji: "🏷️", f: "banca" },
        { nome: "Tuta da Autista di Ambulanza", emoji: "🚑", f: "medici" },
        { nome: "Divisa da Capotreno", emoji: "🚆", f: "treni" },
        { nome: "Tuta da Ascensorista", emoji: "🔼", f: "tecnici" },
        { nome: "Tuta da Giardiniere del Comune", emoji: "🌳" },
        { nome: "Tuta da Netturbino", emoji: "🗑️" },
        { nome: "Uniforme da Ufficiale di Marina", emoji: "⚓" },
        { nome: "Camice da Veterinario", emoji: "🐶", f: "medici" },
        { nome: "Completo da Ambasciatore con la Fascia", emoji: "🎖️" },
        { nome: "Divisa da Controllore dell'Autobus", emoji: "🎟️", f: "treni" },
        { nome: "Tuta da Tecnico della Fibra", emoji: "🌐", f: "tecnici" },
        { nome: "Abito da Nonnina col Bastone", emoji: "👵" },
        { nome: "Tuta da Lavavetri con l'Imbracatura", emoji: "🧽" },
        { nome: "Completo da Geometra col Metro", emoji: "📐" },
        { nome: "Divisa da Vigile Urbano", emoji: "🚦" },
        { nome: "Completo da Maggiordomo", emoji: "🤵" },
        { nome: "Grembiule da Fioraio coi Vasi", emoji: "💐" },
        { nome: "Tuta da Traslocatore col Divano", emoji: "🛋️" },
        { nome: "Completo da Notaio", emoji: "🖋️" },
        { nome: "Divisa da Guardia Forestale", emoji: "🌲" },
        { nome: "Divisa da Autista di Limousine", emoji: "🚘" },
        { nome: "Camice da Restauratore di Quadri", emoji: "🖼️" },
        { nome: "Tuta da Idraulico con la Borsa", emoji: "🚰", f: "tecnici" },
        { nome: "Divisa da Casellante", emoji: "🛣️" },
        { nome: "Completo da Ispettore del Fisco", emoji: "🧾" },
        { nome: "Divisa da Guida del Museo", emoji: "🏛️" },
        { nome: "Divisa da Bidello", emoji: "🔔" },
        { nome: "Completo da Regista col Megafono", emoji: "📣" },
        { nome: "Tuta da Meccanico dei Box", emoji: "🏁" },
        { nome: "Divisa da Addetto ai Bagagli", emoji: "🛄", f: "volo" },
        { nome: "Tuta da Elettricista dei Lampioni", emoji: "💡", f: "tecnici" }
      ],
      B: [
        { nome: "Occhiali Scuri e Cappello", emoji: "🕶️", f: "occhiali" },
        { nome: "Baffi Finti", emoji: "🥸", f: "baffi" },
        { nome: "Parrucca Bionda Riccia", emoji: "👱", f: "parrucche" },
        { nome: "Tuta da Ginnastica Anonima", emoji: "🏃" },
        { nome: "Impermeabile e Cappello a Tesa", emoji: "🧥", f: "testa" },
        { nome: "Zaino Termico da Rider", emoji: "🛵", f: "consegne" },
        { nome: "Camicia Hawaiana da Turista", emoji: "🌺" },
        { nome: "Grembiule e Cappello da Cuoco", emoji: "🍳" },
        { nome: "Abito da Sposa col Velo", emoji: "👰" },
        { nome: "Felpa col Cappuccio Tirato Su", emoji: "🧢" },
        { nome: "Divisa da Postino", emoji: "✉️", f: "consegne" },
        { nome: "Costume da Babbo Natale", emoji: "🎅" },
        { nome: "Barba Finta da Boscaiolo", emoji: "🧔", f: "baffi" },
        { nome: "Tuta Mimetica da Caccia", emoji: "🌿" },
        { nome: "Casco Integrale da Motociclista", emoji: "⛑️" },
        { nome: "Sciarpa e Cappellino da Tifoso", emoji: "🧣" },
        { nome: "Toga da Avvocato", emoji: "⚖️", f: "toghe" },
        { nome: "Mantella da Parrucchiere", emoji: "💇" },
        { nome: "Toga e Tocco da Laurea", emoji: "🎓", f: "toghe" },
        { nome: "Completo da Golfista a Quadri", emoji: "🏌️" },
        { nome: "Muta da Sub con le Pinne", emoji: "🤿" },
        { nome: "Giornale con i Buchi per gli Occhi", emoji: "📰", f: "buchi" },
        { nome: "Tuta da Sci con gli Occhiali", emoji: "🎿" },
        { nome: "Kimono da Karate", emoji: "🥋" },
        { nome: "Camice da Dentista con la Mascherina", emoji: "🦷", f: "medici" },
        { nome: "Divisa da Arbitro", emoji: "⚽" },
        { nome: "Poncho Impermeabile", emoji: "☔" },
        { nome: "Tuta da Apicoltore", emoji: "🐝" },
        { nome: "Divisa della Banda Musicale", emoji: "🎺" },
        { nome: "Cappello di Paglia da Contadino", emoji: "👒", f: "testa" },
        { nome: "Frac da Pianista", emoji: "🎹" },
        { nome: "Tuta da Speleologo con la Torcia", emoji: "🔦", f: "testa" },
        { nome: "Gesso Finto alla Gamba", emoji: "🦵" },
        { nome: "Divisa da Scout", emoji: "⛺" },
        { nome: "Divisa da Bagnino", emoji: "🏊" },
        { nome: "Completo da Cavallerizzo", emoji: "🐎" },
        { nome: "Costume da Statua Vivente", emoji: "🗿" },
        { nome: "Completo da Sposo", emoji: "💍" },
        { nome: "Smoking da Casinò", emoji: "🎰" },
        { nome: "Grembiule da Pescivendolo", emoji: "🐟" },
        { nome: "Abito da Cantante d'Opera", emoji: "🎼" },
        { nome: "Cappello da Detective con la Pipa", emoji: "🔍", f: "testa" },
        { nome: "Tuta da Pilota di Go-Kart", emoji: "🏎️" },
        { nome: "Costume da Moschettiere", emoji: "🤺" },
        { nome: "Costume da Pirata", emoji: "🏴‍☠️" },
        { nome: "Tuta da Paracadutista", emoji: "🪂" },
        { nome: "Camice da Pittore col Cavalletto", emoji: "🖌️" },
        { nome: "Completo da Ciclista", emoji: "🚴" },
        { nome: "Divisa da Bigliettaio del Cinema", emoji: "🍿" },
        { nome: "Vestito da Gondoliere", emoji: "🛶" }
      ],
      C: [
        { nome: "Occhiali col Naso Finto", emoji: "👃", f: "occhiali" },
        { nome: "Costume da Banana Gigante", emoji: "🍌" },
        { nome: "Lenzuolo da Fantasma", emoji: "👻", f: "buchi" },
        { nome: "Calza di Nylon in Testa", emoji: "🧦", f: "sacchi" },
        { nome: "Costume da Pollo Gigante", emoji: "🐔", f: "animali" },
        { nome: "Baffi Disegnati col Pennarello", emoji: "🖊️", f: "baffi" },
        { nome: "Scatolone con i Buchi per gli Occhi", emoji: "📦", f: "buchi" },
        { nome: "Costume da Dinosauro Gonfiabile", emoji: "🦖", f: "animali" },
        { nome: "Pigiama Intero con le Orecchie", emoji: "🐻" },
        { nome: "Sacchetto del Pane in Testa", emoji: "🛍️", f: "sacchi" },
        { nome: "Costume da Supereroe Fatto in Casa", emoji: "🦸" },
        { nome: "Occhiali da Sole a Forma di Cuore", emoji: "😎", f: "occhiali" },
        { nome: "Cappello da Cowboy con gli Speroni", emoji: "🤠" },
        { nome: "Vestito da Clown con le Scarpe Giganti", emoji: "🤡" },
        { nome: "Maschera di Carnevale con le Piume", emoji: "🪶" },
        { nome: "Costume da Albero di Natale", emoji: "🎄" },
        { nome: "Tutù Rosa da Ballerina", emoji: "🩰" },
        { nome: "Parrucca Arcobaleno Fosforescente", emoji: "🌈", f: "parrucche" },
        { nome: "Barba di Schiuma da Barba", emoji: "🪒", f: "baffi" },
        { nome: "Elmo da Vichingo con le Corna", emoji: "🪖" },
        { nome: "Costume da Mucca", emoji: "🐮", f: "animali" },
        { nome: "Scafandro da Palombaro", emoji: "🌊" },
        { nome: "Armatura da Cavaliere", emoji: "🛡️" },
        { nome: "Accappatoio e Cuffia da Doccia", emoji: "🛁", f: "casa" },
        { nome: "Costume da Unicorno", emoji: "🦄", f: "animali" },
        { nome: "Maschera di Bellezza al Cetriolo", emoji: "🥒" },
        { nome: "Sombrero e Maracas", emoji: "🌮" },
        { nome: "Costume da Aragosta", emoji: "🦞", f: "animali" },
        { nome: "Tuta da Astronauta", emoji: "🚀" },
        { nome: "Costume da Pupazzo di Neve", emoji: "⛄" },
        { nome: "Mummia di Carta Igienica", emoji: "🧻" },
        { nome: "Costume da Pizza", emoji: "🍕", f: "cibo" },
        { nome: "Costume da Squalo", emoji: "🦈", f: "animali" },
        { nome: "Costume da Cactus", emoji: "🌵" },
        { nome: "Abat-jour in Testa", emoji: "🏮", f: "casa" },
        { nome: "Costume da Hot Dog", emoji: "🌭", f: "cibo" },
        { nome: "Costume da Zucca", emoji: "🎃", f: "cibo" },
        { nome: "Costume da Ananas", emoji: "🍍", f: "cibo" },
        { nome: "Costume da Cavallo a Due Posti", emoji: "🐴", f: "animali" },
        { nome: "Cartello «Non Sono Io»", emoji: "🙈" },
        { nome: "Costume da Sirena", emoji: "🧜" },
        { nome: "Occhiali 3D di Carta", emoji: "🎞️", f: "occhiali" },
        { nome: "Costume da Semaforo", emoji: "🚥" },
        { nome: "Costume da Robot di Cartone", emoji: "🤖" },
        { nome: "Costume da Pacco Regalo", emoji: "🎁" }
      ]
    },
    {
      nome: "La Fuga", icona: "🚗",
      A: [
        { nome: "Elicottero Nero", emoji: "🚁", f: "cielo" },
        { nome: "Furgone Blindato", emoji: "🚚", f: "blindati" },
        { nome: "Auto Sportiva Truccata", emoji: "🏎️", f: "corse" },
        { nome: "Jet Privato", emoji: "✈️", f: "cielo" },
        { nome: "Motoscafo Turbo", emoji: "🚤", f: "acqua" },
        { nome: "Moto da Cross Truccata", emoji: "🏍️", f: "moto" },
        { nome: "SUV Blindato", emoji: "🚙", f: "blindati" },
        { nome: "Treno Proiettile", emoji: "🚄", f: "treni" },
        { nome: "Auto da Rally", emoji: "🏁", f: "corse" },
        { nome: "Limousine Blindata", emoji: "🚘", f: "blindati" },
        { nome: "Volante della Polizia Rubata", emoji: "🚓" },
        { nome: "Idrovolante", emoji: "🛩️", f: "cielo" },
        { nome: "Auto Elettrica Silenziosa", emoji: "🔋", f: "elettriche" },
        { nome: "Berlina con Targa Diplomatica", emoji: "🛂" },
        { nome: "Sottomarino Privato", emoji: "🌊" },
        { nome: "Monoposto da Corsa", emoji: "🏎️", f: "corse" },
        { nome: "Zaino a Reazione", emoji: "🚀" },
        { nome: "Deltaplano a Motore", emoji: "🪁", f: "cielo" },
        { nome: "Hovercraft", emoji: "🛥️" },
        { nome: "Moto da Gran Premio", emoji: "🏍️", f: "moto" },
        { nome: "Treno Merci Fuori Orario", emoji: "🚂", f: "treni" },
        { nome: "Galleria Scavata Fino al Porto", emoji: "🕳️" },
        { nome: "Vagone Segreto della Metropolitana", emoji: "🚇" },
        { nome: "Ambulanza con la Sirena", emoji: "🚑", f: "soccorsi" },
        { nome: "Aereo da Acrobazie", emoji: "🌀", f: "cielo" },
        { nome: "Camion dei Pompieri", emoji: "🚒", f: "soccorsi" },
        { nome: "Camion con la Rampa", emoji: "🚛", f: "camion" },
        { nome: "Motoslitta", emoji: "❄️" },
        { nome: "Auto col Cambio Targa Automatico", emoji: "🔁" },
        { nome: "Aliante", emoji: "🦅", f: "cielo" },
        { nome: "Auto Anfibia", emoji: "🐊", f: "acqua" },
        { nome: "Peschereccio col Doppio Fondo", emoji: "🐟", f: "acqua" },
        { nome: "Teleferica Privata", emoji: "🚠", f: "funi" },
        { nome: "Dirigibile Silenzioso", emoji: "☁️", f: "cielo" },
        { nome: "Auto coi Vetri Neri", emoji: "🕶️" },
        { nome: "Barca a Vela da Regata", emoji: "⛵", f: "acqua" },
        { nome: "Motovedetta Veloce", emoji: "⚓", f: "acqua" },
        { nome: "Elicottero del Telegiornale", emoji: "🎥", f: "cielo" },
        { nome: "Metropolitana Senza Conducente", emoji: "Ⓜ️", f: "treni" },
        { nome: "Moto d'Acqua", emoji: "🐬", f: "acqua" },
        { nome: "Carro Funebre con le Tendine", emoji: "⚰️" },
        { nome: "Furgone della TV", emoji: "📡" },
        { nome: "Tuta Alare", emoji: "🦇", f: "cielo" },
        { nome: "Volo di Linea col Biglietto Vero", emoji: "🎫", f: "cielo" },
        { nome: "Zip Line tra i Palazzi", emoji: "🧗", f: "funi" },
        { nome: "Paracadute dal Tetto", emoji: "🪂", f: "cielo" },
        { nome: "Aliscafo", emoji: "🐋", f: "acqua" }
      ],
      B: [
        { nome: "Utilitaria Rubata", emoji: "🚗" },
        { nome: "Taxi col Motore Truccato", emoji: "🚕", f: "taxi" },
        { nome: "Scooter Scassato", emoji: "🛵", f: "scooter" },
        { nome: "Bicicletta da Corsa", emoji: "🚲", f: "bici" },
        { nome: "Furgone del Pane", emoji: "🍞" },
        { nome: "Monopattino Elettrico", emoji: "🛴", f: "monop" },
        { nome: "Camioncino dei Traslochi", emoji: "📦", f: "camion" },
        { nome: "Golf Cart", emoji: "⛳" },
        { nome: "Station Wagon di Famiglia", emoji: "🚐" },
        { nome: "Trattore Agricolo", emoji: "🚜", f: "campi" },
        { nome: "Roulotte", emoji: "🏕️" },
        { nome: "Motocarro a Tre Ruote", emoji: "🛺" },
        { nome: "Auto Ibrida", emoji: "🌿", f: "elettriche" },
        { nome: "Minibus Turistico", emoji: "🚌", f: "pullman" },
        { nome: "Skateboard Elettrico", emoji: "🛹", f: "rotelle" },
        { nome: "Auto d'Epoca", emoji: "🕰️" },
        { nome: "Carretto dei Gelati", emoji: "🍦" },
        { nome: "Quad Fuoristrada", emoji: "🏔️" },
        { nome: "Barca a Remi Veloce", emoji: "🚣", f: "acqua" },
        { nome: "Camion della Frutta", emoji: "🍉", f: "camion" },
        { nome: "Pullman di Pellegrini", emoji: "🚍", f: "pullman" },
        { nome: "Motorino del Pizzaiolo", emoji: "🍕", f: "scooter" },
        { nome: "Cavallo da Corsa", emoji: "🐎", f: "bestie" },
        { nome: "Taxi Acqueo di Venezia", emoji: "🛶", f: "acqua" },
        { nome: "Furgone della Lavanderia", emoji: "👕" },
        { nome: "Autobus di Linea", emoji: "🚏" },
        { nome: "Tram Storico", emoji: "🚋" },
        { nome: "Canoa", emoji: "🌊", f: "acqua" },
        { nome: "Carro Attrezzi", emoji: "🔧", f: "camion" },
        { nome: "Camion della Nettezza Urbana", emoji: "🗑️", f: "camion" },
        { nome: "Carrozza coi Cavalli", emoji: "🎠" },
        { nome: "Traghetto", emoji: "⛴️", f: "acqua" },
        { nome: "Seggiovia", emoji: "🚡", f: "funi" },
        { nome: "Auto della Scuola Guida", emoji: "🔰" },
        { nome: "Furgone degli Arancini", emoji: "🍙" },
        { nome: "Moto col Sidecar", emoji: "🥽", f: "moto" },
        { nome: "Camper a Noleggio", emoji: "🗺️" },
        { nome: "Pulmino della Scuola", emoji: "🎒", f: "pullman" },
        { nome: "Decappottabile Gialla", emoji: "😎" },
        { nome: "Muletto del Magazzino", emoji: "🏭" },
        { nome: "Auto in Riserva", emoji: "⛽" },
        { nome: "Mongolfiera Colorata", emoji: "🎏", f: "cielo" },
        { nome: "Furgone del Fioraio", emoji: "🌷" },
        { nome: "Slitta coi Cani", emoji: "🐕", f: "bestie" },
        { nome: "Autobus a Due Piani", emoji: "🔝", f: "pullman" },
        { nome: "Bici Elettrica", emoji: "🌬️", f: "bici" },
        { nome: "Auto Prestata dal Vicino", emoji: "🏡" },
        { nome: "Vaporetto", emoji: "🚢", f: "acqua" },
        { nome: "Furgone del Pescivendolo", emoji: "🐠" },
        { nome: "Betoniera", emoji: "🧱", f: "camion" }
      ],
      C: [
        { nome: "Bici col Cestino", emoji: "🧺", f: "bici" },
        { nome: "Monopattino Scarico", emoji: "⚡", f: "monop" },
        { nome: "Triciclo da Bambini", emoji: "🚼" },
        { nome: "Carriola Arrugginita", emoji: "⚒️" },
        { nome: "Slitta senza Neve", emoji: "🛷" },
        { nome: "Macchinina a Pedali", emoji: "🧸" },
        { nome: "Carrello della Spesa", emoji: "🛒" },
        { nome: "Passeggino Vuoto", emoji: "👶" },
        { nome: "Segway Rotto", emoji: "🤖", f: "rotelle" },
        { nome: "Hoverboard Scarico", emoji: "🔌", f: "rotelle" },
        { nome: "Zattera di Fortuna", emoji: "🪵", f: "acqua" },
        { nome: "Trattorino da Giardino", emoji: "🌱", f: "campi" },
        { nome: "Pattini a Rotelle", emoji: "🛼" },
        { nome: "Monociclo da Circo", emoji: "🎪" },
        { nome: "Gondola Bucata", emoji: "💦", f: "acqua" },
        { nome: "Asino Testardo", emoji: "🐴", f: "bestie" },
        { nome: "Navetta dell'Aeroporto in Ritardo", emoji: "⏰" },
        { nome: "Tandem in Salita", emoji: "🚲", f: "bici" },
        { nome: "Pedalò a Forma di Cigno", emoji: "🦢", f: "acqua" },
        { nome: "Letto con le Rotelle", emoji: "🛏️" },
        { nome: "Trampoli", emoji: "🦵" },
        { nome: "Macchinina dell'Autoscontro", emoji: "🎡" },
        { nome: "Trenino del Parco", emoji: "🚞" },
        { nome: "Cammello", emoji: "🐪", f: "bestie" },
        { nome: "Sedia da Ufficio con le Ruote", emoji: "🪑" },
        { nome: "Bastone a Molla", emoji: "🦘" },
        { nome: "Rullo Compressore", emoji: "🚧" },
        { nome: "Materassino da Mare", emoji: "🏖️", f: "acqua" },
        { nome: "Passaggio in Autostop", emoji: "👍" },
        { nome: "Struzzo", emoji: "🐦", f: "bestie" },
        { nome: "Palla Salterina Gigante", emoji: "🔴" },
        { nome: "Tavola da Surf", emoji: "🏄", f: "acqua" },
        { nome: "Sci Senza Neve", emoji: "🎿" },
        { nome: "Carrello dei Bagagli", emoji: "🛄" },
        { nome: "Bici Senza Sella", emoji: "🚳", f: "bici" },
        { nome: "Pattini da Ghiaccio", emoji: "⛸️" },
        { nome: "Canotto a Paperella", emoji: "🦆", f: "acqua" },
        { nome: "Mucca", emoji: "🐮", f: "bestie" }
      ]
    },
    {
      nome: "Il Nascondiglio", icona: "🏚️",
      A: [
        { nome: "Isola Privata ai Caraibi", emoji: "🏝️", f: "isole" },
        { nome: "Villa Bunker in Svizzera", emoji: "🇨🇭", f: "bunker" },
        { nome: "Rifugio sulle Alpi", emoji: "🏔️", f: "monti" },
        { nome: "Yacht in Alto Mare", emoji: "🛥️", f: "mare" },
        { nome: "Bunker Sotterraneo Blindato", emoji: "🔒", f: "bunker" },
        { nome: "Castello Scozzese", emoji: "🏰" },
        { nome: "Grotta Segreta", emoji: "🕳️", f: "grotte" },
        { nome: "Base Segreta nel Deserto", emoji: "🏜️" },
        { nome: "Chalet in Antartide", emoji: "🐧" },
        { nome: "Resort Privato alle Maldive", emoji: "🌴", f: "isole" },
        { nome: "Fortezza in Montagna", emoji: "⛰️", f: "monti" },
        { nome: "Attico a Dubai", emoji: "🌆", f: "palazzi" },
        { nome: "Bunker Nucleare Dismesso", emoji: "☢️", f: "bunker" },
        { nome: "Isola Segreta nel Pacifico", emoji: "🌊", f: "isole" },
        { nome: "Grattacielo con la Stanza Segreta", emoji: "🏙️", f: "palazzi" },
        { nome: "Faro Abbandonato su un'Isola", emoji: "🗼" },
        { nome: "Vigna in Toscana con Cantina Segreta", emoji: "🍇", f: "campagna" },
        { nome: "Trullo con Tunnel Sotterraneo", emoji: "🛖", f: "campagna" },
        { nome: "Sottomarino Ormeggiato al Largo", emoji: "⚓", f: "mare" },
        { nome: "Monastero sulle Montagne del Tibet", emoji: "🏯" },
        { nome: "Hotel di Lusso Tutto Prenotato per Voi", emoji: "🏨" },
        { nome: "Stazione Spaziale", emoji: "🛰️" },
        { nome: "Museo delle Cere", emoji: "🕯️", f: "musei" },
        { nome: "Miniera d'Oro Abbandonata", emoji: "⛏️", f: "sotto" },
        { nome: "Tempio nella Giungla", emoji: "🦜" },
        { nome: "Suite su una Nave da Crociera", emoji: "🛳️", f: "mare" },
        { nome: "Stanza Dietro la Libreria", emoji: "📖" },
        { nome: "Vecchio Mulino con la Botola", emoji: "⚙️" },
        { nome: "Passaggi Segreti del Teatro", emoji: "🎭", f: "teatro" },
        { nome: "Casa sul Vulcano", emoji: "🌋" },
        { nome: "Rifugio Antiaereo sotto la Piazza", emoji: "🛡️", f: "sotto" },
        { nome: "Ambasciata di un Paese Minuscolo", emoji: "🏛️" },
        { nome: "Ranch in Patagonia", emoji: "🦙" },
        { nome: "Villa sul Lago", emoji: "⛲" },
        { nome: "Casa Galleggiante sui Canali", emoji: "🛶" },
        { nome: "Torre dell'Orologio", emoji: "🕰️" },
        { nome: "Caveau di una Banca Fallita", emoji: "🏦" },
        { nome: "Osservatorio Astronomico", emoji: "🔭" },
        { nome: "Masseria tra gli Ulivi", emoji: "🧺", f: "campagna" },
        { nome: "Città Sotterranea", emoji: "🐫", f: "sotto" },
        { nome: "Palafitta nella Laguna", emoji: "🦩" },
        { nome: "Casa nel Bosco con l'Ingresso Segreto", emoji: "🍄" },
        { nome: "Nave Rompighiaccio", emoji: "🧊", f: "mare" },
        { nome: "Deposito del Museo", emoji: "📦", f: "musei" },
        { nome: "Cantina di Champagne", emoji: "🍾" },
        { nome: "Casa coi Muri Girevoli", emoji: "🔄" },
        { nome: "Baia Segreta tra gli Scogli", emoji: "🦀", f: "grotte" },
        { nome: "Fiordo in Norvegia", emoji: "🐟" },
        { nome: "Treno di Lusso che Non Si Ferma Mai", emoji: "🚂" },
        { nome: "Stazione in Fondo al Mare", emoji: "🐙" }
      ],
      B: [
        { nome: "B&B in Periferia", emoji: "🛏️", f: "dormire" },
        { nome: "Garage Sotterraneo", emoji: "🅿️", f: "sotto" },
        { nome: "Baita di Montagna", emoji: "🪵", f: "monti" },
        { nome: "Casa al Mare Fuori Stagione", emoji: "🏖️", f: "vacanze" },
        { nome: "Dietro la Cascata", emoji: "💦", f: "grotte" },
        { nome: "Cascina di Campagna", emoji: "🌾", f: "fattorie" },
        { nome: "Magazzino Abbandonato", emoji: "🏭" },
        { nome: "Motel sulla Statale", emoji: "🛣️", f: "dormire" },
        { nome: "Casa della Nonna", emoji: "👵", f: "parenti" },
        { nome: "Container del Porto", emoji: "🚢" },
        { nome: "Capanno degli Attrezzi", emoji: "🧰", f: "capanni" },
        { nome: "Appartamento in Affitto", emoji: "🔑" },
        { nome: "Rifugio di Caccia", emoji: "🦌", f: "capanni" },
        { nome: "Scantinato del Palazzo", emoji: "🏚️", f: "sotto" },
        { nome: "Ostello per Studenti", emoji: "🎒", f: "dormire" },
        { nome: "Casa in Costruzione", emoji: "🏗️" },
        { nome: "Vecchia Fattoria", emoji: "🐓", f: "fattorie" },
        { nome: "Fienile Isolato", emoji: "🐴", f: "fattorie" },
        { nome: "Camper Parcheggiato in Montagna", emoji: "🚐", f: "camper" },
        { nome: "Seconda Casa in Campagna", emoji: "🏡", f: "vacanze" },
        { nome: "Soffitta della Zia", emoji: "🧓", f: "parenti" },
        { nome: "Barca Ormeggiata al Porto", emoji: "⛵", f: "mare" },
        { nome: "Rifugio Alpino Chiuso d'Inverno", emoji: "❄️", f: "monti" },
        { nome: "Retro della Pizzeria del Cugino", emoji: "🍕" },
        { nome: "Serra di Fiori", emoji: "🌸" },
        { nome: "Negozio di Mobili", emoji: "💺" },
        { nome: "Circo in Viaggio", emoji: "🐘" },
        { nome: "Vecchio Cinema di Paese", emoji: "🎬", f: "teatro" },
        { nome: "Officina del Meccanico", emoji: "🔧" },
        { nome: "Agriturismo", emoji: "🐑" },
        { nome: "Casello Ferroviario Abbandonato", emoji: "🚦" },
        { nome: "Sala Prove", emoji: "🎸" },
        { nome: "Deposito dei Carri di Carnevale", emoji: "🎉" },
        { nome: "Casa di Riposo", emoji: "👴" },
        { nome: "Vecchia Scuola Chiusa", emoji: "🏫" },
        { nome: "Palestra di Arrampicata", emoji: "🧗" },
        { nome: "Biblioteca di Quartiere", emoji: "📚" },
        { nome: "Lavanderia del Palazzo", emoji: "🧼" },
        { nome: "Casa Cantoniera", emoji: "🛤️" },
        { nome: "Campeggio Fuori Stagione", emoji: "🌰" },
        { nome: "Centro Commerciale di Notte", emoji: "🏬" },
        { nome: "Acquario Comunale", emoji: "🐠" },
        { nome: "Stabilimento Balneare Chiuso", emoji: "🐚", f: "vacanze" },
        { nome: "Maneggio", emoji: "🐎", f: "fattorie" },
        { nome: "Cantiere Navale", emoji: "🛠️" },
        { nome: "Negozio di Antiquariato", emoji: "🏺" },
        { nome: "Tipografia", emoji: "🖨️" },
        { nome: "Studio del Pittore", emoji: "🎨" },
        { nome: "Luna Park Chiuso", emoji: "🎡" },
        { nome: "Panificio di Notte", emoji: "🥖" }
      ],
      C: [
        { nome: "Casa dei Tuoi Genitori", emoji: "🏠", f: "parenti" },
        { nome: "Sotto un Ponte", emoji: "🌉" },
        { nome: "Dentro l'Armadio", emoji: "🚪", f: "mobili" },
        { nome: "Cabina Telefonica", emoji: "☎️" },
        { nome: "Dietro il Divano", emoji: "🛋️", f: "mobili" },
        { nome: "Nel Bagagliaio dell'Auto", emoji: "🧳" },
        { nome: "Sopra un Albero", emoji: "🌳", f: "alberi" },
        { nome: "Nel Bidone della Spazzatura", emoji: "🗑️", f: "cassonetti" },
        { nome: "Castello Gonfiabile", emoji: "🎪" },
        { nome: "Sotto il Letto", emoji: "🛌", f: "mobili" },
        { nome: "Nella Cuccia del Cane", emoji: "🐕" },
        { nome: "Roulotte in Campeggio", emoji: "🏕️", f: "camper" },
        { nome: "Capanno del Vicino", emoji: "🔨", f: "capanni" },
        { nome: "Spogliatoio della Palestra", emoji: "🧦" },
        { nome: "Sagra di Paese Affollata", emoji: "🎠", f: "piazza" },
        { nome: "Dietro la Tenda della Doccia", emoji: "🚿", f: "mobili" },
        { nome: "Bagno dell'Autogrill", emoji: "🚻" },
        { nome: "Cassonetto dei Vestiti Usati", emoji: "👕", f: "cassonetti" },
        { nome: "Tenda in Giardino", emoji: "⛺" },
        { nome: "Cabina per Fototessere", emoji: "📸" },
        { nome: "Dietro un Cespuglio", emoji: "🌿" },
        { nome: "Vetrina di un Negozio", emoji: "🛍️", f: "scena" },
        { nome: "Piscina di Palline", emoji: "🎈" },
        { nome: "Sotto l'Ombrellone", emoji: "⛱️" },
        { nome: "Dietro il Cartello Stradale", emoji: "🚧" },
        { nome: "Casa dell'Ex", emoji: "💔" },
        { nome: "Dentro il Pianoforte", emoji: "🎹" },
        { nome: "Nel Pollaio", emoji: "🐔" },
        { nome: "Sotto il Tavolo del Ristorante", emoji: "🍽️" },
        { nome: "Casa sull'Albero", emoji: "🌲", f: "alberi" },
        { nome: "Dentro un Pupazzo di Neve", emoji: "⛄" },
        { nome: "Cestone dei Panni Sporchi", emoji: "👚", f: "mobili" },
        { nome: "Sotto il Tappeto", emoji: "🧶", f: "mobili" },
        { nome: "Dentro la Fontana", emoji: "💧", f: "piazza" },
        { nome: "Dietro una Statua", emoji: "🗿" },
        { nome: "Cabina della Spiaggia", emoji: "👙" },
        { nome: "Dietro la Lavagna", emoji: "✏️" },
        { nome: "Frigorifero Spento", emoji: "🧃", f: "mobili" },
        { nome: "Sotto il Palco del Concerto", emoji: "🎤" },
        { nome: "Ascensore a Vetri", emoji: "🔼" },
        { nome: "Barile di Legno", emoji: "🛢️" },
        { nome: "Nave dei Pirati del Parco Giochi", emoji: "🏴‍☠️" },
        { nome: "Sotto il Banco del Mercato", emoji: "🍅", f: "piazza" }
      ]
    }
  ]
});

/* =========================================================
   DATI — Tema «La Scuderia» per il gioco «L'Asta» (24 dic 2026, il proprietario: «sì, facciamo la scuderia»). ACCESO il 24 dic 2026
   (nel pezzo asta-temi). Le carte di ogni round, fasce A (le migliori), B (medie), C (scarse ma credibili).
   Sulla carta solo CHE COS'È: mai pregi, difetti o come andrà (li scopre la storia). Il mondo e le frasi: data/asta-scuderia-frasi.js.
   La macchina non è un round: è buona e uguale per tutti.
   ========================================================= */
(window.SG_ASTA_TEMI = window.SG_ASTA_TEMI || []).push({
  id: "scuderia",
  nome: "La Scuderia",
  icona: "🏎️",
  sottotitolo: "Metti su la scuderia per il Gran Premio: vince chi taglia il traguardo",
  scenari: [ { emoji: "🚦", testo: "Si spengono i semafori: quale scuderia arriva in fondo?" } ],
  round: [
    {
      nome: "Il Pilota", icona: "🏎️",
      A: [
        { nome: "Campionessa del Mondo in Carica", emoji: "🏆", f: "campione" },
        { nome: "Collaudatore di Auto da Corsa", emoji: "🏎️" },
        { nome: "Stuntman del Cinema", emoji: "🎬" },
        { nome: "Rallista dei Ghiacci", emoji: "❄️", f: "neve" },
        { nome: "Ex Campione Tornato dalla Pensione", emoji: "🎖️", f: "campione" },
        { nome: "Prodigio dei Kart", emoji: "🏁" },
        { nome: "Campionessa di Motocross", emoji: "🏍️", f: "campione" },
        { nome: "Pilota di Caccia", emoji: "✈️", f: "pilota" },
        { nome: "Regina delle Gare in Salita", emoji: "⛰️" },
        { nome: "Campione di Simulatori di Guida", emoji: "🎮", f: "videogiochi" },
        { nome: "Veterano delle Ventiquattr'Ore", emoji: "⏱️" },
        { nome: "Pilota di Accelerazione", emoji: "🚀", f: "pilota" },
        { nome: "Pilota di Gare nel Deserto", emoji: "🐪", f: "pilota" },
        { nome: "Autista di Ambulanza", emoji: "🚑", f: "autista" },
        { nome: "Campione di Motonautica", emoji: "🚤", f: "campione" },
        { nome: "Pilota di Elicotteri di Soccorso", emoji: "🚁", f: "pilota" },
        { nome: "Pilota di Bob", emoji: "🛷", f: "pilota" },
        { nome: "Autista del Presidente", emoji: "🎩", f: "autista" },
        { nome: "Istruttrice di Guida Sportiva", emoji: "📋", f: "patente" },
        { nome: "Erede di una Famiglia di Piloti", emoji: "👑" },
        { nome: "Pilota Giramondo", emoji: "🌍", f: "pilota" },
        { nome: "Campione di Derapate", emoji: "💨", f: "campione" },
        { nome: "Pilota di Formula Elettrica", emoji: "⚡", f: "pilota" },
        { nome: "Campionessa di Gare di Camion", emoji: "🚚", f: "campione" },
        { nome: "Istruttore della Polizia Stradale", emoji: "🚓", f: "patente" },
        { nome: "Pilota di Motoslitte", emoji: "⛄", f: "neve" },
        { nome: "Pilota di Aerei Acrobatici", emoji: "🛩️", f: "pilota" },
        { nome: "Regina dei Circuiti Cittadini", emoji: "🏙️" },
        { nome: "Navigatrice di Rally", emoji: "📍", f: "strade" },
        { nome: "Campione di Quad", emoji: "🏜️", f: "campione" },
        { nome: "Pilota di Auto Solari", emoji: "🔆", f: "pilota" },
        { nome: "Pilota di Monoposto Storiche", emoji: "🚗", f: "pilota" },
        { nome: "Campionessa di Rally Notturni", emoji: "🦉", f: "campione" },
        { nome: "Pilota di Hovercraft", emoji: "🌬️", f: "pilota" },
        { nome: "Collaudatrice di Razzi", emoji: "🧨" },
        { nome: "Campione di Sidecar", emoji: "👥", f: "campione" },
        { nome: "Pilota di Idrovolanti", emoji: "🦆", f: "pilota" },
        { nome: "Autista dei Pompieri", emoji: "🧯", f: "autista" },
        { nome: "Guidatrice di Monster Truck", emoji: "👹" },
        { nome: "Pilota dell'Auto di Sicurezza", emoji: "🚘", f: "pilota" },
        { nome: "Campione di Gimcane", emoji: "🔀", f: "campione" },
        { nome: "Pilota di Aerei Postali", emoji: "📬", f: "pilota" },
        { nome: "Campionessa di Slitte coi Cani", emoji: "🐕", f: "neve" },
        { nome: "Ingegnera che si è Costruita l'Auto", emoji: "📐" },
        { nome: "Istruttore di Corsi Antisbandata", emoji: "🌀", f: "patente" },
        { nome: "Maestro dei Sorpassi", emoji: "🎯" },
        { nome: "Regina delle Partenze", emoji: "🚦" },
        { nome: "Pilota di Motoscafi d'Altura", emoji: "🌊", f: "barche" }
      ],
      B: [
        { nome: "Tassista di Città", emoji: "🚕", f: "autista" },
        { nome: "Postina in Motorino", emoji: "📮", f: "consegne" },
        { nome: "Fattorino delle Pizze", emoji: "🍕", f: "consegne" },
        { nome: "Autista di Scuolabus", emoji: "🚌", f: "autista" },
        { nome: "Camionista di Lungo Corso", emoji: "🚛", f: "autista" },
        { nome: "Autista di Autobus Notturni", emoji: "🌙", f: "autista" },
        { nome: "Istruttore di Scuola Guida", emoji: "🚸", f: "patente" },
        { nome: "Motoscafista di Laguna", emoji: "🛥️", f: "barche" },
        { nome: "Corriere dei Pacchi", emoji: "📦", f: "consegne" },
        { nome: "Meccanico che Sognava di Correre", emoji: "🔧" },
        { nome: "Giornalista di Motori", emoji: "📰" },
        { nome: "Pilota della Domenica", emoji: "☀️", f: "pilota" },
        { nome: "Figlia del Proprietario della Pista", emoji: "🔑" },
        { nome: "Ciclista Professionista", emoji: "🚴" },
        { nome: "Fantino", emoji: "🏇" },
        { nome: "Autista del Carro Attrezzi", emoji: "⛓️", f: "autista" },
        { nome: "Guida Turistica in Pulmino", emoji: "🗺️", f: "autista" },
        { nome: "Autista di Matrimoni", emoji: "💒", f: "autista" },
        { nome: "Campione di Macchinine Telecomandate", emoji: "🕹️", f: "campione" },
        { nome: "Skipper di Barca a Vela", emoji: "⛵", f: "barche" },
        { nome: "Trattorista", emoji: "🚜" },
        { nome: "Gondoliere", emoji: "🛶", f: "barche" },
        { nome: "Cocchiera di Carrozze", emoji: "🐴" },
        { nome: "Macchinista di Treni", emoji: "🚆", f: "autista" },
        { nome: "Autista del Camion dei Gelati", emoji: "🍦", f: "autista" },
        { nome: "Parcheggiatore d'Albergo", emoji: "🛎️" },
        { nome: "Pilota di Droni", emoji: "🛸", f: "videogiochi" },
        { nome: "Carrellista del Magazzino", emoji: "🏭" },
        { nome: "Pilota di Mongolfiere", emoji: "🎈", f: "pilota" },
        { nome: "Autista del Camion della Nettezza", emoji: "🗑️", f: "autista" },
        { nome: "Autista del Circo", emoji: "🎪", f: "autista" },
        { nome: "Autista del Bibliobus", emoji: "📖", f: "autista" },
        { nome: "Fioraia col Furgoncino", emoji: "💐", f: "consegne" }
      ],
      C: [
        { nome: "La Nonna con la Patente del Sessantadue", emoji: "👵", f: "nonni" },
        { nome: "Il Neopatentato", emoji: "🔰", f: "patente" },
        { nome: "Lo Zio delle Scorciatoie", emoji: "🧭", f: "strade" },
        { nome: "Quello che Guida in Ciabatte", emoji: "👣" },
        { nome: "Il Cugino Bravo su Gran Turismo", emoji: "👾", f: "videogiochi" },
        { nome: "Il Bocciato a Sei Esami di Guida", emoji: "📝", f: "patente" },
        { nome: "Il Re degli Autoscontri", emoji: "🎡" },
        { nome: "Il Cliente dell'Autonoleggio", emoji: "🚙" },
        { nome: "La Zia del Sedile di Dietro", emoji: "🗣️" },
        { nome: "Il Papà che Parte per le Vacanze", emoji: "🧳" },
        { nome: "La Signora col Navigatore in Dialetto", emoji: "📡", f: "strade" },
        { nome: "Il Nonno coi Guanti di Pelle", emoji: "🧤", f: "nonni" },
        { nome: "La Cognata Regina di Mario Kart", emoji: "🍄", f: "videogiochi" },
        { nome: "L'Autista del Trenino Turistico", emoji: "🚂", f: "autista" },
        { nome: "Quello che Canta al Volante", emoji: "🎤" },
        { nome: "Il Turista con la Guida a Sinistra", emoji: "💂" },
        { nome: "Quello del Trattorino Tagliaerba", emoji: "🌿" },
        { nome: "Il Papà della Fila Davanti a Scuola", emoji: "🏫" },
        { nome: "La Coppia che Litiga sulla Strada", emoji: "💑", f: "strade" },
        { nome: "Il Golfista col Carrellino", emoji: "⛳" },
        { nome: "Quello del Risciò", emoji: "🛺" },
        { nome: "Quello che Frena per i Piccioni", emoji: "🐦" },
        { nome: "La Signora che si Trucca al Semaforo", emoji: "💄" },
        { nome: "Il Collezionista di Multe", emoji: "🧾" },
        { nome: "Il Fanatico dei Limiti di Velocità", emoji: "🐌" },
        { nome: "Quello che Cerca Parcheggio", emoji: "🅿️", f: "strade" },
        { nome: "Il Signore col Triciclo", emoji: "🚲" },
        { nome: "La Zia con la Cartina al Contrario", emoji: "🙃", f: "strade" }
      ]
    },
    {
      nome: "L'Accessorio", icona: "🔩",
      A: [
        { nome: "Gomme Morbide da Qualifica", emoji: "⚫", f: "gomme" },
        { nome: "Gomme Scolpite da Pioggia", emoji: "🌧️", f: "gomme" },
        { nome: "Alettone Regolabile", emoji: "🛫" },
        { nome: "Freni in Carbonio", emoji: "🛑" },
        { nome: "Radio di Bordo Militare", emoji: "📻" },
        { nome: "Volante Pieno di Pulsanti", emoji: "🎛️", f: "volante" },
        { nome: "Cambio Elettronico", emoji: "⚙️", f: "spinta" },
        { nome: "Tuta Refrigerata", emoji: "🧊", f: "fresco" },
        { nome: "Casco con Visore Digitale", emoji: "⛑️", f: "addosso" },
        { nome: "Parabrezza Riscaldato", emoji: "🔥" },
        { nome: "Fari da Rally", emoji: "🔦" },
        { nome: "Motorino Elettrico Ausiliario", emoji: "🔋", f: "spinta" },
        { nome: "Sospensioni Attive", emoji: "🦘" },
        { nome: "Sedile su Misura", emoji: "💺", f: "sedile" },
        { nome: "Telecamera Posteriore", emoji: "📹", f: "dietro" },
        { nome: "Vernice Aerodinamica", emoji: "🎨" },
        { nome: "Marmitta in Titanio", emoji: "💨", f: "spinta" },
        { nome: "Stazione Meteo di Bordo", emoji: "🌡️" },
        { nome: "Computer della Telemetria", emoji: "💻" },
        { nome: "Serbatoio Supplementare", emoji: "⛽" },
        { nome: "Cinture a Sei Punti", emoji: "🎗️" },
        { nome: "Assetto Ribassato", emoji: "📉" },
        { nome: "Turbina Supplementare", emoji: "🌪️", f: "spinta" },
        { nome: "Visiera Idrorepellente", emoji: "💧", f: "addosso" },
        { nome: "Sterzo di Precisione", emoji: "🎯", f: "volante" },
        { nome: "Termocoperte per le Gomme", emoji: "🧣", f: "gomme" },
        { nome: "Carburante da Gara", emoji: "🧪", f: "spinta" },
        { nome: "Sistema Antislittamento", emoji: "🧲" },
        { nome: "Luce Posteriore da Pioggia", emoji: "🚨", f: "dietro" },
        { nome: "Raffreddamento ad Acqua", emoji: "🌊", f: "fresco" },
        { nome: "Cerchi Leggeri", emoji: "⚪", f: "gomme" },
        { nome: "Sensori della Pressione delle Gomme", emoji: "🎈", f: "gomme" },
        { nome: "Scudo Termico sul Motore", emoji: "🌋" },
        { nome: "Radar Anticollisione", emoji: "📡" },
        { nome: "Gomme Autoriparanti", emoji: "♻️", f: "gomme" },
        { nome: "Paratie Laterali", emoji: "🧱" },
        { nome: "Telaio Superleggero", emoji: "🦴" },
        { nome: "Differenziale da Corsa", emoji: "🔄" },
        { nome: "Frizione da Gara", emoji: "🦶", f: "spinta" },
        { nome: "Pompa della Benzina Potenziata", emoji: "⛲", f: "spinta" },
        { nome: "Batteria a Lunga Durata", emoji: "🔌" },
        { nome: "Partenza Automatica", emoji: "🤖", f: "spinta" },
        { nome: "Ammortizzatori da Rally", emoji: "🐇" },
        { nome: "Casco con la Radio", emoji: "🎙️", f: "addosso" },
        { nome: "Ala Posteriore Gigante", emoji: "🦅" },
        { nome: "Olio Motore Speciale", emoji: "🛢️" },
        { nome: "Martinetti Automatici", emoji: "🦾" },
        { nome: "Filtro dell'Aria da Corsa", emoji: "🌬️" },
        { nome: "Luci di Frenata Intelligenti", emoji: "💡", f: "dietro" },
        { nome: "Mappa Digitale della Pista", emoji: "🖥️", f: "strada" }
      ],
      B: [
        { nome: "Tergicristalli Nuovi", emoji: "🧽" },
        { nome: "Specchietti Panoramici", emoji: "👀", f: "dietro" },
        { nome: "Navigatore Satellitare", emoji: "🛰️", f: "strada" },
        { nome: "Catene da Neve", emoji: "⛓️", f: "gomme" },
        { nome: "Borraccia con la Cannuccia", emoji: "🥤", f: "bere" },
        { nome: "Impianto Stereo", emoji: "🔊", f: "musica" },
        { nome: "Clacson a Trombetta", emoji: "📯", f: "suono" },
        { nome: "Tappetini di Gomma", emoji: "🟫" },
        { nome: "Ventola di Riserva", emoji: "🌀", f: "fresco" },
        { nome: "Cassetta degli Attrezzi", emoji: "🧰" },
        { nome: "Estintore", emoji: "🧯" },
        { nome: "Occhiali da Sole Sportivi", emoji: "🕶️", f: "addosso" },
        { nome: "Thermos di Caffè", emoji: "☕", f: "bere" },
        { nome: "Portapacchi", emoji: "🧳" },
        { nome: "Tettuccio Apribile", emoji: "🌤️", f: "sole" },
        { nome: "Guanti da Corsa", emoji: "🧤", f: "addosso" },
        { nome: "Sensori di Parcheggio", emoji: "📶", f: "dietro" },
        { nome: "Nastro Telato", emoji: "🎞️" },
        { nome: "Scarpe da Pilota", emoji: "👟", f: "addosso" },
        { nome: "Barra di Traino", emoji: "⚓", f: "paraurti" },
        { nome: "Paraurti Rinforzato", emoji: "🛡️", f: "paraurti" },
        { nome: "Portatelefono a Ventosa", emoji: "📱" },
        { nome: "Antifurto con la Sirena", emoji: "🔐", f: "suono" },
        { nome: "Frigobar", emoji: "🥶", f: "bere" },
        { nome: "Triangolo di Emergenza", emoji: "🔺" },
        { nome: "Crick", emoji: "⬆️" },
        { nome: "Telo Copriauto", emoji: "⛺" },
        { nome: "Luci al Neon", emoji: "🌈" },
        { nome: "Vetri Oscurati", emoji: "⬛", f: "sole" },
        { nome: "Poggiatesta Imbottito", emoji: "🛏️", f: "sedile" },
        { nome: "Cavi per la Batteria", emoji: "⚡" },
        { nome: "Cuffie Antirumore", emoji: "🎧", f: "addosso" },
        { nome: "Panno Antiappannante", emoji: "🌫️" },
        { nome: "Cronometro da Polso", emoji: "⏱️" },
        { nome: "Borsa Frigo", emoji: "🍧", f: "bere" },
        { nome: "Kit di Fusibili", emoji: "🎚️" },
        { nome: "Ganci Elastici", emoji: "➰" },
        { nome: "Imbuto per la Benzina", emoji: "🔻" },
        { nome: "Spazzola per i Vetri", emoji: "🧼" },
        { nome: "Pompa per le Gomme", emoji: "🚲", f: "gomme" },
        { nome: "Cassetta del Pronto Soccorso", emoji: "💊" },
        { nome: "Coperta Isotermica", emoji: "✨" },
        { nome: "Vaschetta dell'Acqua per i Vetri", emoji: "💦" },
        { nome: "Rete Portaoggetti", emoji: "🕸️" },
        { nome: "Paraspruzzi", emoji: "☔", f: "paraurti" },
        { nome: "Chiavi di Ricambio", emoji: "🔑" },
        { nome: "Altoparlante sul Tetto", emoji: "📢", f: "suono" }
      ],
      C: [
        { nome: "Alberello Profumato", emoji: "🌲", f: "cruscotto" },
        { nome: "Dadi di Peluche", emoji: "🎲", f: "cruscotto" },
        { nome: "Cagnolino che Muove la Testa", emoji: "🐶", f: "cruscotto" },
        { nome: "Coprisedile a Palline", emoji: "🟤", f: "sedile" },
        { nome: "Ballerina da Cruscotto", emoji: "💃", f: "cruscotto" },
        { nome: "Adesivo «Bimbo a Bordo»", emoji: "👶", f: "scritte" },
        { nome: "Coprivolante di Pelliccia", emoji: "🐻", f: "volante" },
        { nome: "Tendine Parasole", emoji: "😎", f: "sole" },
        { nome: "Cassetta di Canzoni Estive", emoji: "📼", f: "musica" },
        { nome: "Ventilatore a Pile", emoji: "🍃", f: "fresco" },
        { nome: "Lattine Legate al Paraurti", emoji: "🥫", f: "paraurti" },
        { nome: "Bandierina sull'Antenna", emoji: "🚩" },
        { nome: "Ruotino di Scorta", emoji: "⭕", f: "gomme" },
        { nome: "Targa Personalizzata", emoji: "🔠", f: "scritte" },
        { nome: "Mappa di Carta Stropicciata", emoji: "🗺️", f: "strada" },
        { nome: "Campanello da Bicicletta", emoji: "🔔", f: "suono" },
        { nome: "Fiocco Gigante sul Cofano", emoji: "🎀" },
        { nome: "Fiamme Adesive", emoji: "🌶️", f: "scritte" },
        { nome: "Corna da Toro sul Cofano", emoji: "🐂" },
        { nome: "Piumino per la Polvere", emoji: "🧹" },
        { nome: "Naso Rosso sul Paraurti", emoji: "🔴", f: "paraurti" },
        { nome: "Ciglia Finte sui Fari", emoji: "👁️" },
        { nome: "Baffi Finti sulla Griglia", emoji: "🧔", f: "paraurti" },
        { nome: "Telecomando del Cancello", emoji: "📟" },
        { nome: "Coda di Volpe Finta sull'Antenna", emoji: "🦊" }
      ]
    },
    {
      nome: "Ai Box", icona: "🧰",
      A: [
        { nome: "Capo Meccanica della Nazionale", emoji: "👩‍🔧", f: "meccanico" },
        { nome: "Ingegnere di Pista", emoji: "📐", f: "numeri" },
        { nome: "Squadra Cambio Gomme", emoji: "🔄", f: "gomme" },
        { nome: "Stratega di Gara", emoji: "♟️", f: "numeri" },
        { nome: "Motorista di Astronavi", emoji: "🚀", f: "meccanico" },
        { nome: "Esperta di Telemetria", emoji: "📊", f: "numeri" },
        { nome: "Chirurgo dei Motori", emoji: "🩺", f: "medico" },
        { nome: "Ex Meccanico dei Rally", emoji: "🏁", f: "meccanico" },
        { nome: "Saldatrice Artistica", emoji: "🎇", f: "lamiera" },
        { nome: "Fisioterapista dei Campioni", emoji: "💆", f: "medico" },
        { nome: "Fabbro con la Fucina", emoji: "⚒️", f: "lamiera" },
        { nome: "Gommista di Terza Generazione", emoji: "🏪", f: "gomme" },
        { nome: "Meccanico di Sottomarini", emoji: "⚓", f: "meccanico" },
        { nome: "Psicologa dello Sport", emoji: "🧠", f: "medico" },
        { nome: "Meccanico della Metropolitana", emoji: "🚇", f: "meccanico" },
        { nome: "Restauratore di Auto d'Epoca", emoji: "🚗", f: "lamiera" },
        { nome: "Specialista dei Freni", emoji: "🛑" },
        { nome: "Esperta di Aerodinamica", emoji: "🌬️", f: "numeri" },
        { nome: "Meccanica dei Traghetti", emoji: "🚢", f: "meccanico" },
        { nome: "Inventrice con Trenta Brevetti", emoji: "💡" },
        { nome: "Ex Capo dei Box", emoji: "🎧" },
        { nome: "Esperta di Sospensioni", emoji: "🦘", f: "meccanico" },
        { nome: "Cronometrista Olimpico", emoji: "⏱️", f: "numeri" },
        { nome: "Meccanico di Aerei", emoji: "✈️", f: "meccanico" },
        { nome: "Tecnica delle Turbine", emoji: "🌪️", f: "meccanico" },
        { nome: "Capitana dei Vigili del Fuoco", emoji: "🚒" },
        { nome: "Meccanica di Moto da Gara", emoji: "🏍️", f: "meccanico" },
        { nome: "Esperto di Carburanti", emoji: "🧪" },
        { nome: "Costruttrice di Robot", emoji: "🤖", f: "numeri" },
        { nome: "Vecchia Volpe dei Box", emoji: "🦊" },
        { nome: "Meccanico dei Trattori", emoji: "🚜", f: "meccanico" },
        { nome: "Esperta di Pneumatici", emoji: "⚫", f: "gomme" }
      ],
      B: [
        { nome: "Cuoco del Box", emoji: "👨‍🍳", f: "cucina" },
        { nome: "Benzinaio della Statale", emoji: "⛽" },
        { nome: "Studentessa di Ingegneria", emoji: "📘", f: "numeri" },
        { nome: "Carrozziere di Paese", emoji: "🔨", f: "lamiera" },
        { nome: "Riparatrice di Biciclette", emoji: "🚲" },
        { nome: "Elettrauto in Pensione", emoji: "🔌", f: "fili" },
        { nome: "Infermiera del Pronto Soccorso", emoji: "🏥", f: "medico" },
        { nome: "Magazziniere", emoji: "📋", f: "magazzino" },
        { nome: "Addetta alla Lavagna dei Tempi", emoji: "⏲️" },
        { nome: "Lavavetri", emoji: "🧽", f: "pulizie" },
        { nome: "Radiotecnico", emoji: "📻", f: "fili" },
        { nome: "Vetraio", emoji: "🔷" }
      ],
      C: [
        { nome: "Il Cugino Tuttofare", emoji: "🔧", f: "parenti" },
        { nome: "Quello con la Vite in Tasca", emoji: "🔩", f: "quello" },
        { nome: "Il Pensionato dei Cantieri", emoji: "👴", f: "cantiere" },
        { nome: "Quello che ha Visto un Tutorial", emoji: "📺", f: "quello" },
        { nome: "L'Amico che Regge la Torcia", emoji: "🔦" },
        { nome: "Il Tuttologo del Bar", emoji: "🍺" },
        { nome: "Il Suocero col Metro", emoji: "📏", f: "parenti" },
        { nome: "La Tirocinante al Primo Giorno", emoji: "🐣", f: "prova" },
        { nome: "L'Apprendista di Novant'Anni", emoji: "🧓", f: "prova" },
        { nome: "La Signora delle Pulizie", emoji: "🧼", f: "pulizie" },
        { nome: "Il Collezionista di Bulloni", emoji: "🗃️" },
        { nome: "Lo Zio che Dice «Ci Penso Io»", emoji: "👍", f: "parenti" },
        { nome: "Quello in Pausa Pranzo", emoji: "🥪", f: "quello" },
        { nome: "Il Vicino col Trapano", emoji: "🏠" },
        { nome: "Il Nipote Bravo col Computer", emoji: "🖥️", f: "parenti" },
        { nome: "Il Tifoso con la Bandiera", emoji: "🚩" },
        { nome: "Il Pupazzo Mascotte", emoji: "🐻" }
      ]
    },
    {
      nome: "Lo Sponsor", icona: "💰",
      A: [
        { nome: "La Banca della Città", emoji: "🏦", f: "soldi" },
        { nome: "La Fabbrica di Gomme", emoji: "⚫", f: "motori" },
        { nome: "La Compagnia Aerea", emoji: "✈️", f: "viaggi" },
        { nome: "Il Gigante dei Computer", emoji: "💻" },
        { nome: "La Catena di Supermercati", emoji: "🛒", f: "negozi" },
        { nome: "L'Acciaieria", emoji: "🏭", f: "ferro" },
        { nome: "Il Pastificio", emoji: "🍝", f: "forno" },
        { nome: "La Fabbrica di Cioccolato", emoji: "🍫", f: "dolci" },
        { nome: "La Compagnia di Assicurazioni", emoji: "☂️", f: "soldi" },
        { nome: "Il Corriere Espresso", emoji: "📦", f: "consegne" },
        { nome: "I Distributori di Benzina", emoji: "⛽", f: "motori" },
        { nome: "La Casa di Moda", emoji: "👗", f: "vestiti" },
        { nome: "La Compagnia di Crociere", emoji: "🛳️", f: "viaggi" },
        { nome: "La Gioielleria del Corso", emoji: "💍" },
        { nome: "Il Mobilificio", emoji: "🛋️", f: "legno" },
        { nome: "La Fabbrica di Motorini", emoji: "🛵", f: "motori" },
        { nome: "Il Canale Televisivo", emoji: "📺" },
        { nome: "La Torrefazione del Caffè", emoji: "☕", f: "bar" },
        { nome: "Il Parco Acquatico", emoji: "🌊", f: "acqua" },
        { nome: "La Fabbrica di Occhiali", emoji: "🕶️", f: "foto" },
        { nome: "L'Impresa di Costruzioni", emoji: "🏗️" },
        { nome: "Il Marchio di Orologi", emoji: "⌚" },
        { nome: "La Casa Cinematografica", emoji: "🎬", f: "spettacolo" },
        { nome: "La Fabbrica di Elicotteri", emoji: "🚁", f: "viaggi" },
        { nome: "La Catena di Hamburger", emoji: "🍔", f: "carne" },
        { nome: "La Fabbrica di Giocattoli", emoji: "🧸", f: "gioco" },
        { nome: "La Marca di Scarpe Sportive", emoji: "👟", f: "vestiti" },
        { nome: "La Compagnia Telefonica", emoji: "📱" },
        { nome: "La Casa di Profumi", emoji: "🌹", f: "fiori" },
        { nome: "La Ditta di Videogiochi", emoji: "🎮", f: "gioco" },
        { nome: "La Fabbrica di Frigoriferi", emoji: "🧊" },
        { nome: "L'Azienda dei Trattori", emoji: "🚜", f: "motori" },
        { nome: "La Catena di Cinema", emoji: "🎦", f: "spettacolo" },
        { nome: "La Compagnia dei Treni", emoji: "🚄", f: "viaggi" },
        { nome: "La Fabbrica di Vernici", emoji: "🎨" },
        { nome: "La Fabbrica di Pentole", emoji: "🍳" },
        { nome: "La Società delle Autostrade", emoji: "🛣️" },
        { nome: "Il Grande Magazzino", emoji: "🏬", f: "negozi" },
        { nome: "La Fabbrica di Lampadine", emoji: "💡" },
        { nome: "La Fabbrica di Batterie", emoji: "🔋" },
        { nome: "L'Azienda dell'Acqua Minerale", emoji: "💧" },
        { nome: "Il Parco dei Divertimenti", emoji: "🎢", f: "paese" },
        { nome: "La Catena di Alberghi", emoji: "🛎️", f: "viaggi" },
        { nome: "La Fabbrica di Valigie", emoji: "💼" }
      ],
      B: [
        { nome: "Il Salumificio del Paese", emoji: "🥓", f: "carne" },
        { nome: "Il Bar Sport", emoji: "⚽", f: "bar" },
        { nome: "La Pizzeria da Asporto", emoji: "🍕", f: "forno" },
        { nome: "La Concessionaria dell'Usato", emoji: "🚗", f: "motori" },
        { nome: "L'Autoscuola", emoji: "🚦", f: "motori" },
        { nome: "La Palestra", emoji: "🏋️" },
        { nome: "Il Ferramenta", emoji: "🔨", f: "ferro" },
        { nome: "Il Panificio", emoji: "🥖", f: "forno" },
        { nome: "La Farmacia", emoji: "💊", f: "salute" },
        { nome: "L'Agenzia di Viaggi", emoji: "🧳", f: "viaggi" },
        { nome: "Il Vivaio", emoji: "🌳" },
        { nome: "La Lavanderia", emoji: "🧺", f: "vestiti" },
        { nome: "La Gelateria", emoji: "🍦", f: "dolci" },
        { nome: "Il Caseificio", emoji: "🧀" },
        { nome: "La Cantina Sociale", emoji: "🍇", f: "bar" },
        { nome: "La Falegnameria", emoji: "🪓", f: "legno" },
        { nome: "L'Impresa di Pulizie", emoji: "🧹" },
        { nome: "Il Negozio di Animali", emoji: "🐾", f: "animali" },
        { nome: "L'Hotel sul Mare", emoji: "🏨", f: "viaggi" },
        { nome: "La Tipografia", emoji: "🖨️", f: "carta" },
        { nome: "La Fabbrica di Materassi", emoji: "🛏️", f: "legno" },
        { nome: "La Discoteca", emoji: "🎧", f: "musica" },
        { nome: "Lo Studio Dentistico", emoji: "🦷", f: "salute" },
        { nome: "Il Negozio di Biciclette", emoji: "🚲", f: "motori" },
        { nome: "La Ditta di Fuochi d'Artificio", emoji: "🎆" },
        { nome: "Il Fioraio", emoji: "💐", f: "fiori" },
        { nome: "Il Ristorante di Sushi", emoji: "🍣" },
        { nome: "Il Campeggio", emoji: "⛺", f: "viaggi" },
        { nome: "Il Centro Estetico", emoji: "💅", f: "salute" },
        { nome: "L'Agriturismo", emoji: "🐄" },
        { nome: "Il Centro Commerciale", emoji: "🛍️", f: "negozi" },
        { nome: "La Rimessa dei Pullman", emoji: "🚌", f: "motori" },
        { nome: "Il Birrificio", emoji: "🍺", f: "bar" },
        { nome: "La Libreria del Centro", emoji: "📕", f: "carta" }
      ],
      C: [
        { nome: "La Macelleria che Paga in Salsicce", emoji: "🌭", f: "carne" },
        { nome: "La Merceria", emoji: "🧵", f: "vestiti" },
        { nome: "Il Chiosco delle Angurie", emoji: "🍉" },
        { nome: "L'Edicola", emoji: "📰", f: "carta" },
        { nome: "La Pro Loco", emoji: "🎪", f: "paese" },
        { nome: "Il Barbiere", emoji: "💈" },
        { nome: "La Sala Bingo", emoji: "🎱", f: "gioco" },
        { nome: "La Sagra della Cipolla", emoji: "🧅", f: "paese" },
        { nome: "La Ditta di Traslochi", emoji: "🚚", f: "consegne" },
        { nome: "Il Banco del Pesce", emoji: "🐟", f: "animali" },
        { nome: "Il Negozio di Cappelli", emoji: "🎩", f: "vestiti" },
        { nome: "La Rosticceria", emoji: "🍗", f: "carne" },
        { nome: "Il Fotografo delle Cerimonie", emoji: "📸", f: "foto" },
        { nome: "Il Negozio Tutto a Un Euro", emoji: "💶", f: "negozi" },
        { nome: "La Cartoleria", emoji: "✏️", f: "carta" },
        { nome: "Il Luna Park di Paese", emoji: "🎠", f: "paese" },
        { nome: "La Zia col Salvadanaio", emoji: "🐷", f: "soldi" },
        { nome: "La Bancarella dei Calzini", emoji: "🧦", f: "vestiti" },
        { nome: "Il Banchetto delle Limonate", emoji: "🍋" },
        { nome: "Il Venditore di Castagne", emoji: "🌰" },
        { nome: "Il Carretto dei Popcorn", emoji: "🍿" },
        { nome: "La Colletta della Classe", emoji: "🎒", f: "soldi" },
        { nome: "Il Chiosco delle Granite", emoji: "🍧", f: "dolci" },
        { nome: "Il Calzolaio dell'Angolo", emoji: "👞" }
      ]
    }
  ]
});

/* =========================================================
   DATI — Tema «I Naufraghi» per il gioco «L'Asta» (24 dic 2026, il proprietario: «mi piacciono tutti e 4 i round»). ACCESO il 24 dic 2026
   (nel pezzo asta-temi). Le carte di ogni round, fasce A (le migliori), B (medie), C (scarse ma credibili).
   Sulla carta solo CHE COS'È («Il Messaggio in Bottiglia», punto): pregi, difetti e lieto fine li scopre la storia. Frasi: data/asta-naufraghi-frasi.js.
   ========================================================= */
(window.SG_ASTA_TEMI = window.SG_ASTA_TEMI || []).push({
  id: "naufraghi",
  nome: "I Naufraghi",
  icona: "🏝️",
  sottotitolo: "La nave è affondata e l'isola è piccola: vince chi si fa salvare",
  scenari: [ { emoji: "🏝️", testo: "La nave è affondata, l'isola è piccola: chi si fa salvare?" } ],
  round: [
    {
      nome: "Cosa Hai Salvato", icona: "🧳",
      A: [
        { nome: "Cassetta degli Attrezzi", emoji: "🧰", f: "attrezzi" },
        { nome: "Coltellino Multiuso", emoji: "🔪", f: "attrezzi" },
        { nome: "Accendino Antivento", emoji: "🔥", f: "luce" },
        { nome: "Canna da Pesca", emoji: "🎣", f: "pesca" },
        { nome: "Corda da Alpinismo", emoji: "🧗" },
        { nome: "Telo della Vela Maestra", emoji: "⛵" },
        { nome: "Zaino da Esploratore", emoji: "🎒", f: "bagagli" },
        { nome: "Valigetta del Pronto Soccorso", emoji: "⛑️" },
        { nome: "Filtro per l'Acqua", emoji: "💧", f: "acqua" },
        { nome: "Fornello da Campo", emoji: "🍳", f: "pentole" },
        { nome: "Baule del Cuoco", emoji: "👨‍🍳", f: "pentole" },
        { nome: "Ascia da Boscaiolo", emoji: "🪓", f: "attrezzi" },
        { nome: "Maschera e Pinne", emoji: "🤿" },
        { nome: "Radiolina a Manovella", emoji: "📻" },
        { nome: "Pannello Solare", emoji: "☀️" },
        { nome: "Manuale di Sopravvivenza", emoji: "📖" },
        { nome: "Binocolo del Capitano", emoji: "🔭" },
        { nome: "Rete da Pesca", emoji: "🕸️", f: "pesca" },
        { nome: "Borraccia Termica", emoji: "🧉", f: "acqua" },
        { nome: "Torcia Subacquea", emoji: "🔦", f: "luce" },
        { nome: "Sacco di Riso", emoji: "🍚", f: "cibo" },
        { nome: "Pentola d'Acciaio", emoji: "🍲", f: "pentole" },
        { nome: "Bussola da Marinaio", emoji: "🧭" },
        { nome: "Zanzariera", emoji: "🦟" },
        { nome: "Sacco a Pelo", emoji: "🛌", f: "letto" },
        { nome: "Semi per l'Orto", emoji: "🌱" },
        { nome: "Cassa di Acqua Minerale", emoji: "🚰", f: "acqua" },
        { nome: "Giubbotto di Salvataggio", emoji: "🦺" },
        { nome: "Impermeabile da Marinaio", emoji: "🧥", f: "vestiti" },
        { nome: "Lente d'Ingrandimento", emoji: "🔍" },
        { nome: "Cassa di Arance", emoji: "🍊", f: "cibo" },
        { nome: "Generatore a Benzina", emoji: "⛽" },
        { nome: "Sacco di Patate", emoji: "🥔", f: "cibo" },
        { nome: "Cassa di Chiodi", emoji: "🔩", f: "attrezzi" },
        { nome: "Amaca da Viaggio", emoji: "🌙", f: "letto" },
        { nome: "Telone Impermeabile", emoji: "⛺" },
        { nome: "Coppia di Walkie-Talkie", emoji: "📟" },
        { nome: "Carta Nautica", emoji: "🗺️" },
        { nome: "Termos di Minestrone", emoji: "🥣", f: "cibo" },
        { nome: "Secchio con la Corda", emoji: "💦", f: "acqua" },
        { nome: "Arco da Tiro a Segno", emoji: "🏹", f: "sport" },
        { nome: "Sestante", emoji: "📐" },
        { nome: "Casco con la Lampada", emoji: "👷", f: "luce" },
        { nome: "Cassa di Pasta", emoji: "🍝", f: "cibo" },
        { nome: "Canotto di Salvataggio", emoji: "🚤" },
        { nome: "Scarponi da Montagna", emoji: "👟", f: "piedi" },
        { nome: "Batteria della Scialuppa", emoji: "🔋" },
        { nome: "Griglia da Barbecue", emoji: "🥩", f: "pentole" },
        { nome: "Coperta di Lana", emoji: "🧣", f: "letto" }
      ],
      B: [
        { nome: "Valigia di un Altro Passeggero", emoji: "🧳", f: "bagagli" },
        { nome: "Ombrello", emoji: "☂️" },
        { nome: "Cassa di Fagioli in Scatola", emoji: "🥫", f: "cibo" },
        { nome: "Materassino Gonfiabile", emoji: "🎈", f: "letto" },
        { nome: "Chitarra", emoji: "🎸", f: "musica" },
        { nome: "Lenzuola della Cabina", emoji: "🛏️", f: "letto" },
        { nome: "Specchio del Bagno", emoji: "🚿" },
        { nome: "Macchina Fotografica", emoji: "📷" },
        { nome: "Scatola del Cucito", emoji: "🧵" },
        { nome: "Crema Solare", emoji: "🧴" },
        { nome: "Tavola da Surf", emoji: "🏄" },
        { nome: "Fischietto", emoji: "😗" },
        { nome: "Mazzo di Carte", emoji: "🃏", f: "giochi" },
        { nome: "Pallone da Spiaggia", emoji: "🏐", f: "sport" },
        { nome: "Scatola di Biscotti", emoji: "🍪", f: "cibo" },
        { nome: "Divisa da Cameriere", emoji: "🤵", f: "vestiti" },
        { nome: "Racchette da Tennis", emoji: "🎾", f: "sport" },
        { nome: "Lampada a Olio", emoji: "🪔", f: "luce" },
        { nome: "Secchiello e Paletta", emoji: "🏖️" },
        { nome: "Barattolo di Miele", emoji: "🍯", f: "cibo" },
        { nome: "Stivali di Gomma", emoji: "🥾", f: "piedi" },
        { nome: "Scacchiera", emoji: "♟️", f: "giochi" },
        { nome: "Megafono dell'Animatore", emoji: "📣" },
        { nome: "Carrello dei Bagagli", emoji: "🛒", f: "bagagli" },
        { nome: "Moka", emoji: "☕", f: "pentole" },
        { nome: "Cappello di Paglia", emoji: "👒" },
        { nome: "Vassoio d'Argento", emoji: "🥈" },
        { nome: "Scopa", emoji: "🧹" },
        { nome: "Prosciutto Intero", emoji: "🍖", f: "cibo" },
        { nome: "Tanica Vuota", emoji: "🛢️", f: "acqua" },
        { nome: "Racchettoni da Spiaggia", emoji: "🏓", f: "sport" },
        { nome: "Barattolo di Marmellata", emoji: "🍓", f: "cibo" },
        { nome: "Tenda a Fiori della Cabina", emoji: "🌸" },
        { nome: "Sci d'Acqua", emoji: "🎿", f: "sport" },
        { nome: "Cassa di Gazzosa", emoji: "🥤", f: "acqua" },
        { nome: "Proiettore del Cinema di Bordo", emoji: "📽️" },
        { nome: "Campana della Nave", emoji: "🔔" },
        { nome: "Ventaglio di Seta", emoji: "🎐" }
      ],
      C: [
        { nome: "Telecomando della Tv", emoji: "📺" },
        { nome: "Phon", emoji: "💨" },
        { nome: "Ciabatta Sinistra", emoji: "👣", f: "piedi" },
        { nome: "Smoking della Serata di Gala", emoji: "🎩", f: "vestiti" },
        { nome: "Ferro da Stiro", emoji: "👔" },
        { nome: "Cuscino da Viaggio", emoji: "😴", f: "letto" },
        { nome: "Papillon", emoji: "🎀", f: "vestiti" },
        { nome: "Cartolina Mai Spedita", emoji: "✉️" },
        { nome: "Pigiama di Flanella", emoji: "🥱", f: "vestiti" },
        { nome: "Spazzolino Elettrico", emoji: "🦷" },
        { nome: "Chiave della Cabina", emoji: "🔑" },
        { nome: "Cuffie Senza Telefono", emoji: "🎧" },
        { nome: "Cubo Rompicapo", emoji: "🧩", f: "giochi" },
        { nome: "Bigodini", emoji: "💇" },
        { nome: "Menu del Ristorante", emoji: "🍽️" },
        { nome: "Tacchi a Spillo", emoji: "👠", f: "piedi" },
        { nome: "Bilancia Pesapersone", emoji: "⚖️" },
        { nome: "Dentiera di Scorta", emoji: "😁" },
        { nome: "Cartello «Non Disturbare»", emoji: "⛔" },
        { nome: "Sveglia Rotta", emoji: "⏰" },
        { nome: "Modellino della Nave", emoji: "🚢" },
        { nome: "Carta Fedeltà del Supermercato", emoji: "💳" },
        { nome: "Parrucca Bionda", emoji: "👱" },
        { nome: "Calzino Spaiato", emoji: "🧦", f: "piedi" }
      ]
    },
    {
      nome: "Il Riparo", icona: "⛺",
      A: [
        { nome: "Grotta sulla Spiaggia", emoji: "🕳️", f: "grotta" },
        { nome: "Casa sulla Palma", emoji: "🌳", f: "casa" },
        { nome: "Vecchio Faro", emoji: "🗼", f: "torre" },
        { nome: "Relitto del Galeone", emoji: "🏴‍☠️", f: "relitto" },
        { nome: "Capanna su Palafitte", emoji: "🏚️", f: "capanna" },
        { nome: "Stiva della Nave Arenata", emoji: "🚢", f: "relitto" },
        { nome: "Rovine di un Tempio", emoji: "🏛️" },
        { nome: "Bungalow del Resort Mai Aperto", emoji: "🏨" },
        { nome: "Tenda da Spedizione", emoji: "⛺", f: "tenda" },
        { nome: "Stazione Meteo Abbandonata", emoji: "🌡️", f: "scienza" },
        { nome: "Casa del Vecchio Guardiano", emoji: "🏠", f: "casa" },
        { nome: "Container Spiaggiato", emoji: "📦" },
        { nome: "Aereo da Turismo nella Giungla", emoji: "🛩️" },
        { nome: "Fortino dei Pirati", emoji: "🏰" },
        { nome: "Cabina del Comandante", emoji: "⚓", f: "cabina" },
        { nome: "Capanna di Tronchi", emoji: "🍂", f: "capanna" },
        { nome: "Laboratorio del Naturalista", emoji: "🔬", f: "scienza" },
        { nome: "Yacht Incagliato", emoji: "🛥️", f: "relitto" },
        { nome: "Sottomarino in Secca", emoji: "🔱", f: "relitto" },
        { nome: "Rifugio della Forestale", emoji: "🦌", f: "capanna" },
        { nome: "Caverna Dietro la Cascata", emoji: "💦", f: "grotta" },
        { nome: "Casa Galleggiante", emoji: "🏘️", f: "barca" },
        { nome: "Hangar degli Idrovolanti", emoji: "🛬" },
        { nome: "Base Scientifica", emoji: "🧪", f: "scienza" },
        { nome: "Casa di Pietra del Pastore", emoji: "🐑", f: "casa" },
        { nome: "Traghetto in Secca", emoji: "⛴️", f: "relitto" },
        { nome: "Bunker Antitempesta", emoji: "🛡️" }
      ],
      B: [
        { nome: "Amaca tra Due Palme", emoji: "😴", f: "palma" },
        { nome: "Scialuppa Rovesciata", emoji: "🛶", f: "barca" },
        { nome: "Tettoia di Foglie", emoji: "🍃", f: "foglie" },
        { nome: "Capanna di Bambù", emoji: "🎋", f: "capanna" },
        { nome: "Casotto delle Barche", emoji: "🚣", f: "capanna" },
        { nome: "Tronco Cavo", emoji: "🌲" },
        { nome: "Cabina del Bagnino", emoji: "🏊", f: "cabina" },
        { nome: "Chiosco delle Bibite", emoji: "🥤", f: "cucina" },
        { nome: "Terrazza sugli Scogli", emoji: "🌊" },
        { nome: "Tenda Fatta con la Vela", emoji: "⛵", f: "tenda" },
        { nome: "Cerchio di Valigie", emoji: "🧳" },
        { nome: "Torretta d'Avvistamento", emoji: "🔭", f: "torre" },
        { nome: "Capanno dei Pescatori", emoji: "🐟", f: "capanna" },
        { nome: "Cupola di Rami", emoji: "🌿", f: "foglie" },
        { nome: "Muretto a Secco", emoji: "🧱" },
        { nome: "Cucina di Bordo", emoji: "🍳", f: "cucina" },
        { nome: "Pontile di Legno", emoji: "🛳️" },
        { nome: "Paracadute tra i Rami", emoji: "🪂", f: "tenda" },
        { nome: "Pozzo Asciutto", emoji: "💧", f: "grotta" },
        { nome: "Elicottero Senza Pale", emoji: "🚁" }
      ],
      C: [
        { nome: "Ombrellone a Strisce", emoji: "⛱️", f: "spiaggia" },
        { nome: "Castello di Sabbia", emoji: "🏖️", f: "spiaggia" },
        { nome: "Lettino da Spiaggia", emoji: "🛋️", f: "spiaggia" },
        { nome: "Telo da Mare", emoji: "🧖", f: "spiaggia" },
        { nome: "Palma Solitaria", emoji: "🥥", f: "palma" },
        { nome: "Tenda della Doccia", emoji: "🚿", f: "tenda" },
        { nome: "Canotto", emoji: "🚤", f: "barca" },
        { nome: "Guscio di Tartaruga Gigante", emoji: "🐢" },
        { nome: "Cespuglio", emoji: "🌾", f: "foglie" },
        { nome: "Cuccia del Cane di Bordo", emoji: "🐶" },
        { nome: "Botte Vuota", emoji: "🛢️" },
        { nome: "Buca nella Sabbia", emoji: "🐚", f: "spiaggia" },
        { nome: "Materasso Bagnato", emoji: "🛏️" },
        { nome: "Foglia di Banano", emoji: "🍌", f: "foglie" },
        { nome: "Mucchio di Alghe", emoji: "🥬", f: "foglie" }
      ]
    },
    {
      nome: "Il Compagno", icona: "🦜",
      A: [
        { nome: "Capitana di Lungo Corso", emoji: "⚓", f: "bordo" },
        { nome: "Pescatore dell'Arcipelago", emoji: "🎣" },
        { nome: "Medico di Bordo", emoji: "🩺", f: "medici" },
        { nome: "Capo Scout", emoji: "🏕️" },
        { nome: "Botanica Tropicale", emoji: "🌿", f: "scienza" },
        { nome: "Cuoco di Bordo", emoji: "👨‍🍳", f: "cucina" },
        { nome: "Guida della Giungla", emoji: "🧭", f: "guida" },
        { nome: "Nostromo", emoji: "🚢", f: "bordo" },
        { nome: "Esperta di Stelle", emoji: "🌠" },
        { nome: "Pilota di Idrovolanti", emoji: "🛩️" },
        { nome: "Carpentiere Navale", emoji: "🔨", f: "edili" },
        { nome: "Nuotatrice Olimpionica", emoji: "🏊", f: "nuoto" },
        { nome: "Ingegnera Edile", emoji: "📐", f: "edili" },
        { nome: "Apneista", emoji: "🤿", f: "nuoto" },
        { nome: "Veterinaria di Animali Esotici", emoji: "🦎", f: "scienza" },
        { nome: "Ex Naufrago", emoji: "🏝️" },
        { nome: "Geologa", emoji: "⛏️", f: "scienza" },
        { nome: "Meteorologo", emoji: "🌦️" },
        { nome: "Delfino", emoji: "🐬", f: "animali" },
        { nome: "Radioamatore", emoji: "📻" },
        { nome: "Meccanica di Motori Marini", emoji: "🔧" },
        { nome: "Infermiera Caposala", emoji: "💉", f: "medici" },
        { nome: "Contadina di Montagna", emoji: "👩‍🌾" },
        { nome: "Skipper di Regate", emoji: "⛵", f: "bordo" },
        { nome: "Alpinista", emoji: "🧗" },
        { nome: "Inventore", emoji: "💡" },
        { nome: "Erborista", emoji: "🍵", f: "medici" },
        { nome: "Soccorritore in Elicottero", emoji: "🚁" },
        { nome: "Speleologa", emoji: "🔦" },
        { nome: "Guardacoste in Pensione", emoji: "🚤", f: "bordo" },
        { nome: "Chirurga", emoji: "🏥", f: "medici" },
        { nome: "Falegname", emoji: "🪑", f: "edili" },
        { nome: "Vigile del Fuoco", emoji: "🚒" },
        { nome: "Elettricista", emoji: "⚡", f: "edili" },
        { nome: "Cartografa", emoji: "🗺️", f: "guida" },
        { nome: "Cane da Salvataggio", emoji: "🐶", f: "animali" },
        { nome: "Fabbro", emoji: "⚒️", f: "edili" },
        { nome: "Campionessa di Canottaggio", emoji: "🚣" },
        { nome: "Boscaiola", emoji: "🌲" },
        { nome: "Dentista", emoji: "🦷", f: "medici" },
        { nome: "Farmacista", emoji: "💊", f: "medici" },
        { nome: "Istruttrice di Sopravvivenza", emoji: "🔥", f: "guida" },
        { nome: "Ranger del Parco", emoji: "🐾", f: "guida" }
      ],
      B: [
        { nome: "Animatore del Villaggio Turistico", emoji: "🎉", f: "festa" },
        { nome: "Bagnino", emoji: "🦺", f: "nuoto" },
        { nome: "Cameriere di Crociera", emoji: "🤵", f: "cucina" },
        { nome: "Maestro di Ballo", emoji: "🕺", f: "festa" },
        { nome: "Mago da Crociera", emoji: "🎩" },
        { nome: "Suora in Vacanza", emoji: "⛪" },
        { nome: "Cane di Bordo", emoji: "🐕", f: "animali" },
        { nome: "Parrucchiera", emoji: "💇" },
        { nome: "Cantante da Pianobar", emoji: "🎹" },
        { nome: "Personal Trainer", emoji: "🏋️" },
        { nome: "Hostess", emoji: "🧳" },
        { nome: "Scimmia Cappuccina", emoji: "🐒", f: "animali" },
        { nome: "Pizzaiolo", emoji: "🍕", f: "cucina" },
        { nome: "Maestra d'Asilo", emoji: "🖍️", f: "scuola" },
        { nome: "Coppia in Viaggio di Nozze", emoji: "💑" },
        { nome: "Sarta", emoji: "🧵" },
        { nome: "Barista del Ponte Sei", emoji: "🍹", f: "cucina" },
        { nome: "Idraulico", emoji: "🚰" },
        { nome: "Asino", emoji: "🐴", f: "animali" },
        { nome: "Giardiniere", emoji: "🌻" },
        { nome: "Traslocatore", emoji: "📦" },
        { nome: "Insegnante di Surf", emoji: "🏄", f: "nuoto" },
        { nome: "Muratore", emoji: "🧱", f: "edili" }
      ],
      C: [
        { nome: "Il Turista in Ciabatte", emoji: "📸", f: "turisti" },
        { nome: "La Suocera", emoji: "👜", f: "parenti" },
        { nome: "Il Cugino al Primo Viaggio", emoji: "🧢", f: "parenti" },
        { nome: "Il Granchio", emoji: "🦀", f: "animali" },
        { nome: "La Signora della Cabina Dodici", emoji: "👒", f: "turisti" },
        { nome: "Il Bambino col Secchiello", emoji: "👶" },
        { nome: "Il Pappagallo del Capitano", emoji: "🦜", f: "animali" },
        { nome: "Il Signore in Accappatoio", emoji: "🧖", f: "turisti" },
        { nome: "Il Gabbiano", emoji: "🕊️", f: "animali" },
        { nome: "L'Influencer di Viaggi", emoji: "🤳" },
        { nome: "Il Nonno in Crociera", emoji: "👴", f: "turisti" },
        { nome: "La Noce di Cocco con la Faccia", emoji: "🥥" },
        { nome: "Il Mozzo al Primo Giorno", emoji: "🧹", f: "bordo" },
        { nome: "La Capra", emoji: "🐐", f: "animali" },
        { nome: "Il Bradipo", emoji: "🦥", f: "animali" },
        { nome: "Il Gatto della Nave", emoji: "🐈", f: "animali" },
        { nome: "Il Vicino di Ombrellone", emoji: "⛱️", f: "turisti" },
        { nome: "La Zia che Sa Tutto", emoji: "👵", f: "parenti" },
        { nome: "La Gallina", emoji: "🐔", f: "animali" },
        { nome: "La Tartaruga", emoji: "🐢", f: "animali" },
        { nome: "L'Adolescente Annoiato", emoji: "🙄" },
        { nome: "Il Passeggero Raffreddato", emoji: "🤧", f: "turisti" },
        { nome: "Il Signore che Russa", emoji: "😴", f: "turisti" },
        { nome: "Il Maiale", emoji: "🐷", f: "animali" },
        { nome: "Quello delle Barzellette", emoji: "😂" },
        { nome: "La Signora del Burraco", emoji: "🃏", f: "turisti" },
        { nome: "Il Signore col Metal Detector", emoji: "🧲", f: "turisti" },
        { nome: "Il Fissato del Karaoke", emoji: "🎤" },
        { nome: "La Mamma Ansiosa", emoji: "🧣", f: "parenti" },
        { nome: "Quello Sempre a Dieta", emoji: "🥗" },
        { nome: "I Gemelli Dispettosi", emoji: "👯" },
        { nome: "Il Signore del Cruciverba", emoji: "✏️", f: "turisti" },
        { nome: "Il Fidanzato Geloso", emoji: "💔" }
      ]
    },
    {
      nome: "Il Piano per Andarsene", icona: "🗺️",
      A: [
        { nome: "Zattera con la Vela", emoji: "⛵", f: "zattera" },
        { nome: "Razzo di Segnalazione", emoji: "🎆", f: "luce" },
        { nome: "Motoscafo da Riparare", emoji: "🚤", f: "motore" },
        { nome: "Radio Trasmittente", emoji: "📡", f: "telefono" },
        { nome: "Idrovolante da Rimettere in Moto", emoji: "🛩️", f: "volo" },
        { nome: "Grande Falò sulla Scogliera", emoji: "🔥", f: "luce" },
        { nome: "SOS con le Pietre", emoji: "🆘", f: "scritta" },
        { nome: "Canoa a Bilanciere", emoji: "🛶", f: "barca" },
        { nome: "Telefono Satellitare", emoji: "📞", f: "telefono" },
        { nome: "Accordo coi Pescatori del Villaggio", emoji: "🐟" },
        { nome: "Riaccendere il Faro", emoji: "🗼", f: "luce" },
        { nome: "Mappa delle Correnti", emoji: "🗺️", f: "carta" },
        { nome: "Mongolfiera di Lenzuola", emoji: "🎈", f: "volo" },
        { nome: "Catamarano di Barili", emoji: "🛢️", f: "zattera" },
        { nome: "Boa col Segnale", emoji: "🔴", f: "posizione" },
        { nome: "Rotta delle Navi da Crociera", emoji: "🚢", f: "carta" },
        { nome: "Localizzatore del Capitano", emoji: "📍", f: "posizione" },
        { nome: "Barca a Remi", emoji: "🚣", f: "barca" },
        { nome: "Specchio per i Segnali", emoji: "🔆", f: "luce" },
        { nome: "Deltaplano di Bambù", emoji: "🪁", f: "volo" },
        { nome: "Gommone a Motore", emoji: "⛽", f: "motore" },
        { nome: "Moto d'Acqua", emoji: "🏍️", f: "motore" },
        { nome: "Elicottero dei Turisti", emoji: "🚁", f: "volo" },
        { nome: "Nave Cargo delle Banane", emoji: "🍌" },
        { nome: "Galeone da Rimettere a Galla", emoji: "🏴‍☠️" },
        { nome: "Sommergibile da Riparare", emoji: "🔱", f: "motore" },
        { nome: "Windsurf a Due Posti", emoji: "🌬️", f: "nuoto" },
        { nome: "Peschereccio di Passaggio", emoji: "🎣" },
        { nome: "Barca dei Sub", emoji: "🤿" },
        { nome: "Messaggio in Codice Morse", emoji: "📟", f: "telefono" },
        { nome: "Nave Scuola dei Marinai", emoji: "⚓" },
        { nome: "Yacht del Milionario", emoji: "🛥️" },
        { nome: "Hovercraft dei Soccorsi", emoji: "🌪️", f: "motore" },
        { nome: "Aliante da Rimontare", emoji: "✈️", f: "volo" },
        { nome: "Nave Oceanografica", emoji: "🔬" },
        { nome: "Scialuppa della Nave", emoji: "🦺", f: "barca" }
      ],
      B: [
        { nome: "Aquilone con la Scritta «Aiuto»", emoji: "🎏", f: "scritta" },
        { nome: "Costruire un Ponte", emoji: "🌉" },
        { nome: "Addestrare i Piccioni", emoji: "🐦", f: "posta" },
        { nome: "Segnali di Fumo", emoji: "💨", f: "luce" },
        { nome: "Bandiera sulla Palma", emoji: "🚩", f: "scritta" },
        { nome: "A Nuoto da uno Scoglio all'Altro", emoji: "🏊", f: "nuoto" },
        { nome: "Tronco Scavato", emoji: "🌲", f: "barca" },
        { nome: "Surf fino alla Terraferma", emoji: "🏄", f: "nuoto" },
        { nome: "Aspettare la Bassa Marea", emoji: "🌊", f: "attesa" },
        { nome: "Pedalò", emoji: "🦢", f: "barca" },
        { nome: "Fuochi d'Artificio Fatti in Casa", emoji: "🎇", f: "luce" },
        { nome: "Zattera di Bottiglie", emoji: "♻️", f: "zattera" },
        { nome: "Arca di Valigie", emoji: "🧳", f: "zattera" },
        { nome: "Vela di Magliette", emoji: "👕" },
        { nome: "Aspettare la Regata Annuale", emoji: "🏁", f: "attesa" },
        { nome: "Segnali con la Torcia", emoji: "🔦", f: "luce" },
        { nome: "Corda fino all'Altra Isola", emoji: "🧵" },
        { nome: "Passaggio da una Balena", emoji: "🐋", f: "animali" },
        { nome: "Scrivere sulla Sabbia", emoji: "✍️", f: "scritta" },
        { nome: "Zattera di Bambù", emoji: "🎋", f: "zattera" },
        { nome: "Canotto con l'Ombrello", emoji: "☂️", f: "barca" },
        { nome: "Freccia di Ombrelloni", emoji: "⛱️", f: "scritta" },
        { nome: "Zattera di Porte", emoji: "🚪", f: "zattera" },
        { nome: "Materassini Legati in Fila", emoji: "🛏️", f: "zattera" },
        { nome: "Bicicletta sull'Acqua", emoji: "🚴", f: "barca" },
        { nome: "Barca di Canne", emoji: "🌾", f: "barca" }
      ],
      C: [
        { nome: "Il Messaggio in Bottiglia", emoji: "🍾", f: "posta" },
        { nome: "Salutare con la Mano", emoji: "👋", f: "voce" },
        { nome: "Gridare Forte", emoji: "🗣️", f: "voce" },
        { nome: "Cercare Campo col Telefono", emoji: "📶", f: "telefono" },
        { nome: "Il Coccodrillo Gonfiabile", emoji: "🐊" },
        { nome: "Una Barchetta di Carta", emoji: "📄", f: "barca" },
        { nome: "L'Autostop sulla Spiaggia", emoji: "👍" },
        { nome: "Il Telefono Fatto coi Cocchi", emoji: "🥥", f: "telefono" },
        { nome: "Chiedere a un Gabbiano", emoji: "🕊️" },
        { nome: "Il Volantino «Cercasi Nave»", emoji: "📌", f: "scritta" },
        { nome: "La Vasca da Bagno a Remi", emoji: "🛁", f: "barca" },
        { nome: "Imparare a Volare dai Pellicani", emoji: "🦅", f: "volo" },
        { nome: "Il Desiderio alla Stella Cadente", emoji: "🌠" },
        { nome: "Fischiare con Due Dita", emoji: "😗", f: "voce" },
        { nome: "Il Cartello «Siamo Qui»", emoji: "👇", f: "scritta" },
        { nome: "Un Tunnel Scavato a Mano", emoji: "⛏️" },
        { nome: "La Telepatia", emoji: "🧠" },
        { nome: "Svuotare il Mare col Secchiello", emoji: "🚰" },
        { nome: "La Rincorsa e un Bel Salto", emoji: "🤸" },
        { nome: "La Zattera di Biscotti", emoji: "🍪", f: "zattera" },
        { nome: "Remare con Tutta l'Isola", emoji: "💪" },
        { nome: "Soffiare sulla Vela", emoji: "🌀" },
        { nome: "Un Razzo di Carta Stagnola", emoji: "🚀", f: "volo" },
        { nome: "Le Ali di Foglie", emoji: "🍃", f: "volo" },
        { nome: "Il Tonno con la Sella", emoji: "🐠", f: "animali" }
      ]
    }
  ]
});

// 🧟 L'ASTA DEI TEMI · IL RACCONTO (3 dic 2026, il proprietario: «votare chi ha fatto l'asta migliore non ha senso»).
// Al posto del voto finale un racconto, come quelli dell'Arena: notti e giorni corti, a ogni fase un'emergenza mette alla prova un posto
// del kit e ognuno se la cava, si salva per un pelo (perde l'oggetto, resta ferito, il compagno scappa) o è fuori. L'ultimo che resta vince.
// UN MOTORE SOLO PER TUTTI I TEMI COL RACCONTO (3 dic 2026 notte, il prossimo tema: «🏦 Il Colpo in Banca»): le regole di ogni tema (i 4
// posti, le emergenze, quali fasi, chi difende nell'incontro, cosa decide il duello finale, le scritte) sono il suo MONDO. Lo zombie è il
// mondo di partenza, scritto qui sotto (ZOMBIE): coi suoi numeri il racconto è IDENTICO a prima, stesso seme stesso racconto. Gli altri
// mondi li scrivono i loro dati (window.SG_ASTA_MONDI[id], es. data/asta-rapina-frasi.js) e il racconto si ricorda il suo (r.mondo).
// Solo regole e frasi, niente disegno: gira anche fuori dal browser (simulazioni: D:\SG-asta-prove\zombie\sim.js, D:\SG-asta-prove\rapina\sim.js).
// Chi tiene la partita calcola tutto il racconto col seme e lo manda a tutti: tutti vedono gli stessi momenti.
(function (radice) {
  "use strict";

  // ---------------- il caso col seme ----------------
  function caso(seme) {
    var s = seme >>> 0;
    return function () { s = (s + 0x6D2B79F5) >>> 0; var t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }
  function pesca(R, l) { return l[Math.floor(R() * l.length)]; }
  function mescola(R, a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(R() * (i + 1)), x = a[i]; a[i] = a[j]; a[j] = x; } return a; }

  // ---------------- i posti e le emergenze dello zombie ----------------
  var POSTI = ["arma", "rifugio", "trasporto", "compagno"];   // nell'ordine dei 4 round del tema
  var EMERGENZE = {
    orda: { posto: "arma", nome: "L'orda", e: "🧟" },
    fuga: { posto: "trasporto", nome: "La fuga", e: "🏃" },
    fame: { posto: "compagno", nome: "La fame", e: "🥫" },
    notte: { posto: "rifugio", nome: "Il buio", e: "🌙" },
    assedio: { posto: "rifugio", nome: "L'assedio", e: "🚪" },
    ferita: { posto: "compagno", nome: "La ferita", e: "🩸" },
    panico: { posto: "compagno", nome: "Il panico", e: "😱" }
  };
  var DI_GIORNO = ["orda", "fuga", "fame"], DI_NOTTE = ["notte", "assedio", "panico", "ferita"];
  var VAL = { A: 3, B: 2, C: 1 };

  // ---------------- i numeri dell'equilibrio (tarati con le partite simulate) ----------------
  var N = {
    ok: { A: 0.90, B: 0.62, C: 0.34, "": 0.30 },     // l'oggetto ti salva
    male: { A: 0.02, B: 0.10, C: 0.22, "": 0.34 },   // sei fuori (il resto: te la cavi, ma perdi qualcosa)
    ferito: 0.10,          // chi è ferito: tanto di meno «ok» e tanto di più «fuori»
    sale: 0.035,            // a ogni fase l'apocalisse peggiora: tanto di meno «ok» e di più «fuori»
    pesante: 0.08,         // le cose pesanti rallentano nelle fughe
    rumore: 2,             // le cose rumorose attirano: attenzione in più (si sceglie chi viene messo alla prova)
    attSceso: 0.5,         // a ogni fase l'attenzione cala di metà
    pesoBase: 0.5, pesoForza: 0.08, pesoAtt: 0.45,   // chi viene messo alla prova: chi ha poco passa inosservato
    quanti: 0.85,          // quanti vengono messi alla prova a ogni fase (sui vivi)
    grazia: 2,             // nelle prime fasi nessuno è fuori (al massimo si salva per un pelo)
    maledetta: 1,          // 🧨 chi ha la carta maledetta: un po' di attenzione in più, sempre
    // 🎒 (23 dic 2026) la storia tocca tutto lo zaino, e i quattro tipi contano uguale
    graziaPochi: 3,        // in 2 e in 3 nessuno è fuori prima della quarta prova: così i quattro oggetti si vedono tutti
    quantiDopo: 0.8,       // quanti vengono messi alla prova quando chi è in gioco ha già usato tutto
    libero: 0.25,          // in 4 e in 5: quante volte l'ordine delle prove è tutto a caso (se no si bada a farci stare tutti e quattro i tipi)
    folla: 8, saleFolla: 0.047,   // da 8 in su la storia peggiora un po' più in fretta: dura come prima
    chiude: 0.65,          // quando cade l'ultimo rivale e chi vince ha ancora un oggetto mai visto in quella prova: quante volte la sua scena passa prima (se no la storia finisce lì)
    // quanto l'oggetto di ogni tipo allontana dalla media (l'argento), in 2-3, in 4-6 e da 7 in su: tarato con le partite simulate, i quattro tipi valgono uguale
    peso: {
      pochi: { arma: 0.69, rifugio: 1.1, trasporto: 1.47, compagno: 0.9 },
      medi: { arma: 0.72, rifugio: 1.3, trasporto: 1.08, compagno: 0.99 },
      tanti: { arma: 0.88, rifugio: 1.01, trasporto: 1.25, compagno: 0.9 }
    },
    fasi: 10,              // al massimo 5 giorni e 5 notti; poi l'elicottero
    // 🛒🚁 GLI EVENTI RARI (3 dic 2026 sera, il proprietario: «mi piacciono a patto che non siano fissi… devono capitare una volta ogni tanto»)
    eventi: {
      incontro: 0.34,      // 🛒 l'incontro: in quante partite (si sceglie all'inizio; capita di giorno, dopo l'emergenza)
      incDa: 2, incGiorni: 1,   //    quando: il Giorno 2 (incGiorni 2 = il Giorno 2 o il 3; più in là molte partite sono già finite)
      allea: 0.2,          //    a volte i due si alleano per una notte
      ruba: 0.7,           //    se no chi ha meno prova a rubare: tanto riesce, meno quello che lo ferma
      difArma: 0.06,       //    l'arma di chi viene derubato lo difende (per fascia: A 0,18)
      difComp: { A: 0.12, B: 0.06, C: -0.12 },   // il compagno buono copre le spalle, quello scarso combina guai
      alleaOk: 0.15, alleaMale: 0.06,   //    la notte in coppia: più «ok», meno «fuori»
      elicottero: 0.4,     // 🚁 l'elicottero quando ne restano due: in quante partite (si sceglie all'inizio)
      elDa: 2, elSpan: 4,  //    da che fase può arrivare (a caso tra la 3ª e la 6ª)
      vantaggio: 1         //    chi arriva prima alla scaletta ha un punto in più
    }
  };

  // ---------------- IL MONDO dello zombie (il mondo di partenza) ----------------
  // posti: i 4 round; emergenze: { tipo: { posto, nome, e } }; giorno/notte: le emergenze che possono capitare (mai la stessa due volte di fila
  // nel giorno o nella notte); primo: (facoltativo) le emergenze della prima fase; diNotte: la prima fase è di notte (lo zombie parte di giorno);
  // pesante: l'emergenza dove le cose pesanti rallentano; cura: l'emergenza che, superata, guarisce la ferita; inc: chi difende nell'incontro
  // (arma: il posto che spaventa chi vuole rubare; comp: il posto che copre le spalle, o combina guai se è scarso); duello: l'evento finale a
  // due (corsa: il posto che decide chi arriva prima; scaletta: il posto che decide chi ce la fa); N: i numeri (se no quelli di sopra);
  // testi: le scritte della schermata (js/asta-zombie-vista.js) e della classifica (js/games/asta.js)
  var ZOMBIE = {
    id: "zombie", posti: POSTI, emergenze: EMERGENZE, giorno: DI_GIORNO, notte: DI_NOTTE, primo: null, diNotte: false,
    pesante: "fuga", cura: "ferita",
    inc: { arma: "arma", comp: "compagno" },
    duello: { tipo: "elicottero", nome: "L'elicottero", e: "🚁", corsa: "trasporto", scaletta: "arma" },
    N: N,
    testi: {
      posto: { arma: "🔪 Arma", rifugio: "🏠 Rifugio", trasporto: "🚗 Trasporto", compagno: "🤝 Compagno" },
      spiega: { orda: "Arriva un'orda: tocca alle armi.", fuga: "Bisogna scappare: tocca ai mezzi.", fame: "Le scorte sono finite: tocca ai compagni.",
        notte: "Cala il buio: tocca ai rifugi.", assedio: "L'orda bussa ai rifugi.", ferita: "Qualcuno si fa male: tocca ai compagni.",
        panico: "Il panico si diffonde: tocca ai compagni.", elicottero: "C'è posto per uno solo: decidono il mezzo e l'arma." },
      ok: "✅ {n} si salva", cura: "💚 {n} guarisce", male: "💀 {n} è fuori", ferito: "🩹 {n}: una ferita", scappa: "🏃 Il compagno scappa",
      perde: { arma: "❌ {n} perde l'arma", rifugio: "❌ {n} perde il rifugio", trasporto: "❌ {n} perde il mezzo", compagno: "❌ {n} perde l'arma" },
      fuori: "💀", feritoIcona: "🩹", vivi: ["🧍", "in piedi"], alba: "🌅 L'alba", vince: "🏆 {n} sopravvive!",
      att: "📢 Il rumore di prima: ", coppia: "🤝 Stanotte in coppia con ", incontro: "🛒 L'incontro", allea: "🤝 Stanotte fanno squadra",
      sale: "🚁 {n} sale a bordo", senza: { trasporto: "A piedi", arma: "A mani nude" },
      classifica: { vince: "🌅 Sopravvive", terra: "🚁 Resta a terra", fuori: "💀 Fuori · " },
      chi: "🧟 Chi sopravvive?", aCheSiamo: "🧟 il racconto: chi sopravvive?",
      maledetta: "attira gli zombie"
    }
  };
  // il mondo di un tema (o del racconto: r.mondo); senza un mondo scritto, lo zombie
  function mondo(id) { var M = id && radice.SG_ASTA_MONDI && radice.SG_ASTA_MONDI[id]; return M || ZOMBIE; }

  // ---------------- il kit di un giocatore dalle sue carte ----------------
  // giocatori: [{ id, nome, kit: [carte] }]; tema: il tema dell'Asta (le carte di ogni round = un posto); F: le frasi (SG_ASTA_ZOMBIE)
  function postoDi(tema, nome, P) {
    P = P || POSTI;
    for (var r = 0; r < tema.round.length && r < P.length; r++) {
      var R0 = tema.round[r];
      for (var k in VAL) if ((R0[k] || []).some(function (c) { return c.nome === nome; })) return { posto: P[r], tier: k };
    }
    return null;
  }
  function kitDi(g, tema, F, M) {
    var P = (M || ZOMBIE).posti, k = {}, mal = [];
    P.forEach(function (p) { k[p] = []; });
    (g.kit || []).forEach(function (c) {
      [c].concat(c.bonus ? [c.bonus] : []).forEach(function (x) {
        if (x.maledetta) { mal.push(x.nome); return; }
        var p = postoDi(tema, x.nome, P); if (!p) return;
        var info = (F.ogg || {})[x.nome] || {};
        k[p.posto].push({ nome: x.nome, emoji: x.emoji, tier: p.tier, tag: info.tag || "", uff: !!x.uff });
      });
    });
    P.forEach(function (p) { k[p].sort(function (a, b) { return VAL[b.tier] - VAL[a.tier]; }); });   // prima la cosa migliore; le altre di riserva
    return { kit: k, mal: mal };
  }
  function forza(s, P) { var v = 0; (P || POSTI).forEach(function (p) { if (s.kit[p][0]) v += VAL[s.kit[p][0].tier]; }); return v; }

  // ---------------- le frasi ----------------
  // ogni frase è «fatto ¦ battuta» (come nell'Arena): la battuta esce ogni tanto e mai due volte di fila
  function dividi(t) { var i = t.indexOf("¦"); return i < 0 ? [t.trim(), ""] : [t.slice(0, i).trim(), t.slice(i + 1).trim()]; }
  function scrivi(t, s, b) { t = t.replace(/\{A\}/g, s.nome); return b ? t.replace(/\{B\}/g, b.nome) : t; }
  function frase(R, ctx, lista, s, b) {   // (b: il secondo nome, {B}, negli eventi con due persone)
    if (!lista || !lista.length) return null;
    var nuove = lista.filter(function (t) { return !ctx.usate[t]; }), t = pesca(R, nuove.length ? nuove : lista);
    ctx.usate[t] = 1;
    var pz = dividi(t), battuta = "";
    if (pz[1] && !ctx.b && R() < 0.34) battuta = scrivi(pz[1], s, b);
    ctx.b = battuta ? 1 : 0;
    return { fatto: scrivi(pz[0], s, b), battuta: battuta };
  }
  function mini(o) { if (!o) return null; var x = { nome: o.nome, emoji: o.emoji, tier: o.tier }; if (o.da != null) x.da = o.da; return x; }   // (da: rubato a)
  function pesata(R, l, peso) {
    var tot = 0, w = l.map(function (x) { var p = Math.max(0.0001, peso(x)); tot += p; return p; }), r = R() * tot, j = 0;
    for (; j < l.length - 1; j++) { r -= w[j]; if (r < 0) break; }
    return l[j];
  }
  // le frasi per un oggetto (o «senza», quando il posto è vuoto) in un'emergenza: { ok: [], male: [], perde: [], ferito: [], scappa: [] }
  function frasiDi(F, ogg, emg) {
    var base = ogg ? ((F.ogg[ogg.nome] || {})[emg] || {}) : ((F.senza || {})[emg] || {});
    return base;
  }

  // (23 dic 2026, il giro sulle storie) quando l'oggetto ha già detto tutte le sue frasi in questo racconto arrivano quelle di riserva (F.ancora):
  // niente si ripete uguale. E nella notte in coppia niente «senza nessuno accanto» (accanto c'è l'alleato)
  function listaDi(F, ctx, l, tipo, chiave, ogg, coppia) {
    if (coppia && !ogg && l) { var c = l.filter(function (t) { return !/nessuno (a |accanto|con )|senza (nessuno|aiuto|compagnia)/i.test(t); }); if (c.length) l = c; }
    var A = ((F.ancora || {})[tipo] || {})[chiave];
    return ogg && A && l && l.length && l.every(function (t) { return ctx.usate[t]; }) ? A : l;
  }

  // ---------------- la partita ----------------
  // opz: { seme, tema, frasi, mondo (facoltativo: il mondo del tema; senza, lo zombie) } → { momenti, classifica, deciso, zaini, … }
  function gioca(giocatori, opz) {
    var M = opz.mondo || ZOMBIE, NN = M.N || N, PP = M.posti, EMG = M.emergenze;
    var F = opz.frasi, R = caso(opz.seme || 1), ctx = { usate: {}, b: 0 }, momenti = [], usciti = [];
    var S = giocatori.map(function (g, i) {
      var kk = kitDi(g, opz.tema, F, M);
      return { i: i, id: g.id, nome: g.nome, kit: kk.kit, mal: kk.mal, vivo: true, ferito: 0, att: kk.mal.length ? NN.maledetta : 0, saltato: 0, persi: [], causa: null };
    });
    function vivi() { return S.filter(function (s) { return s.vivo; }); }
    function forzaS(s) { return forza(s, PP); }
    var inizio = S.map(function (s) { return PP.map(function (p) { return mini(s.kit[p][0]); }); });   // (gli zaini di partenza: il disegno rifà i cambi da qui)
    // 🎒 (3 dic 2026 notte, il proprietario: «avevo la roulotte che poi è diventata un carro della spesa. Non ho capito») col lotto doppio un posto
    // può avere due oggetti: il secondo è DI RISERVA. Lo zaino li fa vedere tutti e due, e quando il primo si perde il momento dice chi prende il suo
    // posto (m.resta). Nei cambi «ris» = la riserva di quel posto dopo il cambio
    function riserva(s, p) { return s.kit[p].slice(1).map(mini); }
    var riserve = S.map(function (s) { return PP.map(function (p) { return riserva(s, p); }); });
    // 🎒 (23 dic 2026, il proprietario: «cerchiamo sempre di farli usare tutti e quattro») l'oggetto che non è ancora entrato nella storia
    S.forEach(function (s) { s.visti = {}; });
    var grazia = S.length <= 3 ? Math.max(NN.grazia, NN.graziaPochi || 0) : NN.grazia;
    var sale = S.length >= (NN.folla || 99) ? NN.saleFolla : NN.sale;   // a ogni prova diventa più dura
    // 👣📌 (23 dic 2026, idea del proprietario) le tracce: un oggetto non d'oro ne può lasciare una, che torna a galla in una prova di un altro tipo.
    // Frasi, numeri e interruttore stanno in data/asta-tracce.js: se quel file non è caricato il racconto è quello di sempre
    // 🏎️ (24 dic 2026, la Scuderia) un mondo può dare un nome suo alle fasi (M.testi.fasi: «Giro 1», «Giro 7»…) al posto di Notte e Giorno
    var FASI = M.testi && M.testi.fasi;
    var TR = (radice.SG_ASTA_TRACCE || {})[M === ZOMBIE ? "zombie" : M.id] || null, lasciate = 0;
    function manca(s, p) { return !s.visti[p] && !!s.kit[p][0]; }
    function tuttoVisto() { return vivi().every(function (s) { return PP.every(function (p) { return !manca(s, p); }); }); }
    // la prova: un tipo che qualcuno in gioco non ha ancora usato, a caso tra quelli che lasciano il posto agli altri nelle prove dopo (alcune
    // capitano solo di giorno o solo di notte). In tanti la storia è lunga e basta un tipo qualunque; in 4 e 5 ogni tanto pure
    var usi = {}, libero = S.length >= 6 || (S.length >= 4 && R() < (NN.libero || 0));
    function postiDi(notte) { var o = []; (notte ? M.notte : M.giorno).forEach(function (t) { var p = EMG[t].posto; if (o.indexOf(p) < 0) o.push(p); }); return o; }
    function ciStanno(l, notte) { return !l.length || postiDi(notte).some(function (p) { return l.indexOf(p) >= 0 && ciStanno(l.filter(function (x) { return x !== p; }), !notte); }); }
    function daVedere(lista, notte) {
      var l = PP.filter(function (p) { return vivi().some(function (s) { return manca(s, p); }); }), qui = postiDi(notte).filter(function (p) { return l.indexOf(p) >= 0; });
      var bene = libero ? qui : qui.filter(function (p) { return ciStanno(l.filter(function (x) { return x !== p; }), !notte); });
      if (bene.length) qui = bene;
      if (!l.length || !qui.length) {   // (tutto già visto: tocca al tipo chiamato meno volte quando si rischiava davvero, così contano uguale)
        qui = postiDi(notte); var min = Math.min.apply(null, qui.map(function (p) { return usi[p] || 0; }));
        qui = qui.filter(function (p) { return (usi[p] || 0) === min; });
      }
      var p = pesca(R, qui); return lista.filter(function (t) { return EMG[t].posto === p; });
    }
    // quanto conta l'oggetto: la distanza dall'argento per il peso del suo tipo (23 dic 2026, il proprietario: «ogni oggetto deve pesare in egual modo»)
    var pesi = (TR ? TR.peso : NN.peso || {})[S.length <= 3 ? "pochi" : S.length <= 6 ? "medi" : "tanti"] || {};
    function pesato(tab, tier, p) { return tab.B + (tab[tier] - tab.B) * (pesi[p] || 1); }
    var EV = NN.eventi || {}, FE = F.eventi || {};
    // 🛒🚁 gli eventi rari si decidono all'inizio, col seme: in quali partite e quando (mai dall'andamento del racconto)
    var incSi = R() < (EV.incontro || 0), incF = (EV.incDa || 2) + 2 * Math.floor(R() * (EV.incGiorni || 1));   // l'incontro: il Giorno 2
    var elSi = R() < (EV.elicottero || 0), elF = (EV.elDa || 2) + Math.floor(R() * (EV.elSpan || 4)), duello = null;
    var ultimi = [null, null];
    for (var f = 0; f < NN.fasi && vivi().length > 1; f++) {
      var notte = M.diNotte ? f % 2 === 0 : f % 2 === 1, g = Math.floor(f / 2) + 1, ultima = f === NN.fasi - 1;
      // 🚁 l'elicottero: quando ne restano due, c'è posto per uno solo (il duello chiude il racconto)
      if (elSi && f >= elF && vivi().length === 2 && FE.duello && tuttoVisto()) { duello = duelloZ(f, notte, g); break; }
      var lista = f === 0 && M.primo ? M.primo : notte ? M.notte : M.giorno;
      var giro = !tuttoVisto(), nuovi = daVedere(lista, notte); if (nuovi.length) lista = nuovi;
      var tipi = lista.filter(function (t) { return ultimi.indexOf(t) < 0; });   // (mai la stessa emergenza del giorno o della notte di prima)
      if (!tipi.length) tipi = lista;
      var tipo = pesca(R, tipi); ultimi[notte ? 1 : 0] = tipo;
      var E = EMG[tipo]; if (f >= grazia) usi[E.posto] = (usi[E.posto] || 0) + 1;   // (le prime prove non buttano fuori nessuno: non contano)
      momenti.push({ k: "fase", notte: notte, g: g, ultima: ultima, tipo: tipo, nome: E.nome, e: E.e });
      if (FASI) momenti[momenti.length - 1].titolo = FASI[f];
      // chi viene messo alla prova: chi non c'era nella fase di prima sempre; gli altri pesati (chi ha poco passa inosservato,
      // chi ha fatto rumore attira l'orda)
      var V = vivi(), n = Math.max(1, Math.min(V.length, Math.round(V.length * (giro ? NN.quanti : NN.quantiDopo || NN.quanti)))), scelti = [];
      V.forEach(function (s) { if (s.saltato >= 1 || manca(s, E.posto)) scelti.push(s); });
      var resto = V.filter(function (s) { return scelti.indexOf(s) < 0; });
      while (scelti.length < n && resto.length) {
        var tot = 0, w = resto.map(function (s) { var x = NN.pesoBase + NN.pesoForza * forzaS(s) + NN.pesoAtt * s.att; tot += x; return x; }), r = R() * tot, j = 0;
        for (; j < resto.length - 1; j++) { r -= w[j]; if (r < 0) break; }
        scelti.push(resto.splice(j, 1)[0]);
      }
      V.forEach(function (s) { s.saltato = scelti.indexOf(s) < 0 ? s.saltato + 1 : 0; });
      scelti = mescola(R, scelti);
      var tracceQui = 0;
      var chiude = -1;   // il momento in cui è caduto l'ultimo rivale
      scelti.forEach(function (s) {
        if (!s.vivo) return;
        // (23 dic 2026) la partita è decisa: chi ha vinto non fa altre scene. Solo se il suo oggetto non si è mai visto, ogni tanto la sua scena
        // passa davanti alla caduta (non sempre: se no la prima scena sarebbe sempre salva)
        if (chiude < 0 && vivi().length === 1) chiude = manca(s, E.posto) && R() < (NN.chiude || 0) ? momenti.length - 1 : -2;
        if (chiude === -2) return;
        var ogg = s.kit[E.posto][0] || null, tier = ogg ? ogg.tier : "";
        var pOk = Math.max(0.14, Math.min(0.95, pesato(NN.ok, tier, E.posto))) - sale * f - (s.ferito ? NN.ferito : 0);
        var pMale = pesato(NN.male, tier, E.posto) + sale * f + (s.ferito ? NN.ferito : 0) + (tipo === M.pesante && ogg && /p/.test(ogg.tag) ? NN.pesante : 0);
        s.visti[E.posto] = 1;
        // 📌 una traccia lasciata prima torna a galla: la prova è più dura, ma non è detta (e nelle prove dove nessuno è fuori non torna)
        var torna = TR && s.traccia && s.traccia.posto !== E.posto && f >= grazia ? s.traccia : null;
        if (torna) { s.traccia = null; pOk = Math.max(0.1, pOk - TR.ok); pMale += TR.male; }
        // «fuori» non lascia mai nessuno: se sarebbe l'ultimo a uscire, si salva per un pelo
        var alleato = s.alleaF === f ? s.alleaCon : null;   // 🛒 la notte in coppia dopo l'incontro: ci si copre le spalle
        if (alleato != null) { pOk += EV.alleaOk || 0; pMale = Math.max(0, pMale - (EV.alleaMale || 0)); }
        var x = R(), es = x < pOk ? "ok" : x < pOk + pMale ? "male" : "cava";
        if (es === "male" && (vivi().length <= 1 || f < grazia)) es = "cava";   // (nella prima fase nessuno esce: prima si prendono i colpi)
        var fr = frasiDi(F, ogg, tipo), eff = null;
        if (es === "cava") {
          // come te la cavi: perdi l'oggetto, resti ferito, il compagno scappa (secondo le frasi che ci sono); chi è già ferito non
          // si ferisce due volte: se non può perdere niente, è fuori
          var modi = [];
          if (ogg && fr.perde && fr.perde.length) modi.push("perde");
          if (ogg && fr.scappa && fr.scappa.length) modi.push("scappa");
          if (!s.ferito && fr.ferito && fr.ferito.length) modi.push("ferito");
          if (!modi.length) es = vivi().length > 1 && f >= grazia ? "male" : "ok";   // (nelle fasi di grazia si salva comunque)
          else eff = pesca(R, modi);
        }
        var chiave = es === "cava" ? eff : es, testo = frase(R, ctx, listaDi(F, ctx, fr[chiave], tipo, chiave, ogg, alleato != null), s);
        if (!testo) testo = { fatto: s.nome + (es === "male" ? " è fuori." : " se la cava."), battuta: "" };   // (non deve succedere: le prove lo controllano)
        var m = { k: "m", chi: s.i, tipo: tipo, posto: E.posto, ogg: mini(ogg),
          es: es, eff: eff, fatto: testo.fatto, battuta: testo.battuta, att: s.att >= 1 && s.causa ? s.causa : null };
        if (alleato != null) m.allea = alleato;
        if (torna) m.torna = { nome: torna.nome, e: torna.e, testo: torna.testo };
        // 👣 l'oggetto lascia una traccia, anche quando salva (una per volta a testa)
        if (TR && ogg && es !== "male" && !s.traccia && lasciate < TR.max && tracceQui < TR.perProva && f < NN.fasi - 1 && vivi().length > 1 &&
          TR.frasi[ogg.nome] && R() < (TR.lascia[ogg.tier] || 0)) {
          var fT = TR.frasi[ogg.nome]; lasciate++; tracceQui++;
          s.traccia = { posto: E.posto, nome: ogg.nome, e: ogg.emoji, testo: pesca(R, fT.slice(1)).replace(/\{A\}/g, s.nome) };
          m.traccia = fT[0].replace(/\{A\}/g, s.nome);
        }
        // le conseguenze: l'oggetto perso (o il compagno scappato) non torna; la ferita si ricorda (e si cura col compagno giusto)
        if (es === "male") { s.vivo = false; usciti.push(s.i); m.fuori = 1; s.quando = FASI ? FASI[f] : (notte ? "Notte " : "Giorno ") + g; }
        else if (eff === "perde" || eff === "scappa") { var via = s.kit[E.posto].shift(); via._p = E.posto; s.persi.push(via); if (s.causa === via.nome) s.causa = null;   // (perso quello che faceva rumore: non è più lui ad attirarli)
          m.cambi = [{ chi: s.i, posto: E.posto, ora: mini(s.kit[E.posto][0]), via: mini(via), ris: riserva(s, E.posto) }];
          if (s.kit[E.posto][0]) m.resta = mini(s.kit[E.posto][0]); }   // (al suo posto arriva la riserva: il racconto lo dice)
        else if (eff === "ferito") s.ferito = 1;
        if (es === "ok" && tipo === M.cura && s.ferito) { s.ferito = 0; m.cura = 1; }
        s.att *= NN.attSceso;
        if (s.mal.length) s.att = Math.max(s.att, NN.maledetta);   // 🧨 la carta maledetta attira gli zombie per tutto il racconto
        if (ogg && /r/.test(ogg.tag)) { s.att += NN.rumore; s.causa = eff === "perde" || eff === "scappa" ? null : ogg.nome; }
        if (chiude >= 0) momenti.splice(chiude, 0, m); else momenti.push(m);
      });
      S.forEach(function (s) { if (s.alleaF === f) { s.alleaF = null; s.alleaCon = null; } });
      // 🛒 l'incontro: di giorno, dopo l'emergenza, se sono ancora almeno in due
      if (incSi && f === incF && !notte && vivi().length >= 2 && FE.incontro) incontroZ(f);
    }
    // 🛒 L'INCONTRO (3 dic 2026 sera): due sopravvissuti nello stesso posto. Chi ha le cose migliori fa gola, e chi ha meno prova a
    // prendergliele: l'arma lo difende, il compagno buono copre le spalle, quello scarso combina guai. A volte i due si alleano per la
    // notte. L'oggetto rubato passa DAVVERO nello zaino dell'altro (e il racconto se lo ricorda: le emergenze dopo lo usano).
    // (nel mondo della rapina: 🍻 il bar dei ladri; difendono il nascondiglio e la Mente, M.inc)
    function incontroZ(f) {
      var V = vivi(), T = pesata(R, V, function (s) { return 0.3 + forzaS(s) * forzaS(s); }), fT = forzaS(T);
      var L = pesata(R, V.filter(function (s) { return s !== T; }), function (s) { return 1 + Math.max(0, fT - forzaS(s)); });
      var best = [], diff = 0;   // cosa fa gola: il posto dove chi viene derubato ha di più
      PP.forEach(function (p) {
        var o = T.kit[p][0]; if (!o) return;
        var l = L.kit[p][0], d = VAL[o.tier] - (l ? VAL[l.tier] : 0);
        if (d > diff) { diff = d; best = [p]; } else if (d === diff && d > 0) best.push(p);
      });
      var posto = best.length ? pesca(R, best) : null, ogg = posto ? T.kit[posto][0] : null;
      var I = FE.incontro, it = frase(R, ctx, I.intro, T, L) || { fatto: T.nome + " e " + L.nome + " si incontrano.", battuta: "" };
      momenti.push({ k: "inc", a: T.i, b: L.i, posto: posto, ogg: mini(ogg), fatto: it.fatto, battuta: it.battuta });
      var es, come = null, cambi = null;
      if (!posto || R() < (EV.allea || 0)) es = "allea";
      else {
        var arm = T.kit[M.inc.arma][0], comp = T.kit[M.inc.comp][0], dc = (EV.difComp || {})[comp ? comp.tier : ""] || 0;
        var pR = Math.max(0.12, Math.min(0.85, (EV.ruba || 0.6) - (arm ? VAL[arm.tier] : 0) * (EV.difArma || 0) - dc));
        if (R() < pR) {
          es = "ruba"; come = comp && comp.tier === "C" && R() < 0.6 ? "guai" : "ruba";
          var o = T.kit[posto].shift(); o.da = T.i; L.kit[posto].unshift(o);
          if (T.causa === o.nome) T.causa = null;
          cambi = [{ chi: T.i, posto: posto, ora: mini(T.kit[posto][0]), via: mini(o), ris: riserva(T, posto) }, { chi: L.i, posto: posto, ora: mini(o), via: null, ris: riserva(L, posto) }];   // (quello che chi ruba aveva prima diventa la sua riserva)
        } else {
          es = "difende";
          var aOk = arm && arm.tier !== "C", cOk = comp && comp.tier !== "C";
          come = aOk && (!cOk || R() < 0.5) ? M.inc.arma : cOk ? M.inc.comp : "fortuna";
        }
      }
      if (es === "allea") { T.alleaF = L.alleaF = f + 1; T.alleaCon = L.i; L.alleaCon = T.i; }
      var lista = es === "allea" ? I.allea : es === "difende" ? (I.difende || {})[come] : (I[come] || {})[posto];
      var tx = frase(R, ctx, lista, T, L) || { fatto: T.nome + " e " + L.nome + " si separano senza una parola.", battuta: "" };
      var mE = { k: "incE", a: T.i, b: L.i, posto: posto, ogg: mini(ogg), es: es, come: come, fatto: tx.fatto, battuta: tx.battuta };
      if (cambi) { mE.cambi = cambi; if (T.kit[posto][0]) mE.resta = mini(T.kit[posto][0]); }   // (a chi è derubato resta la riserva, se ce l'ha)
      if (cambi && L.kit[posto][1]) mE.tiene = mini(L.kit[posto][1]);   // (chi ruba usa la cosa rubata, che è migliore, e tiene la sua di riserva: il racconto lo dice)
      momenti.push(mE);
    }
    // 🚁 IL DUELLO DELL'ELICOTTERO (3 dic 2026 sera): ne restano due e c'è posto per uno solo. La corsa la decide il trasporto, la
    // scaletta l'arma (chi arriva prima ha un punto in più). Niente botte tra amici: l'arma serve a tenere lontana l'orda dalla scaletta.
    // (nel mondo della rapina: ✈️ l'ultimo volo; la corsa all'aeroporto la decide la Fuga, il controllo al gate il Travestimento: M.duello)
    function duelloZ(f, notte, g) {
      var V = mescola(R, vivi()), D = FE.duello, MD = M.duello;
      momenti.push({ k: "fase", notte: notte, g: g, ultima: true, tipo: MD.tipo, nome: MD.nome, e: MD.e });
      if (FASI) momenti[momenti.length - 1].titolo = M.testi.fasiDuello;
      var it = frase(R, ctx, D.intro, V[0], V[1]) || { fatto: V[0].nome + " e " + V[1].nome + " vedono l'elicottero.", battuta: "" };
      momenti.push({ k: "elic", a: V[0].i, b: V[1].i, fatto: it.fatto, battuta: it.battuta });
      function peso(x, p, piu) { var o = x.kit[p][0], v = 1 + (o ? VAL[o.tier] : 0) + (piu || 0) - 0.5 * x.ferito; return v * v; }
      var wa = peso(V[0], MD.corsa), wb = peso(V[1], MD.corsa);
      var primo = R() < wa / (wa + wb) ? V[0] : V[1], secondo = primo === V[0] ? V[1] : V[0], tP = primo.kit[MD.corsa][0];
      var c1 = frase(R, ctx, tP ? D.corsa.con : D.corsa.senza, primo, secondo) || { fatto: primo.nome + " arriva prima.", battuta: "" };
      momenti.push({ k: "duel", fase: "corsa", chi: primo.i, altro: secondo.i, posto: MD.corsa, ogg: mini(tP), fatto: c1.fatto, battuta: c1.battuta });
      var sp = peso(primo, MD.scaletta, EV.vantaggio || 1), ss = peso(secondo, MD.scaletta);
      var vince = R() < sp / (sp + ss) ? primo : secondo, perde = vince === primo ? secondo : primo, aV = vince.kit[MD.scaletta][0];
      var sc = vince === primo ? D.scaletta.prima : D.scaletta.dopo, c2 = frase(R, ctx, aV ? sc.con : sc.senza, vince, perde) || { fatto: vince.nome + " sale.", battuta: "" };
      momenti.push({ k: "duel", fase: "scaletta", chi: vince.i, altro: perde.i, posto: MD.scaletta, ogg: mini(aV), dopo: vince !== primo, fatto: c2.fatto, battuta: c2.battuta });
      return { vince: vince, perde: perde, scal: momenti.length - 1 };
    }
    // all'alba: chi è ancora in piedi. Se sono più d'uno, l'elicottero ha un posto solo
    var V2 = vivi(), vince, elic = null;
    if (duello) {
      vince = duello.vince; elic = [duello.perde.i];
      duello.perde.vivo = false; usciti.push(duello.perde.i); duello.perde.quando = "alba";
    } else if (V2.length > 1) {
      var tot2 = 0, w2 = V2.map(function (s) { var x = 1 + forzaS(s) * 0.15 - s.ferito * 0.5; tot2 += x; return x; }), r2 = R() * tot2, j2 = 0;
      for (; j2 < V2.length - 1; j2++) { r2 -= w2[j2]; if (r2 < 0) break; }
      vince = V2[j2];
      elic = V2.filter(function (s) { return s !== vince; }).map(function (s) { return s.i; });
      V2.forEach(function (s) { if (s !== vince) { s.vivo = false; usciti.push(s.i); s.quando = "alba"; } });
    } else vince = V2[0];
    // 🏝️ (24 dic 2026, i Naufraghi) in un mondo con M.finale il lieto fine lo racconta l'oggetto di quel posto (il piano per andarsene), se chi vince ce l'ha ancora
    var oF = M.finale && !duello && !elic ? vince.kit[M.finale][0] : null, suo = oF && (F.ogg[oF.nome] || {}).finale;
    var fin = frase(R, ctx, duello ? FE.duello.fine : elic ? (F.finale || {}).elicottero : suo && suo.length ? suo : (F.finale || {}).alba, vince) || { fatto: vince.nome + " vince.", battuta: "" };
    var nomiB = elic ? elic.map(function (i) { return S[i].nome; }).join(" e ") : "";
    momenti.push({ k: "fine", chi: vince.i, elic: elic, duello: duello ? 1 : 0, fatto: fin.fatto.replace(/\{B\}/g, nomiB), battuta: (fin.battuta || "").replace(/\{B\}/g, nomiB) });
    // il momento che ha deciso: quello in cui è uscito l'ultimo rivale (o l'elicottero)
    var deciso = -1;
    if (duello) deciso = duello.scal;   // (col duello: la scaletta)
    else if (!elic) for (var q = momenti.length - 1; q >= 0; q--) if (momenti[q].fuori) { deciso = q; break; }
    if (deciso < 0) deciso = momenti.length - 1;
    // la classifica: chi è uscito dopo sta più in alto
    var ordine = [vince.i].concat(usciti.slice().reverse().filter(function (i) { return i !== vince.i; }));
    var classifica = ordine.map(function (i, p) { return { id: S[i].id, nome: S[i].nome, pos: p + 1, quando: S[i] === vince ? null : S[i].quando || null }; });
    if (elic) classifica.forEach(function (c, p) { if (p > 0 && p <= elic.length) c.pos = 2; });   // (i rimasti a terra pari merito)
    var zaini = S.map(function (s) {
      return { chi: s.i, nome: s.nome, vivo: s === vince, ferito: s.ferito, posti: PP.map(function (p) {
        var x = s.kit[p][0], persi = s.persi.filter(function (o) { return o._p === p; });
        return { posto: p, ogg: x ? { nome: x.nome, emoji: x.emoji, tier: x.tier } : null, perso: persi.length ? { nome: persi[0].nome, emoji: persi[0].emoji, tier: persi[0].tier } : null };
      }) };
    });
    var out = { momenti: momenti, classifica: classifica, deciso: deciso, zaini: zaini, inizio: inizio, riserve: riserve, nomi: S.map(function (s) { return s.nome; }), ids: S.map(function (s) { return s.id; }) };
    if (M !== ZOMBIE) out.mondo = M.id;   // (il disegno prende le scritte del suo mondo; lo zombie non lo scrive: i racconti di prima restano uguali)
    return out;
  }

  var API = { gioca: gioca, kitDi: kitDi, POSTI: POSTI, EMERGENZE: EMERGENZE, N: N, caso: caso, mondo: mondo, ZOMBIE: ZOMBIE };
  if (typeof module !== "undefined" && module.exports) module.exports = API; else radice.SGAstaZombie = API;
})(typeof window !== "undefined" ? window : this);

// 🧟 L'ASTA · il racconto di sopravvivenza, la schermata (3 dic 2026). Disegna UN passo del racconto fatto da SGAstaZombie.gioca:
// in alto gli zaini di tutti (i 4 posti: chi usa cosa adesso, cosa ha perso, chi è ferito, chi è fuori), sotto la carta del momento
// come nell'Arena (chi, con cosa, la frase, com'è finita). Si aggiorna solo quello che cambia: lo stesso nodo passo dopo passo.
// opz: { nomi: [..], gettoni: [ { e, col } ] (l'emoji e il colore di ognuno), conta: nodo per il conto alla rovescia (facoltativo) }
// (3 dic 2026 notte) Un disegno per tutti i temi col racconto: i posti e le scritte vengono dal MONDO del racconto (r.mondo, js/asta-zombie.js:
// SGAstaZombie.mondo; senza, lo zombie: le scritte di sempre)
(function (radice) {
  "use strict";
  var POSTI = ["arma", "rifugio", "trasporto", "compagno"];
  function mondoDi(r) { var Z = radice.SGAstaZombie; return Z && Z.mondo ? Z.mondo(r && r.mondo) : null; }
  function postiDi(r) { var M = mondoDi(r); return M ? M.posti : POSTI; }
  var TESTI0 = {
    posto: { arma: "🔪 Arma", rifugio: "🏠 Rifugio", trasporto: "🚗 Trasporto", compagno: "🤝 Compagno" },
    spiega: { orda: "Arriva un'orda: tocca alle armi.", fuga: "Bisogna scappare: tocca ai mezzi.", fame: "Le scorte sono finite: tocca ai compagni.",
      notte: "Cala il buio: tocca ai rifugi.", assedio: "L'orda bussa ai rifugi.", ferita: "Qualcuno si fa male: tocca ai compagni.",
      panico: "Il panico si diffonde: tocca ai compagni.", elicottero: "C'è posto per uno solo: decidono il mezzo e l'arma." },
    ok: "✅ {n} si salva", cura: "💚 {n} guarisce", male: "💀 {n} è fuori", ferito: "🩹 {n}: una ferita", scappa: "🏃 Il compagno scappa",
    perde: { arma: "❌ {n} perde l'arma", rifugio: "❌ {n} perde il rifugio", trasporto: "❌ {n} perde il mezzo", compagno: "❌ {n} perde l'arma" },
    fuori: "💀", feritoIcona: "🩹", vivi: ["🧍", "in piedi"], alba: "🌅 L'alba", vince: "🏆 {n} sopravvive!",
    att: "📢 Il rumore di prima: ", coppia: "🤝 Stanotte in coppia con ", incontro: "🛒 L'incontro", allea: "🤝 Stanotte fanno squadra",
    sale: "🚁 {n} sale a bordo", senza: { trasporto: "A piedi", arma: "A mani nude" }
  };
  // (3 dic 2026 sera) i momenti dei due eventi rari: 🛒 l'incontro (inc, incE) e 🚁 l'elicottero (elic, duel)
  var DUE = { inc: 1, incE: 1, elic: 1, duel: 1 };
  var TC = { A: "255,194,71", B: "196,205,224", C: "214,140,96" };   // la luce del medaglione: oro, argento, bronzo (come le fasce)

  function el(tag, cls, testo) { var n = document.createElement(tag); if (cls) n.className = cls; if (testo != null) n.textContent = testo; return n; }
  function stile() {
    if (document.getElementById("zb-stile")) return;
    var s = el("style"); s.id = "zb-stile";
    s.textContent = [
      // (nel gioco) la schermata dell'Asta col racconto: alta come lo schermo, niente testata né piede, il racconto prende tutto
      ".schermata.as-zb{height:var(--alt,100dvh);max-height:var(--alt,100dvh);min-height:0;padding:0;display:flex;flex-direction:column;overflow:hidden;}",
      ".schermata.as-zb>.testa,.schermata.as-zb>.piede{display:none;}.schermata.as-zb>.contenuto{flex:1 1 0;min-height:0;padding:0;margin:0;overflow:hidden;display:flex;flex-direction:column;}.schermata.as-zb>.contenuto>.zb{flex:1 1 auto;height:auto;min-height:0;}",
      ".schermata.as-zb.as-targa{padding-bottom:calc(60px + env(safe-area-inset-bottom));}",
      ".zb{position:relative;height:100%;display:flex;flex-direction:column;gap:8px;padding:8px 10px 10px;box-sizing:border-box;font-family:var(--o-tit);color:var(--o-testo);}",
      ".zb-testa{display:flex;align-items:center;gap:8px;min-height:40px;}",
      ".zb-esci{width:38px;height:38px;flex:none;border-radius:12px;border:0;color:#fff;font:inherit;font-weight:900;background:rgba(21,26,46,.85);box-shadow:inset 0 0 0 1px rgba(255,255,255,.14);}",
      ".zb-fase{flex:1;min-width:0;font-weight:900;font-size:1.1rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}",
      ".zb-vivi{flex:none;padding:5px 11px;border-radius:99px;background:rgba(21,26,46,.85);box-shadow:inset 0 0 0 1px rgba(255,255,255,.14);font-weight:900;font-size:.92rem;}",
      ".zb-vivi small{font-weight:700;color:var(--o-tenue);font-size:.78rem;}",
      // gli zaini (3 dic 2026 sera, il proprietario: «vedo un ombrello, vedo un albero e non capisco nulla… togliamo le emoticon di ognuno
      // di noi, rimane solamente il nome più in alto… schede con la figura dell'oggetto e che cos'è l'oggetto»): il nome intero sopra, sotto
      // 4 schede (2 per riga) con la figura e il nome scritto. Cinque misure (lx, l0, l1, l2, l3: le sceglie misura() secondo lo spazio, la più grande che ci sta), se non basta
      // la più piccola gli zaini scorrono. Chi è fuori diventa una riga sola col nome e le figure piccole.
      ".zb-zaini{flex:1 1 auto;min-height:0;display:flex;flex-direction:column;gap:6px;justify-content:flex-start;overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;scrollbar-width:none;--th:44px;--te:26px;--tf:11.5px;--tl:3;}",
      ".zb-zaini.lx{--th:84px;--te:46px;--tf:15px;--tl:3;gap:10px;}.zb-zaini.l0{--th:68px;--te:38px;--tf:13.5px;--tl:3;gap:8px;}",
      ".zb-zaini.lx .zb-n{font-size:1.25rem;}.zb-zaini.l0 .zb-n{font-size:1.1rem;}.zb-zaini.lx .zb-z,.zb-zaini.l0 .zb-z{gap:7px;padding:9px 10px 10px;}.zb-zaini.lx .zb-p,.zb-zaini.l0 .zb-p{gap:7px;}.zb-zaini.lx .zb-t,.zb-zaini.l0 .zb-t{gap:10px;padding:0 10px 0 8px;border-radius:14px;}",
      ".zb-zaini.l1{--th:56px;--te:32px;--tf:12.5px;--tl:3;}.zb-zaini.l2{--th:46px;--te:27px;--tf:11.5px;--tl:3;}.zb-zaini.l3{--th:36px;--te:22px;--tf:10.5px;--tl:3;}.zb-zaini.l3 .zb-t{height:auto;min-height:var(--th);}.zb-zaini.l3 .zb-z:not(.fuori) .zb-t{padding-top:3px;padding-bottom:3px;}",
      ".zb-zaini::-webkit-scrollbar{display:none;}",
      ".zb-z{flex:none;display:flex;flex-direction:column;gap:5px;padding:7px 8px 8px;border-radius:14px;background:var(--o-carta);box-shadow:inset 0 0 0 1px var(--o-filo);transition:opacity .4s;}",
      ".zb-z.ora{box-shadow:inset 0 0 0 1.5px var(--n-lampone),0 8px 18px -10px rgba(224,34,90,.7);background:var(--o-carta-viva);}",
      ".zb-n{font-weight:900;font-size:.98rem;line-height:1.2;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;padding:0 2px;}",
      ".zb-n .pt{display:inline-block;width:10px;height:10px;border-radius:50%;background:var(--gc,#fff);margin-right:7px;vertical-align:1px;}",
      ".zb-n i{font-style:normal;font-size:.88rem;margin-left:4px;}",
      ".zb-p{display:grid;grid-template-columns:1fr 1fr;gap:5px;}",
      ".zb-t{height:var(--th);min-width:0;display:flex;align-items:center;gap:7px;padding:0 8px 0 6px;border-radius:11px;position:relative;box-sizing:border-box;",
        "background:radial-gradient(circle at 18% 50%,rgba(var(--tc),.24),rgba(var(--tc),.05) 60%),rgba(255,255,255,.03);box-shadow:inset 0 0 0 1.5px rgba(var(--tc),.42);transition:box-shadow .3s,opacity .3s;}",
      ".zb-t .em{flex:none;width:var(--te);height:var(--te);display:flex;align-items:center;justify-content:center;font-size:calc(var(--te) * .82);line-height:1;position:relative;}",
      ".zb-t .em svg{width:88%;height:88%;}",
      ".zb-t .nm{flex:1;min-width:0;font-size:var(--tf);line-height:1.17;font-weight:800;color:var(--o-testo);display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:var(--tl);overflow:hidden;overflow-wrap:break-word;}",
      ".zb-t.vuoto{background:none;box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.12);}.zb-t.vuoto .nm{color:var(--o-tenue);}",
      // 🎒 la riserva (lotto doppio: due oggetti nello stesso posto) e l'oggetto rubato: una riga piccola sotto il nome; la scheda cresce un poco
      ".zb-t.due{height:auto;min-height:var(--th);padding-top:4px;padding-bottom:4px;}",
      ".zb-t .tx{flex:1;min-width:0;display:flex;flex-direction:column;justify-content:center;gap:2px;}",
      ".zb-t .ris{display:flex;align-items:flex-start;gap:4px;min-width:0;font-size:calc(var(--tf) * .84);line-height:1.15;font-weight:700;color:var(--o-tenue);}",
      ".zb-t .ris i{font-style:normal;flex:none;font-size:1.15em;line-height:1;}.zb-t .ris i svg{width:1.1em;height:1.1em;vertical-align:-.15em;}",
      ".zb-t .ris span{min-width:0;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden;overflow-wrap:break-word;}",
      ".zb-t .ris.da{color:#ffb36b;}",
      ".zb-z.fuori .zb-t .tx{display:none;}",
      ".zb-ris{width:fit-content;max-width:100%;box-sizing:border-box;margin-top:-2px;padding:4px 11px;border-radius:12px;font-weight:800;font-size:.84rem;line-height:1.25;background:rgba(62,224,168,.1);color:#9ff0d2;box-shadow:inset 0 0 0 1px rgba(62,224,168,.4);}",
      ".zb-t.usa{box-shadow:inset 0 0 0 2.5px rgba(var(--tc),1),0 0 16px rgba(var(--tc),.75);background:radial-gradient(circle at 18% 50%,rgba(var(--tc),.42),rgba(var(--tc),.12) 70%),rgba(255,255,255,.05);}",
      ".zb-t.perso{opacity:.5;}.zb-t.perso .nm{text-decoration:line-through;text-decoration-color:#ff5c7a;text-decoration-thickness:2px;}",
      ".zb-t.perso .em::after{content:'';position:absolute;left:0;right:0;top:50%;height:2.5px;border-radius:2px;background:#ff5c7a;transform:rotate(-35deg);}",
      ".zb-z.fuori{opacity:.42;flex-direction:row;align-items:center;gap:8px;padding:6px 10px;}",
      ".zb-z.fuori .zb-n{flex:1;}.zb-z.fuori .zb-p{display:flex;gap:4px;flex:none;}",
      ".zb-z.fuori .zb-t{height:24px;width:24px;padding:0;background:none;box-shadow:none;}.zb-z.fuori .zb-t .nm{display:none;}.zb-z.fuori .zb-t .em{width:22px;height:22px;font-size:18px;}",
      ".zb-o{width:34px;height:34px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:1.15rem;position:relative;",
        "background:radial-gradient(circle at 50% 40%,rgba(var(--tc),.36),rgba(var(--tc),.06) 66%),rgba(255,255,255,.04);box-shadow:inset 0 0 0 1.5px rgba(var(--tc),.45);transition:transform .3s,opacity .3s;}",
      ".zb-o.vuoto{background:none;box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.12);border:0;}",
      ".zb-o.perso{opacity:.45;}.zb-o.perso::after{content:'';position:absolute;left:4px;right:4px;top:50%;height:2.5px;border-radius:2px;background:#ff5c7a;transform:rotate(-35deg);}",
      ".zb-g{flex:none;width:34px;height:34px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:1.25rem;background:rgba(255,255,255,.06);box-shadow:inset 0 0 0 2.5px var(--gc,#fff);position:relative;}",
      ".zb-g .x{position:absolute;inset:0;display:none;align-items:center;justify-content:center;font-size:1.3rem;}",
      // la carta del momento
      ".zb-carta{flex:none;position:relative;display:flex;flex-direction:column;gap:8px;padding:12px 14px 12px;border-radius:20px;",
        "background:linear-gradient(180deg,rgba(255,255,255,.07),rgba(255,255,255,0) 50%),var(--o-carta-piena);box-shadow:inset 0 1px 0 rgba(255,255,255,.12),inset 0 0 0 1px rgba(255,255,255,.1),0 16px 34px -16px rgba(0,0,0,.9);}",
      ".zb-c-testa{display:flex;align-items:center;gap:8px;}",
      ".zb-chip{display:inline-flex;align-items:center;gap:5px;padding:4px 11px;border-radius:99px;font-weight:900;font-size:.86rem;background:rgba(255,194,71,.12);color:var(--n-monete);box-shadow:inset 0 0 0 1.5px rgba(255,194,71,.55);}",
      ".zb-num{margin-left:auto;font-weight:900;font-size:.86rem;color:var(--o-tenue);}",
      ".zb-chi{display:flex;align-items:center;justify-content:center;gap:14px;min-height:64px;}",
      ".zb-chi .zb-g{width:60px;height:60px;font-size:2.05rem;box-shadow:inset 0 0 0 3px var(--gc,#fff);}",
      ".zb-chi .zb-o{width:60px;height:60px;font-size:1.95rem;}",
      ".zb-chi .zb-o svg{width:60%;height:60%;}",
      ".zb-chi .zb-con{font-size:1.2rem;color:var(--o-tenue);}",
      // 🙈 (3 dic 2026 notte) il duello: tutti e due, ognuno col suo oggetto, nell'ordine del racconto (mai prima chi vince)
      ".zb-chi.duo{gap:8px;}.zb-chi.duo .zb-g,.zb-chi.duo .zb-o{width:48px;height:48px;font-size:1.6rem;}.zb-chi.duo .zb-con{font-size:1rem;}",
      // 🙈 l'esito (e la riga della riserva) compaiono DOPO che si è cominciata a leggere la frase: l'occhio non li vede prima (--poi dalla lunghezza)
      // 👣📌 le tracce (23 dic 2026)
      ".zb-tor{width:fit-content;max-width:100%;box-sizing:border-box;padding:6px 11px;border-radius:12px;font-size:.88rem;line-height:1.3;background:rgba(255,194,71,.1);color:#ffe2a6;box-shadow:inset 0 0 0 1px rgba(255,194,71,.35);}",
      ".zb-tor .nome{display:block;font-size:.76rem;font-weight:800;color:#ffc247;}.zb-tor b{font-weight:900;color:#fff;}",
      // (con la traccia che torna a galla la riga di chi e con cosa è più bassa, col nome dell'oggetto accanto: gli zaini in alto restano da leggere)
      ".zb-chi.basso{min-height:42px;gap:9px;}.zb-chi.basso .zb-g,.zb-chi.basso .zb-o{width:42px;height:42px;flex:none;font-size:1.45rem;}.zb-chi.basso .zb-con{font-size:1rem;}.zb-chi.basso .zb-ogg{margin:0;text-align:left;min-width:0;line-height:1.2;}.zb-tor+.zb-frase{min-height:0;}",
      ".zb-tra{max-width:100%;box-sizing:border-box;font-size:.84rem;line-height:1.3;color:#c9cfe6;}",
      ".zb-poi{animation:zbPoi .45s ease-out both;animation-delay:var(--poi,1.4s);}@keyframes zbPoi{0%{opacity:0;transform:translateY(6px);}100%{opacity:1;transform:none;}}",
      ".zb-ogg{margin-top:-4px;text-align:center;font-size:.8rem;font-weight:800;color:var(--o-tenue);}",
      ".zb-frase{font-size:1.14rem;line-height:1.35;font-weight:600;min-height:3.9em;}",
      ".zb-frase b{font-weight:900;color:#fff;}",
      ".zb-frase .bt{display:block;margin-top:4px;font-size:.96rem;font-weight:700;color:var(--o-tenue);}",
      ".zb-es{align-self:flex-start;display:inline-flex;align-items:center;gap:6px;padding:5px 12px;border-radius:99px;font-weight:900;font-size:.92rem;}",
      ".zb-es.ok{background:rgba(62,224,168,.14);color:#4fe8b2;box-shadow:inset 0 0 0 1.5px rgba(62,224,168,.5);}",
      ".zb-es.cava{background:rgba(255,194,71,.12);color:var(--n-monete);box-shadow:inset 0 0 0 1.5px rgba(255,194,71,.5);}",
      ".zb-es.male{background:rgba(224,34,90,.18);color:#ff7a9c;box-shadow:inset 0 0 0 1.5px rgba(255,79,134,.55);}",
      ".zb-att{width:fit-content;margin:-2px auto 0;padding:3px 10px;border-radius:12px;font-weight:800;font-size:.74rem;line-height:1.25;background:#2a1830;color:#ffb36b;box-shadow:inset 0 0 0 1px rgba(255,154,74,.55);max-width:100%;box-sizing:border-box;text-align:center;}",
      ".zb-piede{display:flex;align-items:center;gap:10px;margin-top:2px;}",
      ".zb-corpo{flex:1 1 auto;display:flex;flex-direction:column;gap:8px;}.zb-carta.fase .zb-corpo,.zb-carta.fine .zb-corpo{justify-content:center;}.zb-carta.fase .zb-corpo,.zb-carta.fine .zb-corpo{align-items:center;text-align:center;gap:6px;}",
      ".zb-mid{flex:1;min-width:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;}.zb-mid .zb-dice{font-size:.8rem;}",
      ".zb-nav:disabled{opacity:.3;}.zb-nav.via{visibility:hidden;}",
      ".zb-torna{position:relative;border:0;border-radius:99px;padding:9px 16px;font:inherit;font-weight:900;font-size:.9rem;color:#fff;background:var(--n-lampone);box-shadow:0 6px 16px -6px rgba(224,34,90,.7);}",
      ".zb-nuovo{position:absolute;right:-6px;top:-13px;padding:2px 7px;border-radius:99px;background:#ffc247;color:#0d1020;font-size:.66rem;font-weight:900;line-height:1.3;}",
      ".zb-dice{font-size:.84rem;font-weight:800;color:var(--o-tenue);text-align:center;}.zb-dice.zb-lampo{animation:zbLampo .9s;}@keyframes zbLampo{0%,60%{color:#fff;transform:scale(1.08);}100%{transform:none;}}",
      ".zb-carta.dietro{box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.25),0 16px 34px -16px rgba(0,0,0,.9);}",
      ".zb-g .e{display:flex;align-items:center;justify-content:center;width:100%;height:100%;border-radius:50%;overflow:hidden;}.zb-g .e img{width:100%;height:100%;object-fit:cover;}",
      ".zb-nav{width:46px;height:46px;flex:none;border-radius:50%;border:0;color:#fff;font-size:1.1rem;background:rgba(255,255,255,.06);box-shadow:inset 0 0 0 1px rgba(255,255,255,.16);}",
      ".zb-pall{display:flex;justify-content:center;flex-wrap:wrap;gap:4px;}",
      ".zb-pall i{width:6px;height:6px;border-radius:50%;background:rgba(255,255,255,.18);}.zb-pall i.ok{background:rgba(255,255,255,.45);}.zb-pall i.on{width:16px;border-radius:4px;background:var(--o-oro);}",
      // la fase: la carta grande col titolo
      ".zb-carta.fase{align-items:center;text-align:center;gap:6px;padding:20px 14px 14px;}",
      ".zb-carta.fase .em{font-size:3rem;line-height:1;}",
      ".zb-carta.fase .t{font-size:1.5rem;font-weight:900;}",
      ".zb-carta.fase .s,.zb-carta.fase .t{text-wrap:balance;}.zb-carta.fase .s{font-size:1rem;font-weight:700;color:var(--o-tenue);}",
      ".zb-carta.fase .zb-piede{align-self:stretch;}",
      ".zb.notte{--zb-cielo:rgba(79,110,255,.18);}",
      ".zb-carta.fine{align-items:center;text-align:center;}.zb-carta .zb-piede{align-self:stretch;}",
      ".zb-carta.fine .zb-g{width:92px;height:92px;font-size:3.1rem;box-shadow:inset 0 0 0 4px var(--gc,#fff),0 0 34px rgba(255,194,71,.5);}",
      ".zb-carta.fine .t{font-size:1.45rem;font-weight:900;color:var(--n-monete);}",
      ".zb-carta.deciso{box-shadow:inset 0 0 0 1.5px rgba(255,194,71,.6),0 16px 34px -16px rgba(0,0,0,.9);}",
      ".zb-carta.deciso .zb-chip{background:rgba(224,34,90,.18);color:#fff;box-shadow:inset 0 0 0 1.5px rgba(255,79,134,.6);}",
      // 🛒🚁 gli eventi rari: due persone nella stessa carta (il gettone un po' più piccolo), il chip col colore dell'evento
      ".zb-carta.due .zb-chi{gap:10px;}.zb-carta.due .zb-chi .zb-g{width:54px;height:54px;font-size:1.8rem;}.zb-carta.due .zb-chi .zb-o{width:50px;height:50px;font-size:1.6rem;}",
      ".zb-chip.ev{background:rgba(79,216,255,.12);color:#7fe3ff;box-shadow:inset 0 0 0 1.5px rgba(79,216,255,.5);}",
      ".zb-att.allea{background:#13283a;color:#7fe3ff;box-shadow:inset 0 0 0 1px rgba(79,216,255,.5);}"
    ].join("");
    document.head.appendChild(s);
  }

  // lo stato degli zaini al passo i: rifà dall'inizio gli effetti dei momenti fino a i (compreso). Con gli zaini di partenza (r.inizio,
  // dal 3 dic 2026 sera) ogni posto sa l'oggetto di adesso (ogg) e l'ultimo perso (via): i cambi dei momenti (perso, scappato, rubato
  // nell'incontro: l'oggetto passa davvero all'altro) si rifanno uno per uno. I racconti di prima (senza inizio): i persi contati.
  function statoAl(r, i, n) {
    var S = [], PP = postiDi(r); for (var k = 0; k < n; k++) S.push({ fuori: false, ferito: false, persi: {}, ogg: null, via: {}, ris: {} });
    if (r.inizio) S.forEach(function (s, k) { s.ogg = {}; PP.forEach(function (p, q) { s.ogg[p] = (r.inizio[k] || [])[q] || null; s.ris[p] = ((r.riserve || [])[k] || [])[q] || []; }); });
    for (var j = 0; j <= i && j < r.momenti.length; j++) {
      var m = r.momenti[j];
      if (S[0].ogg && m.cambi) m.cambi.forEach(function (c) { var x = S[c.chi]; if (!x) return; x.ogg[c.posto] = c.ora || null; if (c.via) x.via[c.posto] = c.via; x.ris[c.posto] = c.ris || []; });
      if (m.k === "fine" && m.elic) m.elic.forEach(function (q) { if (S[q]) S[q].fuori = true; });   // (all'alba chi resta a terra è fuori)
      if (m.k === "duel" && m.fase === "scaletta" && S[m.altro]) S[m.altro].fuori = true;   // (giù dalla scaletta: è fuori, lo si vede alla slide dopo)
      if (m.k !== "m") continue;
      var s = S[m.chi];
      if (m.fuori) s.fuori = true;
      if (m.eff === "ferito") s.ferito = true;
      if (m.cura) s.ferito = false;
      if ((m.eff === "perde" || m.eff === "scappa") && m.ogg) s.persi[m.posto] = (s.persi[m.posto] || 0) + 1;
    }
    return S;
  }
  // l'oggetto di un posto all'inizio (gli zaini finali dicono cosa è rimasto e cosa si è perso; all'inizio c'erano tutti e due)
  function oggettiDi(z, PP) {
    return (PP || POSTI).map(function (p) { var x = z.posti.filter(function (q) { return q.posto === p; })[0] || {}; return [x.perso, x.ogg].filter(Boolean); });
  }
  // un'emoji che il telefono non sa disegnare (le più nuove sui telefoni vecchi): ✨ al posto del quadratino vuoto (come nel gioco)
  var EMO_OK = {}, EMO_VUOTO = null;
  function emojiVa(e) {
    if (!e || EMO_OK[e] != null) return e ? EMO_OK[e] : true;
    var ok = true;
    try {
      var c = document.createElement("canvas"); c.width = 24; c.height = 24;
      var x = c.getContext("2d"), px = function (t) { x.clearRect(0, 0, 24, 24); x.fillText(t, 2, 2); return Array.prototype.join.call(x.getImageData(0, 0, 24, 24).data, ","); };
      x.textBaseline = "top"; x.font = "18px sans-serif"; x.fillStyle = "#000";
      if (EMO_VUOTO == null) EMO_VUOTO = px(String.fromCodePoint(0x10FFFD));
      ok = px(e) !== EMO_VUOTO;
    } catch (er) {}
    return (EMO_OK[e] = ok);
  }
  function emojiHTML(e) {
    if (/^svg:/.test(e || "")) { var svg = radice.SG_ICONE && radice.SG_ICONE[e]; return svg || "🔫"; }
    return null;
  }
  function medaglione(o, cls) {
    var n = el("span", "zb-o" + (cls ? " " + cls : ""));
    if (!o) { n.classList.add("vuoto"); return n; }
    n.style.setProperty("--tc", TC[o.tier] || TC.C);
    var h = emojiHTML(o.emoji); if (h) n.innerHTML = h; else n.textContent = emojiVa(o.emoji) ? o.emoji : "✨";
    return n;
  }
  // la scheda di un oggetto nello zaino: la figura e il nome scritto (cls: "perso", "usa"); niente oggetto = scheda vuota
  // ris: gli oggetti di riserva dello stesso posto (lotto doppio); da: il nome di chi l'aveva prima (rubato nell'incontro)
  function figura(f, o) { var h = emojiHTML(o.emoji); if (h) f.innerHTML = h; else f.textContent = emojiVa(o.emoji) ? o.emoji : "✨"; }
  function scheda(o, cls, ris, da) {
    var n = el("span", "zb-t" + (cls ? " " + cls : "")), f = el("span", "em"), nm = el("span", "nm");
    if (!o) { n.classList.add("vuoto"); nm.textContent = "—"; n.appendChild(f); n.appendChild(nm); return n; }
    n.style.setProperty("--tc", TC[o.tier] || TC.C);
    figura(f, o);
    nm.textContent = o.nome; n.title = o.nome;
    n.appendChild(f);
    ris = (ris || []).filter(Boolean);
    if (!ris.length && !da) { n.appendChild(nm); return n; }
    var tx = el("span", "tx"); tx.appendChild(nm); n.classList.add("due");
    if (da) { var d = el("span", "ris da"); d.appendChild(el("span", null, "🎒 era di " + da)); tx.appendChild(d); n.title += " (era di " + da + ")"; }
    ris.forEach(function (x) {
      var rr = el("span", "ris"), ic = el("i"); figura(ic, x);
      rr.appendChild(ic); rr.appendChild(el("span", null, "di riserva: " + x.nome)); tx.appendChild(rr); n.title += " · di riserva: " + x.nome;
    });
    n.appendChild(tx); return n;
  }
  // il gettone di chi gioca: la faccia la dà il gioco (opz.faccia(i): un nodo, la sua immagine), se no un'emoji; il contorno del suo colore
  function gettone(G, i, xf) {   // (xf: il segno di chi è fuori nel mondo del racconto: 💀, 🚔)
    var g = G(i), n = el("span", "zb-g"); n.style.setProperty("--gc", g.col || "#fff");
    var f = el("span", "e");
    if (g.nodo) f.appendChild(g.nodo); else f.textContent = g.e || "🙂";
    n.appendChild(f); n.appendChild(el("span", "x", xf || "💀")); return n;
  }
  function nomeB(frase, nome) {   // i nomi in grassetto dentro la frase (nome: uno o una lista: negli eventi rari sono due)
    var nn = [].concat(nome).filter(Boolean).sort(function (a, b) { return b.length - a.length; }), f = document.createDocumentFragment(), s = frase || "";
    while (s) {
      var at = -1, nm = null;
      nn.forEach(function (x) { var q = s.indexOf(x); if (q >= 0 && (at < 0 || q < at)) { at = q; nm = x; } });
      if (at < 0) { f.appendChild(document.createTextNode(s)); break; }
      if (at) f.appendChild(document.createTextNode(s.slice(0, at)));
      f.appendChild(el("b", null, nm)); s = s.slice(at + nm.length);
    }
    return f;
  }
  // com'è finito un momento degli eventi rari (la riga colorata sotto la frase), null = niente riga (l'annuncio)
  function esitoEv(m, nomi, T) {
    var a = nomi[m.a], b = nomi[m.b], o = m.ogg ? m.ogg.nome : "";
    if (m.k === "incE") {
      if (m.es === "ruba") return ["male", (m.come === "guai" ? "😬 " : "🎒 ") + o + " passa a " + b];
      if (m.es === "difende") return ["ok", "🛡️ " + a + " tiene tutto"];
      return ["ok", T.allea];
    }
    if (m.k === "duel") return m.fase === "corsa" ? ["cava", "🏁 " + nomi[m.chi] + " arriva prima"] : ["ok", T.sale.replace("{n}", nomi[m.chi])];
    return null;
  }
  function esito(m, nome, T) {
    function d(x) { return (x || "").replace("{n}", nome); }
    if (m.es === "ok") return ["ok", d(m.cura ? T.cura : T.ok)];
    if (m.es === "male") return ["male", d(T.male)];
    if (m.eff === "ferito") return ["cava", d(T.ferito)];
    if (m.eff === "scappa") return ["cava", d(T.scappa)];
    return ["cava", d(T.perde[m.posto] || T.perde[Object.keys(T.perde)[0]])];
  }
  // (prima del 3 dic 2026 sera) quanto restava un passo sullo schermo prima di andare avanti da soli: oggi si va avanti solo col tocco
  function passoMs(r, P) {
    if (P.k === "fase") return 2600;
    if (P.k === "fine") return 7000;
    if (P.k === "deciso") return 7000;
    var m = r.momenti[P.i], tx = m.fatto + " " + (m.battuta || "");
    return Math.max(4200, Math.min(9000, 2300 + tx.length * 46)) + (m.fuori ? 600 : 0);
  }
  function passiDi(r) { var l = r.momenti.map(function (m, i) { return { k: m.k, i: i }; }); if ((r.momenti[r.deciso] || {}).k === "m") l.push({ k: "deciso", i: r.deciso }); return l; }   // (con l'elicottero il finale è già il momento che decide)

  // monta: box (il nodo dove disegnare), r (il racconto), opz:
  //   faccia(i) → { nodo | e, col }: la faccia e il colore di ognuno
  //   avanti(p): manda avanti il racconto dal passo p (null = lo manda avanti un altro, chi(): online gli ospiti)
  //   onEsci(): il tasto ‹
  // → { live(p): dove è arrivato il racconto (ognuno può guardare indietro sul suo telefono), n: quanti passi, passi, vai, root }
  // (3 dic 2026 sera) Niente tempo: il racconto va avanti SOLO col tocco (▶ o il dito) di chi lo manda avanti.
  function monta(box, r, opz) {
    stile();
    opz = opz || {};
    var G = opz.faccia || function (i) { return { e: "🙂", col: "#fff" }; }, nomi = r.nomi, N = nomi.length;
    var MO = mondoDi(r), T = MO ? MO.testi : TESTI0, POSTI = postiDi(r);   // (i posti e le scritte del mondo di questo racconto)
    var root = el("div", "zb oro"); box.appendChild(root);
    var testa = el("div", "zb-testa"), esci = el("button", "zb-esci", "‹"), fase = el("div", "zb-fase"), vivi = el("div", "zb-vivi");
    esci.onclick = function () { if (opz.onEsci) opz.onEsci(); };
    testa.appendChild(esci); testa.appendChild(fase); testa.appendChild(vivi); root.appendChild(testa);
    // gli zaini: il nome (col puntino del suo colore) e sotto le 4 schede
    var zaini = el("div", "zb-zaini l2"); root.appendChild(zaini);
    var righe = r.zaini.map(function (z, i) {
      var riga = el("div", "zb-z"), nm = el("div", "zb-n"), p = el("div", "zb-p"), pt = el("span", "pt"), nt = document.createTextNode(nomi[i]), fer = el("i", null, "");
      pt.style.setProperty("--gc", (G(i) || {}).col || "#fff");
      nm.appendChild(pt); nm.appendChild(nt); nm.appendChild(fer);
      var slot = oggettiDi(z, POSTI).map(function (l, q) { var o0 = r.inizio ? (r.inizio[i] || [])[q] : l[0], x = scheda(o0, "", ((r.riserve || [])[i] || [])[q]); p.appendChild(x); return { n: x, l: l, k: "" }; });
      riga.appendChild(nm); riga.appendChild(p); zaini.appendChild(riga);
      return { riga: riga, nt: nt, fer: fer, slot: slot, k: "" };
    });
    var carta = el("div", "zb-carta"); root.appendChild(carta);
    var corpo = el("div", "zb-corpo"); carta.appendChild(corpo);
    // ◀ ▶ in fondo alla carta; al centro i puntini, o «Torna al punto» (con «Nuovo ▶») quando si guarda indietro
    var pd = el("div", "zb-piede"), bInd = el("button", "zb-nav", "◀"), mid = el("div", "zb-mid"), bAv = el("button", "zb-nav", "▶"), pl = el("div", "zb-pall");
    var bTorna = el("button", "zb-torna", "▶ Torna al punto"), nuovo = el("span", "zb-nuovo", "Nuovo ▶"), dice = el("div", "zb-dice", "");
    bInd.setAttribute("aria-label", "Indietro"); bAv.setAttribute("aria-label", "Avanti");
    mid.appendChild(pl); pd.appendChild(bInd); pd.appendChild(mid); pd.appendChild(bAv); carta.appendChild(pd);
    var passi = passiDi(r), tot = passi.length, NV = { i: 0, live: 0, nuovo: 0, da: Date.now(), tm: null, misura: "" };
    function guardoDietro() { return NV.i < NV.live; }
    // la carta del momento (anche per misurare la più alta: misura())
    // 🙈 quello che dice come è andata (l'esito, la riserva) arriva un attimo dopo la frase: prima si legge, poi si vede
    function poi(n, frase) { n.classList.add("zb-poi"); n.style.setProperty("--poi", Math.min(2.4, 0.8 + (frase || "").length * 0.016).toFixed(2) + "s"); return n; }
    function disegnaCarta(p) {
      var P = passi[p], m = r.momenti[P.i];
      carta.className = "zb-carta"; corpo.innerHTML = "";
      if (P.k === "fase") {
        carta.classList.add("fase");
        corpo.appendChild(el("div", "em", m.e));
        corpo.appendChild(el("div", "t", (m.titolo || (m.notte ? "Notte " : "Giorno ") + m.g) + " · " + m.nome));
        corpo.appendChild(el("div", "s", T.spiega[m.tipo] || ""));
      } else if (P.k === "m" || P.k === "deciso") {
        var mm = r.momenti[P.i];
        if (P.k === "deciso") carta.classList.add("deciso");
        var ct = el("div", "zb-c-testa");
        ct.appendChild(el("span", "zb-chip", P.k === "deciso" ? "🎬 Il momento che ha deciso" : T.posto[mm.posto]));
        if (P.k !== "deciso") ct.appendChild(el("span", "zb-num", (p + 1) + " / " + tot));
        corpo.appendChild(ct);
        if (mm.att) corpo.appendChild(el("div", "zb-att", T.att + mm.att));
        if (mm.allea != null && nomi[mm.allea]) corpo.appendChild(el("div", "zb-att allea", T.coppia + nomi[mm.allea]));
        // senza l'oggetto (perso prima, o il compagno scappato): si vede quello che non c'è più, sbarrato
        var vuoto = !mm.ogg && (r.inizio ? (statoAl(r, P.i - 1, N)[mm.chi] || { via: {} }).via[mm.posto] :
          (((r.zaini[mm.chi] || {}).posti || []).filter(function (q2) { return q2.posto === mm.posto; })[0] || {}).perso);
        var chi = el("div", "zb-chi" + (mm.torna ? " basso" : "")); chi.appendChild(gettone(G, mm.chi, T.fuori)); chi.appendChild(el("span", "zb-con", "+")); chi.appendChild(medaglione(mm.ogg || vuoto, mm.ogg ? "" : "perso"));
        corpo.appendChild(chi);
        (mm.torna ? chi : corpo).appendChild(el("div", "zb-ogg", mm.ogg ? mm.ogg.nome + (mm.ogg.da != null && nomi[mm.ogg.da] ? " (era di " + nomi[mm.ogg.da] + ")" : "") : vuoto ? "Senza più: " + vuoto.nome : "Niente"));
        // 📌 la traccia che torna a galla: col nome dell'oggetto, prima di sapere com'è andata
        if (mm.torna) { var tor = el("div", "zb-tor"); tor.appendChild(el("span", "nome", "📌 Torna a galla: " + mm.torna.nome)); tor.appendChild(nomeB(mm.torna.testo, nomi[mm.chi])); corpo.appendChild(tor); }
        var fr = el("div", "zb-frase"); fr.appendChild(nomeB(mm.fatto, nomi[mm.chi]));
        if (mm.battuta) { var bt = el("span", "bt"); bt.appendChild(nomeB(mm.battuta, nomi[mm.chi])); fr.appendChild(bt); }
        corpo.appendChild(fr);
        var es = esito(mm, nomi[mm.chi], T), lg = (mm.torna ? mm.torna.testo : "") + mm.fatto + (mm.battuta || "");
        if (P.k === "deciso") corpo.appendChild(el("div", "zb-es " + es[0], es[1]));   // (il momento che ha deciso: si sa già)
        else corpo.appendChild(poi(el("div", "zb-es " + es[0], es[1]), lg));
        if (mm.resta) corpo.appendChild(P.k === "deciso" ? el("div", "zb-ris", "🎒 Per fortuna c'è la riserva: " + mm.resta.nome) : poi(el("div", "zb-ris", "🎒 Per fortuna c'è la riserva: " + mm.resta.nome), lg));
        // 👣 la traccia lasciata: si vede dopo l'esito
        if (mm.traccia && P.k !== "deciso") corpo.appendChild(poi(el("div", "zb-tra", "👣 " + mm.traccia), lg));
      } else if (DUE[P.k]) {
        // 🛒 l'incontro e 🚁 l'elicottero: le due persone (e quello che fa gola, o il mezzo e l'arma del duello)
        carta.classList.add("due");
        var ce = el("div", "zb-c-testa"), d1 = m.k === "duel";
        ce.appendChild(el("span", "zb-chip" + (d1 ? "" : " ev"), d1 ? T.posto[m.posto] : m.k === "elic" ? (MO ? MO.duello.e + " " + MO.duello.nome : "🚁 L'elicottero") : T.incontro));
        ce.appendChild(el("span", "zb-num", (p + 1) + " / " + tot)); corpo.appendChild(ce);
        // 🙈 (3 dic 2026 notte) la riga delle facce è uguale qualunque cosa succeda: nel duello tutti e due coi loro oggetti, nell'ordine
        // del numero (mai prima chi vince); nell'incontro chi ha la cosa che fa gola, la cosa e l'altro (niente frecce del furto né 🤝)
        var dc = el("div", "zb-chi"), i1 = d1 ? Math.min(m.chi, m.altro) : m.a, i2 = d1 ? Math.max(m.chi, m.altro) : m.b, due = [nomi[i1], nomi[i2]];
        if (d1) {
          var S0 = statoAl(r, P.i - 1, N), oDi = function (i) { return i === m.chi ? m.ogg || null : S0[i] && S0[i].ogg ? S0[i].ogg[m.posto] || null : null; };
          var a1 = oDi(i1), a2 = oDi(i2), senza = (T.senza || {})[m.posto] || "Senza niente";
          dc.classList.add("duo");
          dc.appendChild(gettone(G, i1, T.fuori)); dc.appendChild(medaglione(a1, a1 ? "" : "vuoto"));
          dc.appendChild(el("span", "zb-con", "🆚"));
          dc.appendChild(medaglione(a2, a2 ? "" : "vuoto")); dc.appendChild(gettone(G, i2, T.fuori));
          corpo.appendChild(dc);
          corpo.appendChild(el("div", "zb-ogg", (a1 ? a1.nome : senza) + " 🆚 " + (a2 ? a2.nome : senza)));
        } else {
          dc.appendChild(gettone(G, i1, T.fuori));
          if (m.k === "elic" || !m.ogg) dc.appendChild(el("span", "zb-con", m.k === "elic" ? "🆚" : "👀"));
          else dc.appendChild(medaglione(m.ogg));
          dc.appendChild(gettone(G, i2, T.fuori));
          corpo.appendChild(dc);
          if (m.ogg && m.k !== "elic") corpo.appendChild(el("div", "zb-ogg", "Fa gola: " + m.ogg.nome));
        }
        var fe = el("div", "zb-frase"); fe.appendChild(nomeB(m.fatto, due));
        if (m.battuta) { var be = el("span", "bt"); be.appendChild(nomeB(m.battuta, due)); fe.appendChild(be); }
        corpo.appendChild(fe);
        var ee = esitoEv(m, nomi, T), lE = m.fatto + (m.battuta || ""); if (ee) corpo.appendChild(poi(el("div", "zb-es " + ee[0], ee[1]), lE));
        if (m.k === "incE" && m.tiene) corpo.appendChild(poi(el("div", "zb-ris", "🎒 " + nomi[m.b] + " tiene di riserva: " + m.tiene.nome), lE));
        if (m.k === "incE" && m.resta) corpo.appendChild(poi(el("div", "zb-ris", "🎒 A " + nomi[m.a] + " resta la riserva: " + m.resta.nome), lE));
      } else if (P.k === "fine") {
        carta.classList.add("fine");
        corpo.appendChild(gettone(G, m.chi, T.fuori));
        corpo.appendChild(el("div", "t", T.vince.replace("{n}", nomi[m.chi])));
        var tutti = [nomi[m.chi]].concat((m.elic || []).map(function (q3) { return nomi[q3]; }));
        var ff = el("div", "zb-frase"); ff.appendChild(nomeB(m.fatto, tutti));
        if (m.battuta) { var b2 = el("span", "bt"); b2.appendChild(nomeB(m.battuta, tutti)); ff.appendChild(b2); }
        corpo.appendChild(ff);
      }
    }
    // 🙈 (3 dic 2026 notte, il proprietario: «appena switcha da una slide dove muore qualcuno si vede già che sopra uno viene eliminato, quindi fai
    // che muore alla slide dopo») in alto (zaini, oggetti sbarrati, 🩹, chi diventa riga piccola, «in piedi») c'è lo stato di PRIMA del fatto della
    // slide: il cambio arriva alla slide dopo, con un piccolo movimento (solo transform e opacity), anche tornando indietro col ◀. Il momento che ha
    // deciso (dopo l'alba) mostra com'è finita. statoQui(p) = lo stato che si vede alla slide p
    function statoQui(p) { var P = passi[p]; return statoAl(r, P.k === "deciso" ? r.momenti.length : P.i - 1, N); }
    function anim(n, kf, ms) { if (n && n.animate) try { n.animate(kf, { duration: ms, easing: "cubic-bezier(.2,.8,.2,1)" }); } catch (e) {} }
    function disegna(p) {
      var P = passi[p], m = r.momenti[P.i], S = statoQui(p), faseOra = null;
      var muovi = NV.ult != null && p === NV.ult + 1; NV.ult = p;   // (il movimento solo andando avanti di una slide: il cambio che arriva)
      root.setAttribute("data-p", p);   // (la slide che si vede, per le prove)
      var tops = muovi ? righe.map(function (R0) { return R0.riga.offsetTop; }) : null, nvPrima = vivi.textContent;
      for (var q = P.i; q >= 0; q--) if (r.momenti[q].k === "fase") { faseOra = r.momenti[q]; break; }
      fase.textContent = P.k === "fine" || P.k === "deciso" || !faseOra ? T.alba : faseOra.titolo ? (T.faseIcona || "🏁") + " " + faseOra.titolo : (faseOra.notte ? "🌙 Notte " : "☀️ Giorno ") + faseOra.g;
      var nv = S.filter(function (s) { return !s.fuori; }).length;
      vivi.innerHTML = ""; vivi.appendChild(document.createTextNode(T.vivi[0] + " " + nv + " ")); vivi.appendChild(el("small", null, T.vivi[1]));
      if (muovi && nvPrima && vivi.textContent !== nvPrima) anim(vivi, [{ transform: "scale(1.18)", opacity: 0.5 }, { transform: "none", opacity: 1 }], 520);
      var oraR = null;
      righe.forEach(function (R0, i) {
        var s = S[i], ora = !!(m && m.k === "m" && m.chi === i && P.k !== "deciso") || (P.k === "fine" && m.chi === i) ||
          !!(m && DUE[m.k] && (m.k === "duel" ? m.chi === i || m.altro === i : m.a === i || m.b === i));
        var eraFuori = R0.riga.classList.contains("fuori"), eraFer = R0.fer.textContent;
        R0.riga.classList.toggle("fuori", s.fuori);
        if (muovi && s.fuori && !eraFuori) anim(R0.riga, [{ opacity: 1 }, { opacity: 0.42 }], 750);   // (lo zaino si spegne e diventa una riga piccola)
        R0.riga.classList.toggle("ora", ora); if (ora && !oraR) oraR = R0.riga;   // (negli eventi rari sono due: si scorre fino al primo)
        var tx = (s.fuori ? T.fuori + " " : "") + nomi[i]; if (R0.nt.data !== tx) R0.nt.data = tx;
        R0.fer.textContent = s.ferito && !s.fuori ? T.feritoIcona : "";
        if (muovi && R0.fer.textContent && !eraFer) { R0.fer.style.display = "inline-block"; anim(R0.fer, [{ transform: "scale(.3)", opacity: 0 }, { transform: "scale(1.25)", opacity: 1, offset: 0.7 }, { transform: "none", opacity: 1 }], 520); }
        R0.slot.forEach(function (sl, k) {   // (si rifà solo la scheda che cambia: niente lampeggio)
          var posto = POSTI[k], via, o;
          if (s.ogg) { o = s.ogg[posto] || s.via[posto] || null; via = !s.ogg[posto] && !!s.via[posto]; }   // (adesso: l'oggetto di oggi, se no l'ultimo perso sbarrato)
          else { var persi = s.persi[posto] || 0; via = persi >= sl.l.length && sl.l.length > 0; o = via ? sl.l[sl.l.length - 1] : sl.l[persi]; }
          var usa = m && m.k === "m" && m.chi === i && m.posto === posto && P.k !== "deciso";
          if (m && m.k === "duel") usa = (m.chi === i || m.altro === i) && m.posto === posto;   // 🙈 (tutti e due: mai solo chi vince)
          else if (m && m.k === "inc") usa = m.a === i && m.posto === posto;
          else if (m && m.k === "incE") usa = !!m.posto && m.a === i && m.posto === posto;   // 🙈 (la cosa che fa gola, qualunque cosa succeda)
          var ris = s.ris && !via ? s.ris[posto] || [] : [], da = o && !via && o.da != null && o.da !== i ? nomi[o.da] : null;
          var key = (o ? o.nome + (o.da != null ? "@" + o.da : "") : "") + "|" + via + "|" + usa + "|" + ris.map(function (x) { return x.nome; }).join(",");
          if (key === sl.k) return;
          var nuovoN = scheda(o, (via ? "perso" : "") + (usa ? " usa" : ""), ris, da), cosa = (o ? o.nome + (o.da != null ? "@" + o.da : "") : "") + "|" + via + "|" + ris.map(function (x) { return x.nome; }).join(",");
          sl.n.replaceWith(nuovoN); sl.n = nuovoN; sl.k = key;
          if (muovi && sl.c != null && cosa !== sl.c) {   // (l'oggetto che si sbarra, o quello nuovo che arriva)
            if (via) anim(nuovoN, [{ opacity: 1, transform: "scale(1.06)" }, { opacity: 0.5, transform: "none" }], 650);
            else anim(nuovoN, [{ opacity: 0, transform: "translateY(6px) scale(.96)" }, { opacity: 1, transform: "none" }], 480);
          }
          sl.c = cosa;
        });
      });
      if (tops) righe.forEach(function (R0, i) { var d = tops[i] - R0.riga.offsetTop; if (Math.abs(d) > 1) anim(R0.riga, [{ transform: "translateY(" + d + "px)" }, { transform: "none" }], 460); });
      disegnaCarta(p);
      pl.innerHTML = "";
      var np = Math.min(tot, 30), on = Math.round(p / Math.max(1, tot - 1) * (np - 1));
      for (var z = 0; z < np; z++) pl.appendChild(el("i", z < on ? "ok" : z === on ? "on" : ""));
      // gli zaini che scorrono: chi gioca adesso sempre in vista (si muove solo la lista, mai la pagina)
      if (oraR && zaini.scrollHeight > zaini.clientHeight + 1) {
        var su = oraR.offsetTop - zaini.offsetTop, giu = su + oraR.offsetHeight;
        if (su < zaini.scrollTop || giu > zaini.scrollTop + zaini.clientHeight) zaini.scrollTo({ top: Math.max(0, su - 6), behavior: "smooth" });
      }
    }
    // le misure, quando la schermata c'è: la carta alta almeno quanto un momento di lunghezza media (così quasi mai salta da un passo
    // all'altro), poi la misura più grande delle schede che ci sta; se non ci sta neanche la più piccola, gli zaini scorrono (dall'alto:
    // non si spostano quando la carta cambia altezza) e chi gioca adesso resta in vista
    function misura() {
      if (!root.isConnected || !root.clientHeight) return;
      var k = root.clientWidth + "x" + root.clientHeight; if (k === NV.misura) return; NV.misura = k;
      carta.style.minHeight = "";
      var lun = function (j) { var x = r.momenti[passi[j].i]; return (x.fatto || "").length + (x.battuta || "").length + (x.att || x.allea != null ? 60 : 0); };
      var mm = []; for (var j = 0; j < tot; j++) if (passi[j].k === "m" || DUE[passi[j].k]) mm.push(j);
      mm.sort(function (a, b) { return lun(a) - lun(b); });
      var cand = mm.length ? [mm[Math.floor(mm.length * 0.6)]] : [];   // (un momento un po' più lungo della metà: i più lunghi crescono, e gli zaini scorrono)
      var h = 0; cand.forEach(function (j) { disegnaCarta(j); h = Math.max(h, carta.offsetHeight); });
      disegnaCarta(NV.i); carta.classList.toggle("dietro", guardoDietro());
      if (h) carta.style.minHeight = h + "px";
      var base = "zb-zaini ";
      // la misura più grande dove gli zaini ci stanno e nessuna parola va a capo a metà («Rompighiaccio»)
      var cv = document.createElement("canvas").getContext("2d");
      function paroleIntere() {
        var nm = zaini.querySelectorAll(".zb-z:not(.fuori) .zb-t .nm"); if (!nm.length || !cv) return true;
        var cs = getComputedStyle(nm[0]); cv.font = cs.fontWeight + " " + cs.fontSize + " " + cs.fontFamily;
        for (var k = 0; k < nm.length; k++) {
          var w = nm[k].clientWidth, pp = (nm[k].textContent || "").split(/\s+/);
          for (var j = 0; j < pp.length; j++) if (cv.measureText(pp[j]).width > w + 0.5) return false;
        }
        return true;
      }
      // (24 dic 2026, la regola «niente scritte ingrandite quando si è in pochi») sul telefono la misura è al massimo quella della partita piena: le due più grandi solo sul computer
      (window.SG && SG.computer && SG.computer() ? ["lx", "l0", "l1", "l2", "l3"] : ["l2", "l3"]).some(function (l) { zaini.className = base + l; return zaini.scrollHeight <= zaini.clientHeight + 1 && paroleIntere(); }) || (zaini.className = base + "l3");
    }
    if (window.ResizeObserver) new ResizeObserver(function () { if (root.isConnected) requestAnimationFrame(misura); }).observe(root);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { NV.misura = ""; misura(); });
    function navMostra() {
      var dietro = guardoDietro();
      bInd.disabled = NV.i <= 0;
      bAv.classList.toggle("via", !dietro && !opz.avanti);
      carta.classList.toggle("dietro", dietro);
      clearTimeout(NV.tm);
      mid.innerHTML = "";
      if (dietro) { mid.appendChild(bTorna); if (NV.nuovo) bTorna.appendChild(nuovo); else if (nuovo.parentNode) bTorna.removeChild(nuovo); }
      else {
        mid.appendChild(pl);
        if (!opz.avanti) { dice.textContent = "⏳ Va avanti " + (opz.chi ? opz.chi() : "chi tiene la partita"); mid.appendChild(dice); }   // (online gli ospiti: chi tocca per tutti)
      }
    }
    function vai(i) { NV.i = Math.max(0, Math.min(NV.live, i)); if (NV.i === NV.live) NV.nuovo = 0; disegna(NV.i); navMostra(); }
    function indietro() { if (NV.i > 0) vai(NV.i - 1); }
    function prossimo() {
      if (guardoDietro()) return vai(NV.i + 1);
      if (Date.now() - NV.da < 450) return;   // (un doppio tocco non salta un momento)
      if (opz.avanti) return opz.avanti(NV.live);
      dice.classList.remove("zb-lampo"); void dice.offsetWidth; dice.classList.add("zb-lampo");
    }
    bInd.onclick = function (e) { e.stopPropagation(); indietro(); };
    bAv.onclick = function (e) { e.stopPropagation(); prossimo(); };
    bTorna.onclick = function (e) { e.stopPropagation(); vai(NV.live); };
    // scorrere col dito: a sinistra avanti, a destra indietro (non sopra gli zaini che scorrono in su e in giù)
    var dito = null;
    root.addEventListener("pointerdown", function (e) { dito = e.button > 0 ? null : { x: e.clientX, y: e.clientY, t: Date.now(), id: e.pointerId }; });
    function lascia(e) {
      if (!document.body.contains(root)) return window.removeEventListener("pointerup", lascia);
      var d = dito; dito = null;
      if (!d || e.pointerId !== d.id) return;
      var dx = e.clientX - d.x, dy = e.clientY - d.y;
      if (Math.abs(dx) < 50 || Math.abs(dx) < 1.4 * Math.abs(dy) || Date.now() - d.t > 900) return;
      if (dx < 0) prossimo(); else indietro();
    }
    window.addEventListener("pointerup", lascia);
    function live(p) {
      p = Math.max(0, Math.min(tot - 1, p));
      var era = NV.live, dietro = guardoDietro();
      NV.live = p;
      if (p !== era) NV.da = Date.now();
      if (dietro && p > era) NV.nuovo = 1;
      if (!dietro || p < NV.i) { NV.i = p; disegna(p); }
      navMostra();
      misura();
    }
    live(0);
    return { live: live, n: tot, passi: passi, vai: vai, root: root };
  }

  var API = { monta: monta, passoMs: passoMs, passiDi: passiDi };
  radice.SGAstaZombieVista = API;
})(typeof window !== "undefined" ? window : this);

