/* Le domande di «Indovina il Numero» (id stima). FATTO DA D:/SG-stima-prove/domande/fai-dati.js: non cambiarlo a mano,
   rifallo da lì. Ogni domanda vera ha DUE fonti d'accordo (scritte nel commento sotto). id = dal testo (memoria delle uscite). */
window.SG_STIMA_DOMANDE = [
  { id: "8xtkrt", c: "cibo", d: "Quanti litri di vino contiene una bottiglia gigante chiamata Nabucodonosor?", r: 15, m: 50, u: "litri", x: "Equivale a venti bottiglie normali da 75 cl." },
  // https://winefolly.com/tutorial/wine-bottle-sizes/ · https://sothebys.com/en/articles/the-collectors-guide-to-wine-bottle-sizes
  { id: "xnkhp", c: "cibo", d: "Quanto è larga, in millimetri, la tagliatella cotta depositata alla Camera di Commercio di Bologna?", r: 8, m: 100, u: "mm", x: "Il deposito è del 1972; da cruda è larga circa 7 mm." },
  // https://it.wikipedia.org/wiki/Tagliatella · https://www.altroconsumo.it/alimentazione/pasta/tagliatelle-come-scegliere
  { id: "1ubrq0t", c: "cibo", d: "Quanti grammi di pancetta servono nella ricetta depositata del vero ragù alla bolognese?", r: 150, m: 2000, u: "grammi", x: "Nel 1982 la ricetta fu depositata dall'Accademia Italiana della Cucina; la carne di manzo è il doppio." },
  // https://www.bo.camcom.it/it/node/4213 · https://it.wikipedia.org/wiki/Ragù_alla_bolognese
  { id: "1p2qae3", c: "cibo", d: "Dopo quanti anni dalla vendemmia può essere venduto il Brunello di Montalcino (non riserva)?", r: 5, m: 15, u: "anni", x: "Di questi, almeno due anni in botti di rovere; la Riserva ne vuole sei." },
  // https://www.consorziobrunellodimontalcino.it/it/586/il-brunello · https://it.wikipedia.org/wiki/Brunello_di_Montalcino
  { id: "194qmwu", c: "cibo", d: "Quanti mesi minimi deve riposare sui lieviti un Franciacorta Millesimato?", r: 30, m: 75, u: "mesi", x: "Per il Franciacorta senza annata bastano 18 mesi." },
  // https://franciacorta.wine/en/wine/types-pairings/franciacorta-millesimato/ · https://en.wikipedia.org/wiki/Franciacorta_DOCG
  { id: "3py4fl", c: "cibo", d: "Quanti anni minimi deve invecchiare l'Aceto Balsamico Tradizionale di Modena DOP «extravecchio»?", r: 25, m: 150, u: "anni", x: "Si produce goccia a goccia, in serie di botticelle di legni diversi." },
  // https://www.balsamicotradizionale.it/en/ageing-and-use/ · https://www.visitemiliaromagna.com/en/things-to-do/pdo-pgi-products/traditional-balsamic-vinegar-of-modena-pdo
  { id: "pqre9a", c: "cibo", d: "Quanti mesi minimi di stagionatura servono perché una forma possa essere venduta come Grana Padano DOP?", r: 9, m: 30, u: "mesi", x: "Al nono mese ogni forma viene controllata con martelletto, ago e sonda." },
  // https://www.granapadano.it/it-it/larte-della-produzione/la-dop/la-stagionatura/ · https://it.wikipedia.org/wiki/Grana_Padano
  { id: "35mccp", c: "corpo", d: "Quante paia di nervi escono dal midollo spinale di una persona (i nervi spinali)?", r: 31, m: 600, u: "paia", x: "Otto paia sono nel collo, dodici nella schiena, cinque in basso, cinque nel sacro e una nel coccige." },
  // https://en.wikipedia.org/wiki/Spinal_nerve · https://www.elsevier.com/resources/anatomy/nervous-system/peripheral-nervous-system/spinal-nerves/21861
  { id: "1r2rfp5", c: "corpo", d: "Per quanti giorni, in media, vive un globulo rosso nel sangue prima di essere eliminato?", r: 120, m: 1000, u: "giorni", x: "Ogni secondo il midollo osseo ne produce circa 2 milioni e mezzo di nuovi." },
  // https://pmc.ncbi.nlm.nih.gov/articles/PMC8006275 · https://stanfordbloodcenter.org/how_long_do_red/
  { id: "1i0ea02", c: "corpo", d: "Da quante ossa è fatto il cranio vero e proprio, la scatola che protegge il cervello (senza le ossa del viso)?", r: 8, m: 100, u: "ossa", x: "Insieme alle 14 ossa del viso fanno le 22 ossa della testa." },
  // https://en.wikipedia.org/wiki/Skull · https://www.treccani.it/enciclopedia/cranio/
  { id: "1940cba", c: "natura", d: "Quante zampe ha al massimo il millepiedi australiano Eumillipes persephone, il primo vero «mille piedi» scoperto?", r: 1306, m: 10000, u: "zampe", x: "È stato trovato a 60 metri sottoterra, in un buco scavato per cercare minerali nell'Australia occidentale." },
  // https://en.wikipedia.org/wiki/Eumillipes_persephone · https://nhm.ac.uk/discover/news/2021/december/first-millipede-with-more-than-1000-legs-discovered-Australia.html
  { id: "1fm5w0j", c: "natura", d: "Quanti anni passano sottoterra le ninfe delle cicale americane della «Brood X» prima di uscire tutte insieme?", r: 17, m: 50, u: "anni", x: "Escono a miliardi e in poche settimane si accoppiano e depongono le uova." },
  // https://en.wikipedia.org/wiki/Magicicada · https://www.scientificamerican.com/article/brood-x-cicadas-are-emerging-at-last/
  { id: "1bvol48", c: "natura", d: "Ogni quanti anni circa fiorisce il bambù Phyllostachys bambusoides, la pianta con l'intervallo più lungo conosciuto?", r: 120, m: 2000, u: "anni", x: "Dopo la fioritura di massa la pianta di solito muore, tutte insieme in tutto il mondo." },
  // https://en.wikipedia.org/wiki/Bamboo · https://www.nationalgeographic.com/science/article/bamboo-mathematicians
  { id: "1ucaayf", c: "natura", d: "Quanti denti permanenti ha in bocca un cane adulto?", r: 42, m: 400, u: "denti", x: "I cuccioli ne hanno 28, i cosiddetti denti da latte, che cadono verso i 6-7 mesi." },
  // https://en.wikipedia.org/wiki/Dog · https://www.akc.org/expert-advice/health/how-many-teeth-do-dogs-have/
  { id: "146ywvk", c: "natura", d: "Quanti cromosomi ha uno scimpanzé in ogni cellula del corpo?", r: 48, m: 250, u: "cromosomi", x: "Gli esseri umani ne hanno 46: lo stesso numero dello scimpanzé (48) lo ha anche la patata!" },
  // https://en.wikipedia.org/wiki/List_of_organisms_by_chromosome_count · https://www.thetech.org/ask-a-geneticist/ask257
  { id: "vdb8pi", c: "natura", d: "Quanti cromosomi ha un cane in ogni cellula del corpo?", r: 78, m: 1000, u: "cromosomi", x: "Sono 39 coppie, e tutte le razze, dal chihuahua all'alano, ne hanno lo stesso numero." },
  // https://www.akc.org/expert-advice/dog-breeding/genetics-for-dog-breeders/ · https://pmc.ncbi.nlm.nih.gov/articles/PMC2564286
  { id: "1qx7fy8", c: "scienza", d: "Quanti fusi orari ha la Russia?", r: 11, m: 25, u: "fusi orari", x: "Vanno da UTC+2 a UTC+12: quando a Kaliningrad è mattina, in Kamčatka è già sera." },
  // https://en.wikipedia.org/wiki/Time_in_Russia · https://www.timeanddate.com/time/zone/russia
  { id: "1vowl36", c: "scienza", d: "Con quanti Paesi confina via terra la Russia (compresa l'exclave di Kaliningrad)?", r: 14, m: 30, u: "Paesi", x: "Lituania e Polonia confinano con la Russia solo grazie a Kaliningrad." },
  // https://en.wikipedia.org/wiki/Russia · https://www.treccani.it/enciclopedia/russia/
  { id: "1q8wn7i", c: "italia", d: "Quanti km è lungo il fiume Po, il più lungo fiume italiano?", r: 652, m: 10000, u: "km", x: "Attraversa 4 regioni e sfocia nell'Adriatico con un delta a sei rami." },
  // https://www.treccani.it/enciclopedia/po/ · https://it.wikipedia.org/wiki/Po
  { id: "18z5xs7", c: "scienza", d: "Quanti km è lunga la galleria ferroviaria di base del San Gottardo, in Svizzera?", r: 57, m: 1000, u: "km", x: "È stata inaugurata il 1° giugno 2016." },
  // https://www.treccani.it/enciclopedia/san-gottardo/ · https://en.wikipedia.org/wiki/Gotthard_Base_Tunnel
  { id: "49wdd1", c: "italia", d: "Quanti gradini bisogna salire per arrivare in cima alla Torre degli Asinelli di Bologna?", r: 498, m: 6000, u: "gradini", x: "La torre è alta circa 97 metri e pende di oltre due metri da un lato." },
  // https://it.wikipedia.org/wiki/Torre_degli_Asinelli · https://www.bolognawelcome.com/en/places/towers-historic-buildings/asinelli-tower-and-garisenda-tower
  { id: "1j8wwcq", c: "italia", d: "Quanti metri è lungo il traforo del Monte Bianco, tra Italia e Francia?", r: 11611, m: 100000, u: "metri", x: "3.960 metri sono in Italia e 7.640 in Francia." },
  // https://it.wikipedia.org/wiki/Traforo_del_Monte_Bianco · https://www.lautomobile.aci.it/classiche/traforo-monte-bianco-60-anni/
  { id: "eo131e", c: "arte", d: "Quante colonne di granito ci sono nel portico d'ingresso del Pantheon di Roma?", r: 16, m: 50, u: "colonne", x: "Otto sono di granito grigio e otto di granito rosa." },
  // https://it.wikipedia.org/wiki/Pantheon_(Roma) · https://www.treccani.it/enciclopedia/pantheon_(Enciclopedia-Italiana)/
  { id: "1nmnwx9", c: "arte", d: "Quanti gradini ha la scala a chiocciola nascosta dentro la Colonna Traiana a Roma?", r: 185, m: 1000, u: "gradini", x: "Il fregio che gira intorno alla colonna è lungo quasi 200 metri." },
  // https://it.wikipedia.org/wiki/Colonna_Traiana · https://colosseo.it/area/colonna-traiana/
  { id: "uwsrxg", c: "arte", d: "Quanti centimetri è larga l'Ultima Cena di Leonardo, a Milano?", r: 880, m: 20000, u: "centimetri", x: "Alta 460 centimetri, copre un'intera parete del refettorio." },
  // https://it.wikipedia.org/wiki/Ultima_Cena_(Leonardo) · https://www.arte.it/leonardo/loc/ultima-cena-211
  { id: "1t34791", c: "italia", d: "Quante contrade ci sono a Siena, quelle che sfidano nel Palio?", r: 17, m: 200, u: "contrade", x: "A ogni Palio ne corrono solo 10, estratte a sorte, per tre giri di piazza." },
  // https://it.wikipedia.org/wiki/Palio_di_Siena · https://www.ilpost.it/2023/07/02/palio-di-siena-gara-regole-guida/
  { id: "1hqgcxw", c: "italia", d: "Quanti chilometri è lungo il Grande Raccordo Anulare, il grande anello intorno a Roma?", r: 68, m: 500, u: "km", x: "Ha circa 42 uscite ed è un anello chiuso: si può girare all'infinito." },
  // https://it.wikipedia.org/wiki/Grande_Raccordo_Anulare · https://www.telepass.com/it/privati/servizi/telepedaggio/grande-raccordo-anulare-a90
  { id: "1a5zmg2", c: "italia", d: "Quanti metri è alta la Cascata delle Marmore, in Umbria?", r: 165, m: 2000, u: "metri", x: "L'acqua cade in tre salti: il fiume Velino si getta nel Nera." },
  // https://it.wikipedia.org/wiki/Cascata_delle_Marmore · https://turismo.comune.terni.it/en/must-see/marmore-falls
  { id: "10mp77s", c: "italia", d: "Quanti tornanti ha la strada del Passo dello Stelvio dal lato di Prato allo Stelvio (Alto Adige)?", r: 48, m: 400, u: "tornanti", x: "In cima il passo è a 2.757 metri di quota; da Bormio a Prato la strada è lunga 49 km." },
  // https://it.wikipedia.org/wiki/Passo_dello_Stelvio · https://www.suedtirol.info/it/it/informazioni/mobilita/passi-in-alto-adige/passo-dello-stelvio
  { id: "1a85u8m", c: "italia", d: "Quanti gradini bisogna salire per arrivare in cima al Torrazzo di Cremona?", r: 502, m: 3000, u: "gradini", x: "Il Torrazzo è alto circa 112 metri e non ha l'ascensore." },
  // https://it.wikipedia.org/wiki/Torrazzo_di_Cremona · https://www.museionline.info/lombardia-musei-monumenti/il-torrazzo
  { id: "2ea52f", c: "italia", d: "Quanti binari ha la stazione di Roma Termini?", r: 32, m: 400, u: "binari", x: "È la stazione italiana con più binari." },
  // https://it.wikipedia.org/wiki/Stazione_di_Roma_Termini · https://www.rfi.it/en/stations/roma-termini.html
  { id: "1d366ug", c: "italia", d: "Da quanti pezzi di legno diversi è composta una gondola veneziana?", r: 280, m: 10000, u: "pezzi", x: "Per costruirla si usano otto tipi di legno, ed è lunga circa 11 metri." },
  // https://it.wikipedia.org/wiki/Gondola · https://artsandculture.google.com/story/arts-and-crafts-symbols-of-venice-the-squero-and-the-gondola-comitato-giovani-della-commissione-nazionale-italiana-per-l-unesco/NQUhAh7CFgbMIA?hl=en
  { id: "q3h8lb", c: "arte", d: "Da quanti riquadri di marmo istoriati è fatto il pavimento del Duomo di Siena?", r: 56, m: 500, u: "riquadri", x: "Il pavimento copre circa 1.300 metri quadrati e di solito è coperto per proteggerlo." },
  // https://en.wikipedia.org/wiki/Siena_Cathedral · https://www.italia.it/it/toscana/siena/chiese-luoghi-di-culto/pavimento-del-duomo-di-siena
  { id: "1gxwf6i", c: "arte", d: "Quante colonne ha il colonnato che abbraccia piazza San Pietro, a Roma?", r: 284, m: 1000, u: "colonne", x: "Ci sono anche 88 pilastri, e sopra il colonnato stanno circa 140 statue di santi." },
  // https://it.wikipedia.org/wiki/Piazza_San_Pietro · https://www.vatican.va/content/vatican/en/ra/colonnato-statue-santi.html
  { id: "1pgim78", c: "italia", d: "Quanti metri è lungo il Ponte della Libertà, che collega Venezia alla terraferma?", r: 3850, m: 100000, u: "metri", x: "Accanto alla strada corre anche il ponte della ferrovia." },
  // https://it.wikipedia.org/wiki/Ponte_della_Libert%C3%A0_(Venezia) · https://www.italia.it/it/veneto/venezia/ponte-della-liberta
  { id: "i1u8d5", c: "italia", d: "Quanti metri è lunga la pista dell'autodromo di Monza, quella usata per il Gran Premio d'Italia?", r: 5793, m: 25000, u: "metri", x: "Ha 11 curve e ospita il Gran Premio d'Italia di Formula 1." },
  // https://it.wikipedia.org/wiki/Autodromo_nazionale_di_Monza · https://www.formula1.com/en/information/italy-autodromo-nazionalemonza.FiJN1jnQlRLeHqOxIt13m
  { id: "eqmxm", c: "italia", d: "In quanti spicchi (settori) è divisa la conchiglia di Piazza del Campo a Siena?", r: 9, m: 200, u: "spicchi", x: "Rappresentano i Nove, i governatori che comandavano Siena alla fine del Duecento." },
  // https://it.wikipedia.org/wiki/Piazza_del_Campo · https://www.visittuscany.com/it/attrazioni/piazza-del-campo-siena/
  { id: "2qmffq", c: "arte", d: "Quante guglie ci sono sul Duomo di Milano?", r: 135, m: 4000, u: "guglie", x: "Sono così tante che esiste una campagna per «adottarne» una e scrivere il proprio nome." },
  // https://en.wikipedia.org/wiki/Milan_Cathedral · https://www.assolombarda.it/media/comunicati-stampa/assolombarda-adotta-una-guglia-del-duomo-di-milano
  { id: "5mf7j2", c: "italia", d: "Quanti giocatori (calcianti) ci sono in ogni squadra del Calcio Storico Fiorentino?", r: 27, m: 50, u: "giocatori", x: "La partita dura 50 minuti, senza sostituzioni, su un campo di sabbia." },
  // https://it.wikipedia.org/wiki/Calcio_storico_fiorentino · https://www.visittuscany.com/en/topevents/calcio-storico-fiorentino/
  { id: "zvwol9", c: "italia", d: "Quanti gradini ci sono in tutto dentro la Lanterna, il faro di Genova (anche quelli chiusi ai visitatori)?", r: 365, m: 3000, u: "gradini", x: "Ai visitatori ne sono aperti 172, fino alla prima terrazza. La torre è alta 77 metri." },
  // https://it.wikipedia.org/wiki/Lanterna_di_Genova · https://www.italia.it/it/liguria/genova/lanterna-di-genova
  { id: "1rz5loo", c: "italia", d: "Quanti metri è profondo al massimo il lago di Garda?", r: 346, m: 2500, u: "metri", x: "È il lago più grande d'Italia: copre circa 370 chilometri quadrati." },
  // https://it.wikipedia.org/wiki/Lago_di_Garda · https://www.gardatrentino.it/en/discover/fun-facts
  { id: "11pwi6v", c: "italia", d: "Quanti metri è alta la Cima Grande di Lavaredo, la più alta delle tre celebri cime delle Dolomiti?", r: 2999, m: 60000, u: "metri", x: "Per un solo metro non arriva ai 3.000: è la più alta delle Tre Cime." },
  // https://en.wikipedia.org/wiki/Tre_Cime_di_Lavaredo · https://www.italia.it/it/alto-adige/3-cime-lavaredo
  { id: "mkanrp", c: "scienza", d: "Quanti km all'ora faceva al massimo la prima Vespa, quella da 98 cc presentata nel 1946?", r: 60, m: 150, u: "km/h", x: "Fu presentata al pubblico nell'aprile 1946; la versione per l'estero da 125 cc arrivava a 70 km/h." },
  // https://www.museopiaggio.it/en/models/1-vespa/3-98-mp6 · https://en.ilsole24ore.com/art/vespa-98-1946-AIW2exXC
  { id: "lz6hke", c: "spettacolo", d: "Quanti pezzi ha il set LEGO del Titanic (lungo oltre un metro)?", r: 9090, m: 100000, u: "pezzi", x: "Una volta costruito il modello è lungo 135 cm." },
  // https://it.wikipedia.org/wiki/Lego · https://brickset.com/sets/10294-1/Titanic
  { id: "1y0avbs", c: "spettacolo", d: "Quanti pezzi ha il set LEGO del Colosseo di Roma?", r: 9036, m: 200000, u: "pezzi", x: "Quando uscì, nel 2020, era il set LEGO più grande mai fatto." },
  // https://it.wikipedia.org/wiki/Lego · https://brickset.com/sets/10276-1/Colosseum
  { id: "1clwb1v", c: "spettacolo", d: "Quanti pezzi ha il set LEGO della Torre Eiffel uscito nel 2022 (alto circa un metro e mezzo)?", r: 10001, m: 100000, u: "pezzi", x: "Il modello è alto 149 cm." },
  // https://en.wikipedia.org/wiki/Lego_Icons · https://brickset.com/sets/10307-1/Eiffel-Tower
  { id: "c32u82", c: "spettacolo", d: "Quante mosse servono come minimo per spostare 10 dischi nella Torre di Hanoi?", r: 1023, m: 20000, u: "mosse", x: "Con 3 soli dischi bastano 7 mosse: ogni disco in più raddoppia le mosse e ne aggiunge una." },
  // https://en.wikipedia.org/wiki/Tower_of_Hanoi · https://mathworld.wolfram.com/TowerofHanoi.html
  { id: "16yojti", c: "spettacolo", d: "Quante caselle ha il tabellone di Scarabeo (contando tutte quelle della griglia)?", r: 289, m: 1000, u: "caselle", x: "È una griglia quadrata di 17 caselle per lato." },
  // https://it.wikipedia.org/wiki/Scarabeo_(gioco) · https://www.pinkblog.it/2017/05/08/scarabeo-il-gioco-regole-prezzo-e-parole-ammesse
  { id: "1xsiy4r", c: "spettacolo", d: "Quante tessere di paesaggio ci sono nella scatola base di Carcassonne?", r: 72, m: 2000, u: "tessere", x: "Ogni giocatore usa dei piccoli omini di legno chiamati meeple: ce ne sono 40 nella scatola." },
  // https://en.wikipedia.org/wiki/Carcassonne_(board_game) · https://zmangames.com/en/games/carcassonne/
  { id: "1d72gx3", c: "spettacolo", d: "Quante carte tonde ci sono in un mazzo di Dobble?", r: 55, m: 250, u: "carte", x: "Due carte qualsiasi hanno sempre un solo simbolo in comune." },
  // https://it.wikipedia.org/wiki/Dobble · https://www.asmodee.it/giochi/dobble
  { id: "1wiagk1", c: "storia", d: "Quanti canti ha l'Orlando furioso di Ariosto nella versione definitiva del 1532?", r: 46, m: 1000, u: "canti", x: "La prima edizione, del 1516, ne aveva 40." },
  // https://it.wikipedia.org/wiki/Orlando_furioso · https://www.treccani.it/enciclopedia/orlando-furioso/
  { id: "1mr7wr7", c: "arte", d: "Quante tonnellate di vernice servono per ridipingere tutta la Torre Eiffel (si rifà circa ogni 7 anni)?", r: 60, m: 500, u: "tonnellate", x: "Dal 1889 è stata ridipinta a mano per 19 volte." },
  // https://en.wikipedia.org/wiki/Eiffel_Tower · https://www.france.fr/en/article/9-anecdotes-revealing-all-you-need-to-know-about-the-eiffel-tower/
  { id: "18p0na2", c: "arte", d: "Quanti gradini ci sono nella scala a doppia spirale che porta dentro la Statua della Libertà fino alla corona?", r: 162, m: 4000, u: "gradini", x: "Dalla corona, attraverso 25 finestrelle, si vede il porto di New York." },
  // https://www.nps.gov/stli/planyourvisit/visit-the-crown.htm · https://www.nationalgeographic.com/travel/article/everything-to-know-about-the-statue-of-liberty
  { id: "10t11pt", c: "arte", d: "Quante finestre ci sono nella corona della Statua della Libertà?", r: 25, m: 200, u: "finestre", x: "Da lì i visitatori guardano il porto di New York e lo skyline di Manhattan." },
  // https://www.nps.gov/stli/planyourvisit/visit-the-crown.htm · https://www.nationalgeographic.com/travel/article/everything-to-know-about-the-statue-of-liberty
  { id: "1tiy01", c: "record", d: "Quante finestre ha l'Empire State Building di New York?", r: 6514, m: 200000, u: "finestre", x: "Per la facciata furono usati circa dieci milioni di mattoni." },
  // https://en.wikipedia.org/wiki/Empire_State_Building · https://www.esbnyc.com/about/facts-figures
  { id: "cp7lrz", c: "record", d: "Quanto è alto l'Atomium di Bruxelles, la struttura fatta di nove sfere d'acciaio?", r: 102, m: 750, u: "metri", x: "Ogni sfera ha un diametro di 18 metri." },
  // https://en.wikipedia.org/wiki/Atomium · https://atomium.be/the_atomium_in_figures
  { id: "7pplp0", c: "arte", d: "Quante piastrelle di ceramica coprono il tetto dell'Opera House di Sydney?", r: 1056006, m: 20000000, u: "piastrelle", x: "Sono state fabbricate in Svezia, in due colori: bianco lucido e crema opaco." },
  // https://en.wikipedia.org/wiki/Sydney_Opera_House · https://www.sydneyoperahouse.com/our-story/the-spherical-solution
  { id: "3uyt9m", c: "arte", d: "Quanti metri è lunga la Galleria degli Specchi della Reggia di Versailles?", r: 73, m: 500, u: "metri", x: "Le sue grandi finestre, 17, si aprono sul parco." },
  // https://en.wikipedia.org/wiki/Hall_of_Mirrors_(Palace_of_Versailles) · https://www.france.fr/en/article/5-keys-to-understanding-the-palace-of-versailles/
  { id: "1g45c0t", c: "storia", d: "Quanti chilometri è lungo il Vallo di Adriano, il muro romano costruito nel nord dell'Inghilterra?", r: 117, m: 4000, u: "km", x: "I Romani lo misuravano in 80 miglia romane." },
  // https://en.wikipedia.org/wiki/Hadrian%27s_Wall · https://www.english-heritage.org.uk/faqs-hadrians-wall/
  { id: "1rpqbst", c: "record", d: "Quanti giorni ci sono voluti per costruire la struttura dell'Empire State Building, dall'inizio dei lavori?", r: 410, m: 10000, u: "giorni", x: "Fu finito 12 giorni prima del previsto." },
  // https://en.wikipedia.org/wiki/Empire_State_Building · https://www.esbnyc.com/about/facts-figures
  { id: "lswz9l", c: "storia", d: "Quante buche (le «Aubrey Holes») furono scavate in cerchio nella prima fase di Stonehenge?", r: 56, m: 500, u: "buche", x: "Ogni buca misurava circa un metro di diametro." },
  // https://en.wikipedia.org/wiki/Stonehenge · https://www.english-heritage.org.uk/visit/places/stonehenge/history-and-stories/history/description/
  { id: "1n1miyi", c: "natura", d: "Quanti chili pesa il cuore di una giraffa adulta?", r: 11, m: 200, u: "kg", x: "È lungo circa 60 cm e deve spingere il sangue fino alla testa, a quasi due metri sopra di lui." },
  // https://animals.sandiegozoo.org/animals/giraffe · https://en.wikipedia.org/wiki/Giraffe
  { id: "h9mgoy", c: "natura", d: "Quanti metri cubi di legno contiene il tronco di General Sherman, la sequoia gigante della California?", r: 1487, m: 40000, u: "metri cubi", x: "Il tronco pesa circa 1.400 tonnellate ed è considerato il più voluminoso albero vivo al mondo." },
  // https://www.nps.gov/seki/learn/nature/sherman.htm · https://en.wikipedia.org/wiki/General_Sherman_(tree)
  { id: "1nlihk5", c: "spazio", d: "Quanti giorni in tutto ha passato nello spazio l'astronauta italiano Paolo Nespoli, in tre missioni?", r: 313, m: 2500, u: "giorni", x: "Nella missione del 2017 è rimasto 139 giorni sulla Stazione Spaziale Internazionale." },
  // https://it.wikipedia.org/wiki/Paolo_Nespoli · https://www.esa.int/Space_in_Member_States/Italy/Paolo_Nespoli
  { id: "1gfkrtu", c: "spazio", d: "Quanti giorni è rimasta sulla Stazione Spaziale Samantha Cristoforetti nella sua prima missione (2014-2015)?", r: 199, m: 3000, u: "giorni", x: "Fu il volo più lungo di una donna fino ad allora: ci vollero 199 giorni e 16 ore." },
  // https://it.wikipedia.org/wiki/Samantha_Cristoforetti · https://esa.int/Science_Exploration/Human_and_Robotic_Exploration/Futura/Futura_key_dates_and_facts
  { id: "1rpknyf", c: "spazio", d: "Quanti metri misura il diametro dell'antenna del Sardinia Radio Telescope, vicino a Cagliari?", r: 64, m: 2000, u: "metri", x: "Pesa circa 3.000 tonnellate e ha 1.008 pannelli di alluminio che si muovono per mettere a fuoco." },
  // https://it.wikipedia.org/wiki/Sardinia_Radio_Telescope · https://www.media.inaf.it/2012/08/09/prima-luce-per-srt/
  { id: "1apc950", c: "spazio", d: "Quante finestre ha la Cupola della Stazione Spaziale, costruita a Torino, da cui si guarda la Terra?", r: 7, m: 50, u: "finestre", x: "Quella in alto è larga 80 cm, la più grande mai portata nello spazio." },
  // https://en.wikipedia.org/wiki/Cupola_(ISS_module) · https://www.esa.int/Our_Activities/Human_and_Robotic_Exploration/Node-3_Cupola/Cupola
  { id: "lnv26i", c: "spazio", d: "Quanti metri era alto il razzo Saturn V che portò gli astronauti sulla Luna, con la capsula in cima?", r: 111, m: 2000, u: "metri", x: "Ha volato 13 volte in tutto, tra il 1967 e il 1973." },
  // https://en.wikipedia.org/wiki/Saturn_V · https://www.nasa.gov/learning-resources/what-was-the-saturn-v
  { id: "1hnhuqi", c: "spazio", d: "Quante missioni in tutto hanno fatto gli Space Shuttle americani, dal 1981 al 2011?", r: 135, m: 4000, u: "missioni", x: "Gli Shuttle costruiti e volati furono cinque: Columbia, Challenger, Discovery, Atlantis, Endeavour." },
  // https://en.wikipedia.org/wiki/Space_Shuttle · https://www.nasa.gov/space-shuttle/
  { id: "1o2w58l", c: "spazio", d: "Da quanti pezzi esagonali è fatto lo specchio principale del telescopio spaziale James Webb?", r: 18, m: 1000, u: "pezzi", x: "Ogni pezzo è largo 1,32 metri e si ripiega per entrare nel razzo." },
  // https://en.wikipedia.org/wiki/James_Webb_Space_Telescope · https://science.nasa.gov/mission/webb/webbs-mirrors/
  { id: "rrxo9l", c: "record", d: "Quanti metri è lungo un treno Frecciarossa 1000, con le sue 8 carrozze?", r: 202, m: 1500, u: "metri", x: "Nei test ha toccato i 400 km/h, ma in servizio in Italia va al massimo a 300." },
  // https://it.wikipedia.org/wiki/Frecciarossa_1000 · https://www.trenitalia.com/en/connections/frecciarossa-1000.html
  { id: "1odvfep", c: "spazio", d: "Quanti giorni terrestri dura un giorno su Venere, cioè un giro completo su se stesso?", r: 243, m: 1500, u: "giorni", x: "Venere gira così piano che il suo giorno dura più del suo anno, che è di 225 giorni." },
  // https://science.nasa.gov/venus/venus-facts/ · https://en.wikipedia.org/wiki/Venus
  { id: "1racme7", c: "spazio", d: "Quanti giorni terrestri passano su Mercurio da un'alba alla successiva?", r: 176, m: 6000, u: "giorni", x: "Un anno di Mercurio dura solo 88 giorni: in un giorno ne passano due!" },
  // https://science.nasa.gov/mercury/facts/ · https://en.wikipedia.org/wiki/Mercury_(planet)
  { id: "l1vy2h", c: "spazio", d: "Quanti anni terrestri impiega Nettuno a fare un giro completo intorno al Sole?", r: 165, m: 4000, u: "anni", x: "Solo una sonda l'ha visitato: la Voyager 2, nel 1989." },
  // https://science.nasa.gov/neptune/neptune-facts/ · https://en.wikipedia.org/wiki/Neptune
  { id: "15zmymn", c: "spazio", d: "Quanti minuti durò il primo volo nello spazio di un essere umano, quello di Yuri Gagarin nel 1961?", r: 108, m: 3000, u: "minuti", x: "In quel tempo Gagarin fece un solo giro intorno alla Terra." },
  // https://en.wikipedia.org/wiki/Yuri_Gagarin · https://science.nasa.gov/resource/yuri-gagarin-first-human-in-space/
  { id: "18fhv7s", c: "spazio", d: "Quanti centimetri misurava il diametro di Sputnik 1, il primo satellite artificiale, grande come una palla da spiaggia?", r: 58, m: 500, u: "centimetri", x: "Pesava 83,6 kg e per tre settimane mandò dallo spazio il suo «bip bip»." },
  // https://en.wikipedia.org/wiki/Sputnik_1 · https://www.nasa.gov/history/dawn-of-the-space-age/
  { id: "1w1qomq", c: "spazio", d: "Quanti metri è alto il razzo europeo Vega, costruito in gran parte in Italia?", r: 30, m: 500, u: "metri", x: "Il suo primo lancio è stato nel 2012 dalla Guyana Francese." },
  // https://en.wikipedia.org/wiki/Vega_(rocket) · https://www.esa.int/Enabling_Support/Space_Transportation/Launch_vehicles/Vega
  { id: "x7e1us", c: "scienza", d: "Quanti centimetri cubi (cc) era la cilindrata del motore della Fiat 500 «Nuova» del 1957?", r: 479, m: 10000, u: "cc", x: "Aveva solo 2 cilindri e 13 cavalli: eppure ha fatto muovere un'Italia intera." },
  // https://en.wikipedia.org/wiki/Fiat_500 · https://www.heritagehubitaly.com/en-uk/heritage/stories/fiat-500-n
  { id: "1louz6q", c: "record", d: "Quante ali aveva il Caproni Ca.60, l'enorme aereo italiano del 1921 pensato per portare 100 passeggeri in America?", r: 9, m: 200, u: "ali", x: "Aveva anche 8 motori e volò solo per pochi istanti, nel 1921." },
  // https://it.wikipedia.org/wiki/Caproni_Ca.60 · https://www.geopop.it/transaereo-noviplano-caproni-ca60-progetto-storia-curiosita/
  { id: "e0denh", c: "scienza", d: "Quanti metri è lungo l'anello sotterraneo dell'acceleratore LHC del CERN, vicino a Ginevra?", r: 26659, m: 1000000, u: "metri", x: "Dentro, due fasci di particelle girano quasi alla velocità della luce, a una temperatura più bassa dello spazio." },
  // https://en.wikipedia.org/wiki/Large_Hadron_Collider · https://home.cern/science/accelerators/large-hadron-collider
  { id: "11iijvr", c: "record", d: "Quanti metri è lungo il viadotto di Millau, in Francia, uno dei ponti stradali più alti del mondo?", r: 2460, m: 200000, u: "metri", x: "I suoi piloni sono tra i più alti mai costruiti: il più alto è 245 metri." },
  // https://en.wikipedia.org/wiki/Millau_Viaduct · https://www.leviaducdemillau.com/sites/viaducdemillau/accueil-viaduc-de-millau/le-viaduc/les-chiffres-cles.html
  { id: "s3azre", c: "record", d: "Quanti passeggeri al massimo può trasportare un Airbus A380, se tutti i posti sono in classe economica?", r: 853, m: 5000, u: "passeggeri", x: "Normalmente ne porta circa 525, perché ci sono posti più grandi in business e prima classe." },
  // https://en.wikipedia.org/wiki/Airbus_A380 · https://www.airbus.com/en/products-services/commercial-aircraft/passenger-aircraft/a380
  { id: "cole8s", c: "record", d: "Quante cabine (capsule) ha la ruota panoramica London Eye di Londra?", r: 32, m: 300, u: "cabine", x: "Ce n'è una per ognuno dei 32 quartieri di Londra, ma sono numerate da 1 a 33: manca il 13." },
  // https://en.wikipedia.org/wiki/London_Eye · https://www.londoneye.com/about-us/history/
  { id: "k1t65i", c: "record", d: "Quanti metri è alta la Tokyo Skytree, la torre più alta del Giappone?", r: 634, m: 20000, u: "metri", x: "Il numero si può leggere «Musashi», un antico nome della regione di Tokyo." },
  // https://en.wikipedia.org/wiki/Tokyo_Skytree · https://en.tokyo-skytree.jp/about/
  { id: "3vu9yt", c: "spazio", d: "Quanti metri è lunga la Stazione Spaziale Internazionale da un'estremità all'altra?", r: 109, m: 1000, u: "metri", x: "Fa circa 16 giri della Terra al giorno." },
  // https://en.wikipedia.org/wiki/International_Space_Station · https://www.nasa.gov/international-space-station/space-station-facts-and-figures/
  { id: "19mrmsu", c: "spazio", d: "In quante lingue ci sono saluti registrati sul Golden Record, il disco d'oro lanciato con le sonde Voyager?", r: 55, m: 1000, u: "lingue", x: "Il disco è largo 30 cm e ha anche suoni della Terra e musiche di tutto il mondo." },
  // https://en.wikipedia.org/wiki/Voyager_Golden_Record · https://science.nasa.gov/mission/voyager/voyager-golden-record-overview
  { id: "1pl9rkz", c: "record", d: "Quante paratoie mobili ha il MOSE, la grande barriera che protegge Venezia dall'acqua alta?", r: 78, m: 2000, u: "paratoie", x: "Sono divise in quattro file nelle tre bocche della laguna: Lido (due file), Malamocco e Chioggia." },
  // https://it.wikipedia.org/wiki/MOSE · https://www.mosevenezia.eu/
  { id: "1ns74zm", c: "record", d: "Quanti binari ha la Stazione Centrale di Milano?", r: 24, m: 100, u: "binari", x: "La facciata è larga circa 200 metri e ci passano più di 300.000 persone al giorno." },
  // https://it.wikipedia.org/wiki/Stazione_di_Milano_Centrale · https://www.rfi.it/it/stazioni/milano-centrale.html
  { id: "1syn2of", c: "scienza", d: "Quanti metri di roccia ci sono sopra i Laboratori del Gran Sasso, dove si studiano le particelle?", r: 1400, m: 10000, u: "metri", x: "La montagna fa da scudo e riduce i raggi cosmici di circa un milione di volte." },
  // https://it.wikipedia.org/wiki/Laboratori_nazionali_del_Gran_Sasso · https://www.lngs.infn.it/it/descrizione-generale/
  { id: "1x0k5zg", c: "spazio", d: "Quanti chili pesa sulla Terra il rover Curiosity, che gira su Marte dal 2012?", r: 899, m: 10000, u: "kg", x: "Su Marte, dove la gravità è più debole, pesa solo 337 kg." },
  // https://en.wikipedia.org/wiki/Curiosity_(rover) · https://science.nasa.gov/mission/msl-curiosity/
  { id: "k1muum", c: "scienza", d: "Quanti brevetti americani ha ottenuto in tutta la vita l'inventore Thomas Edison?", r: 1093, m: 20000, u: "brevetti", x: "Nessun altro inventore ha mai raggiunto questo numero di brevetti americani." },
  // https://en.wikipedia.org/wiki/Thomas_Edison · https://edison.rutgers.edu/life-of-edison/biography
  { id: "zfre7d", c: "spazio", d: "Quanti chili pesava Philae, il piccolo robot europeo che nel 2014 è atterrato su una cometa e aveva un trapano italiano?", r: 100, m: 2000, u: "kg", x: "Ha toccato la cometa dopo un viaggio di 10 anni e ha trasmesso per circa 64 ore." },
  // https://en.wikipedia.org/wiki/Philae_(spacecraft) · https://www.esa.int/Science_Exploration/Space_Science/Rosetta/Rosetta_factsheet
  { id: "1v0f3za", c: "sport", d: "Quanti gol ha segnato Maradona con il Napoli in Serie A, in tutta la sua carriera?", r: 81, m: 2000, u: "gol", x: "Ne fece 81 in 188 partite di campionato; con la Coppa Italia e le coppe europee arrivò a 115 reti." },
  // https://sport.sky.it/calcio/serie-a/napoli-classifica-marcatori-storia-serie-a · https://www.napolike.it/diego-armando-maradona-dio-calcio-regno-napoli
  { id: "mgrmvk", c: "sport", d: "Quanti gol ha segnato Francesco Totti in Serie A, sempre con la maglia della Roma?", r: 250, m: 1000, u: "gol", x: "È il secondo marcatore di sempre in Serie A, dietro a Silvio Piola. Ha giocato 619 partite di campionato." },
  // https://it.wikipedia.org/wiki/Francesco_Totti · https://www.asroma.com/en/news/43507/social-reaction-to-francesco-tottis-250th-serie-a-goal
  { id: "1ym68ji", c: "sport", d: "Quante partite di Serie A ha giocato Paolo Maldini, sempre con il Milan?", r: 647, m: 2500, u: "partite", x: "Ha giocato nel Milan dal 1984 al 2009; con tutte le competizioni sono 902 presenze." },
  // https://it.wikipedia.org/wiki/Paolo_Maldini · https://rsssf.org/players/ital-seriea-matches.html
  { id: "u8z515", c: "sport", d: "Quante gare di Gran Premio ha vinto in carriera Valentino Rossi, tra 125, 250 e MotoGP?", r: 115, m: 500, u: "vittorie", x: "Ne ha vinte 12 in 125, 14 in 250 e 89 nella classe regina, con 9 titoli mondiali." },
  // https://en.wikipedia.org/wiki/Valentino_Rossi · https://www.moto.it/MotoGP/motogp-valentino-rossi-non-smette-storia-e-numeri-di-una-leggenda.html
  { id: "1eyw6gl", c: "sport", d: "Quanti titoli ATP in singolare ha vinto in carriera Roger Federer?", r: 103, m: 2000, u: "titoli", x: "Solo Jimmy Connors ne ha vinti di più (109). Federer ha vinto 1.251 partite." },
  // https://en.wikipedia.org/wiki/Roger_Federer · https://www.atptour.com/en/players/roger-federer/f324/bio
  { id: "1o6q6wt", c: "sport", d: "Quanti gol ha segnato Gigi Riva con la maglia della Nazionale italiana?", r: 35, m: 500, u: "gol", x: "Li ha segnati in 42 partite: è ancora il miglior marcatore azzurro di sempre." },
  // https://en.wikipedia.org/wiki/Gigi_Riva · https://www.ilpost.it/2023/10/18/record-gol-nazionale-gigi-riva/
  { id: "1hhmj9s", c: "sport", d: "Quanti chilometri era lungo in totale il primo Giro d'Italia, corso a tappe nel mese di maggio del 1909?", r: 2447, m: 200000, u: "km", x: "Era diviso in 8 tappe: la più lunga ne misurava 397. Arrivarono al traguardo solo 49 corridori." },
  // https://en.wikipedia.org/wiki/1909_Giro_d%27Italia · https://archivio.giroditalia.it/eng/editions/1909-1922/
  { id: "ezrui6", c: "sport", d: "Quante medaglie in totale ha vinto l'Italia alle Olimpiadi di Tokyo, disputate nell'estate 2021?", r: 40, m: 250, u: "medaglie", x: "Erano 10 ori, 10 argenti e 20 bronzi: il record dell'Italia, che aveva fatto 36 a Los Angeles 1932 e a Roma 1960." },
  // https://en.wikipedia.org/wiki/Italy_at_the_2020_Summer_Olympics · https://tokyo2020.coni.it/en/news-en/2218-malagò-celebrates-the-best-olympics-ever-we-have-made-the-country-happy-thank-you-all.html
  { id: "1u62bt", c: "sport", d: "Quante volte Pippo Baudo ha condotto il Festival di Sanremo, record assoluto tra i presentatori?", r: 13, m: 50, u: "volte", x: "Lo ha condotto dal 1968 al 2008. Al secondo posto c'è Mike Bongiorno con 11 edizioni." },
  // https://tg24.sky.it/spettacolo/musica/approfondimenti/festival-sanremo-conduttori-classifica · https://www.sorrisi.com/musica/sanremo/pippo-baudo-i-momenti-piu-folli-e-sorprendenti-dei-suoi-13-festival-di-sanremo/
  { id: "vurhft", c: "spettacolo", d: "Quanti episodi in tutto ha avuto la serie televisiva Il commissario Montalbano, andata in onda dal 1999 al 2021?", r: 37, m: 500, u: "episodi", x: "Il primo, Il ladro di merendine, andò in onda su Rai 2 il 6 maggio 1999." },
  // https://it.wikipedia.org/wiki/Il_commissario_Montalbano · https://tg24.sky.it/spettacolo/serie-tv/2025/12/30/il-commissario-montalbano-episodi-stop
  { id: "1e80am3", c: "spettacolo", d: "Quanti episodi in tutto ha avuto la serie televisiva Friends, trasmessa dal 1994 al 2004?", r: 236, m: 10000, u: "episodi", x: "Le stagioni erano 10: la decima ne aveva solo 18, le altre 24 o 25." },
  // https://en.wikipedia.org/wiki/Friends · https://movieplayer.it/serietv/friends_1/
  { id: "1a55edl", c: "sport", d: "Quanti punti ha segnato in carriera nella NBA, in stagione regolare, Kareem Abdul-Jabbar?", r: 38387, m: 500000, u: "punti", x: "Li ha segnati in 20 stagioni e 1.560 partite, tra Milwaukee Bucks e Los Angeles Lakers." },
  // https://www.nba.com/news/legendary-moments-kareem-abdul-jabbar-passes-wilt-chamberlain · https://www.basketball-reference.com/players/a/abdulka01.html
  { id: "voxfmu", c: "sport", d: "Quanti punti (gol più assist) ha totalizzato in carriera nella NHL, l'hockey su ghiaccio, Wayne Gretzky?", r: 2857, m: 200000, u: "punti", x: "Sono 894 gol e 1.963 assist in 1.487 partite: più di chiunque altro, anche contando solo gli assist." },
  // https://www.hockey-reference.com/players/g/gretzwa01.html · https://www.guinnessworldrecords.com/world-records/most-points-scored-in-an-nhl-career
  { id: "afgc5x", c: "spettacolo", d: "Quante storie in tutto, racconti e romanzi, ha scritto Conan Doyle su Sherlock Holmes (il canone)?", r: 60, m: 2000, u: "storie", x: "Sono 56 racconti e 4 romanzi, pubblicati tra il 1887 e il 1927." },
  // https://en.wikipedia.org/wiki/Canon_of_Sherlock_Holmes · https://www.penguin.co.uk/articles/2017/where-to-start-sherlock-holmes.html
  { id: "1y2ihhy", c: "storia", d: "Quante arcate ha il primo piano dell'anfiteatro del Colosseo, a livello della strada?", r: 80, m: 1000, u: "arcate", x: "Le arcate del piano terra erano ingressi: 76 per il pubblico e 4 per imperatore, autorità e protagonisti." },
  // https://turismoroma.it/it/luoghi/lanfiteatro-flavio-colosseo · https://en.wikipedia.org/wiki/Colosseum
  { id: "1ic4o2j", c: "storia", d: "Quanti centimetri è alto il quadro della Gioconda di Leonardo, esposto al Louvre?", r: 77, m: 500, u: "cm", x: "È largo 53 cm ed è dipinto su una tavola di legno di pioppo: più piccolo di quanto si pensi." },
  // https://artsandculture.google.com/asset/uQGZ28lYUJ3OGw?hl=en · https://www.studenti.it/gioconda_leonardo_da_vinci.html
  { id: "1tpnlhm", c: "spettacolo", d: "Quanti biglietti sono stati emessi per il concerto Modena Park 2017 di Vasco Rossi (compresi circa 5.000 gratuiti)?", r: 225173, m: 1000000, u: "biglietti", x: "Fu un record per un concerto di un singolo artista in Europa, con 40 anni di carriera di Vasco in una sera." },
  // https://en.wikipedia.org/wiki/Modena_Park_2017 · https://tg24.sky.it/spettacolo/musica/2020/07/01/vasco-rossi-concerto-modena-park
  { id: "nhicvf", c: "spettacolo", d: "Quanti episodi ha avuto in tutto la serie anime di Holly e Benji (Captain Tsubasa) del 1983?", r: 128, m: 2000, u: "episodi", x: "In Giappone è andata in onda dal 1983 al 1986, in Italia è diventata un cult dei pomeriggi." },
  // https://en.wikipedia.org/wiki/List_of_Captain_Tsubasa_episodes · https://myanimelist.net/anime/2116
  { id: "qlwj1h", c: "spettacolo", d: "Quanti episodi ha avuto l'anime di Slam Dunk, il cartone sul basket dei primi anni Novanta?", r: 101, m: 4000, u: "episodi", x: "Andò in onda in Giappone dal 1993 al 1996." },
  // https://myanimelist.net/anime/170 · https://en.wikipedia.org/wiki/List_of_Slam_Dunk_episodes
  { id: "kvcigi", c: "storia", d: "Quanti chilometri è lungo il Canale di Suez, tra Porto Said e Suez?", r: 193, m: 2500, u: "km", x: "Collega il Mediterraneo al Mar Rosso: così le navi non devono fare il giro dell'Africa." },
  // https://en.wikipedia.org/wiki/Suez_Canal · http://www.guinnessworldrecords.com/world-records/69075-longest-big-ship-canal
  { id: "7ank45", c: "sport", d: "Quanti gol ha segnato in un solo Mondiale, nel 1958, il francese Just Fontaine?", r: 13, m: 50, u: "gol", x: "Li ha fatti in sole 6 partite e nessuno ha mai eguagliato questo record in una singola edizione." },
  // https://www.fifa.com/en/news/fontaine-s-record-13-goal-haul-2837513 · https://www.guinnessworldrecords.com/world-records/most-goals-in-a-single-football-(soccer)-fifa-world-cup
  { id: "phsy3s", c: "sport", d: "Quante volte la ginnasta Nadia Comaneci ha preso il punteggio perfetto, il 10, alle Olimpiadi di Montréal?", r: 7, m: 100, u: "volte", x: "Il tabellone non era pronto per il 10 e mostrò «1.00»: lei aveva 14 anni." },
  // https://en.wikipedia.org/wiki/Nadia_Com%C4%83neci · https://www.history.com/this-day-in-history/July-18/nadia-comaneci-first-perfect-10-gymnastics-montreal-olympics
  { id: "16spj5l", c: "spettacolo", d: "Quanti episodi ha avuto in tutto l'anime Dragon Ball Z, andato in onda in Giappone dal 1989 al 1996?", r: 291, m: 5000, u: "episodi", x: "Prima c'era stato Dragon Ball con 153 episodi: in tutto fanno più di 440 puntate di Goku." },
  // https://myanimelist.net/anime/813 · https://en.wikipedia.org/wiki/List_of_Dragon_Ball_Z_episodes
  { id: "nqhb5t", c: "sport", d: "Quante presenze ha collezionato in Nazionale italiana il portiere Dino Zoff, campione del mondo nel 1982?", r: 112, m: 2000, u: "presenze", x: "Nel 1982, a 40 anni, fu il capitano più anziano a vincere un Mondiale." },
  // https://en.wikipedia.org/wiki/Dino_Zoff · https://rsssf.org/miscellaneous/zoff-intl.html
  { id: "1910xxx", c: "sport", d: "Quante medaglie in totale ha vinto l'Italia alle Olimpiadi invernali di Milano Cortina 2026?", r: 30, m: 600, u: "medaglie", x: "Sono 10 ori, 6 argenti e 14 bronzi: il record dell'Italia ai Giochi invernali, che aveva 20 medaglie a Lillehammer 1994." },
  // https://www.avvenire.it/agora/sport/una-per-una-tutte-le-30-medaglie-del-record-azzurro-ai-giochi-invernali_104263 · https://tg24.sky.it/sport/approfondimenti/medaglie-italia-olimpiadi-invernali-2026
  { id: "g8exr", c: "sport", d: "Quante medaglie d'oro olimpiche ha vinto in tutto il velocista americano Carl Lewis?", r: 9, m: 200, u: "ori", x: "Le ha vinte in 4 Olimpiadi, dal 1984 al 1996: l'ultima, a 35 anni, nel salto in lungo." },
  // https://www.britannica.com/biography/Carl-Lewis · https://olympics.com/en/athletes/carl-lewis
  { id: "sqy2r1", c: "spettacolo", d: "Quanti premi Oscar ha vinto il film Il Signore degli Anelli: Il ritorno del re, nel 2004?", r: 11, m: 200, u: "Oscar", x: "Era candidato in 11 categorie e le ha vinte tutte: eguagliò il record di Ben-Hur e Titanic." },
  // https://www.oscars.org/oscars/ceremonies/2004/memorable-moments · https://en.wikipedia.org/wiki/The_Lord_of_the_Rings:_The_Return_of_the_King
  { id: "t7lcly", c: "spettacolo", d: "Quanti episodi ha il cartone animato Goldrake (UFO Robot Grendizer)?", r: 74, m: 1500, u: "episodi", x: "Andò in onda in Giappone dal 1975 al 1977; in Italia arrivò nel 1978." },
  // https://it.wikipedia.org/wiki/Goldrake · https://myanimelist.net/anime/1985/UFO_Robo_Grendizer
  { id: "1dklc2m", c: "spettacolo", d: "Quanti episodi ha il cartone animato Heidi del 1974?", r: 52, m: 1000, u: "episodi", x: "Andò in onda in Giappone per tutto il 1974, una puntata a settimana." },
  // https://en.wikipedia.org/wiki/Heidi,_Girl_of_the_Alps · https://myanimelist.net/anime/2225
  { id: "19317o6", c: "spettacolo", d: "Quanti episodi ha il cartone animato Mazinger Z?", r: 92, m: 750, u: "episodi", x: "Andò in onda dal 1972 al 1974 ed è considerato il capostipite dei robot giganti." },
  // https://en.wikipedia.org/wiki/Mazinger_Z · https://myanimelist.net/anime/2253
  { id: "11e90hn", c: "sport", d: "Quante partite ha giocato Javier Zanetti con la maglia dell'Inter, in tutto?", r: 858, m: 5000, u: "partite", x: "È il giocatore con più presenze nella storia dell'Inter." },
  // https://it.wikipedia.org/wiki/Javier_Zanetti · https://www.inter.it/it/club/hall-of-fame/javier-zanetti
  { id: "1tr4yav", c: "spazio", d: "Quanti giorni terrestri dura un anno su Marte?", r: 687, m: 10000, u: "giorni" },
  // https://science.nasa.gov/mars/facts/ · https://en.wikipedia.org/wiki/Mars
  { id: "ptipj5", c: "corpo", d: "Quante ossa ha un solo piede?", r: 26, m: 150, u: "ossa", x: "7 del tarso, 5 metatarsi e 14 falangi." },
  // https://en.wikipedia.org/wiki/Foot · https://www.treccani.it/enciclopedia/piede/
  { id: "1e1egc0", c: "corpo", d: "Quante ossa ci sono in una sola mano (polso compreso)?", r: 27, m: 600, u: "ossa", x: "8 del polso, 5 del palmo e 14 delle dita." },
  // https://en.wikipedia.org/wiki/Hand · https://ncbi.nlm.nih.gov/books/NBK547684
  { id: "1i8l058", c: "arte", d: "Quanti versi ha in tutto la Divina Commedia di Dante?", r: 14233, m: 100000, u: "versi" },
  // https://it.wikipedia.org/wiki/Divina_Commedia · https://rosa.uniroma1.it/rosa03/cognitive_philology/article/download/14861/14360/28707
  { id: "15iytjh", c: "italia", d: "Quanti metri è alta la Mole Antonelliana di Torino?", r: 167, m: 1000, u: "metri" },
  // https://it.wikipedia.org/wiki/Mole_Antonelliana · https://www.museocinema.it/it/mole-antonelliana
  { id: "l0yc0r", c: "sport", d: "Quanti gol ha segnato Miroslav Klose in tutti i Mondiali?", r: 16, m: 150, u: "gol" },
  // https://en.wikipedia.org/wiki/Miroslav_Klose · https://www.guinnessworldrecords.com/world-records/most-fifa-world-cup-finals-goals-by-a-football-(soccer)-player
  { id: "7frs7u", c: "sport", d: "Quanti gol ha segnato Silvio Piola in Serie A, record di sempre?", r: 274, m: 1000, u: "gol", x: "Contando anche la Divisione Nazionale 1945-46 salgono a 290." },
  // https://it.wikipedia.org/wiki/Silvio_Piola · https://www.guinnessworldrecords.com/world-records/478156-most-football-soccer-serie-a-goals-scored-by-a-player
  { id: "1ch252p", c: "sport", d: "Quanti punti fece la Juventus nel campionato 2013-14, record di Serie A?", r: 102, m: 400, u: "punti", x: "Vinse 33 partite, ne pareggiò 3 e ne perse 2." },
  // https://www.juventus.com/it/news/articoli/centodue · https://www.uefa.com/insideuefa/news/newsid=2106586.html
  { id: "1rw9dh3", c: "cibo", d: "Quanti mesi deve stagionare al minimo una forma di Parmigiano Reggiano?", r: 12, m: 50, u: "mesi" },
  // https://it.wikipedia.org/wiki/Parmigiano_Reggiano · https://www.italia.it/it/emilia-romagna/parma/cosa-fare/parmigiano-reggiano
  { id: "12k94ii", c: "spettacolo", d: "Quante carte ha un mazzo di UNO?", r: 108, m: 2000, u: "carte" },
  // https://en.wikipedia.org/wiki/Uno_(card_game) · https://shop.mattel.com/products/uno-retro-dhw43
  { id: "1na0mco", c: "spettacolo", d: "Quante carte ha un mazzo completo di tarocchi?", r: 78, m: 250, u: "carte", x: "22 arcani maggiori più 56 minori." },
  // https://www.britannica.com/topic/tarot · https://www.rsi.ch/cultura/societa/I-Tarocchi--1782186.html
  { id: "v81579", c: "italia", d: "Quanti chilometri quadrati è grande, circa, la Sicilia, la regione italiana più estesa?", r: 25832, m: 500000, u: "km²", x: "Da sola è circa l'8,6% di tutta l'Italia." },
  // https://www.istat.it/it/archivio/156224 · https://it.wikipedia.org/wiki/Regioni_d%27Italia
  { id: "ycx9h2", c: "italia", d: "Quanti chilometri quadrati è grande, circa, il comune di Roma, il più esteso d'Italia?", r: 1287, m: 20000, u: "km²", x: "Da solo è circa lo 0,4% di tutta l'Italia." },
  // https://www.istat.it/comunicato-stampa/la-superficie-dei-comuni-delle-province-e-delle-regioni-italiane-dati-al-9-ottobre-2011/ · https://it.wikipedia.org/wiki/Comuni_d%27Italia_per_superficie
  { id: "bjddlo", c: "italia", d: "Quanti chilometri quadrati è grande, circa, la Valle d'Aosta, la regione più piccola d'Italia?", r: 3260, m: 25000, u: "km²", x: "Starebbe quasi 8 volte dentro la sola Sicilia." },
  // https://www.istat.it/comunicato-stampa/la-superficie-dei-comuni-delle-province-e-delle-regioni-italiane-dati-al-9-ottobre-2011/ · https://it.wikipedia.org/wiki/Regioni_d%27Italia
  { id: "1e23qet", c: "spazio", d: "A che altezza dalla Terra, in chilometri, orbitano circa i satelliti del GPS?", r: 20200, m: 1000000, u: "km", x: "Ogni satellite GPS fa due giri completi della Terra al giorno." },
  // https://www.gps.gov/systems/gps/space · https://en.wikipedia.org/wiki/Global_Positioning_System
  { id: "1o77d5m", c: "natura", d: "Quanti chilometri quadrati copre, circa, il Parco Marino della Grande Barriera Corallina, in Australia?", r: 344400, m: 20000000, u: "km²", x: "È più grande dello stato di Victoria e della Tasmania messi insieme." },
  // https://www.gbrmpa.gov.au/learn/reef-facts · https://en.wikipedia.org/wiki/Great_Barrier_Reef
  { id: "6mhas7", c: "natura", d: "Quanti chilometri è lunga, circa, la dorsale medio-oceanica, la catena di montagne che corre quasi tutta sott'acqua?", r: 65000, m: 1000000, u: "km", x: "È più lunga di una volta e mezza la circonferenza della Terra." },
  // https://oceanexplorer.noaa.gov/?p=1785 · https://www.whoi.edu/ocean-learning-hub/ocean-topics/how-the-ocean-works/seafloor-below/mid-ocean-ridges/
  { id: "14wt48i", c: "spazio", d: "Quanti chilometri misura il diametro di Plutone?", r: 2377, m: 10000, u: "km", x: "Plutone è più piccolo della nostra Luna di quasi 1.100 km." },
  // https://science.nasa.gov/dwarf-planets/pluto/facts · https://technav.ieee.org/topic/pluto/
  { id: "1xfri0j", c: "spazio", d: "Quanti chilometri misura, circa, il diametro di Ganimede, la luna di Giove più grande del sistema solare?", r: 5268, m: 50000, u: "km", x: "Ganimede è più grande del pianeta Mercurio." },
  // https://science.nasa.gov/jupiter/jupiter-moons/ganymede/facts/ · https://www.britannica.com/place/Ganymede-satellite-of-Jupiter
  { id: "13ue6vz", c: "scienza", d: "Quanti metri è profondo il pozzo di Kola, in Russia, il buco più profondo mai scavato dall'uomo?", r: 12262, m: 200000, u: "metri", x: "Si trova nella penisola di Kola, in Russia artica, vicino a Zapolyarny." },
  // https://en.wikipedia.org/wiki/Kola_Superdeep_Borehole · https://www.guinnessworldrecords.com/world-records/66177-deepest-penetration-into-the-earths-crust
  { id: "6g1osx", c: "scienza", d: "Quanti segmenti esagonali comporranno lo specchio principale da 39 metri dell'Extremely Large Telescope, in Cile?", r: 798, m: 20000, u: "segmenti", x: "Ogni segmento è largo circa 1,45 metri." },
  // https://elt.eso.org/mirror/M1/ · https://en.wikipedia.org/wiki/Extremely_Large_Telescope
  { id: "khpm5w", c: "scienza", d: "Quante volte al secondo un protone fa il giro completo dell'anello da 27 km dell'LHC del CERN?", r: 11245, m: 100000, u: "volte", x: "I protoni viaggiano al 99,9999991% della velocità della luce." },
  // https://public-archive.web.cern.ch/en/LHC/Facts-en.html · https://en.wikipedia.org/wiki/Large_Hadron_Collider
  { id: "ipily7", c: "spazio", d: "Quanti chilometri misura il diametro medio di Giove, il pianeta più grande?", r: 139822, m: 20000000, u: "km", x: "Nel suo disco potrebbero stare più di mille Terre." },
  // https://science.nasa.gov/resource/solar-system-sizes · https://www.universetoday.com/articles/planets-fact-sheet
  { id: "1m7khxd", c: "natura", d: "Quanti ettari misura il Parco Nazionale del Pollino, il più grande parco d'Italia, tra Basilicata e Calabria?", r: 192565, m: 1000000, u: "ettari", x: "Si estende tra Basilicata e Calabria, quasi 1.926 km²." },
  // https://www.meteoweb.eu/2016/01/viaggio-nel-parco-nazionale-del-pollino-la-piu-grande-area-protetta-ditalia/616751/ · https://en.wikipedia.org/wiki/Pollino_National_Park
  { id: "1m1ad5m", c: "spazio", d: "A quanti chilometri all'ora corre, circa, la Terra lungo la sua orbita intorno al Sole?", r: 107200, m: 5000000, u: "km/h", x: "Fa quasi 30 chilometri ogni secondo, e noi non ce ne accorgiamo." },
  // https://nssdc.gsfc.nasa.gov/planetary/factsheet/earthfact.html · https://en.wikipedia.org/wiki/Orbital_speed
  { id: "t03m7g", c: "natura", d: "Quanti metri sotto la superficie arriva il punto più profondo delle Grotte di Castellana?", r: 122, m: 2000, u: "metri", x: "In tutto le grotte si sviluppano per 3.348 metri." },
  // https://www.grottedicastellana.it/en/ · https://en.wikipedia.org/wiki/Castellana_Caves
  { id: "aqmvpw", c: "natura", d: "Quanti ettari misura il Parco Nazionale del Cilento, Vallo di Diano e Alburni, in Campania?", r: 181048, m: 1000000, u: "ettari", x: "In chilometri quadrati sono più di 1.800." },
  // https://www.parks.it/parco.nazionale.cilento/Epar.php · https://en.wikipedia.org/wiki/Cilento,_Vallo_di_Diano_and_Alburni_National_Park
  { id: "1h4gjut", c: "natura", d: "Quanti metri è alto il Cervino, la celebre montagna a piramide al confine tra Italia e Svizzera?", r: 4478, m: 50000, u: "metri", x: "Nel 1868 una misura con il barometro ne diede 4.505." },
  // https://peakvisor.com/peak/matterhorn.html · https://en.wikipedia.org/wiki/Matterhorn
  { id: "u85qf5", c: "natura", d: "Quanti metri è alto il Monviso, la montagna da cui nasce il fiume Po?", r: 3841, m: 50000, u: "metri", x: "In piedi sono 12.602." },
  // https://peakvisor.com/peak/monviso.html · https://en.wikipedia.org/wiki/Monviso
  { id: "reg0bx", c: "natura", d: "Quanti metri è profondo al massimo, circa, il lago Maggiore?", r: 372, m: 5000, u: "metri", x: "È il secondo lago più grande d'Italia." },
  // https://en.wikipedia.org/wiki/Lake_Maggiore · https://www.universalis.fr/encyclopedie/lac-majeur/
  { id: "1gw1roq", c: "scienza", d: "Da quanti pezzi di ferro è formata la struttura della Torre Eiffel?", r: 18038, m: 400000, u: "pezzi", x: "Per unirli ci sono voluti 2,5 milioni di rivetti." },
  // https://www.asce.org/about-civil-engineering/history-and-heritage/historic-landmarks/eiffel-tower · https://en.wikipedia.org/wiki/Eiffel_Tower
  { id: "sppsqa", c: "arte", d: "Da quanti componimenti (sonetti, canzoni, ballate…) è fatto il Canzoniere di Petrarca?", r: 366, m: 2500, u: "componimenti", x: "Di questi 317 sono sonetti: gli altri sono canzoni, sestine, ballate e madrigali." },
  // https://it.wikipedia.org/wiki/Canzoniere_(Petrarca) · https://www.treccani.it/enciclopedia/canzoniere/
  { id: "i10134", c: "arte", d: "Quanti versi ha in tutto l'Iliade di Omero, il poema della guerra di Troia?", r: 15696, m: 100000, u: "versi", x: "Sono divisi in 24 libri, uno per ogni lettera dell'alfabeto greco." },
  // https://it.wikipedia.org/wiki/Iliade · https://www.treccani.it/enciclopedia/iliade/
  { id: "ttgw4r", c: "arte", d: "Quante sinfonie ha composto in tutto Joseph Haydn, il «papà della sinfonia»?", r: 104, m: 1500, u: "sinfonie", x: "Haydn visse in Austria e lavorò a lungo per la famiglia Esterházy." },
  // https://it.wikipedia.org/wiki/Joseph_Haydn · https://www.treccani.it/enciclopedia/franz-joseph-haydn/
  { id: "fwnsxe", c: "storia", d: "Quanti articoli ha la Dichiarazione universale dei diritti umani, firmata all'ONU nel 1948, senza contare il preambolo?", r: 30, m: 500, u: "articoli", x: "Prima degli articoli c'è un preambolo che spiega perché è stata scritta." },
  // https://it.wikipedia.org/wiki/Dichiarazione_universale_dei_diritti_umani · https://www.focus.it/cultura/storia/dichiarazione-universale-diritti-umani
  { id: "h89iei", c: "storia", d: "Quanti articoli numerati ha il Codice civile italiano del 1942, da 1 all'ultimo (senza i «bis», «ter»)?", r: 2969, m: 100000, u: "articoli", x: "Il Libro sesto si chiude con la prescrizione e la decadenza." },
  // https://it.wikipedia.org/wiki/Codice_civile_italiano · https://www.studiocataldi.it/codicecivile/
  { id: "nat1hu", c: "record", d: "Quanti chilometri era lungo in totale il primo Tour de France, corso in sei tappe nel 1903?", r: 2428, m: 50000, u: "km", x: "Ad arrivare fino in fondo furono in 21 su 60 partiti." },
  // https://en.wikipedia.org/wiki/1903_Tour_de_France · https://bikeraceinfo.com/tdf/tdf1903.html
  { id: "q2de9p", c: "sport", d: "Quante persone hanno finito la maratona di New York del 2024, la più grande fino ad allora?", r: 55646, m: 2000000, u: "persone", x: "Ne erano partite 56.012." },
  // https://en.wikipedia.org/wiki/2024_New_York_City_Marathon · https://www.runningusa.org/industry-news/2024-tcs-new-york-city-marathon-is-worlds-largest-marathon-ever-with-55000-finishers/
  { id: "za4vzi", c: "spettacolo", d: "Quanti fan assistettero al concerto dei Beatles allo Shea Stadium di New York nel 1965?", r: 55600, m: 500000, u: "fan", x: "Il concerto si tenne il 15 agosto 1965, nello stadio dei Mets." },
  // https://en.wikipedia.org/wiki/The_Beatles_at_Shea_Stadium · https://beatlesbible.com/1965/08/15/live-shea-stadium-new-york
  { id: "13v4g0g", c: "sport", d: "Quanti game in tutto ha avuto Isner contro Mahut a Wimbledon 2010, la partita di tennis più lunga di sempre?", r: 183, m: 4000, u: "game", x: "Durò 11 ore e 5 minuti, spalmate su tre giorni." },
  // https://en.wikipedia.org/wiki/Isner%E2%80%93Mahut_match_at_the_2010_Wimbledon_Championships · https://www.dawn.com/news/900657
  { id: "pt1sor", c: "sport", d: "Quanti minuti è durata la finale di Wimbledon 2019 tra Djokovic e Federer, la più lunga della storia del torneo?", r: 297, m: 10000, u: "minuti", x: "Fu la prima finale decisa dal nuovo tie-break sul 12 pari nel quinto set." },
  // https://en.wikipedia.org/wiki/2019_Wimbledon_Championships_%E2%80%93_Men%27s_singles_final · http://www.guinnessworldrecords.com/world-records/88769-longest-tennis-wimbledon-singles-final-male
  { id: "13ln30h", c: "spettacolo", d: "Quanti episodi ha avuto in tutto l'anime Naruto Shippuden, andato in onda in Giappone dal 2007 al 2017?", r: 500, m: 5000, u: "episodi", x: "La serie originale, Naruto, ne aveva 220." },
  // https://en.wikipedia.org/wiki/Naruto_(TV_series) · https://myanimelist.net/anime/1735
  { id: "qziq61", c: "spettacolo", d: "Quanti episodi ha avuto in tutto l'anime Bleach, andato in onda in Giappone dal 2004 al 2012?", r: 366, m: 5000, u: "episodi", x: "Uno per ogni giorno di un anno bisestile." },
  // https://en.wikipedia.org/wiki/Bleach_(TV_series) · https://myanimelist.net/anime/269
  { id: "q2x59g", c: "spettacolo", d: "Quanti episodi ha avuto in tutto l'anime Dragon Ball (quello con Goku bambino), andato in onda dal 1986 al 1989?", r: 153, m: 2500, u: "episodi", x: "La storia di Goku continua poi in Dragon Ball Z." },
  // https://en.wikipedia.org/wiki/Dragon_Ball_(TV_series) · https://myanimelist.net/anime/223
  { id: "oxk1bz", c: "spettacolo", d: "Quanti episodi ha avuto in tutto la serie TV Happy Days, andata in onda negli Stati Uniti dal 1974 al 1984?", r: 255, m: 5000, u: "episodi", x: "La serie con Fonzie durò 11 stagioni." },
  // https://en.wikipedia.org/wiki/Happy_Days · https://epguides.com/HappyDays/
  { id: "66xyq", c: "spettacolo", d: "Quanti episodi ha avuto in tutto la serie italiana Distretto di Polizia, andata in onda su Canale 5 dal 2000 al 2012?", r: 282, m: 2500, u: "episodi", x: "Durò 11 stagioni." },
  // https://it.wikipedia.org/wiki/Distretto_di_Polizia · https://www.sorrisi.com/tv/serie-tv/distretto-di-polizia-20-anni-fa-iniziavano-le-indagini-al-x-tuscolano/
  { id: "1o8q96c", c: "sport", d: "Quanti gol ha segnato Roberto Baggio in Serie A, in tutta la carriera?", r: 205, m: 3000, u: "gol", x: "Li ha segnati con sei maglie diverse, da Fiorentina a Brescia." },
  // https://en.wikipedia.org/wiki/Roberto_Baggio · https://rsssf.org/tablesi/italtops-allt.html
  { id: "bjoeu5", c: "sport", d: "Quanti gol ha segnato Alessandro Del Piero in Serie A con la maglia della Juventus?", r: 188, m: 3000, u: "gol", x: "Li ha segnati in 478 partite di campionato, tutte con la stessa maglia." },
  // https://en.wikipedia.org/wiki/Alessandro_Del_Piero · https://rsssf.org/tablesi/italtops-allt.html
  { id: "137vtl1", c: "record", d: "Quante partite di Serie A ha giocato in tutta la carriera il portiere Gigi Buffon?", r: 657, m: 5000, u: "partite", x: "Le ha giocate con due sole squadre: Parma e Juventus." },
  // https://www.guinnessworldrecords.com/world-records/603855-most-appearances-in-the-italian-football-soccer-serie-a · https://en.wikipedia.org/wiki/Gianluigi_Buffon
  { id: "11j6cbi", c: "sport", d: "Quanti spettatori c'erano allo stadio di Lusail per la finale dei Mondiali 2022, Argentina-Francia?", r: 88966, m: 2000000, u: "spettatori", x: "Finì 3-3 dopo i supplementari e l'Argentina vinse ai rigori." },
  // https://en.wikipedia.org/wiki/2022_FIFA_World_Cup_final · https://www.espn.com/soccer/match/_/gameId/633850/france-argentina
  { id: "azsmn2", c: "record", d: "Quanti spettatori c'erano al Camp Nou per Barcellona-Wolfsburg, la semifinale di Champions League femminile del 2022?", r: 91648, m: 1000000, u: "spettatori", x: "Fu il record mondiale di pubblico per una partita di calcio femminile, finché non fu battuto." },
  // https://en.wikipedia.org/wiki/2021%E2%80%9322_UEFA_Women%27s_Champions_League_knockout_phase · https://www.fcbarcelona.com/en/news/2585994/camp-nou-does-it-again-and-beats-the-world-record-for-attendance-with-91648-fans
  { id: "gs697b", c: "sport", d: "Quanti spettatori c'erano a Wembley per la finale degli Europei femminili del 2022, Inghilterra-Germania?", r: 87192, m: 2000000, u: "spettatori", x: "Fu il pubblico più numeroso mai visto in una partita di un Europeo, maschile o femminile." },
  // https://en.wikipedia.org/wiki/UEFA_Women%27s_Euro_2022_final · https://www.uefa.com/womenseuro/news/0277-15bc1fabe849-d90dccf51c60-1000--women-s-euro-2022-all-the-records-set-in-england/
  { id: "kkigxt", c: "sport", d: "Quanti spettatori in tutto hanno assistito alle 64 partite dei Mondiali di calcio in Qatar nel 2022?", r: 3404252, m: 60000000, u: "spettatori", x: "In media sono 53.191 a partita." },
  // https://en.wikipedia.org/wiki/2022_FIFA_World_Cup · https://www.qna.org.qa/en/News-Area/Special-News/2022-12/18/0089-qatar-2022-record-breaking-fan-attendance-registered-in-fifa-world-cup-qatar-2022
  { id: "1fb6m89", c: "sport", d: "Quanti spettatori c'erano allo Stadio Olimpico di Roma per la partita inaugurale degli Europei 2021, Turchia-Italia?", r: 12916, m: 100000, u: "spettatori", x: "Lo stadio poteva riempirsi solo in parte: c'erano ancora dei limiti." },
  // https://en.wikipedia.org/wiki/UEFA_Euro_2020_Group_A · https://www.espn.com/soccer/match/_/gameId/560344/italy-turkiye
  { id: "1nhfzaz", c: "sport", d: "Quanti spettatori, circa, c’erano a Berlino per la finale dei Mondiali 2006, vinta dall’Italia ai rigori?", r: 69000, m: 2000000, u: "spettatori", x: "Finì 1-1 dopo i supplementari e l'Italia vinse ai rigori." },
  // https://en.wikipedia.org/wiki/2006_FIFA_World_Cup_final · https://www.espn.com/soccer/match/_/gameId/191983/france-italy
  { id: "19jk8od", c: "record", d: "Quanti metri, arrotondati, era lunga la pizza da record Guinness fatta sul lungomare di Napoli nel 2016?", r: 1854, m: 40000, u: "metri", x: "Per cuocerla furono usati cinque forni, spostati di 100 metri ogni mezz'ora." },
  // https://www.scattidigusto.it/record-pizza-piu-lunga-mondo-napoli · https://www.panorama.it/attualita/a-napoli-la-pizza-piu-lunga-del-mondo
  { id: "1xap6ou", c: "record", d: "Quanti chili pesava il tiramisù da record Guinness preparato a Gemona del Friuli nel maggio 2015?", r: 3015, m: 25000, u: "chili", x: "Lo prepararono circa 200 persone, tra cui 30 pasticceri della zona." },
  // https://www.guinnessworldrecords.com/news/2015/5/video-world-record-for-worlds-largest-tiramisu-returns-to-italy-379872 · https://www.thelocal.com/20150526/italian-town-sets-new-tiramisu-record
  { id: "3176cp", c: "record", d: "Quanti metri è lungo il Golden Gate Bridge di San Francisco, da un'estremità all'altra compresi gli accessi?", r: 2737, m: 10000, u: "metri", x: "I fili d'acciaio dei suoi due cavi, messi in fila, misurerebbero circa 129.000 km." },
  // https://en.wikipedia.org/wiki/Golden_Gate_Bridge · https://www.goldengate.org/bridge/history-research/statistics-data/design-construction-stats/
  { id: "mrjusc", c: "record", d: "Quanti metri è lungo il ponte dell'Øresund, tra Danimarca e Svezia, fino all'isola artificiale di Peberholm?", r: 7845, m: 200000, u: "metri", x: "Dopo l'isola il collegamento prosegue in un tunnel sottomarino lungo circa 4 km." },
  // https://en.wikipedia.org/wiki/%C3%98resund_Bridge · https://oresundsbron.com/en/info/a-bridge-at-one-sea
  { id: "1wwp085", c: "record", d: "Quanti metri è lungo circa il tunnel sotto la Manica, tra Inghilterra e Francia?", r: 50450, m: 1000000, u: "metri", x: "Più di 37 km si trovano sotto il mare: è il tratto sottomarino più lungo di tutti i tunnel." },
  // https://www.eurostar.com/uk-en/travel-info/the-channel-tunnel · https://ice.org.uk/what-is-civil-engineering/infrastructure-projects/the-channel-tunnel
  { id: "67fluf", c: "record", d: "Quanti metri è lungo il tunnel di Lærdal, in Norvegia, il più lungo tunnel stradale del mondo?", r: 24509, m: 400000, u: "metri", x: "Si trova lungo la strada E16, tra Oslo e Bergen." },
  // https://www.vegvesen.no/en/road-projects/project/e16lardalstunnelen/ · https://en.wikipedia.org/wiki/L%C3%A6rdal_Tunnel
  { id: "lwaulr", c: "record", d: "Quanti metri è lungo il canale di Corinto, in Grecia, scavato nella roccia per unire due mari?", r: 6343, m: 400000, u: "metri", x: "È largo meno di 25 metri: le navi moderne più grandi non ci passano." },
  // https://en.wikipedia.org/wiki/Corinth_Canal · https://corinthcanal.com/the-canal/specifications/?lang=en
  { id: "11stg8", c: "record", d: "Quanti chilometri è lunga la Grande Muraglia cinese secondo il rilievo ufficiale del 2012, contando tutti i suoi rami?", r: 21196, m: 50000, u: "km", x: "Prima del rilievo si pensava fosse lunga circa 8.850 km: ne è risultata più del doppio." },
  // https://www.cbc.ca/news/world/great-wall-of-china-even-longer-than-previously-thought-1.1263111 · https://www.bloomberg.com/news/2012-06-05/china-s-great-wall-found-to-measure-more-than-20-000-kilometers.html
  { id: "cjgfvt", c: "record", d: "Quanti metri è alta la diga di Hoover, tra Nevada e Arizona, dalla roccia di fondazione alla cima?", r: 221, m: 2500, u: "metri", x: "In cima è larga circa 14 metri, alla base circa 200." },
  // https://www.usbr.gov/lc/hooverdam/faqs/damfaqs.html · https://structurae.net/en/structures/hoover-dam
  { id: "yubpx", c: "sport", d: "Quanti metri è lungo un giro del circuito di Imola, dove si corre il Gran Premio dell'Emilia-Romagna di Formula 1?", r: 4909, m: 50000, u: "metri", x: "Il Gran Premio si corre su 63 giri." },
  // https://www.formula1.com/en/racing/2024/EmiliaRomagna/Circuit.html · https://en.wikipedia.org/wiki/Imola_Circuit
  { id: "1kp0fwm", c: "sport", d: "Quanti metri è lungo, circa, un giro della Nordschleife, il vecchio anello del Nürburgring, in Germania?", r: 20832, m: 500000, u: "metri", x: "Ha 73 curve ed è soprannominato «l'Inferno Verde»." },
  // https://www.redbull.com/au-en/nurburgring-10-iconic-corners · https://www.nuerburgring-langstrecken-serie.de/language/en/the-nurburgring/
  { id: "9176cd", c: "record", d: "Quanti gradini ci sono per arrivare fino alla cella campanaria dove sta Big Ben, nella torre del Parlamento di Londra?", r: 334, m: 3000, u: "gradini", x: "Per arrivare ai quadranti dell'orologio i gradini sono 292." },
  // https://en.wikipedia.org/wiki/Big_Ben · https://webtest.parliament.uk/about/living-heritage/building/palace/big-ben/facts-figures
  { id: "1ipvc4i", c: "italia", d: "Quanti gradini bisogna salire per arrivare in cima al Campanile di Giotto, a Firenze?", r: 414, m: 6000, u: "gradini", x: "La torre è alta circa 85 metri e non ha l'ascensore." },
  // https://en.wikipedia.org/wiki/Giotto%27s_Campanile · https://www.visittuscany.com/en/attractions/the-bell-tower-by-giotto-in-florence/
  { id: "zk0qg2", c: "natura", d: "Quanti chilometri quadrati è grande il Lussemburgo, il piccolo Stato tra Belgio, Francia e Germania?", r: 2586, m: 50000, u: "km²", x: "Confina con tre soli Paesi: Belgio, Francia e Germania." },
  // https://statistiques.public.lu/en/donnees/themes/territoire-environnement/territoire.html · https://en.wikipedia.org/wiki/List_of_countries_and_dependencies_by_area
  { id: "bahr9k", c: "natura", d: "Quanti metri è profondo al massimo il lago di Ginevra (lago Lemano), tra Svizzera e Francia?", r: 310, m: 5000, u: "metri", x: "In francese si chiama lac Léman." },
  // https://en.wikipedia.org/wiki/Lake_Geneva · https://iaglr.org/lakes/profile/geneva/
  { id: "qmgc05", c: "natura", d: "Quanti metri è alto, circa, il Kilimangiaro, la vetta più alta dell'Africa?", r: 5895, m: 50000, u: "metri", x: "La quota ufficiale viene da un rilievo britannico del 1952." },
  // https://en.wikipedia.org/wiki/Kilimanjaro · https://www.britannica.com/place/Kilimanjaro
  { id: "6xvwjn", c: "natura", d: "Quanti metri è alto il Grossglockner, la montagna più alta dell'Austria?", r: 3798, m: 50000, u: "metri", x: "Sorge nel Parco Nazionale degli Alti Tauri (Hohe Tauern)." },
  // https://hohetauern.at/en/nature/national-park.html · https://en.wikipedia.org/wiki/High_Tauern
  { id: "h5osf5", c: "natura", d: "Quanti metri è alta, circa, la Zugspitze, la montagna più alta della Germania?", r: 2962, m: 100000, u: "metri", x: "La sua cima sta sul confine tra Germania e Austria." },
  // https://zugspitze.de/de/Zugspitze/Winter · https://de.wikipedia.org/wiki/Zugspitze
  { id: "q3nter", c: "spazio", d: "Quanti chilometri misura, circa, il diametro di Titano, la luna gigante di Saturno?", r: 5150, m: 200000, u: "km", x: "È più largo di Mercurio, che misura 4.879 km." },
  // https://nssdc.gsfc.nasa.gov/planetary/factsheet/saturniansatfact.html · https://en.wikipedia.org/wiki/Titan_(moon)
  { id: "1a3oee8", c: "spazio", d: "Quanti chilometri misura, circa, il diametro di Tritone, la luna più grande di Nettuno?", r: 2707, m: 50000, u: "km", x: "Gira intorno a Nettuno al contrario: ha un'orbita retrograda." },
  // https://nssdc.gsfc.nasa.gov/planetary/factsheet/neptuniansatfact.html · https://en.wikipedia.org/wiki/Triton_(moon)
  { id: "hhqnzf", c: "spazio", d: "Quanti chilometri misura, circa, il diametro di Urano all'equatore?", r: 51118, m: 2000000, u: "km", x: "È quasi quattro volte più largo della Terra." },
  // https://nssdc.gsfc.nasa.gov/planetary/factsheet/uranusfact.html · https://science.nasa.gov/uranus/facts/
  { id: "17e9mlx", c: "spazio", d: "Quanti chilometri dista, in media, Io, una luna di Giove, dal centro del pianeta?", r: 421800, m: 20000000, u: "km", x: "Fa un giro intorno a Giove in meno di due giorni." },
  // https://nssdc.gsfc.nasa.gov/planetary/factsheet/joviansatfact.html · https://en.wikipedia.org/wiki/Io_(moon)
  { id: "1r4s048", c: "spazio", d: "Quanti chilometri dista, circa, Caronte dal centro di Plutone?", r: 19596, m: 200000, u: "km", x: "Caronte fa un giro intorno a Plutone in poco più di 6 giorni." },
  // https://nssdc.gsfc.nasa.gov/planetary/factsheet/plutofact.html · https://en.wikipedia.org/wiki/Charon_(moon)
  { id: "1ulta57", c: "spazio", d: "Quanti chilometri dista, in media, Deimos, la luna più lontana di Marte, dal centro del pianeta?", r: 23459, m: 500000, u: "km", x: "Phobos, l'altra luna, è molto più vicina: 9.378 km." },
  // https://nssdc.gsfc.nasa.gov/planetary/factsheet/marsfact.html · https://en.wikipedia.org/wiki/Deimos_(moon)
  { id: "12ymdr1", c: "spazio", d: "Quanti anni terrestri dura un giro completo di Urano intorno al Sole?", r: 84, m: 1000, u: "anni", x: "Sono circa 30.687 giorni terrestri." },
  // https://science.nasa.gov/uranus/facts/ · https://en.wikipedia.org/wiki/Uranus
  { id: "d2sr5r", c: "spazio", d: "Quanti anni terrestri dura un giro completo di Plutone intorno al Sole?", r: 248, m: 10000, u: "anni", x: "Sono circa 90.560 giorni terrestri." },
  // https://science.nasa.gov/dwarf-planets/pluto/facts/ · https://en.wikipedia.org/wiki/Pluto
  { id: "1cqzz29", c: "spazio", d: "A quanti chilometri all'ora corre, circa, Mercurio lungo la sua orbita intorno al Sole?", r: 170500, m: 1000000, u: "km/h", x: "Gira intorno al Sole in soli 88 giorni, il più veloce di tutti i pianeti." },
  // https://nssdc.gsfc.nasa.gov/planetary/factsheet/mercuryfact.html · https://en.wikipedia.org/wiki/Mercury_(planet)
  { id: "111hfhf", c: "spazio", d: "A quanti chilometri all'ora corre, circa, Giove lungo la sua orbita intorno al Sole?", r: 47000, m: 500000, u: "km/h", x: "Il suo giro intorno al Sole dura quasi 12 anni terrestri." },
  // https://nssdc.gsfc.nasa.gov/planetary/factsheet/jupiterfact.html · https://en.wikipedia.org/wiki/Jupiter
  { id: "qqwly4", c: "spazio", d: "A quanti chilometri all'ora, circa, deve partire un razzo per sfuggire alla gravità di Marte, dalla sua superficie?", r: 18100, m: 400000, u: "km/h", x: "Per lasciare la Terra servono 11,2 km al secondo, per Marte 5,03." },
  // https://nssdc.gsfc.nasa.gov/planetary/factsheet/marsfact.html · https://en.wikipedia.org/wiki/Mars
  { id: "8ryb98", c: "spazio", d: "A quanti chilometri all'ora, circa, deve partire un razzo per sfuggire alla gravità di Venere, dalla sua superficie?", r: 37300, m: 1000000, u: "km/h", x: "Per la Terra servono 11,2 km al secondo, per Venere 10,36." },
  // https://nssdc.gsfc.nasa.gov/planetary/factsheet/venusfact.html · https://en.wikipedia.org/wiki/Venus
  { id: "1ggl29d", c: "spazio", d: "Quante Terre ci starebbero dentro il Sole, contando il volume, circa?", r: 1300000, m: 5000000, u: "Terre", x: "Il Sole è largo circa 109 volte la Terra." },
  // https://nssdc.gsfc.nasa.gov/planetary/factsheet/sunfact.html · https://en.wikipedia.org/wiki/Sun
  { id: "qzkjqg", c: "spazio", d: "Quanti gradi Celsius ci sono in media sulla superficie di Venere?", r: 464, m: 20000, u: "°C", x: "Su Mercurio, molto più vicino al Sole, in media sono solo 167 °C." },
  // https://nssdc.gsfc.nasa.gov/planetary/factsheet/venusfact.html · https://en.wikipedia.org/wiki/Venus
  { id: "10xs6pw", c: "spazio", d: "Quanti chilometri è largo, circa, il bacino Caloris, il grande cratere di Mercurio?", r: 1550, m: 20000, u: "km", x: "Mercurio intero misura 4.879 km di diametro." },
  // https://science.nasa.gov/photojournal/mercurys-caloris-basin-one-of-the-largest-impact-basins-in-the-solar-system/ · https://en.wikipedia.org/wiki/Mercury_(planet)
  { id: "4mssdj", c: "spazio", d: "Quanti chilometri è largo il cratere Gale su Marte, dove è atterrato il rover Curiosity?", r: 154, m: 3000, u: "km", x: "Il monte al centro sale per 4,5-5,5 km sopra il fondo del cratere." },
  // https://www.jpl.nasa.gov/images/pia14294-context-of-curiosity-landing-site-in-gale-crater/ · https://en.wikipedia.org/wiki/Gale_(crater)
  { id: "r84ije", c: "spazio", d: "Quanti chilometri ha percorso in tutto il rover Opportunity su Marte, prima di fermarsi?", r: 45, m: 1000, u: "km", x: "Doveva durare 90 giorni marziani: è andato avanti circa 60 volte tanto." },
  // https://science.nasa.gov/mission/mer-opportunity/ · https://en.wikipedia.org/wiki/Opportunity_(rover)
  { id: "1ylpite", c: "cibo", d: "A quanti gradi circa deve arrivare il piano del forno a legna per cuocere una pizza napoletana STG?", r: 485, m: 2500, u: "gradi", x: "La volta del forno è più fredda: circa 430 gradi." },
  // https://eur-lex.europa.eu/eli/reg/2010/97/oj · https://ilfattoalimentare.it/pizza-napoletana-disciplinare.html
  { id: "6hgfuf", c: "cibo", d: "Quanti secondi può durare al massimo la cottura di una pizza napoletana STG nel forno a legna?", r: 90, m: 300, u: "secondi", x: "Il disciplinare chiede una cottura tra 60 e 90 secondi." },
  // https://eur-lex.europa.eu/eli/reg/2010/97/oj · https://ilfattoalimentare.it/pizza-napoletana-disciplinare.html
  { id: "gev5od", c: "cibo", d: "Quanti millimetri può essere spesso al massimo il centro di una pizza napoletana STG?", r: 4, m: 200, u: "millimetri", x: "Il bordo, il cornicione, è alto 1-2 centimetri." },
  // https://eur-lex.europa.eu/eli/reg/2010/97/oj · https://ilfattoalimentare.it/pizza-napoletana-disciplinare.html
  { id: "4p9cl1", c: "cibo", d: "Quanti chili pesa al minimo una forma di Pecorino Romano DOP?", r: 20, m: 250, u: "chili", x: "Una forma arriva fino a 35 chili." },
  // https://www.pecorinoromano.com/pecorino-romano/caratteristiche · https://it.wikipedia.org/wiki/Pecorino_romano
  { id: "160uahd", c: "cibo", d: "Quanti giorni deve stagionare al minimo il Gorgonzola DOP piccante?", r: 80, m: 2000, u: "giorni", x: "Quello dolce ne richiede almeno 50." },
  // https://www.gorgonzola.com/il-gorgonzola/ · https://it.wikipedia.org/wiki/Gorgonzola_(formaggio)
  { id: "ymsc3d", c: "cibo", d: "Quante settimane dura in media la stagionatura dello Speck Alto Adige IGP?", r: 22, m: 150, u: "settimane", x: "Le cosce stagionano all'aria, con pochissimo sale." },
  // https://www.speck.it/en/speck-alto-adige-pgi · https://it.wikipedia.org/wiki/Speck_Alto_Adige
  { id: "1tuyra0", c: "cibo", d: "Quanti chili di tuorli d'uovo sono serviti per il panettone più grande del mondo, fatto a Milano nel 2018?", r: 18, m: 300, u: "chili", x: "Il panettone pesava 332 chili." },
  // https://www.guinnessworldrecords.com/world-records/374214-the-biggest-panetone-of-the-world · https://www.dissapore.com/notizie/milano-il-panettone-piu-grande-del-mondo-e-questo/
  { id: "1sly1kk", c: "cibo", d: "Quanti chili circa di burro sono serviti per il panettone più grande del mondo, fatto a Milano nel 2018?", r: 38, m: 2000, u: "chili", x: "Lo hanno preparato sei pasticceri in circa 100 ore di lavoro." },
  // https://www.guinnessworldrecords.com/world-records/374214-the-biggest-panetone-of-the-world · https://www.dissapore.com/notizie/milano-il-panettone-piu-grande-del-mondo-e-questo/
  { id: "uq9y06", c: "cibo", d: "Quanti savoiardi sono serviti per il tiramisù lungo 273 metri fatto a Milano nel 2019?", r: 50000, m: 1000000, u: "savoiardi", x: "Il tiramisù era lungo 273,5 metri." },
  // https://www.guinnessworldrecords.com/news/commercial/2019/4/galbani-produces-worlds-longest-tiramisu-before-giving-portions-to-childrens-ho · https://www.ladige.it/salute-e-benessere/a-milano-tiramisu-da-record-con-50-mila-savoiardi-entra-nel-guinness-dei-primati-bqyh9pzn
  { id: "s1f1d6", c: "cibo", d: "Quanti litri di caffè sono serviti per il tiramisù lungo 273 metri fatto a Milano nel 2019?", r: 300, m: 10000, u: "litri", x: "Per farlo servirono anche 500 chili di mascarpone." },
  // https://www.guinnessworldrecords.com/news/commercial/2019/4/galbani-produces-worlds-longest-tiramisu-before-giving-portions-to-childrens-ho · https://www.ladige.it/salute-e-benessere/a-milano-tiramisu-da-record-con-50-mila-savoiardi-entra-nel-guinness-dei-primati-bqyh9pzn
  { id: "m968j4", c: "sport", d: "Quanti metri percorse Francesco Moser nel record dell'ora in bicicletta del 23 gennaio 1984 a Città del Messico?", r: 51151, m: 2000000, u: "metri", x: "Quattro giorni prima aveva fatto 50.808 metri, il primo record dell'ora sopra i 50 chilometri." },
  // https://en.wikipedia.org/wiki/Hour_record · https://bikeraceinfo.com/records/wrldhour.html
  { id: "s60ce", c: "sport", d: "Quanti metri percorse Miguel Induráin nel suo record dell'ora a Bordeaux, il 2 settembre 1994?", r: 53040, m: 2000000, u: "metri", x: "Aveva già vinto quattro Tour de France di fila." },
  // https://www.cyclingweekly.com/hour-record-timeline-recent-history · https://bikeraceinfo.com/records/wrldhour.html
  { id: "1mlh8e0", c: "sport", d: "Quanti metri ha percorso Filippo Ganna nel suo record dell'ora in bicicletta, in Svizzera nell'ottobre 2022?", r: 56792, m: 1000000, u: "metri", x: "Ha pedalato per un'ora a più di 56 chilometri all'ora di media." },
  // https://www.cyclingweekly.com/hour-record-timeline-recent-history · https://bikeraceinfo.com/records/wrldhour.html
  { id: "o9o9n3", c: "sport", d: "Quanti punti ha segnato in carriera nella NBA, in stagione regolare, Michael Jordan?", r: 32292, m: 500000, u: "punti", x: "Wilt Chamberlain ne ha segnati 31.419, 873 meno di lui." },
  // https://www.basketball-reference.com/leaders/pts_career.html · https://en.wikipedia.org/wiki/List_of_NBA_career_scoring_leaders
  { id: "1ptwu7y", c: "sport", d: "Quanti rimbalzi ha preso in carriera il centro NBA Wilt Chamberlain, record assoluto di sempre?", r: 23924, m: 1000000, u: "rimbalzi", x: "Bill Russell, secondo in questa classifica, ne ha presi 21.620." },
  // https://www.basketball-reference.com/leaders/trb_career.html · https://en.wikipedia.org/wiki/Wilt_Chamberlain
  { id: "1y3t5n9", c: "sport", d: "Quante corse (run) ha segnato in carriera nel cricket internazionale l'indiano Sachin Tendulkar, tra Test, ODI e T20?", r: 34357, m: 2000000, u: "corse", x: "Ha anche segnato 100 centuries: 51 nei Test e 49 negli ODI." },
  // https://www.guinnessworldrecords.com/world-records/115369-most-runs-scored-in-an-international-career-male · https://en.wikipedia.org/wiki/Sachin_Tendulkar
  { id: "5nz5u1", c: "sport", d: "Quanti centimetri saltò Bob Beamon in lungo alle Olimpiadi di Città del Messico 1968?", r: 890, m: 10000, u: "centimetri", x: "Il record mondiale durò 23 anni: nel 1991 Mike Powell saltò 8,95 metri." },
  // https://en.wikipedia.org/wiki/Bob_Beamon · https://worldathletics.org/competitions/heritage/news/bob-beamon-890m-long-jump-world-record-50th-a
  { id: "137b9zc", c: "sport", d: "Quanti centimetri è il record mondiale di salto in alto di Javier Sotomayor, ottenuto a Salamanca nel 1993?", r: 245, m: 4000, u: "centimetri", x: "Quel salto è in cima alla lista mondiale dal 27 luglio 1993." },
  // https://www.guinnessworldrecords.com/world-records/highest-high-jump-male · https://worldathletics.org/records/by-discipline/jumps/high-jump/outdoor/men
  { id: "8udj3h", c: "sport", d: "Quanti gol segnò Gonzalo Higuaín nel campionato di Serie A 2015-16, con la maglia del Napoli?", r: 36, m: 100, u: "gol", x: "Superò i 35 gol di Gunnar Nordahl, in piedi dal 1949-50; Immobile lo ha poi eguagliato nel 2019-20." },
  // https://www.guinnessworldrecords.com/world-records/457514-most-football-soccer-serie-a-goals-scored-in-a-single-season-by-an-individual · https://global.espn.com/football/napoli/story/2872870/napolis-gonzalo-higuain-breaks-serie-a-goals-record-with-36-in-a-season
  { id: "vd6yri", c: "sport", d: "Per quante partite di Serie A consecutive il Milan non ha perso, tra il 1991 e il 1993?", r: 58, m: 1000, u: "partite", x: "La serie finì a Parma, nel marzo 1993; il Milan di Capello fu detto «gli Invincibili»." },
  // https://www.guinnessworldrecords.com/world-records/772344-longest-football-soccer-unbeaten-streak-by-a-serie-a-team · https://www.goal.com/it/notizie/storico-record-imbattibilita-milan-salvo-porto-perde-dopo-58/blt1bd6298e1baa3cd5
  { id: "1l2xx7", c: "sport", d: "Quanti gol segnò Messi nel 2012, tra Barcellona e Argentina, record per un anno solare?", r: 91, m: 250, u: "gol", x: "Superò gli 85 gol segnati da Gerd Müller nel 1972." },
  // https://www.guinnessworldrecords.com/world-records/106274-most-football-goals-scored-in-a-calendar-year · https://www.fcbarcelona.com/en/football/first-team/news/1670444/stat-of-the-day-91-messis-goals-in-a-calendar-year
  { id: "12b24jc", c: "sport", d: "Quanti chilometri, arrotondati, percorse l'Audi vincitrice della 24 Ore di Le Mans 2010, record di distanza della corsa?", r: 5411, m: 100000, u: "chilometri", x: "Fece 397 giri e batté il vecchio record del 1971, di 5.335 chilometri." },
  // https://www.audi.com/en/press-releases/flashback-le-mans-2010-and-the-distance-record-3550 · https://www.autosport.com/wec/feature/10306/audi-forgotten-winner-that-still-holds-a-le-mans-record
  { id: "11y8pbm", c: "sport", d: "Quante gare di Coppa del Mondo di sci alpino ha vinto in carriera Alberto Tomba, detto «la Bomba»?", r: 50, m: 1000, u: "gare", x: "35 vittorie in slalom speciale e 15 in gigante." },
  // https://www.oasport.it/2018/12/sci-alpino-la-classifica-degli-italiani-vincitori-in-coppa-del-mondo-paris-a-1-da-giorgio-rocca-e-3-da-ghedina-primo-tomba-con-50/ · https://sport.sky.it/altri-sport/sci/sci-vittorie-sciatori-italiani-coppa-del-mondo
  { id: "1afisk1", c: "sport", d: "Quanti millimetri è largo, circa, il buco su un green da golf, secondo il regolamento ufficiale?", r: 108, m: 1000, u: "millimetri", x: "Deve essere profondo almeno 101,6 millimetri (4 pollici)." },
  // https://www.usga.org/etc/designs/usga/content/rule-book/rule-14253.html · https://www.golfmonthly.com/features/what-size-is-the-golf-hole-and-why
  { id: "hbwjwf", c: "natura", d: "Quanti km percorre in un anno, circa e in media, una sterna artica tra Groenlandia e Antartide, andata e ritorno?", r: 70900, m: 1000000, u: "km", x: "Nello studio il giro più lungo di un singolo uccello è arrivato a 81.600 km." },
  // https://pmc.ncbi.nlm.nih.gov/articles/PMC2836663/ · https://www.nationalgeographic.com/animals/article/100111-worlds-longest-migration-arctic-tern-bird
  { id: "1jce3g9", c: "natura", d: "Quanti metri è alta in tutto la cascata più alta d’Italia, quella del Serio a Valbondione, coi suoi tre salti?", r: 315, m: 20000, u: "metri", x: "I tre salti misurano 166, 74 e 75 metri. Si aprono solo cinque volte l'anno." },
  // https://fondoambiente.it/luoghi/cascate-del-serio · https://it.wikipedia.org/wiki/Cascate_del_Serio
  { id: "11t38yq", c: "natura", d: "Quanti metri è alto sul livello del mare lo Stromboli, il vulcano sempre in attività nelle Isole Eolie?", r: 926, m: 5000, u: "metri", x: "L'isola di Stromboli è grande solo 12,6 chilometri quadrati." },
  // https://www.treccani.it/enciclopedia/stromboli/ · https://it.wikipedia.org/wiki/Stromboli_(vulcano)
  { id: "1mp4nnb", c: "natura", d: "Quanti metri è alto il Vesuvio, il vulcano che domina il golfo di Napoli, secondo la misura del 2010?", r: 1281, m: 20000, u: "metri", x: "Il suo cratere è largo circa 450 metri." },
  // https://www.treccani.it/enciclopedia/vesuvio/ · https://it.wikipedia.org/wiki/Vesuvio
  { id: "16q42pg", c: "natura", d: "Quanti metri è alto il Gran Paradiso, la grande montagna che sta tutta in territorio italiano, in Valle d'Aosta?", r: 4061, m: 100000, u: "metri", x: "Fu scalato per la prima volta il 4 settembre 1860." },
  // https://www.treccani.it/enciclopedia/gran-paradiso/ · https://it.wikipedia.org/wiki/Gran_Paradiso
  { id: "1hfj7xd", c: "natura", d: "Quanti chilometri quadrati è grande, circa, l'isola di Lampedusa?", r: 20, m: 250, u: "km²", x: "Il punto più alto, l'Albero Sole, è a soli 133 metri sul mare." },
  // https://www.treccani.it/enciclopedia/lampedusa/ · https://it.wikipedia.org/wiki/Lampedusa
  { id: "8ltbpb", c: "natura", d: "Quanti chilometri quadrati è grande, circa, l'isola d'Elba, la più grande dell'Arcipelago Toscano?", r: 223, m: 1000, u: "km²", x: "Il suo punto più alto, il Monte Capanne, supera i 1.000 metri." },
  // https://www.treccani.it/enciclopedia/elba/ · https://it.wikipedia.org/wiki/Isola_d%27Elba
  { id: "1llaw6q", c: "natura", d: "Quanti chilometri ha volato, circa, senza mai posarsi una giovane pittima minore dall'Alaska alla Tasmania nel 2022?", r: 13560, m: 50000, u: "km", x: "Il volo è durato 11 giorni e un'ora, senza mangiare né riposare." },
  // https://www.guinnessworldrecords.com/world-records/86385-longest-non-stop-migration-by-a-bird · https://earthsky.org/earth/longest-nonstop-bird-flight-world-record-bar-tailed-godwit-2022/
  { id: "340sa1", c: "arte", d: "Quanti fogli ha il Codice Atlantico di Leonardo da Vinci, conservato alla Biblioteca Ambrosiana di Milano?", r: 1119, m: 20000, u: "fogli", x: "Raccolgono disegni e appunti scritti in oltre quarant'anni, dal 1478 al 1519." },
  // https://artsandculture.google.com/story/ten-key-facts-about-leonardo-da-vinci-s-codex-atlanticus/_AWx3jZHwWiyJA · https://it.wikipedia.org/wiki/Codice_Atlantico
  { id: "15jcc0x", c: "storia", d: "Quanto è durato, in secondi, il volo più lungo dei fratelli Wright il 17 dicembre 1903, il quarto di quel giorno?", r: 59, m: 2000, u: "secondi", x: "Il primo volo di quel giorno durò solo 12 secondi." },
  // https://airandspace.si.edu/collection-objects/1903-wright-flyer/nasm_A19610048000 · https://en.wikipedia.org/wiki/Wright_Flyer
  { id: "168fppc", c: "arte", d: "Quanti fogli (pagine scritte sui due lati) ha il Libro di Kells, il manoscritto miniato medievale conservato a Dublino?", r: 340, m: 5000, u: "fogli", x: "Dal 1953 è rilegato in quattro volumi: ne sono esposti due alla volta." },
  // https://www.tcd.ie/library/research-collections/book-of-kells.php · https://en.wikipedia.org/wiki/Book_of_Kells
  { id: "rgnam3", c: "sport", d: "Quante tappe del Giro d'Italia ha vinto in carriera Mario Cipollini, il record assoluto della corsa?", r: 42, m: 500, u: "tappe", x: "Nel 2003 superò le 41 tappe di Alfredo Binda, un record che durava da circa 70 anni." },
  // https://en.wikipedia.org/wiki/Mario_Cipollini · https://www.tntsports.co.uk/cycling/giro-d-italia/2021/giro-d-italia-2021-re-cycle-when-mario-cipollini-broke-alfredo-bindas-giro-stage-record_sto8304486/story.shtml
  { id: "5d1xd8", c: "sport", d: "Quante medaglie olimpiche in tutto ha vinto il nuotatore Michael Phelps in carriera, tra ori, argenti e bronzi?", r: 28, m: 150, u: "medaglie", x: "23 di queste sono d’oro." },
  // https://www.olympedia.org/athletes/93860f · https://www.britannica.com/biography/Michael-Phelps
  { id: "1xhggc5", c: "sport", d: "Quante pole position ha ottenuto in carriera in Formula 1 Ayrton Senna?", r: 65, m: 1000, u: "pole position", x: "Ne ottenne 13 in una sola stagione, sia nel 1988 sia nel 1989." },
  // https://www.formula1.com/en/latest/features/2014/5/Vital-Statistics---Ayrton-Senna-edition.html · https://en.wikipedia.org/wiki/Ayrton_Senna
  { id: "17sfuz2", c: "sport", d: "Quanti Gran Premi di Formula 1 ha vinto in carriera Michael Schumacher, tra il 1991 e il 2012?", r: 91, m: 500, u: "vittorie", x: "Ha vinto anche sette titoli mondiali e ottenuto 68 pole position." },
  // https://en.wikipedia.org/wiki/Michael_Schumacher · https://www.motorsportmagazine.com/database/drivers/michael-schumacher/
  { id: "1tfe1ds", c: "sport", d: "Quanti Gran Premi ha vinto in tutta la carriera il motociclista italiano Giacomo Agostini?", r: 122, m: 750, u: "vittorie", x: "Ha vinto anche 15 titoli mondiali, tra la classe 350 e la 500." },
  // https://en.wikipedia.org/wiki/Giacomo_Agostini · https://www.motogp.com/en/news/2024/06/18/el-rey-agostini/501274
  { id: "kp250a", c: "sport", d: "Quante medaglie olimpiche, in tutto, ha vinto lo schermidore italiano Edoardo Mangiarotti tra il 1936 e il 1960?", r: 13, m: 200, u: "medaglie", x: "6 ori, 5 argenti e 2 bronzi, tutti nella scherma, in cinque edizioni dei Giochi." },
  // https://www.olympedia.org/athletes/22677 · https://en.wikipedia.org/wiki/Edoardo_Mangiarotti
  { id: "bn9wt6", c: "record", d: "Quanti esemplari di Concorde, l'aereo supersonico, sono stati costruiti in tutto, compresi prototipi e collaudi?", r: 20, m: 1000, u: "aerei", x: "Solo 14 volarono in servizio con Air France e British Airways, 7 a testa." },
  // https://en.wikipedia.org/wiki/List_of_Concorde_aircraft · https://www.theregister.com/2023/10/24/20_years_concorde
  { id: "1ia9lye", c: "storia", d: "Quante gare (specialità) c'erano ai primi Giochi olimpici moderni, ad Atene nel 1896?", r: 43, m: 250, u: "gare", x: "Gareggiarono solo uomini." },
  // https://www.guinnessworldrecords.com/world-records/first-modern-olympic-games · https://en.wikipedia.org/wiki/1896_Summer_Olympics
  { id: "1lf30r9", c: "sport", d: "Quante partite di Coppa Davis ha giocato in carriera Nicola Pietrangeli, record assoluto della competizione?", r: 164, m: 4000, u: "partite", x: "Ne ha vinte 120, anche questo un record." },
  // https://en.wikipedia.org/wiki/Nicola_Pietrangeli · https://www.guinnessworldrecords.com/world-records/78485-most-davis-cup-appearances
  { id: "1ek9xv", c: "sport", d: "Quante volte il saltatore con l'asta Sergej Bubka ha migliorato il record del mondo, tra gara all'aperto e al coperto?", r: 35, m: 500, u: "volte", x: "17 all'aperto e 18 al coperto; il primo salto sopra i 6 metri è del 1985." },
  // https://en.wikipedia.org/wiki/Sergey_Bubka · https://worldathletics.org/news/news/hall-of-fame-profile-sergey-bubka-soviet-un
  { id: "vommo9", c: "sport", d: "Quante tappe su 15 vinse Alfredo Binda al Giro d'Italia del 1927?", r: 12, m: 20, u: "tappe", x: "Quell’anno vinse anche la classifica finale del Giro." },
  // https://www.ilfoglio.it/sport/2017/02/08/news/alfredo-binda-dominio-al-giro-d-italia-1927-meno-86-al-giro100-119157/ · https://en.wikipedia.org/wiki/1927_Giro_d%27Italia
  { id: "1nldb6q", c: "scienza", d: "Quanti metri è lungo il traforo ferroviario del Sempione, tra Svizzera e Italia (la prima galleria, aperta nel 1906)?", r: 19803, m: 500000, u: "metri", x: "Per molti anni fu la galleria ferroviaria più lunga del mondo." },
  // https://www.swissinfo.ch/eng/stately-simplon-celebrates-centenary/5202362 · https://en.wikipedia.org/wiki/Simplon_Tunnel
  { id: "cspze4", c: "scienza", d: "Quanti centimetri cubi (cc) era la cilindrata del motore della Fiat 500 «Topolino» del 1936?", r: 569, m: 20000, u: "cc", x: "Aveva quattro cilindri raffreddati ad acqua." },
  // https://en.wikipedia.org/wiki/Fiat_500_%22Topolino%22 · https://it.motor1.com/news/611793/fiat-500-topolino-motore/
  { id: "1473ks4", c: "sport", d: "Quanti Gran Premi ha vinto la Ferrari nella stagione 2004 di Formula 1, su 18 gare disputate?", r: 15, m: 20, u: "vittorie", x: "13 furono di Schumacher, un record per una stagione di allora, e 2 di Barrichello." },
  // https://www.autosport.com/f1/news/dream-season-says-brawn-5067385/5067385/ · https://en.wikipedia.org/wiki/2004_Formula_One_World_Championship
  { id: "owy33w", c: "italia", d: "Quante finestre ha la Reggia di Caserta, con tutte le sue facciate e i suoi cortili?", r: 1742, m: 100000, u: "finestre", x: "Dentro ci sono circa 1.200 stanze e 34 scale." },
  // https://cultura.gov.it/luogo/reggia-di-caserta-palazzo-reale · https://it.wikipedia.org/wiki/Reggia_di_Caserta
  { id: "12js804", c: "arte", d: "Quante colonne esterne circondano il Tempio della Concordia, nella Valle dei Templi di Agrigento?", r: 34, m: 600, u: "colonne", x: "Le colonne sono alte 6,75 metri e sono sei sui lati corti e tredici sui lunghi." },
  // https://www.italia.it/it/sicilia/agrigento/valle-dei-templi · https://www.lavalledeitempli.it/en/itineraries/temples-valley/concordia-temple/
  { id: "xhkqr4", c: "italia", d: "Quante campane ci sono nella cella campanaria della Torre pendente di Pisa?", r: 7, m: 50, u: "campane", x: "Ognuna ha un nome proprio: la più piccola si chiama Vespruccio." },
  // https://tg24.sky.it/cronaca/approfondimenti/torre-di-pisa · https://it.wikipedia.org/wiki/Torre_di_Pisa
  { id: "1w2xd9h", c: "italia", d: "Quanti metri è alto il Pirellone, il grattacielo Pirelli di Milano progettato da Gio Ponti?", r: 127, m: 4000, u: "metri", x: "Fu costruito tra il 1956 e il 1960 ed è in cemento armato." },
  // https://www.webuildvalue.com/it/curiosita/pirellone.html · https://it.wikipedia.org/wiki/Grattacielo_Pirelli
  { id: "1bt3m9y", c: "arte", d: "Quante arcate in tutto ha il Palazzo della Civiltà Italiana, il Colosseo Quadrato dell'EUR a Roma?", r: 216, m: 5000, u: "arcate", x: "Su ogni facciata ci sono 54 arcate: nove in fila e sei in altezza." },
  // https://www.turismoroma.it/it/luoghi/palazzo-della-civilt%C3%A0-italiana · https://it.wikipedia.org/wiki/Palazzo_della_Civilt%C3%A0_Italiana
  { id: "qng4h8", c: "italia", d: "Quanti gradini ha la scalinata di Santa Maria del Monte a Caltagirone, decorata con le maioliche?", r: 142, m: 1000, u: "gradini", x: "Il 24 e 25 luglio la illuminano circa 4.000 lumini a olio; la scala è lunga circa 130 metri." },
  // https://www.italia.it/it/sicilia/chiesa-di-s-maria-del-monte · https://en.wikipedia.org/wiki/Staircase_of_Santa_Maria_del_Monte
  { id: "uyxx1o", c: "italia", d: "Quante colonne ha il grande tempio dorico di Segesta, in Sicilia, rimasto incompiuto?", r: 36, m: 300, u: "colonne", x: "Non fu mai finito: dentro non c'è nemmeno la cella." },
  // https://travel.thewom.it/italia/sicilia/tempio-di-segesta.html · https://www.italia.it/it/sicilia/calatafimi/luoghi-della-cultura/parco-archeologico-di-segesta
  { id: "kli0lh", c: "italia", d: "Quanti baluardi (bastioni) ha la cinta di mura rinascimentali di Lucca?", r: 11, m: 50, u: "baluardi", x: "Le mura sono lunghe circa 4,2 km e in cima ci sono viali alberati." },
  // https://www.visittuscany.com/it/attrazioni/le-mura-di-lucca/ · https://en.wikipedia.org/wiki/Walls_of_Lucca
  { id: "1rqyxex", c: "record", d: "Quante stanze ha in tutto Buckingham Palace, la residenza reale di Londra, bagni e uffici compresi?", r: 775, m: 10000, u: "stanze", x: "Di queste, 78 sono bagni, 92 uffici e 188 camere per il personale." },
  // https://www.royal.uk/royal-residences-buckingham-palace · https://en.wikipedia.org/wiki/Buckingham_Palace
  { id: "rfb82m", c: "storia", d: "In quanti giorni, secondo l'iscrizione sul monumento, doveva essere finita la Piramide Cestia di Roma?", r: 330, m: 2500, u: "giorni", x: "Lo dice la sua iscrizione in latino: «diebus CCCXXX». La piramide è alta più di 36 metri." },
  // https://turismoroma.it/en/places/pyramid-caius-cestius · https://it.wikipedia.org/wiki/Piramide_Cestia
  { id: "jqxmqb", c: "arte", d: "Quanti centimetri è alta la Maestà di Ognissanti di Giotto, il grande dipinto su tavola agli Uffizi?", r: 325, m: 5000, u: "centimetri", x: "È larga 204 centimetri: una tavola alta più di tre metri." },
  // https://www.uffizi.it/en/artworks/virgin-and-child-enthroned-surrounded-by-angels-and-saints-ognissanti-maesta · https://en.wikipedia.org/wiki/Ognissanti_Madonna
  { id: "jm49pq", c: "natura", d: "Quanti mesi dura la gravidanza di un'elefantessa africana, tra le più lunghe dei mammiferi di terra?", r: 22, m: 150, u: "mesi", x: "Per l'elefante asiatico si va da 18 a 22 mesi." },
  // https://en.wikipedia.org/wiki/African_elephant · https://www.ifaw.org/journal/animals-with-long-gestations
  { id: "10qpjpw", c: "natura", d: "Quanti cromosomi ha un mulo, figlio di una cavalla e di un asino?", r: 63, m: 1000, u: "cromosomi", x: "32 vengono dalla cavalla e 31 dall'asino." },
  // https://en.wikipedia.org/wiki/Mule · https://horses.extension.org/why-can-mules-not-reproduce/
  { id: "1r7kixz", c: "natura", d: "Quanti cuori ha un polpo?", r: 3, m: 20, u: "cuori", x: "Uno porta il sangue al corpo, gli altri due alle branchie." },
  // https://en.wikipedia.org/wiki/Common_octopus · https://www.discoverwildlife.com/animal-facts/marine-animals/why-octopuses-have-three-hearts-when-three-are-better-than-one
  { id: "1l9mf06", c: "corpo", d: "Quanti denti da latte ha un bambino quando ha messo tutta la prima dentatura?", r: 20, m: 400, u: "denti", x: "Sono già tutti nelle gengive alla nascita; verso i 6 anni cominciano a lasciare il posto a quelli nuovi." },
  // https://www.mouthhealthy.org/all-topics-a-z/baby-teeth · https://myhealth.alberta.ca/Health/pages/conditions.aspx?hwid=ug3196
  { id: "uht8c3", c: "corpo", d: "Quanti muscoli fanno muovere ogni singolo occhio?", r: 6, m: 100, u: "muscoli", x: "Quattro dritti e due obliqui." },
  // https://pmc.ncbi.nlm.nih.gov/articles/PMC4330271 · https://en.wikipedia.org/wiki/Extraocular_muscles
  { id: "16wqk35", c: "italia", d: "Quanti metri è alto il salto della Cascata del Toce, in Piemonte?", r: 143, m: 1500, u: "metri", x: "Si vede in piena solo d'estate, da giugno a settembre: nel resto dell'anno l'acqua serve per produrre elettricità." },
  // https://it.wikipedia.org/wiki/Cascata_del_Toce · https://www.italia.it/it/piemonte/verbania/cascata-del-toce
  { id: "qjacrp", c: "natura", d: "Quanti giorni deve covare una gallina un uovo fecondato prima che si schiuda il pulcino?", r: 21, m: 400, u: "giorni", x: "Per un'anatra servono 28 giorni, per una quaglia 17-18." },
  // https://extension.umd.edu/resource/hatching-eggs-home-fs-1114 · https://lancaster.unl.edu/4h/embryology/candling
  { id: "jh12nx", c: "natura", d: "Quanti denti ha in bocca un coniglio adulto?", r: 28, m: 200, u: "denti", x: "I loro denti non smettono mai di crescere, per questo i conigli rosicchiano sempre." },
  // https://rabbit.org/?p=3484 · https://www.pdsa.org.uk/pet-help-and-advice/pet-health-hub/other-veterinary-advice/how-to-check-your-rabbits-teeth
  { id: "2c5v2y", c: "corpo", d: "Quante paia di nervi escono direttamente dal cervello di una persona (i nervi cranici)?", r: 12, m: 300, u: "paia", x: "Il primo è quello dell’olfatto, il secondo quello della vista." },
  // https://medlineplus.gov/ency/imagepages/20013.htm · https://en.wikipedia.org/wiki/Cranial_nerves
  { id: "7bkj4z", c: "natura", d: "Quanti occhi ha in tutto un'ape mellifera, contando anche quelli piccolini sopra la testa?", r: 5, m: 25, u: "occhi", x: "Due sono grandi ai lati, tre piccoli in cima alla testa che sentono la luce." },
  // https://www.iflscience.com/how-many-eyes-do-bees-have-76910 · https://pmc.ncbi.nlm.nih.gov/articles/PMC3928595
  { id: "1iy7a6y", c: "italia", d: "Da quanti sistemi montuosi separati è formato il sito UNESCO delle Dolomiti?", r: 9, m: 100, u: "sistemi", x: "L'UNESCO le ha riconosciute nel 2009; sono divise da valli e fiumi." },
  // https://www.provincia.tn.it/en/News/Insights/The-Dolomites-a-World-Heritage-Site · https://www.dolomiti.it/en/passes-and-mountains/dolomites-unesco-world-heritage
  { id: "1cc7s9x", c: "cibo", d: "Quanti chili pesava l'arancino gigante da record Guinness fatto a Messina nel 2023? (arrotonda al chilo)", r: 56, m: 1000, u: "chili", x: "Era alto 60 cm e largo 55 cm, ed è stato fatto in piazza Duomo." },
  // https://www.guinnessworldrecords.com/news/commercial/2023/11/worlds-largest-arancino-fed-hundreds-of-people-after-being-unveiled-in-italy-761240 · https://www.balarm.it/news/in-sicilia-c-e-l-arancino-piu-grande-al-mondo-il-nuovo-record-supera-i-56-chili-di-bonta-139766
  { id: "60tz5b", c: "cibo", d: "Quanti chili deve pesare al minimo una forma di Grana Padano DOP?", r: 24, m: 250, u: "chili", x: "Il peso massimo permesso è 40 chili." },
  // https://www.granapadano.it/it-it/larte-del-saper-fare/il-prodotto-iconico/le-caratteristiche-di-grana-padano/ · https://it.wikipedia.org/wiki/Grana_Padano
  { id: "12wj2tv", c: "cibo", d: "Quanti grammi di Parmigiano Reggiano nel ripieno del tortellino depositato a Bologna (per circa 1.000 tortellini)?", r: 450, m: 10000, u: "grammi", x: "Con 300 g ciascuno di lombo di maiale, prosciutto crudo e mortadella." },
  // https://www.bolognawelcome.com/home/vivi/food-drink/tradizione-culinaria/le-ricette-tradizionali/tortellini-in-brodo · https://www.ilrestodelcarlino.it/bologna/cronaca/tortellini-vera-ricetta-28454b7e
  { id: "npx6jd", c: "arte", d: "Quanti bassorilievi decorano la Fontana Maggiore di Perugia, costruita nel Duecento?", r: 50, m: 250, u: "bassorilievi", x: "Oltre ai bassorilievi la fontana ha 24 statue." },
  // https://www.comune.perugia.it/?p=2716 · https://museionline.info/perugia-musei-e-monumenti/fontana-maggiore-perugia
  { id: "1dy3ii5", c: "arte", d: "Quanti palchi, compresi quelli di proscenio, prevedeva il progetto originale del Teatro San Carlo di Napoli?", r: 184, m: 1000, u: "palchi", x: "Erano disposti in sei ordini, più un grande palco reale." },
  // https://cultura.gov.it/luogo/teatro-san-carlo · https://en.wikipedia.org/wiki/Teatro_di_San_Carlo
  { id: "12vmxmb", c: "italia", d: "Quanti metri è lungo il Ponte di Rialto, a Venezia, da una riva all'altra del Canal Grande?", r: 48, m: 2000, u: "metri", x: "È largo 22 metri e ha tre passaggi: quello centrale è pieno di botteghe." },
  // https://www.italia.it/it/veneto/venezia/ponte-di-rialto · https://travel.thewom.it/italia/veneto/venezia/ponte-rialto.html
  { id: "c5nsbo", c: "arte", d: "Quanti metri misura il diametro massimo del Teatro antico di Taormina?", r: 109, m: 2000, u: "metri", x: "La cavea è divisa in nove settori." },
  // https://www.balarm.it/luoghi/teatro-antico-di-taormina-taormina-1870 · https://www.museionline.info/sicilia-musei-monumenti/teatro-antico-di-taormina
  { id: "bbn87v", c: "storia", d: "Quanti ordini di gradini aveva in origine la cavea del Teatro Greco di Siracusa?", r: 67, m: 500, u: "ordini", x: "Oggi ne restano solo 46." },
  // https://www.italia.it/it/sicilia/trapani/teatro-greco-di-siracusa · https://it.wikipedia.org/wiki/Teatro_greco_(Siracusa)
  { id: "6f4f49", c: "sport", d: "Quanti millimetri è largo il bersaglio delle freccette da gara, dal bordo esterno del doppio all’altro?", r: 340, m: 10000, u: "mm", x: "Tutta la tavola, con il bordo, è larga 451 mm." },
  // https://site.dartswdf.com/rules/approved-by-wdf/ · https://en.wikipedia.org/wiki/Darts
  { id: "13gzxyy", c: "sport", d: "Quanti centimetri è largo il bersaglio del tiro con l’arco olimpico, quello dei 70 metri?", r: 122, m: 1000, u: "cm", x: "Il 10 al centro è largo appena 12,2 cm." },
  // https://worldarchery.org/Target-Archery · https://en.wikipedia.org/wiki/Target_archery
  { id: "vqhhl5", c: "spettacolo", d: "Circa quante canne ha il grande organo del Duomo di Milano?", r: 15800, m: 200000, u: "canne", x: "La più alta supera i 9 metri, la più piccola misura pochi centimetri." },
  // https://www.fondazionebracco.com/wp-content/uploads/Comunicato-Stampa-15.800-note-per-il-Duomo-di-Milano.pdf · https://www.milanofree.it/tradizioni/storia/organi-storici-nelle-chiese-di-milano.html
  { id: "1xcrftg", c: "spettacolo", d: "Quante corde ha un'arpa da concerto moderna, quella a pedali che si vede in orchestra?", r: 47, m: 1000, u: "corde", x: "Ha sette pedali, uno per ogni nota: ognuno cambia tutte le corde di quella nota." },
  // https://philharmonia.co.uk/explore/instruments/harp · https://en.wikipedia.org/wiki/Pedal_harp
  { id: "1ad7wf8", c: "sport", d: "Quanti millimetri è lungo il piano di gioco di un tavolo da snooker ufficiale, misurato dentro le sponde?", r: 3569, m: 50000, u: "mm", x: "Il piano di gioco è largo 1.778 millimetri." },
  // https://wpbsa.com/wp-content/uploads/Rulebook-Website-Updated-May-2022.pdf · https://club-snooker.web.cern.ch/rules.html
  { id: "al7b3a", c: "sport", d: "Quanti centimetri è lungo un campo da tennis, da una linea di fondo all'altra?", r: 2377, m: 100000, u: "cm", x: "La rete è alta 91,4 cm al centro, dove è tenuta ferma da una fascia." },
  // https://www.itftennis.com/media/7221/2026-rules-of-tennis-english.pdf · https://en.wikipedia.org/wiki/Tennis_court
  { id: "yi5qv8", c: "sport", d: "Quanti grammi può pesare al massimo un pallone da calcio all'inizio di una partita, secondo le regole internazionali?", r: 450, m: 10000, u: "grammi", x: "Il minimo è 410 g. La circonferenza deve stare tra 68 e 70 cm." },
  // https://www.theifab.com/laws/chapter/22/section/32 · https://www.thefa.com/football-rules-governance/lawsandrules/laws/football-11-11/law-2---the-ball
  { id: "148z49u", c: "sport", d: "Quanti centimetri è lungo il tavolo da ping pong da gara?", r: 274, m: 10000, u: "cm", x: "È largo 152,5 cm e il piano sta a 76 cm da terra." },
  // https://tabletennisengland.co.uk/content/uploads/2024/07/Laws-2023-24-July-24.pdf · https://dlgsc.wa.gov.au/sport-and-recreation/sports-dimensions-guide/table-tennis
  { id: "1ns4wd5", c: "spettacolo", d: "Quanti territori ci sono sulla mappa del mondo del gioco da tavolo Risiko (Risk) classico?", r: 42, m: 1000, u: "territori", x: "Sono divisi in sei continenti, e il mazzo ha una carta per ogni territorio." },
  // https://consumercare.hasbro.com/api/download/B7404_en-us · https://en.wikipedia.org/wiki/Risk_(game)
  { id: "qg0zxn", c: "spettacolo", d: "Quanti blocchi di legno ci sono nella torre del Jenga classico?", r: 54, m: 250, u: "blocchi", x: "Si montano in 18 piani da tre blocchi ciascuno." },
  // https://consumercare.hasbro.com/en-ca/product/classic-jenga/2622533E-5056-9047-F5C4-A77AA2A86686 · https://en.wikipedia.org/wiki/Jenga
  { id: "13asmuq", c: "sport", d: "Quanti metri è lungo un campo da basket secondo le regole della FIBA, usate alle Olimpiadi?", r: 28, m: 500, u: "metri", x: "È largo 15 metri. Tutto misurato dall'interno delle linee." },
  // https://assets.fiba.basketball/image/upload/documents-corporate-fiba-official-rules-2024-v10.pdf · https://en.wikipedia.org/wiki/Basketball_court
];

