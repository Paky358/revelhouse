/* Le domande di «Indovina il Numero» (id stima). FATTO DA D:/SG-stima-prove/domande/fai-dati.js: non cambiarlo a mano,
   rifallo da lì. Ogni domanda vera ha DUE fonti d'accordo (scritte nel commento sotto; alle percentuali ne basta una se è ufficiale, Istat o ISS). id = dal testo (memoria delle uscite).
   c = il tema · v = quanto è bella (3 bella, 2 buona, 1 passabile: il sorteggio) · p = una percentuale, la scala va da 0 a 100 */
window.SG_STIMA_DOMANDE = [
  { id: "1940cba", c: "animali", v: 2, d: "Quante zampe ha al massimo il millepiedi australiano Eumillipes persephone, il primo vero «mille piedi» scoperto?", r: 1306, m: 10000, u: "zampe", x: "È stato trovato a 60 metri sottoterra, in un buco scavato per cercare minerali nell'Australia occidentale." },
  // https://en.wikipedia.org/wiki/Eumillipes_persephone · https://nhm.ac.uk/discover/news/2021/december/first-millipede-with-more-than-1000-legs-discovered-Australia.html
  { id: "1fm5w0j", c: "animali", v: 2, d: "Quanti anni passano sottoterra le ninfe delle cicale americane della «Brood X» prima di uscire tutte insieme?", r: 17, m: 50, u: "anni", x: "Escono a miliardi e in poche settimane si accoppiano e depongono le uova." },
  // https://en.wikipedia.org/wiki/Magicicada · https://www.scientificamerican.com/article/brood-x-cicadas-are-emerging-at-last/
  { id: "1bvol48", c: "natura", v: 1, d: "Ogni quanti anni circa fiorisce il bambù Phyllostachys bambusoides, la pianta con l'intervallo più lungo conosciuto?", r: 120, m: 2000, u: "anni", x: "Dopo la fioritura di massa la pianta di solito muore, tutte insieme in tutto il mondo." },
  // https://en.wikipedia.org/wiki/Bamboo · https://www.nationalgeographic.com/science/article/bamboo-mathematicians
  { id: "1ucaayf", c: "animali", v: 1, d: "Quanti denti permanenti ha in bocca un cane adulto?", r: 42, m: 400, u: "denti", x: "I cuccioli ne hanno 28, i cosiddetti denti da latte, che cadono verso i 6-7 mesi." },
  // https://en.wikipedia.org/wiki/Dog · https://www.akc.org/expert-advice/health/how-many-teeth-do-dogs-have/
  { id: "1qx7fy8", c: "scienza", v: 1, d: "Quanti fusi orari ha la Russia?", r: 11, m: 25, u: "fusi orari", x: "Vanno da UTC+2 a UTC+12: quando a Kaliningrad è mattina, in Kamčatka è già sera." },
  // https://en.wikipedia.org/wiki/Time_in_Russia · https://www.timeanddate.com/time/zone/russia
  { id: "1d366ug", c: "italia", v: 1, d: "Da quanti pezzi di legno diversi è composta una gondola veneziana?", r: 280, m: 10000, u: "pezzi", x: "Per costruirla si usano otto tipi di legno, ed è lunga circa 11 metri." },
  // https://it.wikipedia.org/wiki/Gondola · https://artsandculture.google.com/story/arts-and-crafts-symbols-of-venice-the-squero-and-the-gondola-comitato-giovani-della-commissione-nazionale-italiana-per-l-unesco/NQUhAh7CFgbMIA?hl=en
  { id: "1y0avbs", c: "spettacolo", v: 1, d: "Quanti pezzi ha il set LEGO del Colosseo di Roma?", r: 9036, m: 200000, u: "pezzi", x: "Quando uscì, nel 2020, era il set LEGO più grande mai fatto." },
  // https://it.wikipedia.org/wiki/Lego · https://brickset.com/sets/10276-1/Colosseum
  { id: "1mr7wr7", c: "arte", v: 1, d: "Quante tonnellate di vernice servono per ridipingere tutta la Torre Eiffel (si rifà circa ogni 7 anni)?", r: 60, m: 500, u: "tonnellate", x: "Dal 1889 è stata ridipinta a mano 20 volte." },
  // https://en.wikipedia.org/wiki/Eiffel_Tower · https://www.toureiffel.paris/en/the-monument/painting-eiffel-tower
  { id: "7pplp0", c: "arte", v: 1, d: "Quante piastrelle di ceramica coprono il tetto dell'Opera House di Sydney?", r: 1056006, m: 20000000, u: "piastrelle", x: "Sono state fabbricate in Svezia, in due colori: bianco lucido e crema opaco." },
  // https://en.wikipedia.org/wiki/Sydney_Opera_House · https://www.sydneyoperahouse.com/our-story/the-spherical-solution
  { id: "1rpqbst", c: "storia", v: 3, d: "Quanti giorni ci sono voluti per costruire la struttura dell'Empire State Building, dall'inizio dei lavori?", r: 410, m: 10000, u: "giorni", x: "Fu finito 12 giorni prima del previsto." },
  // https://en.wikipedia.org/wiki/Empire_State_Building · https://www.esbnyc.com/about/facts-figures
  { id: "1n1miyi", c: "animali", v: 2, d: "Quanti chili pesa il cuore di una giraffa adulta?", r: 11, m: 200, u: "kg", x: "È lungo circa 60 cm e deve spingere il sangue fino alla testa, a quasi due metri sopra di lui." },
  // https://animals.sandiegozoo.org/animals/giraffe · https://en.wikipedia.org/wiki/Giraffe
  { id: "1gfkrtu", c: "spazio", v: 2, d: "Quanti giorni è rimasta sulla Stazione Spaziale Samantha Cristoforetti nella sua prima missione (2014-2015)?", r: 199, m: 3000, u: "giorni", x: "Fu il volo più lungo di una donna fino ad allora: ci vollero 199 giorni e 16 ore." },
  // https://it.wikipedia.org/wiki/Samantha_Cristoforetti · https://esa.int/Science_Exploration/Human_and_Robotic_Exploration/Futura/Futura_key_dates_and_facts
  { id: "1odvfep", c: "spazio", v: 1, d: "Quanti giorni terrestri dura un giorno su Venere, cioè un giro completo su se stesso?", r: 243, m: 1500, u: "giorni", x: "Venere gira così piano che il suo giorno dura più del suo anno, che è di 225 giorni." },
  // https://science.nasa.gov/venus/venus-facts/ · https://en.wikipedia.org/wiki/Venus
  { id: "15zmymn", c: "spazio", v: 2, d: "Quanti minuti durò il primo volo nello spazio di un essere umano, quello di Yuri Gagarin nel 1961?", r: 108, m: 3000, u: "minuti", x: "In quel tempo Gagarin fece un solo giro intorno alla Terra." },
  // https://en.wikipedia.org/wiki/Yuri_Gagarin · https://science.nasa.gov/resource/yuri-gagarin-first-human-in-space/
  { id: "1louz6q", c: "storia", v: 2, d: "Quante ali aveva il Caproni Ca.60, l'enorme aereo italiano del 1921 pensato per portare 100 passeggeri in America?", r: 9, m: 200, u: "ali", x: "Aveva anche 8 motori e volò solo per pochi istanti, nel 1921." },
  // https://it.wikipedia.org/wiki/Caproni_Ca.60 · https://www.geopop.it/transaereo-noviplano-caproni-ca60-progetto-storia-curiosita/
  { id: "19mrmsu", c: "spazio", v: 1, d: "In quante lingue ci sono saluti registrati sul Golden Record, il disco d'oro lanciato con le sonde Voyager?", r: 55, m: 1000, u: "lingue", x: "Il disco è largo 30 cm e ha anche suoni della Terra e musiche di tutto il mondo." },
  // https://en.wikipedia.org/wiki/Voyager_Golden_Record · https://science.nasa.gov/mission/voyager/voyager-golden-record-overview
  { id: "k1muum", c: "scienza", v: 1, d: "Quanti brevetti americani ha ottenuto in tutta la vita l'inventore Thomas Edison?", r: 1093, m: 20000, u: "brevetti", x: "Il suo primato è durato per decenni, ma oggi diversi inventori hanno più brevetti americani di lui." },
  // https://en.wikipedia.org/wiki/Thomas_Edison · https://en.wikipedia.org/wiki/List_of_prolific_inventors
  { id: "1ic4o2j", c: "arte", v: 3, d: "Quanti centimetri è alto il quadro della Gioconda di Leonardo, esposto al Louvre?", r: 77, m: 500, u: "cm", x: "È largo 53 cm ed è dipinto su una tavola di legno di pioppo: più piccolo di quanto si pensi." },
  // https://artsandculture.google.com/asset/uQGZ28lYUJ3OGw?hl=en · https://www.studenti.it/gioconda_leonardo_da_vinci.html
  { id: "1e1egc0", c: "corpo", v: 1, d: "Quante ossa ci sono in una sola mano (polso compreso)?", r: 27, m: 600, u: "ossa", x: "8 del polso, 5 del palmo e 14 delle dita." },
  // https://en.wikipedia.org/wiki/Hand · https://ncbi.nlm.nih.gov/books/NBK547684
  { id: "13ue6vz", c: "scienza", v: 2, d: "Quanti metri è profondo il pozzo di Kola, in Russia, il buco più profondo mai scavato dall'uomo?", r: 12262, m: 200000, u: "metri", x: "Si trova nella penisola di Kola, in Russia artica, vicino a Zapolyarny." },
  // https://en.wikipedia.org/wiki/Kola_Superdeep_Borehole · https://www.guinnessworldrecords.com/world-records/66177-deepest-penetration-into-the-earths-crust
  { id: "1m1ad5m", c: "spazio", v: 1, d: "A quanti chilometri all'ora corre, circa, la Terra lungo la sua orbita intorno al Sole?", r: 107200, m: 5000000, u: "km/h", x: "Fa quasi 30 chilometri ogni secondo, e noi non ce ne accorgiamo." },
  // https://nssdc.gsfc.nasa.gov/planetary/factsheet/earthfact.html · https://en.wikipedia.org/wiki/Orbital_speed
  { id: "1p48ie6", c: "sport", v: 2, d: "Quante ore, circa, è durata la partita di tennis più lunga di sempre, Isner-Mahut a Wimbledon 2010?", r: 11, m: 100, u: "ore", x: "Servirono 183 game, spalmati su tre giorni." },
  // https://en.wikipedia.org/wiki/Isner%E2%80%93Mahut_match_at_the_2010_Wimbledon_Championships · https://www.dawn.com/news/900657
  { id: "19jk8od", c: "cibo", v: 2, d: "Quanti metri, arrotondati, era lunga la pizza da record Guinness fatta sul lungomare di Napoli nel 2016?", r: 1854, m: 40000, u: "metri", x: "Per cuocerla furono usati cinque forni, spostati di 100 metri ogni mezz'ora." },
  // https://www.scattidigusto.it/record-pizza-piu-lunga-mondo-napoli · https://www.panorama.it/attualita/a-napoli-la-pizza-piu-lunga-del-mondo
  { id: "11stg8", c: "record", v: 1, d: "Quanti chilometri è lunga la Grande Muraglia cinese secondo il rilievo ufficiale del 2012, contando tutti i suoi rami?", r: 21196, m: 50000, u: "km", x: "Prima del rilievo si pensava fosse lunga circa 8.850 km: ne è risultata più del doppio." },
  // https://www.cbc.ca/news/world/great-wall-of-china-even-longer-than-previously-thought-1.1263111 · https://www.bloomberg.com/news/2012-06-05/china-s-great-wall-found-to-measure-more-than-20-000-kilometers.html
  { id: "1ggl29d", c: "spazio", v: 2, d: "Quante Terre ci starebbero dentro il Sole, contando il volume, circa?", r: 1300000, m: 5000000, u: "Terre", x: "Il Sole è largo circa 109 volte la Terra." },
  // https://nssdc.gsfc.nasa.gov/planetary/factsheet/sunfact.html · https://en.wikipedia.org/wiki/Sun
  { id: "6hgfuf", c: "cibo", v: 2, d: "Quanti secondi può durare al massimo la cottura di una pizza napoletana STG nel forno a legna?", r: 90, m: 300, u: "secondi", x: "Il disciplinare chiede una cottura tra 60 e 90 secondi." },
  // https://eur-lex.europa.eu/eli/reg/2010/97/oj · https://ilfattoalimentare.it/pizza-napoletana-disciplinare.html
  { id: "uq9y06", c: "cibo", v: 2, d: "Quanti savoiardi sono serviti per il tiramisù lungo 273 metri fatto a Milano nel 2019?", r: 50000, m: 1000000, u: "savoiardi", x: "Il tiramisù era lungo 273,5 metri." },
  // https://www.guinnessworldrecords.com/news/commercial/2019/4/galbani-produces-worlds-longest-tiramisu-before-giving-portions-to-childrens-ho · https://www.ladige.it/salute-e-benessere/a-milano-tiramisu-da-record-con-50-mila-savoiardi-entra-nel-guinness-dei-primati-bqyh9pzn
  { id: "hbwjwf", c: "animali", v: 2, d: "Quanti km percorre in un anno, circa e in media, una sterna artica tra Groenlandia e Antartide, andata e ritorno?", r: 70900, m: 1000000, u: "km", x: "Nello studio il giro più lungo di un singolo uccello è arrivato a 81.600 km." },
  // https://pmc.ncbi.nlm.nih.gov/articles/PMC2836663/ · https://www.nationalgeographic.com/animals/article/100111-worlds-longest-migration-arctic-tern-bird
  { id: "1llaw6q", c: "animali", v: 3, d: "Quanti chilometri ha volato, circa, senza mai posarsi una giovane pittima minore dall'Alaska alla Tasmania nel 2022?", r: 13560, m: 50000, u: "km", x: "Il volo è durato 11 giorni e un'ora, senza mangiare né riposare." },
  // https://www.guinnessworldrecords.com/world-records/86385-longest-non-stop-migration-by-a-bird · https://earthsky.org/earth/longest-nonstop-bird-flight-world-record-bar-tailed-godwit-2022/
  { id: "15jcc0x", c: "storia", v: 1, d: "Quanto è durato, in secondi, il volo più lungo dei fratelli Wright il 17 dicembre 1903, il quarto di quel giorno?", r: 59, m: 2000, u: "secondi", x: "Il primo volo di quel giorno durò solo 12 secondi." },
  // https://airandspace.si.edu/collection-objects/1903-wright-flyer/nasm_A19610048000 · https://en.wikipedia.org/wiki/Wright_Flyer
  { id: "bn9wt6", c: "scienza", v: 2, d: "Quanti esemplari di Concorde, l'aereo supersonico, sono stati costruiti in tutto, compresi prototipi e collaudi?", r: 20, m: 1000, u: "aerei", x: "Solo 14 volarono in servizio con Air France e British Airways, 7 a testa." },
  // https://en.wikipedia.org/wiki/List_of_Concorde_aircraft · https://www.theregister.com/2023/10/24/20_years_concorde
  { id: "1b1kuhz", c: "arte", v: 3, d: "Quanti bagni ci sono a Buckingham Palace, la casa del re d'Inghilterra?", r: 78, m: 2000, u: "bagni", x: "In tutto le stanze sono 775: 188 sono camere per il personale e 92 sono uffici." },
  // https://www.royal.uk/royal-residences-buckingham-palace · https://en.wikipedia.org/wiki/Buckingham_Palace
  { id: "jm49pq", c: "animali", v: 2, d: "Quanti mesi dura la gravidanza di un'elefantessa africana, tra le più lunghe dei mammiferi di terra?", r: 22, m: 150, u: "mesi", x: "Per l'elefante asiatico si va da 18 a 22 mesi." },
  // https://en.wikipedia.org/wiki/African_elephant · https://www.ifaw.org/journal/animals-with-long-gestations
  { id: "1r7kixz", c: "animali", v: 2, d: "Quanti cuori ha un polpo?", r: 3, m: 20, u: "cuori", x: "Uno porta il sangue al corpo, gli altri due alle branchie." },
  // https://en.wikipedia.org/wiki/Common_octopus · https://www.discoverwildlife.com/animal-facts/marine-animals/why-octopuses-have-three-hearts-when-three-are-better-than-one
  { id: "qjacrp", c: "animali", v: 1, d: "Quanti giorni deve covare una gallina un uovo fecondato prima che si schiuda il pulcino?", r: 21, m: 400, u: "giorni", x: "Per un'anatra servono 28 giorni, per una quaglia 17-18." },
  // https://extension.umd.edu/resource/hatching-eggs-home-fs-1114 · https://lancaster.unl.edu/4h/embryology/candling
  { id: "7bkj4z", c: "animali", v: 1, d: "Quanti occhi ha in tutto un'ape mellifera, contando anche quelli piccolini sopra la testa?", r: 5, m: 25, u: "occhi", x: "Due sono grandi ai lati, tre piccoli in cima alla testa che sentono la luce." },
  // https://www.iflscience.com/how-many-eyes-do-bees-have-76910 · https://pmc.ncbi.nlm.nih.gov/articles/PMC3928595
  { id: "1cc7s9x", c: "cibo", v: 2, d: "Quanti chili pesava l'arancino gigante da record Guinness fatto a Messina nel 2023? (arrotonda al chilo)", r: 56, m: 1000, u: "chili", x: "Era alto 60 cm e largo 55 cm, ed è stato fatto in piazza Duomo." },
  // https://www.guinnessworldrecords.com/news/commercial/2023/11/worlds-largest-arancino-fed-hundreds-of-people-after-being-unveiled-in-italy-761240 · https://www.balarm.it/news/in-sicilia-c-e-l-arancino-piu-grande-al-mondo-il-nuovo-record-supera-i-56-chili-di-bonta-139766
  { id: "vqhhl5", c: "spettacolo", v: 1, d: "Circa quante canne ha il grande organo del Duomo di Milano?", r: 15800, m: 200000, u: "canne", x: "La più alta supera i 9 metri, la più piccola misura pochi centimetri." },
  // https://www.fondazionebracco.com/wp-content/uploads/Comunicato-Stampa-15.800-note-per-il-Duomo-di-Milano.pdf · https://www.milanofree.it/tradizioni/storia/organi-storici-nelle-chiese-di-milano.html
  { id: "u7qfdx", c: "storia", v: 2, d: "Quanti giorni impiegò la giornalista Nellie Bly a fare il giro del mondo, nel 1889-1890?", r: 72, m: 2000, u: "giorni", x: "Il suo viaggio fu ispirato dal romanzo di Jules Verne: il suo eroe ce ne metteva 80." },
  // https://en.wikipedia.org/wiki/Nellie_Bly · https://www.mentalfloss.com/history/nellie-blys-72-day-trip-around-world
  { id: "1wedi52", c: "corpo", v: 2, d: "Quanti centimetri era alto, arrotondando, l'uomo adulto più basso mai misurato?", r: 55, m: 200, u: "cm", x: "Si chiamava Chandra Bahadur Dangi: per il record fu misurato tre volte in 24 ore." },
  // https://it.wikipedia.org/wiki/Chandra_Bahadur_Dangi · https://www.guinnessworldrecords.com/news/2012/2/shortest-man-world-record-its-official%21-chandra-bahadur-dangi-is-smallest-adult-of-all-time
  { id: "pv7c78", c: "corpo", v: 1, d: "Quanti millimetri misurava la lingua di Nick Stoeberl nel 2012, dalla punta al centro del labbro superiore chiuso?", r: 101, m: 2000, u: "mm", x: "Era la lingua più lunga di un uomo; il record prima era del britannico Stephen Taylor." },
  // http://www.guinnessworldrecords.com/world-records/longest-tongue · https://nbcbayarea.com/news/local/nick-stoeberl-of-santa-cruz-has-longest-tongue-in-recorded-history-guinness-book-of-world-records/126223
  { id: "ir062x", c: "corpo", v: 2, d: "Quanti centimetri, arrotondando, misuravano i capelli più lunghi del mondo, quelli di Xie Qiuping?", r: 563, m: 5000, u: "cm", x: "Li faceva crescere dal 1973, da quando aveva 13 anni." },
  // https://www.guinnessworldrecords.com/world-records/longest-hair-(female) · https://en.wikipedia.org/wiki/Xie_Qiuping
  { id: "k3jqph", c: "scienza", v: 2, d: "Quanti rivetti, cioè chiodi di ferro, tengono insieme i pezzi della Torre Eiffel (circa)?", r: 2500000, m: 50000000, u: "rivetti", x: "Solo un terzo di questi rivetti fu messo direttamente sul posto." },
  // https://en.wikipedia.org/wiki/Eiffel_Tower · https://artsandculture.google.com/exhibit/AQIqOkVv
  { id: "1x8ybdn", c: "arte", v: 3, d: "Per quanti anni è stata programmata l'esecuzione di un brano di John Cage con un organo in una chiesa tedesca?", r: 639, m: 2500, u: "anni", x: "È cominciata nel 2001: ogni tanto un accordo cambia e la gente va a sentire la nota nuova." },
  // https://en.wikipedia.org/wiki/As_Slow_as_Possible · https://www.halberstadt.de/en/john-cage-organ-project.html
  { id: "atbhx9", c: "arte", v: 2, d: "Quante volte, secondo la scritta sulla partitura, va suonato di fila il breve motivo di «Vexations» di Satie?", r: 840, m: 2500, u: "volte", x: "Eseguirlo tutto di fila a New York nel 1963 richiese più di 18 ore e una squadra di pianisti." },
  // https://en.wikipedia.org/wiki/Vexations · https://www.euronews.com/culture/2025/01/29/840-encores-igor-levit-and-marina-abramovic-plan-a-mammoth-20-hour-erik-satie-performance
  { id: "phovf2", c: "arte", v: 1, d: "In quanti giorni Handel scrisse tutta la musica del «Messiah», quello del celebre «Alleluia»?", r: 24, m: 750, u: "giorni", x: "Lavorò quasi senza pause: circa una settimana per ciascuna delle tre parti." },
  // https://en.wikipedia.org/wiki/Messiah_(Handel) · https://theconversation.com/decoding-the-music-masterpieces-handels-messiah-oratorio-composed-in-just-24-days-151092
  { id: "aawjx", c: "arte", v: 2, d: "Quanti figli ebbe in tutto Johann Sebastian Bach, con le sue due mogli?", r: 20, m: 200, u: "figli", x: "Diversi diventarono musicisti famosi, come Carl Philipp Emanuel e Johann Christian." },
  // https://en.wikipedia.org/wiki/Johann_Sebastian_Bach · https://www.classicfm.com/composers/bach/guides/bach-facts/bach-children/
  { id: "1621qz0", c: "arte", v: 2, d: "Quante stampe contiene la serie «Trentasei vedute del monte Fuji» di Hokusai, quella con la Grande Onda?", r: 46, m: 500, u: "stampe", x: "Dopo il grande successo ne furono aggiunte altre dieci, ma il titolo restò lo stesso." },
  // https://en.wikipedia.org/wiki/Thirty-six_Views_of_Mount_Fuji · https://www.ebsco.com/research-starters/history/thirty-six-views-mount-fuji
  { id: "1pltgl2", c: "arte", v: 2, d: "Quante strisce di Peanuts, quelle di Snoopy, ha disegnato Charles Schulz in cinquant'anni?", r: 17897, m: 200000, u: "strisce", x: "Le fece tutte da solo, anche scritte e colori, senza mai un aiutante." },
  // https://en.wikipedia.org/wiki/Peanuts · https://www.mentalfloss.com/entertainment/good-grief-18-beloved-facts-about-peanuts
  { id: "195kks0", c: "arte", v: 2, d: "Quanti anni ci sono voluti per costruire il Duomo di Colonia, dalla prima pietra al giorno della fine?", r: 632, m: 10000, u: "anni", x: "Per secoli i lavori restarono fermi: la parte finale fu fatta con tecniche moderne." },
  // https://en.wikipedia.org/wiki/Cologne_Cathedral · https://www.koeln.de/tourismus/sehenswertes/geschichte-des-koelner-doms/
  { id: "1escxj0", c: "storia", v: 2, d: "Quanti giorni furono «saltati» nel calendario quando nel 1582 si passò al calendario gregoriano, quello che usiamo oggi?", r: 10, m: 60, u: "giorni", x: "Al giovedì 4 ottobre 1582 seguì direttamente il venerdì 15 ottobre." },
  // https://en.wikipedia.org/wiki/Gregorian_calendar · https://www.timeanddate.com/calendar/julian-gregorian-switch.html
  { id: "430xm9", c: "storia", v: 2, d: "Quanti minuti durò nel 1783 il primo volo in mongolfiera con a bordo una pecora, un'anatra e un gallo?", r: 8, m: 75, u: "minuti", x: "Alzarsi in volo davanti al re e alla corte fu il debutto dei passeggeri a quattro zampe e con le ali." },
  // https://en.wikipedia.org/wiki/Montgolfier_brothers · https://en.chateauversailles.fr/discover/history/key-dates/first-hot-air-balloon-flight
  { id: "72tq7", c: "storia", v: 1, d: "Per quanti anni restò lontano da Venezia Marco Polo, tra la partenza per l'Oriente e il ritorno a casa?", r: 24, m: 1000, u: "anni", x: "Solo il viaggio per arrivare in Cina durò più di tre anni." },
  // https://en.wikipedia.org/wiki/Marco_Polo · https://www.focus.it/cultura/storia/marco-polo-viaggiatore-in-oriente
  { id: "dr4yv0", c: "storia", v: 2, d: "Quanti giorni durò l'anno 46 a.C., quando Giulio Cesare rimise in ordine il calendario aggiungendo mesi in più?", r: 445, m: 20000, u: "giorni", x: "Fu chiamato «anno della confusione»: il nuovo calendario partì solo l'anno dopo." },
  // https://en.wikipedia.org/wiki/Year_of_Confusion · https://robinfo.oma.be/en/astro-info/calendar/the-roman-and-julian-calendars/
  { id: "1i28cnv", c: "cibo", v: 2, d: "Quante varietà diverse di mele esistono nel mondo?", r: 7500, m: 75000, u: "varietà", x: "Le mele galleggiano perché sono fatte per circa un quarto di aria." },
  // https://en.wikipedia.org/wiki/Apple · https://www.uvm.edu/extension/news/all-about-apples
  { id: "1w0ozxf", c: "cibo", v: 3, d: "Quante bollicine ci sono circa in una flûte, con 100 ml di champagne versati dritti?", r: 1000000, m: 20000000, u: "bollicine", x: "Per anni si è detto 15 milioni: un conto più attento ha corretto la cifra." },
  // https://www.sciencedaily.com/releases/2014/04/140402110004.htm · https://physicsworld.com/a/six-secrets-of-champagne/
  { id: "142mz", c: "cibo", v: 2, d: "Quanti litri di birra sono stati bevuti all'Oktoberfest di Monaco nel 2019?", r: 7300000, m: 200000000, u: "litri", x: "Nello stesso anno sono stati mangiati 124 buoi arrosto." },
  // https://www.t-online.de/leben/aktuelles/id_84469098/oktoberfest-2019-alle-zahlen-zum-abschluss-der-wiesn-in-muenchen.html · https://www.iamexpat.ch/lifestyle/lifestyle-news/oktoberfest-2019-review-numbers
  { id: "cmjgql", c: "cibo", v: 1, d: "Quante erbe, piante e fiori ci sono nella ricetta segreta dello Chartreuse, il liquore dei monaci?", r: 130, m: 1500, u: "piante", x: "La ricetta esatta la conoscono solo due monaci alla volta." },
  // https://en.wikipedia.org/wiki/Chartreuse_(liqueur) · https://www.chartreuse.fr/en/histoire/how-chartreuse-is-made-today/
  { id: "1mcufe4", c: "cibo", v: 3, d: "Quanti litri d'acqua servono circa per far crescere i chicchi di una sola tazza di caffè?", r: 140, m: 1500, u: "litri", x: "Per un hamburger se ne contano circa 2.400 litri." },
  // https://en.wikipedia.org/wiki/Water_footprint · https://www.scientificamerican.com/article/how-big-is-your-water-footprint/
  { id: "1gbqzqc", c: "corpo", v: 2, d: "Quante volte batte il cuore di una persona in un solo giorno (circa)?", r: 100000, m: 750000, u: "battiti", x: "In una vita lunga il cuore può arrivare a battere più di 3 miliardi e mezzo di volte." },
  // https://www.bhf.org.uk/informationsupport/how-a-healthy-heart-works · https://www.texasheart.org/heart-health/heart-information-center/topics/heart-anatomy/
  { id: "1vbsjml", c: "corpo", v: 2, d: "Quanti globuli rossi produce il corpo umano in ogni singolo secondo (circa)?", r: 2000000, m: 15000000, u: "globuli rossi", x: "Nascono nel midollo osseo e poi viaggiano per tutti i vasi sanguigni." },
  // https://medlineplus.gov/ency/anatomyvideos/000104.htm · https://stanfordbloodcenter.org/red_blood_cells-2/
  { id: "qa5f97", c: "corpo", v: 2, d: "Quanti centimetri misurava in tutto la barba di Hans Langseth, la più lunga mai misurata?", r: 533, m: 20000, u: "cm", x: "Nel 1967 la barba fu donata allo Smithsonian, il grande museo di Washington." },
  // https://www.guinnessworldrecords.com/world-records/longest-beard-male · https://en.wikipedia.org/wiki/Hans_Langseth
  { id: "6fatdi", c: "corpo", v: 2, d: "Quanti centimetri, in tutto, misuravano le cinque unghie della mano sinistra di Shridhar Chillal?", r: 910, m: 5000, u: "cm", x: "Non le tagliava dal 1952: le ha tagliate nel 2018, e solo il pollice era quasi 2 metri." },
  // https://www.guinnessworldrecords.com/world-records/67701-longest-fingernails-single-hand-ever · https://en.wikipedia.org/wiki/Shridhar_Chillal
  { id: "11nwrlh", c: "corpo", v: 2, d: "Quanti metri sarebbe lungo il DNA di una sola cellula umana se lo stendessi tutto in fila (circa)?", r: 2, m: 15, u: "metri", x: "Il cromosoma più grande che abbiamo, il numero 1, da solo e ben steso sarebbe lungo 8 centimetri e mezzo." },
  // https://sciencenews.org/article/art-dna-folding · https://www.salk.edu/news-release/salk-scientists-solve-longstanding-biologica
  { id: "icocat", c: "corpo", v: 2, d: "Per quante ore di fila rimase sveglio lo studente americano Randy Gardner nel 1964, per il suo record (circa)?", r: 264, m: 1000, u: "ore", x: "Poi dormì 14 ore filate; al decimo giorno batté a flipper il ricercatore del sonno William Dement." },
  // https://en.wikipedia.org/wiki/Randy_Gardner_(record_holder) · https://laist.com/news/npr-news/lessons-from-sleeplessness-the-60th-anniversary-of-randy-gardners-world-record
  { id: "gfwt75", c: "corpo", v: 2, d: "Quanti litri di sangue pompa il cuore di una persona in un solo giorno (circa)?", r: 7500, m: 60000, u: "litri", x: "Eppure è un muscolo grande più o meno come un pugno." },
  // https://www.texasheart.org/heart-health/heart-information-center/topics/heart-anatomy/ · https://my.clevelandclinic.org/health/body/circulatory-and-cardiovascular-system
  { id: "tig12b", c: "corpo", v: 1, d: "Quanti anni ha vissuto Jeanne Calment, la persona più longeva mai documentata (anni compiuti)?", r: 122, m: 2000, u: "anni", x: "Nel 1996 incise anche un CD in cui parla sopra basi musicali, rap compreso." },
  // http://www.guinnessworldrecords.com/world-records/oldest-person · https://en.wikipedia.org/wiki/Jeanne_Calment
  { id: "gqmz81", c: "corpo", v: 3, d: "Quanti passi fa in un'ora un bimbo di 12-19 mesi che impara a camminare, secondo uno studio di New York?", r: 2368, m: 75000, u: "passi", x: "In quell'ora percorre circa 700 metri." },
  // https://pmc.ncbi.nlm.nih.gov/articles/PMC3591461 · https://www.bps.org.uk/research-digest/why-do-toddlers-bother-learning-walk
  { id: "e5q0k5", c: "corpo", v: 3, d: "Quante volte cade in un'ora un bimbo di 12-19 mesi che impara a camminare, secondo uno studio di New York?", r: 17, m: 150, u: "cadute", x: "In un'ora i piccoli restano in movimento solo per circa un terzo del tempo." },
  // https://pmc.ncbi.nlm.nih.gov/articles/PMC3591461 · https://www.bps.org.uk/research-digest/why-do-toddlers-bother-learning-walk
  { id: "rhlhpv", c: "corpo", v: 3, d: "Quanti volti diversi conosce in media una persona, tra amici, parenti e personaggi famosi, secondo uno studio?", r: 5000, m: 50000, u: "volti", x: "Da persona a persona si va da circa 1.000 a circa 10.000 volti." },
  // https://www.york.ac.uk/news-and-events/news/2018/research/never-forget-a-face/ · https://eprints.whiterose.ac.uk/id/eprint/137103/
  { id: "148wtt0", c: "corpo", v: 1, d: "Quanti metri sarebbe lungo l'intero apparato digerente di un adulto, se lo si potesse stendere (circa)?", r: 9, m: 300, u: "metri", x: "Sta tutto arrotolato nella pancia: la parte più lunga è l'intestino tenue." },
  // https://my.clevelandclinic.org/health/body/7041-digestive-system · https://kidshealth.org/en/parents/digestive-system.html
  { id: "achbzd", c: "corpo", v: 2, d: "Secondo la stima più famosa, quanti chilometri sarebbero lunghi tutti i vasi sanguigni di una persona messi in fila?", r: 96000, m: 1500000, u: "km", x: "È una stima di un secolo fa, più di due giri della Terra: gli studi recenti dicono molti meno." },
  // https://www.texasheart.org/heart-health/heart-information-center/topics/cardiovascular-system/ · https://en.wikipedia.org/wiki/Blood_vessel
  { id: "z166bz", c: "corpo", v: 1, d: "Quante espressioni del viso, comprese quelle «miste» come «felicemente sorpreso», trovò uno studio del 2014?", r: 21, m: 500, u: "espressioni", x: "Prima se ne contavano solo 6: felice, triste, impaurito, arrabbiato, sorpreso e disgustato." },
  // https://news.osu.edu/computer-maps-21-distinct-emotional-expressions--even-happily-disgusted/ · https://time.com/43758/human-faces-can-express-at-least-21-distinct-emotions/
  { id: "8b4qvo", c: "natura", v: 3, d: "Quanti centimetri può crescere al massimo in un solo giorno il bambù, la pianta più veloce del mondo?", r: 91, m: 2500, u: "cm", x: "Ai panda il bambù piace parecchio: ne devono mangiare fino a 38 chili al giorno." },
  // https://www.guinnessworldrecords.com/world-records/fastest-growing-plant · https://www.discoverwildlife.com/plant-facts/whats-the-fastest-growing-plant
  { id: "8c5fz5", c: "animali", v: 2, d: "Quanti fiori devono visitare, circa, le api di un alveare per fare una libbra (454 g) di miele?", r: 2000000, m: 50000000, u: "fiori" },
  // https://news.cals.wisc.edu/?p=10419 · https://www.usgs.gov/media/images/honey-straight-hive
  { id: "12h1xps", c: "animali", v: 3, d: "Quante volte al minuto può battere, al massimo, il cuore di un colibrì in piena attività?", r: 1200, m: 7500, u: "battiti", x: "Il cuore di un piccione in volo ne fa circa la metà." },
  // https://www.audubon.org/news/hummingbird-hearts-beat-10-times-faster-yours · https://www.sciencefocus.com/nature/how-the-hummingbird-evolved-the-animal-kingdoms-most-remarkable-flying-abilities
  { id: "3uip2c", c: "natura", v: 1, d: "Quanti anni aveva, circa, il tessuto di semi siberiani con cui nel 2012 i russi hanno fatto rinascere una pianta?", r: 32000, m: 150000, u: "anni", x: "Era sepolto a 38 metri sotto il permafrost e la nuova pianta ha fatto fiori e semi." },
  // https://www.guinnessworldrecords.com/world-records/102261-oldest-regenerated-plant · https://www.nationalgeographic.com/science/article/120221-oldest-seeds-regenerated-plants-science
  { id: "kgb27a", c: "animali", v: 1, d: "Quanti minuscoli dentini ha, circa, la bocca di uno squalo balena, il pesce più grande del mondo?", r: 3000, m: 30000, u: "dentini", x: "Ne ha di minuscoli anche attorno agli occhi." },
  // https://kids.nationalgeographic.com/animals/fish/facts/whale-sharks · https://www.ifaw.org/animals/whale-sharks
  { id: "18o50wv", c: "animali", v: 3, d: "Quanti oggetti diversi sapeva chiamare per nome Chaser, la cagna border collie più brava a imparare le parole?", r: 1022, m: 10000, u: "oggetti", x: "Gli studiosi si fermarono dopo tre anni di addestramento solo per mancanza di tempo, non perché non ne imparasse altri." },
  // https://www.sciencedaily.com/releases/2011/01/110106144252.htm · https://en.wikipedia.org/wiki/Chaser_(dog)
  { id: "ztpatz", c: "natura", v: 2, d: "Quanti fusti (alberi) ha circa Pando, il bosco di pioppi dello Utah che in realtà è un unico essere vivente?", r: 47000, m: 1500000, u: "fusti", x: "È considerato l'essere vivente più pesante del mondo." },
  // https://qanr.usu.edu/western-aspen-alliance/pando/sizing-up · https://en.wikipedia.org/wiki/Pando_(tree)
  { id: "ssuaou", c: "animali", v: 3, d: "Quanti anni è vissuta Ming, la vongola islandese più vecchia mai trovata?", r: 507, m: 2000, u: "anni", x: "Quando Elisabetta I salì al trono d'Inghilterra, nel 1558, aveva già quasi 60 anni." },
  // https://www.guinnessworldrecords.com/world-records/oldest-mollusc · https://en.wikipedia.org/wiki/Ming_(clam)
  { id: "2qx3wb", c: "animali", v: 3, d: "Quanti minuti è rimasto sott'acqua lo zifio che nel 2020 ha fatto l'immersione più lunga mai misurata per un mammifero?", r: 222, m: 2500, u: "minuti", x: "Il record precedente era di 137 minuti e mezzo: due ore e un quarto." },
  // https://www.guinnessworldrecords.com/world-records/341455-longest-dive-by-a-mammal · https://www.sciencenews.org/article/cuviers-beaked-whale-longest-record-dive
  { id: "12ja73x", c: "animali", v: 2, d: "Un grifone di Rüppell fu urtato da un aereo sopra l'Africa nel 1973: a quanti metri di quota volava?", r: 11300, m: 75000, u: "metri", x: "Il record non è mai stato battuto da un uccello." },
  // https://www.guinnessworldrecords.com/world-records/70927-highest-flying-birds · https://www.discoverwildlife.com/animal-facts/birds/how-high-birds-fly
  { id: "13jwpmu", c: "animali", v: 1, d: "Quanti chilometri ha nuotato in 172 giorni, andata e ritorno tra Russia e Messico, la balena grigia Varvara?", r: 22511, m: 600000, u: "km", x: "È la migrazione di andata e ritorno più lunga mai registrata per un mammifero." },
  // https://www.nationalgeographic.com/animals/article/150414-gray-whale-pacific-migration-endangered-ocean-animal-science · https://phys.org/news/2015-04-migrating-whale-distance.html
  { id: "ypp0rk", c: "animali", v: 3, d: "Quanti anni è vissuta Creme Puff, la gatta più longeva del mondo secondo il Guinness?", r: 38, m: 500, u: "anni", x: "Il suo padrone aveva trasformato il garage in un cinema con documentari sulla natura." },
  // https://www.guinnessworldrecords.com/world-records/oldest-cat-ever · https://en.wikipedia.org/wiki/Creme_Puff_(cat)
  { id: "1h74fnl", c: "animali", v: 3, d: "Quanti anni è vissuto Tish, il pesce rosso più longevo mai registrato?", r: 43, m: 2000, u: "anni", x: "Un bambino di sette anni lo vinse a una bancarella di fiera nel 1956, nel nord dell'Inghilterra." },
  // https://www.guinnessworldrecords.com/world-records/70745-oldest-goldfish-ever · https://www.odditycentral.com/news/oldest-goldfish-ever-was-so-old-its-scales-turned-silver.html
  { id: "kgg3ne", c: "animali", v: 3, d: "Quante volte il proprio peso riesce a trascinare lo scarabeo stercorario Onthophagus taurus, l'insetto più forte?", r: 1141, m: 10000, u: "volte", x: "Per un essere umano di 70 kg sarebbe come trascinare circa 80 tonnellate, il peso di sei autobus a due piani." },
  // https://www.abc.net.au/science/articles/2010/03/25/2855697.htm · https://www.discovermagazine.com/the-mightiest-mite-dung-beetle-is-crowned-worlds-strongest-bug-1403
  { id: "t78x3y", c: "natura", v: 2, d: "Quanti anni aveva nel 2018 Italus, il pino loricato del Pollino considerato l'albero datato più vecchio d'Europa?", r: 1230, m: 20000, u: "anni", x: "Il suo anello più antico risale al 789 d.C. e il centro del tronco è vuoto." },
  // https://www.nationalgeographic.com/science/article/oldest-tree-europe-italy-pine-climate-science · https://www.discovermagazine.com/this-is-the-oldest-tree-in-europe-12392
  { id: "1p8n02c", c: "animali", v: 2, d: "Quante parole conosceva, secondo il Guinness, Puck, il pappagallino con il vocabolario più grande tra gli uccelli?", r: 1728, m: 7500, u: "parole", x: "Il record fu riconosciuto da Guinness nel 1995: Puck era morto l'anno prima." },
  // https://www.guinnessworldrecords.com/world-records/70967-largest-vocabulary-for-a-bird-ever · https://en.wikipedia.org/wiki/Talking_bird
  { id: "v92ram", c: "animali", v: 1, d: "A quanti metri di profondità è stato filmato nel 2022 il pesce più profondo mai ripreso, un pesce lumaca in Giappone?", r: 8336, m: 75000, u: "metri", x: "Nella stessa spedizione due pesci lumaca sono stati catturati con trappole a 8.022 metri." },
  // https://nhm.ac.uk/discover/news/2023/april/deepest-ever-fish-filmed-depth-8336-metres.html · https://www.iflscience.com/the-deepest-fish-ever-filmed-was-found-8336-meters-below-the-surface-in-a-vast-ocean-trench-81379
  { id: "1p85alz", c: "animali", v: 2, d: "Quanti chilogrammi di latte ha prodotto in tutta la sua vita Smurf, la mucca canadese che detiene il record mondiale?", r: 216891, m: 3000000, u: "kg", x: "Smurf è morta nel 2014, a 18 anni." },
  // https://www.guinnessworldrecords.com/news/2023/8/udderly-amazing-smurf-the-cow-produced-record-amount-of-milk-756175 · https://www.farmersjournal.ie/news/dealer/new-record-for-cow-s-lifetime-lactation-778111
  { id: "o4ezzs", c: "animali", v: 3, d: "Fino a quanti giorni di fila può restare in volo, senza mai posarsi, un rondone alpino?", r: 200, m: 10000, u: "giorni", x: "Per mangiare non atterra: in volo acchiappa il plancton dell'aria, cioè insettini, semi e spore." },
  // https://phys.org/news/2013-10-alpine-swift-aloft-days.html · https://www.ibtimes.com/alpine-swift-fly-nonstop-200-days-migrating-birds-did-not-rest-trees-or-cliffs-1419628
  { id: "1q0oo37", c: "animali", v: 3, d: "Quanti anni è vissuto Old Billy, il cavallo più longevo della storia, che trainava barconi in Inghilterra?", r: 62, m: 2000, u: "anni", x: "Il suo teschio è ancora conservato in un museo di Manchester." },
  // https://www.guinnessworldrecords.com/world-records/70449-oldest-horse-ever · https://en.wikipedia.org/wiki/Old_Billy
  { id: "lwldyi", c: "storia", v: 2, d: "Quanti giorni ci volevano, circa, per la mummificazione completa di un antico egizio?", r: 70, m: 500, u: "giorni", x: "Per 40 di quei giorni il corpo restava coperto di natron, un sale che lo asciugava." },
  // https://australian.museum/how-were-ancient-egyptians-mummified · https://www.sydney.edu.au/museum/education/learning-resources/mummification.html
  { id: "63r2jw", c: "storia", v: 2, d: "Quanti soldati di terracotta, circa, si pensa siano sepolti vicino alla tomba del primo imperatore cinese?", r: 8000, m: 100000, u: "soldati", x: "Ne è stata scavata solo una parte: gli archeologi pensano che esistano altre fosse." },
  // https://en.wikipedia.org/wiki/Terracotta_Army · https://www.nationalgeographic.com/history/history-magazine/article/china-terra-cotta-warriors-made-by-army-artisans
  { id: "1taanfo", c: "storia", v: 2, d: "Per quanti giorni, circa, durarono le feste per l'inaugurazione del Colosseo, nell'80 d.C.?", r: 100, m: 1000, u: "giorni", x: "Il poeta Marziale le raccontò in versi: è la testimonianza più completa che abbiamo." },
  // https://en.wikipedia.org/wiki/Inaugural_games_of_the_Colosseum · https://colosseo.it/en/?p=1886
  { id: "4xkwne", c: "storia", v: 2, d: "Quanti blocchi di pietra, circa, compongono la Grande Piramide di Cheope?", r: 2300000, m: 10000000, u: "blocchi", x: "Per costruirla lavorarono, in media, circa 13.000 persone." },
  // https://en.wikipedia.org/wiki/Great_Pyramid_of_Giza · https://www.nationalgeographic.com/history/article/giza-pyramids
  { id: "1czbxvp", c: "storia", v: 1, d: "Quanti giorni navigò sull'oceano la zattera Kon-Tiki di Thor Heyerdahl, nel 1947?", r: 101, m: 2000, u: "giorni", x: "A bordo c'erano sei uomini e un pappagallo." },
  // https://en.wikipedia.org/wiki/Kon-Tiki_expedition · https://www.kon-tiki.no/en/heyerdahls-expeditions/kon-tiki
  { id: "litlfy", c: "storia", v: 1, d: "Quanti giorni aveva l'anno del primo calendario romano, quello attribuito a Romolo?", r: 304, m: 1500, u: "giorni", x: "Aveva solo dieci mesi: l'inverno restava fuori dal conto dei giorni." },
  // https://en.wikipedia.org/wiki/Roman_calendar · https://robinfo.oma.be/en/astro-info/calendar/the-roman-and-julian-calendars/
  { id: "fioawy", c: "storia", v: 1, d: "Quanti mattoni, circa, furono usati per la cupola del Duomo di Firenze costruita da Brunelleschi?", r: 4000000, m: 100000000, u: "mattoni", x: "I lavori della cupola andarono dal 1420 al 1436." },
  // https://en.wikipedia.org/wiki/Florence_Cathedral · https://brunelleschi.imss.fi.it/itineraries/place/TheDomeOfSantaMariaFiore.html
  { id: "unq9d9", c: "storia", v: 1, d: "Quanti giorni aveva la settimana nel calendario della Rivoluzione francese?", r: 10, m: 200, u: "giorni", x: "I giorni si chiamavano primidi, duodi, tridi... fino al decadi, il decimo." },
  // https://en.wikipedia.org/wiki/French_Republican_calendar · https://www.napoleon.org/histoire-des-2-empires/calendrier-republicain
  { id: "umx1v", c: "scienza", v: 3, d: "Quante volte, nel 2002, la studentessa Britney Gallivan è riuscita a piegare a metà un unico foglio di carta?", r: 12, m: 100, u: "volte", x: "Usò una striscia lunga più di un chilometro: prima si credeva fosse impossibile oltre otto." },
  // https://www.guinnessworldrecords.com/news/2025/10/how-many-times-can-you-actually-fold-a-piece-of-paper-student-busts-myth · https://en.wikipedia.org/wiki/Britney_Gallivan
  { id: "1wvwd1s", c: "scienza", v: 3, d: "Quanti fulmini (lampi) cadono in media ogni secondo su tutta la Terra?", r: 44, m: 250, u: "fulmini", x: "Circa il 90% dei lampi si scatena sulle terre emerse, non sugli oceani." },
  // https://svs.gsfc.nasa.gov/hyperwall/index/data/events/2012/2012-ams/lightning.txt.html · https://en.wikipedia.org/wiki/Lightning
  { id: "1hsb4g2", c: "natura", v: 2, d: "A quanti chilometri all'ora soffiò la raffica di vento più forte mai misurata, nel 1996 a Barrow Island, in Australia?", r: 408, m: 2500, u: "km/h", x: "Durò solo pochi secondi, dentro il ciclone tropicale Olivia." },
  // https://www.theweathernetwork.com/en/news/weather/severe/april-10-1996-408-km-h-barrow-island-australia-saw-the-worlds-strongest-wind-gust · https://wmo.int/asu-map?map=Wind_028
  { id: "z172m3", c: "natura", v: 2, d: "Quanti grammi pesava il chicco di grandine più pesante mai registrato, caduto in Bangladesh nel 1986?", r: 1020, m: 4000, u: "grammi", x: "Era più pesante di un pacco di zucchero da un chilo." },
  // https://wmo.int/asu-map?map=Hail_026 · https://www.guinnessworldrecords.com/world-records/heaviest-hailstones
  { id: "74oij5", c: "natura", v: 1, d: "Quanti gradi, arrotondati, misurò nel 1913 la Valle della Morte, la temperatura più alta riconosciuta dall'OMM?", r: 57, m: 500, u: "°C", x: "Il termometro era a Furnace Creek, in California; qualche esperto dubita della misura." },
  // https://wmo.int/asu-map?map=Temp_001 · https://en.wikipedia.org/wiki/Highest_temperature_recorded_on_Earth
  { id: "hcogaf", c: "natura", v: 2, d: "Quanti gradi sotto zero, arrotondati, misurò nel 1983 Vostok, in Antartide, il freddo più grande mai registrato?", r: 89, m: 300, u: "°C sotto zero", x: "Era il 21 luglio: in Antartide è pieno inverno." },
  // https://wmo.int/asu-map?map=Temp_020 · https://www.guinnessworldrecords.com/world-records/66137-lowest-temperature-recorded-on-earth
  { id: "1r4dpme", c: "natura", v: 2, d: "Quanti centimetri era largo, secondo il racconto di un allevatore del Montana nel 1887, il più grande fiocco di neve?", r: 38, m: 150, u: "centimetri", x: "Il più grande cristallo di neve misurato da uno scienziato, in Canada nel 2003, era largo appena 1 cm." },
  // https://www.guinnessworldrecords.com/world-records/737227-largest-snow-crystal · https://en.wikipedia.org/wiki/Snowflake
  { id: "1rdfeut", c: "natura", v: 2, d: "Quante ore, circa, è durato l'arcobaleno più lungo mai osservato, a Taipei nel 2017?", r: 9, m: 200, u: "ore", x: "Dalle 6:57 del mattino alle 15:55, sotto gli occhi di un'università." },
  // https://www.guinnessworldrecords.com/world-records/66553-longest-lasting-rainbow · https://www.taipeitimes.com/News/taiwan/archives/2018/03/18/2003689535
  { id: "bchyq7", c: "scienza", v: 3, d: "Quanti sacchetti di rifiuti degli astronauti sono rimasti sulla Luna dopo le missioni Apollo?", r: 96, m: 1500, u: "sacchetti", x: "Li lasciarono per pesare meno al decollo, e portarono via più rocce lunari." },
  // https://www.sciencefocus.com/space/why-is-there-poo-on-the-moon/ · https://gizmodo.com/theres-poop-on-the-moon-1679070982
  { id: "13s9v6h", c: "scienza", v: 3, d: "Quante volte fu colpito da un fulmine, tra il 1942 e il 1977, il guardaparco americano Roy Sullivan?", r: 7, m: 50, u: "volte", x: "Per questo è nel Guinness dei primati: nessuno è stato colpito più volte." },
  // https://en.wikipedia.org/wiki/Roy_Sullivan · https://www.guinnessworldrecords.com/world-records/most-lightning-strikes-survived
  { id: "12nqv56", c: "cibo", v: 3, d: "Quanti hot dog (col panino) ha mangiato Joey Chestnut in 10 minuti alla gara di Coney Island del 2021?", r: 76, m: 1000, u: "hot dog", x: "Il campione l'anno prima si era fermato a 75: ha migliorato il suo stesso record di uno." },
  // https://en.wikipedia.org/wiki/Nathan%27s_Hot_Dog_Eating_Contest · https://www.nbcnews.com/news/us-news/joey-chestnut-eats-76-hot-dogs-10-minutes-setting-new-n1273076
  { id: "iwlmpq", c: "cibo", v: 2, d: "Quanti chili pesava l'anguria più pesante mai coltivata, cresciuta in Tennessee nel 2013?", r: 159, m: 3000, u: "chili", x: "Per la botanica l'anguria è una specie di bacca, anche se gigante e con la buccia spessa." },
  // https://en.wikipedia.org/wiki/Watermelon · http://www.guinnessworldrecords.com/world-records/heaviest-watermelon
  { id: "18qkrtm", c: "cibo", v: 2, d: "Circa quanti anni fa si faceva già il vino in Georgia, secondo le tracce più vecchie conosciute?", r: 8000, m: 150000, u: "anni", x: "Su una delle giare c'erano segni che forse raffiguravano grappoli d'uva." },
  // https://en.wikipedia.org/wiki/History_of_wine · https://archaeology.org/news/2017/11/13/171113-georgia-oldest-wine/
  { id: "9gu3b", c: "spettacolo", v: 3, d: "Quante macchie nere sono state disegnate in tutto nel cartone «La carica dei 101» del 1961?", r: 6469952, m: 100000000, u: "macchie", x: "Pongo ne porta 72 sul mantello e Perdita 68." },
  // https://d23.com/?p=16777 · https://cartoonresearch.com/?p=85620
  { id: "hq3yrd", c: "spettacolo", v: 3, d: "Quanti peli ha il mostro Sulley di «Monsters & Co.»?", r: 2320413, m: 15000000, u: "peli", x: "Per il film servì un'intera «fattoria» di 3.500 processori." },
  // https://en.wikipedia.org/wiki/Monsters,_Inc. · https://theweek.com/articles/474500/brave-pixars-other-incredibly-detailoriented-movies-by-numbers
  { id: "15x54sd", c: "spettacolo", v: 2, d: "Quanti fili di capelli, creati al computer, ha Elsa nel film «Frozen»?", r: 420000, m: 5000000, u: "capelli", x: "Gli effetti speciali crearono anche 2.000 fiocchi di neve tutti diversi." },
  // https://en.wikipedia.org/wiki/Frozen_(2013_film) · https://www.motionpictures.org/2013/11/a-tale-of-two-sisters-meet-the-creators-of-walt-disney-animation-studios-frozen/
  { id: "1r7tr8s", c: "spettacolo", v: 3, d: "Quanti palloncini servirono nel film «Up» per far decollare la casa di Carl?", r: 20622, m: 250000, u: "palloncini", x: "Per farla volare davvero ne servirebbero oltre venti milioni, calcolò un tecnico." },
  // https://en.wikipedia.org/wiki/Up_(2009_film) · https://theweek.com/articles/474500/brave-pixars-other-incredibly-detailoriented-movies-by-numbers
  { id: "14jpzwt", c: "spettacolo", v: 2, d: "Quante registrazioni di voce sovrapposte servirono per la parte «operistica» di «Bohemian Rhapsody»?", r: 180, m: 1000, u: "registrazioni", x: "Per registrare tutto il brano ci vollero tre settimane." },
  // https://en.wikipedia.org/wiki/Bohemian_Rhapsody · https://www.mentalfloss.com/entertainment/music/10-operatic-facts-about-bohemian-rhapsody
  { id: "1lrfgf5", c: "spettacolo", v: 1, d: "Quante ore di lavoro dei computer servirono per fare «Toy Story», il primo film tutto al computer?", r: 800000, m: 15000000, u: "ore", x: "I computer riuscivano a completare meno di 30 secondi di film al giorno." },
  // https://en.wikipedia.org/wiki/Toy_Story · https://www.encyclopedia.com/history/culture-magazines/toy-story
  { id: "1ww0mgp", c: "spettacolo", v: 3, d: "Quante mele è alta Hello Kitty, secondo la sua scheda ufficiale?", r: 5, m: 50, u: "mele", x: "E pesa quanto tre mele." },
  // https://en.wikipedia.org/wiki/Hello_Kitty · https://corporate.sanrio.co.jp/en/business-info/brands/hello_kity/
  { id: "ewfcwn", c: "spettacolo", v: 2, d: "Quanti premi Oscar ha ricevuto in tutto Walt Disney, compresi quelli onorari?", r: 26, m: 500, u: "Oscar", x: "Nessuno ne ha vinti più di lui, ed è stato candidato ben 59 volte." },
  // https://en.wikipedia.org/wiki/Walt_Disney · https://www.cbsnews.com/news/who-has-the-most-oscars
  { id: "1qs9w53", c: "spettacolo", v: 3, d: "Quante volte Pavarotti fu richiamato in scena dagli applausi a Berlino nel 1988, dopo «L'elisir d'amore»?", r: 165, m: 3000, u: "chiamate", x: "Gli applausi durarono 1 ora e 7 minuti." },
  // https://www.guinnessworldrecords.com/world-records/69661-most-curtain-calls · https://en.wikipedia.org/wiki/Luciano_Pavarotti
  { id: "3u9yjt", c: "record", v: 3, d: "Quante ore intere durò il bacio senza pause di una coppia thailandese a Pattaya, nel febbraio 2013?", r: 58, m: 750, u: "ore", x: "Il Guinness ha poi chiuso questa categoria: era diventata troppo pericolosa." },
  // https://www.nbcnews.com/news/photo/smooooooooooch-thai-couple-kisses-58-hours-sets-new-world-record-flna1c8380649 · https://www.guinnessworldrecords.com/news/2023/7/why-did-we-deactivate-the-longest-kiss-world-record-754853
  { id: "1thif89", c: "record", v: 2, d: "Quanti centimetri misurava il baffo più lungo del mondo, quello dell'indiano Ram Singh Chauhan, nel 2010?", r: 429, m: 10000, u: "cm", x: "Lo hanno misurato a Roma, sul set di un programma tv italiano dedicato ai record." },
  // https://kids.guinnessworldrecords.com/news/2019/9/10-of-the-worlds-biggest-hair-records-589939 · https://www.ibtimes.com/worlds-largest-mustache-ram-singh-chauhan-hasnt-cut-his-14-foot-long-stache-32-years-photos-1449602
  { id: "y4jj7p", c: "record", v: 1, d: "Quante tessere del domino sono cadute nel record del Domino Day 2009, a Leeuwarden, nei Paesi Bassi?", r: 4491863, m: 100000000, u: "tessere", x: "In 89 costruttori ne avevano montate circa 4,8 milioni." },
  // https://www.guinnessworldrecords.com/world-records/most-dominoes-toppled-by-a-group · https://en.wikipedia.org/wiki/Domino_Day
  { id: "1tlcnvm", c: "record", v: 3, d: "Quanti hula hoop riuscì a far girare insieme intorno al corpo Marawa Ibrahim nel suo record del 2015?", r: 200, m: 2500, u: "hula hoop", x: "Era la quarta volta che batteva questo record." },
  // https://www.guinnessworldrecords.com/world-records/23744-most-hula-hoops-spun-simultaneously · https://en.wikipedia.org/wiki/Marawa_Ibrahim
  { id: "un7zfz", c: "corpo", v: 1, d: "Di quanti millimetri riesce ad allungare la pelle della pancia l'inglese Garry Turner, record del mondo?", r: 158, m: 4000, u: "mm", x: "La sua pelle è così elastica per una rara condizione, la sindrome di Ehlers-Danlos." },
  // https://en.wikipedia.org/wiki/Garry_Turner · https://www.guinnessworldrecords.com/news/2024/8/long-unclaimed-iconic-human-body-records-wed-love-someone-to-break
  { id: "1cqkvcq", c: "record", v: 1, d: "Quante persone formavano la fila di conga più lunga della storia, a Miami nel 1988?", r: 119986, m: 6000000, u: "persone", x: "Ballarono durante la Calle Ocho, la grande festa del quartiere cubano di Miami." },
  // https://www.guinnessworldrecords.com/world-records/69605-longest-conga-line · https://en.wikipedia.org/wiki/Calle_Ocho_Festival
  { id: "90q2x3", c: "record", v: 2, d: "Quanti chilometri camminò all'indietro, circa, l'americano Plennie Wingo tra il 1931 e il 1932?", r: 12875, m: 300000, u: "km", x: "Si dice che consumò 13 paia di scarpe e che usasse occhiali con specchietto per vedere dietro." },
  // https://www.guinnessworldrecords.com/world-records/64745-longest-journey-walking-backwards · https://en.wikipedia.org/wiki/Plennie_L._Wingo
  { id: "9anys8", c: "record", v: 3, d: "Quante magliette indossò tutte insieme il canadese Ted Hastings per il suo record del 2019?", r: 260, m: 1000, u: "magliette", x: "Lo fece per raccogliere fondi per la scuola dei suoi figli." },
  // http://www.guinnessworldrecords.com/world-records/most-t-shirts-worn-at-once · https://www.upi.com/Ontario-man-puts-on-260-shirts-for-Guinness-World-Record/8391550764295/
  { id: "1wqrjq2", c: "record", v: 2, d: "Quanti bastoncini cinesi (chopsticks) è riuscito a infilare nella barba l'americano Joel Strasser nel record del 2019?", r: 520, m: 2000, u: "bastoncini", x: "Ha anche un record con 3.500 stuzzicadenti nella barba." },
  // http://www.guinnessworldrecords.com/news/2025/12/all-the-wild-things-one-man-has-put-in-his-beard-to-break-world-records · https://www.denofgeek.com/?p=1014513
  { id: "1g30e56", c: "scienza", v: 2, d: "Quante gocce di pece sono cadute, dal 1927 al 2014, nel più lungo esperimento di laboratorio del mondo, in Australia?", r: 9, m: 100, u: "gocce", x: "Ne sta già formando una decima, dal 2014." },
  // https://en.wikipedia.org/wiki/Pitch_drop_experiment · https://smp.uq.edu.au/content/pitch-drop-experiment
  { id: "uk8f07", c: "scienza", v: 3, d: "Quanti prototipi costruì James Dyson in cinque anni prima di arrivare al suo primo aspirapolvere senza sacco?", r: 5127, m: 50000, u: "prototipi", x: "Il primo modello, il G-Force, uscì nel 1983." },
  // https://en.wikipedia.org/wiki/James_Dyson · https://en.ara.cat/business/more-than-5-000-prototypes-the-price-dyson-paid-to-create-the-bagless-vacuum-cleaner_1_5595613.html
  { id: "1cxqdb7", c: "scienza", v: 3, d: "Quante cifre di pi greco ha recitato a memoria, bendato, Rajveer Meena nel 2015, record Guinness?", r: 70000, m: 500000, u: "cifre", x: "Per recitarle ci mise 9 ore e 27 minuti." },
  // http://www.guinnessworldrecords.com/world-records/most-pi-places-memorised · https://en.wikipedia.org/wiki/Piphilology
  { id: "8sh5za", c: "spazio", v: 2, d: "Quanti giorni di fila restò nello spazio, sulla stazione Mir, Valeri Polyakov nel 1994-95, il record di sempre?", r: 437, m: 2500, u: "giorni", x: "Restò a bordo oltre 14 mesi, dall'8 gennaio 1994 al 22 marzo 1995." },
  // https://en.wikipedia.org/wiki/Valeri_Polyakov · https://www.esa.int/ESA_Multimedia/Images/2020/02/ESA_human_spaceflight_statistics
  { id: "3qepf1", c: "corpo", v: 1, d: "Quanti bicchieri ha tenuto in equilibrio su un bastoncino tenuto in bocca David Rush nel 2021, record Guinness?", r: 19, m: 75, u: "bicchieri", x: "Dovevano restare in piedi per più di 10 secondi." },
  // https://www.guinnessworldrecords.com/world-records/529541-most-glasses-balanced-on-a-stick-held-in-the-mouth · https://www.upi.com/Odd_News/2021/08/02/Guinness-World-Records-David-Rush-most-glasses-balanced-wooden-stick-mouth/8831627922824/
  { id: "tggetm", c: "arte", v: 2, d: "Quante volte, di fila, il tamburo suona lo stesso identico ritmo nel «Boléro» di Ravel?", r: 169, m: 1000, u: "volte", x: "Il pezzo dura circa un quarto d'ora e cresce piano piano, senza mai cambiare ritmo." },
  // https://en.wikipedia.org/wiki/Bol%C3%A9ro · https://www.tucsonsymphony.org/program-notes/ravel/bolero/
  { id: "1tgmutl", c: "arte", v: 2, d: "Quante donne conquistate da Don Giovanni elenca Leporello nell'aria del catalogo, nell'opera di Mozart?", r: 2065, m: 75000, u: "donne", x: "Solo in Spagna ne conta 1.003." },
  // https://en.wikipedia.org/wiki/Don_Giovanni · https://interlude.hk/little-list-don-giovanni-great-lover/
  { id: "1kfwgk5", c: "arte", v: 1, d: "Quanti «Do» acuti pieni cantò Pavarotti in una sola aria della «Figlia del reggimento»?", r: 9, m: 400, u: "Do acuti", x: "Dopo la serata al Metropolitan di New York nel 1972 lo chiamarono «il re dei Do»." },
  // https://en.wikipedia.org/wiki/Luciano_Pavarotti · https://www.classicfm.com/artists/luciano-pavarotti/pictures/pavarottis-greatest-moments-gallery-highlights/high-cs/
  { id: "9zemjj", c: "arte", v: 1, d: "Quante volte Elvis Presley rifece la canzone «Hound Dog» in studio nel 1956, finché non fu contento?", r: 31, m: 200, u: "registrazioni", x: "Alla fine scelse la numero 28 e disse: «Questa è quella giusta»." },
  // https://en.wikipedia.org/wiki/Hound_Dog_(song) · https://elvispresleymusic.com.au/pictures/1956-july-2.html
  { id: "1v0q44u", c: "arte", v: 1, d: "Quante sedute di posa, secondo il suo amico mercante Vollard, pretese Cézanne per fargli il ritratto del 1899?", r: 115, m: 400, u: "sedute", x: "Il ritratto restò incompiuto: sulla mano si vedono ancora due piccoli pezzi di tela nuda." },
  // https://en.wikipedia.org/wiki/Portrait_of_Ambroise_Vollard_(C%C3%A9zanne) · https://nationalartsprogram.org/node/22522
  { id: "d96g1x", c: "storia", v: 2, d: "Quanti marinai tornarono in Spagna a bordo della Victoria, l'unica nave a finire il primo giro del mondo di Magellano?", r: 18, m: 150, u: "marinai", x: "A bordo c'era anche il cronista Pigafetta, che raccontò il viaggio." },
  // https://en.wikipedia.org/wiki/Magellan%E2%80%93Elcano_circumnavigation · https://www.nationalgeographic.com/history/history-magazine/article/240-men-started-magellan-voyage-around-world-only-18-finished-it
  { id: "pxm3lr", c: "storia", v: 3, d: "Quanti corgi, come minimo, ha avuto in vita la regina Elisabetta II, dal 1952 fino alla morte?", r: 30, m: 150, u: "corgi", x: "Il primo, Susan, le fu regalato per i suoi 18 anni, nel 1944." },
  // https://en.wikipedia.org/wiki/Royal_corgis · https://www.countryfile.com/people/royals/queen-elizabeth-and-corgis-gallery
  { id: "1yc54kk", c: "storia", v: 2, d: "Quanti anni compiuti aveva Luigi XIV di Francia, il «Re Sole», quando diventò re alla morte di suo padre?", r: 4, m: 200, u: "anni", x: "Fu dichiarato maggiorenne solo nel 1651, quando di anni ne aveva 13." },
  // https://en.wikipedia.org/wiki/Louis_XIV · https://www.chateauversailles.fr/decouvrir/histoire/grands-personnages/louis-xiv
  { id: "e5vx16", c: "storia", v: 3, d: "Quanti elefanti sfilarono sul ponte di Brooklyn nel 1884, con il circo di Barnum?", r: 21, m: 1000, u: "elefanti", x: "Barnum voleva dimostrare che il ponte, aperto l'anno prima, era solido." },
  // https://en.wikipedia.org/wiki/Brooklyn_Bridge · https://laughingsquid.com/21-elephants-tested-brooklyn-bridge/
  { id: "axcyqz", c: "storia", v: 3, d: "Per quanti anni, in origine, la Torre Eiffel doveva restare in piedi prima di essere smontata?", r: 20, m: 400, u: "anni", x: "Si salvò perché serviva per la radiotelegrafia: diventò troppo utile." },
  // https://en.wikipedia.org/wiki/Eiffel_Tower · https://artsandculture.google.com/story/8-things-you-never-knew-about-the-eiffel-tower/1wUh9aeRGfNFJQ
  { id: "h6zx15", c: "storia", v: 2, d: "Quanti corvi, secondo la tradizione, devono sempre vivere alla Torre di Londra perché il regno non cada?", r: 6, m: 40, u: "corvi", x: "Di solito ne tengono qualcuno in più, di riserva." },
  // https://en.wikipedia.org/wiki/Ravens_of_the_Tower_of_London · https://www.historic-uk.com/HistoryMagazine/DestinationsUK/Tower-Ravens/
  { id: "1mdjcx9", c: "storia", v: 3, d: "Quanti bicchieri di Coca-Cola si vendevano in media al giorno nel primo anno, il 1886?", r: 9, m: 500, u: "bicchieri", x: "All'inizio un bicchiere costava cinque centesimi di dollaro." },
  // https://www.coca-colacompany.com/about-us/history/the-birth-of-a-refreshing-idea · https://www.ebsco.com/research-starters/history/pemberton-introduces-coca-cola
  { id: "tcjg2c", c: "corpo", v: 2, d: "Quante volte ha donato sangue e plasma l'australiano James Harrison, detto «l'uomo dal braccio d'oro»?", r: 1173, m: 7500, u: "volte", x: "Ha donato dai 18 agli 81 anni, e il suo plasma ha aiutato tantissimi neonati." },
  // https://www.lifeblood.com.au/news-and-stories/vital-reads/james-harrison-world-record-holder · https://www.nbcnews.com/news/world/prolific-blood-donor-saved-24-million-babies-dies-88-rcna194459
  { id: "nuuyqz", c: "corpo", v: 2, d: "Quante dita in tutto, tra mani e piedi, aveva il falegname indiano Devendra Suthar, record Guinness del 2014?", r: 28, m: 75, u: "dita", x: "Per lui le dita in più portano fortuna, ma quando lavora con seghe e martelli deve stare molto attento." },
  // https://www.guinnessworldrecords.com/world-records/most-fingers-and-toes-polydactylism-living-person · https://www.newsofbahrain.com/world/13593.html
  { id: "z1rjlw", c: "corpo", v: 2, d: "Quanti millimetri misurava il ciglio più lungo del mondo, quello della cinese You Jianxia nel 2021?", r: 205, m: 2000, u: "mm", x: "È un solo ciglio, sulla palpebra sinistra: nel 2016 misurava 124 mm, poi è cresciuto ancora." },
  // http://www.guinnessworldrecords.com/world-records/longest-eyelash · https://www.standardmedia.co.ke/business/entertainment/article/2001543629/meet-the-woman-with-the-worlds-longest-eyelash-at-205cm
  { id: "8q7sdm", c: "corpo", v: 2, d: "Per quanti minuti interi è rimasto in posizione di plank il ceco Josef Šálek nel suo record Guinness del 2023?", r: 578, m: 10000, u: "minuti", x: "Sono quasi 9 ore e 39 minuti: ha battuto il record precedente di 9 ore e 30 minuti." },
  // https://www.guinnessworldrecords.com/world-records/longest-time-in-an-abdominal-plank-position · https://uk.style.yahoo.com/watch-man-set-world-record-090300422.html
  { id: "983v48", c: "corpo", v: 2, d: "Quante maratone corse l'inglese Ben Smith nella sua impresa contro il bullismo, tra il 2015 e il 2016?", r: 401, m: 5000, u: "maratone", x: "Una al giorno: un infortunio lo fermò per qualche giorno, poi recuperò tutti i chilometri persi." },
  // https://athleticsweekly.com/?p=54164 · https://www.itv.com/news/2016-10-05/runner-on-last-of-his-401-marathons-in-401-days-challenge
  { id: "1q1nsxf", c: "corpo", v: 2, d: "Quanti millimetri misura dal ponte alla punta il naso più lungo mai misurato su una persona, quello di Mehmet Özyürek?", r: 88, m: 1000, u: "mm", x: "Misurato nel 2001, nel 2010 e nel 2021: in vent'anni non è cambiato di un millimetro." },
  // https://en.wikipedia.org/wiki/Mehmet_%C3%96zy%C3%BCrek · https://pubmed.ncbi.nlm.nih.gov/35994354/
  { id: "13lw61q", c: "corpo", v: 2, d: "Quanti tatuaggi aveva sul corpo Ötzi, l'uomo del ghiaccio trovato sulle Alpi, vissuto circa 5.000 anni fa?", r: 61, m: 300, u: "tatuaggi", x: "Sono righette e croci, soprattutto su schiena e gambe, vicino alle articolazioni." },
  // https://www.nationalgeographic.com/history/article/tzi-the-iceman-what-we-know-30-years-after-his-discovery · https://en.wikipedia.org/wiki/%C3%96tzi
  { id: "lbl5qc", c: "corpo", v: 3, d: "Per quante ore di fila ha abbracciato un albero la keniana Truphena Muthoni nel dicembre 2025, record Guinness?", r: 72, m: 750, u: "ore", x: "All'inizio del 2025 ne aveva fatte 48: un ghanese le soffiò il record con 50, e lei rispose così." },
  // https://www.guinnessworldrecords.com/world-records/118275-longest-time-to-hug-a-tree · https://www.the-star.co.ke/news/2026-01-26-guiness-recognises-truphenas-72-hour-record
  { id: "13emy7o", c: "corpo", v: 3, d: "Che numero di scarpe europeo portava, circa, Robert Wadlow, l'uomo più alto della storia?", r: 75, m: 500, u: "numero", x: "Secondo il sistema americano era un 37, contro il 12 di un uomo alto." },
  // https://en.wikipedia.org/wiki/Robert_Wadlow · https://www.guinnessworldrecords.com/world-records/largest-feet-ever
  { id: "539vby", c: "corpo", v: 2, d: "Quanti denti ha in bocca il malese Prathab Muniandy, record Guinness del 2023 per la bocca più piena?", r: 42, m: 150, u: "denti", x: "Un adulto di solito ne ha 32: lui se n'è accorto a un pranzo di famiglia nel 2021." },
  // https://www.guinnessworldrecords.com/world-records/most-teeth-in-a-mouth · https://www.thestar.com.my/news/nation/2026/03/18/malaysian-man-sets-guinness-world-record-for-most-teeth-in-mouth
  { id: "93x4su", c: "scienza", v: 3, d: "Quanti anni aveva Frank Epperson quando inventò per caso il ghiacciolo, lasciando fuori una bibita una notte d'inverno?", r: 11, m: 200, u: "anni", x: "Lo brevettò nel 1924, da adulto." },
  // https://en.wikipedia.org/wiki/Ice_pop · https://patents.google.com/patent/US1505592
  { id: "ugblp2", c: "scienza", v: 3, d: "In una stanza, quante persone servono perché sia più probabile che due di loro compiano gli anni lo stesso giorno?", r: 23, m: 400, u: "persone", x: "Con 70 persone la probabilità che due compiano gli anni insieme sale al 99,9%." },
  // https://en.wikipedia.org/wiki/Birthday_problem · https://math.hmc.edu/funfacts/?p=206
  { id: "1kawsf7", c: "animali", v: 2, d: "Quante vertebre ha nel collo una giraffa, il collo più lungo di tutti?", r: 7, m: 75, u: "vertebre", x: "Quante ne ha una persona: ogni osso della giraffa è però enorme." },
  // https://en.wikipedia.org/wiki/Cervical_vertebrae · https://www.nationalgeographic.com/science/article/how-giraffes-became-winners-by-a-neck
  { id: "1qs2av5", c: "natura", v: 1, d: "Quanti bulbi di fiori, circa, fioriscono ogni primavera nel parco di Keukenhof, in Olanda?", r: 7000000, m: 200000000, u: "bulbi", x: "Li piantano a mano 40 giardinieri, e il parco apre al pubblico soltanto per circa otto settimane." },
  // https://en.wikipedia.org/wiki/Keukenhof · https://keukenhof.nl/en/about-keukenhof/
  { id: "jongnv", c: "arte", v: 2, d: "Quanti anni aveva Mozart quando scrisse la sua prima sinfonia?", r: 8, m: 75, u: "anni", x: "La scrisse a Londra, nel 1764, durante una lunga tournée europea con la famiglia." },
  // https://en.wikipedia.org/wiki/Symphony_No._1_(Mozart) · https://www.lso.co.uk/news-and-stories/composer-guide/wolfgang-amadeus-mozart/
  { id: "1ftyxyy", c: "animali", v: 2, d: "A quanti metri di profondità si è immerso il pinguino imperatore, l'uccello che è sceso più in fondo di tutti?", r: 564, m: 15000, u: "metri", x: "Per un'immersione così profonda i pinguini imperatori possono restare sott'acqua oltre 20 minuti." },
  // https://www.guinnessworldrecords.com/world-records/deepest-dive-by-a-bird · https://en.wikipedia.org/wiki/Emperor_penguin
  { id: "11gg1ae", c: "animali", v: 2, d: "Quanti anni visse Bluey, il cane australiano considerato il più longevo mai verificato (anni compiuti)?", r: 29, m: 50, u: "anni", x: "Si dice che abbia lavorato circa 20 anni tra mucche e pecore." },
  // https://en.wikipedia.org/wiki/Bluey_(long-lived_dog) · https://www.sbs.com.au/news/article/bobi-lost-his-oldest-dog-ever-title-that-gives-a-chance-to-bluey-an-australian-cattle-dog/doro254b0
  { id: "1eow6u0", c: "record", v: 1, d: "Quante lettere ha l'alfabeto rotokas, usato in Papua Nuova Guinea e considerato il più corto del mondo?", r: 12, m: 150, u: "lettere", x: "Sono tutte lettere del nostro alfabeto, senza accenti: A, E, G, I, K, O, P, R, S, T, U e V." },
  // https://en.wikipedia.org/wiki/Rotokas_alphabet · https://onzetaal.nl/educatie/ik-zit-op-de/basisschool/taalrecords-waar-je-mond-van-openvalt/het-langste-en-kortste-alfabet
  { id: "hkslgh", c: "scienza", v: 2, d: "Quanti anni aveva Chester Greenwood quando inventò i paraorecchie, mentre pattinava sul ghiaccio nel Maine?", r: 15, m: 50, u: "anni", x: "Ottenne il brevetto a 18 anni e la sua fabbrica ne produsse a migliaia." },
  // https://en.wikipedia.org/wiki/Chester_Greenwood · https://lemelson.mit.edu/resources/chester-greenwood
  { id: "13d8o62", c: "natura", v: 3, d: "Quanti chili d'acqua pesa, circa, una nuvola cumulo grande come un cubo di un chilometro per lato?", r: 500000, m: 5000000, u: "chili", x: "Resta in aria perché le gocce sono minuscole e leggerissime, sostenute dall'aria che sale." },
  // https://www.usgs.gov/water-science-school/science/how-much-does-a-cloud-weigh · https://www.globe.gov/explore-science/scientists-blog/archived-posts/sciblog/index.html_p=121.html
  { id: "91ssgo", c: "corpo", v: 1, d: "Quanti watt consuma, circa, il cervello umano?", r: 20, m: 300, u: "watt", x: "Pesa il 2% del corpo ma usa circa un quinto dell'energia che consumiamo." },
  // https://pmc.ncbi.nlm.nih.gov/articles/PMC2816633 · https://www.scientificamerican.com/article/could-brain-inspired-computers-run-on-the-same-amount-of-power-as-a-human-brain/
  { id: "jxv6on", c: "corpo", v: 2, d: "Quanti peli (follicoli) ha in tutto il corpo di una persona, circa?", r: 5000000, m: 40000000, u: "peli", x: "I follicoli si formano già prima della nascita, quando il corpo è ancora quello di un feto." },
  // https://my.clevelandclinic.org/health/body/body-hair · https://healthline.com/health/how-many-hairs-on-a-human-head
  { id: "wqjj7m", c: "animali", v: 2, d: "Quanti anni è vissuto Cookie, il cacatoo dello zoo di Brookfield, vicino a Chicago, famoso per la sua lunga vita?", r: 83, m: 250, u: "anni", x: "Aveva un anno quando arrivò allo zoo, nel 1934: era l'ultimo animale rimasto di quando aprì." },
  // https://en.wikipedia.org/wiki/Cookie_(cockatoo) · https://abc7chicago.com/post/cookie-an-83-year-old-cockatoo-at-brookfield-zoo-has-died/1489870/
  { id: "19cy5p5", c: "calcio", v: 3, d: "Quanti gol ha segnato da solo Archie Thompson in una sola partita internazionale, Australia-Samoa Americane del 2001?", r: 13, m: 75, u: "gol", x: "L'Australia vinse 31-0: è la vittoria più larga della storia delle nazionali." },
  // https://en.wikipedia.org/wiki/Australia_31%E2%80%930_American_Samoa · https://inside.fifa.com/en/news/the-story-behind-an-unlikely-world-record
  { id: "1hxjqfi", c: "spettacolo", v: 2, d: "Quanti anni aveva Tatum O'Neal quando vinse l'Oscar come miglior attrice non protagonista per «Paper Moon»?", r: 10, m: 200, u: "anni", x: "È ancora la più giovane persona ad aver vinto un Oscar competitivo, in gara con le adulte." },
  // https://en.wikipedia.org/wiki/Tatum_O%27Neal · https://www.guinnessworldrecords.com/world-records/69827-youngest-oscar-winner-for-best-supporting-actress
  { id: "3tozpy", c: "spazio", v: 3, d: "Quante persone in tutto hanno camminato sulla Luna?", r: 12, m: 150, u: "persone", x: "Sono state due per ogni missione di sbarco, tra il 1969 e il 1972; la terza restava in orbita." },
  // https://en.wikipedia.org/wiki/List_of_Apollo_astronauts · https://www.space.com/how-many-people-have-walked-on-the-moon
  { id: "1srr0zh", c: "record", v: 2, d: "Quanti centimetri era alto Robert Wadlow, l'uomo più alto di cui si hanno prove sicure, misurato nel 1940?", r: 272, m: 750, u: "cm", x: "Fu misurato il 27 giugno 1940: più alto di lui non è mai stato misurato nessuno con prove sicure." },
  // https://en.wikipedia.org/wiki/Robert_Wadlow · https://www.guinnessworldrecords.com/world-records/tallest-man-ever
  { id: "146duo3", c: "spazio", v: 1, d: "Quanti anni aveva John Glenn quando tornò nello spazio con lo Space Shuttle, nel 1998?", r: 77, m: 200, u: "anni", x: "Il suo primo volo, il primo di un americano in orbita, era stato più di 36 anni prima." },
  // https://en.wikipedia.org/wiki/John_Glenn · https://www.nasa.gov/people/john-glenn/
  { id: "1ps657l", c: "animali", v: 2, d: "Quanti volt di scossa può dare al massimo l'anguilla elettrica Electrophorus voltai, la più elettrica che si conosca?", r: 860, m: 20000, u: "volt", x: "Il suo nome onora Alessandro Volta, che inventò la pila." },
  // https://en.wikipedia.org/wiki/Electric_eel · https://sciences.ucf.edu/news/?p=25194
  { id: "19hhek9", c: "animali", v: 2, d: "Di quanti gradi circa può ruotare la testa un gufo, guardando da una spalla fin quasi all'altra?", r: 270, m: 1000, u: "gradi", x: "Ha gli occhi fissi nel cranio: non potendoli muovere, muove tutta la testa." },
  // https://en.wikipedia.org/wiki/Owl · https://www.nationalgeographic.com/animals/article/how-owls-twist-heads-almost-360-degrees
  { id: "oxofez", c: "animali", v: 1, d: "Quanti denti ha in bocca, circa, uno squalo bianco adulto?", r: 300, m: 4000, u: "denti", x: "Sono a punta e seghettati, e quando uno si stacca ne cresce subito un altro." },
  // https://en.wikipedia.org/wiki/Great_white_shark · https://www.nationalgeographic.com/animals/fish/facts/great-white-shark
  { id: "8vi39l", c: "sport", v: 1, d: "Quanti anni aveva Nadia Comăneci quando ottenne il primo 10 della storia nella ginnastica olimpica, nel 1976?", r: 14, m: 50, u: "anni", x: "Il tabellone non poteva scrivere 10,00 e mostrò 1,00: nessuno aveva previsto un punteggio perfetto." },
  // https://en.wikipedia.org/wiki/Nadia_Com%C4%83neci · https://www.history.com/this-day-in-history/nadia-comaneci-first-perfect-10-gymnastics-montreal-olympics
  { id: "1os02sn", c: "spettacolo", v: 3, d: "Quanti cani labrador diversi hanno recitato la parte di Marley nel film «Io & Marley»?", r: 22, m: 150, u: "cani", x: "Il film racconta 14 anni di vita del cane, da cucciolo a vecchio: per questo ne servivano tanti." },
  // https://en.wikipedia.org/wiki/Marley_%26_Me_(film) · https://www.ajc.com/entertainment/movies/jennifer-aniston-owen-wilson-and-clyde/9seJlQoP4Q3W2lRyF3QUbP
  { id: "gwq3mb", c: "spazio", v: 2, d: "L'elicottero Ingenuity doveva fare al massimo 5 voli su Marte: quanti ne ha fatti davvero?", r: 72, m: 3000, u: "voli", x: "Doveva durare 30 giorni: ha volato per quasi tre anni." },
  // https://en.wikipedia.org/wiki/Ingenuity_(helicopter) · https://science.nasa.gov/mission/mars-2020-perseverance/ingenuity-mars-helicopter/
  { id: "vofn6o", c: "spettacolo", v: 1, d: "Quanti giri di fila (fouettés) fa la ballerina nel celebre assolo del Cigno Nero ne «Il lago dei cigni»?", r: 32, m: 75, u: "giri", x: "La prima a farli fu Pierina Legnani nel 1893, nel balletto «Cenerentola»." },
  // https://simple.wikipedia.org/wiki/32_fouett%C3%A9s_en_tournant · https://www.brb.org.uk/stories/exploring-ballets-hardest-moves-the-32-fouettés-from-swan-lake
  { id: "1v77jp6", c: "spazio", v: 2, d: "Quante palline da golf ha colpito l'astronauta Alan Shepard sulla Luna, durante la missione Apollo 14 del 1971?", r: 2, m: 75, u: "palline", x: "La seconda, disse, andò «per miglia e miglia»: in realtà fece molta meno strada." },
  // https://en.wikipedia.org/wiki/Alan_Shepard · https://www.space.com/17465-apollo-14-facts.html
  { id: "17pxqeo", c: "animali", v: 3, d: "Per quanti mesi ha vegliato le sue uova una femmina di polpo di profondità osservata dai ricercatori nel Pacifico?", r: 53, m: 150, u: "mesi", x: "Stava a circa 1.400 metri sott'acqua, a circa 3 gradi: il freddo rallenta tutto, anche lo sviluppo dei piccoli." },
  // https://en.wikipedia.org/wiki/Graneledone_boreopacifica · https://www.nationalgeographic.com/science/article/octopus-cares-for-her-eggs-for-53-months-then-dies
  { id: "17l69w2", c: "corpo", v: 3, d: "Secondo i registri di un monastero russo del 1700, quanti figli avrebbe avuto la madre più prolifica di sempre?", r: 69, m: 300, u: "figli", x: "Secondo il racconto i parti furono 27: 16 volte gemelli, 7 volte tre gemelli e 4 volte quattro. Ma è un record tramandato, mai verificato." },
  // https://en.wikipedia.org/wiki/Valentina_Vassilyeva · https://www.guinnessworldrecords.com/world-records/most-prolific-mother-ever
  { id: "10ylxvy", c: "cibo", v: 2, d: "Circa quanti anni fa fu cucinata in Cina la ciotola di noodles più antica mai trovata?", r: 4000, m: 100000, u: "anni", x: "La ciotola era capovolta e sigillata, sepolta sotto circa tre metri di sedimenti." },
  // https://www.nationalgeographic.com/history/article/4-000-year-old-noodles-found-in-china · https://www.guinnessworldrecords.com/world-records/oldest-bowl-of-noodles
  { id: "b80jrk", c: "animali", v: 1, d: "A quanti metri di profondità è sceso lo zifio di Cuvier, la balena che si immerge più giù di tutte, nel suo record?", r: 2992, m: 15000, u: "metri", x: "Nello stesso studio l'immersione più lunga è durata 137 minuti e mezzo, senza risalire a respirare." },
  // https://en.wikipedia.org/wiki/Cuvier%27s_beaked_whale · https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0092633
  { id: "vb20fs", c: "record", v: 3, d: "Per quanti anni di fila ha avuto il singhiozzo Charles Osborne, agricoltore americano, record Guinness (1922-1990)?", r: 68, m: 400, u: "anni", x: "Si stima che abbia fatto oltre 430 milioni di singhiozzi in tutta la vita." },
  // https://en.wikipedia.org/wiki/Charles_Osborne_(hiccups) · https://www.guinnessworldrecords.com/news/2023/7/extreme-measures-person-with-68-year-attack-of-hiccups-took-to-try-and-stop-them-754877
  { id: "vdbbky", c: "spazio", v: 1, d: "Quante galassie, circa, si vedono in un minuscolo pezzo di cielo ripreso da Hubble, il «Campo Ultra Profondo»?", r: 10000, m: 300000, u: "galassie", x: "Quel pezzetto di cielo è largo appena un decimo del diametro della Luna piena." },
  // https://svs.gsfc.nasa.gov/30946 · https://www.esa.int/ESA_Multimedia/Images/2006/09/The_Hubble_ultra-deep_field
  { id: "296ntd", c: "spazio", v: 3, d: "Due astronauti partirono nel 2024 per restare nello spazio circa 8 giorni: dopo quanti giorni sono tornati?", r: 286, m: 3000, u: "giorni", x: "Suni Williams e Butch Wilmore: la loro navicella ebbe dei guasti e tornarono con un altro passaggio." },
  // https://www.cbsnews.com/news/crew-9-astronauts-return-earth · https://www.scientificamerican.com/article/after-286-days-in-space-nasa-astronauts-return-to-earth-with-a-splash/
  { id: "rb7jg0", c: "scienza", v: 2, d: "Quante mescolate a incastro (le due metà fatte scorrere insieme) servono per mescolare bene un mazzo da 52 carte?", r: 7, m: 300, u: "mescolate", x: "Mescolando solo a mazzetti, invece, ne servirebbero circa 2.500." },
  // https://en.wikipedia.org/wiki/Gilbert%E2%80%93Shannon%E2%80%93Reeds_model · https://math.hmc.edu/funfacts/seven-shuffles/
  { id: "dq721s", c: "animali", v: 2, d: "Quanti centimetri di diametro misura l'occhio di un calamaro gigante, uno dei più grandi occhi del mondo animale?", r: 27, m: 200, u: "centimetri", x: "La sola pupilla è larga 9 centimetri." },
  // https://en.wikipedia.org/wiki/Giant_squid · https://www.guinnessworldrecords.com/world-records/70673-largest-eye
  { id: "fsdyqq", c: "animali", v: 2, d: "Quanti secondi è rimasto in volo il pesce volante del record filmato in Giappone nel 2008?", r: 45, m: 2000, u: "secondi", x: "Il record precedente era di 42 secondi. Una planata normale copre invece circa 50 metri." },
  // https://en.wikipedia.org/wiki/Flying_fish · https://www.guinnessworldrecords.com/world-records/498196-longest-flight-by-a-flyingfish-duration
  { id: "nalsh0", c: "animali", v: 2, d: "Quante uova al giorno può deporre, circa, una regina delle api nel pieno della stagione?", r: 2000, m: 60000, u: "uova", x: "In un solo giorno può deporre più uova del suo stesso peso." },
  // https://en.wikipedia.org/wiki/Honey_bee · https://extension.psu.edu/an-introduction-to-queen-honey-bee-development
  { id: "15x9jz9", c: "animali", v: 3, d: "Quanti metri può arrivare a misurare in larghezza la ragnatela del ragno corteccia di Darwin sopra un fiume?", r: 25, m: 200, u: "metri", x: "È lunga quanto due autobus in fila: il ragno tesse le ragnatele più grandi tra quelle di un singolo ragno." },
  // https://en.wikipedia.org/wiki/Darwin%27s_bark_spider · https://www.nationalgeographic.com/animals/article/100917-darwins-bark-spider-new-species-spider-webs-madagascar-science-pictures-strongest
  { id: "m73dox", c: "natura", v: 2, d: "Quanti metri di neve, circa, caddero in un solo inverno sul Monte Baker, negli USA, record mondiale?", r: 29, m: 500, u: "metri", x: "Era l'inverno 1998-99; il record è stato controllato dall'ente meteo degli Stati Uniti." },
  // https://archive.seattletimes.com/archive/19990803/2975327/snowfall-breaks-record----mt-baker-topped-out-at-95-feet · https://www.mtbaker.us/snow-report/snowfall-statistics
  { id: "rl1jte", c: "animali", v: 2, d: "Quanti grammi pesava la femmina di wētā gigante che detiene il record di insetto adulto più pesante mai pesato?", r: 71, m: 2000, u: "grammi", x: "Era piena di uova: di solito questi grilloni pesano meno della metà." },
  // http://www.guinnessworldrecords.com/world-records/heaviest-insect · https://predatorfreenz.org/?p=9681
  { id: "5arvgu", c: "animali", v: 2, d: "Quanti centimetri è lungo, zampe stese, lo stecco del Borneo che nel 2008 era l'insetto più lungo del mondo?", r: 57, m: 300, u: "cm", x: "Un abitante lo regalò a uno studioso nel 1989, ma restò senza nome scientifico fino al 2008." },
  // https://en.wikipedia.org/wiki/Phobaeticus_chani · https://www.guinnessworldrecords.com/world-records/84831-longest-insect
  { id: "5f0ij3", c: "animali", v: 2, d: "Quanti centimetri era lunga Medusa, il pitone reticolato più lungo mai tenuto in cattività, misurato nel 2011?", r: 767, m: 5000, u: "centimetri", x: "Mangiava conigli, maiali e perfino cervi, ma solo un pasto ogni due settimane circa." },
  // https://www.guinnessworldrecords.com/world-records/longest-snake-ever-captivity · https://reptilesmagazine.com/reticulated-python-from-kansas-city-mo-is-worlds-longest-snake/
  { id: "o3c4je", c: "animali", v: 2, d: "Quanti km/h ha toccato, seguito da un aereo in Texas nel 2009, il pipistrello dalla coda libera, il più veloce?", r: 160, m: 6000, u: "km/h", x: "Di solito però vola molto più piano: in media circa 20 km/h." },
  // https://www.guinnessworldrecords.com/world-records/549644-fastest-bat · https://en.wikipedia.org/wiki/Mexican_free-tailed_bat
  { id: "ptffk4", c: "animali", v: 2, d: "Quanti chili pesava il pesce gatto gigante del Mekong catturato in Thailandia nel 2005, il più grosso mai registrato lì?", r: 293, m: 2500, u: "chili", x: "Era lungo 2,7 metri, grosso come un orso grizzly: una delle specie di pesci gatto più minacciate al mondo." },
  // https://news.mongabay.com/2005/06/646-pound-catfish-believed-to-be-worlds-largest-fish/ · https://www.nationalgeographic.com/news/2005/6/giant-catfish-may-be-worlds-largest-freshwater-fish/
  { id: "eqyd6m", c: "spettacolo", v: 2, d: "Quante volte si è sposata l'attrice Elizabeth Taylor, contando due volte le nozze con Richard Burton?", r: 8, m: 75, u: "matrimoni", x: "Ebbe sette mariti in tutto: con Richard Burton si sposò due volte." },
  // https://en.wikipedia.org/wiki/Elizabeth_Taylor · https://www.biography.com/actors/elizabeth-taylor
  { id: "e97hu", c: "cibo", v: 1, d: "Circa quanti litri di latte servono per fare un solo chilo di Pule, il formaggio d'asina serbo?", r: 25, m: 200, u: "litri", x: "È fatto per il 60% di latte d'asina e per il 40% di latte di capra." },
  // https://en.wikipedia.org/wiki/Pule_cheese · https://news.cgtn.com/news/2019-06-29/-Wonder-of-nature-Serbia-s-ultra-expensive-donkey-cheese-HUGzhL5i2k/index.html
  { id: "k6b4rb", c: "storia", v: 3, d: "Quanti giorni ebbe il mese di febbraio nel 1712 in Svezia, un anno davvero fuori dal comune?", r: 30, m: 50, u: "giorni", x: "La Svezia tornò al calendario giuliano aggiungendo un secondo giorno bisestile: nacque il 30 febbraio." },
  // https://en.wikipedia.org/wiki/30_February · https://www.timeanddate.com/date/february-30.html
  { id: "c7dp9h", c: "storia", v: 3, d: "Quanti anni ci mise il giapponese Shizo Kanakuri a finire la maratona olimpica di Stoccolma, iniziata nel 1912?", r: 54, m: 300, u: "anni", x: "Si era ritirato senza dirlo a nessuno: nel 1967 la TV svedese lo invitò a tagliare il traguardo e lui ce la fece." },
  // https://en.wikipedia.org/wiki/Shizo_Kanakuri · https://www.guinnessworldrecords.com/world-records/585341-longest-time-to-complete-a-marathon
  { id: "12ayuwz", c: "spettacolo", v: 2, d: "Quante comparse, circa, furono usate per la scena del funerale nel film «Gandhi» del 1982, record per un film?", r: 300000, m: 5000000, u: "comparse", x: "La scena dura appena due minuti e fu girata in una sola mattina con undici troupe di operatori." },
  // https://en.wikipedia.org/wiki/Gandhi_(film) · http://www.guinnessworldrecords.com/world-records/69811-most-film-extras
  { id: "1mgg8hj", c: "calcio", v: 3, d: "Quanti gol segnò l'AS Adema contro la SO l'Emyrne in una partita del 2002 in Madagascar, record mondiale?", r: 149, m: 3000, u: "gol", x: "Erano tutti autogol: la squadra avversaria perse apposta, per protesta contro l'arbitro di una partita precedente." },
  // https://en.wikipedia.org/wiki/AS_Adema_149%E2%80%930_SO_l%27Emyrne · http://www.guinnessworldrecords.com/world-records/110280-most-own-goals-scored-in-a-football-soccer-match-by-a-team
  { id: "u35c58", c: "record", v: 1, d: "Quante persone presero parte nel 2016 alla più grande battaglia di palle di neve all'aperto, a Saskatoon in Canada?", r: 7681, m: 200000, u: "persone", x: "Il record precedente era di Seattle, con 5.834 partecipanti." },
  // https://www.guinnessworldrecords.com/world-records/largest-snowball-fight · https://globalnews.ca/news/2610839/saskatoon-officially-sets-snowball-fight-record
  { id: "v7ibuv", c: "spettacolo", v: 3, d: "Quanti ciak fece fare Charlie Chaplin per rigirare la scena dell'incontro con la fioraia cieca in «Luci della città»?", r: 342, m: 10000, u: "ciak", x: "Guinness lo registra come il maggior numero di ripetizioni di una singola scena in un film." },
  // https://www.openculture.com/2013/11/charlie-chaplin-342-takes-city-lights.html · https://www.tcm.com/articles/374152/trivia-city-lights-trivia-and-fun-facts-about-city-lights
  { id: "1lcw63g", c: "cibo", v: 3, d: "Quanti chili pesava la zucca più pesante del mondo nel 2021, coltivata dall'italiano Stefano Cutrupi?", r: 1226, m: 20000, u: "chili", x: "Dopo la raccolta le zucche perdono peso: pesata di nuovo in Germania, ne aveva già persi circa 8,5 chili." },
  // https://www.guinnessworldrecords.com/news/2021/10/monster-pumpkin-heavier-than-a-small-car-breaks-world-record-680783 · https://hortidaily.com/article/9359456/the-largest-pumpkin-in-the-world-comes-from-italy-and-weighs-over-1200-kg
  { id: "1rpd31j", c: "cibo", v: 2, d: "Quanti grammi pesava il limone più pesante mai coltivato, cresciuto in Israele e misurato nel 2003?", r: 5265, m: 20000, u: "grammi", x: "Era alto 35 cm e largo 74 cm di circonferenza: batté il vecchio record del 1983, un limone da 3,88 kg." },
  // https://www.guinnessworldrecords.com/world-records/heaviest-lemon · https://www.freshplaza.com/article/9512423/israeli-farmer-grows-world-s-heaviest-lemon/
  { id: "8ui5mn", c: "natura", v: 3, d: "Quanti chilometri era lungo il fulmine più lungo mai misurato, comparso nel 2017 dal Texas verso Kansas City?", r: 829, m: 10000, u: "chilometri", x: "Nessuno se ne accorse sul momento: fu scoperto solo anni dopo, riguardando i dati dei satelliti." },
  // https://wmo.int/news/media-centre/wmo-certifies-megaflash-lightning-record-usa · https://www.dawn.com/news/1927939
  { id: "10zu9v5", c: "cibo", v: 2, d: "Quanti grammi pesava la fragola più pesante mai coltivata, cresciuta in Israele e pesata nel 2021?", r: 289, m: 2000, u: "grammi", x: "Era lunga circa 18 cm: nacque da più fragole fuse insieme e maturò piano per oltre 45 giorni in un periodo freddo." },
  // https://www.guinnessworldrecords.com/news/2022/2/worlds-heaviest-strawberry-grown-in-israel-breaks-record-692512 · https://www.fox5atlanta.com/news/worlds-heaviest-strawberry-officially-gets-title-from-guinness
  { id: "bflgl3", c: "record", v: 2, d: "Quanti cucchiai ha tenuto attaccati al corpo l'iraniano Abolfazl Saber Mokhtari nel suo record del 2025?", r: 96, m: 1500, u: "cucchiai", x: "Aveva già battuto il record due volte, nel 2021 e nel 2023: dice di riuscire ad attaccare alla pelle qualsiasi oggetto." },
  // http://www.guinnessworldrecords.com/news/2025/5/man-balances-96-spoons-on-body-to-break-own-record-i-can-stick-any-object-to-my-skin · https://www.geo.tv/latest/605731-iranian-man-breaks-his-own-guinness-record-by-balancing-96-spoons-on-body
  { id: "decs7a", c: "animali", v: 2, d: "Quanti centimetri misuravano da una punta all'altra le orecchie del coniglio Nipper's Geronimo, record del 2003?", r: 79, m: 600, u: "centimetri", x: "Era un coniglio ariete inglese, razza dalle orecchie lunghe e penzoloni; ogni orecchio era largo 18,4 cm nel punto più largo." },
  // https://www.guinnessworldrecords.com/world-records/longest-ears-on-a-rabbit · https://rexlondon.com/blog/record-breaking-easter-rabbits
  { id: "4mwh4p", c: "animali", v: 2, d: "In quanti secondi, circa, la tartaruga Bertie ha percorso poco più di 5 metri nel suo record del 2014?", r: 20, m: 400, u: "secondi", x: "Batté un record che resisteva dal 1977 (43,7 secondi): Bertie andava a circa 1 km all'ora." },
  // http://www.guinnessworldrecords.com/world-records/77951-fastest-tortoise · https://www.thenewsminute.com/article/meet-bertie-guinness-record-holder-fastest-tortoise-world-34255
  { id: "zxt3nc", c: "animali", v: 1, d: "Quanti centimetri, arrotondati, era alto Big Jake, il cavallo più alto del mondo, misurato nel 2010?", r: 210, m: 600, u: "centimetri", x: "Da puledro pesava già circa 110 kg, molto più di un cucciolo normale della sua razza, il belga." },
  // https://www.guinnessworldrecords.com/news/2018/01/on-this-day-in-2010-big-jake-the-worlds-tallest-horse-is-measured-510242 · https://en.wikipedia.org/wiki/Big_Jake_(horse)
  { id: "173veiy", c: "animali", v: 1, d: "Quanti centimetri, arrotondati, era alto fino alle spalle Zeus, il cane più alto mai misurato, un alano del 2011?", r: 112, m: 200, u: "centimetri", x: "Era dolcissimo con le persone, ma si spaventava facilmente: un gigante gentile." },
  // https://www.guinnessworldrecords.com/records/icons/zeus-the-tallest-dog · https://en.wikipedia.org/wiki/Zeus_(dog,_born_2008)
  { id: "6uzs1m", c: "record", v: 3, d: "Quanti giocattoli da bagno (paperelle, rane, tartarughe e castori) finirono in mare da una nave in tempesta nel 1992?", r: 28800, m: 400000, u: "giocattoli", x: "Hanno galleggiato per oltre 27.000 km, fino alla Scozia e alle Hawaii: gli scienziati li hanno usati per studiare le correnti." },
  // https://www.guinnessworldrecords.com/world-records/498037-most-bath-toys-lost-at-sea · https://en.wikipedia.org/wiki/Friendly_Floatees
  { id: "1do3h05", c: "animali", v: 1, d: "Quanti trucchi hanno fatto in un solo minuto i due border collie Wish e Halo nel record di dicembre 2020?", r: 28, m: 600, u: "trucchi", x: "Wish ha anche il record di strisciata di 5 metri più veloce per un cane: 2,175 secondi." },
  // https://www.guinnessworldrecords.com/news/2021/1/meet-the-talented-pups-who-achieved-the-most-tricks-in-a-minute-645720 · https://patch.com/california/lamesa/28-dog-tricks-1-minute-new-guinness-world-record-watch
  { id: "1yld8wh", c: "calcio", v: 2, d: "Quante partite di fila vinse al massimo l'Inter in Serie A, nel record tra 2006 e 2007?", r: 17, m: 200, u: "vittorie", x: "Fu la stagione in cui l'Inter perse una sola partita in tutto il campionato." },
  // https://sport.sky.it/calcio/serie-a/record-serie-a · https://en.wikipedia.org/wiki/Football_records_and_statistics_in_Italy
  { id: "u40rh7", c: "calcio", v: 2, d: "Quante partite perse il Benevento nel suo primo campionato di Serie A, 2017-18?", r: 29, m: 100, u: "sconfitte", x: "Su 38 giornate: è il record di sconfitte in un campionato di Serie A." },
  // https://sport.sky.it/calcio/serie-a/record-serie-a · https://en.wikipedia.org/wiki/Football_records_and_statistics_in_Italy
  { id: "ujyw6e", c: "calcio", v: 2, d: "Quanti gol segnò il Grande Torino nella Serie A 1947-48, record di sempre?", r: 125, m: 500, u: "gol", x: "Fu un campionato extralarge, con ben 21 squadre." },
  // https://sport.sky.it/calcio/serie-a/record-serie-a · https://en.wikipedia.org/wiki/Football_records_and_statistics_in_Italy
  { id: "ar6ewi", c: "calcio", v: 2, d: "Qual è il record di vittorie di fila in casa in Serie A, fatto dalla Juventus tra 2015 e 2017?", r: 33, m: 200, u: "vittorie", x: "In quel periodo strappare anche solo un punto allo Stadium era un'impresa." },
  // https://en.wikipedia.org/wiki/Football_records_and_statistics_in_Italy · https://www.calciomercato.com/notizie/dai-36-gol-di-higuain-alle-647-presenze-di-maldini-tutti-i-recor/751118
  { id: "14qo5dz", c: "calcio", v: 3, d: "Quanti cartellini rossi ha preso il difensore Paolo Montero in tutta la sua carriera in Serie A?", r: 16, m: 200, u: "rossi", x: "Li ha collezionati tra Atalanta e Juventus: è il record del campionato." },
  // https://www.guinnessworldrecords.com/world-records/478143-most-red-cards-received-by-a-player-in-serie-a · https://en.wikipedia.org/wiki/Football_records_and_statistics_in_Italy
  { id: "100d1x8", c: "calcio", v: 2, d: "Quanti pareggi fece il Mantova nella Serie A 1966-67, su 34 partite?", r: 22, m: 100, u: "pareggi", x: "Chiuse nono, pur avendo segnato meno gol di quanti ne aveva presi." },
  // https://sport.sky.it/calcio/serie-a/record-serie-a · https://rsssf.org/tablesi/ital67.html
  { id: "kqhheh", c: "calcio", v: 2, d: "Quanti autogol ha fatto in Serie A Riccardo Ferri, storico difensore dell'Inter?", r: 8, m: 100, u: "autogol", x: "Condivide il primato con Franco Baresi, che però giocò molte più partite." },
  // https://www.goal.com/it/notizie/riccardo-ferri-il-roccioso-stopper-di-inter-e-nazionale-con-il-record-di-autogoal-in-serie-a/6t61s4ijg7831egr7f0zok5yv · https://calciodangolo.com/classifica-giocatori-piu-autogol-storia-serie-a/
  { id: "1ew9czk", c: "calcio", v: 2, d: "Quanti gol segnò l'Italia nella sua vittoria contro l'Egitto alle Olimpiadi del 1928?", r: 11, m: 50, u: "gol", x: "Era la finale per il terzo posto ad Amsterdam, e l'Egitto ne fece comunque tre." },
  // https://en.wikipedia.org/wiki/Italy_national_football_team_records_and_statistics · https://rsssf.org/tableso/ol1928f.html
  { id: "w12dl2", c: "calcio", v: 2, d: "Quante presenze ha Gigi Buffon con la Nazionale italiana, in tutta la carriera?", r: 176, m: 1000, u: "presenze", x: "Le ha messe insieme in più di vent'anni, dal 1997 al 2018." },
  // https://figc.it/en/national-teams/news/buffon-appointed-as-national-team-delegation-head-1 · https://rsssf.org/miscellaneous/ital-recintlp.html
  { id: "13ozj4l", c: "calcio", v: 2, d: "Per quanti minuti di fila la Nazionale italiana non ha preso gol, nel record chiuso a Euro 2021?", r: 1168, m: 10000, u: "minuti", x: "Superò il vecchio primato di Dino Zoff, che risaliva agli anni Settanta." },
  // https://sport.sky.it/calcio/europei/2021/06/27/italia-austria-donnarumma-record-zoff-battuto · https://inside.fifa.com/news/five-factors-behind-italys-record-run
  { id: "p2348l", c: "calcio", v: 2, d: "Quanti gol ha segnato Silvio Piola in una sola partita di Serie A, il suo record nel 1933?", r: 6, m: 50, u: "gol", x: "Anche Omar Sívori riuscì nella stessa impresa, contro l'Inter nel 1961." },
  // https://en.wikipedia.org/wiki/Football_records_and_statistics_in_Italy · https://calciodangolo.com/top-11-principali-record-primati-curiosi-serie-a/
  { id: "10crms8", c: "calcio", v: 2, d: "Per quanti minuti di fila Sebastiano Rossi, portiere del Milan, non prese gol in Serie A nel 1993-94?", r: 929, m: 10000, u: "minuti", x: "Superò un record di Dino Zoff che resisteva da vent'anni." },
  // https://sport.sky.it/calcio/serie-a/serie-a-portieri-imbattibilita-minuti · https://www.ilpost.it/2016/03/12/record-serie-a/
  { id: "1mzs8h4", c: "calcio", v: 2, d: "Quanti rigori parò Samir Handanovic in una sola Serie A, con l'Udinese nel 2010-11?", r: 6, m: 100, u: "rigori", x: "In tutta la carriera in Serie A ne ha fermati più di venti, un record." },
  // https://sport.sky.it/calcio/serie-a/portieri-serie-a-rigori-parati · https://calciodangolo.com/top-11-principali-record-primati-curiosi-serie-a/
  { id: "egpxcr", c: "calcio", v: 3, d: "Quanti gol fece l'Australia alle Samoa Americane in una sola partita, nel 2001?", r: 31, m: 200, u: "gol", x: "Il tabellone dello stadio ne segnava addirittura uno in più: fu corretto dopo il riconteggio." },
  // https://en.wikipedia.org/wiki/Australia_31%E2%80%930_American_Samoa · https://inside.fifa.com/news/the-story-behind-an-unlikely-world-record
  { id: "wcl3mz", c: "calcio", v: 2, d: "Quanti gol segnò Oleg Salenko, russo, in una sola partita contro il Camerun ai Mondiali 1994?", r: 5, m: 50, u: "gol", x: "Nessuno ne ha mai fatti di più in una partita dei Mondiali." },
  // https://en.wikipedia.org/wiki/List_of_FIFA_World_Cup_records_and_statistics · https://www.guinnessworldrecords.com/world-records/81369-most-football-soccer-fifa-world-cup-goals-scored-in-a-single-match-by-an-indivi
  { id: "6mdxzo", c: "calcio", v: 3, d: "Quanti anni aveva il portiere egiziano El-Hadary quando giocò ai Mondiali 2018?", r: 45, m: 200, u: "anni", x: "È il giocatore più anziano mai sceso in campo ai Mondiali." },
  // https://en.wikipedia.org/wiki/List_of_FIFA_World_Cup_records_and_statistics · https://www.guinnessworldrecords.com/news/2026/6/the-fifa-world-cup-in-22-records-most-goals-most-wins-and-the-players-who-made-history
  { id: "bz4ssw", c: "calcio", v: 2, d: "Dopo circa quanti secondi Hakan Şükür segnò il gol più veloce della storia dei Mondiali, nel 2002?", r: 11, m: 200, u: "secondi", x: "Lo fece contro la Corea del Sud, padrona di casa, nella finale per il terzo posto." },
  // https://www.guinnessworldrecords.com/world-records/fastest-goal-in-a-football-soccer-fifa-world-cup-match · https://en.wikipedia.org/wiki/List_of_FIFA_World_Cup_records_and_statistics
  { id: "ub55za", c: "calcio", v: 2, d: "Dopo circa quanti secondi Makaay segnò il gol più veloce nella storia della Champions League?", r: 10, m: 200, u: "secondi", x: "Lo segnò col Bayern contro il Real Madrid, nel 2007." },
  // https://www.uefa.com/uefachampionsleague/news/0237-0e966468be2a-209986d8dffd-1000--fastest-champions-league-goals · https://www.guinnessworldrecords.com/world-records/fastest-champions-league-goal
  { id: "na0tto", c: "calcio", v: 2, d: "Quanti gol si videro in Borussia Dortmund-Legia Varsavia del 2016, record di gol in Champions?", r: 12, m: 50, u: "gol", x: "Il Legia, travolto, era persino passato in vantaggio per primo." },
  // https://www.uefa.com/uefachampionsleague/news/0260-1021cc6d9d98-cc85e1059147-1000--highest-scoring-champions-league-games/ · https://www.skysports.com/football/news/11945/10668271/borussia-dortmund-8-4-legia-warsaw-german-side-secure-record-win
  { id: "1bhyt3u", c: "calcio", v: 2, d: "Quanti gol segnò Cristiano Ronaldo nella sola Champions League 2013-14, record ancora in piedi?", r: 17, m: 200, u: "gol", x: "Vinse la classifica marcatori per il secondo anno di fila." },
  // https://www.uefa.com/uefachampionsleague/news/0252-0cdc68c5ee7f-854c7d82fcc8-1000--record-breaking-ronaldo-takes-scoring-honours · https://www.guinnessworldrecords.com/world-records/79341-most-goals-in-a-uefa-champions-league-season-by-an-individual
  { id: "a48z6z", c: "calcio", v: 3, d: "Fino all'estate 2026, quante finali di Coppa dei Campioni o Champions ha perso la Juventus?", r: 7, m: 100, u: "finali", x: "Nessun'altra squadra ne ha perse così tante." },
  // https://thescore.com/news/1311849 · https://en.wikipedia.org/wiki/List_of_UEFA_Champions_League_records_and_statistics
  { id: "10ygd7w", c: "calcio", v: 3, d: "Nel 2015 i bookmaker davano il Leicester campione d'Inghilterra a quanti contro 1?", r: 5000, m: 100000, u: "a 1", x: "Un solo allibratore, Coral, disse di averci rimesso circa 4 milioni di sterline." },
  // https://www.skysports.com/football/news/11712/10261535/premier-league-2015-16-how-the-odds-changed-as-leicester-claimed-the-title · https://www.euronews.com/2016/05/01/against-all-odds-leicester-city-create-biggest-ever-betting-shock
  { id: "1u995eh", c: "calcio", v: 3, d: "In Coppa di Scozia nel 1885, quanti gol rifilò l'Arbroath al Bon Accord in una sola partita?", r: 36, m: 200, u: "gol", x: "L'arbitro ne annullò pure alcuni, e poi disse di essersene pentito." },
  // https://en.wikipedia.org/wiki/Arbroath_36%E2%80%930_Bon_Accord · https://arbroathfc.co.uk/36-0
  { id: "16f8sta", c: "calcio", v: 3, d: "Quanti gol ha segnato Antonio Di Natale in Serie A, in tutta la carriera?", r: 209, m: 2000, u: "gol", x: "Fu capocannoniere della Serie A due anni di fila, nel 2010 e nel 2011, con l'Udinese." },
  // https://it.wikipedia.org/wiki/Classifica_dei_marcatori_della_Serie_A · https://rsssf.org/tablesi/italtops-allt.html
  { id: "10in8wu", c: "calcio", v: 2, d: "Quante partite di Serie A ha giocato in carriera l'attaccante Fabio Quagliarella?", r: 556, m: 2000, u: "partite", x: "Ha segnato 182 gol in Serie A." },
  // https://it.wikipedia.org/wiki/Classifica_dei_marcatori_della_Serie_A · https://rsssf.org/tablesi/italtops-allt.html
  { id: "1u0cdq8", c: "calcio", v: 3, d: "In Bundesliga, entrato dalla panchina, in quanti minuti circa Lewandowski segnò cinque gol nel 2015?", r: 9, m: 100, u: "minuti", x: "Il Bayern stava perdendo quando entrò, a inizio secondo tempo, contro il Wolfsburg." },
  // https://uefa.com/uefachampionsleague/news/0253-0d804e4ec27a-381de5b16e26-1000--five-for-bayern-s-lewandowski-records-reaction · https://en.wikipedia.org/wiki/Robert_Lewandowski
  { id: "1hkhiux", c: "calcio", v: 3, d: "Quanti gol furono segnati solo nei supplementari di Italia-Germania 4-3 del 1970?", r: 5, m: 30, u: "gol", x: "All'Azteca c'erano oltre 100.000 persone, e il gol decisivo lo segnò Gianni Rivera." },
  // https://inside.fifa.com/news/joy-and-pain-as-rivera-settles-game-of-the-century-2833346 · https://en.wikipedia.org/wiki/Italy_v_West_Germany_(1970_FIFA_World_Cup)
  { id: "pj8oks", c: "calcio", v: 2, d: "Quanti anni aveva il portiere Marco Ballotta nella sua ultima partita di Serie A?", r: 44, m: 150, u: "anni", x: "Era il 2008, con la Lazio: nessuno più vecchio di lui ha giocato in Serie A." },
  // https://sport.sky.it/calcio/serie-a/record-serie-a · https://en.wikipedia.org/wiki/Marco_Ballotta
  { id: "z7y03s", c: "calcio", v: 3, d: "Quanti gol ha segnato Alessandro Costacurta nelle sue 458 partite di Serie A col Milan?", r: 3, m: 100, u: "gol", x: "L'ultimo lo segnò su rigore, a 41 anni, contro l'Udinese." },
  // https://it.wikipedia.org/wiki/Alessandro_Costacurta · https://www.acmilan.com/it/club/legends/players/costacurta
  { id: "yxe84w", c: "calcio", v: 2, d: "Quanti gol subì il Crotone nella Serie A 2020-21, record negativo di sempre?", r: 92, m: 500, u: "gol", x: "Il record precedente era del Casale 1933-34, con uno in meno." },
  // https://sport.sky.it/calcio/serie-a/gol-subiti-serie-a-singola-stagione-classifica · https://en.wikipedia.org/wiki/2020%E2%80%9321_F.C._Crotone_season
  { id: "1mh9qx0", c: "calcio", v: 2, d: "Quanti cartellini rossi prese Gabriel Paletta col Milan nella sola Serie A 2016-17?", r: 5, m: 50, u: "rossi", x: "Eguagliò il primato di Luigi Apolloni, che resisteva dal 2001." },
  // https://www.guinnessworldrecords.com/world-records/478162-most-red-cards-received-in-a-single-serie-a-season · https://sport.sky.it/calcio/serie-a/record-serie-a
  { id: "iiny2g", c: "calcio", v: 2, d: "Quante ammonizioni ha preso Daniele Conti nella sua carriera in Serie A?", r: 140, m: 1000, u: "gialli", x: "È il figlio di Bruno Conti, e divide il primato con Giampiero Pinzi." },
  // https://it.wikipedia.org/wiki/Daniele_Conti · https://www.goal.com/it/notizie/un-amore-giallo-giampiero-pinzi-piu-ammonito-storia-serie-a/blt84f2d42e7c186728
  { id: "ux1pat", c: "calcio", v: 2, d: "Quante triplette ha segnato in Serie A lo svedese Gunnar Nordahl, record di sempre?", r: 17, m: 200, u: "triplette", x: "Le fece tutte con la maglia del Milan, e fu capocannoniere cinque volte." },
  // https://it.wikipedia.org/wiki/Gunnar_Nordahl · https://sport.sky.it/calcio/serie-a/giocatori-serie-a-triplette
  { id: "j23bwh", c: "calcio", v: 2, d: "Quante finali di Coppa dei Campioni o Champions ha giocato Paolo Maldini in carriera?", r: 8, m: 100, u: "finali", x: "Nella finale di Istanbul del 2005 segnò dopo meno di un minuto, e il Milan perse ai rigori." },
  // https://www.guinnessworldrecords.com/world-records/86089-most-appearances-in-a-european-cup-champions-league-football-soccer-final · https://en.wikipedia.org/wiki/Paolo_Maldini
  { id: "w618qc", c: "calcio", v: 3, d: "Quanti anni aveva l'egiziano Ezzeldin Bahader quando segnò su rigore il suo primo gol ufficiale nel 2020?", r: 74, m: 150, u: "anni", x: "Ha sei nipoti, ed è entrato nel Guinness dei primati." },
  // https://inside.fifa.com/news/how-the-world-s-oldest-footballer-realised-a-dream · https://en.wikipedia.org/wiki/Ezzeldin_Bahader
  { id: "18z7zlj", c: "calcio", v: 2, d: "In Croazia-Australia dei Mondiali 2006, quante volte l'arbitro mostrò il giallo al croato Simunic?", r: 3, m: 30, u: "gialli", x: "L'arbitro inglese si confuse e segnò uno di quei gialli a un giocatore australiano." },
  // https://en.wikipedia.org/wiki/Graham_Poll · https://en.wikipedia.org/wiki/Josip_%C5%A0imuni%C4%87
  { id: "tadrw8", c: "calcio", v: 2, d: "Circa quanti secondi dopo il primo gol Toni Kroos segnò il secondo, nel 7-1 al Brasile del 2014?", r: 69, m: 1000, u: "secondi", x: "Nessuno ha mai fatto una doppietta così veloce ai Mondiali." },
  // http://www.guinnessworldrecords.com/world-records/117307-shortest-time-to-score-two-goals-in-a-football-soccer-fifa-world-cup-match · https://inside.fifa.com/tournaments/mens/worldcup/2018russia/news/fri-april-6--wc-countdown-69-to-go-2936356
  { id: "6fyheg", c: "calcio", v: 2, d: "In circa quanti minuti l'ungherese Kiss, entrato dalla panchina, fece tripletta ai Mondiali 1982?", r: 7, m: 100, u: "minuti", x: "La partita finì 10-1 contro El Salvador." },
  // https://www.guinnessworldrecords.com/world-records/116339-fastest-hat-trick-in-a-football-soccer-fifa-world-cup-match · https://en.wikipedia.org/wiki/Hungary_10%E2%80%931_El_Salvador
  { id: "1f6xyd2", c: "calcio", v: 2, d: "In circa quanti secondi Sadio Mané segnò tre gol in Southampton-Aston Villa del 2015?", r: 176, m: 2000, u: "secondi", x: "Il vecchio record di Premier League era di Robbie Fowler e resisteva dal 1994." },
  // https://www.guinnessworldrecords.com/world-records/385454-fastest-hat-trick-in-a-football-soccer-english-premier-league-match · https://www.skysports.com/football/news/9852435/southamptons-sadio-mane-breaks-robbie-fowlers-record-with-fastest-ever-premier-league-hat-trick
  { id: "duiwi6", c: "calcio", v: 3, d: "Quante sconfitte di fila fece il Benevento all'inizio della Serie A 2017-18?", r: 14, m: 100, u: "sconfitte", x: "Il primo punto arrivò col Milan: gol di testa al 95' del portiere Brignoli." },
  // https://en.wikipedia.org/wiki/2017%E2%80%9318_Benevento_Calcio_season · https://calciodangolo.com/top-11-principali-record-primati-curiosi-serie-a/
  { id: "14kliko", c: "calcio", v: 3, d: "Quanti cartellini rossi ci furono in Portogallo-Olanda dei Mondiali 2006, la battaglia di Norimberga?", r: 4, m: 30, u: "rossi", x: "Con tutti quei cartellini fu un record per un torneo organizzato dalla FIFA." },
  // https://en.wikipedia.org/wiki/Battle_of_Nuremberg_(2006_FIFA_World_Cup) · https://www.espn.com/soccer/match/_/gameId/191969
  { id: "bs777j", c: "calcio", v: 2, d: "Quanti pareggi fece la Juventus di Conte nel 2011-12, l'anno dello scudetto senza sconfitte?", r: 15, m: 100, u: "pareggi", x: "In difesa fu un muro: appena 20 gol subiti in tutto il campionato." },
  // https://en.wikipedia.org/wiki/2011%E2%80%9312_Serie_A · https://rsssf.org/tablesi/ital2012.html
  { id: "pl86ge", c: "calcio", v: 3, d: "A Euro 2000, in semifinale con l'Italia, quanti rigori sbagliò l'Olanda, contando anche quelli in partita?", r: 5, m: 30, u: "rigori", x: "Toldo diventò l'eroe della serata e l'Italia volò in finale con la Francia." },
  // https://www.ilpost.it/flashes/olanda-italia-euro-2000/ · https://www.inter.it/it/notizie/2017-06-29-italia-olanda-2000-limpresa-di-francesco-toldo
  { id: "q60b90", c: "calcio", v: 2, d: "Quanti giocatori diversi segnarono per l'Italia ai Mondiali 2006?", r: 10, m: 30, u: "giocatori", x: "Nella lista ci finirono anche due difensori come Materazzi e Grosso." },
  // https://en.wikipedia.org/wiki/Italy_at_the_FIFA_World_Cup · https://www.laureus.com/world-sports-awards/2007/laureus-world-team-of-the-year/italy-men-s-football-team
  { id: "1h6ro5k", c: "calcio", v: 1, d: "Quanti punti fece l'Ancona nella sua disastrosa Serie A 2003-04, su 34 partite?", r: 13, m: 150, u: "punti", x: "Quella squadra incassò la bellezza di 70 gol." },
  // https://en.wikipedia.org/wiki/2003%E2%80%9304_Serie_A · https://rsssf.org/tablesi/ital04.html
  { id: "1b5sf32", c: "calcio", v: 2, d: "Di quanti punti l'Inter staccò la Roma, seconda, nella Serie A 2006-07?", r: 22, m: 100, u: "punti", x: "Quell'Inter segnò 80 gol e ne subì 34." },
  // https://en.wikipedia.org/wiki/2006%E2%80%9307_Serie_A · https://rsssf.org/tablesi/ital07.html
  { id: "qerg1e", c: "calcio", v: 3, d: "Quanti gol segnò l'Italia nelle tre partite del primo girone ai Mondiali 1982, poi vinti?", r: 2, m: 50, u: "gol", x: "Tre pareggi di fila: passò il turno solo per aver segnato più del Camerun." },
  // https://en.wikipedia.org/wiki/1982_FIFA_World_Cup_Group_1 · https://rsssf.org/tables/82full.html
  { id: "1p3e8v4", c: "calcio", v: 2, d: "Quante partite di fila senza sconfitte fece l'Italia di Mancini tra il 2018 e il 2021?", r: 37, m: 300, u: "partite", x: "A fermarla fu la Spagna, a Milano, con una doppietta di Ferran Torres." },
  // https://sport.sky.it/calcio/nazionale/imbattibilita-nazionali-record-classifica · https://en.wikipedia.org/wiki/Italy_national_football_team_records_and_statistics
  { id: "vr0cky", c: "calcio", v: 3, d: "Quanti gol su rigore ha segnato Francesco Totti in Serie A, record del campionato?", r: 71, m: 500, u: "gol", x: "Tutti con la maglia della Roma, dal 1993 al 2017." },
  // https://www.guinnessworldrecords.com/world-records/478189-most-successful-penalties-taken-by-a-player-in-serie-a · https://en.wikipedia.org/wiki/Football_records_and_statistics_in_Italy
  { id: "1pwpa7o", c: "calcio", v: 3, d: "Quanti anni aveva il camerunese Roger Milla quando segnò il suo ultimo gol ai Mondiali, nel 1994?", r: 42, m: 150, u: "anni", x: "Quattro anni prima, a Italia 90, di gol ne aveva già fatti quattro." },
  // https://theanalyst.com/articles/oldest-players-to-score-at-world-cup-fifa · https://en.wikipedia.org/wiki/List_of_FIFA_World_Cup_records_and_statistics
  { id: "1nc7v92", c: "calcio", v: 2, d: "Quanti anni aveva il nordirlandese Whiteside, il più giovane mai sceso in campo ai Mondiali, nel 1982?", r: 17, m: 50, u: "anni", x: "Tolse il primato nientemeno che a Pelé." },
  // https://en.wikipedia.org/wiki/Norman_Whiteside · https://www.guinnessworldrecords.com/news/2026/6/the-fifa-world-cup-in-22-records-most-goals-most-wins-and-the-players-who-made-history
  { id: "160z3ey", c: "calcio", v: 2, d: "Quanti gol si segnarono in tutto ai Mondiali 1954 in Svizzera, giocati in sole 26 partite?", r: 140, m: 750, u: "gol", x: "Il capocannoniere di quel Mondiale fu l'ungherese Kocsis." },
  // https://en.wikipedia.org/wiki/1954_FIFA_World_Cup · https://www.guinnessworldrecords.com/news/2026/6/the-fifa-world-cup-in-22-records-most-goals-most-wins-and-the-players-who-made-history
  { id: "kc3qib", c: "calcio", v: 2, d: "Quanti gol rifilò il Grande Torino all'Alessandria in una sola partita di Serie A nel 1948?", r: 10, m: 50, u: "gol", x: "È la vittoria con più scarto della Serie A: l'Alessandria non segnò mai." },
  // https://sport.sky.it/calcio/serie-a/record-serie-a · https://en.wikipedia.org/wiki/1947%E2%80%9348_Serie_A
  { id: "1v0f3za", c: "calcio", v: 3, d: "Quanti gol ha segnato Maradona con il Napoli in Serie A, in tutta la sua carriera?", r: 81, m: 1000, u: "gol", x: "Con lui il Napoli vinse il primo scudetto della sua storia." },
  // https://sport.sky.it/calcio/serie-a/napoli-classifica-marcatori-storia-serie-a · https://www.napolike.it/diego-armando-maradona-dio-calcio-regno-napoli
  { id: "mgrmvk", c: "calcio", v: 3, d: "Quanti gol ha segnato Francesco Totti in Serie A, sempre con la maglia della Roma?", r: 250, m: 2000, u: "gol", x: "È il secondo marcatore di sempre in Serie A, dietro a Silvio Piola." },
  // https://it.wikipedia.org/wiki/Francesco_Totti · https://www.asroma.com/en/news/43507/social-reaction-to-francesco-tottis-250th-serie-a-goal
  { id: "1ym68ji", c: "calcio", v: 2, d: "Quante partite di Serie A ha giocato Paolo Maldini, sempre con il Milan?", r: 647, m: 2000, u: "partite", x: "Ha giocato nel Milan dal 1984 al 2009, sempre e solo lì." },
  // https://it.wikipedia.org/wiki/Paolo_Maldini · https://rsssf.org/players/ital-seriea-matches.html
  { id: "1o6q6wt", c: "calcio", v: 2, d: "Quanti gol ha segnato Gigi Riva con la maglia della Nazionale italiana?", r: 35, m: 500, u: "gol", x: "È ancora il miglior marcatore azzurro di sempre." },
  // https://en.wikipedia.org/wiki/Gigi_Riva · https://www.ilpost.it/2023/10/18/record-gol-nazionale-gigi-riva/
  { id: "7ank45", c: "calcio", v: 2, d: "Quanti gol ha segnato in un solo Mondiale, nel 1958, il francese Just Fontaine?", r: 13, m: 100, u: "gol", x: "Li ha fatti in sole 6 partite e nessuno ha mai eguagliato questo record in una singola edizione." },
  // https://www.fifa.com/en/news/fontaine-s-record-13-goal-haul-2837513 · https://www.guinnessworldrecords.com/world-records/most-goals-in-a-single-football-(soccer)-fifa-world-cup
  { id: "11e90hn", c: "calcio", v: 2, d: "Quante partite ha giocato Javier Zanetti con la maglia dell'Inter, in tutto?", r: 858, m: 3000, u: "partite", x: "È il giocatore con più presenze nella storia dell'Inter." },
  // https://it.wikipedia.org/wiki/Javier_Zanetti · https://www.inter.it/it/club/hall-of-fame/javier-zanetti
  { id: "1m1h8tg", c: "calcio", v: 2, d: "Quanti gol ha segnato in tutto Miroslav Klose ai Mondiali?", r: 16, m: 200, u: "gol", x: "Ha segnato in quattro Mondiali diversi, e nel 2014 lo ha anche vinto." },
  // https://en.wikipedia.org/wiki/Miroslav_Klose · https://www.guinnessworldrecords.com/world-records/most-fifa-world-cup-finals-goals-by-a-football-(soccer)-player
  { id: "1ch252p", c: "calcio", v: 2, d: "Quanti punti fece la Juventus nel campionato 2013-14, record di Serie A?", r: 102, m: 300, u: "punti", x: "L'ultima partita di quel campionato fu un 3-0 al Cagliari." },
  // https://www.juventus.com/it/news/articoli/centodue · https://www.uefa.com/insideuefa/news/newsid=2106586.html
  { id: "1o8q96c", c: "calcio", v: 2, d: "Quanti gol ha segnato Roberto Baggio in Serie A, in tutta la carriera?", r: 205, m: 2000, u: "gol", x: "Li ha segnati con sei maglie diverse, da Fiorentina a Brescia." },
  // https://en.wikipedia.org/wiki/Roberto_Baggio · https://rsssf.org/tablesi/italtops-allt.html
  { id: "137vtl1", c: "calcio", v: 2, d: "Quante partite di Serie A ha giocato in tutta la carriera il portiere Gigi Buffon?", r: 657, m: 2000, u: "partite", x: "Le ha giocate con due sole squadre: Parma e Juventus." },
  // https://www.guinnessworldrecords.com/world-records/603855-most-appearances-in-the-italian-football-soccer-serie-a · https://en.wikipedia.org/wiki/Gianluigi_Buffon
  { id: "8udj3h", c: "calcio", v: 2, d: "Quanti gol segnò Gonzalo Higuaín nel campionato di Serie A 2015-16, con la maglia del Napoli?", r: 36, m: 200, u: "gol", x: "Ci arrivò con una tripletta all'ultima giornata." },
  // https://www.guinnessworldrecords.com/world-records/457514-most-football-soccer-serie-a-goals-scored-in-a-single-season-by-an-individual · https://global.espn.com/football/napoli/story/2872870/napolis-gonzalo-higuain-breaks-serie-a-goals-record-with-36-in-a-season
  { id: "vd6yri", c: "calcio", v: 3, d: "Per quante partite di Serie A consecutive il Milan non ha perso, tra il 1991 e il 1993?", r: 58, m: 500, u: "partite", x: "A fermarla fu il Parma, che vinse 1-0 a San Siro nel marzo 1993." },
  // https://www.guinnessworldrecords.com/world-records/772344-longest-football-soccer-unbeaten-streak-by-a-serie-a-team · https://calciodangolo.com/top-11-principali-record-primati-curiosi-serie-a/
  { id: "1l2xx7", c: "calcio", v: 2, d: "Quanti gol segnò Messi nel 2012, tra Barcellona e Argentina, record per un anno solare?", r: 91, m: 500, u: "gol", x: "Il record precedente era di Gerd Müller e resisteva dal 1972." },
  // https://www.guinnessworldrecords.com/world-records/106274-most-football-goals-scored-in-a-calendar-year · https://www.fcbarcelona.com/en/football/first-team/news/1670444/stat-of-the-day-91-messis-goals-in-a-calendar-year
  { id: "jeeg1r", c: "calcio", v: 2, d: "Quanti gol ha segnato Luca Toni in Serie A, in tutta la carriera?", r: 157, m: 1000, u: "gol", x: "Nella stagione 2005-06 ne fece 31 con la Fiorentina." },
  // https://it.wikipedia.org/wiki/Classifica_dei_marcatori_della_Serie_A · https://rsssf.org/tablesi/italtops-allt.html
  { id: "1dgmmtn", c: "calcio", v: 2, d: "Quanti gol ha segnato Gabriel Batistuta in Serie A, in tutta la carriera?", r: 184, m: 1000, u: "gol", x: "Li ha segnati in 318 partite." },
  // https://it.wikipedia.org/wiki/Classifica_dei_marcatori_della_Serie_A · https://rsssf.org/tablesi/italtops-allt.html
  { id: "1n6g656", c: "italiani", v: 2, p: 1, d: "Quanti italiani su 100, dai 6 anni in su, in un anno non vanno al cinema nemmeno una volta?", r: 52, m: 100, u: "su 100", x: "Chi ci va almeno 4 volte l'anno è sempre più raro: era quasi uno su cinque nel 1993." },
  // https://www.istat.it/wp-content/uploads/2026/04/cultura-tempo-libero.pdf · https://www.istat.it/storage/ASI/2025/capitoli/C10.pdf
  { id: "19sbqyd", c: "italiani", v: 3, p: 1, d: "Quanti ragazzi di 18 e 19 anni su 100 vanno a ballare almeno una volta in un anno?", r: 64, m: 100, u: "su 100", x: "Tra i 15 e i 17 anni sono le ragazze a ballare più dei ragazzi." },
  // https://www.istat.it/storage/ASI/2025/capitoli/C10.pdf
  { id: "1nrkphf", c: "italiani", v: 2, p: 1, d: "Quanti italiani su 100, dai 3 anni in su, non guardano mai la TV?", r: 13, m: 100, u: "su 100", x: "Sopra i 65 anni quasi tutti la guardano: il telecomando è sacro." },
  // https://www.istat.it/storage/ASI/2025/capitoli/C10.pdf · https://www.istat.it/comunicato-stampa/tv-radio-e-informazione-anni-2024-2025/
  { id: "1hvgy8v", c: "italiani", v: 3, p: 1, d: "Quanti italiani su 100, dai 6 anni in su, in un anno non leggono neanche un libro per piacere?", r: 58, m: 100, u: "su 100", x: "Le donne leggono più degli uomini a tutte le età, con oltre 10 punti di distacco." },
  // https://www.istat.it/storage/ASI/2025/capitoli/C10.pdf · https://www.istat.it/wp-content/uploads/2026/11/ASI-2026.pdf
  { id: "1pvureb", c: "italiani", v: 2, p: 1, d: "Quanti italiani su 100, dai 6 anni in su, non fanno sport con continuità?", r: 70, m: 100, u: "su 100", x: "Nel 1959 a fare sport con costanza erano meno di 3 su 100." },
  // https://www.istat.it/wp-content/uploads/2026/04/cultura-tempo-libero.pdf
  { id: "1cdlv8n", c: "italiani", v: 2, p: 1, d: "Quanti italiani su 100, dai 3 anni in su, nei giorni non festivi pranzano di solito a casa?", r: 71, m: 100, u: "su 100", x: "Al Sud e nelle Isole si torna molto di più; i meno a tavola a casa sono i bambini e gli uomini tra i 35 e i 54 anni." },
  // https://www.istat.it/wp-content/uploads/2025/12/ASI-2025-volume-integrale.pdf · https://www.istat.it/wp-content/uploads/2026/11/ASI-2026.pdf
  { id: "1t884n5", c: "italiani", v: 2, p: 1, d: "Quanti italiani su 100, dai 3 anni in su, a colazione prendono solo caffè o tè, oppure la saltano?", r: 20, m: 100, u: "su 100", x: "Le donne fanno una colazione vera un po' più spesso degli uomini." },
  // https://www.istat.it/wp-content/uploads/2025/12/ASI-2025-volume-integrale.pdf · https://www.istat.it/wp-content/uploads/2026/11/ASI-2026.pdf
  { id: "10kl32u", c: "italiani", v: 2, p: 1, d: "Quante famiglie italiane su 100 hanno la lavastoviglie?", r: 58, m: 100, u: "su 100", x: "Al Sud e nelle Isole è molto meno diffusa che al Centro-Nord." },
  // https://www.istat.it/wp-content/uploads/2025/12/ASI-2025-volume-integrale.pdf
  { id: "wrne7s", c: "italiani", v: 3, p: 1, d: "Quanti italiani che lavorano su 100 si dicono soddisfatti del proprio lavoro?", r: 79, m: 100, u: "su 100", x: "I più contenti stanno al Centro-Nord." },
  // https://www.istat.it/wp-content/uploads/2025/12/ASI-2025-volume-integrale.pdf · https://www.istat.it/wp-content/uploads/2026/11/ASI-2026.pdf
  { id: "1it62v4", c: "italiani", v: 3, p: 1, d: "Quanti italiani su 100 d'estate fanno una vacanza di almeno 4 notti?", r: 27, m: 100, u: "su 100" },
  // https://www.istat.it/wp-content/uploads/2025/12/ASI-2025-volume-integrale.pdf
  { id: "mfzy9l", c: "italiani", v: 3, p: 1, d: "Quanti italiani su 100, dai 6 anni in su, in famiglia usano il dialetto, anche solo mescolato all'italiano?", r: 38, m: 100, u: "su 100", x: "Con gli estranei il dialetto quasi sparisce: lo usa poco più di uno su dieci." },
  // https://www.istat.it/comunicato-stampa/luso-della-lingua-italiana-dei-dialetti-e-delle-lingue-straniere-anno-2024/
  { id: "vcy4ct", c: "italiani", v: 2, p: 1, d: "Quanti italiani su 100, dai 6 anni in su, dicono di conoscere l'inglese?", r: 59, m: 100, u: "su 100", x: "Sulle lingue straniere siamo modesti: più della metà dice di saperle al massimo in modo sufficiente." },
  // https://www.istat.it/comunicato-stampa/luso-della-lingua-italiana-dei-dialetti-e-delle-lingue-straniere-anno-2024/
  { id: "d3sruc", c: "italiani", v: 2, p: 1, d: "Quante famiglie italiane su 100 hanno almeno un animale in casa?", r: 38, m: 100, u: "su 100", x: "Nei paesini sotto i 2.000 abitanti è quasi una famiglia su due." },
  // https://www.istat.it/comunicato-stampa/gli-animali-domestici-in-italia-anno-2024/
  { id: "ilr2bn", c: "italiani", v: 3, p: 1, d: "Quante famiglie italiane su 100 hanno almeno un cane?", r: 22, m: 100, u: "su 100", x: "Nei paesini il cane è in quasi il doppio delle case rispetto al centro delle grandi città." },
  // https://www.istat.it/comunicato-stampa/gli-animali-domestici-in-italia-anno-2024/
  { id: "1xxvgsz", c: "italiani", v: 2, p: 1, d: "Quante famiglie italiane su 100 hanno almeno un gatto?", r: 17, m: 100, u: "su 100", x: "In media chi ha il gatto ne ha quasi due: il gatto chiama il gatto." },
  // https://www.istat.it/comunicato-stampa/gli-animali-domestici-in-italia-anno-2024/
  { id: "1vtbgb3", c: "italiani", v: 3, p: 1, d: "Quante famiglie italiane su 100 si fidano a bere l'acqua del rubinetto?", r: 70, m: 100, u: "su 100", x: "La fiducia è più alta nel Nord-est e più bassa nelle Isole." },
  // https://www.istat.it/storage/rapporti-tematici/sdgs/2026/Goal6-2026.pdf · https://www.istat.it/comunicato-stampa/le-statistiche-sullacqua-anni-2023-2025/
  { id: "10mihdi", c: "italiani", v: 2, p: 1, d: "Quante famiglie italiane su 100 sono formate da una persona sola?", r: 37, m: 100, u: "su 100", x: "Trent'anni fa erano circa una su cinque." },
  // https://www.istat.it/wp-content/uploads/2026/03/EV_30_03_2026_Orsini_Sante.pdf · https://www.istat.it/wp-content/uploads/2026/05/Capitolo-2.pdf
  { id: "17k6ehx", c: "italiani", v: 3, p: 1, d: "Quante famiglie italiane su 100 sono una coppia con figli?", r: 28, m: 100, u: "su 100", x: "Trent'anni fa erano quasi la metà." },
  // https://www.istat.it/wp-content/uploads/2026/03/EV_30_03_2026_Orsini_Sante.pdf · https://www.istat.it/wp-content/uploads/2026/05/Capitolo-2.pdf
  { id: "vplzcd", c: "italiani", v: 3, p: 1, d: "Quanti italiani su 100, dai 14 anni in su, pensano che ci si possa fidare della maggior parte della gente?", r: 22, m: 100, u: "su 100", x: "La soddisfazione per gli amici invece è altissima: quasi 8 su 10 ne sono contenti." },
  // https://www.istat.it/wp-content/uploads/2025/11/05-Relazioni-sociali.pdf · https://www.istat.it/wp-content/uploads/2026/10/05-Relazioni-sociali.pdf
  { id: "1e357xa", c: "italiani", v: 2, p: 1, d: "Quanti italiani su 100, dai 6 anni in su, negli ultimi tre mesi non hanno usato internet?", r: 17, m: 100, u: "su 100", x: "Dai 75 anni in su usa la rete più di uno su tre: erano molti meno pochi anni fa." },
  // https://www.istat.it/comunicato-stampa/cittadini-e-ict-anno-2024/ · https://www.istat.it/comunicato-stampa/cittadini-e-ict-anno-2025/
  { id: "1xyxzzg", c: "italiani", v: 2, p: 1, d: "Quanti italiani su 100, tra 18 e 69 anni, mangiano 5 porzioni di frutta e verdura al giorno?", r: 7, m: 100, u: "su 100", x: "Il traguardo del «five a day» resta un miraggio per quasi tutti." },
  // https://www.epicentro.iss.it/passi/pdf2026/Report%20PASSI%202023-2024.pdf
  { id: "hj6fbu", c: "italiani", v: 2, p: 1, d: "Quanti italiani adulti su 100 dicono di mangiare la pasta tutti i giorni o quasi?", r: 20, m: 100, u: "su 100", x: "In media gli italiani intervistati la mangiano 3,7 volte a settimana." },
  // https://www.foodaffairs.it/wp-content/uploads/2023/10/CS_YouGov_Pasta-Day-2023_Usanze-e-preferenze-degli-italiani.pdf · https://yougov.com/it-it/articoli/47683-pasta-day-2023-usanze-e-preferenze-degli-italiani
  { id: "qfs0dl", c: "italiani", v: 3, p: 1, d: "Quanti italiani su 100 dicono di non guardare i tempi di cottura della pasta e di andare a occhio?", r: 21, m: 100, u: "su 100", x: "La maggioranza, il 64%, la vuole al dente." },
  // https://www.foodaffairs.it/wp-content/uploads/2023/10/CS_YouGov_Pasta-Day-2023_Usanze-e-preferenze-degli-italiani.pdf · https://yougov.com/it-it/articoli/47683-pasta-day-2023-usanze-e-preferenze-degli-italiani
  { id: "zsfi8e", c: "italiani", v: 2, p: 1, d: "Quanti italiani su 100 dicono di preferire la pasta liscia a quella rigata?", r: 11, m: 100, u: "su 100", x: "La rigata stravince con il 73% delle preferenze." },
  // https://www.foodaffairs.it/wp-content/uploads/2023/10/CS_YouGov_Pasta-Day-2023_Usanze-e-preferenze-degli-italiani.pdf · https://yougov.com/it-it/articoli/47683-pasta-day-2023-usanze-e-preferenze-degli-italiani
  { id: "1t2z2l6", c: "italiani", v: 3, p: 1, d: "Quanti italiani su 100 dicono di saper fare la pasta in casa?", r: 52, m: 100, u: "su 100", x: "Tra chi la sa fare, il 40% dice di non avere mai il tempo." },
  // https://www.foodaffairs.it/wp-content/uploads/2023/10/CS_YouGov_Pasta-Day-2023_Usanze-e-preferenze-degli-italiani.pdf · https://yougov.com/it-it/articoli/47683-pasta-day-2023-usanze-e-preferenze-degli-italiani
  { id: "nrgxjs", c: "italiani", v: 2, p: 1, d: "Pizza: quanti italiani su 100 dicono di preferire il cornicione sottile a quello spesso?", r: 47, m: 100, u: "su 100", x: "Il partito del cornicione spesso si ferma al 34%." },
  // https://yougov.com/it-it/articoli/48775-che-cosa-pensano-gli-italiani-della-pizza · https://gepfood.com/it/consigli/gusti-e-abitudini-italiani-pizza
  { id: "1aph914", c: "italiani", v: 1, p: 1, d: "Quanti italiani su 100 dicono di preferire la pizza rossa a quella bianca?", r: 65, m: 100, u: "su 100", x: "La bianca ha solo il 18% dei voti." },
  // https://yougov.com/it-it/articoli/48775-che-cosa-pensano-gli-italiani-della-pizza · https://gepfood.com/it/consigli/gusti-e-abitudini-italiani-pizza
  { id: "puta4", c: "italiani", v: 2, p: 1, d: "Quanti italiani su 100 dicono di preferire il gelato artigianale a quello confezionato?", r: 68, m: 100, u: "su 100", x: "Per più di 9 su 10 l'estate è la stagione migliore per il gelato." },
  // https://yougov.com/it-it/articoli/49665-gelati-tutti-i-dati-di-acquisto-e-consumo-2024 · https://gelatonews.it/gelato-68-preferisce-artigianale/
  { id: "gfefvn", c: "italiani", v: 2, p: 1, d: "Quanti italiani su 100 dicono di mangiare il gelato la sera?", r: 53, m: 100, u: "su 100", x: "Quasi altrettanti lo mangiano come spuntino del pomeriggio." },
  // https://yougov.com/it-it/articoli/49665-gelati-tutti-i-dati-di-acquisto-e-consumo-2024 · https://gelatonews.it/gelato-68-preferisce-artigianale/
  { id: "11ec0h3", c: "italiani", v: 1, p: 1, d: "Quanti italiani su 100 dicono di usare, almeno qualche volta, il telefono mentre mangiano?", r: 70, m: 100, u: "su 100", x: "Più di metà è convinta di non aver bisogno di ridurre il tempo al telefono." },
  // https://www.quotidianosanita.it/studi-e-analisi/digitale-due-italiani-su-3-hanno-un-rapporto-problematico-con-la-tecnologia-iperconnessione-uso-alla-guida-e-ansia-da-batteria-scarica/ · https://www.greenme.it/?p=1433920
  { id: "h22uvy", c: "italiani", v: 2, p: 1, d: "Quanti italiani su 100 dicono di aver provato ansia per la batteria del telefono scarica?", r: 65, m: 100, u: "su 100", x: "Solo l'11% controlla regolarmente quanto tempo passa online." },
  // https://www.quotidianosanita.it/studi-e-analisi/digitale-due-italiani-su-3-hanno-un-rapporto-problematico-con-la-tecnologia-iperconnessione-uso-alla-guida-e-ansia-da-batteria-scarica/ · https://www.teleborsa.it/DettaglioNews/3_2026-09-01_TLB/Eurispes-per-il-658-degli-italiani-il-rapporto-con-il-digitale-problematico.html
  { id: "1kjnkns", c: "italiani", v: 3, p: 1, d: "Quanti italiani su 100 dicono di controllare le notifiche appena svegli?", r: 51, m: 100, u: "su 100", x: "Tra chi ha tra 18 e 34 anni, oltre 4 su 10 hanno provato invano a usare meno il telefono." },
  // https://www.teleborsa.it/DettaglioNews/3_2026-09-01_TLB/Eurispes-per-il-658-degli-italiani-il-rapporto-con-il-digitale-problematico.html · https://www.quotidianosanita.it/studi-e-analisi/digitale-due-italiani-su-3-hanno-un-rapporto-problematico-con-la-tecnologia-iperconnessione-uso-alla-guida-e-ansia-da-batteria-scarica/
  { id: "qb874y", c: "italiani", v: 2, p: 1, d: "Quanti italiani che lavorano su 100 dicono di guardare mail o messaggi di lavoro anche in ferie?", r: 68, m: 100, u: "su 100", x: "Fuori orario lo fa, almeno qualche volta, il 77%." },
  // https://www.teleborsa.it/DettaglioNews/3_2026-09-01_TLB/Eurispes-per-il-658-degli-italiani-il-rapporto-con-il-digitale-problematico.html · https://www.quotidianosanita.it/studi-e-analisi/digitale-due-italiani-su-3-hanno-un-rapporto-problematico-con-la-tecnologia-iperconnessione-uso-alla-guida-e-ansia-da-batteria-scarica/
  { id: "u1czeg", c: "italiani", v: 2, p: 1, d: "Quanti italiani adulti su 100 dicono di aver paura di volare?", r: 20, m: 100, u: "su 100", x: "Chi ha paura teme soprattutto un guasto dell'aereo." },
  // https://yougov.com/it-it/articoli/23340-2-italiani-su-10-hanno-paura-di-volare · https://www.unobravo.com/post/paura-di-volare-aerofobia
  { id: "vjqq9r", c: "italiani", v: 1, p: 1, d: "Tra gli italiani che hanno paura di volare, quanti su 100 dicono di prendere lo stesso l'aereo?", r: 58, m: 100, u: "su 100", x: "Quasi nessuno ha paura per un incidente vissuto di persona: solo il 2%." },
  // https://yougov.com/it-it/articoli/23340-2-italiani-su-10-hanno-paura-di-volare · https://www.santagostino.it/magazine-psiche/paura-di-volare/
  { id: "14y47w8", c: "italiani", v: 3, p: 1, d: "Quanti italiani con animali in casa su 100 dicono di dormire insieme a loro nel letto?", r: 54, m: 100, u: "su 100", x: "Nel 2026 più della metà di chi ha un animale spende per lui tra 31 e 100 euro al mese." },
  // https://www.greenme.it/animali/eurispes-animali/ · https://www.leurispes.it/gli-animali-nelle-famiglie-italiane-tra-amore-costi-e-nuove-tutele-legali/
  { id: "8x7t0b", c: "italiani", v: 2, p: 1, d: "Chi ha animali in casa: quanti su 100 dicono di rinunciare senza problemi a certe uscite o viaggi per loro?", r: 46, m: 100, u: "su 100", x: "Circa uno su tre dice di tagliare le proprie spese personali per spendere di più per l’animale." },
  // https://www.greenme.it/animali/eurispes-animali/ · https://www.ladige.it/attualita/eurispes-italiani-spendono-di-piu-e-dormono-insieme-ai-loro-animali-dehi18lw
  { id: "1e9y7xk", c: "italiani", v: 3, p: 1, d: "Sfida di Natale: quanti italiani su 100 preferiscono il pandoro al panettone?", r: 53, m: 100, u: "su 100", x: "Per 8 italiani su 10 questi due dolci sono i veri protagonisti delle feste." },
  // https://www.swissinfo.ch/ita/pandoro-batte-panettone%2c-a-preferirlo-il-52%2c6%25-consumatori-italiani/90664454 · https://www.quotidiano.net/magazine/panettone-pandoro-natale-a6wrcpsf
  { id: "17eunjs", c: "italiani", v: 3, p: 1, d: "Quanti italiani tra 18 e 64 anni su 100 dicono di fare la doccia tutti i giorni?", r: 42, m: 100, u: "su 100", x: "Quasi tutti, il 93%, la fanno almeno 2 o 3 volte a settimana." },
  // https://www.damast.it/en/gli-italiani-e-la-doccia-indagine-doxa/ · https://www.geopop.it/quanto-spesso-ci-laviamo-davvero-i-numeri-dietro-il-mito-del-popolo-piu-pulito-deuropa/
  { id: "v5qwzg", c: "italiani", v: 2, p: 1, d: "Quanti italiani su 100 dicono di chiudere l’acqua mentre si insaponano sotto la doccia?", r: 57, m: 100, u: "su 100", x: "Per 6 su 10 la doccia è soprattutto un piacere, non solo igiene." },
  // https://www.damast.it/en/gli-italiani-e-la-doccia-indagine-doxa/ · https://www.geopop.it/quanto-spesso-ci-laviamo-davvero-i-numeri-dietro-il-mito-del-popolo-piu-pulito-deuropa/
  { id: "1ikxor3", c: "italiani", v: 2, p: 1, d: "Quanti italiani su 100 dicono di cantare sotto la doccia?", r: 75, m: 100, u: "su 100", x: "Secondo lo stesso sondaggio c’è anche chi sotto la doccia risponde al telefono." },
  // https://www.damast.it/en/gli-italiani-e-la-doccia-indagine-doxa/ · https://sanmarinortv.sm/radio/music-news-c25/le-canzoni-italiane-piu-cantate-sotto-la-doccia-a261434
  { id: "1gi7k96", c: "italiani", v: 2, p: 1, d: "In un sondaggio del 2025, quanti italiani su 100 avevano ricevuto almeno un regalo sgradito il Natale prima?", r: 44, m: 100, u: "su 100", x: "Tra chi non rivende i regali sbagliati c’è anche chi ha paura di farsi scoprire." },
  // https://www.quotidiano.net/economia/regali-indesiderati-natale-df119969 · https://www.teleborsa.it/News/2025/12/18/natale-regali-indesiderati-cresce-regifting-onlinge-strizzando-l-occhio-alla-sostenibilita-125.html
  { id: "1ll4o5x", c: "italiani", v: 3, p: 1, d: "Chi riceve un regalo di Natale sgradito: quanti su 100 dicono di rifilarlo a qualcun altro?", r: 22, m: 100, u: "su 100", x: "Dopo gli amici, i regali sbagliati arrivano soprattutto dal partner." },
  // https://www.quotidiano.net/economia/regali-indesiderati-natale-df119969 · https://www.teleborsa.it/News/2025/12/18/natale-regali-indesiderati-cresce-regifting-onlinge-strizzando-l-occhio-alla-sostenibilita-125.html
  { id: "j8i6zj", c: "italiani", v: 2, p: 1, d: "Quanti italiani su 100 pensano che riciclare un regalo manchi di rispetto a chi l’ha fatto?", r: 33, m: 100, u: "su 100", x: "Per il 38% invece è un gesto che fa bene all’ambiente." },
  // https://www.quotidiano.net/economia/regali-indesiderati-natale-df119969 · https://www.teleborsa.it/News/2025/12/18/natale-regali-indesiderati-cresce-regifting-onlinge-strizzando-l-occhio-alla-sostenibilita-125.html
  { id: "1upjrnf", c: "italiani", v: 2, p: 1, d: "Quanti italiani su 100 si dicono appassionati di calcio?", r: 53, m: 100, u: "su 100", x: "Nel 2016 erano solo 38 su 100." },
  // https://www.90min.com/it/posts/cosa-ci-dice-l-ultimo-report-demos-sul-tifo-in-italia · https://www.calcioefinanza.it/2024/04/08/sport-piu-seguiti-in-italia-calcio-tennis-classifica/
  { id: "1of9s4p", c: "italiani", v: 3, p: 1, d: "Quanti italiani su 100 si dicono appassionati di tennis?", r: 39, m: 100, u: "su 100", x: "Nel 2016 erano solo 21 su 100: poi è arrivato Sinner." },
  // https://www.calcioefinanza.it/2024/04/08/sport-piu-seguiti-in-italia-calcio-tennis-classifica/ · https://sport.sky.it/altro/2024/04/08/sport-calcio-tennis-classifica-italia
  { id: "nfitgj", c: "italiani", v: 2, p: 1, d: "Sanremo 2026: quanti italiani su 100 dicevano, alla vigilia, che non lo avrebbero guardato?", r: 43, m: 100, u: "su 100", x: "Al Nord a non volerlo vedere era il 53%." },
  // https://www.open.online/2026/02/24/festival-sanremo-2026-amadeus-carlo-conti-sondaggi/ · https://www.ilfattoquotidiano.it/2026/02/24/gli-italiani-rimpiangono-amadeus-il-sondaggio-di-youtrend-rivela-che-lex-conduttore-e-piu-amato-tra-i-giovani-il-40-degli-italiani-non-guardera-il-festival-tutti-i-numeri-nel-dettaglio/8302703/
  { id: "hgq5gm", c: "italiani", v: 2, p: 1, d: "Quanti ragazzi dagli 11 ai 19 anni su 100 si immaginano da grandi a vivere in coppia?", r: 75, m: 100, u: "su 100", x: "Solo il 5% si vede a vivere da solo." },
  // https://www.istat.it/wp-content/uploads/2024/05/Bambini-e-ragazzi-2023.pdf
  { id: "1lqed5q", c: "italiani", v: 2, p: 1, d: "Quanti ragazzi dagli 11 ai 19 anni su 100 dicono di volere figli da grandi?", r: 69, m: 100, u: "su 100", x: "Tra chi li vuole, solo l'8,8% si ferma al figlio unico." },
  // https://www.istat.it/wp-content/uploads/2024/05/Bambini-e-ragazzi-2023.pdf
  { id: "1vd9es0", c: "italiani", v: 3, p: 1, d: "Quanti ragazzi italiani dagli 11 ai 19 anni su 100 vorrebbero vivere all'estero da grandi?", r: 34, m: 100, u: "su 100", x: "Il futuro affascina 4 ragazzi su 10, e tra i maschi quasi uno su due." },
  // https://www.istat.it/wp-content/uploads/2024/05/Bambini-e-ragazzi-2023.pdf
  { id: "1pzf4h0", c: "italiani", v: 2, p: 1, d: "Su 100 italiani tra 18 e 34 anni mai sposati, quanti vivono ancora con almeno un genitore?", r: 66, m: 100, u: "su 100", x: "Sono oltre 6 milioni e 700 mila: nel 1998 la quota era più bassa." },
  // https://www.istat.it/storage/16-CNS/Poster-Area_3/6_3-manuela-michelini.pdf
  { id: "1egmdl", c: "italiani", v: 3, p: 1, d: "Quante famiglie italiane su 100 non hanno in casa nemmeno un libro?", r: 11, m: 100, u: "su 100", x: "E tra chi ne ha più di 400, quasi uno su quattro in un anno non ne ha letto neanche uno." },
  // https://www.istat.it/wp-content/uploads/2026/03/Trenta-anni-di-vita-quotidiana-Ebook.pdf
  { id: "1ah9itn", c: "italiani", v: 2, p: 1, d: "Quante famiglie italiane su 100 hanno almeno una bicicletta?", r: 51, m: 100, u: "su 100", x: "Al Nord sono molte di più che al Sud, dove ce l'ha solo una famiglia su tre." },
  // https://www.istat.it/wp-content/uploads/2026/03/Trenta-anni-di-vita-quotidiana-Ebook.pdf
  { id: "15ydnz1", c: "italiani", v: 2, p: 1, d: "Quanti italiani su 100, dai 3 anni in su, considerano il pranzo il pasto principale della giornata?", r: 63, m: 100, u: "su 100", x: "Dal 1993 è cresciuto parecchio il partito di chi punta sulla colazione." },
  // https://www.istat.it/wp-content/uploads/2026/03/Trenta-anni-di-vita-quotidiana-Ebook.pdf
  { id: "1f3w7si", c: "italiani", v: 2, p: 1, d: "Su 100 viaggi fatti dagli italiani in un anno, quanti restano in Italia?", r: 79, m: 100, u: "su 100", x: "Nel 2024 la regione più scelta per le vacanze è stata l'Emilia-Romagna." },
  // https://www.istat.it/it/files/2024/04/REPORT_VIAGGIEVACANZE_2023.pdf · https://noi-italia.istat.it/pagina.php?id=3&categoria=8&action=show&L=0
  { id: "1d6hps", c: "italiani", v: 3, p: 1, d: "Anas ha osservato chi viaggia per strada: su 100 passeggeri seduti dietro, quanti avevano la cintura?", r: 65, m: 100, u: "su 100", x: "Tre anni prima erano appena uno su quattro." },
  // https://tg24.sky.it/cronaca/2026/05/21/guida-italia-ricerca-anas · https://www.italpress.com/?p=687652
  { id: "15uh42n", c: "italiani", v: 3, p: 1, d: "Quanti automobilisti su 100 dicono ad Anas di non usare mai il telefono alla guida?", r: 35, m: 100, u: "su 100", x: "Eppure tre su quattro ritengono il cellulare al volante pericoloso." },
  // https://tg24.sky.it/cronaca/2026/05/21/guida-italia-ricerca-anas · https://www.italpress.com/?p=687652
  { id: "1tl5hjk", c: "italiani", v: 2, p: 1, d: "Nelle interviste di Anas, quanti automobilisti su 100 dicono di essere guidatori esperti?", r: 62, m: 100, u: "su 100", x: "Alle frecce si danno in media 8,5 di voto. Agli altri automobilisti, appena 5,4." },
  // https://tg24.sky.it/cronaca/2026/05/21/guida-italia-ricerca-anas · https://www.italpress.com/?p=687652
  { id: "rjumjz", c: "italiani", v: 3, p: 1, d: "Nel 2015, quanti italiani su 100, dai 12 anni in su, avevano un tatuaggio secondo l'Istituto di Sanità?", r: 13, m: 100, u: "su 100", x: "Le donne tatuate superano gli uomini." },
  // https://www.epicentro.iss.it/tatuaggi/epidemiologia-italia
  { id: "1yxipzq", c: "italiani", v: 3, p: 1, d: "Quanti italiani su 100 dicono di essersi rivolti almeno una volta a un mago o a un cartomante?", r: 16, m: 100, u: "su 100", x: "Il motivo più comune? Le questioni di cuore." },
  // https://www.cnos-fap.it/sites/default/files/rapporti/sintesi-eurispes2024.pdf · https://www.ilfattoquotidiano.it/2024/05/29/perche-gli-italiani-si-rivolgono-a-maghi-e-cartomanti-nellincertezza-dei-nostri-tempi-credere-in-qualcosa-diventa-sempre-piu-unurgenza/7566472/
  { id: "14uzq2m", c: "italiani", v: 3, p: 1, d: "Quanti italiani su 100 dicono di credere che nell'universo ci siano altre forme di vita?", r: 38, m: 100, u: "su 100", x: "Agli avvistamenti di ufo, invece, si crede parecchio di meno." },
  // https://www.cnos-fap.it/sites/default/files/rapporti/sintesi-eurispes2024.pdf · https://www.ilfattoquotidiano.it/2024/05/29/perche-gli-italiani-si-rivolgono-a-maghi-e-cartomanti-nellincertezza-dei-nostri-tempi-credere-in-qualcosa-diventa-sempre-piu-unurgenza/7566472/
  { id: "y3ds95", c: "italiani", v: 2, p: 1, d: "Quanti italiani su 100 dicono di credere che certe persone abbiano poteri da sensitivi?", r: 26, m: 100, u: "su 100", x: "C'è chi crede pure ai numeri fortunati o sfortunati: quasi uno su quattro." },
  // https://www.cnos-fap.it/sites/default/files/rapporti/sintesi-eurispes2024.pdf · https://www.ilfattoquotidiano.it/2024/05/29/perche-gli-italiani-si-rivolgono-a-maghi-e-cartomanti-nellincertezza-dei-nostri-tempi-credere-in-qualcosa-diventa-sempre-piu-unurgenza/7566472/
  { id: "f0y9u", c: "italiani", v: 2, p: 1, d: "Quanti italiani su 100 si dichiarano vegetariani?", r: 5, m: 100, u: "su 100", x: "Quasi 9 vegetariani e vegani su 10 dicono di sentirsi meglio fisicamente." },
  // https://www.cnos-fap.it/sites/default/files/rapporti/sintesi-eurispes2024.pdf · https://www.leurispes.it/vegetariani-vegani-italia-dati-eurispes/
  { id: "183dwvk", c: "italiani", v: 2, p: 1, d: "Quanti italiani adulti su 100 dicono di non bere mai caffè?", r: 6, m: 100, u: "su 100", x: "Più di uno su cinque si definisce invece un bevitore accanito." },
  // https://yougov.com/it-it/articoli/49778-6-curiosita-sul-rapporto-che-gli-italiani-hanno-con-il-caffe · https://beverfood.com/ricerca-you-gov-2024-comportamenti-e-abitudini-consumo-italiani-caffe-wd/
  { id: "1a7h8u", c: "italiani", v: 2, p: 1, d: "Quanti italiani su 100 dicono di preferire il tè al caffè?", r: 19, m: 100, u: "su 100", x: "Il tè va forte soprattutto tra i giovanissimi." },
  // https://yougov.com/it-it/articoli/49778-6-curiosita-sul-rapporto-che-gli-italiani-hanno-con-il-caffe · https://beverfood.com/ricerca-you-gov-2024-comportamenti-e-abitudini-consumo-italiani-caffe-wd/
  { id: "1e4q7bx", c: "italiani", v: 3, p: 1, d: "Su 100 italiani dai 35 anni in su, quanti dicono di non poter iniziare la giornata senza caffè?", r: 48, m: 100, u: "su 100", x: "Tra i 18-24enni la dipendenza del mattino è molto meno diffusa." },
  // https://yougov.com/it-it/articoli/49778-6-curiosita-sul-rapporto-che-gli-italiani-hanno-con-il-caffe · https://beverfood.com/ricerca-you-gov-2024-comportamenti-e-abitudini-consumo-italiani-caffe-wd/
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
  { id: "m5kk4k", d: "Che percentuale di noi farebbe volentieri una gita fuori porta all'ultimo momento?" },
  { id: "17rfhg2", d: "Che percentuale di noi conosce il ritornello di almeno cinque canzoni dei tempi dei nonni?" },
  { id: "1mwl1eb", d: "Che percentuale di noi dopo una serata fuori, torna a casa senza salutare nessuno?" },
  { id: "vzbro4", d: "Che percentuale di noi accetterebbe di fare da DJ a una festa e scegliere tutte le canzoni?" },
  { id: "e1kivp", d: "Che percentuale di noi ha mai finto di divertirsi a una festa per andare via presto?" },
  { id: "10oo3g7", d: "Che percentuale di noi riuscirebbe a organizzare un aperitivo con tutti in meno di dieci minuti?" },
  { id: "10e51ua", d: "Che percentuale di noi farebbe il bagno di mezzanotte in estate in un posto sconosciuto?" },
  { id: "apa05j", d: "Che percentuale di noi resta a giocare a un gioco da tavolo anche quando sta perdendo?" },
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
  { id: "1pt26pk", d: "Che percentuale di noi preferisce il dolce al salato a colazione?" },
  { id: "10kyjxb", d: "Che percentuale di noi mette lo zucchero nel caffè?" },
  { id: "1bhu329", d: "Che percentuale di noi mangia la pizza con la forchetta e il coltello?" },
  { id: "fyx4zo", d: "Che percentuale di noi preferisce l'inverno all'estate?" },
  { id: "1mwqw1h", d: "Che percentuale di noi guarda i film in lingua originale con i sottotitoli?" },
  { id: "19e3xif", d: "Che percentuale di noi preferisce il gelato al cioccolato a quello alla frutta?" },
  { id: "1r0z1rl", d: "Che percentuale di noi mangia il pane con il gelato?" },
  { id: "1h8dtg", d: "Che percentuale di noi preferisce un libro a una serie TV?" },
  { id: "vaowfj", d: "Che percentuale di noi ascolta musica a tutto volume quando in casa non c'è nessuno?" },
  { id: "1w59roq", d: "Che percentuale di noi mette il ketchup su qualsiasi cosa?" },
  { id: "8jvg6w", d: "Che percentuale di noi preferisce il caffè freddo a quello caldo?" },
  { id: "snvum2", d: "Che percentuale di noi ama i film horror?" },
  { id: "1t2dl79", d: "Che percentuale di noi preferisce i cani ai gatti?" },
  { id: "1d1iekz", d: "Che percentuale di noi preferisce il pandoro al panettone?" },
  { id: "4zqf51", d: "Che percentuale di noi mangia la crosta della pizza fino all'ultimo morso?" },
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
  { id: "jpjb50", d: "Che percentuale di noi farebbe il giro del mondo senza parlare una lingua straniera?" },
  { id: "1ypb6l4", d: "Che percentuale di noi mangerebbe una pizza intera senza usare le mani?" },
  { id: "yytpsk", d: "Che percentuale di noi imiterebbe un gallo all'alba in mezzo alla strada senza vergognarsi?" },
  { id: "1m9nlqi", d: "Che percentuale di noi batterebbe un bambino di otto anni a un videogioco?" },
  { id: "6kkry7", d: "Che percentuale di noi scriverebbe una poesia in rima per le nozze di un amico in due minuti?" },
  { id: "1f7rk0x", d: "Che percentuale di noi resisterebbe a una gara a chi tiene i piedi più a lungo nell'acqua gelata?" },
  { id: "bcd7ey", d: "Che percentuale di noi indovinerebbe un film solo dai gesti di un'altra persona?" },
  { id: "110715f", d: "Che percentuale di noi racconterebbe la trama di un film in trenta secondi senza spoilerare niente?" },
  { id: "942nwd", d: "Che percentuale di noi riuscirebbe a fare un gavettone a sorpresa senza farsi scoprire?" },
  { id: "1vm5rs2", d: "Che percentuale di noi saprebbe fare il giocoliere con tre palline per almeno cinque lanci?" },
  { id: "5z8nfr", d: "Che percentuale di noi si tufferebbe dal trampolino più alto della piscina?" },
  { id: "zkzchl", d: "Che percentuale di noi parlerebbe solo in rima per tutta una sera?" },
  { id: "6vwar3", d: "Che percentuale di noi riuscirebbe a gonfiare un palloncino con un solo respiro?" },
  { id: "ku1v8w", d: "Che percentuale di noi resterebbe in una stanza di enigmi per un'ora senza litigare con nessuno?" },
  { id: "g6m0b9", d: "Che percentuale di noi risolverebbe un cubo di Rubik in meno di dieci minuti?" },
  { id: "t8qe35", d: "Che percentuale di noi farebbe ridere tutti raccontando una storia inventata sul momento?" },
  { id: "1akn65c", d: "Che percentuale di noi tiene il telefono sotto il cuscino quando va a dormire?" },
  { id: "ik1q56", d: "Che percentuale di noi ha più di cento foto dello stesso tramonto?" },
  { id: "ns3h8j", d: "Che percentuale di noi lascia l'ultimo biscotto nel pacco per non essere chi finisce tutto?" },
  { id: "1j4kotc", d: "Che percentuale di noi usa un sacco di emoji nei messaggi?" },
  { id: "s35ffh", d: "Che percentuale di noi ha un film comfort che ha rivisto più di cinque volte?" },
  { id: "1rhhgu7", d: "Che percentuale di noi controlla il meteo più volte al giorno anche se resta in casa?" },
  { id: "19urv92", d: "Che percentuale di noi legge i commenti prima di guardare il video?" },
  { id: "137jwm9", d: "Che percentuale di noi ha un cassetto pieno di cavi di cui non conosce l'uso?" },
  { id: "j8npc7", d: "Che percentuale di noi dice «grazie» agli assistenti vocali?" },
  { id: "1qt63g6", d: "Che percentuale di noi legge l'ultima pagina del libro prima di arrivarci?" },
  { id: "kvlrqb", d: "Che percentuale di noi canta in macchina anche con i finestrini aperti nel traffico?" },
  { id: "kut2du", d: "Che percentuale di noi si siede sempre nello stesso posto a tavola o sul divano?" },
  { id: "inm406", d: "Che percentuale di noi fa screenshot di cose che poi non guarda mai più?" },
  { id: "ef25f7", d: "Che percentuale di noi mangia in piedi in cucina invece di sedersi a tavola?" },
  { id: "kruqbu", d: "Che percentuale di noi risponde «ok» a un messaggio lungo senza averlo letto tutto?" },
  { id: "rrht27", d: "Che percentuale di noi preferisce la pasta in bianco a quella con il sugo?" },
  { id: "18t1gbj", d: "Che percentuale di noi metterebbe il parmigiano sulla pasta ai frutti di mare?" },
  { id: "12umtoz", d: "Che percentuale di noi preferisce il cornetto vuoto a quello ripieno?" },
  { id: "lvafwm", d: "Che percentuale di noi preferisce il mare d'inverno a quello d'estate?" },
  { id: "g5hr86", d: "Che percentuale di noi preferisce un film a lieto fine a uno che fa piangere?" },
  { id: "axrelw", d: "Che percentuale di noi preferisce i popcorn salati a quelli dolci?" },
  { id: "ctuc8l", d: "Che percentuale di noi preferisce il gelato in coppetta a quello nel cono?" },
  { id: "fmvwj6", d: "Che percentuale di noi preferisce il pesto al ragù?" },
  { id: "wxw8jy", d: "Che percentuale di noi preferisce il tè al caffè?" },
  { id: "10321xx", d: "Che percentuale di noi preferisce guardare una serie tutta in una notte che una puntata a sera?" },
  { id: "bwz7wt", d: "Che percentuale di noi diventerebbe amico di un drago?" },
  { id: "1hk8pkx", d: "Che percentuale di noi resisterebbe un giorno intero da invisibile senza fare dispetti?" },
  { id: "usaxja", d: "Che percentuale di noi sceglierebbe il teletrasporto invece del volo?" },
  { id: "tnitmz", d: "Che percentuale di noi sopravvivrebbe a una gita su Marte mangiando solo cibo in tubetto?" },
  { id: "vscocv", d: "Che percentuale di noi resisterebbe nel Medioevo senza lamentarsi di cibo e bagni?" },
  { id: "7mgu1j", d: "Che percentuale di noi saprebbe riconoscere un robot travestito da persona a una festa?" },
  { id: "kd9h1g", d: "Che percentuale di noi vincerebbe un duello con le spade laser?" },
  { id: "j8y49g", d: "Che percentuale di noi farebbe la fine del primo personaggio che sparisce in un film horror?" },
  { id: "15c710y", d: "Che percentuale di noi farebbe amicizia con un fantasma che abita in casa?" },
  { id: "1wzykjf", d: "Che percentuale di noi partirebbe per una missione segreta senza sapere dove va?" },
  { id: "pqldtj", d: "Che percentuale di noi propone di giocare a nascondino a una festa?" },
  { id: "yjrzei", d: "Che percentuale di noi resta ultimo a salutare davanti al portone?" },
  { id: "k9bu2n", d: "Che percentuale di noi chiede dieci foto di gruppo per scegliere la migliore?" },
  { id: "14py06l", d: "Che percentuale di noi racconterebbe una storia di paura al buio con le torce?" },
  { id: "jf6r4b", d: "Che percentuale di noi farebbe il limbo a una festa?" },
  { id: "h2eq3f", d: "Che percentuale di noi cucinerebbe per tutti se la cena saltasse all'ultimo?" },
  { id: "ekyctv", d: "Che percentuale di noi inventa una scusa creativa per rimandare un'uscita?" },
  { id: "1sv5f5l", d: "Che percentuale di noi preferisce la serata giochi da tavolo a quella al cinema?" },
  { id: "11ftltq", d: "Che percentuale di noi riuscirebbe a mangiare un cucchiaio di senape senza fare smorfie?" },
  { id: "upb56f", d: "Che percentuale di noi cambia canale o playlist dopo trenta secondi se non è subito bello?" },
  { id: "5sz2bt", d: "Che percentuale di noi guiderebbe un mecha gigante contro un mostro che attacca la città?" }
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
  // (22 dic 2026, il proprietario: «portiamoli a 35» per stimare, prima 45; 15 per puntare, prima 25)
  var T_STIMA = 35, T_FICHE = 15, T_AVANTI = 15, ANIM = 5600, GRAZIA = 900;
  // i punti
  var CENTRO = 0.01, P_VICINO = 300, P_CENTRO = 200, P_FICHE = 100, P_GRUPPO = [300, 150, 50];
  var MAXV = 10000000;
  // (22 dic 2026, il proprietario: le fiche «toglile a 2 e 3 giocatori») si punta solo da 4 in su, contando chi c'è a quella domanda
  var MIN_FICHE = 4;
  var CAT = { italia: "📍 Italia", arte: "🎨 Arte", cibo: "🍝 Cibo", corpo: "🫀 Corpo umano", natura: "🌿 Natura", spazio: "🚀 Spazio",
    scienza: "🔬 Scienza", record: "🏆 Record", sport: "🏅 Sport", spettacolo: "🎬 Spettacolo", storia: "📜 Storia",
    animali: "🦁 Animali", calcio: "⚽ Calcio", italiani: "🛵 Gli italiani" };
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
    // (22 dic 2026) le percentuali vere, «quanti italiani su 100…» (p): la stessa scala dritta, senza il segno % (la domanda dice «su 100»)
    if (q && (q.k === "g" || q.p)) return { pct: true, sg: q.k === "g" ? "%" : "", lo: 0, hi: 100, pos: function (v) { return tra(0, v / 100, 1); }, val: function (p) { return tra(0, p * 100, 100); } };
    var mx = q && +q.mx;
    if (mx > 1) return { pct: false, lo: 1, hi: mx, pos: function (v) { return tra(0, posCurva(v, mx), 1); }, val: function (p) { return tra(1, valCurva(p, mx), mx); } };
    // (una domanda senza massimo: la scala di prima, da 1 a 10.000.000 a logaritmo; non dice niente della risposta)
    return { pct: false, lo: 1, hi: MAXV, pos: function (v) { return tra(0, Math.log10(Math.max(1, v)) / 7, 1); }, val: function (p) { return Math.pow(10, tra(0, p, 1) * 7); } };
  }
  function etichetta(S, v) { return S.pct ? Math.round(v) + S.sg : fmtN(v); }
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
    for (var i = 0; i < l.length; i++) if (l[i].id === ref.id) return { k: ref.k, id: l[i].id, c: l[i].c, d: l[i].d, r: l[i].r, m: l[i].m, p: l[i].p, u: l[i].u, x: l[i].x };
    return null;
  }
  function leggiMem() { try { var m = JSON.parse(localStorage.getItem(MEM) || "{}"); return { v: m.v || [], g: m.g || [] }; } catch (e) { return { v: [], g: [] }; } }
  function quanteGruppo(n) { return n >= 10 ? 3 : n >= 7 ? 2 : 1; }
  // 👥 LE DOMANDE GIÀ VISTE DA TUTTI (8 dic 2026, il proprietario sul Quiz: dopo una partita ospitata da lui, in quella ospitata dalla sua
  //   fidanzata «sono riapparse alcune delle stesse domande»; qui era uguale). Nessun ordine fisso: la memoria stava solo sul telefono di chi
  //   ospita. Ora ognuno segna le domande che vede (segnaVista, anche da ospite e da chi guarda) e quando entra manda le sue ultime
  //   VISTE_AMICI a chi tiene la partita, che le evita (scegliDomande, unaVera: prima le mai viste da nessuno, poi quelle viste solo dagli
  //   amici, poi le sue uscite da più tempo), come la Ruota.
  var VISTE_AMICI = 600;
  function vistePerJoin() { var m = leggiMem(); return { v: m.v.slice(-VISTE_AMICI), g: m.g.slice(-VISTE_AMICI) }; }
  function amiciDa(H) { var a = H && H.visteAmici || {}; return { v: a.v || {}, g: a.g || {} }; }
  var ULTIMA_VISTA = null;
  // (22 dic 2026) è l'UNICO posto dove una domanda diventa «vista»: quando compare sullo schermo, su ogni telefono, anche quello di chi
  // ospita e sullo stesso telefono. Prima chi ospitava le segnava tutte all'inizio: a uscire alla 2ª si bruciavano anche le altre.
  function segnaVista(vm) {
    var q = vm && vm.q; if (!q || !q.id || vm.passo === "ripresa") return;
    if (vm.loc && vm.mano && vm.presa !== vm.mano) return;   // (sullo stesso telefono, «Passa il telefono»: la domanda non si vede ancora)
    var k = q.k + "|" + q.id; if (k === ULTIMA_VISTA) return; ULTIMA_VISTA = k;
    var mem = leggiMem(), l = q.k === "g" ? "g" : "v", tot = (q.k === "g" ? gruppo() : vere()).length, resta = q.k === "g" ? 12 : 25;
    mem[l] = mem[l].filter(function (id) { return id !== q.id; }).concat(q.id).slice(-Math.max(0, tot - resta));   // (come segna: ne restano sempre «resta» mai uscite)
    try { localStorage.setItem(MEM, JSON.stringify(mem)); } catch (e) {}
  }
  // sceglie le domande della partita: prima quelle mai uscite su questo telefono, poi quelle viste solo dagli amici, poi le uscite da
  // più tempo. Le domande sul gruppo stanno in mezzo, mai l'ultima (che vale doppio)
  // ⭐ IL SORTEGGIO CHE SA QUALI SONO BELLE (22 dic 2026, il proprietario: «quelle interessanti sulle curiosità non mi sono mai uscite»; in
  // 10 partite simulate ne usciva poco più di una su 6). Il voto (v) sta nei dati: 3 bella, 2 buona, 1 passabile. Due posti su tre sono
  // per le belle (sempre il primo e l'ultimo), gli altri per le buone; una passabile ogni tanto (RARA). Mai due dello stesso tema di
  // fila e, finché si può, al massimo due dello stesso tema (tre in 10 domande), così il calcio non riempie la partita.
  var RARA = 0.12;
  function postiBelli(n) {   // quali posti vanno alle belle: 2 su 3, sparsi, il primo e l'ultimo sempre
    var q = Math.round(n * 2 / 3), out = [], i;
    for (i = 0; i < n; i++) out.push(false);
    for (i = 0; i < q; i++) out[q < 2 ? n - 1 : Math.round(i * (n - 1) / (q - 1))] = true;
    return out;
  }
  // una domanda vera: gia = le domande già nella partita, voto = quello che serve qui, vicini = i temi che non può avere
  function pescaVera(gia, voto, vicini, usate, viste, tetto) {
    var L = vere().filter(function (d) { return gia.indexOf(d) < 0; }), l = L.filter(function (d) { return vicini.indexOf(d.c) < 0; });
    if (l.length) L = l;
    function stesse(d) { return gia.filter(function (x) { return x.c === d.c; }).length; }
    var nuove = L.filter(function (d) { return usate.indexOf(d.id) < 0; }), mai = nuove.filter(function (d) { return !viste[d.id]; });
    if (mai.length) nuove = mai;
    l = nuove.filter(function (d) { return stesse(d) < tetto; }); if (l.length) nuove = l;
    if (!nuove.length) return L.sort(function (a, b) { return usate.indexOf(a.id) - usate.indexOf(b.id); })[0] || null;   // (tutte uscite: quella uscita da più tempo)
    function dist(d) { return Math.abs((d.v || 2) - voto) + ((d.v || 2) === 1 ? 0.5 : 0); }   // (finite quelle del voto giusto: le più simili, le passabili per ultime)
    var m = Math.min.apply(null, nuove.map(dist));
    return mischia(nuove.filter(function (d) { return dist(d) === m; }))[0];
  }
  function scegliDomande(n, conGruppo, amici) {
    var V = vere(), G = gruppo(), mem = leggiMem(); amici = amici || { v: {}, g: {} };
    if (window.__stimaForza) return window.__stimaForza.map(function (d) {   // (solo le prove e le foto: le domande scelte, per testo)
      var g = /^Che percentuale/.test(d), l = g ? G : V;
      for (var i = 0; i < l.length; i++) if (l[i].d.indexOf(d) === 0) return { k: g ? "g" : "v", id: l[i].id };
      return null;
    }).filter(Boolean);
    var ng = conGruppo && G.length ? Math.min(quanteGruppo(n), G.length) : 0, nv = n - ng;
    var gg = mischia(G.filter(function (d) { return mem.g.indexOf(d.id) < 0 && !amici.g[d.id]; }))
      .concat(mischia(G.filter(function (d) { return mem.g.indexOf(d.id) < 0 && amici.g[d.id]; })),   // 👥 viste solo dagli amici
        mem.g.map(function (id) { return G.filter(function (d) { return d.id === id; })[0]; }).filter(Boolean)).slice(0, ng);
    var vv = [], belli = postiBelli(nv), i;
    for (i = 0; i < nv; i++) {
      var d = pescaVera(vv, belli[i] ? 3 : Math.random() < RARA ? 1 : 2, i ? [vv[i - 1].c] : [], mem.v, amici.v, n >= 10 ? 3 : 2);
      if (!d) break;
      vv.push(d);
    }
    var pos = [], lista = [], iv = 0, ig = 0;
    for (var j = 0; j < ng; j++) pos.push(Math.floor((j + 1) * (n - 1) / (ng + 1)));
    for (i = 0; i < n; i++) {
      if (pos.indexOf(i) >= 0 && gg[ig]) lista.push({ k: "g", id: gg[ig++].id });
      else if (vv[iv]) lista.push({ k: "v", id: vv[iv++].id });
      else if (gg[ig]) lista.push({ k: "g", id: gg[ig++].id });
    }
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
  // 🎯 Centro: entro l'1% del numero vero; nelle percentuali entro 1 punto su 100 (l'1% di 40 sarebbe solo il 40 preciso)
  function tolleranza(dom) { return dom.p ? 1 : dom.r * CENTRO; }
  function esitoVero(dom, linea, fiche, doppia) {
    var r = dom.r, best = Infinity, k = doppia ? 2 : 1, punti = {}, centro = [], vinc = [], vinti = [], fichePt = {};
    linea.forEach(function (s) { best = Math.min(best, Math.abs(s.v - r)); });
    linea.forEach(function (s, i) { if (Math.abs(s.v - r) === best) vinti.push(i); });
    function dai(id, n) { punti[id] = (punti[id] || 0) + n * k; }
    vinti.forEach(function (i) { linea[i].ids.forEach(function (id) { vinc.push(id); dai(id, P_VICINO); }); });
    linea.forEach(function (s) { if (Math.abs(s.v - r) <= tolleranza(dom)) s.ids.forEach(function (id) { centro.push(id); dai(id, P_CENTRO); }); });
    Object.keys(fiche).forEach(function (id) {
      (fiche[id] || []).forEach(function (v) {
        for (var i = 0; i < linea.length; i++) if (linea[i].v === v && vinti.indexOf(i) >= 0) { dai(id, P_FICHE * linea[i].q); fichePt[id] = (fichePt[id] || 0) + P_FICHE * linea[i].q * k; }
      });
    });
    return { k: "v", r: r, x: dom.x || "", u: dom.u || "", vinti: vinti, vinc: vinc, centro: centro, tol: tolleranza(dom), punti: punti, fichePt: fichePt, fiche: fiche, doppia: !!doppia };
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
      guarda: [], prossimi: [], visteAmici: { v: {}, g: {} } };
    var R = LOC ? null : t.ripresa, riprendo = !!(R && R.stato && R.stato.fase && R.stato.fase !== "lobby" && R.stato.players), respiroMs = 0, attesi = [];
    if (riprendo) {
      H = R.stato;
      H.to = null; H.pronta = false; H.rip = H.rip || 0; H.prossimi = [];
      H.visteAmici = amiciDa(R.soloQui && R.soloQui.visteAmici ? R.soloQui : null);   // 👥 (il vice: solo le sue; gli amici che rientrano le rimandano)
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
    // una domanda vera che non c'è già nella partita (prima quelle mai uscite su questo telefono)
    function unaVera() {
      var gia = H.lista.map(function (x) { return x && x.k === "v" ? trova(x) : null; }), V = vere();
      function dati(x) { return x ? V.filter(function (d) { return d.id === x.id; })[0] : null; }
      var vicini = [gia[H.qi - 1], gia[H.qi + 1]].filter(Boolean).map(function (x) { return x.c; });
      var d = pescaVera(gia.map(dati).filter(Boolean), 3, vicini, leggiMem().v, amiciDa(H).v, H.n >= 10 ? 3 : 2);
      if (!d) return null;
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
          if (m.viste && typeof m.viste === "object") ["v", "g"].forEach(function (l) {   // 👥 le domande che ha già visto
            if (Array.isArray(m.viste[l])) m.viste[l].slice(-VISTE_AMICI).forEach(function (x) { if (typeof x === "string" && x.length <= 12) H.visteAmici[l][x] = 1; });
          });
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
        q: q ? { k: q.k, id: q.id, c: q.c, d: q.d, u: q.u, mx: q.k === "v" ? q.m : undefined, p: q.p || undefined } : null,   // mx = il massimo della scala (non dice niente della risposta)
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
      Object.keys(H).forEach(function (k) { if (k !== "to" && k !== "prossimi" && k !== "visteAmici") s[k] = H[k]; });
      s.players = H.players.map(function (p) { return { id: p.id, nome: p.nome, punti: p.punti, col: p.col, via: !!p.via }; });
      t.ricorda(s, { visteAmici: H.visteAmici });   // (👥 solo qui: la copia per il vice resta leggera)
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
      H.lista = scegliDomande(H.n, H.gruppo && presenti().length >= MIN_GRUPPO, amiciDa(H)); H.n = H.lista.length;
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
      // in meno di 4 niente fiche (MIN_FICHE): dalla stima si passa al numero vero, e le quote ×2, ×3 non si vedono
      if (H.linea.length < 2 || presenti().length < MIN_FICHE) { H.linea.forEach(function (s) { delete s.q; }); return rivela(); }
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
        v = q.k === "g" || q.p ? Math.max(0, Math.min(100, v)) : Math.max(1, Math.min(q.m || MAXV, v));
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
        onAperto: function (id) { S.myId = id; cb.myId = id; S.rete.invia({ t: "join", nome: S.nome, omino: t.mioOmino(S.nome), viste: vistePerJoin() }); },   // (👥 le domande che ho già visto)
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
    segnaVista(vm);   // 👥 la domanda che vedo: la ricordo anche da ospite e da chi guarda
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
      for (var f = 0.76, fMin = ui.G ? 0.44 : 0.59, dF = ui.G ? 0.03 : 0.04; b.scrollWidth > b.clientWidth && f > fMin; f -= dF) b.style.fontSize = (f - dF).toFixed(2) + "rem";   // (24 dic: un pixel di troppo bastava a mettere i puntini)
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
        L.righe.forEach(function (x) { if (Math.abs(x.s.v - es.r) <= es.tol) x.nodo.classList.add("centro"); });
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
      if (PCT) { num.textContent = I.val + S.sg; return; }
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
    cibo: ["Cibo", "1f35d", "🍝", "#ff7a2f"], record: ["Record", "1f3c6", "🏆", "#e6b422"], natura: ["Natura", "1f33f", "🌿", "#a3a832"], animali: ["Animali", "1f981", "🦁", "#7cbf3a"],
    calcio: ["Calcio", "26bd", "⚽", "#22b35a"], sport: ["Sport", "1f3c5", "🏅", "#2b8fd0"], scienza: ["Scienza", "1f52c", "🔬", "#1fb59a"], gruppo: ["Su di noi", "1f4ca", "📊", "#3fc7f0"],
    italia: ["Italia", "1f3db", "🏛️", "#3a6bff"], spazio: ["Spazio", "1f680", "🚀", "#7a5be0"], arte: ["Arte", "1f3a8", "🎨", "#c04bd6"],
    spettacolo: ["Spettacolo", "1f3ac", "🎬", "#ff5fa2"], corpo: ["Corpo umano", "1fac0", "🫀", "#e8434a"], storia: ["Storia", "1f4dc", "📜", "#b07a4a"],
    italiani: ["Gli italiani", "1f6f5", "🛵", "#3a6bff"]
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
    descrizione: "Quante volte al minuto batte il cuore di un colibrì? Tutti danno un numero in segreto, poi il numero vero sale: vince chi ci va più vicino.",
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
      "A ogni domanda c'è un <b>numero</b> da indovinare. Ognuno dà il suo <b>in segreto</b>: <b>riempi la colonna</b> col dito (va da 1 a un numero assurdo per quella domanda, o da 0 a 100 nelle percentuali); sui numeri grandi fermati un attimo per la <b>precisione</b>, e con ‹ › sistemi l'ultima cifra.",
            "Il numero vero <b>sale</b> tra le stime: la più vicina prende <b>+300</b>, e chi ci va entro l'1% fa <b>🎯 Centro! +200</b> (nelle domande «su 100» basta sbagliare di 1).",
      "<b>Da 4 giocatori in su</b> ci sono anche le <b>fiche</b>: prima del numero vero ognuno ne punta <b>2</b> sulla stima che secondo lui va più vicino (anche la sua). Ogni fiche giusta vale <b>100 × la quota</b>: <b>×2</b> in mezzo, <b>×3</b> e <b>×4</b> verso i lati.",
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