/* Le domande di «Indovina il Numero» (id stima). FATTO DA D:/SG-stima-prove/domande/fai-dati.js: non cambiarlo a mano,
   rifallo da lì. Domande sul gruppo: «Che percentuale di noi…?». id = dal testo (memoria delle uscite). */
window.SG_STIMA_GRUPPO = [
  { id: "1qafmor", d: "Che percentuale di noi sopravviverebbe a un'apocalisse zombie?" },
  { id: "wudq7y", d: "Che percentuale di noi saprebbe montare un mobile IKEA senza guardare le istruzioni?" },
  { id: "17stjf9", d: "Che percentuale di noi resisterebbe una settimana intera senza telefono?" },
  { id: "9tv44k", d: "Che percentuale di noi saprebbe fare una carbonara come si deve, senza panna?" },
  { id: "11n41sa", d: "Che percentuale di noi vincerebbe un quiz in TV?" },
  { id: "1itcyon", d: "Che percentuale di noi resisterebbe un mese su un'isola deserta?" },
  { id: "13b6iy3", d: "Che percentuale di noi canterebbe al karaoke stasera, se ci fosse?" },
  { id: "1dn1yiw", d: "Che percentuale di noi, al ristorante, prende quasi sempre lo stesso piatto?" },
  { id: "1wwah1z", d: "Che percentuale di noi si perderebbe in una città nuova senza il navigatore?" },
  { id: "savhqg", d: "Che percentuale di noi sa cambiare una gomma bucata senza aiuto?" },
  { id: "1sifc9h", d: "Che percentuale di noi andrebbe a vivere all'estero per un anno, se potesse?" },
  { id: "18oyz8e", d: "Che percentuale di noi farebbe bella figura in un reality show?" },
  { id: "ekuq9c", d: "Che percentuale di noi riuscirebbe a non parlare per un'intera cena?" },
  { id: "13l2iec", d: "Che percentuale di noi capisce chi è il colpevole di un giallo prima della fine?" },
  { id: "1tya0gs", d: "Che percentuale di noi si sveglierebbe alle 5 per vedere l'alba al mare?" },
  { id: "r31xiq", d: "Che percentuale di noi salirebbe sul primo razzo turistico per lo spazio?" },
  { id: "1u0z0ir", d: "Che percentuale di noi conosce tutte le parole dell'inno di Mameli?" },
  { id: "z05j8o", d: "Che percentuale di noi preferisce la pizza al sushi?" },
  { id: "2l38lb", d: "Che percentuale di noi si addormenterebbe a metà di un film lento?" },
  { id: "gby9ln", d: "Che percentuale di noi sarebbe ancora in piedi alle 4 di notte a una festa?" },
  { id: "moixqh", d: "Che percentuale di noi resisterebbe una giornata intera senza guardare i social?" },
  { id: "padit5", d: "Che percentuale di noi mangerebbe un piatto piccantissimo senza chiedere acqua?" },
  { id: "1ybzzoy", d: "Che percentuale di noi farebbe un tuffo in mare a dicembre per una scommessa?" },
  { id: "14xn0iv", d: "Che percentuale di noi camminerebbe per dieci chilometri per arrivare a una pizzeria?" },
  { id: "1utsqml", d: "Che percentuale di noi riuscirebbe a non guardare il telefono per tutto un pranzo?" },
  { id: "1njxx9i", d: "Che percentuale di noi canterebbe l'inno di una squadra del cuore davanti a degli sconosciuti?" },
  { id: "jmu9a", d: "Che percentuale di noi riuscirebbe a stare in equilibrio su una gamba sola per un minuto?" },
  { id: "4yrbnh", d: "Che percentuale di noi vincerebbe una gara a chi mangia più panini in cinque minuti?" },
  { id: "ds4911", d: "Che percentuale di noi resisterebbe a non spoilerare il finale di una serie agli altri?" },
  { id: "9x4npg", d: "Che percentuale di noi riuscirebbe a svegliarsi alle 6 per una gita senza lamentarsi?" },
  { id: "nz1ojj", d: "Che percentuale di noi imparerebbe una coreografia di ballo in una sera?" },
  { id: "14gasrw", d: "Che percentuale di noi riuscirebbe a organizzare una cena a sorpresa senza far scoprire nulla?" },
  { id: "1g3174g", d: "Che percentuale di noi dormirebbe una notte in tenda sotto la pioggia?" },
  { id: "1x5z60z", d: "Che percentuale di noi direbbe una parola inventata con totale sicurezza e convincerebbe tutti?" },
  { id: "1vyxitc", d: "Che percentuale di noi saprebbe tenere un discorso di tre minuti su un argomento a caso?" },
  { id: "emcofr", d: "Che percentuale di noi riuscirebbe a stare un'intera giornata dicendo solo la verità?" },
  { id: "1481jtc", d: "Che percentuale di noi vincerebbe a carte contro il campione di scopa del bar?" },
  { id: "s5ihfv", d: "Che percentuale di noi arriva in ritardo ogni volta che c'è un appuntamento?" },
  { id: "1n2uc3v", d: "Che percentuale di noi controlla il telefono appena apre gli occhi la mattina?" },
  { id: "97frjg", d: "Che percentuale di noi ha almeno un messaggio vocale lunghissimo da ascoltare ancora?" },
  { id: "a3590", d: "Che percentuale di noi rimanda la sveglia almeno due volte?" },
  { id: "19u2qsc", d: "Che percentuale di noi si dimentica dove ha lasciato le chiavi di casa almeno una volta al mese?" },
  { id: "spggb7", d: "Che percentuale di noi apre il frigo senza avere davvero fame, solo per guardare?" },
  { id: "1394cfq", d: "Che percentuale di noi ha più di dieci app sul telefono che non usa mai?" },
  { id: "1wcjt9i", d: "Che percentuale di noi risponde ai messaggi dopo ore, anche se li ha già letti?" },
  { id: "lpyd44", d: "Che percentuale di noi canta sotto la doccia a voce alta?" },
  { id: "119q8hu", d: "Che percentuale di noi ha lasciato almeno una serie a metà e non la finirà mai?" },
  { id: "17nt797", d: "Che percentuale di noi parla ad alta voce, con nessuno intorno, mentre cucina o cammina?" },
  { id: "15vqwhi", d: "Che percentuale di noi ha una canzone che ascolta in loop da settimane?" },
  { id: "1qlktui", d: "Che percentuale di noi prende il caffè anche quando non ne ha davvero bisogno?" },
  { id: "1aajpsb", d: "Che percentuale di noi si perde a guardare video senza senso fino a tardi?" },
  { id: "1mghj5r", d: "Che percentuale di noi conserva scatole e sacchetti che pensa di riutilizzare?" },
  { id: "ggz05s", d: "Che percentuale di noi sistema le cose in ordine solo quando arrivano ospiti?" },
  { id: "wwlwl7", d: "Che percentuale di noi manda ogni tanto un messaggio e poi lo cancella prima di inviarlo?" },
  { id: "gurblt", d: "Che percentuale di noi ha il telefono sempre quasi scarico?" },
  { id: "cv0gg4", d: "Che percentuale di noi dice «arrivo tra cinque minuti» quando è ancora a casa?" },
  { id: "1cfsf17", d: "Che percentuale di noi ha più foto di cibo che di persone nel telefono?" },
  { id: "v378cj", d: "Che percentuale di noi legge le istruzioni solo dopo aver rotto qualcosa?" },
  { id: "1ps6ouf", d: "Che percentuale di noi preferisce una serata sul divano a un'uscita in locale?" },
  { id: "18rtytp", d: "Che percentuale di noi arriva in anticipo a qualsiasi cena o festa?" },
  { id: "1l3a416", d: "Che percentuale di noi ballerebbe anche senza che parta musica, solo per rompere il ghiaccio?" },
  { id: "f4x4kd", d: "Che percentuale di noi resta fino a chiusura quando c'è una festa?" },
  { id: "s969qv", d: "Che percentuale di noi rimane a chiacchierare in cucina durante le feste?" },
  { id: "ae30o7", d: "Che percentuale di noi porterebbe un dolce fatto in casa a una cena?" },
  { id: "m5kk4k", d: "Che percentuale di noi farebbe volentieri una gita fuori porta all'ultimo momento?" },
  { id: "17rfhg2", d: "Che percentuale di noi conosce il ritornello di almeno cinque canzoni dei tempi dei nonni?" },
  { id: "1mwl1eb", d: "Che percentuale di noi dopo una serata fuori, torna a casa senza salutare nessuno?" },
  { id: "vzbro4", d: "Che percentuale di noi accetterebbe di fare da DJ a una festa e scegliere tutte le canzoni?" },
  { id: "e1kivp", d: "Che percentuale di noi ha mai finto di divertirsi a una festa per andare via presto?" },
  { id: "10oo3g7", d: "Che percentuale di noi riuscirebbe a organizzare un aperitivo con tutti in meno di dieci minuti?" },
  { id: "10e51ua", d: "Che percentuale di noi farebbe il bagno di mezzanotte in estate in un posto sconosciuto?" },
  { id: "apa05j", d: "Che percentuale di noi resta a giocare a un gioco da tavolo anche quando sta perdendo?" },
  { id: "1gujriw", d: "Che percentuale di noi partecipa volentieri a una caccia al tesoro tra le strade della città?" },
  { id: "c1t3qb", d: "Che percentuale di noi balla davanti a tutti in pizzeria se parte la canzone giusta?" },
  { id: "1phm1mn", d: "Che percentuale di noi accetterebbe di dormire a casa di un amico senza averlo programmato?" },
  { id: "1le9ero", d: "Che percentuale di noi vincerebbe una caccia al tesoro in un castello pieno di enigmi?" },
  { id: "2odi1t", d: "Che percentuale di noi andrebbe a vivere in una casa sull'albero per un anno?" },
  { id: "djlbrw", d: "Che percentuale di noi tornerebbe nel passato per vedere i dinosauri dal vivo?" },
  { id: "nlqzge", d: "Che percentuale di noi salterebbe in un portale verso un mondo che non conosce?" },
  { id: "1hxbwqe", d: "Che percentuale di noi resisterebbe a una notte in una casa stregata?" },
  { id: "9jpmd1", d: "Che percentuale di noi vincerebbe un reality show di cucina?" },
  { id: "1c61ool", d: "Che percentuale di noi farebbe amicizia con un alieno atterrato nel giardino?" },
  { id: "biyhet", d: "Che percentuale di noi saprebbe guidare un trattore in un campo se fosse l'unica via di fuga?" },
  { id: "uq3drw", d: "Che percentuale di noi ce la farebbe a scappare da un orso tra i monti?" },
  { id: "vhkx7q", d: "Che percentuale di noi sopravviverebbe a un ascensore bloccato per tre ore insieme a tutti noi?" },
  { id: "1yytugr", d: "Che percentuale di noi accetterebbe di fare il turno di notte in un faro isolato per un mese?" },
  { id: "1b305bp", d: "Che percentuale di noi resisterebbe a un weekend senza elettricità in una baita?" },
  { id: "g4i9cb", d: "Che percentuale di noi saprebbe costruire una zattera con tre bottiglie e una corda?" },
  { id: "adkon2", d: "Che percentuale di noi ce la farebbe a vivere come un pirata sulla nave per una settimana?" },
  { id: "1e0p9uw", d: "Che percentuale di noi accetterebbe di essere il capo di tutti noi per una giornata?" },
  { id: "1jspuho", d: "Che percentuale di noi andrebbe in vacanza su un'isola senza sapere in anticipo dove?" },
  { id: "u29c3w", d: "Che percentuale di noi farebbe parte di una banda di supereroi, se potesse scegliersi il potere?" },
  { id: "1pt26pk", d: "Che percentuale di noi preferisce il dolce al salato a colazione?" },
  { id: "10kyjxb", d: "Che percentuale di noi mette lo zucchero nel caffè?" },
  { id: "1bhu329", d: "Che percentuale di noi mangia la pizza con la forchetta e il coltello?" },
  { id: "fyx4zo", d: "Che percentuale di noi preferisce l'inverno all'estate?" },
  { id: "1mwqw1h", d: "Che percentuale di noi guarda i film in lingua originale con i sottotitoli?" },
  { id: "19e3xif", d: "Che percentuale di noi preferisce il gelato al cioccolato a quello alla frutta?" },
  { id: "1r0z1rl", d: "Che percentuale di noi mangia il pane con il gelato?" },
  { id: "1h8dtg", d: "Che percentuale di noi preferisce un libro a una serie TV?" },
  { id: "vaowfj", d: "Che percentuale di noi ascolta musica a tutto volume quando in casa non c'è nessuno?" },
  { id: "xi9i5m", d: "Che percentuale di noi preferisce le vacanze in montagna a quelle in città d'arte?" },
  { id: "1w59roq", d: "Che percentuale di noi mette il ketchup su qualsiasi cosa?" },
  { id: "8jvg6w", d: "Che percentuale di noi preferisce il caffè freddo a quello caldo?" },
  { id: "snvum2", d: "Che percentuale di noi ama i film horror?" },
  { id: "1t2dl79", d: "Che percentuale di noi preferisce i cani ai gatti?" },
  { id: "1d1iekz", d: "Che percentuale di noi preferisce il pandoro al panettone?" },
  { id: "4zqf51", d: "Che percentuale di noi mangia la crosta della pizza fino all'ultimo morso?" },
  { id: "1ofocqn", d: "Che percentuale di noi preferisce vedere un film al cinema che a casa?" },
  { id: "9o2dhg", d: "Che percentuale di noi preferisce il tramonto all'alba?" },
  { id: "1h1ccvy", d: "Che percentuale di noi ha una squadra del cuore e ne parla ogni volta che può?" },
  { id: "1wg8fgl", d: "Che percentuale di noi sa fare un nodo alla cravatta senza cercare un video?" },
  { id: "97siwj", d: "Che percentuale di noi sa montare una tenda in meno di venti minuti?" },
  { id: "o7x5kv", d: "Che percentuale di noi sa riconoscere almeno dieci specie di albero?" },
  { id: "rwjh97", d: "Che percentuale di noi sa disegnare un cavallo che si capisca che è un cavallo?" },
  { id: "xpsn0d", d: "Che percentuale di noi sa suonare almeno una canzone con uno strumento musicale?" },
  { id: "1umv8h7", d: "Che percentuale di noi sa fare l'origami della gru senza istruzioni?" },
  { id: "bsq6y8", d: "Che percentuale di noi sa preparare un tiramisù perfetto?" },
  { id: "1cakxbi", d: "Che percentuale di noi saprebbe indicare il nord senza bussola né telefono?" },
  { id: "1cazxpi", d: "Che percentuale di noi sa fischiare forte con due dita?" },
  { id: "1x4nvz0", d: "Che percentuale di noi sa fare la ruota?" },
  { id: "mdmt71", d: "Che percentuale di noi sa imitare la voce di un personaggio famoso in modo riconoscibile?" },
  { id: "tv2x3j", d: "Che percentuale di noi sa fare un buon caffè con la moka senza bruciarlo?" },
  { id: "1sl3b2l", d: "Che percentuale di noi sa stirare una camicia senza farla peggio di prima?" },
  { id: "1ro2eqf", d: "Che percentuale di noi sa spiegare a un bambino come funziona un arcobaleno?" },
  { id: "1b2bnv", d: "Che percentuale di noi sa ricordarsi almeno cinque numeri di telefono a memoria?" },
  { id: "9abybw", d: "Che percentuale di noi sa parlare almeno un po' una lingua straniera?" },
  { id: "1m2edxp", d: "Che percentuale di noi sa accendere un fuoco in modo sicuro, senza accendino?" },
  { id: "1ur89t6", d: "Che percentuale di noi sa raccontare una barzelletta senza sbagliare la battuta finale?" },
  { id: "9geao1", d: "Che percentuale di noi sa fare una torta senza guardare la ricetta?" },
  { id: "1i4cmad", d: "Che percentuale di noi sa lanciare un sasso e farlo rimbalzare tre volte sull'acqua?" },
  { id: "1rqb0yv", d: "Che percentuale di noi riuscirebbe a fare il verso di un animale così bene da farlo rispondere?" },
  { id: "evf2oa", d: "Che percentuale di noi preferisce le patatine fritte al purè?" },
  { id: "1gjbm7s", d: "Che percentuale di noi aspetterebbe la mezzanotte di Capodanno all'aperto con un freddo cane?" },
  { id: "1ah332f", d: "Che percentuale di noi riuscirebbe a non ridere per un minuto fissando un'altra persona negli occhi?" },
  { id: "19ys2wc", d: "Che percentuale di noi vivrebbe una settimana senza orologi, seguendo solo il sole?" },
  { id: "jpjb50", d: "Che percentuale di noi farebbe il giro del mondo senza parlare una lingua straniera?" }
];

/* =========================================================
   🎯 Indovina il Numero (id «stima») — 🧰 creato il 4 dic 2026 con .agents/skills/nuovo-gioco/crea-gioco.js
   Il gioco delle stime: a ogni domanda tutti danno un NUMERO in segreto (dal 5 dic 2026 la COLONNA che si riempie col dito,
   sulla scala della domanda, con la precisione e ‹ ›),
   poi le stime in fila, ognuno punta 2 fiche sulla stima che crede più vicina, il numero vero sale con suspense:
   vince la stima più vicina (🎯 Centro! entro l'1%). Le domande sul gruppo («Che percentuale di noi…?»): vince chi
   va più vicino alla media. Online (host-autoritativo, dal modello) e sullo stesso telefono (lo stesso motore, senza rete).
   Decisioni: docs/giochi/stima.md · lavoro, studio e foto: D:/SG-stima-prove/LEGGIMI.md
   ========================================================= */
(function () {
  "use strict";

  var ID = "stima";
  var MIN = 2, MAX = 10;
  // (6 dic 2026) si gioca da 2. I trofei restano da 3 in su; le domande su di noi pure: in 2 la media è sempre a metà strada tra
  // le due stime, quindi sarebbero SEMPRE pari (al loro posto una domanda vera, `unaVera`)
  var MIN_TROFEI = 3, MIN_GRUPPO = 3;
  var RESPIRO = 5;                     // i secondi di respiro quando la partita riprende (gli amici intanto rientrano)
  var RITARDATARI = "turno";           // chi arriva a partita cominciata entra alla domanda dopo, con 0 punti
  // i tempi (online)
  var T_STIMA = 45, T_FICHE = 25, T_AVANTI = 15, ANIM = 5600, GRAZIA = 900;
  // i punti
  var CENTRO = 0.01, P_VICINO = 300, P_CENTRO = 200, P_FICHE = 100, P_GRUPPO = [300, 150, 50];
  var MAXV = 10000000;
  var CAT = { italia: "📍 Italia", arte: "🎨 Arte", cibo: "🍝 Cibo", corpo: "🫀 Corpo umano", natura: "🦁 Natura", spazio: "🚀 Spazio",
    scienza: "🔬 Scienza", record: "🏆 Record", sport: "⚽ Sport", spettacolo: "🎬 Spettacolo", storia: "📜 Storia" };
  var COLORI = ["#ff4f86", "#4fd8ff", "#ffc247", "#3ee0a8", "#b39bff", "#ff9a4a", "#8be36b", "#ff7ad9", "#6fa8ff", "#e6e8f2"];

  function fmtN(n) { var s = String(Math.round(Math.abs(n || 0))).replace(/\B(?=(\d{3})+(?!\d))/g, "."); return (n < 0 ? "−" : "") + s; }   // 1.000
  function avatarValido(o) { return o && typeof o === "object" && JSON.stringify(o).length < 3000 ? o : null; }
  function colDi(om, i) { try { if (om && om.g && window.SGGettone && SGGettone.colore) { var c = SGGettone.colore(om); if (c) return c; } } catch (e) {} return COLORI[i % COLORI.length]; }
  function classificaDa(lista) {
    var ord = lista.slice().sort(function (a, b) { return b.punti - a.punti; });
    return ord.map(function (p) { return { id: p.id, nome: p.nome, punti: p.punti, pos: 1 + ord.filter(function (q) { return q.punti > p.punti; }).length }; });
  }
  function mischia(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), x = a[i]; a[i] = a[j]; a[j] = x; } return a; }
  // le cifre: la scala si ferma sulla 2ª cifra che conta, le ‹ › muovono la 3ª
  function sig(v, n) { if (v < 1) return 1; var e = Math.floor(Math.log10(v)) - n + 1, p = Math.pow(10, e); return Math.max(1, Math.round(Math.round(v / p) * p)); }
  function passo3(v) { return Math.max(1, Math.pow(10, Math.floor(Math.log10(Math.max(1, v))) - 2)); }

  // =========================================================
  //  LA SCALA DI OGNI DOMANDA (5 dic 2026, regola del proprietario: D:/SG-stima-prove/grafica/SCALA.md)
  //  Da 1 al numero più ASSURDO che una persona potrebbe ancora dire (il campo m della domanda: dal buon senso, scelto col seme tra
  //  metà, lo stesso e il doppio; lo scrive D:/SG-stima-prove/domande/fai-dati.js). La CURVA è una sola per tutte le domande e dipende
  //  solo dal massimo, mai dalla risposta: su tutte le domande insieme la risposta cade in ogni punto della scala con la stessa
  //  probabilità, quindi guardare la scala non dice dove sta (misurato su tutte le 303: grafica/curva2-rapporto.txt).
  //  I nodi: [log10 di (v − 1)/(max − 1), altezza da 0 a 1] (grafica/curva-finale.json). Le domande su di noi: da 0 a 100%.
  // =========================================================
  var NODI = [[-1.95, 0.05], [-1.35, 0.275], [-1.17, 0.5], [-0.88, 0.725], [-0.25, 0.95], [0, 1]];
  function posCurva(v, max) {
    if (v <= 1) return 0;
    var x = (v - 1) / (max - 1), L = Math.log10(Math.max(1e-12, x)), N = NODI;
    if (L <= N[0][0]) return N[0][1] * x / Math.pow(10, N[0][0]);
    for (var i = 1; i < N.length; i++) if (L <= N[i][0]) return N[i - 1][1] + (L - N[i - 1][0]) / (N[i][0] - N[i - 1][0]) * (N[i][1] - N[i - 1][1]);
    return 1;
  }
  function valCurva(p, max) {
    var N = NODI;
    if (p <= 0) return 1;
    if (p <= N[0][1]) return 1 + p / N[0][1] * Math.pow(10, N[0][0]) * (max - 1);
    for (var i = 1; i < N.length; i++) if (p <= N[i][1]) return 1 + Math.pow(10, N[i - 1][0] + (p - N[i - 1][1]) / (N[i][1] - N[i - 1][1]) * (N[i][0] - N[i - 1][0])) * (max - 1);
    return max;
  }
  function tra(a, x, b) { return Math.max(a, Math.min(b, x)); }
  // la scala di una domanda (q = quella della foto: k e mx, il massimo): pos(v) = altezza da 0 a 1, val(p) = il numero a quell'altezza
  function scalaDi(q) {
    if (q && q.k === "g") return { pct: true, lo: 0, hi: 100, pos: function (v) { return tra(0, v / 100, 1); }, val: function (p) { return tra(0, p * 100, 100); } };
    var mx = q && +q.mx;
    if (mx > 1) return { pct: false, lo: 1, hi: mx, pos: function (v) { return tra(0, posCurva(v, mx), 1); }, val: function (p) { return tra(1, valCurva(p, mx), mx); } };
    // (una domanda senza massimo: la scala di prima, da 1 a 10.000.000 a logaritmo; non dice niente della risposta)
    return { pct: false, lo: 1, hi: MAXV, pos: function (v) { return tra(0, Math.log10(Math.max(1, v)) / 7, 1); }, val: function (p) { return Math.pow(10, tra(0, p, 1) * 7); } };
  }
  function etichetta(S, v) { return S.pct ? Math.round(v) + "%" : fmtN(v); }
  // le tacche della colonna, alte h px: [{ v, et (con la scritta), forte (i numeri tondi: 1, 10, 100, 1.000…, il massimo; nelle
  // percentuali le decine) }]. Mai due tacche più vicine di 9 px, le scritte ad almeno «spazio» px. Solo dalla scala, mai dalla risposta.
  function taccheDi(S, h, spazio) {
    var out = [], ys = [];
    function y(v) { return S.pos(v) * h; }
    function libera(v, d) { var yy = y(v); return ys.every(function (u) { return Math.abs(u - yy) >= d - 0.01; }); }
    function metti(v, et, forte) { if (out.some(function (o) { return o.v === v; })) return; out.push({ v: v, et: et, forte: forte }); ys.push(y(v)); }
    var v;
    if (S.pct) {
      var st = [10, 20, 25, 50].filter(function (s) { return s / 100 * h >= spazio; })[0] || 50;
      for (v = 0; v <= 100; v += st) metti(v, true, v % 10 === 0);
      var mi = 5 / 100 * h >= 9 ? 5 : 10;
      for (v = mi; v < 100; v += mi) if (libera(v, 9)) metti(v, false, v % 10 === 0);
      return out.sort(function (a, b) { return a.v - b.v; });
    }
    function dieci(x) { return Math.abs(Math.log10(x) - Math.round(Math.log10(x))) < 1e-9; }
    function rango(x) { var m = x / Math.pow(10, Math.floor(Math.log10(x) + 1e-9)); return Math.abs(m - 1) < 1e-9 ? 0 : Math.abs(m - 5) < 1e-9 ? 1 : Math.abs(m - 2) < 1e-9 ? 2 : Math.abs(m - 2.5) < 1e-9 ? 3 : 4; }
    var cand = [];
    for (var e = 0; e <= 8; e++) [1, 1.5, 2, 2.5, 3, 4, 5, 6, 7, 7.5, 8, 9].forEach(function (m) {
      var c = m * Math.pow(10, e); if (Math.abs(c - Math.round(c)) > 1e-9) return; c = Math.round(c);
      if (c > S.lo && c < S.hi) cand.push(c);
    });
    metti(S.lo, true, true); metti(S.hi, true, true);
    cand.sort(function (a, b) { return rango(a) - rango(b) || b - a; });
    cand.forEach(function (c) { if (rango(c) <= 3 && libera(c, spazio)) metti(c, true, dieci(c)); });
    cand.forEach(function (c) { if (libera(c, 9)) metti(c, false, dieci(c)); });
    return out.sort(function (a, b) { return a.v - b.v; });
  }
  // le righe accanto alla colonna: spostate solo quanto serve perché non si tocchino (ys in ordine, dall'alto), mai fuori da lo-hi
  function sistema(y0, gap, lo, hi) {
    var n = y0.length, ys = y0.map(function (y) { return tra(lo, y, hi); }), i;
    if (n > 1) gap = Math.min(gap, (hi - lo) / (n - 1));
    for (var k = 0; k < 60; k++) {
      var mosso = false;
      for (i = 1; i < n; i++) { var d = ys[i] - ys[i - 1]; if (d < gap - 0.01) { var m = (gap - d) / 2; ys[i] += m; ys[i - 1] -= m; mosso = true; } }
      for (i = 0; i < n; i++) ys[i] = tra(lo, ys[i], hi);
      if (!mosso) break;
    }
    for (i = 1; i < n; i++) ys[i] = Math.max(ys[i], ys[i - 1] + gap);
    if (n && ys[n - 1] > hi) { ys[n - 1] = hi; for (i = n - 2; i >= 0; i--) ys[i] = Math.min(ys[i], ys[i + 1] - gap); }
    return ys;
  }

  // =========================================================
  //  LE DOMANDE (data/stima-domande.js e data/stima-gruppo.js) e la memoria di quelle uscite
  // =========================================================
  var MEM = "sg-stima-uscite";
  function vere() { return window.SG_STIMA_DOMANDE || []; }
  function gruppo() { return window.SG_STIMA_GRUPPO || []; }
  function trova(ref) {
    if (!ref) return null;
    var l = ref.k === "g" ? gruppo() : vere();
    for (var i = 0; i < l.length; i++) if (l[i].id === ref.id) return { k: ref.k, id: l[i].id, c: l[i].c, d: l[i].d, r: l[i].r, m: l[i].m, u: l[i].u, x: l[i].x };
    return null;
  }
  function leggiMem() { try { var m = JSON.parse(localStorage.getItem(MEM) || "{}"); return { v: m.v || [], g: m.g || [] }; } catch (e) { return { v: [], g: [] }; } }
  function quanteGruppo(n) { return n >= 10 ? 3 : n >= 7 ? 2 : 1; }
  // sceglie le domande della partita: prima quelle mai uscite su questo telefono (mescolate, mai due della stessa categoria di fila),
  // poi le uscite da più tempo. Le domande sul gruppo stanno in mezzo, mai l'ultima (che vale doppio)
  function scegliDomande(n, conGruppo) {
    var V = vere(), G = gruppo(), mem = leggiMem();
    if (window.__stimaForza) return window.__stimaForza.map(function (d) {   // (solo le prove e le foto: le domande scelte, per testo)
      var g = /^Che percentuale/.test(d), l = g ? G : V;
      for (var i = 0; i < l.length; i++) if (l[i].d.indexOf(d) === 0) return { k: g ? "g" : "v", id: l[i].id };
      return null;
    }).filter(Boolean);
    var ng = conGruppo && G.length ? Math.min(quanteGruppo(n), G.length) : 0, nv = n - ng;
    function pesca(lista, usate, quante, varia) {
      var nuove = mischia(lista.filter(function (d) { return usate.indexOf(d.id) < 0; }));
      var vecchie = usate.map(function (id) { for (var i = 0; i < lista.length; i++) if (lista[i].id === id) return lista[i]; return null; }).filter(Boolean);
      var tutte = nuove.concat(vecchie), out = [];
      while (out.length < quante && tutte.length) {
        var i = 0;
        if (varia && out.length) { i = -1; for (var k = 0; k < tutte.length; k++) if (tutte[k].c !== out[out.length - 1].c) { i = k; break; } if (i < 0) i = 0; }
        out.push(tutte.splice(i, 1)[0]);
      }
      return out;
    }
    var vv = pesca(V, mem.v, nv, true), gg = pesca(G, mem.g, ng, true), pos = [];
    for (var j = 0; j < ng; j++) pos.push(Math.floor((j + 1) * (n - 1) / (ng + 1)));
    var lista = [], iv = 0, ig = 0;
    for (var i = 0; i < n; i++) {
      if (pos.indexOf(i) >= 0 && gg[ig]) lista.push({ k: "g", id: gg[ig++].id });
      else if (vv[iv]) lista.push({ k: "v", id: vv[iv++].id });
      else if (gg[ig]) lista.push({ k: "g", id: gg[ig++].id });
    }
    function segna(usate, prese, tot, resta) {
      var ids = prese.map(function (d) { return d.id; });
      return usate.filter(function (id) { return ids.indexOf(id) < 0; }).concat(ids).slice(-Math.max(0, tot - resta));
    }
    mem.v = segna(mem.v, vv, V.length, 25); mem.g = segna(mem.g, gg, G.length, 12);
    try { localStorage.setItem(MEM, JSON.stringify(mem)); } catch (e) {}
    return lista;
  }

  // =========================================================
  //  LE REGOLE (senza grafica): le stime in fila, le quote, chi vince, i punti
  // =========================================================
  // le quote delle fiche: ×2 in mezzo, ×3, ×4 verso i capi (come al tavolo delle scommesse)
  function quote(n) { var c = (n - 1) / 2, q = []; for (var i = 0; i < n; i++) q.push(2 + Math.min(2, Math.floor(Math.abs(i - c)))); return q; }
  // le stime in fila, dalla più alta (in cima) alla più bassa; stime uguali = una riga sola con più nomi
  function lineaDa(stime, players) {
    var per = {};
    players.forEach(function (p) { var v = stime[p.id]; if (v == null) return; (per[v] = per[v] || []).push(p.id); });
    var vals = Object.keys(per).map(Number).sort(function (a, b) { return b - a; }), q = quote(vals.length);
    return vals.map(function (v, i) { return { v: v, ids: per[v], q: q[i] }; });
  }
  function esitoVero(dom, linea, fiche, doppia) {
    var r = dom.r, best = Infinity, k = doppia ? 2 : 1, punti = {}, centro = [], vinc = [], vinti = [], fichePt = {};
    linea.forEach(function (s) { best = Math.min(best, Math.abs(s.v - r)); });
    linea.forEach(function (s, i) { if (Math.abs(s.v - r) === best) vinti.push(i); });
    function dai(id, n) { punti[id] = (punti[id] || 0) + n * k; }
    vinti.forEach(function (i) { linea[i].ids.forEach(function (id) { vinc.push(id); dai(id, P_VICINO); }); });
    linea.forEach(function (s) { if (Math.abs(s.v - r) <= r * CENTRO) s.ids.forEach(function (id) { centro.push(id); dai(id, P_CENTRO); }); });
    Object.keys(fiche).forEach(function (id) {
      (fiche[id] || []).forEach(function (v) {
        for (var i = 0; i < linea.length; i++) if (linea[i].v === v && vinti.indexOf(i) >= 0) { dai(id, P_FICHE * linea[i].q); fichePt[id] = (fichePt[id] || 0) + P_FICHE * linea[i].q * k; }
      });
    });
    return { k: "v", r: r, x: dom.x || "", u: dom.u || "", vinti: vinti, vinc: vinc, centro: centro, punti: punti, fichePt: fichePt, fiche: fiche, doppia: !!doppia };
  }
  function esitoGruppo(stime, players, doppia) {
    var ids = players.map(function (p) { return p.id; }).filter(function (id) { return stime[id] != null; });
    if (!ids.length) return { k: "g", media: null, ord: [], punti: {}, doppia: !!doppia };
    var media = ids.reduce(function (a, id) { return a + stime[id]; }, 0) / ids.length, k = doppia ? 2 : 1, punti = {};
    var ord = ids.map(function (id) { return { id: id, v: stime[id], d: Math.abs(stime[id] - media) }; }).sort(function (a, b) { return a.d - b.d; });
    // in 2 il secondo prende 0 (come in Indovina il prezzo): conta chi gioca la domanda (presente, o che ha dato il numero)
    var quanti = players.filter(function (p) { return !p.via || stime[p.id] != null; }).length, tab = quanti < 3 ? P_GRUPPO.slice(0, 1) : P_GRUPPO;
    ord.forEach(function (o) { o.pos = 1 + ord.filter(function (x) { return x.d < o.d - 1e-9; }).length; o.pt = (tab[o.pos - 1] || 0) * k; if (o.pt) punti[o.id] = o.pt; });
    return { k: "g", media: Math.round(media * 10) / 10, ord: ord, punti: punti, doppia: !!doppia };
  }

  // =========================================================
  //  IL MOTORE: online (host) e sullo stesso telefono (LOC, senza rete: ci si passa il telefono)
  // =========================================================
  function motore(t, LOC) {
    if (!LOC && !(window.SGNet && SGNet.disponibile())) return senzaRete(t);
    var imp = t.impostazioni || {};
    var nomeHost = (t.giocatori && t.giocatori[0]) || t.nomeProfilo() || "Host";
    // io che tengo la partita: "host", oppure (host di riserva) l'id da amico di chi ha preso il posto dell'host sparito. MAI "host" fisso
    var IO = LOC ? "l0" : (t.mioId || "host");
    // il proprietario (IL PAPPONE) può far partire la partita online anche da solo, per provarla (come Tutti d'Accordo)
    var PROVA_PROP = !LOC && String(t.nomeProfilo() || "").trim().toUpperCase() === "IL PAPPONE";
    var MINIMO = PROVA_PROP ? 1 : MIN, VIVI = PROVA_PROP ? 1 : 2;   // per cominciare / per andare avanti
    var H = { fase: LOC ? "gioco" : "lobby", codice: "…", pronta: LOC, partita: 0, rip: 0, classifica: null, to: null,
      n: +imp.domande || 7, gruppo: imp.gruppo !== false, lista: [], qi: 0, passo: "stima", scad: 0, dopo: null,
      stime: {}, fattiS: [], fiche: {}, fattiF: [], linea: null, esito: null, rivT: 0, mano: null, presa: null,
      players: LOC ? (t.giocatori || []).map(function (n, i) { return { id: "l" + i, nome: n, col: COLORI[i % COLORI.length], punti: 0 }; })
        : [{ id: IO, nome: nomeHost, omino: t.mioOmino(nomeHost), col: colDi(t.mioOmino(nomeHost), 0), punti: 0 }],
      guarda: [], prossimi: [] };
    var R = LOC ? null : t.ripresa, riprendo = !!(R && R.stato && R.stato.fase && R.stato.fase !== "lobby" && R.stato.players), respiroMs = 0, attesi = [];
    if (riprendo) {
      H = R.stato;
      H.to = null; H.pronta = false; H.rip = H.rip || 0; H.prossimi = [];
      H.players.forEach(function (p) {
        if (p.id !== IO && !p.via && p.id !== (R.daRiserva && R.vecchioHost)) attesi.push(p.id);
        p.forse = false; p.via = p.id !== IO; if (p.id === IO) p.omino = t.mioOmino(p.nome);
      });
      // la domanda a metà riprende dov'era (le stime e le fiche già date restano; i punti si danno solo alla rivelazione, una volta)
      if (H.fase === "gioco") { if (H.passo !== "ripresa") H.dopo = H.passo; H.passo = "ripresa"; respiroMs = RESPIRO * 1000; }
    }
    function pById(id) { for (var i = 0; i < H.players.length; i++) if (H.players[i].id === id) return H.players[i]; return null; }
    function presenti() { return H.players.filter(function (p) { return !p.via; }); }
    function inProssimi(id) { return H.prossimi.some(function (x) { return x.id === id; }); }
    function entrano() {
      H.prossimi.forEach(function (x) { if (!pById(x.id) && presenti().length < MAX) H.players.push({ id: x.id, nome: x.nome, omino: x.omino, col: colDi(x.omino, H.players.length), punti: 0 }); });
      H.prossimi = [];
    }
    function ferma() { if (H.to) { clearTimeout(H.to); H.to = null; } }
    function dom() { return trova(H.lista[H.qi]); }
    // una domanda vera che non c'è già nella partita (prima quelle mai uscite su questo telefono), segnata come uscita
    function unaVera() {
      var gia = H.lista.map(function (x) { return x && x.k === "v" ? x.id : null; }), mem = leggiMem();
      var V = vere().filter(function (d) { return gia.indexOf(d.id) < 0; }), nuove = V.filter(function (d) { return mem.v.indexOf(d.id) < 0; });
      var l = nuove.length ? nuove : V, d = l[Math.floor(Math.random() * l.length)];
      if (!d) return null;
      mem.v = mem.v.filter(function (id) { return id !== d.id; }).concat(d.id);
      try { localStorage.setItem(MEM, JSON.stringify(mem)); } catch (e) {}
      return { k: "v", id: d.id };
    }

    t.onRegole = function (im) { if (H.fase !== "lobby") return; H.n = +im.domande || 7; H.gruppo = im.gruppo !== false; bd(); };

    var rete = LOC ? { invia: function () {}, inviaVeloce: function () {}, chiudi: function () {} } : SGNet.ospita(ID, {
      onCodice: function (c) { H.codice = c; bd(); },
      onConnesso: function () { H.pronta = true; bd(); },
      onErrore: function () {
        if (H.pronta) return;
        ferma(); if (rete) rete.chiudi();
        erroreRete(t, "Non riesco ad aprire la stanza.", function () { motore(t, false); });
      },
      onForse: function (id) { var p = pById(id); if (p && !p.forse) { p.forse = true; bd(); } },
      onTornato: function (id) { var p = pById(id); if (p && p.forse) { p.forse = false; bd(); } },
      onAddio: function (id) {
        if (H.guarda.some(function (x) { return x.id === id; })) { H.guarda = H.guarda.filter(function (x) { return x.id !== id; }); bd(); return; }
        if (inProssimi(id)) { H.prossimi = H.prossimi.filter(function (x) { return x.id !== id; }); bd(); return; }
        var p = pById(id); if (!p) return;
        p.forse = false;
        if (H.fase === "lobby") { H.players = H.players.filter(function (x) { return x.id !== id; }); bd(); return; }
        p.via = true;
        if (H.fase === "gioco" && H.passo !== "ripresa" && presenti().length < VIVI) return fine();
        if (H.fase === "gioco") return controllaTutti();   // se aspettavamo solo lui, si va avanti
        bd();
      },
      onMsg: function (id, m) {
        if (!m || !m.t) return;
        if (m.t === "join") {
          var p = pById(id), nome = String(m.nome || "Amico").slice(0, 16);
          if (!p && !t.puoSedersi(id, nome)) {
            if (!H.guarda.some(function (x) { return x.id === id; })) H.guarda.push({ id: id, nome: nome });
            bd(); return;
          }
          if (!p && H.fase === "gioco") {
            if (!inProssimi(id) && presenti().length + H.prossimi.length < MAX) H.prossimi.push({ id: id, nome: nome, omino: avatarValido(m.omino) });
            bd(); return;
          }
          if (!p && H.fase === "lobby" && H.players.length < MAX)
            H.players.push({ id: id, nome: nome, omino: avatarValido(m.omino), col: colDi(avatarValido(m.omino), H.players.length), punti: 0 });
          if (p) { p.forse = false; if (p.via && H.fase !== "lobby") p.via = false; if (!p.omino) { p.omino = avatarValido(m.omino); p.col = colDi(p.omino, H.players.indexOf(p)); } }
          bd();
          if (p && H.fase === "gioco") mandaMia(p.id);   // la sua stima e le sue fiche, a lui solo
          return;
        }
        if (H.fase !== "gioco" || H.passo === "ripresa") return;
        var pm = pById(id); if (!pm || pm.via) return;
        if (m.t === "mossa") mossa(pm, m);
      }
    }, { ripresa: riprendo });
    if (!rete) return senzaRete(t);
    if (riprendo && rete.codice) H.codice = rete.codice;

    function vm() {
      var q = H.fase === "gioco" ? dom() : null, riv = H.passo === "rivela";
      return { fase: H.fase, codice: H.codice, pronta: H.pronta, partita: H.partita, passo: H.passo, classifica: H.classifica,
        tiene: IO, rip: H.rip, loc: LOC, n: H.n, gruppo: H.gruppo, qi: H.qi, mano: H.mano, presa: H.presa,
        resta: H.scad ? Math.max(0, Math.ceil((H.scad - Date.now()) / 1000)) : 0,
        q: q ? { k: q.k, id: q.id, c: q.c, d: q.d, u: q.u, mx: q.k === "v" ? q.m : undefined } : null,   // mx = il massimo della scala (non dice niente della risposta)
        stat: H.fase === "fine" ? H.statFine : null, pid: H.fase === "fine" ? H.pid : null,
        fattiS: H.fattiS, fattiF: H.fattiF,
        linea: H.passo === "fiche" || riv || (H.passo === "ripresa" && H.linea) ? H.linea : null,
        esito: riv ? H.esito : null, da: riv ? Date.now() - H.rivT : 0,
        players: H.players.map(function (p) { return { id: p.id, nome: p.nome, punti: p.punti, col: p.col, via: !!p.via, forse: !!p.forse, omino: H.fase === "lobby" || H.fase === "fine" ? (p.omino || null) : undefined }; }),
        guarda: H.guarda,
        prossimi: H.prossimi.map(function (x) { return { id: x.id, nome: x.nome }; }) };
    }
    function privato(id, m) { if (id === IO || LOC) return; m.to = id; rete.inviaVeloce(m); }
    function mandaMia(id) {
      privato(id, { t: "mia", partita: H.partita, qi: H.qi, v: H.stime[id], ok: H.fattiS.indexOf(id) >= 0, f: H.fiche[id] || [], okF: H.fattiF.indexOf(id) >= 0 });
    }
    function ricorda() {
      if (LOC) return;
      if (H.fase === "lobby") return t.ricorda(null);
      var s = {};
      Object.keys(H).forEach(function (k) { if (k !== "to" && k !== "prossimi") s[k] = H[k]; });
      s.players = H.players.map(function (p) { return { id: p.id, nome: p.nome, punti: p.punti, col: p.col, via: !!p.via }; });
      t.ricorda(s);
    }
    function bd() { var v = vm(); rete.invia({ t: "vm", vm: v }); ricorda(); disegna(t, v, cbHost); }

    // ----- la ripresa -----
    var nRespiri = 0;
    function respiro(ms) { ferma(); H.rip++; H.passo = "ripresa"; H.scad = Date.now() + ms; bd(); H.to = setTimeout(dopoRespiro, ms); }
    function dopoRespiro() {
      H.to = null;
      var tutti = attesi.every(function (id) { var p = pById(id); return !p || !p.via; });
      if (tutti && presenti().length >= MINIMO) return riparti();
      if (++nRespiri < 4) return respiro(RESPIRO * 1000);
      if (presenti().length >= Math.min(MINIMO, VIVI)) return riparti();
      fine();
    }
    function riparti() {
      var p = H.dopo || "stima"; H.dopo = null;
      t.aCheSiamo("Domanda " + (H.qi + 1) + " di " + H.n);
      if (p === "rivela") { H.passo = "rivela"; H.rivT = Date.now() - ANIM; H.scad = Date.now() + T_AVANTI * 1000; bd(); return; }
      H.passo = p === "fiche" && H.linea ? "fiche" : "stima";
      H.scad = Date.now() + (H.passo === "fiche" ? T_FICHE : T_STIMA) * 1000;
      timer(); bd();
      H.players.forEach(function (x) { if (!x.via) mandaMia(x.id); });
    }

    // ----- la partita -----
    function comincia() {
      if (H.fase !== "lobby" && !LOC) return;
      if (!LOC && presenti().length < MINIMO) return;
      H.fase = "gioco"; H.partita++; H.classifica = null; H.qi = 0;
      H.stat = {}; H.statFine = null; H.pid = (H.codice || "loc") + "|" + H.partita + "|" + Date.now();
      if (+window.__stimaDomande) H.n = +window.__stimaDomande;   // (solo le prove: quante domande)
      H.players.forEach(function (p) { p.punti = 0; });
      H.lista = scegliDomande(H.n, H.gruppo && presenti().length >= MIN_GRUPPO); H.n = H.lista.length;
      iniziaDomanda();
    }
    function iniziaDomanda() {
      entrano();
      // in meno di 3 una domanda su di noi sarebbe sempre pari: al suo posto una domanda vera (anche se uno è uscito a metà partita)
      if (H.lista[H.qi] && H.lista[H.qi].k === "g" && presenti().length < MIN_GRUPPO) { var nv = unaVera(); if (nv) H.lista[H.qi] = nv; }
      H.passo = "stima"; H.stime = {}; H.fattiS = []; H.fiche = {}; H.fattiF = []; H.linea = null; H.esito = null;
      H.scad = LOC ? 0 : Date.now() + T_STIMA * 1000;
      if (LOC) passaA(primoSenza(H.fattiS));
      t.aCheSiamo("Domanda " + (H.qi + 1) + " di " + H.n);
      timer(); bd();
    }
    // sullo stesso telefono: a chi passa il telefono (con uno solo non si passa niente)
    function primoSenza(lista) { var p = presenti().filter(function (x) { return lista.indexOf(x.id) < 0; })[0]; return p ? p.id : null; }
    function passaA(id) { H.mano = id; H.presa = presenti().length === 1 ? id : null; }
    function timer() {
      ferma(); if (LOC || !H.scad) return;
      if (H.passo !== "stima" && H.passo !== "fiche") return;
      H.to = setTimeout(scade, Math.max(300, H.scad - Date.now() + GRAZIA));
    }
    function scade() { H.to = null; if (H.passo === "stima") chiudiStima(); else if (H.passo === "fiche") rivela(); }
    function tuttiFatti(lista) { return presenti().every(function (p) { return lista.indexOf(p.id) >= 0; }); }
    function controllaTutti() {
      if (H.passo === "stima" && tuttiFatti(H.fattiS)) return chiudiStima();
      if (H.passo === "fiche" && tuttiFatti(H.fattiF)) return rivela();
      bd();
    }
    function chiudiStima() {
      ferma();
      var q = dom();
      if (q.k === "g") return rivela();
      H.linea = lineaDa(H.stime, H.players);
      // con una stima sola in fila (tutti lo stesso numero, o uno solo l'ha dato) non c'è niente da scegliere: si va dritti al numero vero
      if (H.linea.length < 2) return rivela();
      H.passo = "fiche"; H.fiche = {}; H.fattiF = [];
      H.scad = LOC ? 0 : Date.now() + T_FICHE * 1000;
      if (LOC) passaA(primoSenza(H.fattiF));
      timer(); bd();
    }
    function rivela() {
      ferma();
      var q = dom(), doppia = H.qi === H.n - 1, prima = {};
      H.players.forEach(function (p) { prima[p.id] = p.punti; });
      H.esito = q.k === "g" ? esitoGruppo(H.stime, H.players, doppia) : esitoVero(q, H.linea || [], H.fiche, doppia);
      H.esito.prima = prima;
      contaTrofei(H.esito);
      H.players.forEach(function (p) { p.punti += H.esito.punti[p.id] || 0; });
      H.passo = "rivela"; H.rivT = Date.now(); H.mano = H.presa = null;
      H.scad = LOC ? 0 : Date.now() + ANIM + T_AVANTI * 1000;
      bd();
    }
    function avanti() {
      if (H.passo !== "rivela") return;
      ferma();
      if (H.qi + 1 >= H.n) return fine();
      H.qi++; iniziaDomanda();
    }
    // una mossa di un giocatore (p = il suo posto)
    function mossa(p, m) {
      if (H.passo === "stima" && m.a === "stima") {
        if (H.fattiS.indexOf(p.id) >= 0) return;
        var q = dom(), v = Math.round(+m.v);
        if (!isFinite(v)) return;
        v = q.k === "g" ? Math.max(0, Math.min(100, v)) : Math.max(1, Math.min(q.m || MAXV, v));
        H.stime[p.id] = v;
        if (m.ok) H.fattiS.push(p.id);
        if (LOC) { passaA(primoSenza(H.fattiS)); if (!H.mano) return chiudiStima(); return bd(); }
        if (m.ok && tuttiFatti(H.fattiS)) { bd(); ferma(); H.to = setTimeout(chiudiStima, 700); return; }
        if (m.ok) bd(); else ricorda();
        return;
      }
      if (H.passo === "fiche" && m.a === "fiche") {
        if (H.fattiF.indexOf(p.id) >= 0) return;
        var f = (m.f || []).slice(0, 2).map(Number).filter(function (v) { return H.linea.some(function (s) { return s.v === v; }); });
        H.fiche[p.id] = f;
        if (m.ok) H.fattiF.push(p.id);
        if (LOC) { if (m.ok) { passaA(primoSenza(H.fattiF)); if (!H.mano) return rivela(); } return bd(); }
        if (m.ok && tuttiFatti(H.fattiF)) { bd(); ferma(); H.to = setTimeout(rivela, 600); return; }
        if (m.ok) bd(); else ricorda();
      }
    }
    // i contatori dei trofei, domanda per domanda (chi tiene la partita): centri, fiche sulla stima vincente, primo nelle domande su di noi
    function contaTrofei(es) {
      H.stat = H.stat || {};
      function piu(id, k, n) { if (!n) return; var s = H.stat[id] = H.stat[id] || {}; s[k] = (s[k] || 0) + n; }
      if (es.k === "v") {
        es.centro.forEach(function (id) { piu(id, "centri", 1); });
        var vinte = es.vinti.map(function (i) { return (H.linea || [])[i] && H.linea[i].v; });
        Object.keys(es.fiche || {}).forEach(function (id) { piu(id, "ficheGiuste", (es.fiche[id] || []).filter(function (v) { return vinte.indexOf(v) >= 0; }).length); });
      } else (es.ord || []).forEach(function (o) { if (o.pos === 1) piu(o.id, "primiGruppo", 1); });
    }
    // a fine partita: i numeri di ognuno (solo se si è giocato in almeno 3: da soli o in due i trofei non valgono)
    function statDellaFine() {
      if (H.players.length < MIN_TROFEI) return null;
      var out = {};
      H.classifica.forEach(function (c) { var s = H.stat && H.stat[c.id] || {}; out[c.id] = { centri: s.centri || 0, ficheGiuste: s.ficheGiuste || 0, primiGruppo: s.primiGruppo || 0, vittorie: c.pos === 1 ? 1 : 0 }; });
      return out;
    }
    function fine() {
      if (H.fase !== "gioco") return;
      ferma();
      H.classifica = classificaDa(H.players);
      H.statFine = statDellaFine();
      if (LOC) {
        var io = String(t.nomeProfilo() || "").trim().toLowerCase(), mio = H.players.filter(function (p) { return p.nome.trim().toLowerCase() === io; })[0];
        if (mio && H.statFine) salvaTrofei(t, H.pid, H.statFine[mio.id]);
      }
      if (LOC) { H.fase = "fine"; return t.fine(H.classifica.map(function (r) { return { nome: r.nome, pos: r.pos, punti: r.punti }; })); }
      H.fase = "fine"; bd();
      if (t.risultato) t.risultato(H.classifica.map(function (r) { return { nome: r.nome, pos: r.pos }; }));
    }
    function nuova() { if (H.fase !== "fine") return; ferma(); H.fase = "lobby"; H.passo = "stima"; H.classifica = null; H.players = presenti(); entrano(); H.players.forEach(function (p) { p.punti = 0; }); bd(); }
    t.onRivincita = nuova;

    var cbHost = { sonoHost: true, locale: LOC, myId: IO, minimo: MINIMO, onComincia: comincia, onNuova: nuova, onAvanti: avanti,
      onPresa: function () { if (LOC && H.mano) { H.presa = H.mano; bd(); } },
      onMossa: function (m) {
        if (H.fase !== "gioco") return;
        var p = pById(LOC ? (m.chi || H.mano) : IO);
        if (p && (H.passo === "stima" || H.passo === "fiche")) mossa(p, m);
      },
      onEsci: function () {
        function via() { ferma(); if (!LOC) { t.ricorda(null); rete.chiudi(); } t.esci(); }
        if (LOC) return t.conferma("Uscire dalla partita?", "La partita in corso si perde.", "Esci", via);
        if (H.fase === "gioco") return t.conferma("Chiudere la partita per tutti?", "Gli amici tornano alla home.", "Chiudi", via);
        via();
      } };
    if (LOC) return comincia();
    if (riprendo) { if (H.fase === "gioco") respiro(respiroMs); else bd(); } else bd();
  }

  // =========================================================
  //  OSPITE: disegna le foto dell'host e manda solo le sue mosse
  // =========================================================
  function ospite(t, codice) {
    if (!(window.SGNet && SGNet.disponibile())) return senzaRete(t);
    var S = { rete: null, myId: null, nome: "", vm: null };
    var cb = { sonoHost: false, myId: null, mia: null,
      onMossa: function (m) { if (S.rete) S.rete.invia(Object.assign({ t: "mossa" }, m)); },
      onEsci: function () {
        function via() { if (S.rete) S.rete.chiudi(); t.esci(); }
        if (t.guarda) return t.conferma("Smetti di guardare?", null, "Esci", via);
        if (S.vm && S.vm.fase === "gioco") return t.conferma("Uscire dalla partita?", null, "Esci", via);
        via();
      } };
    if (t.nomeProfilo()) { S.nome = t.nomeProfilo(); collega(); } else chiediNome();
    function chiediNome() {
      var s = t.schermata({ icona: "🎯", titolo: "Entra nella partita", sotto: "Stanza " + String(codice).toUpperCase(), indietro: t.esci });
      var input = t.el("input", { type: "text", placeholder: "Il tuo nome", maxlength: "16", class: "link-campo" });
      s._contenuto.appendChild(input);
      s._piede.appendChild(t.el("button", { class: "btn btn-primario", text: "Entra ▶", onclick: function () {
        try { SG.audioCtx && SG.audioCtx(); } catch (e) {}
        S.nome = (input.value || "").trim().slice(0, 16) || "Amico"; collega();
      } }));
      t.mostra(s);
    }
    function collega() {
      attesa();
      S.rete = SGNet.entra(codice, {
        onAperto: function (id) { S.myId = id; cb.myId = id; S.rete.invia({ t: "join", nome: S.nome, omino: t.mioOmino(S.nome) }); },
        onMsg: function (m) {
          if (!m || !m.t) return;
          if (m.to && m.to !== S.myId) return;
          if (m.t === "vm") { S.vm = m.vm; disegna(t, m.vm, cb); }
          else if (m.t === "mia") { cb.mia = m; if (S.vm) disegna(t, S.vm, cb); }
        },
        onChiuso: function (perche) { errore(t, perche && perche.sparito ? "L'host non è tornato: la stanza è chiusa." : "L'host ha chiuso la partita."); },
        onErrore: function () { if (S.rete) S.rete.chiudi(); erroreRete(t, "Non riesco a entrare nella stanza.", collega); }
      });
      if (!S.rete) senzaRete(t);
    }
    function attesa() {
      var s = t.schermata({ icona: "🎯", titolo: "Entro nella partita…", sotto: "Stanza " + String(codice).toUpperCase(), indietro: t.esci });
      s._contenuto.appendChild(t.el("p", { class: "modulo-nota", style: "text-align:center;margin-top:24px", text: "Collegamento in corso…" }));
      t.mostra(s);
    }
  }

  // =========================================================
  //  DISEGNO (uguale per host, ospiti e stesso telefono)
  // =========================================================
  var UI = null, FIN = null, PASSA_K = null;
  function disegna(t, vm, cb) {
    if (vm.fase === "lobby") { UI = FIN = null; return lobby(t, vm, cb); }
    if (vm.fase === "fine") {
      if (UI) UI.morto = true; UI = null;
      var kf = "fine|" + vm.partita;
      if (FIN && FIN.k === kf && FIN.t === t && document.body.contains(FIN.s)) return;
      FIN = { k: kf, t: t, s: finale(t, vm, cb) };
      if (!t.guarda && vm.stat && vm.stat[cb.myId]) salvaTrofei(t, vm.pid, vm.stat[cb.myId]);
      return;
    }
    FIN = null;
    // sullo stesso telefono, prima di ogni stima e di ogni puntata: «Passa il telefono a Luca»
    if (cb.locale && vm.mano && vm.presa !== vm.mano && (vm.passo === "stima" || vm.passo === "fiche")) {
      var kp = vm.partita + "|" + vm.qi + "|" + vm.passo + "|" + vm.mano;
      if (PASSA_K === kp) return;
      PASSA_K = kp; if (UI) UI.morto = true; UI = null;
      var chi = vm.players.filter(function (p) { return p.id === vm.mano; })[0];
      t.passaA(chi ? chi.nome : "", cb.onPresa);
      return;
    }
    PASSA_K = null;
    if (!UI || UI.t !== t || !document.body.contains(UI.s)) { if (UI) UI.morto = true; UI = creaSchermo(t, cb); }
    aggiorna(UI, vm, cb);
  }
  function lobby(t, vm, cb) {
    vm.players.forEach(function (p) { if (p.omino) OMINI[p.id] = p.omino; });   // (i gettoni per il podio della fine: nella foto ci sono solo in saletta)
    var dentro = vm.players.some(function (p) { return p.id === cb.myId; });
    var guardano = vm.guarda || [], guardo = guardano.some(function (p) { return p.id === cb.myId; });
    var extra = [];
    if (guardano.length) extra.push(t.el("p", { class: "modulo-nota", text: "👀 Guardano: " + guardano.map(function (p) { return p.id === cb.myId ? "tu" : p.nome; }).join(", ") }));
    var min = cb.minimo || MIN;
    t.lobby({ host: cb.sonoHost, codice: vm.codice, pronta: vm.pronta, min: min,
      vuoti: Math.max(0, min - vm.players.length),
      giocatori: vm.players.map(function (p, i) { return { id: p.id, nome: p.nome, omino: p.omino || null, host: vm.tiene ? p.id === vm.tiene : i === 0, tu: p.id === cb.myId }; }),
      extra: extra,
      spettatore: t.guarda ? "👀 Guardi soltanto" : guardo ? "👀 Questa volta guardi" : !cb.sonoHost && !dentro && vm.players.length >= MAX ? "👀 La stanza è piena: guardi la partita" : false,
      attesa: "Aspetta che l'host cominci!", onComincia: cb.onComincia, onEsci: cb.onEsci });
  }
  function creaSchermo(t, cb) {
    stile();
    var s = t.schermata({}); s.classList.add("stima-piena");
    var el = t.el;
    var ui = { t: t, s: s, el: el, chip: {}, vistaK: null, kPiede: null, guardo: false, faccine: null, morto: false, fine: 0 };
    ui.titolo = el("div", { class: "stima-tit" });
    ui.doppia = el("span", { class: "stima-doppia", text: "×2" });
    ui.tempo = el("span", { class: "stima-tempo" });
    ui.barraT = el("div", { class: "stima-barrat" }, [el("i")]);
    ui.punti = el("div", { class: "stima-punti" });
    ui.centro = el("div", { class: "stima-centro" });
    ui.piede = el("div", { class: "stima-piede" });
    ui.avviso = el("div", { class: "stima-avviso" });
    var esci = el("button", { class: "stima-esci", "aria-label": "Esci", text: "‹", onclick: cb.onEsci });
    ui.targa = !!t.guarda && !t.eliminazione;
    ui.G = grafica();   // (le proposte grafiche A/B/C: spente, «oggi» = com'era)
    ui.scena = el("div", { class: "stima-scena" + (ui.targa ? " stima-con-targa" : "") + (ui.G ? " stima-g stima-g" + ui.G : "") }, [
      el("div", { class: "stima-barra" }, [esci, ui.titolo, ui.doppia, ui.tempo]), ui.barraT, ui.punti, ui.centro, ui.piede, ui.avviso]);
    if (ui.G) { ui.fondo = el("div", { class: "stima-fondi" }); ui.scena.insertBefore(ui.fondo, ui.scena.firstChild); }
    s._contenuto.appendChild(ui.scena);
    t.mostra(s);
    // (5 dic 2026) se lo schermo cambia misura i nomi si rimisurano
    var alGiro = function () { if (ui.morto || !document.body.contains(s)) { window.removeEventListener("resize", alGiro); return; } adattaNomi(ui); if (ui.linea) adattaRighe(ui.linea); };
    window.addEventListener("resize", alGiro);
    // il conto alla rovescia in alto (solo online, mentre si stima e si punta)
    (function tic() {
      if (ui.morto || !document.body.contains(s)) { ui.morto = true; return; }
      if (ui.fine) {
        var ms = Math.max(0, ui.fine - Date.now()), sec = Math.ceil(ms / 1000), tx = sec + " s";
        if (ui.tempo.textContent !== tx) ui.tempo.textContent = tx;
        ui.tempo.classList.toggle("poco", sec <= 5);
        ui.barraT.firstChild.style.transform = "scaleX(" + Math.max(0, Math.min(1, ms / ui.durata)) + ")";
      }
      setTimeout(tic, 200);
    })();
    return ui;
  }
  function chiSono(vm, cb) { return cb.locale ? (vm.passo === "stima" || vm.passo === "fiche" ? vm.mano : null) : cb.myId; }
  function aggiorna(ui, vm, cb) {
    var me = chiSono(vm, cb), io = null;
    vm.players.forEach(function (p) { if (p.id === me) io = p; });
    ui.guardo = !cb.locale && (!io || io.via);
    ui.aspetto = !cb.locale && (vm.prossimi || []).some(function (p) { return p.id === cb.myId; });
    // (5 dic 2026) chi arriva tardi legge quando entra (prima «✋ Entri alla prossima · Domanda 1 di 4» si tagliava); chi guarda col link
    // ha già la targhetta «Guardi» in basso
    var tt = ui.aspetto ? (vm.qi + 1 < vm.n ? "✋ Entri alla domanda " + (vm.qi + 2) : "✋ Entri alla prossima partita")
      : (ui.guardo && !ui.targa ? "👀 Guardi · " : "") + "Domanda " + (vm.qi + 1) + " di " + vm.n;
    if (ui.titolo.textContent !== tt) ui.titolo.textContent = tt;
    ui.doppia.style.display = vm.qi === vm.n - 1 ? "" : "none";
    // il tempo: solo online, mentre si stima e si punta
    var conTempo = !vm.loc && (vm.passo === "stima" || vm.passo === "fiche");
    var kT = vm.partita + "|" + vm.qi + "|" + vm.passo + "|" + (vm.rip || 0);
    if (conTempo && ui.kTempo !== kT) { ui.kTempo = kT; ui.durata = (vm.passo === "stima" ? T_STIMA : T_FICHE) * 1000; ui.fine = Date.now() + vm.resta * 1000; }
    if (!conTempo) { ui.fine = 0; ui.kTempo = null; }
    ui.tempo.style.visibility = conTempo ? "" : "hidden"; ui.barraT.style.visibility = conTempo ? "" : "hidden";
    if (ui.G) tingi(ui, vm.passo === "ripresa" ? null : catDi(vm.q));
    chips(ui, vm, me);
    if (ui.guardo && !ui.targa && !ui.faccine) { ui.faccine = ui.t.faccine(); if (ui.faccine) ui.piede.parentNode.insertBefore(ui.faccine, ui.avviso); }
    if (ui.faccine) ui.faccine.style.display = ui.guardo ? "" : "none";
    // la vista: si rifà solo quando cambia il passo (o chi ha il telefono), poi si aggiornano i pezzi
    var k = vm.partita + "|" + vm.qi + "|" + vm.passo + "|" + (vm.rip || 0) + "|" + (cb.locale ? me : "") + "|" + (ui.guardo ? 1 : 0);
    if (k !== ui.vistaK) {
      ui.vistaK = k; if (ui.vista && ui.vista.via) ui.vista.via(); ui.linea = null; if (ui.G) ui.scena.classList.remove("attesa3d");
      while (ui.centro.firstChild) ui.centro.removeChild(ui.centro.firstChild);
      while (ui.piede.firstChild) ui.piede.removeChild(ui.piede.firstChild);
      ui.piede.className = "stima-piede"; ui.centro.className = "stima-centro";   // (5 dic 2026: prima «bloccato» restava e dalla 2ª domanda le stime non si toccavano più)
      ui.vista = vm.passo === "ripresa" ? vistaRipresa(ui, vm) : vm.passo === "stima" ? vistaStima(ui, vm, cb, me) : vm.passo === "fiche" ? vistaFiche(ui, vm, cb, me)
        : vm.passo === "rivela" ? vistaRivela(ui, vm, cb, me) : null;
    }
    if (ui.vista && ui.vista.agg) ui.vista.agg(vm, cb);
  }
  function chips(ui, vm, me) {
    var riv = vm.passo === "rivela" && vm.esito, inAnim = riv && ui.rivFatta !== vm.partita + "|" + vm.qi;
    vm.players.forEach(function (p) {
      var c = ui.chip[p.id];
      ui.punti.classList.toggle("molti", vm.players.length > 4);
      if (!c) { c = ui.chip[p.id] = { n: ui.el("b"), p: ui.el("i"), s: ui.el("em") }; c.nodo = ui.el("div", { class: "stima-chip" }, [c.n, c.s, c.p]); ui.punti.appendChild(c.nodo); c.nodo.style.setProperty("--c", p.col || "#ff4f86"); }
      var nome = (p.forse ? "📶 " : "") + p.nome;
      if (c.n.textContent !== nome) c.n.textContent = nome;
      var pt = inAnim && vm.esito.prima && vm.esito.prima[p.id] != null ? vm.esito.prima[p.id] : p.punti, tp = fmtN(pt);
      if (c.p.textContent !== tp) c.p.textContent = tp;
      var fatto = vm.passo === "stima" ? vm.fattiS.indexOf(p.id) >= 0 : vm.passo === "fiche" ? vm.fattiF.indexOf(p.id) >= 0 : false;
      var segno = fatto ? "✓" : "";
      if (c.s.textContent !== segno) c.s.textContent = segno;
      c.nodo.classList.toggle("via", !!p.via || !!p.forse);
      c.nodo.classList.toggle("io", p.id === me);
      c.nodo.classList.toggle("fatto", fatto);
    });
    if (ui.G) {   // (le proposte: da 5 in su due righe, tutti in vista; in 5 e 6 nome e punti affiancati, da 7 il nome sopra e i punti sotto: affiancati in 4 colonne i nomi lunghi si tagliavano)
      var nP = vm.players.length, pc = Math.min(5, Math.ceil(nP / 2));
      ui.punti.style.setProperty("--pc", pc); ui.punti.classList.toggle("riga1", nP > 4 && pc <= 3);
    }
    var lw = ui.punti.clientWidth, kn = vm.players.map(function (p) { return (p.forse ? "📶 " : "") + p.nome; }).join("|") + "#" + lw + "#" + (ui.punti.style.getPropertyValue("--pc") || "");
    if (lw && ui.kNomi !== kn) { ui.kNomi = kn; adattaNomi(ui); }
  }
  // (5 dic 2026) il nome intero nei punteggi in alto: si rimpicciolisce prima di tagliarsi (prima «IL PAPPO…» già in 4)
  function adattaNomi(ui) {
    Object.keys(ui.chip).forEach(function (id) {
      var b = ui.chip[id].n; b.style.fontSize = "";
      for (var f = 0.76, fMin = ui.G ? 0.44 : 0.59, dF = ui.G ? 0.03 : 0.04; b.scrollWidth > b.clientWidth + 1 && f > fMin; f -= dF) b.style.fontSize = f.toFixed(2) + "rem";
    });
  }
  // (5 dic 2026) i nomi sulle righe delle stime: si rimpiccioliscono prima di tagliarsi (prima «IL / PAPPO» in 3, «IL…» in 8)
  // (5 dic 2026, la colonna; scelta C del Cervello: «il nome conta più di tutto ed è sempre intero») sulle righe accanto alla colonna
  // il nome sta SOTTO il numero: se non ci sta si rimpicciolisce un poco, poi (tanti nomi sulla stessa stima) va su due righe. Il numero:
  // se non ci sta, prima le fiche si accavallano, poi si stringe. (Prima «IL / PAPPO», poi «IL PAPF», «Marc».)
  function adattaRighe(L) {
    L.righe.forEach(function (x) {
      var rv = x.nodo.querySelector(".stima-rv"), b = rv && rv.querySelector("b"), s = rv && rv.querySelector("small"); if (!s) return;
      function corto() { return s.scrollWidth > s.clientWidth + 1 || s.scrollHeight > s.clientHeight + 1; }
      function stringi(f0, fMin) { for (var f = f0; corto() && f > fMin; f -= 0.04) s.style.fontSize = f.toFixed(2) + "rem"; }
      s.style.fontSize = ""; b.style.fontSize = ""; s.classList.remove("due");
      if (x.fi) {
        var nf = x.fi.children.length, fitta = L.box.classList.contains("fitta");
        var stretto = function () { return fitta ? s.scrollWidth > s.clientWidth + 1 : b.offsetWidth > rv.clientWidth; };   // (nelle righe fitte: il nome che non ci sta)
        x.fi.classList.toggle("fitte", nf > 3 || (nf > 1 && stretto()));
        for (var fb = parseFloat(getComputedStyle(b).fontSize) / 16 - 0.04; stretto() && fb > 0.79; fb -= 0.04) b.style.fontSize = fb.toFixed(2) + "rem";
      }
      stringi(parseFloat(getComputedStyle(s).fontSize) / 16 - 0.04, 0.59);
      if (corto() && !L.box.classList.contains("fitta")) { s.classList.add("due"); s.style.fontSize = ""; stringi(0.68, 0.55); }
      else if (corto()) stringi(parseFloat(getComputedStyle(s).fontSize) / 16 - 0.03, 0.5);   // (nelle righe fitte niente seconda riga)
    });
  }
  function avviso(testo) {
    if (!UI || !testo) return;
    UI.avviso.textContent = testo; UI.avviso.classList.remove("su"); void UI.avviso.offsetWidth; UI.avviso.classList.add("su");
  }
  function cartaDomanda(ui, vm, piccola) {
    var q = vm.q || {}, g = q.k === "g";
    if (ui.G) {   // (le proposte) la categoria con la sua emoji 3D; nella C anche l'adesivo grande sull'angolo
      var ca = catDi(q), et = ui.el("small", { class: "stima-dcat" }, [emo3d(ui.el, ca, "stima-dico"), ui.el("span", { text: g ? "Su di noi · vince chi va più vicino alla media" : ca.nome })]);
      var figli = [et, ui.el("p", { text: q.d || "" })];
      if (ui.G === "C") figli.unshift(emo3d(ui.el, ca, "stima-adesivo"));   // (prima di tutto: galleggia nell'angolo e il testo ci gira intorno)
      return ui.el("div", { class: "stima-dom" + (g ? " gruppo" : "") + (piccola ? " piccola" : "") }, figli);
    }
    return ui.el("div", { class: "stima-dom" + (g ? " gruppo" : "") + (piccola ? " piccola" : "") }, [
      ui.el("small", { text: g ? "👥 Su di noi · vince chi va più vicino alla media" : (CAT[q.c] || "🎯 Domanda") }),
      ui.el("p", { text: q.d || "" })]);
  }
  function suona(tipo) {
    try {
      var ac = SG.audioCtx && SG.audioCtx(); if (!ac) return;
      var o = ac.createOscillator(), g = ac.createGain(), t0 = ac.currentTime;
      o.connect(g); g.connect(ac.destination);
      if (tipo === "tic") { o.type = "triangle"; o.frequency.value = 1300; g.gain.setValueAtTime(0.05, t0); g.gain.exponentialRampToValueAtTime(0.001, t0 + 0.05); o.start(t0); o.stop(t0 + 0.06); }
      else { o.type = "sine"; o.frequency.setValueAtTime(660, t0); o.frequency.setValueAtTime(990, t0 + 0.12); g.gain.setValueAtTime(0.12, t0); g.gain.exponentialRampToValueAtTime(0.001, t0 + 0.5); o.start(t0); o.stop(t0 + 0.52); }
    } catch (e) {}
  }
  function vibra(p) { try { if (navigator.vibrate) navigator.vibrate(p); } catch (e) {} }
  // ----- la soddisfazione della colonna (5 dic 2026, il proprietario: «bella, soddisfacente da riempire, quindi magari delle
  // vibrazioni quando la fai salire e la fai scendere, un suono carino che ti dia soddisfazione») -----
  // Un tic breve a ogni tacca che la colonna passa (mai più di uno ogni 70 ms), un colpo più pieno sui numeri tondi (1, 10, 100…,
  // il massimo); niente al semplice appoggio del dito. Il suono a scatti, come un cricchetto, sale di nota con l'altezza; un «toc»
  // quando lasci. Su iPhone il browser non vibra: lì c'è il suono. (window.__stimaSpiaSuoni: solo le prove, i suoni fatti.)
  var VIB_MS = 70, SUONO_MS = 38, FB = { v: 0, s: 0, att: null }, RUMORE = null;
  function ac0() { try { return SG.audioCtx && SG.audioCtx(); } catch (e) { return null; } }
  function rumore(ac) {
    if (RUMORE && RUMORE.sampleRate === ac.sampleRate) return RUMORE;
    var n = Math.round(ac.sampleRate * 0.05), b = ac.createBuffer(1, n, ac.sampleRate), d = b.getChannelData(0);
    for (var i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
    return (RUMORE = b);
  }
  function spiaSuono(o) { try { if (window.__stimaSpiaSuoni) window.__stimaSpiaSuoni.push(Object.assign({ t: performance.now() }, o)); } catch (e) {} }
  // il cricchetto: un colpetto secco e una nota corta che sale con l'altezza (p da 0 in fondo a 1 in cima); forte = più pieno
  function scatto(p, forte, piano) {
    spiaSuono({ tipo: "scatto", p: p, forte: !!forte, piano: piano || 1 });
    var ac = ac0(); if (!ac) return;
    try {
      var t0 = ac.currentTime, f = 520 * Math.pow(2, tra(0, p, 1) * 1.6), k = (piano || 1) * (forte ? 1.6 : 1);
      var o = ac.createOscillator(), g = ac.createGain();
      o.type = "triangle"; o.frequency.setValueAtTime(f, t0); o.frequency.exponentialRampToValueAtTime(f * 0.8, t0 + 0.04);
      g.gain.setValueAtTime(0.05 * k, t0); g.gain.exponentialRampToValueAtTime(0.0005, t0 + (forte ? 0.08 : 0.035));
      o.connect(g); g.connect(ac.destination); o.start(t0); o.stop(t0 + 0.09);
      var s = ac.createBufferSource(), bp = ac.createBiquadFilter(), gn = ac.createGain();
      s.buffer = rumore(ac); bp.type = "bandpass"; bp.frequency.value = Math.min(9000, f * 2.4); bp.Q.value = 2.5;
      gn.gain.setValueAtTime(0.09 * k, t0); gn.gain.exponentialRampToValueAtTime(0.0005, t0 + 0.016);
      s.connect(bp); bp.connect(gn); gn.connect(ac.destination); s.start(t0); s.stop(t0 + 0.03);
      if (forte) {
        var o2 = ac.createOscillator(), g2 = ac.createGain();
        o2.type = "sine"; o2.frequency.value = f * 1.5; g2.gain.setValueAtTime(0.035 * k, t0); g2.gain.exponentialRampToValueAtTime(0.0005, t0 + 0.12);
        o2.connect(g2); g2.connect(ac.destination); o2.start(t0); o2.stop(t0 + 0.13);
      }
    } catch (e) {}
  }
  // quando lasci la colonna: un «toc» di legno
  function toc() {
    spiaSuono({ tipo: "toc" });
    var ac = ac0(); if (!ac) return;
    try {
      var t0 = ac.currentTime, o = ac.createOscillator(), g = ac.createGain();
      o.type = "sine"; o.frequency.setValueAtTime(320, t0); o.frequency.exponentialRampToValueAtTime(150, t0 + 0.09);
      g.gain.setValueAtTime(0.16, t0); g.gain.exponentialRampToValueAtTime(0.0005, t0 + 0.13);
      o.connect(g); g.connect(ac.destination); o.start(t0); o.stop(t0 + 0.14);
      var s = ac.createBufferSource(), lp = ac.createBiquadFilter(), gn = ac.createGain();
      s.buffer = rumore(ac); lp.type = "lowpass"; lp.frequency.value = 1800;
      gn.gain.setValueAtTime(0.12, t0); gn.gain.exponentialRampToValueAtTime(0.0005, t0 + 0.025);
      s.connect(lp); lp.connect(gn); gn.connect(ac.destination); s.start(t0); s.stop(t0 + 0.04);
    } catch (e) {}
  }
  // una tacca passata: il suono (al massimo uno ogni 38 ms) e il tic (al massimo uno ogni 70 ms: il colpo pieno arrivato troppo presto
  // parte appena si può, quelli piccoli si saltano). senzaVib: solo il suono (‹ › al primo tocco: lì vibra già il tasto, col cuore)
  function tacca(p, forte, senzaVib) {
    var ora = performance.now();
    if (ora - FB.s >= SUONO_MS) { FB.s = ora; scatto(p, forte); }
    if (senzaVib) return;
    if (ora - FB.v >= VIB_MS) { var piena = forte || !!FB.att; FB.v = ora; clearTimeout(FB.att); FB.att = null; vibra(piena ? 24 : 8); }   // (un colpo pieno rimandato non si perde)
    else if (forte && !FB.att) FB.att = setTimeout(function () { FB.att = null; FB.v = performance.now(); vibra(24); }, VIB_MS - (ora - FB.v));
  }

  // ----- si riprende -----
  function vistaRipresa(ui, vm) {
    ui.centro.appendChild(ui.el("div", { class: "stima-attesa" }, [ui.el("div", { class: "stima-big", text: "🔁" }), ui.el("p", { text: "Si riprende…" })]));
    var p = ui.el("p", { class: "stima-conto" }); ui.piede.appendChild(p);
    ui.t.contoAvanti(p, vm.resta || RESPIRO, null, "r|" + vm.partita + "|" + (vm.rip || 0));
    return null;
  }

  // ----- la stima: il numero (o la percentuale) in segreto -----
  function vistaStima(ui, vm, cb, me) {
    var el = ui.el, g = vm.q && vm.q.k === "g";
    ui.centro.appendChild(cartaDomanda(ui, vm, false));
    if (ui.guardo || ui.aspetto) {
      if (ui.G) ui.scena.classList.add("attesa3d");
      var conta = el("p", { class: "stima-sotto" });
      ui.centro.appendChild(el("div", { class: "stima-attesa" }, [ui.G ? el("div", { class: "stima-big3d" }, [emo3d(el, catDi(vm.q), "stima-bigemo")]) : el("div", { class: "stima-big", text: "🤔" }), el("p", { text: g ? "Tutti mettono una percentuale…" : "Tutti pensano a un numero…" }), conta]));
      return { agg: function (v) { var n = v.players.filter(function (p) { return !p.via; }).length; conta.textContent = "✓ " + v.fattiS.length + " su " + n; } };
    }
    // (5 dic 2026) la colonna che si riempie col dito, sulla scala di questa domanda; sotto ‹ ✅ Fatto ›
    var inp = creaColonna(el, scalaDi(vm.q), { u: g ? "" : (vm.q.u || ""), G: ui.G, ca: ui.G ? catDi(vm.q) : null });
    ui.centro.appendChild(inp.zona);
    var fatto = el("button", { class: "btn btn-primario stima-fatto", text: "✅ Fatto" });
    var stato = el("p", { class: "stima-stato" });
    ui.piede.classList.add("con-frecce");
    ui.piede.appendChild(inp.meno); ui.piede.appendChild(fatto); ui.piede.appendChild(inp.piu); ui.piede.appendChild(stato);
    var inviata = false, kMia = vm.partita + "|" + vm.qi;
    function chiudi(auto) {
      if (inviata) return;
      var v = inp.valore();
      if (v == null) { if (!auto) avviso("Riempi la colonna col dito"); return; }
      inviata = true; inp.attiva(false); fatto.style.display = "none";
      stato.textContent = "✅ " + (g ? v + "%" : fmtN(v)) + " · aspettiamo gli altri…";
      cb.onMossa({ a: "stima", v: v, ok: true, chi: me });
    }
    fatto.onclick = function () { chiudi(false); };
    // allo scadere (online) si manda da sola la stima che c'è, se si è toccata la scala
    var autoT = null;
    if (!vm.loc) autoT = setTimeout(function () { if (!ui.morto) chiudi(true); }, Math.max(0, vm.resta * 1000 - 700));
    return {
      via: function () { inp.via(); clearTimeout(autoT); },
      agg: function (v, cb2) {
        var mia = cb2.mia;
        if (!inviata && mia && mia.partita + "|" + mia.qi === kMia && mia.v != null) {
          inp.metti(mia.v);
          if (mia.ok) { inviata = true; inp.attiva(false); fatto.style.display = "none"; stato.textContent = "✅ " + (g ? mia.v + "%" : fmtN(mia.v)) + " · aspettiamo gli altri…"; }
        }
        if (!inviata && v.fattiS.indexOf(me) >= 0) { inviata = true; inp.attiva(false); fatto.style.display = "none"; stato.textContent = "✅ Fatto · aspettiamo gli altri…"; }
      } };
  }

  // ----- le stime in fila (fiche e rivelazione) -----
  function nomiDi(vm, ids, me) {
    return ids.map(function (id) { var p = vm.players.filter(function (x) { return x.id === id; })[0]; return id === me ? "tu" : p ? p.nome : "?"; }).join(", ");
  }
  // (5 dic 2026, la colonna) le stime accanto alla colonna, per le fiche e la rivelazione: la colonna con la scala della domanda,
  // su di lei il puntino di ogni stima alla sua altezza vera; a destra la sua riga, spostata solo quanto serve perché le righe
  // non si tocchino (un filo unisce il puntino alla riga). dati = [{ v, ids, q }] dalla più alta alla più bassa (q: la quota, se c'è).
  var SVGNS = "http://www.w3.org/2000/svg";
  function creaLinea(ui, vm, me, tocca, S, dati) {
    var el = ui.el, tac = el("div", { class: "stima-tacche" });
    var riempi = el("div", { class: "stima-riempi blu" + (ui.G === "B" || ui.G === "C" ? " oro" : "") }, [el("i", { class: "stima-bolle" })]), col = el("div", { class: "stima-col stretta" }, [riempi]);
    var svg = document.createElementNS(SVGNS, "svg"); svg.setAttribute("class", "stima-fili");
    var box = el("div", { class: "stima-linea stima-colstime" + (dati.length > 6 ? " tante" : "") }, [tac, col, svg]), righe = [];
    dati.forEach(function (s, i) {
      var fi = el("div", { class: "stima-fi" }), figli = [];
      if (s.q) figli.push(el("span", { class: "stima-q", text: "×" + s.q }));
      figli.push(el("div", { class: "stima-rv" }, [el("b", { text: etichetta(S, s.v) }), el("small", { text: nomiDi(vm, s.ids, me) })]));
      figli.push(fi);
      var r = el("div", { class: "stima-riga" + (s.ids.indexOf(me) >= 0 ? " mia" : "") }, figli);
      if (tocca) r.onclick = function () { tocca(i); };
      var p0 = vm.players.filter(function (x) { return x.id === s.ids[0]; })[0], c = (p0 && p0.col) || "#ffffff";
      var pt = el("i", { class: "stima-punto" }); pt.style.setProperty("--c", c);
      var ln = document.createElementNS(SVGNS, "line"); ln.setAttribute("stroke", c); svg.appendChild(ln);
      box.appendChild(r); box.appendChild(pt);
      righe.push({ nodo: r, fi: fi, s: s, punto: pt, filo: ln });
    });
    var L = { box: box, righe: righe, riempi: riempi, S: S, G: null, tacche: [], dopo: null, ro: null };
    L.y = function (v) { var G = L.G; return G ? G.bot - S.pos(v) * (G.bot - G.top) : 0; };
    function layout() {
      var W = box.clientWidth, H = box.clientHeight; if (!W || !H) return;
      var largo = etichetta(S, S.hi), fsE = largo.length <= 4 ? 14 : 12, top = 16, bot = H - 16;
      L.tacche = taccheDi(S, bot - top, fsE * 2.3);
      var lw = 0; L.tacche.forEach(function (t) { if (t.et) lw = Math.max(lw, etichetta(S, t.v).length); });
      lw = Math.ceil(lw * fsE * 0.6);
      var colX = lw + 22, colW = 30, rowX = colX + colW + 24, colT = top - 10, colH = bot - top + 20;
      L.G = { W: W, H: H, top: top, bot: bot, colX: colX, colW: colW, colT: colT, colH: colH, rowX: rowX, fsE: fsE };
      while (tac.firstChild) tac.removeChild(tac.firstChild);
      L.ets = [];
      L.tacche.forEach(function (t) {
        var y = L.y(t.v), tk = el("i", { class: "stima-tk" + (t.et ? "" : " picc") });
        tk.style.left = (colX - (t.et ? 14 : 8)) + "px"; tk.style.width = (t.et ? 10 : 5) + "px"; tk.style.top = y.toFixed(1) + "px"; tac.appendChild(tk);
        if (t.et) { var e = el("span", { class: "stima-et", text: etichetta(S, t.v) }); e.style.right = (W - colX + 18) + "px"; e.style.top = y.toFixed(1) + "px"; e.style.fontSize = fsE + "px"; tac.appendChild(e); L.ets.push({ n: e, y: y, via: false }); }
      });
      col.style.left = colX + "px"; col.style.width = colW + "px"; col.style.top = colT + "px"; col.style.height = colH + "px";
      // (6 dic 2026) se le righe da 28 px non ci stanno (in 9-10 sul telefono basso, col riquadro della risposta) diventano «fitte»: il
      // numero e il nome sulla stessa riga, più basse, così non si coprono e il nome resta in vista
      var n = righe.length, fitta = n > 1 && H < 32 * n - 4, rowH = fitta ? Math.max(16, Math.floor(H / n) - 2) : Math.max(28, Math.min(46, Math.floor(H / Math.max(1, n)) - 3));
      if (box.classList.contains("fitta") !== fitta) { box.classList.toggle("fitta", fitta); if (L.dopoFitta) L.dopoFitta(); }
      var y0 = righe.map(function (r) { return L.y(r.s.v); }), ys = sistema(y0, rowH + (fitta ? 2 : 4), rowH / 2 + 1, H - rowH / 2 - 1);
      righe.forEach(function (r, i) {
        r.y0 = y0[i];
        r.nodo.style.left = rowX + "px"; r.nodo.style.top = (ys[i] - rowH / 2).toFixed(1) + "px"; r.nodo.style.height = rowH + "px";
        r.punto.style.left = (colX + colW / 2) + "px"; r.punto.style.top = y0[i].toFixed(1) + "px";
        r.filo.setAttribute("x1", colX + colW - 2); r.filo.setAttribute("y1", y0[i].toFixed(1));
        r.filo.setAttribute("x2", rowX); r.filo.setAttribute("y2", ys[i].toFixed(1));
      });
      if (L.dopo) L.dopo();
    }
    L.layout = layout;
    L.dopoFitta = function () { setTimeout(function () { adattaRighe(L); }, 0); };
    try { L.ro = new ResizeObserver(function () { layout(); adattaRighe(L); }); L.ro.observe(box); } catch (e) { setTimeout(layout, 60); }
    return L;
  }
  function vistaFiche(ui, vm, cb, me) {
    var el = ui.el, gioco = !ui.guardo && !ui.aspetto && vm.players.some(function (p) { return p.id === me && !p.via; });
    ui.centro.appendChild(cartaDomanda(ui, vm, true));
    var mie = [], inviata = false, kMia = vm.partita + "|" + vm.qi;
    var L = creaLinea(ui, vm, me, gioco ? function (i) {
      if (inviata) return;
      mie.push(vm.linea[i].v); if (mie.length > 2) mie.shift();
      disegnaFiche(); cb.onMossa({ a: "fiche", f: mie.slice(), chi: me });
      vibra(10);
    } : null, scalaDi(vm.q), vm.linea || []);
    ui.centro.appendChild(el("p", { class: "stima-guida", text: gioco ? "Punta le tue 2 fiche sulla stima che va più vicino" : "Si puntano le fiche sulla stima che va più vicino" }));
    ui.centro.appendChild(L.box); ui.linea = L; adattaRighe(L);
    var palle = el("div", { class: "stima-mie" }), fatto = el("button", { class: "btn btn-primario stima-fatto", text: "✅ Fatto" }), stato = el("p", { class: "stima-stato" });
    if (gioco) { ui.piede.appendChild(palle); ui.piede.appendChild(fatto); }
    ui.piede.appendChild(stato);
    var colMio = ((vm.players.filter(function (p) { return p.id === me; })[0]) || {}).col || "#ff4f86";
    function disegnaFiche() {
      L.righe.forEach(function (r) {
        var n = mie.filter(function (v) { return v === r.s.v; }).length;
        while (r.fi.firstChild) r.fi.removeChild(r.fi.firstChild);
        for (var i = 0; i < n; i++) { var d = el("i", { class: "stima-fiche" }); d.style.setProperty("--c", colMio); r.fi.appendChild(d); }
        r.nodo.classList.toggle("scelta", n > 0);
      });
      while (palle.firstChild) palle.removeChild(palle.firstChild);
      for (var i = 0; i < 2; i++) { var d = el("i", { class: "stima-fiche" + (i < 2 - mie.length ? "" : " usata") }); d.style.setProperty("--c", colMio); palle.appendChild(d); }
      fatto.textContent = mie.length ? "✅ Fatto" : "Non punto";
      adattaRighe(L);
    }
    function chiudi() {
      if (inviata) return; inviata = true;
      fatto.style.display = "none"; palle.style.display = "none"; stato.textContent = "✅ Fatto · aspettiamo gli altri…";
      ui.centro.classList.add("bloccato");
      cb.onMossa({ a: "fiche", f: mie.slice(), ok: true, chi: me });
    }
    fatto.onclick = chiudi;
    if (gioco) disegnaFiche();
    return { via: function () { if (L.ro) try { L.ro.disconnect(); } catch (e) {} }, agg: function (v, cb2) {
      if (!gioco) { var n = v.players.filter(function (p) { return !p.via; }).length; stato.textContent = "🪙 Puntano… ✓ " + v.fattiF.length + " su " + n; return; }
      var mia = cb2.mia;
      if (!inviata && mia && mia.partita + "|" + mia.qi === kMia && mia.f && mia.f.length && !mie.length) { mie = mia.f.slice(); disegnaFiche(); }
      if (!inviata && (v.fattiF.indexOf(me) >= 0 || (mia && mia.partita + "|" + mia.qi === kMia && mia.okF))) { inviata = true; fatto.style.display = "none"; palle.style.display = "none"; stato.textContent = "✅ Fatto · aspettiamo gli altri…"; ui.centro.classList.add("bloccato"); }
    } };
  }

  // ----- la rivelazione: il numero vero sale tra le stime -----
  function piedeAvanti(ui, vm, cb, dopoMs) {
    var el = ui.el;
    setTimeout(function () {
      if (ui.morto) return;
      if (cb.sonoHost) {
        var b = el("button", { class: "btn btn-primario stima-fatto", text: vm.qi + 1 >= vm.n ? "🏁 La classifica" : "Avanti ▶", onclick: cb.onAvanti });
        ui.piede.appendChild(b);
        if (!vm.loc) ui.t.contoAvanti(b, T_AVANTI, cb.onAvanti, "av|" + vm.partita + "|" + vm.qi + "|" + (vm.rip || 0));
      } else {
        var p = el("p", { class: "stima-conto" }); ui.piede.appendChild(p);
        ui.t.contoAvanti(p, Math.max(1, vm.resta - Math.round(ANIM / 1000)), null, "av|" + vm.partita + "|" + vm.qi + "|" + (vm.rip || 0));
      }
    }, dopoMs);
  }
  function righePunti(ui, vm, me, es) {
    var el = ui.el, box = el("div", { class: "stima-esito" }), nome = function (id) { return nomiDi(vm, [id], me); }, righe = [];
    if (es.k === "v") {
      righe.push(["🎯", "Risposta: " + fmtN(es.r) + (es.u ? " " + es.u : ""), "", "risp"]);
      if (es.vinc.length) righe.push(["🏆", (es.vinc.length > 1 ? "Più vicini: " : "Più vicino: ") + es.vinc.map(nome).join(", "), "+" + fmtN(P_VICINO * (es.doppia ? 2 : 1))]);
      else righe.push(["🤷", "Nessuno ha dato un numero", ""]);
      if (es.centro.length) righe.push(["🎯", "Centro! " + es.centro.map(nome).join(", "), "+" + fmtN(P_CENTRO * (es.doppia ? 2 : 1))]);
      Object.keys(es.fichePt).forEach(function (id) {
        var p = vm.players.filter(function (x) { return x.id === id; })[0], d = el("i", { class: "stima-fiche" }); d.style.setProperty("--c", (p && p.col) || "#fff");
        righe.push([d, "Fiche giuste: " + nome(id), "+" + fmtN(es.fichePt[id])]);
      });
    } else {
      if (es.media != null) righe.push(["📊", "Media: " + String(es.media).replace(".", ",") + "%", "", "risp"]);
      es.ord.forEach(function (o) { if (o.pt) righe.push([["🥇", "🥈", "🥉"][o.pos - 1] || "", nome(o.id) + " · " + o.v + "%", "+" + fmtN(o.pt)]); });
      if (!es.ord.length) righe.push(["🤷", "Nessuno ha risposto", ""]);
    }
    righe.forEach(function (r) { box.appendChild(el("div", { class: "stima-er" + (r[3] ? " " + r[3] : "") }, [typeof r[0] === "string" ? el("span", { text: r[0] }) : r[0], el("span", { class: "tx", text: r[1] }), el("b", { text: r[2] })])); });
    if (es.x) box.appendChild(el("p", { class: "stima-sapevi" }, [el("b", { text: "💡 Lo sapevi? " }), document.createTextNode(es.x)]));
    return box;
  }
  // (5 dic 2026) mentre il numero sale, al posto dei punti un riquadro nascosto UGUALE per ogni esito (la risposta, un vincitore,
  // «Lo sapevi?»): prima c'era già quello vero nascosto, più alto con «Centro!» o con tante fiche giuste, e le stime si stringevano
  // di più prima del tempo. Quando il numero si ferma arriva quello vero e lo spazio si allarga o si stringe piano.
  function segnaposto(ui, vm, es) {
    var el = ui.el, box = el("div", { class: "stima-esito velato finto" }), righe = [];
    if (es.k === "v") righe = [["🎯", "Risposta: 0", "risp"], ["🏆", "Più vicino: —"]];
    else { righe = [["📊", "Media: 0%", "risp"]]; var n = Math.min(3, (es.ord || []).length); for (var i = 0; i < Math.max(1, n); i++) righe.push(["🥇", "—"]); }
    righe.forEach(function (r) { box.appendChild(el("div", { class: "stima-er" + (r[2] ? " " + r[2] : "") }, [el("span", { text: r[0] }), el("span", { class: "tx", text: r[1] }), el("b", { text: "+300" })])); });
    if (es.x) box.appendChild(el("p", { class: "stima-sapevi" }, [el("b", { text: "💡 Lo sapevi? " }), document.createTextNode(es.x)]));
    return box;
  }
  function scopri(sotto, finto, vero) {
    var h0 = sotto.offsetHeight;
    if (finto.parentNode === sotto) sotto.replaceChild(vero, finto); else if (vero.parentNode !== sotto) sotto.appendChild(vero);
    sotto.style.height = ""; sotto.style.overflow = "";
    vero.classList.add("su");
    var h1 = sotto.offsetHeight;
    if (Math.abs(h1 - h0) > 1 && sotto.animate) {
      sotto.style.overflow = "hidden";
      var a = sotto.animate([{ height: h0 + "px" }, { height: h1 + "px" }], { duration: 300, easing: "ease-out" });
      a.onfinish = a.oncancel = function () { sotto.style.overflow = ""; };
    }
  }
  // (5 dic 2026, la colonna) la rivelazione, uguale per le domande vere e per quelle su di noi: la colonna si riempie d'azzurro
  // fino al numero vero (o fino alla media), passa i puntini delle stime; la stima più vicina PER ORA si accende, poi chi vince.
  // Sale sempre in ANIM ms, qualunque sia il numero: il tempo non dice niente.
  function righeGruppo(es) {
    var per = {};
    (es.ord || []).forEach(function (o) { (per[o.v] = per[o.v] || []).push(o.id); });
    return Object.keys(per).map(Number).sort(function (a, b) { return b - a; }).map(function (v) { return { v: v, ids: per[v] }; });
  }
  function vistaRivela(ui, vm, cb, me) {
    var el = ui.el, es = vm.esito, g = es.k === "g", S = scalaDi(vm.q);
    ui.centro.appendChild(cartaDomanda(ui, vm, true));
    var L = creaLinea(ui, vm, me, null, S, g ? righeGruppo(es) : (vm.linea || []));
    // le fiche di tutti, coi colori di chi le ha puntate (già decise: non dicono come va a finire)
    if (!g) L.righe.forEach(function (rr) {
      Object.keys(es.fiche || {}).forEach(function (id) {
        var p = vm.players.filter(function (x) { return x.id === id; })[0];
        (es.fiche[id] || []).forEach(function (v) { if (v === rr.s.v) { var d = el("i", { class: "stima-fiche" }); d.style.setProperty("--c", (p && p.col) || "#fff"); d.title = p ? p.nome : ""; rr.fi.appendChild(d); } });
      });
      if (rr.fi.children.length > 3) rr.fi.classList.add("fitte");
    });
    var segno = el("div", { class: "stima-segno" + (g ? " media" : "") }, [el("span", { class: "stima-pill" })]);
    L.box.appendChild(segno);
    ui.centro.appendChild(L.box);
    var sotto = el("div", { class: "stima-sotto-riv" }), esBox = righePunti(ui, vm, me, es), finto = segnaposto(ui, vm, es); sotto.appendChild(finto); ui.centro.appendChild(sotto);
    // (5 dic 2026, scelta D del Cervello) mentre sale, sotto niente spazio vuoto: la colonna prende tutto (uguale per ogni esito);
    // quando si ferma arriva il riquadro dei punti e la colonna si accorcia in 0,3 s
    sotto.style.height = "0px"; sotto.style.overflow = "hidden"; finto.style.display = "none";
    ui.linea = L; adattaRighe(L);
    var meta = g ? (es.media == null ? 0 : es.media) : es.r, pMeta = S.pos(meta), pill = segno.firstChild;
    var t0 = performance.now() - Math.min(ANIM, vm.da || 0), ultimaVic = -1, finito = false, vOra = S.lo, ultV = null, conSuono = (vm.da || 0) < ANIM;
    function testo(v, fermo) { return g ? (fermo && es.media != null ? String(es.media).replace(".", ",") : Math.round(v)) + "%" : fmtN(v); }
    function metti(v) {   // la colonna, la scritta e i puntini all'altezza del numero v
      if (!L.G) return;
      var y = L.y(v);
      segno.style.transform = "translateY(" + y.toFixed(1) + "px)";
      L.riempi.style.transform = "translateY(" + (y - L.G.colT).toFixed(1) + "px)";
      (L.ets || []).forEach(function (x) { var via = Math.abs(x.y - y) < 23; if (x.via !== via) { x.via = via; x.n.classList.toggle("via", via); } });
      if (!g) L.righe.forEach(function (r) { var dentro = v >= r.s.v; if (r.dentro !== dentro) { r.dentro = dentro; r.punto.classList.toggle("preso", dentro); } });
    }
    // quando cambia la misura (il telefono girato): la scritta resta grande quanto ci sta, la colonna sul numero giusto
    L.dopo = function () {
      var lungo = g ? 5 : etichetta(S, S.hi).length;
      segno.style.width = Math.max(30, L.G.colX - 3) + "px";
      pill.style.fontSize = Math.max(10, Math.min(15, (L.G.colX - 14) / (lungo * 0.62))).toFixed(1) + "px";
      metti(vOra);
    };
    if (L.G) L.dopo();
    function vicina(v) { var b = -1, d = Infinity; L.righe.forEach(function (x, i) { var dd = Math.abs(x.s.v - v); if (dd < d) { d = dd; b = i; } }); return b; }
    function passo() {
      if (ui.morto || finito) return;
      var k = Math.min(1, (performance.now() - t0) / ANIM), e = 1 - Math.pow(1 - k, 3), v = k >= 1 ? meta : S.val(pMeta * e);
      vOra = v; pill.textContent = testo(v, k >= 1); metti(v);
      // il cricchetto mentre sale (solo il suono, piano): rallenta con la colonna
      if (conSuono && ultV != null && v > ultV) {
        var n = 0, forte = false;
        L.tacche.forEach(function (t) { if (t.v > ultV && t.v <= v) { n++; if (t.forte) forte = true; } });
        var ora = performance.now();
        if (n && ora - FB.s >= SUONO_MS) { FB.s = ora; scatto(S.pos(v), forte, 0.5); }
      }
      ultV = v;
      var vi = vicina(v);
      if (vi !== ultimaVic) { if (ultimaVic >= 0) L.righe[ultimaVic].nodo.classList.remove("vicina"); if (vi >= 0) { L.righe[vi].nodo.classList.add("vicina"); if (k < 1 && conSuono) suona("tic"); } ultimaVic = vi; }
      if (k >= 1) return arriva();
      requestAnimationFrame(passo);
    }
    function arriva() {
      finito = true; ui.rivFatta = vm.partita + "|" + vm.qi;
      if (ultimaVic >= 0) L.righe[ultimaVic].nodo.classList.remove("vicina");
      if (g) L.righe.forEach(function (x) { if (x.s.ids.some(function (id) { return (es.ord || []).some(function (o) { return o.id === id && o.pos === 1; }); })) { x.nodo.classList.add("vinta"); x.punto.classList.add("preso"); } });
      else {
        es.vinti.forEach(function (i) { if (L.righe[i]) L.righe[i].nodo.classList.add("vinta"); });
        L.righe.forEach(function (x) { if (Math.abs(x.s.v - es.r) <= es.r * CENTRO) x.nodo.classList.add("centro"); });
      }
      segno.classList.add("fermo"); pill.textContent = testo(meta, true); metti(meta);
      scopri(sotto, finto, esBox);
      chips(ui, vm, me);
      if (conSuono) {
        suona("fine");
        if (me && es.punti[me]) vibra(!g && es.centro.indexOf(me) >= 0 ? [30, 60, 30, 60, 60] : [30, 60, 30]); else if (me && !g) vibra(15);
      }
    }
    requestAnimationFrame(passo);
    piedeAvanti(ui, vm, cb, Math.max(0, ANIM - (vm.da || 0)));
    return { via: function () { finito = true; if (L.ro) try { L.ro.disconnect(); } catch (e) {} } };
  }

  // =========================================================
  //  LA COLONNA (5 dic 2026, la proposta A scelta dal proprietario: D:/SG-stima-prove/grafica/fogli/foglio-A.png; il proprietario:
  //  «mi piace A la colonna, senza le figure… E che comunque sia bella, soddisfacente da riempire»)
  //  Il dito sulla colonna la riempie fino alla sua altezza (conta solo l'altezza); accanto, il numero grande all'altezza del pieno.
  //  Fermo un attimo col dito giù, la PRECISIONE: il dito sposta la 3ª cifra, un passo ogni PX_FINE px. ‹ › muovono la 3ª cifra.
  //  La scala è quella della domanda (scalaDi). Prima: la freccia sulla scala da 1 a 10.000.000 e la lente (fino al 5 dic 2026).
  // =========================================================
  var PX_FINE = 10, MARG = 24;
  function creaColonna(el, S, opz) {
    var PCT = S.pct;
    var tac = el("div", { class: "stima-tacche" });
    var riempi = el("div", { class: "stima-riempi" }, [el("i", { class: "stima-bolle" })]), col = el("div", { class: "stima-col" }, [riempi]);
    var num = el("b", { class: "stima-num" }), un = el("small", { class: "stima-unita", text: opz.u || "" });
    var grande = el("div", { class: "stima-grande" + (opz.G ? " disp" : "") }, [num, un]), filo = el("i", { class: "stima-filo" });
    if (opz.G === "B" && opz.ca) riempi.appendChild(emo3d(el, opz.ca, "stima-boa"));   // (la proposta B: l'emoji della categoria galleggia sul pieno)
    var PAD = opz.G ? { w: 34, t: 7 } : { w: 0, t: 0 };   // (le proposte: il numero sta dentro un display, che ha il suo bordo)
    var lente = el("div", { class: "stima-lente", text: "🔍 Precisione" });
    var aiuto = el("div", { class: "stima-aiuto" }, [el("b", { text: "👆 Trascina su e giù" }), el("span", { text: PCT ? "e riempi la colonna" : "e riempi la colonna · fermati un attimo per la precisione" })]);
    var zona = el("div", { class: "stima-zona stima-colzona" }, [tac, col, filo, grande, lente, aiuto]);
    var meno = el("button", { class: "stima-fr", type: "button", "aria-label": "Meno", text: "‹" }), piu = el("button", { class: "stima-fr", type: "button", "aria-label": "Più", text: "›" });
    var I = { val: S.lo, tocc: false, attivo: true, drag: false, lente: null, fermoT: null, uy: 0, fermoY: 0, G: null, tacche: [], morto: false };
    function ySu(v) { var G = I.G; return G ? G.bot - S.pos(v) * (G.bot - G.top) : 0; }
    function clampV(v) { return Math.max(S.lo, Math.min(S.hi, Math.round(v))); }
    // il numero sotto il dito: 3 cifre dove un passo della 3ª è largo almeno 4 px, se no 2 (la 3ª con la precisione o con ‹ ›)
    function vDaY(y) {
      var G = I.G, v = S.val(tra(0, (G.bot - y) / (G.bot - G.top), 1));
      if (PCT) return clampV(v);
      var p3 = passo3(v), largo = Math.abs(ySu(Math.min(S.hi, v + p3)) - ySu(v));
      return clampV(largo >= 4 ? Math.round(v / p3) * p3 : sig(v, 2));
    }
    function mostra() {
      zona.classList.toggle("tocca", I.tocc);
      if (!I.tocc) return;
      if (PCT) { num.textContent = I.val + "%"; return; }
      var s = fmtN(I.val);
      if (I.val < 1000) { num.textContent = s; return; }   // la 3ª cifra (quella di ‹ ›) accesa, dai numeri da 4 cifre in su
      var e = Math.round(Math.log10(passo3(I.val))), place = 0, h = "";
      for (var i = s.length - 1; i >= 0; i--) { var ch = s[i]; if (ch === ".") { h = "." + h; continue; } h = (place === e ? "<span class=c>" + ch + "</span>" : ch) + h; place++; }
      num.innerHTML = h;
    }
    function disegna() {   // solo transform: la colonna, il filo e il numero grande all'altezza del numero
      var G = I.G; if (!G) return;
      if (!I.tocc) { riempi.style.transform = "translateY(" + (G.colH + 4) + "px)"; return; }
      var y = ySu(I.val), ny = tra(G.top + G.fs * 0.5, y, G.bot - G.fs * 0.5 - G.unH);
      riempi.style.transform = "translateY(" + (y - G.colT).toFixed(1) + "px)";
      filo.style.transform = "translateY(" + y.toFixed(1) + "px)";
      grande.style.transform = "translateY(" + (ny - G.fs * 0.55 - PAD.t).toFixed(1) + "px)";
    }
    function misura() {
      var r = zona.getBoundingClientRect(); if (!r.width || !r.height) return false;
      var W = r.width, H = r.height, top = MARG, bot = H - MARG, largo = etichetta(S, S.hi);
      var fsE = largo.length <= 3 ? 16 : largo.length <= 5 ? 14 : 13;
      I.G = { top: top, bot: bot };
      I.tacche = taccheDi(S, bot - top, fsE * 2.2);
      var lw = 0; I.tacche.forEach(function (t) { if (t.et) lw = Math.max(lw, etichetta(S, t.v).length); });
      lw = Math.ceil(lw * fsE * 0.6);
      var colW = largo.length > 5 ? 64 : 80, colX = Math.min(Math.round(W * 0.42), lw + 32), colT = top - 14, colH = bot - top + 28;
      var numX = colX + colW + 22, avail = Math.max(40, W - numX - 4);
      // il numero grande: la stessa misura per tutta la domanda (ci sta il numero più lungo della scala)
      var prima = num.innerHTML; num.style.fontSize = "64px"; num.textContent = largo;
      var wl = num.scrollWidth || 1, fs = tra(20, 64 * (avail - PAD.w) / wl, 68);
      num.style.fontSize = fs.toFixed(1) + "px"; num.innerHTML = prima;
      grande.style.left = numX + "px"; grande.style.width = avail + "px";
      var unH = un.textContent ? un.offsetHeight + 6 : 0;
      I.G = { W: W, H: H, top: top, bot: bot, colX: colX, colW: colW, colT: colT, colH: colH, numX: numX, fs: fs, unH: unH };
      while (tac.firstChild) tac.removeChild(tac.firstChild);
      I.tacche.forEach(function (t) {
        var y = ySu(t.v), tk = el("i", { class: "stima-tk" + (t.et ? "" : " picc") });
        tk.style.left = (colX - (t.et ? 16 : 9)) + "px"; tk.style.width = (t.et ? 12 : 6) + "px"; tk.style.top = y.toFixed(1) + "px"; tac.appendChild(tk);
        if (t.et) { var e = el("span", { class: "stima-et", text: etichetta(S, t.v) }); e.style.right = (W - colX + 22) + "px"; e.style.top = y.toFixed(1) + "px"; e.style.fontSize = fsE + "px"; tac.appendChild(e); }
      });
      col.style.left = colX + "px"; col.style.width = colW + "px"; col.style.top = colT + "px"; col.style.height = colH + "px";
      filo.style.left = (colX + colW) + "px"; filo.style.width = Math.max(0, numX - colX - colW - 4) + "px";
      aiuto.style.left = (colX + colW + 14) + "px";
      disegna();
      return true;
    }
    // un numero nuovo: modo «zitto» (il dito appena appoggiato: niente tic), «dito» (un tic a ogni tacca passata), «fine» (un tic a
    // ogni numero: la precisione e ‹ ›; il colpo pieno se passa un numero tondo)
    function cambia(v, modo, senzaVib) {
      v = clampV(v);
      var prima = I.tocc ? I.val : null;
      if (prima === v) return;
      I.val = v; I.tocc = true; mostra(); disegna();
      if (prima == null || modo === "zitto") return;
      var a = Math.min(prima, v), b = Math.max(prima, v), su = v > prima, n = 0, forte = false;
      I.tacche.forEach(function (t) { if (su ? t.v > a && t.v <= b : t.v >= a && t.v < b) { n++; if (t.forte) forte = true; } });
      if (n || modo === "fine") tacca(S.pos(v), forte, senzaVib);
    }
    function yIn(e) { return e.clientY - zona.getBoundingClientRect().top; }
    function chiudiLente() { I.lente = null; lente.classList.remove("su"); zona.classList.remove("fine"); }
    function apriLente() {
      if (!I.drag || PCT || !I.tocc || I.lente) return;
      // la precisione serve solo dove la 3ª cifra sotto il dito è stretta
      if (Math.abs(ySu(Math.min(S.hi, I.val + passo3(I.val))) - ySu(I.val)) >= PX_FINE * 0.8) return;
      I.lente = { y: I.uy, v: I.val, n: 0 }; lente.classList.add("su"); zona.classList.add("fine");
    }
    function avviaFermo(y) { clearTimeout(I.fermoT); I.fermoY = y; if (PCT || I.lente) return; I.fermoT = setTimeout(apriLente, 260); }
    zona.addEventListener("pointerdown", function (e) {
      if (!I.attivo || (!I.G && !misura())) return;   // (il dito arrivato prima della prima misura: si misura adesso)
      e.preventDefault(); try { zona.setPointerCapture(e.pointerId); } catch (x) {}
      ac0();   // il suono si sveglia col primo tocco (iPhone)
      I.drag = true; aiuto.style.opacity = 0; chiudiLente();
      var y = yIn(e); I.uy = y; cambia(vDaY(y), "zitto"); avviaFermo(y);
    });
    zona.addEventListener("pointermove", function (e) {
      if (!I.drag) return;
      var y = yIn(e); I.uy = y;
      if (I.lente) {
        var n = Math.round((I.lente.y - y) / PX_FINE);
        if (n !== I.lente.n) { I.lente.n = n; var v = I.lente.v, d = n > 0 ? 1 : -1; for (var i = 0; i < Math.abs(n); i++) v = clampV(v + d * passo3(v)); cambia(v, "fine"); }
      } else cambia(vDaY(y), "dito");
      if (Math.abs(y - I.fermoY) > 3) avviaFermo(y);
    });
    function su() { if (!I.drag) return; I.drag = false; clearTimeout(I.fermoT); chiudiLente(); if (I.tocc && I.attivo) toc(); }
    zona.addEventListener("pointerup", su); zona.addEventListener("pointercancel", su); zona.addEventListener("lostpointercapture", su);
    // ‹ ›: un tocco = la 3ª cifra (nelle percentuali 1%); tenute premute corrono sempre più in fretta, come i tasti degli anni
    // della Linea del tempo. Al primo tocco vibra già il tasto (il cuore): il tic solo mentre corre.
    function freccia(b, d) {
      var premuto = false, n = 0, tA = null, tP = null, finito = 0;
      function passo(salto, vib) {
        if (!I.attivo) return;
        var v = I.tocc ? I.val : (PCT ? 50 : S.lo);   // (mai il mezzo della scala: sarebbe un aiuto)
        for (var i = 0; i < salto; i++) v = clampV(v + d * (PCT ? 1 : passo3(v)));
        if (!I.tocc) { aiuto.style.opacity = 0; cambia(v, "zitto"); tacca(S.pos(v), false, true); return; }
        cambia(v, "fine", !vib);
      }
      function ferma() { premuto = false; clearTimeout(tA); clearTimeout(tP); b.classList.remove("giu"); }
      function corri() { if (!premuto || !b.isConnected) return ferma(); n++; passo(n < 12 ? 1 : n < 22 ? 2 : n < 32 ? 5 : n < 42 ? 10 : n < 52 ? 25 : 50, true); tP = setTimeout(corri, Math.max(45, 170 - n * 9)); }
      b.addEventListener("pointerdown", function (e) { if (e.button || !I.attivo) return; ac0(); premuto = true; n = 0; finito = 0; b.classList.add("giu"); passo(1, false); tA = setTimeout(corri, 420); try { b.setPointerCapture(e.pointerId); } catch (x) {} });
      ["pointerup", "pointercancel", "lostpointercapture"].forEach(function (ev) { b.addEventListener(ev, function () { if (premuto) finito = Date.now(); ferma(); }); });
      b.addEventListener("click", function () { if (finito && Date.now() - finito < 600) { finito = 0; return; } passo(1, false); });
      b.addEventListener("contextmenu", function (e) { e.preventDefault(); });
    }
    freccia(meno, -1); freccia(piu, 1);
    var ro = null;
    try { ro = new ResizeObserver(function () { misura(); }); ro.observe(zona); } catch (e) { setTimeout(misura, 60); }
    // (solo le prove) dove sta un numero sulla colonna, dal bordo di sopra della zona, e le tacche
    zona.__y = function (v) { return ySu(v); }; zona.__tacche = function () { return I.tacche; }; zona.__scala = S;
    mostra();
    return { zona: zona, meno: meno, piu: piu,
      valore: function () { return I.tocc ? I.val : null; },
      metti: function (v) { I.tocc = true; I.val = clampV(v); mostra(); disegna(); aiuto.style.opacity = 0; },
      attiva: function (b) { I.attivo = !!b; zona.classList.toggle("spenta", !b); meno.classList.toggle("spenta", !b); piu.classList.toggle("spenta", !b); if (!b) { I.drag = false; clearTimeout(I.fermoT); chiudiLente(); } },
      via: function () { I.morto = true; clearTimeout(I.fermoT); if (ro) try { ro.disconnect(); } catch (e) {} } };
  }

  // 🏆 i trofei (js/cuore/trofei.js, gioco «stima»): ognuno salva i SUOI numeri a fine partita, una volta sola (anche se ricarica);
  // mai chi guarda, mai la prova, mai le partite con meno di 3 persone (la foto della fine non ha i numeri)
  var trofeiSalvati = {};
  function salvaTrofei(t, pid, x) {
    if (!pid || !x || trofeiSalvati[pid]) return;
    trofeiSalvati[pid] = true;
    if ((t.linkParams && (t.linkParams.prova || t.linkParams.guarda)) || (t.impostazioni && t.impostazioni.prova)) return;
    if (!(window.SGNube && SGNube.disponibile && SGNube.disponibile() && SGNube.profilo && SGNube.profilo() && SGNube.salvaProgressi)) return;
    var s0 = SGNube.statGioco ? (SGNube.statGioco(ID) || {}) : {};
    if (s0.ultimaPartitaTrofei === pid) return;
    var incr = [["partite", 1]];
    ["centri", "ficheGiuste", "primiGruppo", "vittorie"].forEach(function (k) { if (x[k] > 0) incr.push([k, x[k]]); });
    try { SGNube.salvaProgressi(null, ID, incr, [], [["ultimaPartitaTrofei", pid]]); } catch (e) {}
  }
  // medaglie per POSTO (come il core): 1° oro, 2° argento, 3° bronzo, poi «4°»; a pari merito lo stesso posto
  function medaglie(posti) { return posti.map(function (p) { return ["🥇", "🥈", "🥉"][p - 1] || p + "°"; }); }
  function finale(t, vm, cb) {
    stile(); var s = t.schermata({ icona: "🏆", titolo: "Classifica finale" });
    var targa = !!t.guarda && !t.eliminazione, cl = vm.classifica || [], fac = targa ? null : t.faccine();
    s.classList.add("stima-fine");
    if (targa) s.classList.add("stima-fine-targa");
    (vm.players || []).forEach(function (p) { if (p.omino) OMINI[p.id] = p.omino; });   // (i gettoni del podio: anche per chi è arrivato dopo la saletta)
    var G = grafica(), conPodio = !!G && cl.length >= 2;   // (le proposte A/B/C: i primi tre sul podio, gli altri sotto)
    if (G) { s.classList.add("stima-gfin", "stima-gfin" + G); s.style.background = fondoDi(G, null); }
    if (conPodio) s._contenuto.appendChild(podio(t, vm, cb, cl));
    var fitta = conPodio ? cl.length > 6 : cl.length > 6 || cl.length * 71 + 300 + (fac ? 56 : 0) > (window.innerHeight || 640);
    var ol = t.el("ol", { class: "classifica" + (fitta ? " fitta" : "") }), med = medaglie(cl.map(function (r) { return r.pos; }));
    cl.forEach(function (r, i) {
      if (conPodio && i < 3) return;
      ol.appendChild(t.el("li", { class: r.pos === 1 ? "vincitore" : "" }, [
        t.el("span", { class: "pos", text: med[i] }),
        t.el("span", { class: "nome", text: r.id === cb.myId ? r.nome + " (tu)" : r.nome }),
        t.el("span", { class: "punti", text: fmtN(r.punti) }) ]));
    });
    if (ol.firstChild) s._contenuto.appendChild(ol);
    if (fac) { fac.classList.add("fine-faccine"); s._contenuto.appendChild(fac); }
    if (!cl.some(function (r) { return r.id === cb.myId; })) s._contenuto.appendChild(t.el("p", { class: "modulo-nota", style: "text-align:center;margin-top:10px", text: "Questa partita l'hai guardata." }));
    if (!t.tastiFine(s._piede, { host: cb.sonoHost, nuova: cb.sonoHost ? cb.onNuova : null, esci: cb.onEsci })) {
      if (cb.sonoHost) s._piede.appendChild(t.el("button", { class: "btn btn-primario", text: "↻ Nuova partita (stessi amici)", onclick: cb.onNuova }));
      else s._contenuto.appendChild(t.el("p", { class: "modulo-nota", style: "text-align:center;margin-top:10px", text: targa ? "👀 Se l'host fa un'altra partita, entri anche tu nella saletta." : "Se l'host fa un'altra partita, torni da solo nella saletta." }));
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
    s._contenuto.appendChild(t.el("p", { style: "font-size:1.05rem;line-height:1.5", text: "Questo gioco si gioca online: funziona quando l'app è aperta dal sito pubblicato." }));
    s._piede.appendChild(t.el("button", { class: "btn btn-primario", text: "Ok", onclick: t.esci }));
    t.mostra(s);
  }
  // =========================================================
  //  🎨 LE PROPOSTE GRAFICHE A/B/C (6 dic 2026, la notte; il Cervello: «meno buie e più nostre», col Quiz grafica C come
  //  riferimento: scena tinta dal colore, emoji grande, tasti in rilievo, display d'oro dei numeri). Dal 6 dic 2026 la B è ACCESA per tutti:
  //  GRAFICA = "oggi" è com'era; per le foto window.__stimaGrafica = "A" | "B" | "C" (letta anche dalla pagina che contiene i
  //  telefoni finti). Foto, fogli e LEGGIMI: D:/SG-stima-grafica-prove.
  //   A «Gemello del Quiz»: la scena prende il colore della categoria con la sua emoji 3D grande e leggera di lato, la domanda col
  //     bordo del colore, punteggi, tasti e stime in rilievo, il numero in un display d'oro (come il 500 del Quiz).
  //   B «La colonna a colori»: la colonna si riempie col colore della categoria e la sua emoji 3D galleggia sul pieno; il numero
  //     su un tabellone a led d'oro; la risposta vera sale d'oro. Dietro, uno sfondo fermo di Gemini (carte/stima/fondo.webp, che
  //     il gioco colora con la categoria; finché non c'è, solo il colore).
  //   C «Carta e colori»: il più luminoso: la scena è il colore pieno della categoria, domanda, punteggi e stime su cartoncini
  //     crema con le scritte scure, l'emoji come un bollino, ombre da gioco in scatola, il numero su un cartellino d'oro.
  //  In tutte e tre: chi aspetta vede l'emoji della categoria grande, la risposta è un display d'oro, la classifica un podio.
  // =========================================================
  var GRAFICA = "B";   // (6 dic 2026: il proprietario ha scelto la B «La colonna a colori»; "oggi" = com'era)
  function grafica() {
    var g = null;
    try { g = window.__stimaGrafica || (window.parent && window.parent !== window ? window.parent.__stimaGrafica : null); } catch (e) {}
    g = g || GRAFICA;
    return /^[ABC]$/.test(g) ? g : null;
  }
  // le categorie: nome, emoji 3D (carte/emoji-grandi), emoji, colore (12 colori lontani tra loro)
  var CATG = {
    cibo: ["Cibo", "1f35d", "🍝", "#ff7a2f"], record: ["Record", "1f3c6", "🏆", "#e6b422"], natura: ["Natura", "1f981", "🦁", "#7cbf3a"],
    sport: ["Sport", "26bd", "⚽", "#22b35a"], scienza: ["Scienza", "1f52c", "🔬", "#1fb59a"], gruppo: ["Su di noi", "1f4ca", "📊", "#3fc7f0"],
    italia: ["Italia", "1f3db", "🏛️", "#3a6bff"], spazio: ["Spazio", "1f680", "🚀", "#7a5be0"], arte: ["Arte", "1f3a8", "🎨", "#c04bd6"],
    spettacolo: ["Spettacolo", "1f3ac", "🎬", "#ff5fa2"], corpo: ["Corpo umano", "1fac0", "🫀", "#e8434a"], storia: ["Storia", "1f4dc", "📜", "#b07a4a"]
  };
  function catDi(q) {
    if (!q) return null;
    var k = q.k === "g" ? "gruppo" : q.c, c = CATG[k];
    return c ? { id: k, nome: c[0], f: c[1], ch: c[2], colore: c[3] } : { id: "?", nome: "Domanda", f: "1f3af", ch: "🎯", colore: "#7a5be0" };
  }
  // un'emoji 3D (carte/emoji-grandi); se l'immagine non arriva, l'emoji del telefono
  function emo3d(el, ca, cls) {
    var im = el("img", { class: cls, alt: "", draggable: "false" });
    im.onerror = function () { var s = el("span", { class: cls + " stima-emo", text: ca.ch }); if (im.parentNode) im.parentNode.replaceChild(s, im); };
    im.src = "carte/emoji-grandi/" + ca.f + ".webp";
    return im;
  }
  // i colori (come Il Quiz: niente color-mix, i telefoni vecchi non lo conoscono; il fondo dietro le scritte bianche resta sotto la
  // luminanza 0,18, così si leggono almeno 4,5:1)
  var NOTTE = [17, 20, 46], COL = {}, NEUTRO = "#7a5be0";
  function rgbDi(h) { h = String(h || NEUTRO).replace("#", ""); var n = parseInt(h, 16) || 0; return [n >> 16 & 255, n >> 8 & 255, n & 255]; }
  function aLin(c) { c /= 255; return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); }
  function daLin(x) { x = x <= 0.0031308 ? x * 12.92 : 1.055 * Math.pow(x, 1 / 2.4) - 0.055; return Math.max(0, Math.min(255, Math.round(x * 255))); }
  function lumDi(c) { return 0.2126 * aLin(c[0]) + 0.7152 * aLin(c[1]) + 0.0722 * aLin(c[2]); }
  function aLum(c, L) { var l = lumDi(c) || 0.001; return c.map(function (x) { return daLin(aLin(x) * L / l); }); }
  function mescolaC(a, b, t) { return a.map(function (x, i) { return Math.round(x + (b[i] - x) * t); }); }
  function rgbaC(c, a) { return a == null ? "rgb(" + c.join(",") + ")" : "rgba(" + c.join(",") + "," + a + ")"; }
  function colori(hex) {
    if (COL[hex]) return COL[hex];
    var c = rgbDi(hex), tx = c, l = lumDi(c), i;
    for (i = 0; i < 20 && lumDi(tx) < 0.5; i++) tx = mescolaC(tx, [255, 255, 255], 0.12);   // (il nome sul fondo scuro: schiarito finché si legge)
    var sc = c; for (i = 0; i < 20 && lumDi(sc) > 0.09; i++) sc = mescolaC(sc, [20, 12, 40], 0.1);   // (la tinta scura per le scritte sul crema)
    return (COL[hex] = { c: c, tx: tx, sc: sc,
      s1: aLum(c, Math.min(0.125, 0.045 + 0.1 * Math.pow(l, 0.75))), s2: aLum(mescolaC(NOTTE, c, 0.5), Math.min(0.045, 0.018 + 0.03 * Math.pow(l, 0.75))),
      v1: aLum(c, 0.105), v2: aLum(c, 0.165), v0: aLum(mescolaC(c, [20, 12, 40], 0.35), 0.06), f0: aLum(c, 0.03) });
  }
  var FONDO_A0 = "radial-gradient(110% 55% at 88% 4%,rgba(122,91,224,.34),rgba(122,91,224,0) 70%),radial-gradient(90% 45% at 0% 104%,rgba(224,34,90,.2),rgba(224,34,90,0) 72%),linear-gradient(180deg,#1c1942 0%,#11142e 78%)";
  function fondoDi(G, hex) {
    if (G === "A" && !hex) return FONDO_A0;
    var k = colori(hex || NEUTRO);
    if (G === "A") return "radial-gradient(110% 55% at 88% 4%," + rgbaC(k.s1, 0.95) + "," + rgbaC(k.s1, 0) + " 70%),radial-gradient(90% 45% at 0% 104%," + rgbaC(k.s1, 0.4) + "," + rgbaC(k.s1, 0) + " 72%),linear-gradient(180deg," + rgbaC(k.s2) + " 0%,#11142e 78%)";
    if (G === "B") return "radial-gradient(80% 45% at 30% 62%," + rgbaC(k.v1, 0.9) + "," + rgbaC(k.v1, 0) + " 72%),radial-gradient(110% 50% at 90% 0%," + rgbaC(k.s1) + "," + rgbaC(k.s1, 0) + " 70%),linear-gradient(180deg," + rgbaC(k.s1) + " 0%," + rgbaC(k.s2) + " 100%)";
    return "radial-gradient(120% 60% at 50% 0%," + rgbaC(k.v2) + "," + rgbaC(k.v2, 0) + " 75%),linear-gradient(180deg," + rgbaC(k.v1) + " 0%," + rgbaC(k.v1) + " 55%," + rgbaC(k.v0) + " 100%)";
  }
  // B: lo sfondo fermo di Gemini (testo per Gemini: D:/SG-stima-grafica-prove/gemini-fondo.md); finché non c'è, solo il colore
  var FONDO_IMG = null;
  function fondoImg(fn) {
    if (FONDO_IMG !== null) return fn(FONDO_IMG);
    var im = new Image();
    im.onload = function () { FONDO_IMG = "url(carte/stima/fondo.webp)"; fn(FONDO_IMG); };
    im.onerror = function () { FONDO_IMG = ""; fn(""); };
    im.src = "carte/stima/fondo.webp";
  }
  function varsCat(n, hex) {
    var k = colori(hex || NEUTRO);
    [["--sc", rgbaC(k.c)], ["--stx", rgbaC(k.tx)], ["--ssc", rgbaC(k.sc)], ["--sa", rgbaC(k.c, 0.34)], ["--sb", rgbaC(k.c, 0.72)], ["--sg", rgbaC(k.c, 0.45)],
      ["--sf0", rgbaC(k.f0)], ["--sf2", rgbaC(k.tx)]].forEach(function (x) { n.style.setProperty(x[0], x[1]); });
  }
  // la scena della categoria: un fondo nuovo sale sopra il vecchio (0,6 s, solo opacity), mai un lampo
  function tingi(ui, ca) {
    var k = ca ? ca.id : "";
    if (ui.tinta === k) return;
    var primo = ui.tinta == null; ui.tinta = k;
    varsCat(ui.scena, ca && ca.colore);
    var L = ui.el("div", { class: "stima-fl" + (primo ? " su" : "") });
    L.style.background = fondoDi(ui.G, ca && ca.colore);
    if (ui.G === "B") fondoImg(function (u) { if (!u) return; var im = ui.el("div", { class: "stima-fimg" }); im.style.backgroundImage = u; L.appendChild(im); });
    if (ui.G === "A" && ca) L.appendChild(emo3d(ui.el, ca, "stima-wm"));
    ui.fondo.appendChild(L);
    if (!primo) { void L.offsetWidth; L.classList.add("su"); }
    setTimeout(function () { while (ui.fondo.firstChild && ui.fondo.firstChild !== L) ui.fondo.removeChild(ui.fondo.firstChild); }, primo ? 0 : 700);
  }
  // 🏆 il podio della classifica finale (online): 2° · 1° · 3°, i gettoni il più grandi possibile nello spazio che c'è
  var OMINI = {}, FIGG = {};
  function gettone(id) {
    var cfg = OMINI[id]; if (!cfg || !window.SGOmino) return "";
    var kk = id + "|" + JSON.stringify(cfg);
    if (FIGG[kk] == null) { try { FIGG[kk] = SGOmino.svg(cfg, { quadrato: true }) || ""; } catch (e) { FIGG[kk] = ""; } }
    return FIGG[kk];
  }
  function podio(t, vm, cb, cl) {
    var el = t.el, box = el("div", { class: "stima-podio" });
    [1, 0, 2].forEach(function (i) {
      var r = cl[i]; if (!r) return;
      var p = null; (vm.players || []).forEach(function (x) { if (x.id === r.id) p = x; });
      var pos = Math.max(1, Math.min(3, r.pos || i + 1)), tu = r.id === cb.myId, svg = gettone(r.id), fig = el("div", { class: "stima-ppf" });
      if (svg) fig.innerHTML = svg;
      else { fig.classList.add("disco"); fig.style.setProperty("--c", (p && p.col) || "#b39bff"); fig.textContent = String(r.nome || "?").trim().charAt(0).toUpperCase(); }
      box.appendChild(el("div", { class: "stima-pp p" + pos + (tu ? " tu" : "") }, [
        el("div", { class: "stima-ppc", text: pos === 1 ? "👑" : "" }), fig,
        el("div", { class: "stima-ppn", text: tu ? r.nome + " (tu)" : r.nome }),
        el("div", { class: "stima-ppg" }, [el("span", { class: "stima-ppm", text: ["🥇", "🥈", "🥉"][pos - 1] }), el("b", { text: fmtN(r.punti) }), el("small", { text: "punti" })])
      ]));
    });
    function misura() {
      if (!document.body.contains(box)) return;
      var h = box.clientHeight, w = box.clientWidth; if (!h || !w) return;
      var f = Math.max(40, Math.min(w / 3 * 0.66, (h - 54 - Math.max(112, h * 0.4)) / 1.36, 128));   // (corona, gettone, nome su due righe e il gradino più alto: ci stanno sempre)
      box.style.setProperty("--pf", Math.floor(f) + "px"); box.style.setProperty("--ph", Math.floor(h) + "px");
    }
    if (window.ResizeObserver) new ResizeObserver(misura).observe(box); else window.addEventListener("resize", misura);
    setTimeout(misura, 0);
    return box;
  }
  function cssProposte() {
    var cartone = "#1f1b33", crema = "#fff6e8";
    var rilievo = "inset 0 1.5px 0 rgba(255,255,255,.26),inset 0 -3px 0 rgba(0,0,0,.18),0 5px 0 #0b0c1a,0 9px 16px rgba(0,0,0,.3)";
    var display = "background:linear-gradient(180deg,#0b0620,#1a0f3c);border:2px solid rgba(255,194,71,.65);box-shadow:inset 0 0 14px rgba(0,0,0,.7),0 0 16px rgba(255,194,71,.22),0 4px 0 rgba(0,0,0,.4)";
    var oro = "color:#ffc247;text-shadow:0 0 12px rgba(255,190,60,.8),0 2px 0 #5a3500";
    return [
      // — in comune: il fondo in un livello suo, la categoria sopra la domanda, l'emoji grande di chi aspetta, il display, il podio
      ".stima-scena.stima-g{isolation:isolate;color:#f4f5fb}",
      ".stima-fondi{position:absolute;inset:0;z-index:-1;overflow:hidden;pointer-events:none;background:#11142e}",
      ".stima-fl{position:absolute;inset:0;opacity:0;transition:opacity .6s ease}.stima-fl.su{opacity:1}",
      ".stima-fimg{position:absolute;inset:0;background-position:center bottom;background-size:cover;background-repeat:no-repeat;mix-blend-mode:luminosity;opacity:.5}",
      ".stima-wm{position:absolute;right:-48px;top:42%;width:230px;height:230px;opacity:.17;transform:rotate(-12deg);object-fit:contain;font-size:180px;line-height:230px;text-align:center}",
      ".stima-emo{display:inline-block;line-height:1}",
      ".stima-g .stima-dom small.stima-dcat{display:flex;align-items:center;gap:6px;font-weight:800;font-size:.8rem;color:var(--stx,#fff);transition:color .6s}",
      ".stima-g .stima-dcat span{min-width:0}.stima-dico{width:22px;height:22px;object-fit:contain;flex:none;font-size:18px}",
      ".stima-big3d{width:min(40vw,150px);height:min(40vw,150px);animation:stimaGalla 3.2s ease-in-out infinite}",
      ".stima-bigemo{display:block;width:100%;height:100%;object-fit:contain;font-size:min(30vw,116px);line-height:min(40vw,150px);text-align:center}",
      "@keyframes stimaGalla{0%,100%{transform:translateY(0) rotate(-5deg)}50%{transform:translateY(-9px) rotate(5deg)}}",
      ".stima-g .stima-attesa p{text-shadow:0 1px 3px rgba(0,0,0,.4)}.stima-g.attesa3d .stima-wm{opacity:0}",   // (chi aspetta ha già l'emoji grande in mezzo)
      ".stima-g .stima-et{color:#e6e8f5}.stima-g .stima-guida{color:#dfe2f3}",
      ".stima-g .stima-grande.disp{box-sizing:border-box;padding:6px 15px 8px;border-radius:18px;text-align:center}",
      ".stima-g .stima-grande.disp .stima-unita{margin-top:3px;font-size:.84rem}",
      ".stima-g .stima-fatto{box-shadow:inset 0 1.5px 0 rgba(255,255,255,.3),0 5px 0 #6e0a2a,0 9px 16px rgba(0,0,0,.3)!important;transition:transform .1s}",
      ".stima-g .stima-fatto:active{transform:translateY(3px);box-shadow:inset 0 1.5px 0 rgba(255,255,255,.25),0 2px 0 #6e0a2a!important}",
      ".stima-g .stima-fr.giu{transform:translateY(3px)}",
      ".stima-g .stima-er.risp{align-self:center;justify-content:center;gap:6px;margin:1px 0 4px;padding:4px 16px;border-radius:999px}",
      ".stima-g .stima-er.risp .tx{flex:none;font-size:1.12rem;font-weight:900}.stima-g .stima-er.risp b{display:none}",
      ".stima-g .stima-segno.fermo .stima-pill{background:linear-gradient(180deg,#ffe08a,#ffc247);color:#2a1600;text-shadow:none;border-color:#fff3c4}",
      ".stima-riempi.blu.oro{background:linear-gradient(0deg,#a8700a 0%,#ffb020 55%,#ffe08a 100%);box-shadow:0 0 30px rgba(255,194,71,.55)}.stima-riempi.blu.oro::after{box-shadow:0 0 14px 5px rgba(255,220,130,.9)}",
      ".schermata.stima-gfin>.contenuto{display:flex;flex-direction:column;min-height:0}",
      ".stima-podio{flex:none;height:clamp(200px,44vh,330px);display:flex;align-items:flex-end;justify-content:center;gap:8px;padding-top:4px;margin-bottom:10px}",
      ".stima-pp{flex:1 1 0;min-width:0;max-width:140px;display:flex;flex-direction:column;align-items:center;gap:3px}",
      ".stima-ppc{font-size:calc(var(--pf,80px) * .32);line-height:1;height:calc(var(--pf,80px) * .34)}",
      ".stima-ppf{width:var(--pf,80px);height:var(--pf,80px)}.stima-ppf svg{width:100%;height:100%;display:block}",
      ".stima-pp.p2 .stima-ppf,.stima-pp.p3 .stima-ppf{width:calc(var(--pf,80px) * .82);height:calc(var(--pf,80px) * .82)}",
      ".stima-ppf.disco{border-radius:50%;background:var(--c);display:flex;align-items:center;justify-content:center;font-weight:900;font-size:calc(var(--pf,80px) * .42);color:#1f1b33;box-shadow:inset 0 -4px 0 rgba(0,0,0,.2),0 0 0 3px rgba(255,255,255,.85)}",
      ".stima-ppn{font-weight:900;font-size:clamp(.84rem,4.2vw,1.05rem);max-width:100%;text-align:center;line-height:1.15;overflow-wrap:anywhere}.stima-pp.tu .stima-ppn{color:#ff8fae}",
      ".stima-ppg{width:100%;box-sizing:border-box;display:flex;flex-direction:column;align-items:center;gap:1px;padding-top:7px;border-radius:14px 14px 0 0;overflow:hidden}",
      ".stima-pp.p1 .stima-ppg{height:max(112px,calc(var(--ph,300px) * .4))}.stima-pp.p2 .stima-ppg{height:max(96px,calc(var(--ph,300px) * .3))}.stima-pp.p3 .stima-ppg{height:max(82px,calc(var(--ph,300px) * .25))}",
      ".stima-ppm{font-size:1.2rem;line-height:1.1}.stima-ppg b{font-size:clamp(1.2rem,6.5vw,1.8rem);font-weight:900;line-height:1}.stima-ppg small{font-size:.68rem;font-weight:800;opacity:.75}",
      // — A e B: vetro scuro in rilievo, il bordo del colore della categoria, l'oro nei numeri
      ".stima-gA .stima-esci,.stima-gB .stima-esci{background:rgba(6,7,18,.42);box-shadow:inset 0 1px 0 rgba(255,255,255,.14)}",
      ".stima-gA .stima-chip,.stima-gB .stima-chip{background:rgba(6,7,18,.5);border:1.5px solid var(--sb,rgba(255,255,255,.18));border-left:4px solid var(--c);box-shadow:inset 0 1px 0 rgba(255,255,255,.1);transition:border-color .6s}",
      ".stima-gA .stima-chip i,.stima-gB .stima-chip i{color:#ffc247}.stima-gA .stima-chip.io,.stima-gB .stima-chip.io{border-color:rgba(255,194,71,.85);border-left-color:var(--c)}",
      ".stima-gA .stima-chip.fatto,.stima-gB .stima-chip.fatto{background:rgba(62,224,168,.14)}",
      ".stima-gA .stima-dom{background:linear-gradient(180deg,rgba(6,7,18,.5),rgba(6,7,18,.64));border:2px solid var(--sc,#e0225a);border-radius:18px;box-shadow:0 0 14px var(--sg,rgba(224,34,90,.32)),inset 0 1px 0 rgba(255,255,255,.16),0 6px 16px rgba(0,0,0,.35);transition:border-color .6s,box-shadow .6s}",
      ".stima-gA .stima-dom p{text-align:center}.stima-gA .stima-dom small.stima-dcat{justify-content:center}",
      ".stima-gB .stima-dom{background:linear-gradient(180deg,rgba(6,7,18,.44),rgba(6,7,18,.6));border:0;border-top:5px solid var(--sc,#e0225a);border-radius:16px;box-shadow:inset 0 1px 0 rgba(255,255,255,.12),0 8px 18px rgba(0,0,0,.35)}",
      ".stima-gA .stima-col{border:2px solid var(--sb);background:linear-gradient(90deg,rgba(255,255,255,.09),rgba(255,255,255,.02)),rgba(6,7,18,.35)}",
      ".stima-gB .stima-col{border:2.5px solid rgba(240,242,255,.86);background:rgba(6,7,18,.42);box-shadow:0 0 0 3px rgba(6,7,18,.5),inset 0 0 24px rgba(0,0,0,.6)}",   // (il bordo chiaro: la colonna si stacca sempre dal fondo, anche quando ha il suo stesso colore, come l'Italia blu sul blu)
      ".stima-gB .stima-colzona .stima-riempi{background:linear-gradient(0deg,var(--sf0) 0%,var(--sc) 52%,var(--sf2) 100%);box-shadow:0 0 30px var(--sg)}",
      ".stima-gB .stima-colzona .stima-riempi::after{opacity:.6}",
      ".stima-boa{position:absolute;left:50%;top:0;width:54px;height:54px;margin:-36px 0 0 -27px;object-fit:contain;z-index:2;font-size:44px;line-height:54px;text-align:center;animation:stimaBoa 2.6s ease-in-out infinite}",
      "@keyframes stimaBoa{0%,100%{transform:translateY(0) rotate(-9deg)}50%{transform:translateY(-4px) rotate(9deg)}}",
      ".stima-gA .stima-grande.disp{" + display + "}",
      ".stima-gB .stima-grande.disp{background:repeating-linear-gradient(0deg,rgba(255,255,255,.04) 0 1px,rgba(255,255,255,0) 1px 3px),linear-gradient(180deg,#07060f,#160c28);border:2px solid #c9962b;border-radius:10px;box-shadow:inset 0 0 16px rgba(0,0,0,.8),0 0 18px rgba(255,194,71,.25),0 4px 0 rgba(0,0,0,.45)}",
      ".stima-gA .stima-num,.stima-gB .stima-num{" + oro + "}.stima-gA .stima-num .c,.stima-gB .stima-num .c{color:#ff6d97;text-shadow:0 0 12px rgba(255,79,134,.7)}",
      ".stima-gB .stima-num{letter-spacing:.03em}.stima-gA .stima-unita,.stima-gB .stima-unita{color:#cdd1e6}",
      ".stima-gA .stima-fr,.stima-gB .stima-fr{border:0;background:linear-gradient(180deg,#2f3354,#1a1c33);box-shadow:" + rilievo + "}",
      ".stima-gA .stima-riga,.stima-gB .stima-riga{border:0;border-left:5px solid var(--sc,#e0225a);background:linear-gradient(90deg,var(--sa),rgba(43,46,76,0) 55%),linear-gradient(180deg,#2b2e4c,#1a1c33);box-shadow:inset 0 1.5px 0 rgba(255,255,255,.22),0 4px 0 #0b0c1a,0 7px 12px rgba(0,0,0,.28)}",
      ".stima-gA .stima-riga.mia,.stima-gB .stima-riga.mia{box-shadow:0 0 0 2px rgba(255,109,151,.75),inset 0 1.5px 0 rgba(255,255,255,.22),0 4px 0 #0b0c1a}",
      ".stima-gA .stima-riga.scelta,.stima-gB .stima-riga.scelta,.stima-gA .stima-riga.vicina,.stima-gB .stima-riga.vicina{border-left-color:#ffc247;background:linear-gradient(180deg,#6e5414,#47340a);box-shadow:0 0 0 2px #ffc247,inset 0 1.5px 0 rgba(255,255,255,.3),0 4px 0 #241a03}",
      ".stima-gA .stima-riga.vinta,.stima-gB .stima-riga.vinta{border-left-color:#ffc247;background:linear-gradient(180deg,#8a6a12,#523c08);box-shadow:0 0 0 2.5px #ffc247,0 0 18px rgba(255,194,71,.45),inset 0 1.5px 0 rgba(255,255,255,.3),0 4px 0 #241a03}",
      ".stima-gA .stima-pill,.stima-gB .stima-pill{background:linear-gradient(180deg,#0b0620,#1a0f3c);border:1.5px solid rgba(255,194,71,.8);color:#ffc247;box-shadow:0 0 12px rgba(255,194,71,.35);text-shadow:0 0 8px rgba(255,190,60,.6)}",
      ".stima-gA .stima-esito,.stima-gB .stima-esito{background:linear-gradient(180deg,#2b2e4c,#1a1c33);border:1.5px solid var(--sb);border-radius:16px;box-shadow:inset 0 1.5px 0 rgba(255,255,255,.2),0 5px 0 #0b0c1a}",
      ".stima-gA .stima-er.risp,.stima-gB .stima-er.risp{" + display + "}.stima-gA .stima-er.risp .tx,.stima-gB .stima-er.risp .tx{" + oro + "}",
      ".stima-gfinA .stima-ppg,.stima-gfinB .stima-ppg{background:linear-gradient(180deg,#2b2e4c,#1a1c33);border-top:5px solid #d98a4e;box-shadow:inset 0 1.5px 0 rgba(255,255,255,.22)}",
      ".stima-gfinA .p2 .stima-ppg,.stima-gfinB .p2 .stima-ppg{border-top-color:#c9d1e6}.stima-gfinA .p1 .stima-ppg,.stima-gfinB .p1 .stima-ppg{border-top-color:#ffc247;box-shadow:0 0 24px rgba(255,194,71,.3),inset 0 1.5px 0 rgba(255,255,255,.22)}",
      ".stima-gfinA .p1 .stima-ppg b,.stima-gfinB .p1 .stima-ppg b{" + oro + "}",
      // — C: carta e colori (cartoncini crema, scritte scure, bordo scuro, ombre da gioco in scatola)
      ".stima-gC .stima-tit,.stima-gC .stima-attesa p,.stima-gC .stima-conto,.stima-gC .stima-stato{text-shadow:0 1px 2px rgba(0,0,0,.45)}",
      ".stima-gC .stima-esci{background:" + crema + ";color:" + cartone + ";border:2px solid " + cartone + ";box-shadow:0 3px 0 rgba(0,0,0,.3)}",
      ".stima-gC .stima-tempo{background:" + crema + ";color:" + cartone + ";border:2px solid " + cartone + "}.stima-gC .stima-tempo.poco{color:#c8174f}",
      ".stima-gC .stima-barrat{background:rgba(0,0,0,.22)}",
      ".stima-gC .stima-chip{background:" + crema + ";color:" + cartone + ";border:2px solid " + cartone + ";border-left:5px solid var(--c);box-shadow:0 3px 0 rgba(0,0,0,.3)}",
      ".stima-gC .stima-chip i{color:#5b4a2a}.stima-gC .stima-chip em{color:#0f8a50}.stima-gC .stima-chip.io{background:#ffe7a0;border-left-color:var(--c)}",
      ".stima-gC .stima-dom{position:relative;background:" + crema + ";color:" + cartone + ";border:3px solid " + cartone + ";border-radius:18px;box-shadow:0 5px 0 rgba(0,0,0,.3)}",
      ".stima-gC .stima-dom small.stima-dcat{color:var(--ssc,#3a2a6a)}",
      ".stima-adesivo{float:right;position:relative;margin:-16px -15px 2px 8px;width:58px;height:58px;box-sizing:border-box;padding:6px;border-radius:50%;background:#fff;border:3px solid " + cartone + ";box-shadow:0 3px 0 rgba(0,0,0,.28);transform:rotate(10deg);object-fit:contain;font-size:36px;line-height:42px;text-align:center}",
      ".stima-gC .stima-dom.piccola .stima-adesivo{width:46px;height:46px;padding:5px;margin:-12px -12px 0 6px;font-size:28px;line-height:30px}",
      ".stima-gC .stima-col{background:rgba(255,255,255,.2);border:3px solid " + crema + ";box-shadow:inset 0 0 18px rgba(0,0,0,.25),0 5px 0 rgba(0,0,0,.25)}",
      ".stima-gC .stima-tk{background:rgba(255,255,255,.75)}.stima-gC .stima-tk.picc{background:rgba(255,255,255,.42)}.stima-gC .stima-et{color:#fff;text-shadow:0 1px 2px rgba(0,0,0,.45)}",
      ".stima-gC .stima-aiuto,.stima-gC .stima-guida{color:#fff;text-shadow:0 1px 2px rgba(0,0,0,.45)}",
      ".stima-gC .stima-grande.disp{background:linear-gradient(180deg,#ffe08a,#ffc247 55%,#f0a21c);border:3px solid " + cartone + ";box-shadow:0 5px 0 rgba(0,0,0,.3),inset 0 2px 0 rgba(255,255,255,.55)}",
      ".stima-gC .stima-num{color:#2a1600;text-shadow:0 1px 0 rgba(255,255,255,.45)}.stima-gC .stima-num .c{color:#c8174f;text-shadow:none}.stima-gC .stima-unita{color:#5a3a00}",
      ".stima-gC .stima-fr{background:" + crema + ";color:" + cartone + ";border:3px solid " + cartone + ";box-shadow:0 5px 0 rgba(0,0,0,.3)}",
      ".stima-gC .stima-fatto{border:3px solid " + cartone + "!important;box-shadow:0 5px 0 rgba(0,0,0,.32)!important}",
      ".stima-gC .stima-riga{background:" + crema + ";color:" + cartone + ";border:2px solid " + cartone + ";box-shadow:0 3px 0 rgba(0,0,0,.3)}",
      ".stima-gC .stima-rv small{color:#5b5570}.stima-gC .stima-q{background:" + cartone + ";color:#ffd24a}",
      ".stima-gC .stima-riga.mia{border-color:#c8174f;box-shadow:0 0 0 2px #c8174f,0 3px 0 rgba(0,0,0,.3)}",
      ".stima-gC .stima-riga.scelta,.stima-gC .stima-riga.vicina{background:#ffe7a0;box-shadow:0 0 0 3px #ffc247,0 3px 0 rgba(0,0,0,.3)}",
      ".stima-gC .stima-riga.vinta{background:#ffd24a;border-color:" + cartone + ";box-shadow:0 0 0 3px #fff6c4,0 0 18px rgba(255,224,120,.6),0 3px 0 rgba(0,0,0,.3)}",
      ".stima-gC .stima-punto{box-shadow:0 0 0 3px " + cartone + "}.stima-gC .stima-punto.preso{box-shadow:0 0 0 3px " + cartone + ",0 0 12px 3px var(--c)}",
      ".stima-gC .stima-pill{background:" + crema + ";border:2px solid " + cartone + ";color:" + cartone + ";box-shadow:0 3px 0 rgba(0,0,0,.3)}",
      ".stima-gC .stima-esito{background:" + crema + ";color:" + cartone + ";border:3px solid " + cartone + ";border-radius:16px;box-shadow:0 5px 0 rgba(0,0,0,.3)}",
      ".stima-gC .stima-er b{color:#0f8a50}.stima-gC .stima-sapevi{color:#4a4360}.stima-gC .stima-sapevi b{color:#a8640a}",
      ".stima-gC .stima-er.risp{background:linear-gradient(180deg,#ffe08a,#ffc247);border:2px solid " + cartone + ";box-shadow:0 3px 0 rgba(0,0,0,.25)}.stima-gC .stima-er.risp .tx{color:#2a1600}",
      ".stima-gfinC .stima-ppg{background:" + crema + ";color:" + cartone + ";border:3px solid " + cartone + ";border-bottom:0}.stima-gfinC .p1 .stima-ppg{background:#ffd24a}",
      ".stima-gfinC .stima-ppn{text-shadow:0 1px 2px rgba(0,0,0,.45)}.stima-gfinC .stima-pp.tu .stima-ppn{color:#ffe08a}",
      ".stima-gC .stima-dico{display:none}",
      ".stima-g .stima-punti.riga1 .stima-chip{grid-template-columns:minmax(0,1fr) auto;align-items:center;column-gap:5px;padding:4px 7px}.stima-g .stima-punti.riga1 .stima-chip b{grid-column:1;grid-row:1}.stima-g .stima-punti.riga1 .stima-chip i{grid-column:2;grid-row:1}.stima-g .stima-punti.riga1 .stima-chip em{display:none}.stima-gC .stima-chip.fatto{background:#d3f4e2}",
      ".stima-g .stima-punti.molti{display:grid;grid-template-columns:repeat(var(--pc,3),minmax(0,1fr));overflow:visible;padding-bottom:3px}.stima-g .stima-punti.molti .stima-chip{max-width:none;min-width:0;padding:3px 4px 3px 5px}"   // (nella C c'è già il bollino grande)
    ].join("");
  }

  var cssFatto = false;
  function stile() {
    if (cssFatto) return; cssFatto = true;
    var st = document.createElement("style");
    st.textContent = [
      ".schermata.stima-piena{padding:0!important;min-height:0;height:var(--alt,100dvh);overflow:hidden}",
      ".schermata.stima-piena>.testa,.schermata.stima-piena>.piede{display:none}",
      ".schermata.stima-piena>.contenuto{height:100%;margin:0;padding:0}",
      ".stima-scena{position:relative;height:var(--alt,100dvh);box-sizing:border-box;display:flex;flex-direction:column;gap:7px;padding:calc(8px + env(safe-area-inset-top)) 12px calc(10px + env(safe-area-inset-bottom));overflow:hidden;user-select:none;-webkit-user-select:none}",
      ".stima-barra{display:flex;align-items:center;gap:8px;font-weight:800;flex:none}",
      ".stima-esci{width:36px;height:36px;border-radius:50%;border:0;background:rgba(255,255,255,.12);color:#fff;font:inherit;font-size:1.3rem;font-weight:900;cursor:pointer;flex:none}",
      ".stima-tit{flex:1;min-width:0;font-size:.95rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
      ".stima-doppia{background:linear-gradient(180deg,#ffd24a,#ff9a4a);color:#2a1600;border-radius:8px;padding:1px 7px;font-weight:900;font-size:.85rem}",
      ".stima-tempo{font-variant-numeric:tabular-nums;font-weight:800;color:#ffc247;background:rgba(255,194,71,.12);border:1px solid rgba(255,194,71,.45);border-radius:999px;padding:2px 9px;font-size:.86rem;min-width:46px;text-align:center}",
      ".stima-tempo.poco{color:#ff6d97;border-color:rgba(255,109,151,.6);background:rgba(224,34,90,.14)}",
      ".stima-barrat{height:4px;border-radius:3px;background:rgba(255,255,255,.08);overflow:hidden;flex:none}.stima-barrat>i{display:block;height:100%;background:linear-gradient(90deg,#e0225a,#ff9a4a);transform-origin:left;transition:transform .2s linear}",
      ".stima-punti{display:flex;gap:5px;overflow-x:auto;flex:none;scrollbar-width:none;padding-bottom:1px}.stima-punti::-webkit-scrollbar{display:none}",
      ".stima-chip{flex:1 1 0;min-width:0;display:grid;grid-template-columns:1fr auto;column-gap:3px;align-items:baseline;line-height:1.15;background:rgba(30,36,62,.6);border:1px solid rgba(255,255,255,.09);border-left:3px solid var(--c);border-radius:10px;padding:3px 8px;font-size:.8rem}",
      ".stima-punti.molti .stima-chip{flex:none;max-width:44%;min-width:64px}",
      ".stima-chip b{grid-column:1/3;font-weight:800;font-size:.8rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}.stima-chip i{grid-column:1;grid-row:2;font-style:normal;font-weight:800;color:#a6acc8;font-variant-numeric:tabular-nums;font-size:.78rem}",
      ".stima-chip em{grid-column:2;grid-row:2;font-style:normal;color:#34d17a;font-weight:900;font-size:.78rem}.stima-chip.io{border-color:rgba(255,79,134,.6);border-left-color:var(--c)}.stima-chip.via{opacity:.4}",
      ".stima-centro{flex:1 1 auto;min-height:0;display:flex;flex-direction:column;gap:7px}",
      ".stima-centro.bloccato .stima-riga{pointer-events:none}",
      ".stima-dom{flex:none;background:rgba(30,36,62,.6);border:1px solid rgba(255,255,255,.16);border-radius:16px;padding:8px 13px 10px;box-shadow:inset 0 1px 0 rgba(255,255,255,.05),0 10px 26px -12px rgba(0,0,0,.75)}",
      ".stima-dom small{display:block;color:#a6acc8;font-weight:700;font-size:.74rem}.stima-dom p{margin:3px 0 0;font-size:1.12rem;font-weight:800;line-height:1.22}",
      ".stima-dom.piccola{padding:6px 11px 7px}.stima-dom.piccola p{font-size:.95rem}",
      ".stima-dom.gruppo{border-color:rgba(79,216,255,.45);background:linear-gradient(180deg,rgba(79,216,255,.1),rgba(30,36,62,.6))}.stima-dom.gruppo small{color:#4fd8ff}",
      // (5 dic 2026) la colonna che si riempie col dito
      ".stima-zona{position:relative;flex:1 1 auto;min-height:150px;overflow:hidden;touch-action:none;cursor:ns-resize}",
      ".stima-zona.spenta{opacity:.55;pointer-events:none}.stima-fr.spenta{display:none}",
      ".stima-tacche{position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none}",
      ".stima-tk{position:absolute;height:2px;margin-top:-1px;border-radius:1px;background:rgba(255,255,255,.3)}.stima-tk.picc{height:1.5px;margin-top:-.75px;background:rgba(255,255,255,.14)}",
      ".stima-et{position:absolute;transform:translateY(-50%);font-weight:800;color:#cfd3ea;white-space:nowrap;line-height:1;font-variant-numeric:tabular-nums}",
      ".stima-col{position:absolute;border-radius:30px;background:linear-gradient(90deg,rgba(255,255,255,.07),rgba(255,255,255,.02));border:1.5px solid rgba(255,255,255,.16);overflow:hidden;box-shadow:inset 0 0 24px rgba(0,0,0,.6);transform:translateZ(0)}.stima-col.stretta{border-radius:16px}",
      ".stima-riempi{position:absolute;left:0;top:0;width:100%;height:100%;background:linear-gradient(0deg,#c8174f 0%,#e0225a 40%,#ff6a5a 80%,#ff9a4a 100%);box-shadow:0 0 30px rgba(255,79,134,.6);transform:translateY(110%);will-change:transform;transition:transform .09s ease-out}",
      ".stima-riempi::after{content:'';position:absolute;left:0;right:0;top:0;height:6px;background:#fff;opacity:.85;box-shadow:0 0 18px 6px rgba(255,180,150,.8)}",
      ".stima-riempi.blu{background:linear-gradient(0deg,#1b6fd8 0%,#2fa8ff 55%,#4fd8ff 100%);box-shadow:0 0 30px rgba(79,216,255,.55);transition:none}.stima-riempi.blu::after{height:4px;box-shadow:0 0 14px 5px rgba(120,230,255,.85)}",
      ".stima-bolle{position:absolute;left:0;right:0;top:0;height:calc(100% + 120px);background:radial-gradient(circle at 30% 80%,rgba(255,255,255,.2) 0 3px,transparent 4px),radial-gradient(circle at 70% 55%,rgba(255,255,255,.13) 0 2px,transparent 3px),radial-gradient(circle at 45% 25%,rgba(255,255,255,.15) 0 2.5px,transparent 3.5px);background-size:100% 120px;animation:stimaBolle 3.6s linear infinite;will-change:transform}",
      "@keyframes stimaBolle{from{transform:translateY(0)}to{transform:translateY(-120px)}}",
      ".stima-colzona.fine .stima-riempi::after{background:#dffaff;box-shadow:0 0 18px 7px rgba(79,216,255,.9)}",
      ".stima-filo{position:absolute;top:0;height:2px;margin-top:-1px;background:linear-gradient(90deg,#fff,rgba(255,79,134,0));opacity:0;transition:transform .09s ease-out,opacity .2s;will-change:transform;pointer-events:none}",
      ".stima-grande{position:absolute;top:0;opacity:0;transition:transform .09s ease-out,opacity .2s;will-change:transform;pointer-events:none}",
      ".stima-colzona.tocca .stima-filo,.stima-colzona.tocca .stima-grande{opacity:1}",
      ".stima-num{display:block;font-weight:800;line-height:1.1;letter-spacing:-.02em;white-space:nowrap;font-variant-numeric:tabular-nums;text-shadow:0 4px 24px rgba(224,34,90,.45)}.stima-num .c{color:#ff4f86;text-shadow:0 0 14px rgba(255,79,134,.6)}",
      ".stima-unita{display:block;margin-top:5px;color:#a6acc8;font-weight:700;font-size:.92rem;line-height:1.15}",
      ".stima-lente{position:absolute;right:4px;top:2px;font-size:.74rem;font-weight:800;color:#4fd8ff;background:rgba(79,216,255,.12);border:1px solid rgba(79,216,255,.45);border-radius:999px;padding:2px 9px;opacity:0;transition:opacity .2s;pointer-events:none}.stima-lente.su{opacity:1}",
      ".stima-aiuto{position:absolute;right:4px;top:50%;transform:translateY(-50%);display:flex;flex-direction:column;gap:5px;color:#a6acc8;font-weight:700;font-size:.82rem;line-height:1.3;transition:opacity .3s;pointer-events:none}.stima-aiuto b{color:#f4f5fb;font-size:1.02rem;font-weight:800}",
      ".stima-fr{width:54px;height:54px;border-radius:50%;border:1px solid rgba(255,255,255,.16);background:rgba(48,56,92,.62);color:#f4f5fb;font:800 1.9rem 'SG Testo',system-ui;display:flex;align-items:center;justify-content:center;flex:none;touch-action:manipulation;transition:transform .08s,background .08s}",
      ".stima-fr.giu{background:rgba(224,34,90,.45);transform:scale(.94)}",
      ".stima-piede{flex:none;min-height:50px;display:flex;align-items:center;justify-content:center;gap:10px}",
      ".stima-fatto{width:auto;min-width:58%;margin:0}.stima-conto{margin:0;font-weight:800;opacity:.85}.stima-piede.con-frecce .stima-fatto{flex:1 1 auto;min-width:0}",
      ".stima-stato{margin:0;font-weight:800;color:#bff5d6;text-align:center}.stima-stato:empty{display:none}",
      ".stima-attesa{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;text-align:center;font-weight:800}",
      ".stima-big{font-size:3.4rem;line-height:1}.stima-sotto{color:#a6acc8;margin:0}",
      ".stima-guida{margin:0;text-align:center;font-size:.8rem;font-weight:700;color:#a6acc8;flex:none}",
      // le stime in fila
      ".stima-linea{position:relative;flex:1 1 auto;min-height:0}",
      ".stima-colstime .stima-riga{position:absolute;right:0;box-sizing:border-box;margin:0;gap:7px;padding:0 8px;min-height:0;max-height:none}",
      ".stima-fili{position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none;overflow:visible}.stima-fili line{stroke-width:1.5;stroke-opacity:.55}",
      ".stima-punto{position:absolute;width:12px;height:12px;margin:-6px 0 0 -6px;border-radius:50%;border:2px solid #fff;background:var(--c);box-shadow:0 0 0 3px #0d1020;z-index:2;transition:box-shadow .2s,transform .2s}",
      ".stima-punto.preso{transform:scale(1.25);box-shadow:0 0 0 3px #0d1020,0 0 12px 3px var(--c)}",
      ".stima-colstime .stima-rv{flex-direction:column;align-items:flex-start;justify-content:center;gap:1px}.stima-colstime .stima-rv b{font-size:1.02rem;line-height:1.05}.stima-colstime .stima-rv small{display:block;white-space:nowrap;font-size:.78rem;line-height:1.12;max-width:100%}",
      ".stima-colstime .stima-rv small.due{white-space:normal;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}.stima-linea.tante.stima-colstime .stima-rv b{font-size:.9rem}.stima-linea.tante.stima-colstime .stima-rv small{font-size:.68rem}",
      ".stima-linea.stima-colstime.fitta .stima-riga{gap:5px;padding:0 6px;border-radius:7px}.stima-linea.stima-colstime.fitta .stima-rv{flex-direction:row;align-items:baseline;gap:6px}",
      ".stima-linea.stima-colstime.fitta .stima-rv b{flex:none;font-size:.84rem;line-height:1}.stima-linea.stima-colstime.fitta .stima-rv small{flex:1 1 auto;min-width:0;font-size:.68rem;line-height:1.1}",
      ".stima-linea.stima-colstime.fitta .stima-q{font-size:.66rem;padding:1px 4px;min-width:24px;border-radius:6px}.stima-linea.stima-colstime.fitta .stima-fiche{width:11px;height:11px;border-width:1.5px}",
      ".stima-fi.fitte .stima-fiche+.stima-fiche{margin-left:-9px}.stima-colstime .stima-et{transition:opacity .15s}.stima-colstime .stima-et.via{opacity:0;transition:none}",
      ".stima-riga{position:relative;display:flex;align-items:center;gap:9px;flex:1 1 0;max-height:62px;min-height:30px;background:rgba(30,36,62,.6);border:1px solid rgba(255,255,255,.09);border-radius:12px;padding:0 10px;transition:background .15s,border-color .15s,transform .15s}",
      ".stima-riga.mia{border-color:rgba(255,79,134,.45)}.stima-riga.scelta{background:rgba(255,194,71,.1);border-color:rgba(255,194,71,.55)}",
      ".stima-linea.tante{gap:3px}.stima-linea.tante .stima-riga{min-height:21px;max-height:44px;border-radius:9px}.stima-linea.tante .stima-rv b{font-size:.95rem}.stima-linea.tante .stima-rv small{-webkit-line-clamp:1}.stima-linea.tante .stima-fiche{width:13px;height:13px}",
      ".stima-q{flex:none;font-weight:900;font-size:.8rem;color:#ffc247;background:rgba(255,194,71,.12);border-radius:8px;padding:2px 6px;min-width:30px;text-align:center}",
      ".stima-rv{flex:1;min-width:0;display:flex;align-items:baseline;gap:8px}.stima-rv b{font-size:1.08rem;font-weight:800;font-variant-numeric:tabular-nums;white-space:nowrap}",
      ".stima-rv small{color:#a6acc8;font-weight:700;font-size:.76rem;line-height:1.15;overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}",
      ".stima-fi{flex:none;display:flex;gap:3px}",
      ".stima-fiche{display:inline-block;width:16px;height:16px;border-radius:50%;background:radial-gradient(circle at 35% 30%,rgba(255,255,255,.55),transparent 45%),var(--c);border:2px solid rgba(255,255,255,.85);box-shadow:0 2px 6px rgba(0,0,0,.5)}",
      ".stima-fiche.usata{opacity:.18}.stima-mie{display:flex;gap:6px}.stima-mie .stima-fiche{width:22px;height:22px}",
      ".stima-riga.vicina{background:rgba(255,194,71,.16);border-color:rgba(255,194,71,.7)}",
      ".stima-riga.vinta{background:linear-gradient(90deg,rgba(255,194,71,.32),rgba(255,154,74,.18));border-color:#ffc247;transform:scale(1.02)}",
      ".stima-riga.centro::after{content:'🎯 Centro!';position:absolute;right:8px;top:-9px;font-size:.7rem;font-weight:900;color:#2a1600;background:#ffc247;border-radius:8px;padding:1px 6px}",
      ".stima-segno{position:absolute;left:0;top:0;height:0;pointer-events:none;will-change:transform;z-index:4}",
      ".stima-pill{position:absolute;right:0;top:0;transform:translateY(-50%);white-space:nowrap;background:#0b2a3a;border:1.5px solid #4fd8ff;color:#dff7ff;font-weight:900;font-size:.8rem;line-height:1.25;border-radius:9px;padding:2px 5px;font-variant-numeric:tabular-nums;box-shadow:0 0 14px rgba(79,216,255,.45)}",
      ".stima-segno.fermo .stima-pill{background:#4fd8ff;color:#06202c}",
      ".stima-sotto-riv{flex:none}",
      ".stima-esito{display:flex;flex-direction:column;gap:3px;background:rgba(21,26,46,.92);border:1px solid rgba(255,255,255,.12);border-radius:14px;padding:7px 10px}.stima-esito.velato{visibility:hidden}.stima-esito.su{animation:stimaSu .35s ease}",
      ".stima-er .stima-fiche{width:14px;height:14px;margin:0 3px}",
      ".stima-er{display:flex;align-items:center;gap:7px;font-weight:700;font-size:.86rem}.stima-er .tx{flex:1;min-width:0}.stima-er b{color:#34d17a;font-weight:900}",
      ".stima-sapevi{margin:3px 0 0;font-size:.78rem;line-height:1.3;color:#c9cde4}.stima-sapevi b{color:#ffc247}",
      "@keyframes stimaSu{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}",
      ".stima-avviso{position:absolute;left:50%;top:46%;transform:translate(-50%,-50%);text-align:center;font-weight:900;color:#ffd9a8;background:rgba(21,26,46,.96);border:1px solid rgba(255,154,74,.6);border-radius:14px;padding:8px 14px;opacity:0;pointer-events:none;z-index:5;max-width:86%}",
      ".stima-avviso.su{animation:stimaAvviso 1.8s ease}",
      "@keyframes stimaAvviso{0%{opacity:0;transform:translate(-50%,-50%) scale(.85)}15%{opacity:1;transform:translate(-50%,-50%) scale(1.03)}80%{opacity:1}100%{opacity:0}}",
      ".stima-scena>.sl-faccine{align-self:center;flex:none}",
      ".stima-scena.stima-con-targa{padding-bottom:calc(62px + env(safe-area-inset-bottom))}",
      ".schermata.stima-fine>.contenuto{padding-bottom:6px}",   // (il cerchietto delle faccine sporgeva di 3 px e la classifica scorreva)
      ".schermata.stima-fine-targa{padding-bottom:calc(58px + env(safe-area-inset-bottom))}",
      "@media (max-height:700px){.stima-dom p{font-size:1rem}.stima-fr{width:50px;height:50px}.stima-scena{gap:5px}}"
    ].join("") + cssProposte();   // (le proposte A/B/C: valgono solo dentro .stima-g, quindi spente non cambiano niente)
    document.head.appendChild(st);
  }

  SG.registra({
    id: ID, nome: "Indovina il Numero", icona: "🎯", tema: "oro",
    descrizione: "Quanti gradini ha il Torrazzo di Cremona? Tutti danno un numero in segreto, poi si punta sulla stima migliore: vince chi ci va più vicino.",
    giocatoriMin: MIN, giocatoriMax: MAX, difficolta: 1,
    provaDaSolo: true,   // il proprietario (IL PAPPONE) la prova anche da solo: sullo stesso telefono (minDi del core) e online (MINIMO)
    modi: [{ modo: "telefono", icona: "📱", nome: "Su questo telefono", sotto: "Vi passate il telefono: ognuno dà il suo numero di nascosto", amici: true, min: 2 }],
    postiOnline: 10,
    ritardatari: RITARDATARI,
    riprende: true,
    riserva: true,
    _scala: scalaDi,   // (solo le prove: la scala di una domanda, stima-b6)
    riassunto: function (imp) { return (+imp.domande || 7) + " domande" + (imp.gruppo === false ? "" : " · anche su di noi"); },
    regole: [
      "A ogni domanda c'è un <b>numero</b> da indovinare. Ognuno dà il suo <b>in segreto</b>: <b>riempi la colonna</b> col dito (va da 1 a un numero assurdo per quella domanda); fermati un attimo per la <b>precisione</b>, e con ‹ › sistemi l'ultima cifra.",
      "Poi le stime si mettono <b>in fila</b> e ognuno punta <b>2 fiche</b> su quella che secondo lui va più vicino (anche la sua). Le stime ai lati pagano di più: <b>×3</b> e <b>×4</b>.",
      "Il numero vero <b>sale</b> tra le stime: la più vicina prende <b>+300</b>, e chi ci va entro l'1% fa <b>🎯 Centro! +200</b>. Ogni fiche giusta vale <b>100 × la quota</b>.",
      "<b>Domande su di noi</b>: «Che percentuale di noi…?». Vince chi va più vicino alla <b>media</b> di tutti: +300, +150, +50. In due non ci sono: sareste sempre pari.",
      "L'<b>ultima domanda vale doppio</b>."
    ],
    impostazioni: function (box, dove, aiuti) {
      var el = aiuti.el;
      dove.domande = 7; dove.gruppo = true;
      box.appendChild(el("div", { class: "etichetta", text: "Quante domande" }));
      var g = el("div", { class: "modo-griglia", style: "grid-template-columns:repeat(3,1fr)" });
      [5, 7, 10].forEach(function (n) {
        var b = el("button", { class: "modo-chip" + (n === 7 ? " attiva" : ""), style: "justify-content:center", onclick: function () {
          dove.domande = n; [].forEach.call(g.children, function (c) { c.className = "modo-chip"; }); b.className = "modo-chip attiva";
        } }, [el("div", { class: "mt", text: n + " domande" })]);
        g.appendChild(b);
      });
      box.appendChild(g);
      box.appendChild(el("div", { class: "etichetta", text: "Domande su di noi (da 3 giocatori)" }));
      var g2 = el("div", { class: "modo-griglia", style: "grid-template-columns:repeat(2,1fr)" });
      [[true, "👥 Sì, mescolate"], [false, "🚫 Solo domande vere"]].forEach(function (o) {
        var b = el("button", { class: "modo-chip" + (o[0] ? " attiva" : ""), style: "justify-content:center", onclick: function () {
          dove.gruppo = o[0]; [].forEach.call(g2.children, function (c) { c.className = "modo-chip"; }); b.className = "modo-chip attiva";
        } }, [el("div", { class: "mt", text: o[1] })]);
        g2.appendChild(b);
      });
      box.appendChild(g2);
    },
    avvia: function (t) {
      if (t.linkParams && t.linkParams.stanza) return ospite(t, t.linkParams.stanza);
      if ((t.impostazioni || {}).modo === "online") return motore(t, false);
      return motore(t, true);
    }
  });
})();

