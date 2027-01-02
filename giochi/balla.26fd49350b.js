/* =========================================================
   DATI — Le notizie de "La Balla Colossale".
   Ogni notizia è VERA (controllata) ma incredibile:
     domanda      -> la frase con il pezzo mancante: finisce con "..."
                     (oppure ha "___" nel punto dove va il pezzo)
     rispostaVera -> il pezzo mancante, scritto come lo scriverebbe un giocatore:
                     corto (massimo 45 lettere), minuscolo all'inizio (tranne i nomi), senza punto finale.
     balleCasa    -> 3 risposte FALSE ma credibili, scritte dalla "redazione": il gioco le aggiunge quando le
                     risposte sono poche (pochi giocatori, chi non scrive, balle uguali). Massimo 45 lettere.
     cat          -> l'argomento, per «🎯 Sceglie chi è ultimo»: animali, storia, italia, scienza, mondo, spettacolo, invenzioni.
   ========================================================= */
window.SG_BALLA = [
  { domanda: "Nel 1932 l'esercito australiano ha combattuto una vera guerra, con le mitragliatrici, contro...", rispostaVera: "gli emù", balleCasa: ["i canguri", "le cavallette", "i conigli"], cat: "animali" },
  { domanda: "L'animale simbolo della Scozia è...", rispostaVera: "l'unicorno", balleCasa: ["il grifone", "la fenice", "il drago alato"], cat: "animali" },
  { domanda: "Nell'Ottocento, in America, c'era un medico che consigliava il ketchup come...", rispostaVera: "medicina per il mal di pancia", balleCasa: ["colluttorio per i denti", "crema per le scottature", "tonico per far crescere i capelli"], cat: "invenzioni" },
  { domanda: "Il nome completo della bambola Barbie è...", rispostaVera: "Barbara Millicent Roberts", balleCasa: ["Barbara Ann Johnson", "Barbara Louise Miller", "Bernadette Mary Smith"], cat: "invenzioni" },
  { domanda: "Gli astronauti delle missioni Apollo hanno lasciato sulla Luna anche...", rispostaVera: "96 sacchetti di pipì e cacca", balleCasa: ["73 paia di calzini sporchi", "55 spazzolini da denti usati", "120 tubetti di crema vuoti"], cat: "scienza" },
  { domanda: "Il polpo ha tre cuori, e il suo sangue è di colore...", rispostaVera: "blu", balleCasa: ["verde", "giallo", "trasparente"], cat: "animali" },
  { domanda: "Il vombato, un animaletto australiano, è famoso perché fa la cacca...", rispostaVera: "a forma di cubetti", balleCasa: ["a forma di spirale", "a forma di dischetti piatti", "a forma di cilindri lunghi"], cat: "animali" },
  { domanda: "D'estate, col caldo, la Torre Eiffel...", rispostaVera: "diventa un pochino più alta", balleCasa: ["cambia leggermente colore", "fischia a ogni folata di vento", "perde decine di bulloni"], cat: "mondo" },
  { domanda: "Le lontre marine, per non allontanarsi mentre dormono sull'acqua...", rispostaVera: "si tengono per mano", balleCasa: ["si legano le code a due a due", "si ancorano al fondo con un sasso", "dormono tutti in un grande cerchio"], cat: "animali" },
  { domanda: "In Giappone c'è un'isola abitata quasi soltanto da...", rispostaVera: "conigli", balleCasa: ["tartarughe", "pavoni", "capre"], cat: "animali" },
  { domanda: "Il primo oggetto venduto su eBay, nel 1995, è stato...", rispostaVera: "un puntatore laser rotto", balleCasa: ["un vecchio walkman rotto", "una lattina di Coca-Cola vuota", "una bambola Barbie usata"], cat: "invenzioni" },
  { domanda: "Il nome LEGO viene da due parole danesi che vogliono dire...", rispostaVera: "gioca bene", balleCasa: ["mattoncino felice", "costruisci sognando", "piccolo mondo"], cat: "invenzioni" },
  { domanda: "Nel 1518, a Strasburgo, decine di persone si misero a ballare per strada e...", rispostaVera: "non riuscivano più a fermarsi", balleCasa: ["ridevano senza motivo", "cadevano addormentati in piedi", "si lanciavano nelle fontane"], cat: "storia" },
  { domanda: "Cleopatra è vissuta più vicina all'invenzione dell'iPhone che...", rispostaVera: "alla costruzione delle piramidi", balleCasa: ["alla fondazione di Roma", "alla guerra di Troia", "alla costruzione del Partenone"], cat: "storia" },
  { domanda: "Nel Medioevo, in Francia, si facevano veri processi in tribunale anche contro...", rispostaVera: "i maiali", balleCasa: ["i fantasmi", "le statue dei santi", "i fiumi che straripavano"], cat: "storia" },
  { domanda: "In Giappone Pac-Man all'inizio si chiamava...", rispostaVera: "Puck-Man", balleCasa: ["Gobble-Man", "Munch-Man", "Chomp-Man"], cat: "spettacolo" },
  { domanda: "I fenicotteri nascono grigi e diventano rosa perché...", rispostaVera: "mangiano gamberetti e alghe", balleCasa: ["prendono tanto sole", "si rotolano nel fango rosso", "bevono acqua salata"], cat: "animali" },
  { domanda: "Durante la Seconda guerra mondiale, la futura regina Elisabetta II faceva...", rispostaVera: "la meccanica di camion", balleCasa: ["la cuoca per i soldati", "la pilota di aerei", "la telefonista dell'esercito"], cat: "storia" },
  { domanda: "In Svizzera la legge vieta di tenere da solo, senza un compagno...", rispostaVera: "un porcellino d'India", balleCasa: ["un gatto", "una tartaruga", "un criceto"], cat: "animali" },
  { domanda: "Walt Disney all'inizio voleva chiamare Topolino...", rispostaVera: "Mortimer", balleCasa: ["Marvin", "Max", "Ratty"], cat: "spettacolo" },
  { domanda: "Nel 1977 un astronomo ricevette un segnale così strano dallo spazio che accanto scrisse...", rispostaVera: "Wow!", balleCasa: ["Aiuto!", "Ciao!", "Chi va là?"], cat: "scienza" },
  { domanda: "La parola «robot» viene dal ceco e in origine voleva dire...", rispostaVera: "lavoro forzato", balleCasa: ["uomo di ferro", "servo che non dorme", "giocattolo a molla"], cat: "invenzioni" },
  { domanda: "Il cuore della balenottera azzurra, il più grande di tutti gli animali, pesa circa ___ chili.", rispostaVera: "180", balleCasa: ["90", "350", "500"], cat: "animali" },
  { domanda: "Nel 1814, a Londra, otto persone morirono in un'inondazione di...", rispostaVera: "birra", balleCasa: ["latte", "vino rosso", "olio"], cat: "storia" },
  { domanda: "Durante la Seconda guerra mondiale l'esercito polacco arruolò come soldato...", rispostaVera: "un orso bruno", balleCasa: ["un cammello", "un lupo grigio", "un cinghiale"], cat: "animali" },
  { domanda: "Secondo le memorie di un suo generale, nel 1807 Napoleone fu messo in fuga da...", rispostaVera: "centinaia di conigli", balleCasa: ["un gregge di pecore", "uno sciame di api", "un branco di oche"], cat: "storia" },
  { domanda: "La cittadina di Talkeetna, in Alaska, ha avuto per vent'anni come sindaco onorario...", rispostaVera: "un gatto", balleCasa: ["un alce", "un pappagallo", "un cavallo"], cat: "animali" },
  { domanda: "Negli anni '60 la CIA provò davvero, con un'operazione chirurgica, a trasformare in una spia...", rispostaVera: "un gatto con un microfono nell'orecchio", balleCasa: ["un pappagallo che ripeteva tutto", "un cane con un microfono nel collare", "un topo con una radiolina nascosta"], cat: "animali" },
  { domanda: "Fino al 1920, alle Olimpiadi si davano le medaglie anche nel...", rispostaVera: "tiro alla fune", balleCasa: ["salto della corda", "corsa nei sacchi", "tiro con la fionda"], cat: "spettacolo" },
  { domanda: "Nel 2007 una donna americana ha celebrato il suo matrimonio con...", rispostaVera: "la Torre Eiffel", balleCasa: ["la Statua della Libertà", "il Colosseo", "il Taj Mahal"], cat: "mondo" },
  { domanda: "Nel 1971, durante la missione Apollo 14, l'astronauta Alan Shepard sulla Luna giocò a...", rispostaVera: "golf", balleCasa: ["calcio", "frisbee", "baseball"], cat: "scienza" },
  { domanda: "Nel 1989, in cambio di bibite, la Pepsi ricevette dall'Unione Sovietica...", rispostaVera: "17 sottomarini", balleCasa: ["100 carri armati", "30 elicotteri da guerra", "una base militare"], cat: "invenzioni" },
  { domanda: "Nel 2008 la Guardia del Re di Norvegia ha nominato cavaliere...", rispostaVera: "un pinguino", balleCasa: ["un cane da slitta", "un alce", "un cavallo"], cat: "animali" },
  { domanda: "Prima che esistesse la gomma, per cancellare i segni della matita si usava...", rispostaVera: "la mollica di pane", balleCasa: ["la cenere del camino", "una fetta di patata", "un batuffolo di lana"], cat: "invenzioni" },
  { domanda: "In Colombia, sopra il Rio Negro, per andare a scuola alcuni bambini attraversavano la valle...", rispostaVera: "appesi a un cavo d'acciaio", balleCasa: ["a dorso d'asino", "su un ponte di corde", "in barca lungo un fiume"], cat: "mondo" },
  { domanda: "Nel 1952 la carica di presidente di Israele venne offerta a...", rispostaVera: "Albert Einstein", balleCasa: ["Charlie Chaplin", "Marc Chagall", "Leonard Bernstein"], cat: "storia" },
  { domanda: "In Giappone c'è un museo pieno di...", rispostaVera: "sassi che sembrano facce", balleCasa: ["chiavi perse", "denti di animali", "ombrelli dimenticati"], cat: "mondo" },
  { domanda: "Nel 1945 l'ingegnere giapponese Tsutomu Yamaguchi sopravvisse a...", rispostaVera: "due bombe atomiche", balleCasa: ["un terremoto e uno tsunami", "un naufragio e un incendio", "due deragliamenti di treno"], cat: "storia" },
  { domanda: "Alla fine dell'Ottocento la Bayer vendeva l'eroina come...", rispostaVera: "sciroppo per la tosse", balleCasa: ["caramella per bambini", "rimedio contro il mal di mare", "tisana per dormire"], cat: "scienza" },
  { domanda: "All'Università di Oxford si faceva già lezione prima che nascesse...", rispostaVera: "l'impero degli Aztechi", balleCasa: ["Carlo Magno", "Maometto", "la caduta dell'impero romano"], cat: "storia" },
  { domanda: "La Nintendo è nata nel 1889, in Giappone, per vendere...", rispostaVera: "carte da gioco", balleCasa: ["riso", "biciclette", "ombrelli"], cat: "invenzioni" },
  { domanda: "Le arachidi si servono con la frutta secca, ma per i botanici sono in realtà...", rispostaVera: "legumi, come i fagioli", balleCasa: ["tuberi, come le patate", "bacche secche", "semi di girasole"], cat: "scienza" },
  { domanda: "Nel 1897 la macchina per lo zucchero filato la inventarono un pasticciere e...", rispostaVera: "un dentista", balleCasa: ["un fabbro", "un elettricista", "un fruttivendolo"], cat: "invenzioni" },
  { domanda: "La mamma di Buzz Aldrin, il secondo uomo sulla Luna, da ragazza di cognome faceva...", rispostaVera: "Moon, cioè Luna", balleCasa: ["Star, cioè Stella", "Sky, cioè Cielo", "Sun, cioè Sole"], cat: "scienza" },
  { domanda: "Ed Headrick, il papà del frisbee moderno, ha voluto che le sue ceneri fossero...", rispostaVera: "trasformate in frisbee", balleCasa: ["lanciate da un aereo", "sparse su un campo da golf", "chiuse in un trofeo"], cat: "invenzioni" },
  { domanda: "La noce moscata, mangiata in grandi quantità, può far venire...", rispostaVera: "le allucinazioni", balleCasa: ["il singhiozzo", "il mal di mare", "il naso chiuso"], cat: "scienza" },
  { domanda: "Mille anni fa i tacchi alti li portavano...", rispostaVera: "i cavalieri persiani", balleCasa: ["i monaci tibetani", "i contadini cinesi", "i marinai vichinghi"], cat: "storia" },
  { domanda: "L'accendino del chimico tedesco Döbereiner, nato nel 1823, arrivò prima...", rispostaVera: "dei fiammiferi da sfregare", balleCasa: ["della macchina a vapore", "del paracadute", "della pila elettrica"], cat: "invenzioni" },
  { domanda: "In Giappone si coltivano angurie a forma di...", rispostaVera: "cubo", balleCasa: ["ciambella", "diamante", "ananas"], cat: "mondo" },
  { domanda: "I gatti non riescono a sentire il sapore...", rispostaVera: "dolce", balleCasa: ["salato", "amaro", "acido"], cat: "animali" },
  { domanda: "In Vietnam e in Thailandia le arance mature sono spesso...", rispostaVera: "verdi", balleCasa: ["rosse", "rosa", "bianche"], cat: "mondo" },
  { domanda: "Uno studio inglese ha scoperto che le mucche sono meno stressate quando stanno vicino...", rispostaVera: "alla loro migliore amica", balleCasa: ["a un cane pastore", "a un vitello appena nato", "al contadino"], cat: "animali" },
  { domanda: "Le impronte digitali dei koala sono così simili alle nostre che...", rispostaVera: "si confondono anche al microscopio", balleCasa: ["hanno ingannato la polizia in un furto", "possono sbloccare certi smartphone", "un tribunale le ha accettate come prova"], cat: "animali" },
  { domanda: "Il Paese con più piramidi al mondo non è l'Egitto, ma...", rispostaVera: "il Sudan", balleCasa: ["l'Etiopia", "la Libia", "il Sudafrica"], cat: "storia" },
  { domanda: "Lo stato americano più vicino all'Africa è...", rispostaVera: "il Maine", balleCasa: ["la Florida", "il Texas", "la Georgia"], cat: "mondo" },
  { domanda: "Nel suo primo videogioco, Donkey Kong del 1981, Super Mario si chiamava...", rispostaVera: "Jumpman", balleCasa: ["Hammer-Man", "Mr. Jumpy", "Plumber Joe"], cat: "spettacolo" },
  { domanda: "Un barbiere americano vendette di nascosto, per 3.000 dollari, i capelli tagliati a...", rispostaVera: "Neil Armstrong", balleCasa: ["Muhammad Ali", "John Glenn", "Frank Sinatra"], cat: "scienza" },
  { domanda: "Sotto la pelliccia bianca, la pelle degli orsi polari è...", rispostaVera: "nera", balleCasa: ["rosa", "grigia", "marrone chiaro"], cat: "animali" },
  { domanda: "L'uccellino azzurro di Twitter aveva un nome: si chiamava...", rispostaVera: "Larry", balleCasa: ["Tweety", "Bob", "Blu"], cat: "invenzioni" },
  { domanda: "Nel 2002 l'Arabia Saudita, piena di deserti, si fece mandare dall'Australia un carico di...", rispostaVera: "cammelli", balleCasa: ["cactus", "canguri vivi", "vino bianco"], cat: "animali" },
  { domanda: "Nel 1896, in Inghilterra, il primo automobilista multato per eccesso di velocità andava a...", rispostaVera: "13 km all'ora", balleCasa: ["30 km all'ora", "6 km all'ora", "50 km all'ora"], cat: "storia" },
  { domanda: "L'unica lettera dell'alfabeto che non compare nel nome di nessuno dei 50 stati americani è...", rispostaVera: "la Q", balleCasa: ["la Z", "la X", "la J"], cat: "mondo" },
  { domanda: "Il nome Google viene da «googol», un numero che è...", rispostaVera: "un 1 seguito da cento zeri", balleCasa: ["un 1 seguito da mille zeri", "un 1 seguito da dodici zeri", "un 1 seguito da un milione di zeri"], cat: "invenzioni" },
  { domanda: "Secondo suo fratello, la banda di Pablo Escobar spendeva 2.500 dollari al mese solo per comprare...", rispostaVera: "elastici per le banconote", balleCasa: ["buste di plastica per i soldi", "carta da regalo", "valigette per i soldi"], cat: "storia" },
  { domanda: "Nel 1999 la NASA perse una sonda su Marte da 125 milioni di dollari perché due squadre di ingegneri si erano dimenticate di...", rispostaVera: "usare le stesse unità di misura", balleCasa: ["sincronizzare gli orologi di bordo", "aggiornare il software di bordo", "caricare la mappa giusta di Marte"], cat: "scienza" },
  { domanda: "Nel film dei Monty Python sul Sacro Graal non c'erano i soldi per i cavalli: il rumore degli zoccoli lo facevano con...", rispostaVera: "due noci di cocco", balleCasa: ["due tazze da tè", "due scarpe di legno", "due cucchiai"], cat: "spettacolo" },
  { domanda: "In Inghilterra, quando non tutti avevano la sveglia, c'era chi per mestiere svegliava la gente tirando contro le finestre...", rispostaVera: "piselli secchi con una cerbottana", balleCasa: ["noccioline con la fionda", "palline di carta", "sassolini con l'elastico"], cat: "storia" },
  { domanda: "L'antenata della motosega, a fine Settecento, era una sega a mano che un medico scozzese usava durante...", rispostaVera: "il parto", balleCasa: ["le autopsie", "la vendemmia", "le guerre"], cat: "invenzioni" },
  { domanda: "Nel 1974 il primo prodotto della storia letto col codice a barre alla cassa di un supermercato fu...", rispostaVera: "un pacchetto di gomme da masticare", balleCasa: ["una scatola di cereali", "una lattina di Coca-Cola", "un pacco di biscotti"], cat: "invenzioni" },
  { domanda: "Se un astronauta piange nello spazio, le lacrime non scendono ma...", rispostaVera: "restano attaccate all'occhio", balleCasa: ["evaporano subito", "volano via a bollicine", "scorrono lente fino al mento"], cat: "scienza" },
  { domanda: "Nella Prima guerra mondiale gli inglesi chiamarono i carri armati «tank» per far credere alle spie che fossero...", rispostaVera: "cisterne per l'acqua", balleCasa: ["trattori per i campi", "caldaie per le navi", "pompe antincendio"], cat: "storia" },
  { domanda: "Nel 1998 la Sony corse a modificare le nuove videocamere: la modalità notturna, usata di giorno, permetteva di...", rispostaVera: "vedere attraverso i vestiti", balleCasa: ["vedere i fantasmi", "registrare i sogni", "fotografare le stelle di giorno"], cat: "invenzioni" },
  { domanda: "Nel 2006 un australiano ha messo in vendita su eBay...", rispostaVera: "la Nuova Zelanda", balleCasa: ["la Tasmania", "la Corsica", "l'isola di Pasqua"], cat: "mondo" },
  { domanda: "A Longyearbyen, una cittadina vicino al Polo Nord, dal 1950 è vietato...", rispostaVera: "farsi seppellire", balleCasa: ["piantare alberi", "fare il bagno in mare", "tenere accese le luci di notte"], cat: "mondo" },
  { domanda: "Nel 1995 un uomo rapinò due banche a Pittsburgh convinto di essere invisibile alle telecamere perché si era spalmato in faccia...", rispostaVera: "succo di limone", balleCasa: ["colla", "dentifricio", "maionese"], cat: "storia" },
  { domanda: "La guerra più breve della storia, tra l'Inghilterra e Zanzibar nel 1896, è durata...", rispostaVera: "38 minuti", balleCasa: ["52 minuti", "un'ora e un quarto", "12 minuti"], cat: "storia" },
  { domanda: "Nel 1975 un americano è diventato milionario vendendo sassi in scatole di cartone come se fossero...", rispostaVera: "animali domestici", balleCasa: ["uova di dinosauro", "pietre magiche", "pezzi di Luna"], cat: "invenzioni" },
  { domanda: "Nell'antica Cina chi allevava i carlini cercava di ottenere, con le rughe sulla loro fronte...", rispostaVera: "il simbolo cinese di principe", balleCasa: ["il simbolo cinese di fortuna", "il numero otto", "un drago"], cat: "animali" },
  { domanda: "Il mammifero più trafficato illegalmente al mondo non è l'elefante né il rinoceronte, ma...", rispostaVera: "il pangolino", balleCasa: ["il ghepardo", "il gorilla", "il lemure"], cat: "animali" },
  { domanda: "In una chiesa di Halberstadt, in Germania, dal 2001 suona un brano per organo che finirà nell'anno...", rispostaVera: "2640", balleCasa: ["2540", "2780", "3000"], cat: "spettacolo" },
  { domanda: "In un esperimento, alcuni piccioni hanno imparato a distinguere i quadri di Picasso da quelli di...", rispostaVera: "Monet", balleCasa: ["Van Gogh", "Rembrandt", "Leonardo"], cat: "animali" },
  { domanda: "Il capo panettiere del Titanic si salvò dall'acqua gelida: secondo la leggenda fu merito di tutto il...", rispostaVera: "whisky", balleCasa: ["brandy", "rum", "gin"], cat: "storia" },
  { domanda: "Nel 1838 Edgar Allan Poe scrisse di alcuni naufraghi che mangiano un compagno. Nel 1884 successe davvero, e la vittima aveva...", rispostaVera: "lo stesso nome del personaggio di Poe", balleCasa: ["lo stesso compleanno di Poe", "la stessa età del personaggio", "una cicatrice come il personaggio"], cat: "storia" },
  { domanda: "Il volo di linea più corto del mondo, tra due isole della Scozia, dura...", rispostaVera: "un minuto e mezzo", balleCasa: ["dieci minuti", "venti secondi", "tre minuti"], cat: "mondo" },
  { domanda: "Tornati dalla Luna nel 1969, gli astronauti dell'Apollo 11 dovettero dichiarare le rocce lunari...", rispostaVera: "alla dogana delle Hawaii", balleCasa: ["alla dogana di Houston", "al museo di Washington", "alla polizia della Florida"], cat: "scienza" },
  { domanda: "Erno Rubik, l'inventore del cubo di Rubik, per risolverlo la prima volta ci mise...", rispostaVera: "un mese", balleCasa: ["una settimana", "tre mesi", "mezzo anno"], cat: "invenzioni" },
  { domanda: "Nel 2001 la Pizza Hut, per farsi pubblicità, riuscì a far consegnare una pizza...", rispostaVera: "sulla Stazione Spaziale", balleCasa: ["sull'Everest", "al Polo Sud", "in fondo al mare"], cat: "invenzioni" },
  { domanda: "Negli anni '40 l'ingegnere Percy Spencer capì che le microonde potevano cuocere quando in tasca gli si sciolse...", rispostaVera: "una barretta dolce", balleCasa: ["un panetto di burro", "un pezzo di formaggio", "un gelato confezionato"], cat: "invenzioni" },
  { domanda: "Secondo gli scienziati, il profumo dell'erba appena tagliata è il modo in cui le piante...", rispostaVera: "chiedono aiuto", balleCasa: ["si salutano", "avvisano del freddo in arrivo", "attirano le api"], cat: "scienza" },
  { domanda: "I semi di mela, masticati in grandi quantità, sono velenosi perché nella pancia liberano...", rispostaVera: "cianuro", balleCasa: ["arsenico", "mercurio", "piombo"], cat: "scienza" },
  { domanda: "Nella stanza senza eco della Microsoft, che nel 2015 fu la più silenziosa del mondo, si sente...", rispostaVera: "il battito del proprio cuore", balleCasa: ["l'eco della propria voce", "i passi di chi cammina sopra", "il ronzio delle lampade"], cat: "scienza" },
  { domanda: "Le dentiere di George Washington non erano di legno: erano fatte di avorio, metallo e...", rispostaVera: "denti umani veri", balleCasa: ["conchiglie", "gesso", "pezzi di madreperla"], cat: "storia" },
  { domanda: "Il canguro ha una coda grossa e zampe lunghissime: per questo, a parte qualche passetto, non riesce a...", rispostaVera: "andare all'indietro", balleCasa: ["nuotare", "saltare da fermo", "stare in piedi a lungo"], cat: "animali" },
  { domanda: "L'occhio dello struzzo è più grande del suo...", rispostaVera: "cervello", balleCasa: ["cuore", "stomaco", "becco"], cat: "animali" },
  { domanda: "Le farfalle sentono il sapore dei fiori con...", rispostaVera: "le zampe", balleCasa: ["le ali", "la pancia", "la schiena"], cat: "animali" },
  { domanda: "Nel 1999 i fondatori di Google provarono a vendere tutta l'azienda per un milione di dollari, ma la società Excite...", rispostaVera: "rifiutò", balleCasa: ["non rispose mai", "perse la lettera", "sparì per un anno"], cat: "invenzioni" },
  { domanda: "Per riposare senza annegare, i delfini dormono con...", rispostaVera: "un occhio aperto", balleCasa: ["la coda legata a un'alga", "la pancia all'aria", "la bocca aperta"], cat: "animali" },
  { domanda: "Il colibrì è considerato l'unico uccello capace di volare davvero, e non solo per un attimo...", rispostaVera: "all'indietro", balleCasa: ["a occhi chiusi", "a testa in giù", "senza muovere le ali"], cat: "animali" },
  { domanda: "Le stelle marine non hanno...", rispostaVera: "il cervello", balleCasa: ["la bocca", "lo stomaco", "lo scheletro"], cat: "animali" },
  { domanda: "Le rane, per riuscire a inghiottire il cibo, si aiutano spingendo giù...", rispostaVera: "gli occhi", balleCasa: ["le dita dei piedi", "i polmoni", "le narici"], cat: "animali" },
  { domanda: "Gli squali esistono da così tanto tempo che sono più antichi...", rispostaVera: "degli alberi", balleCasa: ["delle meduse", "delle spugne di mare", "dei coralli"], cat: "animali" },
  { domanda: "La giraffa, con quel collo lunghissimo, ha nel collo lo stesso numero di vertebre...", rispostaVera: "di un essere umano", balleCasa: ["di un serpente", "di un pollo", "di un cigno"], cat: "animali" },
  { domanda: "Dentro la crisalide, prima di diventare farfalla, il bruco...", rispostaVera: "si scioglie quasi tutto in una poltiglia", balleCasa: ["si stacca la pelle e ne fa un mantello", "si cuce le ali con la sua stessa seta", "dorme a testa in giù per sei mesi"], cat: "animali" },
  { domanda: "Le formiche non hanno...", rispostaVera: "i polmoni", balleCasa: ["il cuore", "lo stomaco", "il cervello"], cat: "animali" },
  { domanda: "Gli scienziati hanno scoperto che i ratti, quando gli si fa il solletico...", rispostaVera: "ridono", balleCasa: ["starnutiscono", "si arrabbiano", "restano fermi come statue"], cat: "animali" },
  { domanda: "Secondo gli esperimenti degli scienziati, le strisce delle zebre servono soprattutto a...", rispostaVera: "tenere lontani i tafani", balleCasa: ["spaventare i coccodrilli", "riconoscere la mamma", "confondere i leoni"], cat: "animali" },
  { domanda: "Il pesce rosso non ha la memoria di tre secondi: si ricorda le cose per...", rispostaVera: "mesi", balleCasa: ["un minuto", "trenta secondi", "un'ora"], cat: "animali" },
  { domanda: "L'animale con il morso più forte mai misurato è...", rispostaVera: "il coccodrillo marino", balleCasa: ["il leone", "l'ippopotamo", "la iena"], cat: "animali" },
  { domanda: "I fenicotteri, per filtrare il cibo nell'acqua, mangiano...", rispostaVera: "a testa in giù", balleCasa: ["con gli occhi chiusi", "in volo", "solo all'alba"], cat: "animali" },
  { domanda: "Una piccola medusa, la Turritopsis, è chiamata «immortale» perché...", rispostaVera: "può tornare giovane", balleCasa: ["nessun animale riesce a mangiarla", "resiste a qualsiasi veleno", "vive protetta dentro una conchiglia"], cat: "animali" },
  { domanda: "In bocca, le lumache hanno migliaia di...", rispostaVera: "denti", balleCasa: ["ventose", "peli sottilissimi", "piccoli aculei"], cat: "animali" },
  { domanda: "Il cavalluccio marino è uno dei pochi animali in cui a partorire è...", rispostaVera: "il papà", balleCasa: ["il più vecchio", "la zia", "il fratello maggiore"], cat: "animali" },
  { domanda: "I gufi non riescono a muovere...", rispostaVera: "gli occhi", balleCasa: ["il collo", "le palpebre", "la lingua"], cat: "animali" },
  { domanda: "Un elefante adulto non riesce a...", rispostaVera: "saltare", balleCasa: ["nuotare", "sdraiarsi", "camminare all'indietro"], cat: "animali" },
  { domanda: "Il bradipo scende dall'albero più o meno una volta alla settimana per...", rispostaVera: "fare la cacca", balleCasa: ["bere", "partorire", "cercare un compagno"], cat: "animali" },
  { domanda: "La lingua del camaleonte può essere lunga...", rispostaVera: "il doppio del suo corpo", balleCasa: ["la metà del suo corpo", "cinque volte il suo corpo", "dieci volte il suo corpo"], cat: "animali" },
  { domanda: "In tutta la sua vita, un'ape produce più o meno...", rispostaVera: "un dodicesimo di cucchiaino di miele", balleCasa: ["un quarto di cucchiaino di miele", "un cucchiaio di miele", "una tazzina di miele"], cat: "animali" },
  { domanda: "Alcune tartarughe d'acqua, per restare immerse più a lungo, riescono a respirare anche con...", rispostaVera: "il sedere", balleCasa: ["il guscio", "gli occhi", "l'ombelico"], cat: "animali" },
  { domanda: "Secondo gli scienziati, tra gli animali di oggi uno dei parenti più stretti del tirannosauro è...", rispostaVera: "la gallina", balleCasa: ["il camaleonte", "la lucertola", "il varano"], cat: "animali" },
  { domanda: "Nel 2006 in Islanda è stata pescata una vongola che aveva...", rispostaVera: "507 anni", balleCasa: ["312 anni", "185 anni", "640 anni"], cat: "animali" },
  { domanda: "I pesci pagliaccio, come Nemo, quando diventano adulti all'inizio sono tutti...", rispostaVera: "maschi", balleCasa: ["femmine", "tutti neri", "tutti bianchi"], cat: "animali" },
  { domanda: "Gli scoiattoli dimenticano dove hanno nascosto tante ghiande, e così...", rispostaVera: "piantano tanti alberi", balleCasa: ["il bosco diventa più piccolo", "gli alberi crescono storti", "le querce fanno meno ghiande"], cat: "animali" },
  { domanda: "Gli ippopotami si coprono di una specie di sudore che, dopo pochi minuti, diventa di colore...", rispostaVera: "rosso", balleCasa: ["blu", "verde", "giallo"], cat: "animali" },
  { domanda: "Appena nato, il cucciolo di canguro è grande...", rispostaVera: "come un fagiolo", balleCasa: ["come una noce", "come un topolino", "come una mela"], cat: "animali" },
  { domanda: "Il papà pinguino imperatore, per tenere al caldo l'uovo...", rispostaVera: "lo tiene sui piedi per due mesi", balleCasa: ["lo tiene sotto le ali per due mesi", "lo tiene nel becco per due mesi", "lo nasconde nella neve per due mesi"], cat: "animali" },
  { domanda: "In Italia è vietato cercare i tartufi con i maiali perché...", rispostaVera: "rovinano il terreno", balleCasa: ["fanno troppo rumore", "sono animali protetti", "attirano i lupi"], cat: "italia" },
  { domanda: "Il gorilla Koko, che parlava con i gesti, come animale domestico aveva...", rispostaVera: "un gattino", balleCasa: ["un pappagallo", "un coniglio nano", "un pesce rosso"], cat: "animali" },
  { domanda: "Il cane Hachiko aspettò il padrone, ormai morto, alla stazione di Shibuya, a Tokyo, per...", rispostaVera: "quasi dieci anni", balleCasa: ["tre anni", "quasi sette anni", "quasi quindici anni"], cat: "animali" },
  { domanda: "Il gatto più vecchio registrato dal Guinness dei primati, l'americana Creme Puff, è vissuto...", rispostaVera: "38 anni", balleCasa: ["31 anni", "27 anni", "43 anni"], cat: "animali" },
  { domanda: "Il cane più vecchio riconosciuto dal Guinness dei primati, Bluey, un cane da pastore australiano, è vissuto...", rispostaVera: "29 anni", balleCasa: ["24 anni", "33 anni", "27 anni"], cat: "animali" },
  { domanda: "I koala arrivano a dormire anche ___ ore al giorno.", rispostaVera: "22", balleCasa: ["8", "12", "14"], cat: "animali" },
  { domanda: "Il poeta romano Catullo prende in giro un uomo dai denti bianchissimi: secondo lui se li lava con...", rispostaVera: "la pipì", balleCasa: ["il vino", "l'aceto", "il latte di capra"], cat: "storia" },
  { domanda: "Secondo lo storico greco Erodoto, in Egitto, quando moriva il gatto di casa, chi ci abitava per lutto...", rispostaVera: "si radeva le sopracciglia", balleCasa: ["digiunava una settimana", "si vestiva di bianco", "dormiva per terra per un mese"], cat: "storia" },
  { domanda: "La Torre di Pisa ha cominciato a pendere...", rispostaVera: "mentre la stavano costruendo", balleCasa: ["dopo un terremoto", "durante la Seconda guerra mondiale", "dopo una grande alluvione"], cat: "italia" },
  { domanda: "Gli elmi con le corna dei Vichinghi, che in realtà non li portavano, sono diventati famosi grazie a...", rispostaVera: "un costumista dell'opera", balleCasa: ["un pittore italiano", "un regista di Hollywood", "un archeologo inglese"], cat: "storia" },
  { domanda: "Il futuro presidente americano Abraham Lincoln, da giovane, era famoso per quanto era forte nella...", rispostaVera: "lotta", balleCasa: ["boxe", "scherma", "corsa a ostacoli"], cat: "storia" },
  { domanda: "Alle Olimpiadi di Parigi del 1900 c'era anche la gara di tiro a...", rispostaVera: "piccioni vivi", balleCasa: ["piattelli di argilla", "conigli vivi", "bottiglie di vetro"], cat: "spettacolo" },
  { domanda: "Alle Olimpiadi del 1900, nella Senna, si fece una gara di...", rispostaVera: "nuoto a ostacoli", balleCasa: ["tuffi da un ponte", "regate di canoa", "nuoto con i vestiti"], cat: "spettacolo" },
  { domanda: "Michelangelo ha dipinto il soffitto della Cappella Sistina...", rispostaVera: "in piedi", balleCasa: ["sdraiato", "in ginocchio", "seduto"], cat: "italia" },
  { domanda: "Quando nel 1911 rubarono la Gioconda, tra i sospettati interrogati dalla polizia c'era...", rispostaVera: "Pablo Picasso", balleCasa: ["Claude Monet", "Edgar Degas", "Gabriele D'Annunzio"], cat: "storia" },
  { domanda: "Qualche secolo fa i medici, per capire che malattia avevi, a volte...", rispostaVera: "assaggiavano la tua pipì", balleCasa: ["ti annusavano i capelli", "ti misuravano la lunghezza delle dita", "ti leggevano le unghie"], cat: "storia" },
  { domanda: "Gli antichi Romani mangiavano come prelibatezza...", rispostaVera: "ghiri ripieni", balleCasa: ["lucertole fritte", "occhi di pecora", "ranocchi in salsa di miele"], cat: "storia" },
  { domanda: "In Russia lo zar Pietro il Grande mise una tassa sulla...", rispostaVera: "barba", balleCasa: ["pancia", "risata", "neve"], cat: "storia" },
  { domanda: "Nell'Inghilterra del Settecento c'era una tassa sulle ___, e tanti le murarono per non pagarla.", rispostaVera: "finestre", balleCasa: ["porte", "scale", "tende"], cat: "storia" },
  { domanda: "Appena costruita, la Statua della Libertà era di colore...", rispostaVera: "rame lucido, come una pentola", balleCasa: ["bianco come il marmo di Carrara", "grigio scuro, come il ferro", "argentato, come una posata nuova"], cat: "mondo" },
  { domanda: "Nel 1947 i primi animali lanciati nello spazio e tornati vivi sulla Terra furono...", rispostaVera: "un gruppo di moscerini", balleCasa: ["un gruppo di formiche", "una coppia di topolini", "una gabbia di ragni"], cat: "scienza" },
  { domanda: "Il primo gatto andato nello spazio, nel 1963, era francese e si chiamava...", rispostaVera: "Félicette", balleCasa: ["Minou", "Fifì", "Pompon"], cat: "animali" },
  { domanda: "Tornando dallo spazio nel 1961, Jurij Gagarin atterrò...", rispostaVera: "col paracadute, davanti a una contadina", balleCasa: ["impigliato sugli alberi di un bosco", "in un campo di girasoli", "dentro un lago gelato"], cat: "storia" },
  { domanda: "Dopo l'Unità del 1861, prima che toccasse a Roma, la capitale del Regno d'Italia è stata...", rispostaVera: "Torino e poi Firenze", balleCasa: ["Milano", "Napoli", "Milano e poi Firenze"], cat: "italia" },
  { domanda: "Secondo alcuni scrittori antichi, nei primi anni l'arena del Colosseo si riempiva d'acqua per...", rispostaVera: "finte battaglie navali", balleCasa: ["gare di nuoto", "spettacoli con i delfini", "allenare i gladiatori al nuoto"], cat: "italia" },
  { domanda: "Nel 1962, nell'odierna Tanzania, diverse scuole dovettero chiudere per un'epidemia di...", rispostaVera: "risate", balleCasa: ["singhiozzo", "sbadigli", "starnuti"], cat: "mondo" },
  { domanda: "Negli anni '50 gli Stati Uniti studiarono un piano per far esplodere sulla Luna...", rispostaVera: "una bomba atomica", balleCasa: ["un faro potentissimo", "una bandiera enorme", "fuochi d'artificio giganti"], cat: "storia" },
  { domanda: "Nel 1957 la TV inglese BBC, per un pesce d'aprile, mandò un servizio dalla Svizzera su...", rispostaVera: "gli spaghetti che crescono sugli alberi", balleCasa: ["le mucche che fanno il cioccolato", "i formaggi che volano", "gli orologi che crescono nei campi"], cat: "spettacolo" },
  { domanda: "Durante la Seconda guerra mondiale, i servizi segreti inglesi nascosero nelle scatole del Monopoli per i prigionieri...", rispostaVera: "mappe, bussole e soldi veri", balleCasa: ["cioccolato", "sigarette e caramelle", "lettere dei parenti"], cat: "storia" },
  { domanda: "Il gioco del Monopoli nasce da un gioco inventato per spiegare...", rispostaVera: "che arricchirsi con gli affitti è ingiusto", balleCasa: ["come si calcolano le tasse sulle case", "che i soldi in banca valgono di più", "come funzionano le ferrovie americane"], cat: "invenzioni" },
  { domanda: "La Torre Eiffel, quando fu costruita, doveva restare in piedi solo...", rispostaVera: "20 anni", balleCasa: ["10 anni", "30 anni", "50 anni"], cat: "mondo" },
  { domanda: "Il Big Ben, a Londra, in realtà è il nome...", rispostaVera: "della campana", balleCasa: ["dell'orologio", "della torre", "del primo custode"], cat: "mondo" },
  { domanda: "Nel 1966 a Londra la Coppa del Mondo di calcio fu rubata. A ritrovarla, avvolta in un giornale, fu...", rispostaVera: "un cane di nome Pickles", balleCasa: ["un bambino in bicicletta", "un netturbino", "un pescatore"], cat: "spettacolo" },
  { domanda: "Durante la Seconda guerra mondiale la Coppa del Mondo di calcio fu nascosta in Italia...", rispostaVera: "in una scatola di scarpe sotto un letto", balleCasa: ["in una cassa di vino in cantina", "dentro una stufa spenta in soffitta", "in un sacco di farina al mulino"], cat: "spettacolo" },
  { domanda: "Nel 2011 un'anziana signora in Georgia, che secondo la polizia scavava in cerca di rame...", rispostaVera: "lasciò senza internet l'Armenia", balleCasa: ["trovò un tesoro romano", "scoprì un dinosauro", "fece saltare l'acquedotto"], cat: "mondo" },
  { domanda: "Negli anni 2010 l'Olanda ha chiuso diverse prigioni, tra l'altro perché...", rispostaVera: "mancavano i detenuti", balleCasa: ["mancavano le guardie", "i vicini non le volevano più", "erano infestate dai topi"], cat: "mondo" },
  { domanda: "Prima di chiamarsi Nutella, la crema della Ferrero si chiamava...", rispostaVera: "Supercrema", balleCasa: ["Cioccolella", "Spalmì", "Crema Alba"], cat: "invenzioni" },
  { domanda: "Il Bacio Perugina all'inizio aveva un altro nome: si chiamava...", rispostaVera: "Cazzotto", balleCasa: ["Bacetto", "Nocciolino", "Pugnetto"], cat: "invenzioni" },
  { domanda: "Quando arrivò dall'America, in Italia il pomodoro all'inizio si usava...", rispostaVera: "come pianta ornamentale", balleCasa: ["medicina per la tosse", "per tingere i vestiti", "come cibo per i maiali"], cat: "italia" },
  { domanda: "Carlo Collodi, il papà di Pinocchio, in realtà si chiamava...", rispostaVera: "Carlo Lorenzini", balleCasa: ["Pietro Bianchi", "Mario Toscani", "Antonio Lorenzetti"], cat: "italia" },
  { domanda: "Sul Duomo di Milano ci sono circa...", rispostaVera: "3.400 statue", balleCasa: ["1.200 statue", "2.100 statue", "5.200 statue"], cat: "italia" },
  { domanda: "Nel 1924 in Italia aprì quella che è considerata la prima autostrada del mondo, tra...", rispostaVera: "Milano e Varese", balleCasa: ["Roma e Ostia", "Torino e Milano", "Napoli e Pompei"], cat: "italia" },
  { domanda: "Il pianoforte è stato inventato a...", rispostaVera: "Firenze", balleCasa: ["Vienna", "Venezia", "Milano"], cat: "italia" },
  { domanda: "Il cavallino nero della Ferrari era dipinto sull'aereo di...", rispostaVera: "un pilota della Prima guerra mondiale", balleCasa: ["un generale di cavalleria", "un campione di equitazione", "una nobile famiglia di Modena"], cat: "invenzioni" },
  { domanda: "Al Palio di Siena può vincere anche...", rispostaVera: "un cavallo senza fantino", balleCasa: ["il fantino a piedi", "una contrada senza cavallo", "un cavallo che arriva ultimo"], cat: "italia" },
  { domanda: "Prima di costruire automobili, Ferruccio Lamborghini costruiva...", rispostaVera: "trattori", balleCasa: ["biciclette", "frigoriferi", "aerei"], cat: "invenzioni" },
  { domanda: "Il gioco del Lotto in Italia è nato a...", rispostaVera: "Genova", balleCasa: ["Napoli", "Venezia", "Roma"], cat: "italia" },
  { domanda: "Nella Smorfia napoletana il numero 90 è...", rispostaVera: "la paura", balleCasa: ["la fortuna", "la festa", "la fame"], cat: "italia" },
  { domanda: "Secondo la leggenda di Castelfranco Emilia, il tortellino ha la forma...", rispostaVera: "dell'ombelico di Venere", balleCasa: ["di una conchiglia", "dell'orecchio di un gatto", "di una luna crescente"], cat: "italia" },
  { domanda: "Il dito medio di Galileo Galilei oggi si trova...", rispostaVera: "in un museo di Firenze", balleCasa: ["in Vaticano", "in una chiesa di Pisa", "in un museo di Londra"], cat: "storia" },
  { domanda: "In Italia una banca accetta come garanzia per i prestiti...", rispostaVera: "forme di Parmigiano", balleCasa: ["cani da tartufo", "gondole di Venezia", "abiti da sposa"], cat: "italia" },
  { domanda: "La bandiera tricolore italiana è nata nel 1797 a...", rispostaVera: "Reggio Emilia", balleCasa: ["Torino", "Milano", "Bologna"], cat: "italia" },
  { domanda: "La parola «ciao» viene dal veneziano «s-ciào vostro», che voleva dire...", rispostaVera: "sono vostro schiavo", balleCasa: ["sono vostro debitore", "sono vostro prigioniero", "sono il vostro barcaiolo"], cat: "invenzioni" },
  { domanda: "La parola «tifoso» viene da...", rispostaVera: "il tifo, la malattia", balleCasa: ["Tifone, un mostro greco", "un vento forte", "un grido di battaglia greco"], cat: "invenzioni" },
  { domanda: "Il simbolo dell'Alfa Romeo ha un biscione che...", rispostaVera: "sta mangiando una persona", balleCasa: ["sputa una fiammata", "si morde la coda", "si arrampica su una torre"], cat: "invenzioni" },
  { domanda: "Nel 2025 le monetine lanciate nella Fontana di Trevi, date in beneficenza, hanno raccolto...", rispostaVera: "quasi due milioni di euro", balleCasa: ["quasi centomila euro", "quasi dieci milioni di euro", "quasi mezzo milione di euro"], cat: "italia" },
  { domanda: "Secondo una classifica pubblicata a inizio 2014, il Vaticano era lo Stato dove a testa si beveva più...", rispostaVera: "vino", balleCasa: ["caffè", "birra", "tè"], cat: "mondo" },
  { domanda: "Il bancomat del Vaticano, oltre all'italiano e all'inglese, ha le istruzioni anche in...", rispostaVera: "latino", balleCasa: ["greco antico", "polacco", "ebraico"], cat: "mondo" },
  { domanda: "Secondo la leggenda, il panettone prende il nome dal garzone di cucina che salvò un pranzo di Natale, un certo...", rispostaVera: "Toni", balleCasa: ["Beppe", "Gino", "Nane"], cat: "italia" },
  { domanda: "Le fettuccine Alfredo, famosissime in America e quasi sconosciute da noi, le inventò un cuoco di Roma per...", rispostaVera: "sua moglie che aveva appena partorito", balleCasa: ["sua madre che era malata", "un cliente senza denti", "il compleanno di suo figlio"], cat: "italia" },
  { domanda: "Sul simbolo della Lamborghini c'è un toro perché Ferruccio Lamborghini...", rispostaVera: "era del segno del Toro", balleCasa: ["allevava tori in campagna", "era il simbolo del suo paese", "lo disegnò suo figlio da bambino"], cat: "invenzioni" },
  { domanda: "A Bologna, sotto il Voltone del Podestà, se sussurri rivolto a un angolo...", rispostaVera: "ti sentono dall'angolo opposto", balleCasa: ["senti l'eco tre volte", "la voce ti torna indietro", "senti solo il vento"], cat: "italia" },
  { domanda: "La prima macchina per fare il caffè espresso fu brevettata nel 1884 a...", rispostaVera: "Torino", balleCasa: ["Napoli", "Trieste", "Milano"], cat: "invenzioni" },
  { domanda: "L'ometto coi baffi disegnato sulla moka Bialetti è la caricatura di...", rispostaVera: "Renato Bialetti, il figlio del fondatore", balleCasa: ["un barista di Napoli", "il primo cliente della moka", "un comico della radio"], cat: "invenzioni" },
  { domanda: "L'Ogliastra, in Sardegna, è famosa in tutto il mondo perché ci vivono tantissimi...", rispostaVera: "centenari", balleCasa: ["fenicotteri rosa", "cantanti lirici", "pastori poeti"], cat: "italia" },
  { domanda: "L'isola dell'Asinara, in Sardegna, è famosa per i suoi asinelli dal colore insolito, che sono...", rispostaVera: "bianchi", balleCasa: ["neri", "rossi", "a strisce"], cat: "animali" },
  { domanda: "La parola «pizza» compare già in un documento dell'anno 997, un contratto d'affitto scritto a...", rispostaVera: "Gaeta", balleCasa: ["Napoli", "Amalfi", "Roma"], cat: "italia" },
  { domanda: "Per fare una sola forma di Parmigiano Reggiano servono circa...", rispostaVera: "520 litri di latte", balleCasa: ["220 litri di latte", "800 litri di latte", "1.500 litri di latte"], cat: "italia" },
  { domanda: "Il primo Festival di Sanremo, nel 1951, chi stava a casa poteva seguirlo solo...", rispostaVera: "alla radio", balleCasa: ["al cinema", "in televisione in bianco e nero", "col telefono"], cat: "spettacolo" },
  { domanda: "Quando costruirono il grattacielo Pirelli, più alto del Duomo di Milano, sul tetto misero...", rispostaVera: "una copia della Madonnina", balleCasa: ["una statua di Sant'Ambrogio", "un orologio gigante", "una bandiera tricolore"], cat: "italia" },
  { domanda: "San Valentino, il santo degli innamorati, era vescovo di...", rispostaVera: "Terni", balleCasa: ["Verona", "Assisi", "Padova"], cat: "storia" },
  { domanda: "Ogni anno a Verona arrivano migliaia di lettere indirizzate a Giulietta e...", rispostaVera: "dei volontari rispondono, spesso a mano", balleCasa: ["finiscono in un museo, ancora chiuse", "il sindaco ne legge una in piazza", "tornano indietro al mittente"], cat: "italia" },
  { domanda: "Si racconta che i trulli di Alberobello si facevano senza malta per poterli smontare quando arrivavano...", rispostaVera: "gli esattori delle tasse", balleCasa: ["i terremoti", "i briganti", "i pirati turchi"], cat: "italia" },
  { domanda: "Antonio Meucci lasciò scadere il deposito provvisorio che proteggeva il suo telefono: rinnovarlo costava...", rispostaVera: "10 dollari", balleCasa: ["30 dollari", "100 dollari", "1.000 dollari"], cat: "invenzioni" },
  { domanda: "Quando nel 1937 morì Guglielmo Marconi, le radio di tutto il mondo...", rispostaVera: "restarono in silenzio per due minuti", balleCasa: ["suonarono l'inno italiano", "si spensero per un giorno", "trasmisero la sua voce"], cat: "storia" },
  { domanda: "Sull'ultima banconota da 1.000 lire, prima dell'euro, c'era il volto di...", rispostaVera: "Maria Montessori", balleCasa: ["Dante Alighieri", "Gabriele D'Annunzio", "Rita Levi-Montalcini"], cat: "storia" },
  { domanda: "Nell'area sacra di Largo Argentina, a Roma, dove oggi vive una colonia di gatti, fu ucciso...", rispostaVera: "Giulio Cesare", balleCasa: ["Nerone", "Caligola", "Romolo"], cat: "storia" },
  { domanda: "Il Pantheon di Roma ha un grande buco nel tetto: quando piove, l'acqua...", rispostaVera: "entra e scappa dai buchi nel pavimento", balleCasa: ["non entra per colpa dell'aria calda", "evapora prima di toccare terra", "resta sul pavimento e si asciuga piano"], cat: "italia" },
  { domanda: "Per entrare nella Guardia Svizzera del Papa bisogna essere svizzeri, cattolici, celibi e alti almeno...", rispostaVera: "un metro e 74", balleCasa: ["un metro e 90", "un metro e 60", "un metro e 80"], cat: "italia" },
  { domanda: "Secondo la tradizione, la parola «tramezzino», per non dire sandwich, l'ha inventata...", rispostaVera: "Gabriele D'Annunzio", balleCasa: ["un barista di Torino", "Giacomo Puccini", "Pellegrino Artusi"], cat: "italia" },
  { domanda: "Il nome dei Ferrero Rocher viene da...", rispostaVera: "una grotta di Lourdes", balleCasa: ["un pasticcere francese", "una montagna svizzera", "la parola roccia in piemontese"], cat: "invenzioni" },
  { domanda: "Si racconta che lo spritz sia nato nell'Ottocento, quando i soldati austriaci in Veneto...", rispostaVera: "allungavano il vino con l'acqua frizzante", balleCasa: ["mescolavano la birra con l'arancia", "allungavano il vino col succo di limone", "ghiacciavano il vino con la neve"], cat: "italia" },
  { domanda: "Quando al tramonto le Dolomiti diventano rosa, in ladino si dice...", rispostaVera: "enrosadira", balleCasa: ["rosolada", "enrossina", "ensorana"], cat: "italia" },
  { domanda: "La Juventus all'inizio giocava in maglia rosa; le maglie bianconere arrivarono per caso da...", rispostaVera: "una squadra inglese di Nottingham", balleCasa: ["un sarto di Milano", "un collegio di preti", "una squadra di rugby scozzese"], cat: "spettacolo" },
  { domanda: "Il Milan si chiama Milan, e non Milano, perché tra i suoi fondatori c'erano...", rispostaVera: "degli inglesi", balleCasa: ["dei francesi", "dei marinai genovesi", "degli svizzeri"], cat: "spettacolo" },
  { domanda: "Agli Europei di calcio del 1968, l'Italia vinse la semifinale contro l'Unione Sovietica...", rispostaVera: "col lancio di una monetina", balleCasa: ["ai calci di rigore", "con un autogol all'ultimo minuto", "con un gol ai supplementari"], cat: "spettacolo" },
  { domanda: "Nei primi Giri d'Italia del dopoguerra, anche l'ultimo in classifica aveva la sua maglia: era...", rispostaVera: "nera", balleCasa: ["marrone", "grigia", "viola"], cat: "spettacolo" },
  { domanda: "La squadra di calcio più antica d'Italia ancora in attività è...", rispostaVera: "il Genoa", balleCasa: ["il Torino", "la Pro Vercelli", "la Juventus"], cat: "spettacolo" },
  { domanda: "Nel corpo umano c'è abbastanza ferro per fare...", rispostaVera: "un chiodo piccolo", balleCasa: ["una forchetta", "una chiave di casa", "un cucchiaio"], cat: "scienza" },
  { domanda: "Un neonato ha circa ___ ossa; un adulto ne ha 206.", rispostaVera: "300", balleCasa: ["150", "180", "500"], cat: "scienza" },
  { domanda: "Nello spazio, senza la gravità che li schiaccia, gli astronauti diventano...", rispostaVera: "più alti di qualche centimetro", balleCasa: ["più bassi di qualche centimetro", "più larghi di spalle", "più grassi di qualche chilo"], cat: "scienza" },
  { domanda: "In un giorno il cuore umano batte circa...", rispostaVera: "100.000 volte", balleCasa: ["10.000 volte", "un milione di volte", "5.000 volte"], cat: "scienza" },
  { domanda: "In una nuvola bianca e soffice larga un chilometro, le goccioline d'acqua pesano in tutto...", rispostaVera: "circa 500 tonnellate", balleCasa: ["circa 2 tonnellate", "circa 50 tonnellate", "circa 100.000 tonnellate"], cat: "scienza" },
  { domanda: "Un fulmine, per un attimo, scalda l'aria fino a...", rispostaVera: "cinque volte la superficie del Sole", balleCasa: ["due volte la superficie del Sole", "il caldo della lava di un vulcano", "il caldo del centro della Terra"], cat: "scienza" },
  { domanda: "Le banane, per colpa del potassio che contengono, sono leggermente...", rispostaVera: "radioattive", balleCasa: ["magnetiche", "elettriche", "velenose"], cat: "scienza" },
  { domanda: "Per i botanici, la banana è...", rispostaVera: "una bacca", balleCasa: ["una noce", "un legume", "una drupa"], cat: "scienza" },
  { domanda: "La Terra gira sempre più piano: 70 milioni di anni fa, coi dinosauri, un giorno durava...", rispostaVera: "23 ore e mezza", balleCasa: ["21 ore", "26 ore", "19 ore e mezza"], cat: "scienza" },
  { domanda: "Su Marte il tramonto è di colore...", rispostaVera: "blu", balleCasa: ["verde", "viola", "rosso fuoco"], cat: "scienza" },
  { domanda: "Secondo gli scienziati, dentro Giove e Saturno potrebbe piovere...", rispostaVera: "diamanti", balleCasa: ["rubini", "pepite d'oro", "sabbia incandescente"], cat: "scienza" },
  { domanda: "Ogni anno la Luna si allontana dalla Terra di...", rispostaVera: "quasi 4 centimetri", balleCasa: ["circa 12 centimetri", "mezzo metro", "un millimetro"], cat: "scienza" },
  { domanda: "Un cucchiaino della materia di una stella di neutroni pesa...", rispostaVera: "miliardi di tonnellate", balleCasa: ["milioni di tonnellate", "come una nave da crociera", "come la Torre Eiffel"], cat: "scienza" },
  { domanda: "Se mettessimo il monte Everest nel punto più profondo dell'oceano...", rispostaVera: "la cima resterebbe sott'acqua", balleCasa: ["spunterebbe di un chilometro", "arriverebbe a filo dell'acqua", "spunterebbe come un'isoletta"], cat: "scienza" },
  { domanda: "Le unghie delle mani crescono...", rispostaVera: "più veloci di quelle dei piedi", balleCasa: ["più piano di quelle dei piedi", "più veloci quando fa freddo", "più veloci nel dito mignolo"], cat: "scienza" },
  { domanda: "I girasoli giovani seguono il sole durante il giorno e di notte...", rispostaVera: "tornano a girarsi verso est", balleCasa: ["restano girati verso ovest", "si girano verso nord", "si abbassano e dormono"], cat: "scienza" },
  { domanda: "Certi tipi di bambù riescono a crescere...", rispostaVera: "quasi un metro in un giorno", balleCasa: ["due metri in una notte", "un metro in un'ora", "tre metri in un giorno"], cat: "scienza" },
  { domanda: "Il pino più vecchio del mondo, in California, ha più di...", rispostaVera: "4.800 anni", balleCasa: ["5.600 anni", "6.500 anni", "7.800 anni"], cat: "scienza" },
  { domanda: "Il profumo della terra dopo la pioggia ha un nome: si chiama...", rispostaVera: "petricore", balleCasa: ["pluviaroma", "ozonella", "terralina"], cat: "scienza" },
  { domanda: "Secondo uno studio danese, prima che comparisse un piccolo cambiamento nel DNA, tutti gli esseri umani avevano gli occhi...", rispostaVera: "marroni", balleCasa: ["verdi", "grigi", "blu"], cat: "scienza" },
  { domanda: "Il singhiozzo più lungo della storia, quello dell'americano Charles Osborne, è durato...", rispostaVera: "68 anni", balleCasa: ["22 anni", "41 anni", "57 anni"], cat: "scienza" },
  { domanda: "Se si togliesse il sale dagli oceani e lo si spargesse sulle terre emerse, farebbe uno strato alto...", rispostaVera: "più di 150 metri", balleCasa: ["circa 30 metri", "quasi 500 metri", "come un palazzo di tre piani"], cat: "scienza" },
  { domanda: "Il Sole è così grande che dentro ci starebbero...", rispostaVera: "più di un milione di Terre", balleCasa: ["centomila Terre", "dieci milioni di Terre", "un miliardo di Terre"], cat: "scienza" },
  { domanda: "La Stazione Spaziale Internazionale fa il giro completo della Terra in circa...", rispostaVera: "un'ora e mezza", balleCasa: ["tre ore", "mezz'ora", "un giorno"], cat: "scienza" },
  { domanda: "Secondo gli astronauti dell'Apollo, la polvere della Luna ha l'odore...", rispostaVera: "della polvere da sparo", balleCasa: ["della candeggina", "dell'erba bagnata", "del metallo arrugginito"], cat: "scienza" },
  { domanda: "Il vulcano più alto del Sistema solare, l'Olympus Mons su Marte, è alto più o meno...", rispostaVera: "due volte e mezza l'Everest", balleCasa: ["una volta e mezza l'Everest", "cinque volte l'Everest", "dieci volte l'Everest"], cat: "scienza" },
  { domanda: "Il fegato è speciale: anche se un chirurgo ne toglie più di metà, nel giro di qualche mese...", rispostaVera: "ricresce quasi come prima", balleCasa: ["resta grande la metà per sempre", "passa il suo lavoro ai reni", "diventa duro come un sasso"], cat: "scienza" },
  { domanda: "Il cervello pesa poco più di un chilo ma da solo consuma circa...", rispostaVera: "il 20% dell'energia del corpo", balleCasa: ["il 2% dell'energia del corpo", "metà dell'energia del corpo", "il 5% dell'energia del corpo"], cat: "scienza" },
  { domanda: "Ogni giorno, senza accorgercene, perdiamo circa...", rispostaVera: "cento capelli", balleCasa: ["venti capelli", "trecento capelli", "mille capelli"], cat: "scienza" },
  { domanda: "Le persone sono un po' più alte...", rispostaVera: "al mattino che alla sera", balleCasa: ["la sera che al mattino", "dopo pranzo", "quando fa freddo"], cat: "scienza" },
  { domanda: "Lo smalto dei denti è la sostanza più dura del corpo umano, ma se si scheggia ha un difetto...", rispostaVera: "non ricresce mai più", balleCasa: ["ricresce in un paio d'anni", "ricresce, ma color grigio scuro", "diventa molle come la gomma"], cat: "scienza" },
  { domanda: "In un anno, i capelli crescono più o meno...", rispostaVera: "15 centimetri", balleCasa: ["5 centimetri", "30 centimetri", "50 centimetri"], cat: "scienza" },
  { domanda: "La prima webcam della storia, nel 1991 all'università di Cambridge, inquadrava...", rispostaVera: "una macchinetta del caffè", balleCasa: ["un acquario di pesci", "un gatto che dormiva", "il parcheggio dell'università"], cat: "invenzioni" },
  { domanda: "Il primo SMS della storia, mandato nel 1992, diceva...", rispostaVera: "Buon Natale", balleCasa: ["Ciao, mi senti?", "Prova prova", "Sono io, rispondi"], cat: "invenzioni" },
  { domanda: "Il primo video caricato su YouTube, nel 2005, mostra uno dei fondatori...", rispostaVera: "allo zoo, davanti agli elefanti", balleCasa: ["in un parco con il suo cane", "su un traghetto davanti al mare", "in un negozio di giocattoli"], cat: "invenzioni" },
  { domanda: "Per anni l'emoji più usata al mondo è stata...", rispostaVera: "la faccina che ride con le lacrime", balleCasa: ["il cuore rosso", "il pollice in su", "la faccina che manda un bacio"], cat: "invenzioni" },
  { domanda: "Il nome Bluetooth, «dente blu», viene da...", rispostaVera: "un re vichingo", balleCasa: ["un re scozzese", "un pirata danese", "un cantastorie norvegese"], cat: "invenzioni" },
  { domanda: "La sigla Wi-Fi, in realtà...", rispostaVera: "non vuol dire niente", balleCasa: ["vuol dire Wireless Fidelity", "è il cognome di chi l'ha inventato", "è il nome di un vecchio modem"], cat: "invenzioni" },
  { domanda: "Nel 1947, in un computer di Harvard che non funzionava, trovarono il primo vero «bug»: era...", rispostaVera: "una falena", balleCasa: ["uno scarafaggio", "un ragnetto", "una zanzara"], cat: "invenzioni" },
  { domanda: "In Olanda il simbolo @, che noi chiamiamo chiocciola, si chiama...", rispostaVera: "coda di scimmia", balleCasa: ["orecchio di gatto", "coda di cane", "tromba d'elefante"], cat: "invenzioni" },
  { domanda: "Prima di chiamarsi Google, il motore di ricerca si chiamava...", rispostaVera: "BackRub", balleCasa: ["SearchMe", "Lookie", "NetHunter"], cat: "invenzioni" },
  { domanda: "All'inizio Amazon doveva chiamarsi...", rispostaVera: "Cadabra", balleCasa: ["Bookland", "NetShop", "Rio"], cat: "invenzioni" },
  { domanda: "Il primo telefono cellulare, nel 1973, pesava...", rispostaVera: "circa un chilo", balleCasa: ["circa due chili", "mezzo chilo", "quasi cinque chili"], cat: "invenzioni" },
  { domanda: "Prima di fare l'idraulico, nel suo primo gioco Super Mario faceva...", rispostaVera: "il carpentiere", balleCasa: ["il pizzaiolo", "il postino", "il tassista"], cat: "spettacolo" },
  { domanda: "Il videogioco Tetris è stato inventato nel 1984 in...", rispostaVera: "Unione Sovietica", balleCasa: ["Giappone", "America", "Svezia"], cat: "spettacolo" },
  { domanda: "Secondo il suo creatore, il personaggio di Pac-Man è nato guardando...", rispostaVera: "una pizza a cui mancava una fetta", balleCasa: ["una moneta", "la luna piena", "una forma di formaggio"], cat: "spettacolo" },
  { domanda: "Sonic, il porcospino dei videogiochi, è blu perché...", rispostaVera: "è il colore del logo della Sega", balleCasa: ["il suo creatore era daltonico", "si vedeva meglio sul televisore", "era il colore del mare di Okinawa"], cat: "spettacolo" },
  { domanda: "Il nome Pokémon è l'accorciatura giapponese di due parole inglesi che vogliono dire...", rispostaVera: "mostri tascabili", balleCasa: ["piccoli amici", "animali magici", "poteri magici"], cat: "spettacolo" },
  { domanda: "Paperino, in America, ha anche un secondo nome: si chiama Donald ___ Duck.", rispostaVera: "Fauntleroy", balleCasa: ["Quackington", "Wilbur", "Ferdinand"], cat: "spettacolo" },
  { domanda: "Ken, il fidanzato di Barbie, si chiama così come...", rispostaVera: "il figlio della sua inventrice", balleCasa: ["il marito della sua inventrice", "un attore famoso", "il primo cliente"], cat: "invenzioni" },
  { domanda: "Nel film Psycho del 1960, per il sangue della famosa scena della doccia, usarono...", rispostaVera: "sciroppo di cioccolato", balleCasa: ["succo di pomodoro", "vernice rossa", "ketchup"], cat: "spettacolo" },
  { domanda: "Il rumore delle spade laser di Guerre Stellari è stato fatto mescolando il ronzio di...", rispostaVera: "un proiettore e un televisore", balleCasa: ["un aspirapolvere e un violino", "un alveare", "un rasoio elettrico"], cat: "spettacolo" },
  { domanda: "Il primo libro di Harry Potter fu rifiutato da...", rispostaVera: "12 editori", balleCasa: ["7 editori", "20 editori", "30 editori"], cat: "spettacolo" },
  { domanda: "L'autrice di Harry Potter ebbe l'idea del maghetto mentre...", rispostaVera: "era su un treno in ritardo", balleCasa: ["era al cinema", "passeggiava in un parco", "guardava la neve"], cat: "spettacolo" },
  { domanda: "In Europa la canzone «Tanti auguri a te», fino a tutto il 2016, era...", rispostaVera: "protetta dai diritti d'autore", balleCasa: ["vietata nelle scuole", "cantata solo in inglese", "proibita nei film"], cat: "spettacolo" },
  { domanda: "Il verso del tirannosauro di Jurassic Park è fatto anche col verso...", rispostaVera: "di un cucciolo di elefante", balleCasa: ["di un gatto arrabbiato", "di una pecora", "di una mucca"], cat: "spettacolo" },
  { domanda: "In Jurassic Park, alcuni versi dei velociraptor sono in realtà...", rispostaVera: "tartarughe che si accoppiano", balleCasa: ["galline spaventate", "un violino stonato", "un neonato che piange"], cat: "spettacolo" },
  { domanda: "Secondo Miyamoto, che li ha creati, il cognome di Mario e Luigi è...", rispostaVera: "Mario", balleCasa: ["Rossi", "Bros", "Esposito"], cat: "spettacolo" },
  { domanda: "In «Ritorno al futuro», la macchina del tempo all'inizio non doveva essere un'auto ma...", rispostaVera: "un frigorifero", balleCasa: ["una cabina del telefono", "una lavatrice", "un treno a vapore"], cat: "spettacolo" },
  { domanda: "Nel libro del Mago di Oz, le famose scarpette di Dorothy non erano rosse ma...", rispostaVera: "d'argento", balleCasa: ["d'oro", "di vetro", "blu"], cat: "spettacolo" },
  { domanda: "Per il film E.T. il regista voleva le M&M's, ma gli dissero di no, e così E.T. mangia...", rispostaVera: "i Reese's Pieces", balleCasa: ["gli orsetti gommosi", "le gelatine Jelly Belly", "i Pop-Tarts"], cat: "spettacolo" },
  { domanda: "Nel film Titanic, il disegno di Rose fatto da Jack in realtà l'ha fatto...", rispostaVera: "il regista James Cameron", balleCasa: ["Leonardo DiCaprio", "Kate Winslet", "un pittore francese"], cat: "spettacolo" },
  { domanda: "Le voci americane di Topolino e di Minni, per tanti anni, erano due doppiatori che nella vita...", rispostaVera: "erano marito e moglie", balleCasa: ["erano fratello e sorella", "non si sono mai visti", "erano padre e figlia"], cat: "spettacolo" },
  { domanda: "Lassie, la cagnolina più famosa del cinema, nei vecchi film e telefilm era interpretata da...", rispostaVera: "cani maschi", balleCasa: ["una sola cagnolina", "dei lupi addestrati", "dei pastori tedeschi"], cat: "spettacolo" },
  { domanda: "Andrea Camilleri chiamò il suo commissario Montalbano in onore di...", rispostaVera: "uno scrittore spagnolo", balleCasa: ["un paese della Sicilia", "suo nonno", "un commissario vero di Agrigento"], cat: "spettacolo" },
  { domanda: "Sergio Leone, sul set dei suoi western, mentre si girava...", rispostaVera: "faceva suonare la musica di Morricone", balleCasa: ["faceva stare zitti anche i cavalli", "girava senza copione", "faceva ripetere ogni scena dieci volte"], cat: "spettacolo" },
  { domanda: "Paul McCartney, prima di trovare le parole giuste, cantava «Yesterday» come...", rispostaVera: "uova strapazzate", balleCasa: ["buongiorno amore", "pizza margherita", "domani, domani"], cat: "spettacolo" },
  { domanda: "Elvis Presley, famoso per i suoi capelli neri, da bambino in realtà era...", rispostaVera: "biondo", balleCasa: ["rosso", "riccio", "bianco già a vent'anni"], cat: "spettacolo" },
  { domanda: "Nelle sue lettere alla cugina, Mozart scriveva tantissime battute sulla...", rispostaVera: "cacca", balleCasa: ["matematica", "cucina austriaca", "i gatti di casa"], cat: "spettacolo" },
  { domanda: "La Gioconda di Leonardo, se la guardate bene, non ha...", rispostaVera: "le sopracciglia", balleCasa: ["le narici", "le pupille", "le mani"], cat: "storia" },
  { domanda: "Il David di Michelangelo è scolpito in un blocco di marmo che...", rispostaVera: "altri due scultori avevano scartato", balleCasa: ["era caduto da una nave", "era stato rubato a Carrara", "era stato donato da un papa"], cat: "italia" },
  { domanda: "La famosa statua «Il Pensatore» di Rodin all'inizio doveva rappresentare...", rispostaVera: "Dante Alighieri", balleCasa: ["Socrate", "Giulio Cesare", "lo stesso Rodin"], cat: "storia" },
  { domanda: "La Fanta è nata in Germania, durante la guerra, perché...", rispostaVera: "non arrivava più la Coca-Cola", balleCasa: ["un chimico sbagliò una ricetta", "serviva come medicina per i soldati", "un contadino regalò troppe arance"], cat: "invenzioni" },
  { domanda: "Una volta le carote erano...", rispostaVera: "viola", balleCasa: ["blu", "verdi", "rosa"], cat: "scienza" },
  { domanda: "Le mandorle sono parenti strette delle...", rispostaVera: "pesche", balleCasa: ["noci", "olive", "castagne"], cat: "scienza" },
  { domanda: "La banana che si mangiava prima di quella di oggi è quasi sparita per colpa di...", rispostaVera: "un fungo", balleCasa: ["un insetto", "una gelata", "una guerra"], cat: "scienza" },
  { domanda: "Una pianta di ananas, per fare un ananas, ci mette circa...", rispostaVera: "due anni", balleCasa: ["sei mesi", "quattro anni", "dieci anni"], cat: "scienza" },
  { domanda: "Il peperoncino brucia in bocca, ma gli uccelli...", rispostaVera: "non sentono il bruciore", balleCasa: ["lo evitano sempre", "lo mangiano solo di notte", "lo sputano subito"], cat: "animali" },
  { domanda: "Il wasabi dei ristoranti di sushi spesso in realtà è...", rispostaVera: "rafano colorato di verde", balleCasa: ["cetriolo grattugiato", "avocado schiacciato", "alghe tritate e piccanti"], cat: "mondo" },
  { domanda: "Gli astronauti nello spazio non mangiano il pane perché...", rispostaVera: "le briciole volano dappertutto", balleCasa: ["si gonfia troppo", "diventa duro come un sasso", "perde tutto il sapore"], cat: "scienza" },
  { domanda: "Per gli Aztechi i semi di cacao erano così preziosi che si usavano come...", rispostaVera: "soldi", balleCasa: ["gioielli", "pesi per la bilancia", "dadi per giocare"], cat: "storia" },
  { domanda: "L'inventore del ghiacciolo raccontava di averlo scoperto a 11 anni, dimenticando fuori in una notte di gelo...", rispostaVera: "un bicchiere di bibita col bastoncino", balleCasa: ["il secchio del latte", "il suo gelato al limone", "una bottiglia di sciroppo"], cat: "invenzioni" },
  { domanda: "Per fare un solo chilo di zafferano servono circa...", rispostaVera: "150.000 fiori", balleCasa: ["15.000 fiori", "40.000 fiori", "un milione di fiori"], cat: "scienza" },
  { domanda: "Si racconta che le patatine fritte sottilissime nacquero perché un cliente si lamentava che le patate erano troppo...", rispostaVera: "spesse", balleCasa: ["salate", "fredde", "piccole"], cat: "invenzioni" },
  { domanda: "Si racconta che in Francia, per far piacere le patate alla gente, il farmacista Parmentier fece sorvegliare il campo solo di giorno, così di notte...", rispostaVera: "la gente andava a rubarle", balleCasa: ["le guardie le mangiavano", "i maiali le scavavano", "gli uccelli le beccavano"], cat: "storia" },
  { domanda: "Secondo la leggenda il cornetto ha quella forma perché ricorda...", rispostaVera: "la mezzaluna della bandiera turca", balleCasa: ["le corna del toro della corrida", "il ferro di cavallo dei cavalieri", "la falce dei contadini di Vienna"], cat: "italia" },
  { domanda: "In Danimarca hanno trovato una «gomma da masticare» di pece di betulla di 5.700 anni fa: dentro c'era ancora...", rispostaVera: "il DNA della ragazza che la masticava", balleCasa: ["un dentino da latte di un bambino", "il sapore di menta selvatica", "un pezzetto di unghia di chi la usava"], cat: "scienza" },
  { domanda: "Ai primi Mondiali di calcio, nel 1930 in Uruguay, dall'Europa arrivarono solo...", rispostaVera: "quattro squadre", balleCasa: ["tre squadre", "sei squadre", "otto squadre"], cat: "spettacolo" },
  { domanda: "A Wimbledon, nel 2010, una partita tra Isner e Mahut è durata...", rispostaVera: "più di 11 ore, in tre giorni", balleCasa: ["circa 8 ore, in due giorni", "quasi 7 ore, in un giorno", "circa 14 ore, in quattro giorni"], cat: "spettacolo" },
  { domanda: "La maglia del Giro d'Italia è rosa perché...", rispostaVera: "era rosa il giornale che lo organizzava", balleCasa: ["il rosa era il colore del re", "la prima l'ha cucita una nonna", "era la stoffa più economica"], cat: "spettacolo" },
  { domanda: "Al calcio i cartellini giallo e rosso sono stati inventati da un arbitro inglese ispirato...", rispostaVera: "da un semaforo", balleCasa: ["dalle carte da gioco", "dai colori di una bandiera", "dalla luce di un faro"], cat: "spettacolo" },
  { domanda: "Nelle prime partite di basket, per fare canestro, la palla doveva entrare in...", rispostaVera: "un cesto delle pesche", balleCasa: ["un secchio dell'acqua", "una gabbia per galline", "un barile di legno"], cat: "spettacolo" },
  { domanda: "La maratona è lunga 42,195 km perché alle Olimpiadi di Londra del 1908...", rispostaVera: "la partenza doveva essere sotto il castello", balleCasa: ["un corridore si perse", "sbagliarono a misurare il percorso", "pioveva e il percorso fu allungato"], cat: "spettacolo" },
  { domanda: "Prima della gomma, dentro il pallone di cuoio per giocare a calcio c'era di solito...", rispostaVera: "una vescica di maiale", balleCasa: ["un sacco di paglia secca", "un mazzo di stracci cuciti", "un gomitolo di lana pressata"], cat: "spettacolo" },
  { domanda: "Le pietre del curling delle Olimpiadi vengono quasi tutte da...", rispostaVera: "un'isoletta della Scozia", balleCasa: ["le Alpi svizzere", "il Canada", "l'Islanda"], cat: "spettacolo" },
  { domanda: "Alle prime Olimpiadi moderne, nel 1896, chi arrivava primo riceveva una medaglia...", rispostaVera: "d'argento", balleCasa: ["d'oro", "di bronzo", "di legno"], cat: "spettacolo" },
  { domanda: "Il Tour de France del 1904 fu pieno di imbrogli: si racconta che il primo arrivato fu squalificato perché aveva...", rispostaVera: "preso il treno", balleCasa: ["fatto correre il fratello", "dormito in albergo", "bevuto birra in corsa"], cat: "spettacolo" },
  { domanda: "Alla maratona olimpica del 1904 il primo arrivato fu squalificato perché...", rispostaVera: "aveva fatto un pezzo in macchina", balleCasa: ["era partito prima del via", "aveva preso una scorciatoia", "aveva scambiato il pettorale con un amico"], cat: "spettacolo" },
  { domanda: "Nella finale dei primi Mondiali di calcio, nel 1930, si usarono due palloni...", rispostaVera: "uno per tempo, uno per squadra", balleCasa: ["perché il primo si bucò", "perché il primo finì fuori dallo stadio", "perché il primo si rovinò con la pioggia"], cat: "spettacolo" },
  { domanda: "La parola tennis viene dal francese «tenez», che vuol dire...", rispostaVera: "tenete!", balleCasa: ["colpisci!", "pronti!", "ancora!"], cat: "spettacolo" },
  { domanda: "Dal 1912 al 1948, alle Olimpiadi, si davano medaglie anche per...", rispostaVera: "pittura, musica e poesia", balleCasa: ["teatro, danza e cinema", "fotografia, canto e teatro", "scacchi, dama e bridge"], cat: "spettacolo" },
  { domanda: "Il pallone da basket all'inizio non c'era: nella prima partita, nel 1891, si usò...", rispostaVera: "un pallone da calcio", balleCasa: ["una palla da rugby", "una palla di stracci", "una palla da tennis"], cat: "spettacolo" },
  { domanda: "Nel Seicento le palline da golf più pregiate erano sacchetti di cuoio cuciti a mano e riempiti di...", rispostaVera: "piume d'oca", balleCasa: ["sabbia", "segatura", "lana di pecora"], cat: "spettacolo" },
  { domanda: "Fino al 2025 l'Islanda era uno dei pochissimi posti al mondo dove non c'erano...", rispostaVera: "zanzare", balleCasa: ["volpi", "topi", "gabbiani"], cat: "mondo" },
  { domanda: "In Finlandia ogni anno si fa il campionato mondiale di...", rispostaVera: "corsa con la moglie in spalla", balleCasa: ["lancio del merluzzo", "gara di zuppa di renna", "tiro alla fune sul ghiaccio"], cat: "mondo" },
  { domanda: "La bandiera del Nepal è l'unica al mondo che non è...", rispostaVera: "rettangolare", balleCasa: ["colorata", "di stoffa", "a righe"], cat: "mondo" },
  { domanda: "Nessun Paese al mondo ha tanta superficie coperta di ___ quanta il Canada.", rispostaVera: "laghi", balleCasa: ["fiumi", "vulcani", "deserti"], cat: "mondo" },
  { domanda: "L'Australia è più larga...", rispostaVera: "della Luna", balleCasa: ["di Mercurio", "di Marte", "di Venere"], cat: "scienza" },
  { domanda: "Il Paese con più fusi orari al mondo, contando le sue isole lontane, è...", rispostaVera: "la Francia", balleCasa: ["la Russia", "gli Stati Uniti", "la Cina"], cat: "mondo" },
  { domanda: "Si dice che a Londra i taxi neri, per legge, dovessero essere alti abbastanza per...", rispostaVera: "un passeggero con la bombetta", balleCasa: ["un ombrello aperto", "un violoncello in piedi", "una signora con la parrucca"], cat: "mondo" },
  { domanda: "In Thailandia, a Lopburi, ogni anno si prepara un banchetto di frutta per...", rispostaVera: "le scimmie", balleCasa: ["i gatti del tempio", "i pesci del fiume", "i turisti"], cat: "mondo" },
  { domanda: "In Corea del Sud per tanto tempo moltissime persone hanno avuto paura di dormire con...", rispostaVera: "il ventilatore acceso", balleCasa: ["la finestra aperta", "i calzini", "la luce accesa"], cat: "mondo" },
  { domanda: "In Danimarca, chi compie 25 anni senza essere sposato...", rispostaVera: "viene ricoperto di cannella", balleCasa: ["deve ballare in piazza", "deve offrire il pranzo a tutti", "deve pagare una tassa"], cat: "mondo" },
  { domanda: "In Giappone, a Natale, tantissime famiglie mangiano...", rispostaVera: "il pollo fritto di KFC", balleCasa: ["sushi rosso e verde", "torta di riso", "hamburger"], cat: "mondo" },
  { domanda: "A Caracas, in Venezuela, c'è la tradizione natalizia di andare alla messa dell'alba...", rispostaVera: "sui pattini a rotelle", balleCasa: ["in pigiama", "in bicicletta", "in monopattino"], cat: "mondo" },
  { domanda: "In Ucraina gli alberi di Natale si decorano anche con...", rispostaVera: "ragnatele finte", balleCasa: ["pezzi di ghiaccio", "cucchiai di legno", "fili di lana"], cat: "mondo" },
  { domanda: "Il nome Canada viene da una parola dei nativi che vuol dire...", rispostaVera: "villaggio", balleCasa: ["terra fredda", "molti laghi", "grande alce"], cat: "mondo" },
  { domanda: "Il nome del Brasile viene da...", rispostaVera: "un albero dal legno rosso", balleCasa: ["un fiume", "un re portoghese", "un pappagallo"], cat: "mondo" },
  { domanda: "Il Paese con più isole al mondo è...", rispostaVera: "la Svezia", balleCasa: ["l'Indonesia", "le Filippine", "la Grecia"], cat: "mondo" },
  { domanda: "Il lago Bajkal, in Russia, contiene circa...", rispostaVera: "un quinto dell'acqua dolce in superficie", balleCasa: ["metà dell'acqua dolce in superficie", "un decimo dell'acqua dolce in superficie", "un terzo dell'acqua dolce in superficie"], cat: "mondo" },
  { domanda: "L'Alaska, nel 1867, gli Stati Uniti l'hanno comprata...", rispostaVera: "dalla Russia", balleCasa: ["dal Canada", "dall'Inghilterra", "dalla Danimarca"], cat: "storia" },
  { domanda: "Il nome IKEA è fatto con le iniziali del fondatore e...", rispostaVera: "della sua fattoria e del suo paese", balleCasa: ["di sua moglie", "della sua scuola e del suo quartiere", "di due suoi soci"], cat: "invenzioni" },
  { domanda: "Il nome Kodak non vuol dire niente: il fondatore lo scelse perché...", rispostaVera: "gli piaceva la lettera K", balleCasa: ["era il nome di sua nonna", "vuol dire luce in greco", "vuol dire occhio in hindi"], cat: "invenzioni" },
  { domanda: "Il nome Haribo viene da...", rispostaVera: "Hans Riegel di Bonn", balleCasa: ["una caramella turca", "un orso famoso", "una parola che vuol dire dolce"], cat: "invenzioni" },
  { domanda: "La guardia forestale americana Roy Sullivan è sopravvissuta a...", rispostaVera: "7 fulmini", balleCasa: ["3 naufragi", "12 morsi di serpente", "due valanghe"], cat: "scienza" },
  { domanda: "La cameriera di bordo Violet Jessop, nel giro di pochi anni, è sopravvissuta...", rispostaVera: "ai naufragi del Titanic e del Britannic", balleCasa: ["a tre incendi in mare", "a un attacco di pirati", "a un uragano e a un terremoto"], cat: "storia" },
  { domanda: "Il francese Michel Lotito, in circa due anni, pezzo per pezzo, ha mangiato...", rispostaVera: "un aereo intero", balleCasa: ["una barca a vela", "un pianoforte", "un trattore"], cat: "scienza" },
  { domanda: "Beethoven, quando ormai era sordo, per sentire le note del pianoforte...", rispostaVera: "mordeva un bastone appoggiato al piano", balleCasa: ["metteva le mani nell'acqua", "suonava a piedi nudi", "si faceva ripetere le note da un amico"], cat: "spettacolo" },
  { domanda: "Secondo il racconto della moglie, Victor Hugo, per non uscire di casa e finire il suo romanzo...", rispostaVera: "chiuse a chiave i suoi vestiti", balleCasa: ["si legò alla sedia con una corda", "inchiodò le finestre", "gettò le sue scarpe nella Senna"], cat: "storia" },
  { domanda: "Il poeta Lord Byron, all'università, visto che i cani erano vietati, per compagnia si prese...", rispostaVera: "un orso", balleCasa: ["un leone", "un serpente", "una tigre"], cat: "animali" },
  { domanda: "Lo scienziato Nikola Tesla raccontava di essere innamorato di...", rispostaVera: "un piccione bianco", balleCasa: ["una vicina di casa", "una cantante lirica", "una statua"], cat: "animali" },
  { domanda: "Nel 2016 il polpo Inky evase da un acquario della Nuova Zelanda e raggiunse il mare passando per...", rispostaVera: "un tubo di scarico lungo 50 metri", balleCasa: ["una finestra aperta sul porto", "la cucina del ristorante accanto", "il buco di un muro del retro"], cat: "animali" },
  { domanda: "Per conquistare una femmina, un piccolo pesce palla giapponese, lungo poco più di 10 centimetri, passa giorni a disegnare sul fondo del mare...", rispostaVera: "un cerchio di sabbia largo due metri", balleCasa: ["una stella di conchiglie e coralli", "un cuore fatto di sassolini bianchi", "una scacchiera di sabbia chiara e scura"], cat: "animali" },
  { domanda: "Sulle rive del fiume Tarn, in Francia, certi giganteschi pesci siluro si lanciano sulla riva per catturare...", rispostaVera: "i piccioni", balleCasa: ["le anatre", "i gabbiani", "i topi di fiume"], cat: "animali" },
  { domanda: "Negli anni '80 la Svezia cercò per anni dei sottomarini sovietici nelle sue acque; poi si scoprì che alcuni rumori misteriosi erano...", rispostaVera: "le scorregge delle aringhe", balleCasa: ["le risate dei delfini", "i gorgoglii delle foche addormentate", "le bolle dei vulcani sottomarini"], cat: "animali" },
  { domanda: "Nel 1967 il sottomarino da ricerca Alvin dovette interrompere un'immersione e risalire perché fu attaccato da...", rispostaVera: "un pesce spada rimasto incastrato", balleCasa: ["un calamaro gigante attaccato all'oblò", "una balena che lo spinse sul fondo", "uno squalo che gli morse l'elica"], cat: "animali" },
  { domanda: "La mamma ornitorinco, mammifero dei fiumi australiani, non ha i capezzoli: i suoi cuccioli bevono il latte...", rispostaVera: "leccandolo dal suo pelo", balleCasa: ["succhiandolo da una tasca sulla pancia", "bevendolo da una pozza che lei scava", "attaccandosi alla sua coda piatta"], cat: "animali" },
  { domanda: "Nel diario del 9 gennaio 1493 Cristoforo Colombo racconta di aver visto tre sirene (erano lamantini), ma non erano belle: in faccia somigliavano a...", rispostaVera: "degli uomini", balleCasa: ["dei cavalli", "delle scimmie", "dei gatti"], cat: "animali" },
  { domanda: "Per scoprire nuove colonie di pinguini imperatore in Antartide, gli scienziati hanno guardato dallo spazio, con i satelliti...", rispostaVera: "le macchie della loro cacca sul ghiaccio", balleCasa: ["le piste lasciate dai loro tuffi", "le ombre delle loro file", "il calore dei loro corpi stretti"], cat: "animali" },
  { domanda: "Gli elefanti marini, quando sono in mare aperto, dormono in tutto circa due ore al giorno, a pisolini di pochi minuti, mentre...", rispostaVera: "scendono lentamente girando su se stessi", balleCasa: ["si appoggiano agli iceberg", "nuotano in cerchio vicino alla superficie", "stanno a galla col naso fuori dall'acqua"], cat: "animali" },
  { domanda: "Il granchio yeti, che vive nelle profondità del Pacifico vicino al Costa Rica, coltiva sulle sue chele pelose...", rispostaVera: "i batteri di cui si nutre", balleCasa: ["un orto di minuscole alghe", "dei coralli rosa da mangiare", "le uova dei suoi piccoli"], cat: "animali" },
  { domanda: "Nel 2018 degli scienziati hanno cercato il mostro di Loch Ness analizzando il DNA dell'acqua del lago: ne hanno trovato tantissimo di...", rispostaVera: "anguilla", balleCasa: ["storione", "pesce siluro", "squalo"], cat: "animali" },
  { domanda: "Quando nel 1953 Elisabetta II fu incoronata, la città inglese di Gloucester le regalò, come da vecchia tradizione, un pasticcio di...", rispostaVera: "lamprede", balleCasa: ["aringhe affumicate", "anguille e ostriche", "storione e tartufi"], cat: "animali" },
  { domanda: "Quando due astici, le «aragoste» con le grosse chele, litigano per chi comanda, si spruzzano in faccia...", rispostaVera: "un getto di pipì", balleCasa: ["una nube di sabbia", "una bava appiccicosa", "un liquido urticante"], cat: "animali" },
  { domanda: "Per nascondersi dai nemici, il pesce perla va a vivere dentro il sedere di...", rispostaVera: "un cetriolo di mare", balleCasa: ["un granchio gigante", "una tartaruga marina", "una medusa"], cat: "animali" },
  { domanda: "Nel 2016 degli scienziati hanno scoperto che il pesce arciere, quello che abbatte gli insetti sputando getti d'acqua, sa riconoscere...", rispostaVera: "le facce delle persone", balleCasa: ["la voce di chi gli dà da mangiare", "i colori dei vestiti di chi lo nutre", "i passi di chi si avvicina alla vasca"], cat: "animali" },
  { domanda: "Una femmina di polpo degli abissi, filmata per anni al largo della California, ha fatto la guardia alle sue uova, quasi senza mangiare, per...", rispostaVera: "quattro anni e mezzo", balleCasa: ["otto mesi", "due anni e mezzo", "sette anni"], cat: "animali" },
  { domanda: "Quando si spaventa, la salamandra gigante giapponese, che vive nei fiumi, emette un muco bianco dall'odore di...", rispostaVera: "pepe giapponese", balleCasa: ["zenzero fresco", "mandarino", "alghe tostate"], cat: "animali" },
  { domanda: "Il piatto islandese hákarl, fatto con carne di squalo della Groenlandia che appena pescata è velenosa, ha un odore fortissimo di...", rispostaVera: "ammoniaca", balleCasa: ["caffè bruciato", "limone verde", "aceto caldo"], cat: "animali" },
  { domanda: "Nel tubo in cui vive la femmina di molti Osedax, i vermi che mangiano le ossa delle balene in fondo al mare, abitano...", rispostaVera: "decine di maschi microscopici", balleCasa: ["una dozzina di gamberetti ciechi", "centinaia di larve trasparenti", "due o tre pesciolini senza occhi"], cat: "animali" },
  { domanda: "Nel 1938 una rete da pesca sudafricana prese un celacanto, pesce che si credeva estinto da 66 milioni di anni: a capire che era speciale fu...", rispostaVera: "la curatrice di un piccolo museo", balleCasa: ["un cuoco di bordo", "un bambino che pescava col nonno", "un ufficiale della Marina"], cat: "animali" },
  { domanda: "Nel 2013 un reattore della centrale nucleare svedese di Oskarshamn fu fermato a causa di...", rispostaVera: "un'invasione di meduse", balleCasa: ["un banco di sardine nei filtri", "un'invasione di granchi", "una fioritura di alghe tossiche"], cat: "animali" },
  { domanda: "Secondo lo storico greco Erodoto, in certe zone dell'antico Egitto i coccodrilli sacri portavano...", rispostaVera: "orecchini e braccialetti", balleCasa: ["collari di perle", "piccole corone d'oro", "mantelli di lino"], cat: "animali" },
  { domanda: "Nell'antichità il colore viola, riservato a re e imperatori, si otteneva da...", rispostaVera: "una lumaca di mare", balleCasa: ["un insetto dell'India", "una radice d'Egitto", "un minerale macinato"], cat: "animali" },
  { domanda: "Nel 1943 in Inghilterra nacque la Medaglia Dickin, il premio al valore per gli animali in guerra. Le prime andarono a dei...", rispostaVera: "piccioni viaggiatori", balleCasa: ["cani da soccorso", "cavalli da guerra", "un mulo, un cane e un gatto"], cat: "animali" },
  { domanda: "Di notte gli scarabei stercorari spingono la loro palla di sterco in linea retta perché si orientano con...", rispostaVera: "la Via Lattea", balleCasa: ["il canto dei grilli", "l'odore della terra bagnata", "le luci dei villaggi lontani"], cat: "animali" },
  { domanda: "In Madagascar una falena, di notte, si posa sugli uccelli che dormono per bere...", rispostaVera: "le loro lacrime", balleCasa: ["il loro sudore", "il loro sangue", "la loro saliva"], cat: "animali" },
  { domanda: "Nel 2022 degli scienziati inglesi hanno scoperto che i bombi giocano: senza nessun premio, per puro divertimento, passano il tempo a...", rispostaVera: "far rotolare palline di legno", balleCasa: ["inseguirsi in cerchio sui fiori", "costruire piccole torri di cera", "lanciarsi petali a vicenda"], cat: "animali" },
  { domanda: "I licaoni, cani selvatici africani, decidono insieme quando partire a caccia con una specie di votazione: ognuno vota...", rispostaVera: "starnutendo", balleCasa: ["abbaiando una volta", "scodinzolando", "sdraiandosi a terra"], cat: "animali" },
  { domanda: "Uno studio su 70 cani ha scoperto che, quando fanno i loro bisogni, tendono a mettersi in linea con...", rispostaVera: "il nord e il sud", balleCasa: ["la direzione del vento", "il punto dove sta il padrone", "il sole che sorge"], cat: "animali" },
  { domanda: "Nel 1948 in Idaho, per portare dei castori in montagne senza strade, i guardacaccia li hanno trasportati...", rispostaVera: "lanciandoli da un aereo col paracadute", balleCasa: ["con grandi gabbie appese a un elicottero", "su zattere gonfiabili giù per il fiume", "con un cannone ad aria compressa"], cat: "animali" },
  { domanda: "Per fermare i serpenti arborei bruni che hanno invaso l'isola di Guam, gli americani hanno lanciato dall'alto migliaia di...", rispostaVera: "topolini morti con dentro il paracetamolo", balleCasa: ["uova di plastica piene di sonnifero", "polpette di pollo con l'anestetico", "grilli morti pieni di peperoncino"], cat: "animali" },
  { domanda: "Nel 1942 un dentista americano propose al governo di attaccare le città giapponesi lanciando dagli aerei migliaia di...", rispostaVera: "pipistrelli con piccole bombe incendiarie", balleCasa: ["gabbiani con piccole micce accese", "scoiattoli con fiammiferi sulla coda", "lucertole con cariche di polvere nera"], cat: "animali" },
  { domanda: "Nel 1516, a Roma, quando l'elefante Annone, regalo del re del Portogallo al papa Leone X, si ammalò, i medici lo curarono con...", rispostaVera: "un lassativo con dentro dell'oro", balleCasa: ["un decotto di rose e miele", "bagni caldi con erbe e vino", "una zuppa di spezie e latte"], cat: "animali" },
  { domanda: "L'armadillo a nove bande ha una stranezza: quasi ogni volta che partorisce mette al mondo...", rispostaVera: "quattro gemelli identici", balleCasa: ["un solo cucciolo senza corazza", "due gemelli di colore diverso", "otto cuccioli grandi come noci"], cat: "animali" },
  { domanda: "Un esperimento inglese del 2014 ha offerto alle gazze ladre del cibo vicino a degli anelli lucidi, e le gazze...", rispostaVera: "se ne sono tenute alla larga", balleCasa: ["se li sono portati via di corsa", "li hanno nascosti sotto le foglie", "hanno litigato tra loro per averli"], cat: "animali" },
  { domanda: "Nel 2020 gli scienziati hanno scoperto che, sotto una luce ultravioletta, il pelo dell'ornitorinco brilla di colore...", rispostaVera: "verde-azzurro", balleCasa: ["rosa acceso", "arancione", "viola"], cat: "animali" },
  { domanda: "Nel 2015 dei ricercatori hanno registrato per centinaia di ore le giraffe di tre zoo europei e hanno scoperto che di notte...", rispostaVera: "canticchiano con un lungo ronzio", balleCasa: ["si chiamano con lunghi fischi", "ululano piano come i lupi", "ruggiscono piano come i leoni"], cat: "animali" },
  { domanda: "In uno zoo giapponese, d'inverno, i capibara fanno il bagno in una vasca di acqua calda con dentro...", rispostaVera: "frutti di yuzu", balleCasa: ["chicchi di caffè", "foglie di menta fresca", "sale marino e alghe"], cat: "animali" },
  { domanda: "Dei sensori messi ai rondoni da ricercatori svedesi hanno mostrato che, dopo il nido, restano in volo quasi senza posarsi per circa...", rispostaVera: "dieci mesi", balleCasa: ["quattro mesi", "sei mesi", "otto mesi"], cat: "animali" },
  { domanda: "Nel 1784 Mozart comprò uno storno e scrisse sul libro dei conti «Che bello!», perché l'uccellino sapeva cantare...", rispostaVera: "un motivo quasi uguale a uno suo", balleCasa: ["una canzone da osteria viennese", "una ninna nanna per bambini", "un'aria di un compositore rivale"], cat: "animali" },
  { domanda: "Il merino Shrek, in Nuova Zelanda, per sei anni sfuggì alla tosatura nascondendosi nelle grotte; nel 2004 fu tosato e la sua lana bastava per...", rispostaVera: "una ventina di completi da uomo", balleCasa: ["un tappeto grande come una stanza", "dodici coperte matrimoniali", "tre divani imbottiti"], cat: "animali" },
  { domanda: "Per tenere gli elefanti lontani dai campi di mais, in Kenya alcuni contadini hanno costruito recinzioni con appesi...", rispostaVera: "alveari pieni di api", balleCasa: ["specchi che riflettono il sole", "pupazzi di leone a grandezza naturale", "campanelli di bronzo su ogni palo"], cat: "animali" },
  { domanda: "Nel 1973 due ragni, Arabella e Anita, andarono nello spazio per provare a fare la tela senza gravità. L'idea dell'esperimento era di...", rispostaVera: "una studentessa di liceo di 17 anni", balleCasa: ["un pensionato di 70 anni, ex ingegnere", "un liceale di 15 anni", "una maestra elementare di 34 anni"], cat: "animali" },
  { domanda: "Nel 1992 in Vietnam gli scienziati scoprirono un grosso mammifero mai descritto, il saola, partendo da...", rispostaVera: "un cranio con corna, avuto da un cacciatore", balleCasa: ["le impronte lasciate nel fango di un fiume", "una foto scattata da un turista", "una pelle venduta al mercato di un villaggio"], cat: "animali" },
  { domanda: "In Africa l'indicatore, un uccello, guida gli uomini ai nidi di api selvatiche; dopo che hanno preso il miele, lui mangia soprattutto...", rispostaVera: "la cera d'api", balleCasa: ["la propoli", "la corteccia dell'albero", "i fiori intorno all'alveare"], cat: "animali" },
  { domanda: "Le civette delle tane americane spargono davanti al nido pezzi di ___ per attirare gli insetti di cui si nutrono.", rispostaVera: "cacca di mucca", balleCasa: ["frutta marcia", "carne cruda", "miele e zucchero"], cat: "animali" },
  { domanda: "Nel deserto il maschio della ganga, un uccello, porta l'acqua ai piccoli, anche da molto lontano, tenendola...", rispostaVera: "nelle piume della pancia", balleCasa: ["in una sacca sotto la gola", "nel becco, senza mai ingoiarla", "dentro una foglia arrotolata"], cat: "animali" },
  { domanda: "Ripulendo i suoi alveari dai bruchi della tarma della cera, un'apicoltrice e ricercatrice italiana scoprì che sanno bucare...", rispostaVera: "i sacchetti di plastica", balleCasa: ["le lattine di alluminio", "le tegole di terracotta", "i fili di rame"], cat: "animali" },
  { domanda: "Nel 1862 Charles Darwin vide un'orchidea del Madagascar col nettare in fondo a un tubo lunghissimo e predisse che esisteva...", rispostaVera: "una falena con la lingua lunghissima", balleCasa: ["un colibrì dal becco curvo", "un lemure con la lingua sottile", "un pipistrello dal muso lunghissimo"], cat: "animali" },
  { domanda: "Ogni anno, a fine estate, i bambini delle isole Vestmann, in Islanda, escono di notte con le torce per cercare e salvare...", rispostaVera: "i piccoli di pulcinella di mare", balleCasa: ["gli agnelli persi nella nebbia", "i cuccioli di foca smarriti", "i pulcini di gabbiano caduti dai tetti"], cat: "animali" },
  { domanda: "Il tipo di sangue più raro del mondo, il Rh nullo, ha un soprannome: lo chiamano...", rispostaVera: "sangue d'oro", balleCasa: ["sangue di platino", "sangue di diamante", "sangue di drago"], cat: "scienza" },
  { domanda: "Il corpo umano brilla davvero, con una luce circa mille volte troppo debole per i nostri occhi, e brilla di più...", rispostaVera: "nel tardo pomeriggio", balleCasa: ["di notte, mentre dormiamo", "subito dopo mangiato", "quando fa molto freddo"], cat: "scienza" },
  { domanda: "La parola «pupilla», il cerchio nero al centro dell'occhio, viene da una parola latina che voleva dire...", rispostaVera: "bambolina", balleCasa: ["piccolo specchio", "perlina nera", "goccia d'inchiostro"], cat: "scienza" },
  { domanda: "Secondo uno studio del 1991, quando la mamma mangia aglio il suo latte ne prende l'odore, e il neonato...", rispostaVera: "succhia più a lungo", balleCasa: ["fa una smorfia e smette di bere", "si addormenta dopo due sorsi", "fa la cacca che puzza di aglio"], cat: "scienza" },
  { domanda: "Secondo uno studio del 2016, la prima notte in un letto nuovo dormiamo male perché una parte del cervello...", rispostaVera: "resta di guardia come una sentinella", balleCasa: ["continua a ripassare la giornata", "non riconosce l'odore delle lenzuola", "si confonde sull'ora che è"], cat: "scienza" },
  { domanda: "Nel 1964 lo studente californiano Randy Gardner, per un progetto di scienze, riuscì a restare sveglio...", rispostaVera: "undici giorni di fila", balleCasa: ["quattro giorni di fila", "sei giorni di fila", "tre settimane di fila"], cat: "scienza" },
  { domanda: "Qualche anno fa, a Londra, mentre i chirurghi le toglievano un tumore dal cervello, una paziente rimasta sveglia ha...", rispostaVera: "suonato il suo violino", balleCasa: ["cantato un'aria d'opera", "recitato una poesia a memoria", "fatto le parole crociate"], cat: "scienza" },
  { domanda: "Nella finale di Coppa d'Inghilterra del 1956 il portiere Bert Trautmann, dopo uno scontro, giocò fino alla fine senza sapere di avere...", rispostaVera: "il collo rotto", balleCasa: ["una caviglia rotta", "due costole rotte", "un braccio fratturato"], cat: "scienza" },
  { domanda: "Secondo uno studio del 2009, già pochi giorni dopo la nascita il pianto dei neonati ha la melodia...", rispostaVera: "della lingua della loro mamma", balleCasa: ["della musica ascoltata in gravidanza", "del verso del cane di casa", "della voce dell'ostetrica"], cat: "scienza" },
  { domanda: "Il primo pacemaker da mettere dentro il corpo, costruito in Svezia nel 1958, aveva come stampo una scatoletta di...", rispostaVera: "lucido da scarpe", balleCasa: ["sardine in scatola", "caramelle alla menta", "crema per le mani"], cat: "scienza" },
  { domanda: "Per secoli, in Europa, nelle farmacie si vendeva come medicina la polvere di...", rispostaVera: "mummie egiziane", balleCasa: ["ossa di balena", "pietre di vulcano", "piume di pavone"], cat: "scienza" },
  { domanda: "Nel Settecento, a Londra, per rianimare chi era quasi annegato, i medici gli soffiavano nel sedere...", rispostaVera: "il fumo di tabacco", balleCasa: ["vapore d'aceto", "fumo di zolfo", "pepe in polvere"], cat: "scienza" },
  { domanda: "Nell'antica Roma il medico Scribonio Largo, per far passare il mal di testa, consigliava di appoggiare sulla testa dolorante...", rispostaVera: "un pesce che dà la scossa", balleCasa: ["una rana viva e fredda", "un granchio vivo", "una sanguisuga gigante"], cat: "scienza" },
  { domanda: "Nel Perù degli Inca i chirurghi operavano il cranio e salvavano circa tre pazienti su quattro, molti più dei medici militari della...", rispostaVera: "guerra civile americana", balleCasa: ["Seconda guerra mondiale", "guerra del Vietnam", "guerra di Corea"], cat: "scienza" },
  { domanda: "Nel 1667, a Parigi, il medico Denys fece una delle prime trasfusioni di sangue della storia a un ragazzo di 15 anni, usando sangue di...", rispostaVera: "un agnello", balleCasa: ["un cavallo", "un maiale", "un condannato a morte"], cat: "scienza" },
  { domanda: "Per migliaia di anni, in Mesopotamia e poi in Europa, si è creduto che il mal di denti fosse causato da...", rispostaVera: "un verme nascosto dentro il dente", balleCasa: ["un ragno nascosto nelle gengive", "una pietruzza che cresce nel dente", "un serpentello che dorme in bocca"], cat: "scienza" },
  { domanda: "Nei libri dei medici del Medioevo c'era il disegno di un «uomo zodiacale», che serviva a decidere...", rispostaVera: "quando fare i salassi e le operazioni", balleCasa: ["quanti giorni tenere a letto un malato", "chi poteva diventare medico", "quante medicine dare ai malati"], cat: "scienza" },
  { domanda: "Alexander Fleming, lo scopritore della penicillina, dipingeva quadri usando come colori...", rispostaVera: "microbi vivi", balleCasa: ["polvere di muffa", "sangue di topo", "inchiostro di seppia"], cat: "scienza" },
  { domanda: "Ötzi, l'uomo del ghiaccio vissuto 5.300 anni fa, portava appesi a una cordicella pezzi di fungo, forse come medicina contro...", rispostaVera: "i vermi della pancia", balleCasa: ["il mal di denti", "il mal di montagna", "le punture degli insetti"], cat: "scienza" },
  { domanda: "In una grotta della Slovenia è stato trovato il dente di una persona vissuta 6.500 anni fa, con una crepa riempita di...", rispostaVera: "cera d'api", balleCasa: ["resina di pino", "argilla e saliva", "miele indurito"], cat: "scienza" },
  { domanda: "Anche oggi, in alcuni ospedali, i chirurghi usano le sanguisughe, per esempio dopo aver riattaccato...", rispostaVera: "un dito o un orecchio", balleCasa: ["un dente rotto", "un osso del braccio", "un occhio"], cat: "scienza" },
  { domanda: "L'ultima persona al mondo a prendere il vaiolo in modo naturale, in Somalia nel 1977, faceva il...", rispostaVera: "cuoco in un ospedale", balleCasa: ["pastore di cammelli", "bidello in una scuola", "pescatore di aragoste"], cat: "scienza" },
  { domanda: "Il più famoso medico dell'antica Roma, Galeno, a 28 anni, tornato a Pergamo, diventò il medico dei...", rispostaVera: "gladiatori", balleCasa: ["cavalli da corsa", "marinai del porto", "schiavi delle miniere"], cat: "scienza" },
  { domanda: "Nella tomba di Tutankhamon c'era un pugnale con la lama di ferro: gli esami hanno scoperto che il metallo veniva da...", rispostaVera: "un meteorite", balleCasa: ["una miniera del Sinai", "armi nemiche fuse", "chiodi di nave fenicia"], cat: "storia" },
  { domanda: "Alcuni sandali trovati nella tomba di Tutankhamon hanno, raffigurati sulla suola...", rispostaVera: "i nemici dell'Egitto", balleCasa: ["coccodrilli e rane", "una mappa del Nilo", "stelle e lune"], cat: "storia" },
  { domanda: "Nell'Ottocento dall'Egitto arrivarono in Inghilterra tonnellate di gatti mummificati, e furono venduti per essere usati come...", rispostaVera: "concime per i campi", balleCasa: ["mangime per le galline", "imbottitura per materassi", "colla per i mobili"], cat: "storia" },
  { domanda: "Nei geroglifici egizi il segno che significa \"un milione\" è il disegno di...", rispostaVera: "un uomo con le braccia alzate", balleCasa: ["un serpente con le ali", "un sole circondato da puntini", "una barca piena di sacchi"], cat: "storia" },
  { domanda: "La Stele di Rosetta riporta un decreto del 196 a.C. che rende onori al giovane re e, fra le altre cose, stabilisce anche...", rispostaVera: "sconti sulle tasse ai templi", balleCasa: ["la paga dei soldati del re", "la costruzione di un nuovo porto", "i turni dei guardiani del tempio"], cat: "storia" },
  { domanda: "Per scoprire se una donna aspettava un bambino, gli antichi Egizi le facevano fare la pipì su dei semi di...", rispostaVera: "orzo e grano", balleCasa: ["lino e sesamo", "fave e lenticchie", "papiro e loto"], cat: "storia" },
  { domanda: "Il papiro che racconta il più antico sciopero della storia, fatto in Egitto nel 1157 a.C. dagli operai delle tombe dei faraoni, oggi si trova...", rispostaVera: "al Museo Egizio di Torino", balleCasa: ["al Louvre di Parigi", "al Museo del Cairo", "al British Museum di Londra"], cat: "storia" },
  { domanda: "Gli archeologi che a Olimpia hanno trovato la bottega dove lo scultore Fidia fece la statua di Zeus hanno scoperto anche una tazza con scritto...", rispostaVera: "appartengo a Fidia", balleCasa: ["Fidia mi ha fatto", "bevo per Fidia", "regalo a Fidia"], cat: "storia" },
  { domanda: "Il misterioso congegno di Anticitera, con gli ingranaggi di bronzo, ha più di 2.000 anni e oltre alle eclissi serviva a sapere quando si facevano...", rispostaVera: "le Olimpiadi", balleCasa: ["le feste del vino", "i mercati di Atene", "i matrimoni dei re"], cat: "storia" },
  { domanda: "Secondo lo storico Erodoto, mentre correva da Atene a Sparta a chiedere aiuto, il messaggero Fidippide incontrò sulla strada...", rispostaVera: "il dio Pan", balleCasa: ["una ninfa dei boschi", "il dio Ermes", "un vecchio sacerdote cieco"], cat: "storia" },
  { domanda: "Circa 2.000 anni fa l'inventore greco Erone di Alessandria costruì un distributore automatico: mettevi una moneta e ti dava...", rispostaVera: "l'acqua santa del tempio", balleCasa: ["un pezzo di pane caldo", "un po' d'incenso", "una manciata di datteri"], cat: "storia" },
  { domanda: "La prima donna a vincere ai Giochi olimpici antichi, la principessa spartana Cinisca nel 396 a.C., ci riuscì...", rispostaVera: "facendo correre i suoi cavalli", balleCasa: ["gareggiando travestita da uomo", "vincendo la corsa di velocità", "lanciando il giavellotto più lontano"], cat: "storia" },
  { domanda: "Nell'antica Atene, a mantenere l'ordine in piazza c'era un corpo di arcieri che non erano cittadini ma...", rispostaVera: "schiavi stranieri dello Stato", balleCasa: ["vecchi soldati in pensione", "mercenari pagati dai ricchi", "soldati spartani prestati ad Atene"], cat: "storia" },
  { domanda: "Ai banchetti degli antichi Greci si giocava a kottabos: bisognava lanciare, con un colpo di polso, le ultime gocce di vino per colpire...", rispostaVera: "un piattino in bilico", balleCasa: ["la fiamma di una lucerna", "un'oliva appesa a un filo", "una brocca appesa al soffitto"], cat: "storia" },
  { domanda: "Le ultime parole di Socrate, prima di morire, furono per ricordare agli amici di pagare un debito: dovevano...", rispostaVera: "un gallo al dio Asclepio", balleCasa: ["un'oca ad Atena", "una capra ad Apollo", "un bue a Zeus"], cat: "storia" },
  { domanda: "A Roma, nel quartiere Testaccio, c'è una collina alta circa 35 metri fatta quasi tutta di...", rispostaVera: "cocci di anfore dell'olio", balleCasa: ["ostriche mangiate dai ricchi", "mattoni rotti delle terme", "ossa degli animali dell'arena"], cat: "storia" },
  { domanda: "Su una tavoletta di legno di circa 1.900 anni fa, trovata vicino al Vallo di Adriano, qualcuno scrive di aver mandato calze, sandali e...", rispostaVera: "mutande", balleCasa: ["sciarpe", "guanti", "cappelli"], cat: "storia" },
  { domanda: "Il ricchissimo romano Marco Crasso, racconta Plutarco, si arricchì anche comprando a prezzo stracciato...", rispostaVera: "le case che stavano bruciando", balleCasa: ["le navi appena naufragate", "i campi dopo la grandine", "i cavalli feriti in battaglia"], cat: "storia" },
  { domanda: "L'enorme telo che faceva ombra al pubblico del Colosseo veniva manovrato da...", rispostaVera: "marinai della flotta imperiale", balleCasa: ["gladiatori a riposo", "soldati della guardia", "schiavi addestrati"], cat: "storia" },
  { domanda: "I bambini dell'antica Roma, per decidere a sorte, lanciavano una moneta e invece di dire testa o croce dicevano testa o...", rispostaVera: "nave", balleCasa: ["lupa", "aquila", "spada"], cat: "storia" },
  { domanda: "Nel 2023 l'intelligenza artificiale ha permesso di leggere, senza aprirlo, un rotolo bruciato dal Vesuvio nel 79 d.C.: la prima parola decifrata significa...", rispostaVera: "porpora", balleCasa: ["veleno", "tempesta", "farina"], cat: "storia" },
  { domanda: "Per pagare una guerra senza chiedere nuove tasse, Marco Aurelio mise all'asta per due mesi, nel Foro di Traiano, i tesori del palazzo: tra questi c'erano anche...", rispostaVera: "i vestiti di seta e oro della moglie", balleCasa: ["le statue dei suoi antenati", "i cavalli del circo imperiale", "le armature dei suoi generali"], cat: "storia" },
  { domanda: "Secondo Plutarco, nelle nozze dell'antica Roma i capelli della sposa venivano divisi in ciocche con la punta di...", rispostaVera: "una lancia", balleCasa: ["un pettine d'oro", "una freccia", "una spada corta"], cat: "storia" },
  { domanda: "Secondo Plinio il Vecchio il sapone lo inventarono i Galli, ma lo usavano per...", rispostaVera: "tingersi i capelli di rosso", balleCasa: ["lavare i vestiti di lana", "curare i cavalli malati", "dipingersi la faccia di blu"], cat: "storia" },
  { domanda: "A Pompei, nella tavola calda tornata alla luce nel 2020, nei grandi vasi del bancone c'erano resti di cibo di 2.000 anni fa: anatra, capra, maiale, pesce e...", rispostaVera: "lumache", balleCasa: ["ghiri", "rane", "aragoste"], cat: "storia" },
  { domanda: "Nell'897, a Roma, papa Stefano VI organizzò un vero processo, con giudici e avvocato difensore, contro...", rispostaVera: "un altro papa, morto da mesi", balleCasa: ["un vescovo morto da vent'anni", "un imperatore sepolto a Ravenna", "una statua del suo predecessore"], cat: "storia" },
  { domanda: "Nei libri copiati a mano nel tardo Medioevo, ai margini delle pagine, si vedono spesso cavalieri in armatura che combattono contro...", rispostaVera: "lumache giganti", balleCasa: ["cavallette giganti", "ostriche giganti", "ragni giganti"], cat: "storia" },
  { domanda: "Una torre della cattedrale di Rouen, in Francia, fu pagata in parte con le offerte di chi voleva avere il permesso di...", rispostaVera: "mangiare il burro in Quaresima", balleCasa: ["pescare nel fiume del vescovo", "ballare in chiesa a Carnevale", "giocare a carte la domenica"], cat: "storia" },
  { domanda: "Tra le regole della Magna Carta, il documento inglese del 1215, ce n'è una che ordina di togliere dal Tamigi tutte le...", rispostaVera: "trappole per i pesci", balleCasa: ["oche dei villaggi", "barche con più di due vele", "stagni dei monasteri"], cat: "storia" },
  { domanda: "Nel IX secolo un monaco irlandese scrisse una poesia, ancora studiata, in cui paragona il suo lavoro con le parole a quello del suo...", rispostaVera: "gatto, che caccia i topi", balleCasa: ["cane, che guarda il gregge", "gallo, che sveglia il convento", "asino, che porta i sacchi"], cat: "storia" },
  { domanda: "Nel XII secolo la monaca Ildegarda di Bingen, che scriveva musica e libri di medicina, inventò anche...", rispostaVera: "una lingua segreta tutta sua", balleCasa: ["un linguaggio fatto di soli fischi", "una scrittura da leggere allo specchio", "un sistema di segni con le mani"], cat: "storia" },
  { domanda: "Le note Do, Re, Mi... prendono il nome dalle prime sillabe di un inno medievale a San Giovanni, ma per secoli la prima nota non si chiamava Do, bensì...", rispostaVera: "Ut", balleCasa: ["Ad", "Et", "Ex"], cat: "storia" },
  { domanda: "Nel 1252 il re di Norvegia regalò al re d'Inghilterra Enrico III un orso bianco che, a Londra, poteva...", rispostaVera: "pescare nel Tamigi, legato a una corda", balleCasa: ["giocare con i cani del re", "dormire in cima alla torre", "mangiare alla tavola del re"], cat: "storia" },
  { domanda: "Nell'802 arrivò ad Aquisgrana, dopo un viaggio lunghissimo, l'elefante regalato a Carlo Magno dal califfo di Bagdad. Si chiamava...", rispostaVera: "Abul-Abbas", balleCasa: ["Al-Mansur", "Abu Zayd", "Harun il Piccolo"], cat: "storia" },
  { domanda: "Nel 1206 l'ingegnere arabo al-Jazari descrisse in un libro una barca da festa che galleggiava su un lago, con a bordo...", rispostaVera: "quattro musicisti automatici", balleCasa: ["dodici rematori di legno", "un cuoco che friggeva pesci", "due soldati che si sfidavano a duello"], cat: "storia" },
  { domanda: "Catturato dagli inglesi nel 1356 e poi liberato, il re di Francia Giovanni II il Buono decise di...", rispostaVera: "tornare di sua volontà prigioniero a Londra", balleCasa: ["regalare la corona al suo carceriere", "farsi monaco in un convento inglese", "sfidare a duello il re d'Inghilterra"], cat: "storia" },
  { domanda: "Il re di Francia Carlo VI, a fine Trecento, si convinse di essere fatto di vetro e, per non rompersi, si faceva cucire nei vestiti...", rispostaVera: "delle stecche di ferro", balleCasa: ["dei cuscini di piume", "delle lastre di legno", "dei sacchetti di paglia"], cat: "storia" },
  { domanda: "In un manuale tedesco di combattimento del 1459 si spiega come far duellare un uomo e una donna: per pareggiare, l'uomo doveva stare...", rispostaVera: "in una buca fino alla vita", balleCasa: ["con gli occhi bendati", "seduto su una sedia", "su una gamba sola"], cat: "storia" },
  { domanda: "Il re inglese Etelredo II è detto «the Unready», ma non voleva dire «impreparato»: il soprannome originale significava...", rispostaVera: "mal consigliato", balleCasa: ["amico dei poveri", "che non dorme mai", "re di nessuna terra"], cat: "storia" },
  { domanda: "Nel 1421 Filippo Brunelleschi, l'architetto della cupola di Firenze, ottenne uno dei primi brevetti della storia, ma non per un edificio: era per...", rispostaVera: "un barcone per trasportare il marmo", balleCasa: ["un nuovo modo di cuocere i mattoni", "una scala che si allunga da sola", "un carro con tre ruote"], cat: "storia" },
  { domanda: "Nel 1515 Albrecht Dürer incise un rinoceronte famoso in tutta Europa, senza averne mai visto uno: si basò su una lettera con uno schizzo arrivata da...", rispostaVera: "Lisbona", balleCasa: ["Venezia", "Costantinopoli", "Anversa"], cat: "storia" },
  { domanda: "L'astronomo danese Tycho Brahe, a vent'anni, perse un pezzo di naso in un duello con la spada, dopo una lite a una festa su...", rispostaVera: "chi fosse il miglior matematico", balleCasa: ["chi avesse il cavallo più veloce", "chi fosse il miglior cacciatore", "chi avesse la famiglia più antica"], cat: "storia" },
  { domanda: "Alla corte di Enrico VIII d'Inghilterra, uno degli incarichi più ambiti, dato a uomini di buona famiglia, era quello di...", rispostaVera: "aiutare il re quando andava in bagno", balleCasa: ["scegliere il cane da caccia del re", "tenere il cappello del re durante la messa", "svegliare il re con una campanella"], cat: "storia" },
  { domanda: "Papa Giulio II si fece crescere la barba, cosa rara per un papa, e giurò di non tagliarla finché non...", rispostaVera: "avesse cacciato i francesi dall'Italia", balleCasa: ["avesse finito di costruire San Pietro", "avesse conquistato Venezia", "avesse finito la sua tomba"], cat: "storia" },
  { domanda: "Nel febbraio 1530 l'esercito dell'imperatore Carlo V assediava Firenze. Per sfidare i nemici, i fiorentini decisero di...", rispostaVera: "giocare a calcio in piazza Santa Croce", balleCasa: ["fare una gara di tiro con l'arco", "organizzare un banchetto in piazza", "ballare tutta la notte sulle mura"], cat: "storia" },
  { domanda: "Attraversando il Pacifico, gli uomini di Magellano arrivarono a mangiare segatura e cuoio, e secondo Pigafetta i topi si vendevano a...", rispostaVera: "mezzo ducato l'uno", balleCasa: ["un ducato d'oro l'uno", "due monete d'argento l'uno", "un sacchetto di sale l'uno"], cat: "storia" },
  { domanda: "Nel 1571 una legge inglese obbligava i maschi del popolo, bambini compresi, a indossare ogni domenica e nei giorni di festa...", rispostaVera: "un berretto di lana", balleCasa: ["una sciarpa rossa", "un mantello nero", "dei guanti di pelle"], cat: "storia" },
  { domanda: "Nelle cucine inglesi del Cinquecento c'era una razza apposta di cani, oggi estinta, il cui lavoro era...", rispostaVera: "far girare l'arrosto sullo spiedo", balleCasa: ["tenere lontani i topi dal pane", "svegliare il cuoco all'alba", "assaggiare le minestre"], cat: "storia" },
  { domanda: "Nel testamento di William Shakespeare, l'unica cosa che lascia espressamente alla moglie Anne è...", rispostaVera: "il secondo miglior letto", balleCasa: ["il suo miglior cavallo", "la sua penna d'oca preferita", "una cassapanca piena di libri"], cat: "storia" },
  { domanda: "Già nel Trecento, a Venezia, i maestri vetrai di Murano avevano dalla Repubblica un privilegio che di solito spettava ai nobili, cioè...", rispostaVera: "portare la spada", balleCasa: ["usare le gondole dello Stato", "mangiare alla mensa del Doge", "sedere in Senato"], cat: "storia" },
  { domanda: "Per festeggiare un re di Francia, Leonardo da Vinci costruì un leone meccanico che camminava da solo e poi si apriva sul petto, mostrando...", rispostaVera: "dei gigli, simbolo della Francia", balleCasa: ["un uccellino meccanico che cantava", "una pioggia di monete d'oro", "una piccola corona d'argento"], cat: "storia" },
  { domanda: "Il capitano di ventura inglese John Hawkwood, che nel Trecento combatté in Italia e ha un enorme affresco nel Duomo di Firenze, da noi era chiamato...", rispostaVera: "Giovanni Acuto", balleCasa: ["Giovanni Sparviero", "Giovanni Boscofalco", "Giovanni Legnoduro"], cat: "storia" },
  { domanda: "Nel 1859 Stati Uniti e Gran Bretagna rischiarono la guerra per un'isola e schierarono navi e cannoni, ma l'unico morto fu...", rispostaVera: "un maiale", balleCasa: ["un cavallo da tiro", "un cane da guardia", "una capra"], cat: "storia" },
  { domanda: "Nel 1739 la Gran Bretagna dichiarò guerra alla Spagna: ancora oggi la chiamano «guerra dell'___ di Jenkins».", rispostaVera: "orecchio", balleCasa: ["orologio", "ombrello", "occhio"], cat: "storia" },
  { domanda: "La guerra del 1838-1839 in cui la Francia bloccò i porti del Messico è passata alla storia come la «guerra dei ___».", rispostaVera: "pasticcini", balleCasa: ["tortillas", "fagioli", "pappagalli"], cat: "storia" },
  { domanda: "Nel 1716 il re di Prussia regalò allo zar Pietro il Grande un'intera stanza fatta di ambra e in cambio ricevette...", rispostaVera: "dei soldati altissimi", balleCasa: ["dei cavalli bianchi di razza", "una nave da guerra", "una cassa di pellicce di zibellino"], cat: "storia" },
  { domanda: "Da ambasciatore in Francia, Benjamin Franklin scrisse un saggio scherzoso in cui chiedeva agli scienziati una medicina per rendere profumate...", rispostaVera: "le scorregge", balleCasa: ["l'alito", "il sudore", "i piedi"], cat: "storia" },
  { domanda: "Nel 1912 un uomo sparò al petto all'ex presidente Theodore Roosevelt, ma il proiettile fu rallentato dall'astuccio degli occhiali e da...", rispostaVera: "un discorso di 50 pagine piegato in tasca", balleCasa: ["un portasigari d'argento nel taschino", "una Bibbia tascabile regalo della moglie", "un taccuino di pelle pieno di appunti"], cat: "storia" },
  { domanda: "Nel 1943 gli americani provarono a bruciare il Giappone con pipistrelli portabombe. In un test i pipistrelli scapparono e andarono a nascondersi sotto...", rispostaVera: "un serbatoio di carburante", balleCasa: ["un mucchio di paracadute", "una pila di casse di munizioni", "il palco delle autorità"], cat: "storia" },
  { domanda: "Nel 1943 gli inglesi lasciarono in mare vicino alla Spagna un cadavere con la divisa da ufficiale, per ingannare i tedeschi. Nelle sue tasche misero anche...", rispostaVera: "la foto di una fidanzata inventata", balleCasa: ["un mazzo di carte da gioco", "un biglietto della lotteria", "una pipa di radica"], cat: "storia" },
  { domanda: "Il soldato giapponese Hiroo Onoda continuò a combattere nella giungla delle Filippine fino al 1974, e si arrese solo quando glielo ordinò...", rispostaVera: "il suo vecchio comandante, diventato libraio", balleCasa: ["un suo ex compagno, diventato prete", "un generale americano arrivato in elicottero", "l'imperatore in persona, via radio"], cat: "storia" },
  { domanda: "Nella più antica foto con una persona, scattata a Parigi nel 1838, la strada affollata sembra vuota: si vedono solo gli immobili, come un uomo che si faceva...", rispostaVera: "lucidare gli stivali", balleCasa: ["tagliare i capelli", "fare la barba", "ferrare il cavallo"], cat: "storia" },
  { domanda: "Quando inventò il telefono, Alexander Graham Bell voleva che si rispondesse alle chiamate dicendo...", rispostaVera: "«ahoy!», come i marinai", balleCasa: ["«olà!», come i cavalieri", "«avanti!», come i soldati", "«buongiorno!», come i frati"], cat: "storia" },
  { domanda: "Nel 1877, per provare il suo nuovo fonografo, Thomas Edison registrò la sua voce mentre recitava la filastrocca...", rispostaVera: "Mary aveva un agnellino", balleCasa: ["Tre topolini ciechi", "Jack e Jill salgono la collina", "Baa baa pecora nera"], cat: "storia" },
  { domanda: "Nel 1851 un medico inglese presentò a Londra una macchina per prevedere i temporali: una campanella suonava all'arrivo della tempesta grazie a dodici...", rispostaVera: "sanguisughe in bottiglia", balleCasa: ["rane in barattolo", "grilli in gabbia", "lumache su un filo"], cat: "storia" },
  { domanda: "I pittori dell'Ottocento, anche i preraffaelliti, amavano un bel colore marrone che si ricavava macinando...", rispostaVera: "vere mummie egizie", balleCasa: ["ossa di balena arrostite", "sangue di bue seccato", "pelli di serpente macinate"], cat: "storia" },
  { domanda: "Fino al 1826 il paesino umbro di Cospaia è stato uno Stato indipendente, perché nel trattato sui confini tra Firenze e il Papa qualcuno aveva confuso...", rispostaVera: "due torrenti con lo stesso nome", balleCasa: ["due frati con lo stesso nome", "due paesi con lo stesso nome", "una mappa letta al contrario"], cat: "storia" },
  { domanda: "Nel 1850, esule a New York, Giuseppe Garibaldi per guadagnarsi da vivere lavorò in una fabbrica di...", rispostaVera: "candele", balleCasa: ["sapone", "cappelli", "maccheroni"], cat: "storia" },
  { domanda: "Nel 1834 la ciurma della Beagle mangiò, in Patagonia, un grosso uccello cacciato dal pittore di bordo. Poi Darwin capì che era una specie rara e dagli avanzi recuperò...", rispostaVera: "testa, collo, zampe e un'ala", balleCasa: ["solo il becco e le ossa", "il cuore e lo stomaco", "le uova ancora nel nido"], cat: "storia" },
  { domanda: "I primi passeggeri di una mongolfiera, nel 1783 davanti al re di Francia, furono...", rispostaVera: "una pecora, un'anatra e un gallo", balleCasa: ["un cane, un gatto e un coniglio", "due piccioni e una scimmia", "un maiale, un'oca e un gatto"], cat: "storia" },
  { domanda: "Si racconta che il pirata Barbanera, per sembrare un demone in battaglia, si infilasse sotto il cappello...", rispostaVera: "micce accese che fumavano", balleCasa: ["fuochi d'artificio accesi", "ramoscelli di zolfo che bruciavano", "due teschi di scimmia"], cat: "storia" },
  { domanda: "Nel 1802, dopo un viaggio di tre settimane, il presidente americano Jefferson ricevette in dono da una cittadina del Massachusetts...", rispostaVera: "una forma di formaggio da 560 chili", balleCasa: ["una botte di sidro da mille litri", "una torta di mele alta due metri", "un bue arrosto intero"], cat: "storia" },
  { domanda: "Alla fine dell'Ottocento il cuoco Escoffier inventò un dolce con le pesche per la cantante Nellie Melba e lo servì sopra...", rispostaVera: "un cigno scolpito nel ghiaccio", balleCasa: ["una barchetta di zucchero", "un cappello di cioccolato", "uno scrigno di meringa"], cat: "storia" },
  { domanda: "Nel 1867 la polizia di San Francisco arrestò Joshua Norton, che si credeva «Imperatore degli Stati Uniti». Quando fu liberato con le scuse, lui concesse al poliziotto...", rispostaVera: "un perdono imperiale", balleCasa: ["il titolo di duca", "una medaglia imperiale", "un posto nella guardia imperiale"], cat: "storia" },
  { domanda: "Verso il 1900 un cavallo tedesco, Hans, sembrava saper contare battendo lo zoccolo. Nel 1907 si scoprì che sbagliava quasi sempre se non poteva vedere...", rispostaVera: "la faccia di chi lo interrogava", balleCasa: ["la lavagna con i numeri", "una carota davanti al muso", "i cartelli con le cifre"], cat: "storia" },
  { domanda: "Nel 1704 il compositore Händel fece un duello con la spada contro un collega, e si salvò perché la spada dell'altro fu deviata da...", rispostaVera: "un grosso bottone della sua giacca", balleCasa: ["la fibbia della cintura", "il suo orologio da tasca", "una tabacchiera d'argento"], cat: "storia" },
  { domanda: "Negli anni 1840 le ammiratrici del pianista Franz Liszt conservavano come reliquie, in piccole ampolle di vetro...", rispostaVera: "i fondi del suo caffè", balleCasa: ["le sue lacrime", "l'acqua dove si lavava le mani", "i petali dei fiori che gli lanciavano"], cat: "storia" },
  { domanda: "Nella Seconda guerra mondiale lo psicologo B. F. Skinner progettò una bomba guidata sul bersaglio da...", rispostaVera: "piccioni addestrati a beccare uno schermo", balleCasa: ["topi addestrati a premere pedali", "api addestrate a seguire un odore", "scimmie addestrate a premere bottoni"], cat: "storia" },
  { domanda: "Si racconta che, dopo la Rivoluzione francese, la Gioconda lasciò per un po' il Louvre e finì appesa...", rispostaVera: "nella camera da letto di Napoleone", balleCasa: ["nella cucina di un castello reale", "nella cantina di un monastero", "nel salotto di una principessa"], cat: "storia" },
  { domanda: "Fino al 1866, nei fine settimana di agosto, la piazza Navona di Roma veniva...", rispostaVera: "allagata apposta, come un laghetto", balleCasa: ["riempita di sabbia come una spiaggia", "coperta di tende da circo", "riempita di giostre per i bambini"], cat: "italia" },
  { domanda: "I krumiri, i biscotti nati a Casale Monferrato nel 1878, furono fatti curvi, secondo la tradizione della pasticceria, per ricordare...", rispostaVera: "i baffi del re Vittorio Emanuele II", balleCasa: ["le corna del toro simbolo di Torino", "le piume dei cappelli dei bersaglieri", "la curva dei ponti sul fiume Po"], cat: "italia" },
  { domanda: "Il portico che da Bologna sale fino al santuario della Madonna di San Luca è il più lungo del mondo e, secondo il conteggio più noto, ha...", rispostaVera: "666 archi", balleCasa: ["365 archi", "1.001 archi", "108 archi"], cat: "italia" },
  { domanda: "Dopo aver vinto la battaglia di Zappolino contro Bologna, nel 1325, i soldati di Modena portarono a casa come trofeo...", rispostaVera: "un secchio di legno preso da un pozzo", balleCasa: ["una pentola di rame presa da una cucina", "una botte di vino presa da una cantina", "una campana presa da una chiesa"], cat: "italia" },
  { domanda: "Nel 1984 a Livorno dragarono un canale in cerca di sculture di Modigliani e ne trovarono tre, false: una la scolpirono per scherzo tre studenti con...", rispostaVera: "un trapano elettrico", balleCasa: ["una vecchia lima da fabbro", "carta vetrata e un coltello", "un seghetto da giardino"], cat: "italia" },
  { domanda: "La Torre del Mangia, il simbolo di Siena, prende il nome da...", rispostaVera: "un campanaro che spendeva tutti i soldi", balleCasa: ["un cuoco che viveva in cima alla torre", "un mercante di cibo della piazza", "un soldato con un appetito enorme"], cat: "italia" },
  { domanda: "La bandiera dell'isola d'Elba, voluta da Napoleone nel 1814 quando fu esiliato lì, ha su una striscia rossa...", rispostaVera: "tre api d'oro", balleCasa: ["tre stelle d'argento", "tre gigli d'oro", "tre aquile nere"], cat: "italia" },
  { domanda: "Sui ponteggi della cupola del Duomo di Firenze, a decine di metri d'altezza, Brunelleschi fece allestire anche...", rispostaVera: "locali dove mangiare e bere", balleCasa: ["stanze dove dormire la notte", "piccole cappelle dove pregare", "botteghe dove riparare gli attrezzi"], cat: "italia" },
  { domanda: "La Cascata delle Marmore, in Umbria, alta 165 metri, deve il suo corso a un canale che i Romani scavarono nel 271 a.C. per...", rispostaVera: "far scolare l'acqua di una palude", balleCasa: ["portare l'acqua a una città vicina", "far girare le macine di un mulino", "fermare le piene del fiume Tevere"], cat: "italia" },
  { domanda: "Fino all'Ottocento i marinai e gli abitanti di Capri evitavano la Grotta Azzurra, perché si credeva che dentro ci abitassero...", rispostaVera: "streghe e mostri", balleCasa: ["fantasmi di pirati", "fate e folletti", "spiriti dei marinai annegati"], cat: "italia" },
  { domanda: "Ad Altamura, in Puglia, lo scheletro di un Neanderthal trovato nel 1993 in una grotta è ancora lì: le sue ossa sono incollate alla roccia da...", rispostaVera: "una crosta di cristalli di calcare", balleCasa: ["una crosta di sabbia indurita", "radici di antichi alberi", "una colata di fango secco"], cat: "italia" },
  { domanda: "Sulla monetina italiana da 1 centesimo di euro è disegnato...", rispostaVera: "Castel del Monte", balleCasa: ["la Torre di Pisa", "il Ponte di Rialto", "la Fontana di Trevi"], cat: "italia" },
  { domanda: "Se a Trieste chiedi al bar un «capo in b», ti portano...", rispostaVera: "un piccolo cappuccino in bicchiere", balleCasa: ["un caffè lungo servito freddo", "un caffè d'orzo con la panna", "un caffè con un goccio di grappa"], cat: "italia" },
  { domanda: "Per controllare se un prosciutto di Parma è maturato bene, gli esperti lo bucano con un ago fatto di...", rispostaVera: "osso di cavallo", balleCasa: ["osso di mucca", "corno di capra", "legno di ginepro"], cat: "italia" },
  { domanda: "La forma a stella a otto punte del pandoro, brevettato a Verona nel 1894, è stata disegnata da...", rispostaVera: "un pittore", balleCasa: ["un architetto", "una suora", "un orafo"], cat: "italia" },
  { domanda: "A Milano, il 3 febbraio, giorno di San Biagio, per proteggere la gola si mangia...", rispostaVera: "il panettone avanzato di Natale", balleCasa: ["un cucchiaio di miele e limone", "il brodo caldo di cappone", "una mela cotta con la cannella"], cat: "italia" },
  { domanda: "Nel 1930 il poeta Marinetti e i futuristi chiesero di abolire la pastasciutta perché, secondo loro...", rispostaVera: "rende scettici, lenti e pessimisti", balleCasa: ["rovina i denti e la voce", "fa venire il mal di testa", "toglie il fiato a chi fa sport"], cat: "italia" },
  { domanda: "Nel Decameron di Boccaccio, nel Paese di Bengodi c'è una montagna di parmigiano grattugiato dove si cuociono maccheroni e ravioli e poi si...", rispostaVera: "buttano giù dalla montagna", balleCasa: ["portano al re su un carro", "vendono al mercato di Firenze", "lasciano raffreddare nella neve"], cat: "italia" },
  { domanda: "Fino al 2006, il colore rosso del Campari veniva da...", rispostaVera: "insetti schiacciati, le cocciniglie", balleCasa: ["fiori di ibisco essiccati", "radici di barbabietola rossa", "bacche di goji spremute"], cat: "italia" },
  { domanda: "Il Prosecco prende il nome da un piccolo paese che si trova vicino a...", rispostaVera: "Trieste", balleCasa: ["Treviso", "Vicenza", "Bolzano"], cat: "italia" },
  { domanda: "Nel 1982, a Bologna, l'Accademia Italiana della Cucina ha depositato la ricetta ufficiale del ragù...", rispostaVera: "alla Camera di Commercio", balleCasa: ["in tribunale, davanti a un giudice", "in una banca svizzera", "al Ministero dell'Agricoltura"], cat: "italia" },
  { domanda: "Le mafaldine, la pasta lunga con i bordi ondulati, prendono il nome da...", rispostaVera: "una principessa di Casa Savoia", balleCasa: ["una cantante napoletana", "una cuoca bolognese dell'Ottocento", "la moglie di un pastaio"], cat: "italia" },
  { domanda: "A Firenze, nei muri di molti palazzi antichi, ci sono piccole finestrelle ad arco, le «buchette», che i nobili usavano per...", rispostaVera: "vendere il vino ai passanti", balleCasa: ["far passare la posta ai servitori", "controllare chi bussava alla porta", "dare da mangiare ai gatti"], cat: "italia" },
  { domanda: "Le mele annurca, in Campania, diventano rosse perché dopo la raccolta vengono lasciate per giorni...", rispostaVera: "sdraiate sulla paglia, a terra", balleCasa: ["appese a testa in giù", "chiuse al buio in cantina", "immerse nell'acqua fredda"], cat: "italia" },
  { domanda: "A Matera, per riconoscere il proprio pane nel forno di tutti, ogni famiglia lo segnava con...", rispostaVera: "un timbro di legno con le iniziali", balleCasa: ["un nodo di spago colorato", "un disegno fatto con le dita", "un foglietto con il cognome"], cat: "italia" },
  { domanda: "Il formaggio di fossa, tenuto sottoterra in buche sigillate da agosto, in Romagna tradizionalmente si tira fuori il giorno di...", rispostaVera: "Santa Caterina, il 25 novembre", balleCasa: ["San Martino, l'11 novembre", "Sant'Andrea, il 30 novembre", "Santa Lucia, il 13 dicembre"], cat: "italia" },
  { domanda: "Per il nocino, la tradizione modenese vuole che le noci verdi siano colte la notte di San Giovanni, a mano, da una donna che sale sull'albero...", rispostaVera: "a piedi scalzi", balleCasa: ["con gli occhi bendati", "cantando una filastrocca", "dopo un bagno nel fiume"], cat: "italia" },
  { domanda: "Il primo supermercato Esselunga, aperto a Milano nel 1957, nacque soprattutto con i soldi di una famosa famiglia americana: i ___.", rispostaVera: "Rockefeller", balleCasa: ["Kennedy", "Vanderbilt", "Ford"], cat: "italia" },
  { domanda: "Il radicchio tardivo di Treviso diventa dolce e croccante perché, dopo la raccolta, per circa due settimane lo si tiene...", rispostaVera: "al buio, con le radici nell'acqua", balleCasa: ["sotto la neve, coperto di paglia", "appeso a testa in giù in cantina", "sepolto sotto la sabbia"], cat: "italia" },
  { domanda: "Nel 1666, durante il Grande incendio di Londra, il diarista Samuel Pepys, per salvare un pezzo del suo prezioso Parmigiano...", rispostaVera: "lo seppellì in giardino", balleCasa: ["lo nascose dentro un camino spento", "lo gettò nel Tamigi", "lo regalò al re Carlo II"], cat: "italia" },
  { domanda: "Il maiale nero con la fascia bianca, la cinta senese, si vede già in un affresco del 1338 nel Palazzo Pubblico di Siena dipinto da...", rispostaVera: "Ambrogio Lorenzetti", balleCasa: ["Simone Martini", "Taddeo di Bartolo", "Spinello Aretino"], cat: "italia" },
  { domanda: "A Gragnano, vicino a Napoli, nell'Ottocento i maccheroni appena fatti si mettevano ad asciugare...", rispostaVera: "stesi nelle strade del paese", balleCasa: ["dentro grotte scavate nel tufo", "sui tetti, tra i comignoli", "sulle spiagge, al sole del mare"], cat: "italia" },
  { domanda: "L'insalata Caesar prende il nome dal ristoratore italiano Caesar Cardini, che la inventò nel 1924...", rispostaVera: "in Messico, a Tijuana", balleCasa: ["in Argentina, a Rosario", "negli Stati Uniti, a Chicago", "a Cuba, all'Avana"], cat: "mondo" },
  { domanda: "Nel 2001 il ministro degli Esteri britannico Robin Cook disse in un discorso che un vero piatto nazionale della Gran Bretagna è ormai...", rispostaVera: "il pollo tikka masala", balleCasa: ["il kebab con le patatine", "la pizza al prosciutto", "il riso saltato cinese"], cat: "mondo" },
  { domanda: "Il kiwi, prima che nel 1959 gli esportatori neozelandesi gli cambiassero nome, si chiamava...", rispostaVera: "uva spina cinese", balleCasa: ["mela di montagna", "uovo peloso", "limone d'Oriente"], cat: "mondo" },
  { domanda: "In Siberia, fino alla Seconda guerra mondiale, come moneta si usavano anche dei mattoni di...", rispostaVera: "tè pressato", balleCasa: ["orzo pressato", "burro essiccato", "carne secca di renna"], cat: "mondo" },
  { domanda: "Federico il Grande, re di Prussia, volle il monopolio del caffè e assunse circa 400 veterani di guerra per andare in giro a...", rispostaVera: "annusare l'aria in cerca di caffè", balleCasa: ["contare le tazzine nelle locande", "spiare chi macinava i chicchi", "assaggiare il caffè nelle case"], cat: "mondo" },
  { domanda: "Nel 1759 Arthur Guinness prese in affitto una birreria abbandonata di Dublino con un contratto lungo...", rispostaVera: "9.000 anni", balleCasa: ["99 anni", "999 anni", "5.000 anni"], cat: "mondo" },
  { domanda: "Il 31 luglio 1970 la marina inglese smise di dare ai marinai la razione quotidiana di rum, e quel giorno fu soprannominato...", rispostaVera: "Black Tot Day", balleCasa: ["Dry Navy Day", "Sober Monday", "Last Grog Day"], cat: "mondo" },
  { domanda: "Dal 1971 negli Stati Uniti è vietato importare l'haggis scozzese, perché uno degli ingredienti è...", rispostaVera: "il polmone di pecora", balleCasa: ["il cervello di mucca", "gli occhi di pecora", "la lingua di cavallo"], cat: "mondo" },
  { domanda: "Tra Nigeria e Ghana va avanti da anni una finta «guerra» per decidere chi cucina meglio...", rispostaVera: "il riso jollof", balleCasa: ["il pane di manioca", "la zuppa di arachidi", "gli spiedini di capra"], cat: "mondo" },
  { domanda: "Il «bunny chow», piatto famoso di Durban, in Sudafrica, è un curry servito dentro...", rispostaVera: "una pagnotta svuotata", balleCasa: ["una zucca svuotata", "mezza noce di cocco", "un cestino di foglie"], cat: "mondo" },
  { domanda: "In Olanda, quando nasce un bambino, si offrono agli ospiti fette biscottate con sopra i «topolini» (muisjes), cioè...", rispostaVera: "semi di anice zuccherati", balleCasa: ["palline di marzapane", "mandorle tostate col miele", "chicchi di caffè al cioccolato"], cat: "mondo" },
  { domanda: "Due regioni dell'India, il Bengala Occidentale e l'Odisha, hanno litigato per anni, con richieste ufficiali di marchio, su chi avesse inventato il dolce...", rispostaVera: "il rasgulla", balleCasa: ["il gulab jamun", "il jalebi", "il laddu"], cat: "mondo" },
  { domanda: "Ogni 23 dicembre, a Oaxaca, in Messico, si fa una gara di sculture fatte con...", rispostaVera: "ravanelli giganti", balleCasa: ["grosse zucche", "peperoncini enormi", "cipolle intagliate"], cat: "mondo" },
  { domanda: "In Groenlandia il kiviak, piatto tradizionale, si prepara cucendo centinaia di uccelli marini interi, piume comprese, dentro una pelle di foca, che poi viene...", rispostaVera: "sepolta sotto un cumulo di sassi", balleCasa: ["appesa al vento fino a primavera", "lasciata a congelare nel ghiaccio", "affumicata sopra il fuoco per mesi"], cat: "mondo" },
  { domanda: "La paella valenciana tradizionale, quella che a Valencia considerano la vera, oltre a riso, zafferano e fagiolini ha...", rispostaVera: "coniglio, pollo e lumache", balleCasa: ["gamberi, cozze e calamari", "agnello, maiale e carciofi", "salsiccia e peperoni rossi"], cat: "mondo" },
  { domanda: "Per studiare la vitamina C, in alcuni esperimenti il premio Nobel Albert Szent-Györgyi usò come fonte...", rispostaVera: "la paprika", balleCasa: ["i kiwi", "il tè verde", "il prezzemolo"], cat: "mondo" },
  { domanda: "Secondo le statistiche del 2016, il Paese in cui si beve più tè a testa è...", rispostaVera: "la Turchia", balleCasa: ["il Marocco", "la Russia", "la Cina"], cat: "mondo" },
  { domanda: "Fino al 2011, per la legge russa, la birra non era considerata un alcolico ma...", rispostaVera: "un alimento", balleCasa: ["un tipo di tisana", "un integratore", "un medicinale"], cat: "mondo" },
  { domanda: "Prima di chiamarsi Pepsi, la bibita inventata nel 1893 da un farmacista della Carolina del Nord si chiamava...", rispostaVera: "Brad's Drink", balleCasa: ["Doc's Soda", "Carolina Fizz", "Dixie Pop"], cat: "mondo" },
  { domanda: "In un sondaggio del 2000 i giapponesi hanno votato come migliore invenzione giapponese del Novecento...", rispostaVera: "gli spaghetti istantanei", balleCasa: ["il sushi su nastro", "il riso in lattina", "il tè freddo in bottiglia"], cat: "mondo" },
  { domanda: "Sulle Ande, per fare patate che durano anni, le si lascia gelare di notte e asciugare al sole, poi le si...", rispostaVera: "pesta coi piedi", balleCasa: ["affumica nel camino", "ricopre di cenere", "bolle nel latte"], cat: "mondo" },
  { domanda: "Per fare la chicha, bevanda alcolica tradizionale del Sudamerica, in certi luoghi la manioca o il mais venivano prima...", rispostaVera: "masticati e sputati", balleCasa: ["lasciati al sole per un mese", "avvolti in foglie di banano", "bolliti nel latte"], cat: "mondo" },
  { domanda: "Nel 1976, in una degustazione alla cieca a Parigi, i giudici francesi diedero il primo posto tra i rossi a un vino...", rispostaVera: "della California", balleCasa: ["dell'Australia", "del Sudafrica", "del Cile"], cat: "mondo" },
  { domanda: "Nel 1968 il Pakistan regalò dei manghi a Mao Zedong, e in Cina quel regalo fu festeggiato...", rispostaVera: "con grandi processioni", balleCasa: ["con 21 colpi di cannone", "con una festa di tre giorni", "con fuochi d'artificio"], cat: "mondo" },
  { domanda: "In Giappone, dal 1980, una bevanda per chi fa sport si chiama «Pocari ___».", rispostaVera: "Sweat, cioè sudore", balleCasa: ["Splash, cioè schizzo", "Power, cioè forza", "Wave, cioè onda"], cat: "mondo" },
  { domanda: "Dopo i terremoti di Christchurch, nel 2012 sparì dai negozi neozelandesi il Marmite, la crema di lievito, e la crisi fu soprannominata...", rispostaVera: "Marmageddon", balleCasa: ["Toastapocalypse", "Spreadgate", "Yeast Panic"], cat: "mondo" },
  { domanda: "I Post-it sono gialli per puro caso: i loro inventori, per i primi esperimenti, usarono...", rispostaVera: "la carta di scarto del laboratorio accanto", balleCasa: ["i fogli di un vecchio calendario", "la carta da imballo avanzata", "le buste gialle del direttore"], cat: "invenzioni" },
  { domanda: "Il nome Velcro nasce dall'unione di due parole francesi che vogliono dire...", rispostaVera: "velluto e uncino", balleCasa: ["velo e nodo", "vela e corda", "pelle e catena"], cat: "invenzioni" },
  { domanda: "Il nastro adesivo Scotch si chiama così per un'offesa: verso il 1925 un verniciatore, stufo del nastro di prova, disse all'inventore che i suoi capi erano...", rispostaVera: "tirchi come gli scozzesi", balleCasa: ["precisi come gli svizzeri", "lenti come i bradipi", "burberi come i marinai"], cat: "invenzioni" },
  { domanda: "Lo spray WD-40, che oggi si usa in casa per i cardini che cigolano, negli anni Cinquanta fu creato per proteggere dalla ruggine...", rispostaVera: "il rivestimento di un missile", balleCasa: ["la carena di un sommergibile", "le ali di un bombardiere", "le ruote di un carro armato"], cat: "invenzioni" },
  { domanda: "Quando nel 1924 arrivarono sul mercato, i fazzoletti di carta Kleenex servivano per togliere...", rispostaVera: "la crema dal viso", balleCasa: ["le macchie dai vestiti", "il fango dalle scarpe", "la polvere dai mobili"], cat: "invenzioni" },
  { domanda: "Sulle prime scatolette di latta dell'Ottocento le istruzioni per aprirle dicevano di usare...", rispostaVera: "martello e scalpello", balleCasa: ["un coltello e una pietra", "una lima e una tenaglia", "un'ascia e un cuneo"], cat: "invenzioni" },
  { domanda: "Il pluriball, quello con le bolle da far scoppiare, fu inventato nel 1957 per essere...", rispostaVera: "una carta da parati", balleCasa: ["un materassino da spiaggia", "una tovaglia antiscivolo", "un tappeto per bambini"], cat: "invenzioni" },
  { domanda: "Il chewing gum americano Dubble Bubble, inventato nel 1928, è rosa perché...", rispostaVera: "era l'unico colorante che c'era in fabbrica", balleCasa: ["lo scelse la figlia del proprietario", "lo estrasse a sorte un operaio", "ricordava il colore della lingua"], cat: "invenzioni" },
  { domanda: "Il codice QR, quello che si inquadra col telefono, fu inventato in Giappone nel 1994: il suo disegno è stato influenzato da...", rispostaVera: "le pedine del gioco del Go", balleCasa: ["un cruciverba", "i tatami di una casa giapponese", "le tessere del mahjong"], cat: "invenzioni" },
  { domanda: "Secondo il suo disegnatore, il logo della Apple ha un morso perché, senza, la mela poteva sembrare...", rispostaVera: "una ciliegia", balleCasa: ["una pesca", "una pera", "un'arancia"], cat: "invenzioni" },
  { domanda: "La parola inglese \"zipper\", che vuol dire cerniera lampo, nel 1923 fu usata per la prima volta per un modello di...", rispostaVera: "stivali di gomma", balleCasa: ["tende da campeggio", "cappotti da pescatore", "sacchi a pelo"], cat: "invenzioni" },
  { domanda: "Una lampadina accesa quasi senza pause dal 1901 si trova a Livermore, in California, dentro una...", rispostaVera: "caserma dei pompieri", balleCasa: ["stazione dei treni", "chiesa di campagna", "scuola elementare"], cat: "invenzioni" },
  { domanda: "Nel 1982 un professore americano propose la faccina :-) dopo che, su una bacheca di computer, molti presero sul serio un finto avviso di...", rispostaVera: "contaminazione da mercurio in un ascensore", balleCasa: ["una fuga di gas in un laboratorio", "un'invasione di formiche in mensa", "una perdita d'acido in un corridoio"], cat: "invenzioni" },
  { domanda: "Tra il 1998 e il 1999 i servizi segreti americani della NSA vietarono ai dipendenti di portare in ufficio...", rispostaVera: "i Furby", balleCasa: ["i Tamagotchi", "i Game Boy", "le bambole Barbie"], cat: "invenzioni" },
  { domanda: "Il Super Soaker, famoso fucile ad acqua, nacque per caso mentre un ingegnere, che lavorò anche per la NASA, faceva esperimenti su...", rispostaVera: "un nuovo sistema di refrigerazione", balleCasa: ["un paracadute per i satelliti", "una doccia per gli astronauti", "un carburante per i razzi"], cat: "invenzioni" },
  { domanda: "Il gioco da cui nasce il Risiko fu inventato in Francia nel 1957 da un regista premiato con l'Oscar per un cortometraggio su un bambino e...", rispostaVera: "un palloncino rosso", balleCasa: ["un cane smarrito", "un ombrello giallo", "una barchetta di carta"], cat: "invenzioni" },
  { domanda: "Il nome Starbucks viene dal romanzo Moby Dick, dove Starbuck è...", rispostaVera: "il primo ufficiale della nave", balleCasa: ["il cuoco di bordo", "il mozzo più piccolo", "il medico della ciurma"], cat: "invenzioni" },
  { domanda: "Il suono che faceva Windows 95 quando si accendeva il computer fu composto dal musicista inglese...", rispostaVera: "Brian Eno", balleCasa: ["Elton John", "Mike Oldfield", "Phil Collins"], cat: "invenzioni" },
  { domanda: "La suoneria più famosa dei vecchi telefoni Nokia, apparsa nel 1994, è presa da...", rispostaVera: "un valzer per chitarra del 1902", balleCasa: ["una sonata per pianoforte di Chopin", "una canzone popolare finlandese", "un vecchio inno sportivo"], cat: "invenzioni" },
  { domanda: "Nel 1943 negli Stati Uniti, per quasi due mesi, fu vietato vendere il pane...", rispostaVera: "già affettato", balleCasa: ["bianco", "ancora caldo", "con l'uvetta"], cat: "invenzioni" },
  { domanda: "La PlayStation nacque perché la Nintendo, nel 1991, cancellò un accordo con la Sony, che doveva costruire per lei...", rispostaVera: "un lettore di CD per il Super Nintendo", balleCasa: ["un lettore di cassette per il Game Boy", "un modem per il Super Nintendo", "un videoregistratore per il Super Nintendo"], cat: "invenzioni" },
  { domanda: "L'austriaco che creò la Red Bull prese l'idea in Thailandia, da una bevanda locale che, a suo dire, gli aveva fatto passare...", rispostaVera: "il jet lag", balleCasa: ["il mal di testa", "il mal di stomaco", "il mal d'auto"], cat: "invenzioni" },
  { domanda: "Il prototipo del primo mouse, costruito negli anni Sessanta da Douglas Engelbart, aveva la scocca fatta di...", rispostaVera: "legno", balleCasa: ["cartone", "gomma dura", "alluminio"], cat: "invenzioni" },
  { domanda: "I progettisti della bottiglia della Coca-Cola, nel 1915, cercarono in biblioteca la foglia di coca e la noce di cola ma, non trovandole, si ispirarono a...", rispostaVera: "un baccello di cacao", balleCasa: ["una zucca da campo", "una pigna", "un fiore di loto"], cat: "invenzioni" },
  { domanda: "Durante l'occupazione tedesca della Norvegia, nella Seconda guerra mondiale, molti norvegesi portavano sul bavero della giacca, come segno di resistenza...", rispostaVera: "una graffetta", balleCasa: ["un bottone dorato", "una piuma di gallo", "una spilla a forma di renna"], cat: "invenzioni" },
  { domanda: "Il nome del Tamagotchi, il cucciolo digitale del 1996, è fatto con due parole giapponesi che vogliono dire...", rispostaVera: "uovo e orologio", balleCasa: ["pulcino e tasca", "amico e batteria", "palla e piume"], cat: "invenzioni" },
  { domanda: "Il cane che ascolta il grammofono nel logo \"La voce del padrone\" era un cane vero e si chiamava...", rispostaVera: "Nipper", balleCasa: ["Rover", "Buster", "Scamp"], cat: "invenzioni" },
  { domanda: "Il campione brasiliano Pelé non si chiamava davvero così: secondo il suo racconto, da bambino prese quel soprannome perché storpiava il nome di...", rispostaVera: "un portiere di nome Bilé", balleCasa: ["un cantante di nome Pelito", "un barbiere di nome Peleo", "un pasticcere di nome Pilão"], cat: "spettacolo" },
  { domanda: "Quando fu inventata, nel 1895 negli Stati Uniti, la pallavolo si chiamava...", rispostaVera: "mintonette", balleCasa: ["ballonet", "netpong", "volleynet"], cat: "spettacolo" },
  { domanda: "Il ping pong si diffuse nell'Ottocento in Inghilterra come passatempo da salotto per il dopocena: sul tavolo, come rete, si metteva...", rispostaVera: "una fila di libri", balleCasa: ["una fila di bicchieri", "una fila di candelieri", "un paravento da salotto"], cat: "spettacolo" },
  { domanda: "Il primo torneo di tennis di Wimbledon, nel 1877, fu organizzato dal club per raccogliere i soldi che servivano a riparare...", rispostaVera: "il rullo del prato, trainato da un pony", balleCasa: ["la carrozza del presidente del club", "il tetto del padiglione, crollato per la neve", "la fontana del giardino, rovinata dal gelo"], cat: "spettacolo" },
  { domanda: "Al Gran Premio di Monaco di Formula 1 del 1950 un incidente a catena mise fuori gioco molte auto: tutto cominciò per colpa di...", rispostaVera: "un'onda del mare sulla pista", balleCasa: ["un gatto in mezzo alla pista", "un cartellone staccato dal vento", "un tombino saltato in aria"], cat: "spettacolo" },
  { domanda: "Johnny Weissmuller, il nuotatore che poi fu Tarzan al cinema, diceva di essere nato in Pennsylvania, ma era nato in un villaggio che oggi è in...", rispostaVera: "Romania", balleCasa: ["Austria", "Slovacchia", "Germania"], cat: "spettacolo" },
  { domanda: "Quando vinse i 200 metri alle Olimpiadi di Roma del 1960, il velocista Livio Berruti correva con...", rispostaVera: "occhiali scuri", balleCasa: ["una fascia di lana sulla fronte", "un cappellino con la visiera", "i polsini di spugna"], cat: "spettacolo" },
  { domanda: "Nel 1908 l'italiano Dorando Pietri fu squalificato dalla maratona olimpica di Londra: a raccontare la sua storia sul giornale fu lo scrittore...", rispostaVera: "Arthur Conan Doyle", balleCasa: ["Rudyard Kipling", "H. G. Wells", "Mark Twain"], cat: "spettacolo" },
  { domanda: "Prima delle Olimpiadi del 2000 il nuotatore Eric Moussambani, della Guinea Equatoriale, non aveva mai visto una piscina olimpica: si allenava in...", rispostaVera: "una piscina d'albergo cortissima", balleCasa: ["una vasca dell'acquedotto cittadino", "una piscina scolastica senza corsie", "una cisterna per l'acqua piovana"], cat: "spettacolo" },
  { domanda: "Ai Mondiali di calcio del 2006 l'arbitro inglese Graham Poll, in Croazia-Australia, mostrò a uno stesso giocatore il cartellino giallo...", rispostaVera: "tre volte, prima di espellerlo", balleCasa: ["quattro volte, prima di espellerlo", "due volte, nello stesso minuto", "cinque volte, prima di espellerlo"], cat: "spettacolo" },
  { domanda: "Alle Olimpiadi di Atene 2004 una sola specialità dell'atletica si disputò nell'antico stadio di Olimpia, usato già nell'antichità. La specialità era...", rispostaVera: "il getto del peso", balleCasa: ["il lancio del disco", "il salto in lungo", "la corsa dei 200 metri"], cat: "spettacolo" },
  { domanda: "Nel 1950, ai Mondiali di calcio in Brasile, gli Stati Uniti batterono l'Inghilterra 1 a 0. Il loro portiere, Frank Borghi, nella vita di tutti i giorni...", rispostaVera: "guidava il carro funebre di uno zio", balleCasa: ["guidava il furgone del latte di un cugino", "guidava il tram di una grande città", "guidava il carro attrezzi di un amico"], cat: "spettacolo" },
  { domanda: "La squadra giapponese di pallavolo femminile che vinse l'oro a Tokyo 1964, soprannominata «le streghe d'Oriente», era formata quasi tutta da...", rispostaVera: "dipendenti della stessa azienda tessile", balleCasa: ["cuoche della stessa mensa", "infermiere dello stesso ospedale", "maestre della stessa scuola"], cat: "spettacolo" },
  { domanda: "Maurice Garin, il «piccolo spazzacamino» che nel 1903 vinse il primo Tour de France, era nato in...", rispostaVera: "Valle d'Aosta, cioè in Italia", balleCasa: ["Belgio, vicino a Bruges", "Svizzera, vicino a Losanna", "Spagna, vicino a Bilbao"], cat: "spettacolo" },
  { domanda: "Subbuteo, il calcio da tavolo con le statuine, si chiama così perché è il nome scientifico di...", rispostaVera: "un piccolo falco", balleCasa: ["un piccolo gufo", "un pesce dei fiumi inglesi", "un fiore dei prati"], cat: "spettacolo" },
  { domanda: "La prima mascotte ufficiale della storia delle Olimpiadi, a Monaco di Baviera nel 1972, era un cane di razza...", rispostaVera: "bassotto", balleCasa: ["carlino", "San Bernardo", "pastore tedesco"], cat: "spettacolo" },
  { domanda: "Nel 1912 il maratoneta giapponese Shizo Kanakuri lasciò la maratona olimpica di Stoccolma senza dirlo a nessuno. Nel 1967 la finì, con un tempo di...", rispostaVera: "54 anni, 8 mesi e 6 giorni", balleCasa: ["53 anni, 11 mesi e 2 giorni", "55 anni, 3 mesi e 20 giorni", "56 anni, 1 mese e 9 giorni"], cat: "spettacolo" },
  { domanda: "Alle Olimpiadi di Rio 2016 l'acqua della piscina dei tuffi diventò verde da un giorno all'altro perché qualcuno ci aveva versato per errore...", rispostaVera: "acqua ossigenata", balleCasa: ["un secchio di vernice", "troppo cloro", "una tonnellata di sale"], cat: "spettacolo" },
  { domanda: "Ondina Valla, la prima italiana a vincere un oro olimpico (Berlino 1936, 80 metri ostacoli), all'anagrafe si chiamava in realtà...", rispostaVera: "Trebisonda", balleCasa: ["Ermenegilda", "Ottavina", "Clorinda"], cat: "spettacolo" },
  { domanda: "Il motto delle Olimpiadi, «Più veloce, più alto, più forte», non lo inventò De Coubertin: lo prese in prestito da un amico che era...", rispostaVera: "un frate domenicano", balleCasa: ["un generale prussiano", "un poeta greco", "un maestro di ginnastica"], cat: "spettacolo" },
  { domanda: "Il primo campionato italiano di calcio, nel 1898, si giocò a Torino e durò...", rispostaVera: "un solo giorno", balleCasa: ["tre giorni", "una settimana", "quindici giorni"], cat: "spettacolo" },
  { domanda: "Un urlo registrato nel 1951 per un western è stato riusato in centinaia di film, Guerre Stellari compreso: lo chiamano il grido di...", rispostaVera: "Wilhelm", balleCasa: ["Gustav", "Heinrich", "Fritz"], cat: "spettacolo" },
  { domanda: "Nell'originale americano, Yoda di Guerre Stellari e Miss Piggy dei Muppet hanno avuto per anni la voce (e le mani) dello stesso artista, che si chiama...", rispostaVera: "Frank Oz", balleCasa: ["Jim Henson", "Mel Blanc", "Rowan Atkinson"], cat: "spettacolo" },
  { domanda: "Sul set de «Lo squalo» lo squalo meccanico fu soprannominato Bruce, come...", rispostaVera: "l'avvocato di Spielberg", balleCasa: ["il cuoco della troupe", "il cane del regista", "il papà dello sceneggiatore"], cat: "spettacolo" },
  { domanda: "Nella scena de «I predatori dell'arca perduta» in cui Indiana Jones spara allo spadaccino invece di combattere, l'idea nacque perché Harrison Ford quel giorno...", rispostaVera: "aveva la dissenteria", balleCasa: ["si era slogato una caviglia", "aveva dimenticato la parte", "doveva prendere un aereo"], cat: "spettacolo" },
  { domanda: "Nel «Mago di Oz» del 1939 l'attore Buddy Ebsen, che doveva fare l'Uomo di Latta, finì in ospedale e lasciò il film a causa di...", rispostaVera: "la polvere d'alluminio del trucco", balleCasa: ["il caldo dei riflettori", "il fumo delle scene di fuoco", "una caduta dalla scala del set"], cat: "spettacolo" },
  { domanda: "Nel 1986 gli abitanti di Carmel, un paesino della California, elessero sindaco un attore famoso:...", rispostaVera: "Clint Eastwood", balleCasa: ["Robert Redford", "Paul Newman", "John Travolta"], cat: "spettacolo" },
  { domanda: "A causa della Seconda guerra mondiale, per tre anni le statuette degli Oscar furono fatte di...", rispostaVera: "gesso dipinto", balleCasa: ["legno dorato", "cartapesta", "vetro soffiato"], cat: "spettacolo" },
  { domanda: "Per far sembrare americano il suo film «Per un pugno di dollari», Sergio Leone si firmò con un nome inglese:...", rispostaVera: "Bob Robertson", balleCasa: ["Bill Williamson", "Tom Thompson", "Jack Wilkins"], cat: "spettacolo" },
  { domanda: "Lo Studio Ghibli, quello dei film di Miyazaki, prende il nome da...", rispostaVera: "un aereo italiano", balleCasa: ["una gelateria di Roma", "un cavallo da corsa", "una marca di ombrelli"], cat: "spettacolo" },
  { domanda: "Il primo Kermit, la rana dei Muppet, aveva gli occhi fatti con due mezze palline da ping pong e il corpo ricavato da un vecchio...", rispostaVera: "cappotto della mamma di Jim Henson", balleCasa: ["calzino del fratello di Jim Henson", "tappeto della nonna di Jim Henson", "berretto del papà di Jim Henson"], cat: "spettacolo" },
  { domanda: "Oscar, il brontolone che vive nel bidone della spazzatura di Sesame Street, oggi è verde, ma nel primo anno della serie era...", rispostaVera: "arancione", balleCasa: ["viola", "azzurro", "rosa"], cat: "spettacolo" },
  { domanda: "L'orso Winnie the Pooh ha preso il nome Winnie da un'orsa vera dello zoo di Londra, che da cucciola era stata portata in Europa come...", rispostaVera: "mascotte dei soldati canadesi", balleCasa: ["attrazione di un circo francese", "regalo per il re Giorgio V", "mascotte di una nave da guerra"], cat: "spettacolo" },
  { domanda: "Il nome del cane Scooby-Doo è ispirato a un verso senza parole cantato da Frank Sinatra nella canzone...", rispostaVera: "Strangers in the Night", balleCasa: ["Fly Me to the Moon", "My Way", "Summer Wind"], cat: "spettacolo" },
  { domanda: "L'idea della televisione elettronica venne a Philo Farnsworth, un ragazzino di 14 anni, mentre...", rispostaVera: "arava un campo", balleCasa: ["mungeva le mucche", "guardava le onde di un lago", "riparava il tetto di un fienile"], cat: "spettacolo" },
  { domanda: "Il personaggio a fumetti Dylan Dog è disegnato con la faccia dell'attore inglese...", rispostaVera: "Rupert Everett", balleCasa: ["Hugh Grant", "Jude Law", "Colin Firth"], cat: "spettacolo" },
  { domanda: "Il nome Bruce, quello di Batman, è un omaggio a...", rispostaVera: "un re di Scozia", balleCasa: ["un famoso pugile", "un campione di baseball", "un cavaliere di re Artù"], cat: "spettacolo" },
  { domanda: "Nel primo fumetto di Hulk, nel 1962, il mostro non era verde ma grigio. Lo cambiarono perché...", rispostaVera: "il grigio usciva sempre di un tono diverso", balleCasa: ["il verde costava meno inchiostro", "i lettori dissero che il grigio era triste", "il grigio sembrava un fantasma"], cat: "spettacolo" },
  { domanda: "Wonder Woman fu creata nel 1941 da uno psicologo, William Marston, che prima aveva contribuito a inventare...", rispostaVera: "la macchina della verità", balleCasa: ["il test delle macchie d'inchiostro", "il registratore a nastro", "il frullatore"], cat: "spettacolo" },
  { domanda: "Uno dei papà dei supereroi Marvel si faceva chiamare Stan Lee perché il suo vero nome, Stanley Lieber, voleva tenerlo per...", rispostaVera: "i romanzi seri che sognava di scrivere", balleCasa: ["le poesie che scriveva di nascosto", "il teatro, dove voleva recitare", "i film che sognava di girare"], cat: "spettacolo" },
  { domanda: "La principessa Zelda dei videogiochi ha preso il nome da una donna vera, che era...", rispostaVera: "la moglie di un grande scrittore americano", balleCasa: ["la nonna del suo creatore", "un'attrice del cinema muto", "una principessa giapponese vissuta davvero"], cat: "spettacolo" },
  { domanda: "Il Creeper, il mostro verde che esplode in Minecraft, è nato per sbaglio mentre il suo creatore voleva fare...", rispostaVera: "un maiale", balleCasa: ["una mucca", "un pollo", "un cavallo"], cat: "spettacolo" },
  { domanda: "Lara Croft, l'eroina di Tomb Raider, all'inizio doveva avere un altro nome:...", rispostaVera: "Laura Cruz", balleCasa: ["Lena Crane", "Clara Craft", "Laura Hunter"], cat: "spettacolo" },
  { domanda: "Il primo Final Fantasy (1987) rischiava di essere l'ultimo gioco del suo creatore: se fosse andato male, lui avrebbe...", rispostaVera: "lasciato i videogiochi per l'università", balleCasa: ["aperto un ristorante di ramen", "fatto il maestro di scuola", "venduto tutto e girato il mondo"], cat: "spettacolo" },
  { domanda: "L'idea del videogioco The Sims venne al suo creatore, Will Wright, dopo che...", rispostaVera: "un incendio gli distrusse la casa", balleCasa: ["una tempesta gli scoperchiò il tetto", "gli rubarono tutti i mobili", "perse una scommessa con sua figlia"], cat: "spettacolo" },
  { domanda: "Nel 2014 l'autore di Flappy Bird, che guadagnava circa 50.000 dollari al giorno, tolse il gioco dagli store perché...", rispostaVera: "creava dipendenza e si sentiva in colpa", balleCasa: ["voleva farne una versione più bella", "troppi altri lo avevano copiato", "la sua azienda stava per chiudere"], cat: "spettacolo" },
  { domanda: "Nel 2005 in World of Warcraft una finta peste scappò da un dungeon e riempì di cadaveri le città. A portarla lì furono soprattutto...", rispostaVera: "gli animaletti dei giocatori", balleCasa: ["i cavalli dei mercanti", "le lettere della posta del gioco", "le monete scambiate al mercato"], cat: "spettacolo" },
  { domanda: "Nel 1983 la Atari si sbarazzò di tantissime cartucce invendute, tra cui quelle del flop «E.T.», schiacciandole e seppellendole...", rispostaVera: "in una discarica del New Mexico", balleCasa: ["in una vecchia miniera dell'Arizona", "sotto uno stadio di Chicago", "in fondo a un lago del Michigan"], cat: "spettacolo" },
  { domanda: "Pochi giorni dopo il funerale del compositore Haydn, nel 1809, due uomini pagarono il becchino per portare via dalla tomba...", rispostaVera: "la testa, per studiarla", balleCasa: ["il cuore, per conservarlo in una teca", "le mani, per farne un calco", "il violino, per rivenderlo"], cat: "spettacolo" },
  { domanda: "In Italia, nel Cinquecento, i primi «conservatori», da cui viene la parola «conservatorio», erano...", rispostaVera: "orfanotrofi dove si insegnava musica", balleCasa: ["magazzini dove si conservavano gli strumenti", "biblioteche con spartiti rari e antichi", "chiese dove i cori cantavano giorno e notte"], cat: "spettacolo" },
  { domanda: "Nella lingua hawaiana la parola «ukulele» vuol dire più o meno...", rispostaVera: "pulce che salta", balleCasa: ["grillo che canta", "piccola onda dolce", "fiore che dondola"], cat: "spettacolo" },
  { domanda: "In giapponese la parola «karaoke» vuol dire, alla lettera...", rispostaVera: "orchestra vuota", balleCasa: ["canto senza fine", "voce in libertà", "microfono aperto"], cat: "spettacolo" },
  { domanda: "Una delle prime chitarre elettriche messe in vendita, nel 1932, era tutta di alluminio e la chiamavano...", rispostaVera: "la padella", balleCasa: ["il ferro da stiro", "la pentola", "la teglia"], cat: "spettacolo" },
  { domanda: "Il flauto trovato nella grotta tedesca di Hohle Fels, vecchio di più di 35.000 anni, è uno degli strumenti più antichi che conosciamo ed è ricavato dall'osso dell'ala di...", rispostaVera: "un avvoltoio", balleCasa: ["un'aquila reale", "un'oca selvatica", "una cicogna"], cat: "spettacolo" },
  { domanda: "La microspia di Léon Theremin, inventore dello strumento che si suona senza toccarlo, rimase per anni nello studio dell'ambasciatore USA a Mosca, nascosta in...", rispostaVera: "uno stemma di legno degli Stati Uniti", balleCasa: ["un grande mappamondo di legno", "un vecchio orologio a pendolo", "un vaso cinese di porcellana"], cat: "spettacolo" },
  { domanda: "La musichetta del Tetris è una vecchia canzone popolare russa, «Korobeiniki», parola che vuol dire...", rispostaVera: "venditori ambulanti", balleCasa: ["cacciatori di orsi", "ballerini di strada", "pescatori del Volga"], cat: "spettacolo" },
  { domanda: "Per mettere a punto l'MP3, l'ingegnere Karlheinz Brandenburg ascoltò e riascoltò una canzone di Suzanne Vega, che per questo è detta «la mamma dell'MP3». Si intitola...", rispostaVera: "Tom's Diner", balleCasa: ["Luka", "Gypsy", "Caramel"], cat: "spettacolo" },
  { domanda: "Nel film «2001: Odissea nello spazio» il computer HAL 9000, mentre lo spengono, canta una canzone che nel 1961 fu una delle prime cantate da un vero computer. Si intitola...", rispostaVera: "Daisy Bell", balleCasa: ["Oh! Susanna", "Greensleeves", "Danny Boy"], cat: "spettacolo" },
  { domanda: "La più antica registrazione di una canzone che possiamo ancora ascoltare è del 1860 ed è la canzoncina francese per bambini...", rispostaVera: "Au clair de la lune", balleCasa: ["Frère Jacques", "Sur le pont d'Avignon", "Alouette"], cat: "spettacolo" },
  { domanda: "Per inclinarsi in avanti senza cadere nei concerti, Michael Jackson ha brevettato...", rispostaVera: "scarpe che si agganciavano al palco", balleCasa: ["un palco che si inclinava", "stivali con le suole magnetiche", "una cintura con fili invisibili"], cat: "spettacolo" },
  { domanda: "Prima di essere un gruppo musicale, il nome ABBA era già quello di un'azienda svedese che vendeva...", rispostaVera: "pesce in scatola", balleCasa: ["salsicce affumicate", "latte in polvere", "biscotti al burro"], cat: "spettacolo" },
  { domanda: "Il cantante degli U2, Bono, ha preso il suo nome d'arte dall'insegna di un negozio di Dublino che vendeva...", rispostaVera: "apparecchi acustici", balleCasa: ["occhiali da sole", "strumenti musicali", "dischi usati"], cat: "spettacolo" },
  { domanda: "Tutti i membri dei Ramones avevano il cognome «Ramone», ma era finto: l'idea l'hanno presa da un nome falso usato da...", rispostaVera: "Paul McCartney", balleCasa: ["Elvis Presley", "Mick Jagger", "Little Richard"], cat: "spettacolo" },
  { domanda: "Il chitarrista dei Queen, Brian May, al posto del plettro usa...", rispostaVera: "una moneta da sei pence", balleCasa: ["un bottone di madreperla", "un pezzetto di corno di bufalo", "una scheggia di conchiglia"], cat: "spettacolo" },
  { domanda: "Nel 1965 gli astronauti del Gemini 6 hanno suonato «Jingle Bells» nello spazio con...", rispostaVera: "un'armonica e dei campanelli", balleCasa: ["un flauto e un tamburello", "un ukulele e un triangolo", "una trombetta e un sonaglio"], cat: "spettacolo" },
  { domanda: "Negli anni Ottanta Ringo Starr, il batterista dei Beatles, ha raccontato con la sua voce le avventure di...", rispostaVera: "Il trenino Thomas", balleCasa: ["Postino Pat", "Il pompiere Sam", "Orso Paddington"], cat: "spettacolo" },
  { domanda: "Nel 1978 il film «Brian di Nazareth» dei Monty Python rimase senza soldi, e il Beatle George Harrison lo salvò...", rispostaVera: "ipotecando la sua villa", balleCasa: ["vendendo la sua chitarra preferita", "chiedendo un prestito a Paul McCartney", "vendendo tutti i suoi dischi d'oro"], cat: "spettacolo" },
  { domanda: "L'Eurovision del 1969, a Madrid, finì con un risultato mai più ripetuto: arrivarono prime...", rispostaVera: "quattro canzoni a pari merito", balleCasa: ["due canzoni, scelte con una monetina", "tre canzoni a pari merito", "nessuna: la gara fu ripetuta"], cat: "spettacolo" },
  { domanda: "Prima di fare il cantante, Luciano Pavarotti ha insegnato alle elementari e poi ha lavorato come...", rispostaVera: "venditore di assicurazioni", balleCasa: ["cameriere in un ristorante", "commesso in un negozio di dischi", "autista di pullman"], cat: "spettacolo" },
  { domanda: "L'inno nazionale del Liechtenstein ha la stessa musica di un altro inno, quello...", rispostaVera: "del Regno Unito", balleCasa: ["della Francia", "dell'Austria", "dei Paesi Bassi"], cat: "spettacolo" },
  { domanda: "Nel 1965, durante la missione Gemini 3, l'astronauta John Young portò di nascosto sulla navicella...", rispostaVera: "un panino con il corned beef", balleCasa: ["un panino con la mortadella", "una pizzetta ancora calda", "un budino al cioccolato"], cat: "scienza" },
  { domanda: "Sulla Luna, nel 1969, si ruppe l'interruttore che serviva ad accendere il motore per tornare a casa: Buzz Aldrin lo azionò con...", rispostaVera: "una penna a punta di feltro", balleCasa: ["un cucchiaio da campeggio", "un tubetto di colla", "la punta di un coltellino"], cat: "scienza" },
  { domanda: "Il paracadute con cui il rover Perseverance è sceso su Marte, nel 2021, nascondeva un messaggio in codice: una frase che tradotta in italiano significa...", rispostaVera: "osa grandi cose", balleCasa: ["guarda sempre più lontano", "non smettere di esplorare", "sogna e vola più in alto"], cat: "scienza" },
  { domanda: "Sul disco d'oro mandato nello spazio con le sonde Voyager, per far conoscere la Terra agli alieni, c'è anche una canzone di...", rispostaVera: "Chuck Berry", balleCasa: ["Elvis Presley", "i Beatles", "Frank Sinatra"], cat: "scienza" },
  { domanda: "Quando scoprì il pianeta Urano, nel 1781, l'astronomo William Herschel avrebbe voluto dargli il nome...", rispostaVera: "del suo re, Giorgio III", balleCasa: ["di sua sorella Caroline", "della sua città natale", "di Isaac Newton"], cat: "scienza" },
  { domanda: "In una gigantesca nuvola di gas vicino al centro della nostra galassia c'è una sostanza che dà il sapore ai lamponi e ha l'odore...", rispostaVera: "del rum", balleCasa: ["della liquirizia", "del caffè tostato", "della cannella"], cat: "scienza" },
  { domanda: "Nel 1954, in Alabama, un meteorite ha sfondato il tetto di una casa e ha colpito una signora che in quel momento...", rispostaVera: "faceva un pisolino sul divano", balleCasa: ["stava facendo il bagno", "stirava in cucina", "cucinava la cena"], cat: "scienza" },
  { domanda: "Intorno al Polo Nord di Saturno c'è un'enorme corrente di nuvole che, vista dall'alto, ha una forma regolare molto strana: è...", rispostaVera: "un esagono", balleCasa: ["un ottagono", "un quadrato", "una stella a cinque punte"], cat: "scienza" },
  { domanda: "Nel 1971, mentre girava attorno alla Luna con l'Apollo 14, l'astronauta Stuart Roosa teneva in una scatoletta centinaia di...", rispostaVera: "semi di alberi", balleCasa: ["bulbi di tulipano", "chicchi di caffè", "uova di pesce"], cat: "scienza" },
  { domanda: "Il primo grande inquinamento della storia della Terra, più di due miliardi di anni fa, fu causato da alcuni batteri che riempirono l'aria di...", rispostaVera: "ossigeno", balleCasa: ["azoto", "idrogeno", "ammoniaca"], cat: "scienza" },
  { domanda: "Nel nord-est dell'India, ogni 48 anni circa i bambù fioriscono e arriva la carestia, perché i loro semi fanno moltiplicare...", rispostaVera: "i topi", balleCasa: ["le cavallette", "le scimmie", "i cinghiali"], cat: "scienza" },
  { domanda: "In Borneo la pianta carnivora Nepenthes lowii, più che gli insetti, si nutre soprattutto della cacca di...", rispostaVera: "toporagni arboricoli", balleCasa: ["pappagalli", "gibboni", "gechi"], cat: "scienza" },
  { domanda: "Per non sprecare energie chiudendosi a vuoto, la Venere acchiappamosche sa...", rispostaVera: "contare i tocchi dell'insetto", balleCasa: ["misurare il peso della preda", "riconoscere il ronzio delle mosche", "aspettare che arrivi il buio"], cat: "scienza" },
  { domanda: "Il pino di Wollemi, creduto estinto da milioni di anni e ritrovato vivo in Australia nel 1994, oggi si può...", rispostaVera: "comprare in vivaio per il giardino", balleCasa: ["vedere solo in un orto botanico", "toccare solo con i guanti", "ammirare solo da un elicottero"], cat: "scienza" },
  { domanda: "Nel 2012 dei ricercatori russi hanno fatto rifiorire una pianta partendo da un frutto rimasto sepolto in una tana di scoiattolo, nel ghiaccio della Siberia, da circa...", rispostaVera: "32.000 anni", balleCasa: ["12.000 anni", "21.000 anni", "50.000 anni"], cat: "scienza" },
  { domanda: "Un esperimento del 2023 ha scoperto che le piante di pomodoro, quando soffrono la sete, emettono...", rispostaVera: "schiocchi che noi non sentiamo", balleCasa: ["un liquido dolce dalle radici", "una polvere gialla dai fiori", "una nebbiolina azzurra dalle foglie"], cat: "scienza" },
  { domanda: "Le gocce di pioggia non hanno la forma di una lacrima: mentre cadono, le più grandi assomigliano a...", rispostaVera: "panini da hamburger", balleCasa: ["fagioli", "palloni da rugby", "uova"], cat: "scienza" },
  { domanda: "Nel nord dell'Australia, ogni tanto, compare una nuvola a rullo lunga fino a mille chilometri: gli appassionati la «cavalcano» con...", rispostaVera: "l'aliante", balleCasa: ["una mongolfiera", "una tavola da surf", "un elicottero"], cat: "scienza" },
  { domanda: "Sulle montagne la neve a volte diventa rosa, a causa di alghe microscopiche, e se la annusi profuma di...", rispostaVera: "anguria", balleCasa: ["fragola", "zucchero filato", "gomma da masticare"], cat: "scienza" },
  { domanda: "Nel Meghalaya, una zona piovosissima dell'India, la gente costruisce i ponti sui fiumi usando...", rispostaVera: "le radici vive di un albero", balleCasa: ["corde di cocco intrecciate", "tronchi di teak galleggianti", "reti da pesca"], cat: "scienza" },
  { domanda: "Nella Valle della Morte, in California, ci sono massi che si spostano da soli lasciando lunghe tracce: si è scoperto che a spingerli sono...", rispostaVera: "lastre di ghiaccio sottili e il vento", balleCasa: ["le scosse di piccoli terremoti", "i cavalli selvatici di notte", "campi magnetici nascosti nel terreno"], cat: "scienza" },
  { domanda: "La rana dei boschi, in Alaska, in inverno si congela come un ghiacciolo e poi torna a saltare: come antigelo il suo corpo usa...", rispostaVera: "lo zucchero", balleCasa: ["l'alcol", "il sale", "la resina"], cat: "scienza" },
  { domanda: "Ogni anno, sull'isola di Natale, nell'Oceano Indiano, si chiudono le strade e si costruiscono ponti e passaggi speciali per far passare milioni di...", rispostaVera: "granchi rossi", balleCasa: ["scimmie", "pinguini", "lucertole blu"], cat: "scienza" },
  { domanda: "Fin da ragazzo il re di Francia Luigi XVI aveva un hobby da operaio: nel tempo libero fabbricava con le sue mani...", rispostaVera: "serrature e chiavi", balleCasa: ["scarpe e stivali", "cappelli e guanti", "flauti e violini"], cat: "storia" },
  { domanda: "Nel 2012 gli archeologi hanno ritrovato lo scheletro del re Riccardo III d'Inghilterra, morto nel 1485, sotto...", rispostaVera: "un parcheggio della città di Leicester", balleCasa: ["il pavimento di un pub di Londra", "un campo di patate vicino a York", "il giardino di una scuola di Oxford"], cat: "storia" },
  { domanda: "Maria Stuarda è diventata regina di Scozia quando aveva soltanto...", rispostaVera: "sei giorni di vita", balleCasa: ["tre giorni di vita", "nove giorni di vita", "un mese di vita"], cat: "storia" },
  { domanda: "Nella tenuta reale di Sandringham, per decenni, per volere del futuro re Edoardo VII tutti gli orologi erano...", rispostaVera: "avanti di mezz'ora, per cacciare di più", balleCasa: ["indietro di un'ora, per dormire di più", "avanti di un'ora, per cenare prima", "fermi alle cinque, per l'ora del tè"], cat: "storia" },
  { domanda: "L'imperatore giapponese Hirohito aveva un laboratorio nel palazzo imperiale, dove pubblicò vere ricerche scientifiche su...", rispostaVera: "animali marini, soprattutto gli idrozoi", balleCasa: ["uccelli migratori e le loro rotte", "insetti delle montagne giapponesi", "stelle e pianeti, con un telescopio"], cat: "storia" },
  { domanda: "Puyi, l'ultimo imperatore della Cina, dopo essere uscito di prigione nel 1959 ha trovato lavoro come...", rispostaVera: "giardiniere in un orto botanico", balleCasa: ["bibliotecario in una scuola", "cuoco in un ristorante", "tipografo in una stamperia"], cat: "storia" },
  { domanda: "Nel 1582 papa Gregorio XIII cambiò il calendario, e in gran parte d'Italia chi andò a dormire il 4 ottobre si svegliò...", rispostaVera: "il 15 ottobre: dieci giorni sparirono", balleCasa: ["il 9 ottobre: cinque giorni sparirono", "il 24 ottobre: venti giorni sparirono", "il 29 ottobre: venticinque giorni sparirono"], cat: "storia" },
  { domanda: "Quando morì Bucefalo, il suo cavallo preferito, Alessandro Magno decise di onorarlo...", rispostaVera: "fondando una città con il suo nome", balleCasa: ["portandone il corpo imbalsamato in Macedonia", "facendogli costruire un tempio d'oro", "chiamando Bucefalo tutti i cavalli del regno"], cat: "storia" },
  { domanda: "Abraham Lincoln è l'unico presidente americano ad aver brevettato un'invenzione, che serviva a...", rispostaVera: "alzare le barche sulle secche dei fiumi", balleCasa: ["tagliare la legna più in fretta", "tenere caldi i piedi in carrozza", "pulire i camini delle locomotive"], cat: "storia" },
  { domanda: "Nel 1893, per non far sapere agli americani che era gravemente malato, il presidente Grover Cleveland si fece operare in segreto...", rispostaVera: "a bordo di uno yacht, al largo di New York", balleCasa: ["su un treno fermo in Pennsylvania", "in una clinica privata di Boston", "in una villa chiusa a Filadelfia"], cat: "storia" },
  { domanda: "Prima di fare l'attore e il presidente, Ronald Reagan raccontava per radio le partite di baseball senza essere allo stadio: si basava su...", rispostaVera: "brevi messaggi del telegrafo, più fantasia", balleCasa: ["le telefonate di un amico in tribuna", "le foto dei giornali del giorno prima", "i disegni di un amico seduto in tribuna"], cat: "storia" },
  { domanda: "Nel dicembre 1970 Elvis Presley si presentò alla Casa Bianca senza appuntamento e chiese al presidente Nixon...", rispostaVera: "un distintivo da agente federale", balleCasa: ["il permesso di guidare un carro armato", "una medaglia d'oro da cantante", "un posto da autista del presidente"], cat: "storia" },
  { domanda: "Nel 1979 il presidente Jimmy Carter, mentre pescava da una barchetta in uno stagno, dovette difendersi con il remo da...", rispostaVera: "un coniglio che nuotava verso di lui", balleCasa: ["un'oca selvatica molto arrabbiata", "un castoro che mordeva la barca", "uno sciame di api impazzite"], cat: "storia" },
  { domanda: "Per dimostrare a un famoso scienziato francese che gli animali americani non erano piccoli, Thomas Jefferson gli fece spedire a Parigi...", rispostaVera: "un enorme alce, con pelle e corna", balleCasa: ["un orso grizzly, imbalsamato", "un bisonte intero, sotto sale", "uno squalo bianco, in un barile"], cat: "storia" },
  { domanda: "A Savonlinna, in Finlandia, nel 2000 è nato un campionato mondiale di lancio dei...", rispostaVera: "telefonini", balleCasa: ["ombrelli", "salvagenti", "scarponi da sci"], cat: "mondo" },
  { domanda: "A Llanwrtyd Wells, in Galles, dal 1985 c'è il campionato mondiale di nuoto con maschera, boccaglio e pinne, ma si nuota...", rispostaVera: "in un fosso scavato in una palude di torba", balleCasa: ["in una cava piena di fango rosso", "in un canale di ghiaccio tagliato a mano", "in un lago coperto di alghe giganti"], cat: "mondo" },
  { domanda: "Alla fiera di Egremont, in Inghilterra, nata nel 1267, c'è una gara a chi fa la smorfia più brutta, con la testa infilata in...", rispostaVera: "un vecchio collare da cavallo", balleCasa: ["una zucca intagliata", "un secchio di latta", "una cornice di legno dorato"], cat: "mondo" },
  { domanda: "Quando il re va ad aprire il Parlamento a Londra, per garantire il suo ritorno sano e salvo a Buckingham Palace viene tenuto in ostaggio...", rispostaVera: "un deputato del governo", balleCasa: ["un giudice dell'Alta Corte", "il capo dei guardiani dei corvi", "un lord scelto a sorte"], cat: "mondo" },
  { domanda: "In Inghilterra, per una legge del 1324 ancora applicata, le balene e gli ___ pescati in mare o nei fiumi appartengono al re.", rispostaVera: "storioni", balleCasa: ["salmoni", "tonni", "squali bianchi"], cat: "mondo" },
  { domanda: "A Killorglin, in Irlanda, la grande festa di agosto, che esiste almeno dal 1613, ha come re ogni anno...", rispostaVera: "una capra selvatica catturata sui monti", balleCasa: ["un montone scelto dai pastori", "un cervo catturato nei boschi", "un gallo nero con la corona d'oro"], cat: "mondo" },
  { domanda: "Fino al 2008, sull'isola di Sark, tra Francia e Inghilterra, ultimo angolo d'Europa ancora feudale, solo il signore dell'isola poteva tenere...", rispostaVera: "una cagna non sterilizzata", balleCasa: ["un cavallo da corsa", "più di due mucche", "un orologio a pendolo in piazza"], cat: "mondo" },
  { domanda: "Il piccolo Stato di Andorra, tra Francia e Spagna, da secoli ha due capi di Stato insieme: il presidente francese e...", rispostaVera: "un vescovo spagnolo", balleCasa: ["il re di Spagna", "un cardinale del Vaticano", "il sindaco di Barcellona"], cat: "mondo" },
  { domanda: "Ad Appenzello, in Svizzera, ogni anno si vota in piazza alzando la mano, e al posto della tessera elettorale molti uomini mostrano...", rispostaVera: "una spada", balleCasa: ["un cappello con la piuma", "una campana di mucca", "un ombrello rosso"], cat: "mondo" },
  { domanda: "In Svizzera, ogni tre anni, il vincitore della festa nazionale di lotta tradizionale, lo Schwingen, riceve in premio...", rispostaVera: "un toro vivo", balleCasa: ["un trattore d'epoca", "una slitta con due cavalli", "un maiale da duecento chili"], cat: "mondo" },
  { domanda: "A Ginevra, ogni dicembre, per ricordare un attacco respinto nel 1602, si rompe una pentola di cioccolato piena di...", rispostaVera: "verdure di marzapane", balleCasa: ["soldatini di liquirizia", "monete d'oro di zucchero", "fiori di zucchero filato"], cat: "mondo" },
  { domanda: "In Svezia, ogni vigilia di Natale alle tre del pomeriggio, da più di sessant'anni, circa tre milioni di persone guardano in TV...", rispostaVera: "un programma di cartoni con Paperino", balleCasa: ["il discorso del re di Svezia", "una gara di sci registrata", "un concerto di campane"], cat: "mondo" },
  { domanda: "Dal 1999, sull'isola di La Gomera, alle Canarie, a scuola è obbligatorio imparare anche a...", rispostaVera: "parlare fischiando", balleCasa: ["comunicare con le bandierine", "suonare la conchiglia", "parlare con i segnali di fumo"], cat: "mondo" },
  { domanda: "Il kiiking, uno sport nato in Estonia negli anni Novanta, consiste nel...", rispostaVera: "fare un giro completo su un'altalena gigante", balleCasa: ["rotolare in un barile lungo una spiaggia", "lanciarsi con la slitta da una torre", "correre dentro una grande ruota di legno"], cat: "mondo" },
  { domanda: "In Giappone, da più di 400 anni, nella gara «Naki Sumo» due lottatori tengono in braccio un neonato ciascuno e vince il primo bambino che...", rispostaVera: "scoppia a piangere", balleCasa: ["si mette a ridere", "si addormenta", "fa il ruttino più forte"], cat: "mondo" },
  { domanda: "Ogni febbraio, a Okayama, in Giappone, più di novemila uomini in perizoma si spingono al freddo per afferrare...", rispostaVera: "dei bastoncini di legno portafortuna", balleCasa: ["un sacchetto di fagioli portafortuna", "una statuetta d'oro del tempio", "un pesce di cartapesta"], cat: "mondo" },
  { domanda: "Dal 2011 al 2021, in Corea del Sud, la «legge di Cenerentola» faceva sì che dalla mezzanotte alle sei del mattino...", rispostaVera: "ai ragazzini fosse vietato giocare online", balleCasa: ["ai ragazzini fosse vietato guardare la TV", "ai ragazzini fosse vietato uscire di casa", "ai ragazzini fosse vietato mandare messaggi"], cat: "mondo" },
  { domanda: "A Taiwan i cittadini portano i rifiuti al camion della spazzatura, che annuncia il suo arrivo con un brano classico, per esempio...", rispostaVera: "Per Elisa di Beethoven", balleCasa: ["la Marcia turca di Mozart", "La Primavera di Vivaldi", "il Can Can di Offenbach"], cat: "mondo" },
  { domanda: "A Nanaimo, in Canada, dal 1967 si fa ogni anno una gara in mare di 58 chilometri tra barche fatte con...", rispostaVera: "vasche da bagno con il motore", balleCasa: ["botti di legno con il motore", "frigoriferi con l'elica", "porte di casa legate insieme"], cat: "mondo" },
  { domanda: "Il tejo, lo sport nazionale della Colombia, si gioca lanciando un disco di metallo contro un bersaglio su cui si appoggiano delle bustine di...", rispostaVera: "polvere da sparo, che scoppiano", balleCasa: ["vernice, che schizza sui giocatori", "coriandoli, che volano ovunque", "farina, che fa una nuvola bianca"], cat: "mondo" },
  { domanda: "A La Paz, in Bolivia, per ricordare a pedoni e automobilisti le regole della strada ci sono anche...", rispostaVera: "dei ragazzi vestiti da zebra", balleCasa: ["lama addestrati a stare sulle strisce", "mimi con la faccia dipinta di bianco", "vigili travestiti da condor"], cat: "mondo" },
  { domanda: "A Dawson City, in Canada, dal 1973 c'è l'usanza di ordinare al bar un bicchiere con dentro...", rispostaVera: "un dito di piede umano mummificato", balleCasa: ["un dente d'orso vero", "un occhio di vetro", "un pezzo di corno d'alce"], cat: "mondo" },
  { domanda: "Nel 2011 lo Stato di Samoa ha cancellato dal calendario un giorno intero, il 30 dicembre, per...", rispostaVera: "fare più affari con Australia e Nuova Zelanda", balleCasa: ["sfuggire a un giorno considerato sfortunato", "far contento un re superstizioso", "far arrivare prima i turisti americani"], cat: "mondo" },
  { domanda: "Sull'isola di Pentecoste, a Vanuatu, ogni anno gli uomini si lanciano a testa in giù da torri di legno alte fino a 30 metri, con liane alle caviglie, per...", rispostaVera: "assicurare un buon raccolto di igname", balleCasa: ["chiamare la pioggia sui campi", "proteggere i pescatori dagli squali", "tenere lontani i cicloni"], cat: "mondo" },
  { domanda: "Agli Ig Nobel, i premi per le ricerche più strane, per anni chi parlava più di 60 secondi veniva fermato da una bambina di otto anni che ripeteva...", rispostaVera: "per favore smettila, mi annoio", balleCasa: ["per favore smettila, ho sonno", "basta, voglio andare a casa", "scusi, devo fare la pipì"], cat: "mondo" },
  { domanda: "Nel 1982 la Nuova Zelanda ebbe il massimo di pecore, circa 70 milioni: per ogni abitante ce n'erano circa...", rispostaVera: "22", balleCasa: ["15", "35", "50"], cat: "animali" },
  { domanda: "Il pollo Mike, a cui nel 1945 in Colorado fu tagliata la testa, visse ancora 18 mesi: il padrone gli versava latte e acqua nella gola con...", rispostaVera: "un contagocce", balleCasa: ["una cannuccia", "un imbuto", "un cucchiaino"], cat: "animali" },
  { domanda: "Il luogo dell'allunaggio del 1969, con le impronte e gli oggetti lasciati lassù, è iscritto nei registri dei beni culturali della California e del...", rispostaVera: "Nuovo Messico", balleCasa: ["Texas", "Florida", "Nevada"], cat: "scienza" },
  { domanda: "Nel 1986 a Cleveland furono liberati in cielo quasi un milione e mezzo di palloncini per battere il record dell'anno prima, fatto per i 30 anni di...", rispostaVera: "Disneyland", balleCasa: ["Coca-Cola", "Barbie", "Superman"], cat: "spettacolo" },
  { domanda: "Dentro l'alveare è buio, perciò le api ballano su un favo verticale: se la loro danza punta dritta verso l'alto, vogliono dire che i fiori si trovano...", rispostaVera: "nella direzione del sole", balleCasa: ["a nord dell'alveare", "sopra l'alveare, sugli alberi", "dalla parte opposta al sole"], cat: "animali" },
  { domanda: "Convinto di essere arrivato in Asia, nel 1498 Colombo scrisse che la Terra non è una sfera perfetta ma ha la forma di...", rispostaVera: "una pera", balleCasa: ["una mela", "un uovo", "una zucca"], cat: "storia" },
  { domanda: "Una gondola è fatta con circa 280 pezzi di otto legni diversi: abete, rovere, ciliegio, noce, olmo, larice, mogano e...", rispostaVera: "tiglio", balleCasa: ["faggio", "pioppo", "frassino"], cat: "italia" },
  { domanda: "All'inizio, al Carnevale di Ivrea, al posto delle arance si lanciavano i...", rispostaVera: "fagioli", balleCasa: ["ceci", "noci", "castagne"], cat: "italia" },
  { domanda: "L'MP5, il prototipo di scooter che la Piaggio progettò nel 1944 prima della Vespa, fu soprannominato dagli operai...", rispostaVera: "Paperino", balleCasa: ["Topolino", "Pinocchio", "Gambero"], cat: "invenzioni" },
  { domanda: "Per girare «La Passione di Cristo» a Matera e a Cinecittà, Mel Gibson risparmiò tempo e soldi riusando parte del set del film...", rispostaVera: "Gangs of New York", balleCasa: ["Il Gladiatore", "Ben-Hur", "Titanic"], cat: "spettacolo" },
  { domanda: "Gli occhiali nacquero in Italia verso il 1290: nel 1306 il frate Giordano da Pisa disse in una predica che lui aveva...", rispostaVera: "parlato con il loro inventore", balleCasa: ["letto un libro con i primi occhiali", "visto il Papa usarli per leggere", "costruito il suo primo paio da solo"], cat: "invenzioni" },
  { domanda: "Il cioccolato gianduia prende il nome da Gianduja, una maschera piemontese il cui nome vuol dire «Giovanni del ___».", rispostaVera: "boccale", balleCasa: ["mulino", "tamburo", "pozzo"], cat: "italia" },
  { domanda: "L'Inter fu fondata nel 1908 da dissidenti del Milan durante una cena, nel ristorante milanese chiamato «___».", rispostaVera: "L'Orologio", balleCasa: ["Savini", "Il Cavallino", "La Colonna"], cat: "spettacolo" },
  { domanda: "Le fossette delle palline da golf nacquero perché le vecchie palline ammaccate volavano meglio. Prima c'erano palline a rilievi, simili a una...", rispostaVera: "mora", balleCasa: ["pigna", "fragola", "castagna"], cat: "spettacolo" },
  { domanda: "In Giappone ci sono milioni di distributori automatici: alcuni vendono perfino scatolette con dentro...", rispostaVera: "insetti da mangiare", balleCasa: ["meduse sott'aceto", "uova di rana", "cavallucci marini secchi"], cat: "mondo" },
  { domanda: "In Svezia c'è un albergo di ghiaccio che ogni primavera si scioglie. Nacque per caso: in paese non c'erano camere libere e dei turisti dormirono dentro...", rispostaVera: "una galleria d'arte fatta di ghiaccio", balleCasa: ["un teatro scolpito nella neve", "una grotta di ghiaccio naturale", "una pista da pattinaggio coperta"], cat: "mondo" },
  { domanda: "Adidas viene da Adi Dassler. Suo fratello Rudolf, dopo una lite, fondò la rivale Puma, che nei primi mesi si chiamò «___».", rispostaVera: "Ruda", balleCasa: ["Dassa", "Herzo", "Rudis"], cat: "invenzioni" },
  // 📰 23 dic 2026, primo blocco: ogni fatto controllato da un aiutante diverso da chi l'ha scritto, su due fonti.
  { domanda: "In Sudafrica, a fine Ottocento, il babbuino Jack aiutava un ferroviere senza gambe e nella stazione di Uitenhage si occupava di...", rispostaVera: "azionare i segnali dei treni", balleCasa: ["vendere i biglietti ai passeggeri", "suonare la campana della partenza", "timbrare i pacchi della posta"], cat: "animali" },
  { domanda: "Nel 2025 Palmerston, gatto in pensione del ministero degli Esteri britannico, è tornato al lavoro alle Bermuda come...", rispostaVera: "consulente per gli affari felini", balleCasa: ["consigliere per la guerra ai topi", "ambasciatore del pesce fresco", "ispettore dei gomitoli reali"], cat: "animali" },
  { domanda: "Nel 2006 la capra Billy, caporale dell'esercito britannico, fu degradata perché alla parata per il compleanno della regina...", rispostaVera: "non aveva tenuto il passo", balleCasa: ["si era mangiata un programma", "aveva belato durante l'inno", "si era sdraiata davanti al palco"], cat: "animali" },
  { domanda: "Nel 1971 al Fermilab, vicino a Chicago, per pulire i lunghi tubi del nuovo acceleratore di particelle assunsero...", rispostaVera: "un furetto col pannolino", balleCasa: ["un criceto con le pantofole", "uno scoiattolo col casco", "un topo con una spazzola in testa"], cat: "scienza" },
  { domanda: "I gatti che vivono nei sotterranei del museo Ermitage di San Pietroburgo hanno anche, tutto per loro...", rispostaVera: "un addetto stampa", balleCasa: ["un parrucchiere fisso", "un traduttore ufficiale", "un avvocato personale"], cat: "animali" },
  { domanda: "Dal 1959 i magazzini di whisky Ballantine's in Scozia furono sorvegliati per decenni da una squadra di...", rispostaVera: "oche bianche", balleCasa: ["pavoni blu", "galli neri", "tacchini grigi"], cat: "animali" },
  { domanda: "Un dinosauro dal cranio pieno di punte, che sembra un drago, ha un nome scientifico che è un omaggio...", rispostaVera: "alla scuola di Harry Potter", balleCasa: ["al castello del Trono di Spade", "al drago del Signore degli Anelli", "alla spada magica di re Artù"], cat: "scienza" },
  { domanda: "In una cantina di vini del Sudafrica, per far fuori le lumache tra le viti, la mattina mandano in parata...", rispostaVera: "centinaia di anatre", balleCasa: ["centinaia di porcellini", "centinaia di tartarughe", "centinaia di ricci"], cat: "animali" },
  { domanda: "Nel 1987, al largo di Seattle, tra le orche scoppiò una moda: andare in giro portando in testa...", rispostaVera: "un salmone morto", balleCasa: ["una medusa viola", "un ciuffo di alghe", "una stella marina"], cat: "animali" },
  { domanda: "Nel Mar Rosso i polpi vanno a caccia insieme ai pesci, e quando un compagno fa il furbo o non collabora...", rispostaVera: "gli tirano un pugno", balleCasa: ["gli spruzzano inchiostro", "gli rubano il posto", "gli tirano una conchiglia"], cat: "animali" },
  { domanda: "In Australia certi coleotteri maschi furono trovati mentre tentavano ostinatamente di accoppiarsi con...", rispostaVera: "bottiglie di birra vuote", balleCasa: ["palline da golf perse", "tappi di sughero colorati", "lattine di aranciata schiacciate"], cat: "animali" },
  { domanda: "Una cimice assassina di Africa e Asia, per ingannare i ragni, si porta sulla schiena...", rispostaVera: "un mucchio di formiche morte", balleCasa: ["un mucchio di petali colorati", "un mucchio di piume di pulcino", "un mucchio di gusci di lumaca"], cat: "animali" },
  { domanda: "Il maschio dell'uccello giardiniere australiano, per ingannare gli occhi della femmina, dispone sassi e ossa...", rispostaVera: "in ordine di grandezza", balleCasa: ["a forma di spirale", "in due mucchi identici", "attorno a un sasso rosso"], cat: "animali" },
  { domanda: "In Botswana, per salvare le mucche dai leoni, dei ricercatori hanno provato a...", rispostaVera: "dipingergli occhi sul sedere", balleCasa: ["mettergli un campanello al collo", "colorargli le corna di rosso", "legargli una bandiera sulla coda"], cat: "animali" },
  { domanda: "Nel 2017 a Cambridge hanno insegnato ad alcune pecore a riconoscere in fotografia...", rispostaVera: "Barack Obama ed Emma Watson", balleCasa: ["il Papa e la regina Elisabetta", "David Beckham e Lady Gaga", "Messi e Cristiano Ronaldo"], cat: "scienza" },
  { domanda: "In Israele, all'università Ben-Gurion, dei ricercatori sono riusciti a insegnare ai pesci rossi a...", rispostaVera: "guidare un acquario su ruote", balleCasa: ["guidare un trenino elettrico", "guidare una barchetta a vela", "guidare un robot aspirapolvere"], cat: "scienza" },
  { domanda: "In uno zoo della Corea del Sud l'elefante Koshik ha imparato a pronunciare parole in coreano...", rispostaVera: "mettendosi la proboscide in bocca", balleCasa: ["soffiando dentro un secchio", "sbattendo le orecchie forte", "appoggiando la testa al muro"], cat: "animali" },
  { domanda: "Un'anatra muschiata allevata in una riserva australiana, registrata nel 1987, rifaceva il verso al guardiano dicendo...", rispostaVera: "«you bloody fool», cioè brutto scemo", balleCasa: ["«how are you, mate», cioè come va", "«good night, dear», cioè notte cara", "«shut that door», cioè chiudi la porta"], cat: "animali" },
  { domanda: "Nel 2012 in Alsazia alcune api fecero miele blu e verde perché andavano a succhiare...", rispostaVera: "gli scarti degli M&M's", balleCasa: ["la vernice di un capannone", "le matite di una fabbrica", "lo sciroppo di un luna park"], cat: "animali" },
  { domanda: "Per San Valentino lo zoo del Bronx, a New York, permette di dare il nome del proprio ex...", rispostaVera: "a uno scarafaggio", balleCasa: ["a un pipistrello", "a una sanguisuga", "a un avvoltoio"], cat: "animali" },
  { domanda: "Nel 2010 una muffa gialla senza cervello, sistemata tra fiocchi d'avena, ha ridisegnato da sola...", rispostaVera: "la rete dei treni di Tokyo", balleCasa: ["la mappa del metrò di Parigi", "il percorso del Giro d'Italia", "le rotte aeree dell'Europa"], cat: "scienza" },
  { domanda: "Nel 1973, nel deserto del Niger, l'albero più isolato del mondo, unico per centinaia di chilometri, fu abbattuto...", rispostaVera: "da un camion", balleCasa: ["da un cammello", "da un fulmine", "da un elicottero"], cat: "storia" },
  { domanda: "Un comune fungo del legno, lo Schizophyllum commune, ha più di 20.000...", rispostaVera: "sessi diversi", balleCasa: ["odori diversi", "veleni diversi", "sapori diversi"], cat: "scienza" },
  { domanda: "Il 31 dicembre 1853, a Londra, un gruppo di scienziati festeggiò il Capodanno cenando...", rispostaVera: "dentro un finto dinosauro", balleCasa: ["dentro un finto vulcano", "in un pallone aerostatico", "nella pancia di una finta balena"], cat: "storia" },
  { domanda: "Quando ricostruirono per la prima volta l'iguanodonte, lo spuntone del suo pollice fu messo per sbaglio...", rispostaVera: "sul naso, come un corno", balleCasa: ["sulla coda, come una punta", "sul ginocchio, come uno sperone", "sulla schiena, come una pinna"], cat: "scienza" },
  { domanda: "Un piccolo dinosauro del Madagascar porta il nome di un famoso chitarrista, perché durante gli scavi i ricercatori...", rispostaVera: "ascoltavano i Dire Straits", balleCasa: ["ascoltavano i Pink Floyd", "ascoltavano i Deep Purple", "ascoltavano i Rolling Stones"], cat: "animali" },
  { domanda: "In uno studio del 1941, per capire se lo spavento ferma il latte, scoppiavano sacchetti e mettevano in groppa alla mucca...", rispostaVera: "un gatto", balleCasa: ["un gallo", "un tacchino", "un pappagallo"], cat: "scienza" },
  { domanda: "In un resort del Togo delle lucertole hanno potuto scegliere tra due pizze, e hanno mangiato solo...", rispostaVera: "la quattro formaggi", balleCasa: ["la margherita", "quella con le acciughe", "la capricciosa"], cat: "animali" },
  { domanda: "In Namibia dei veterinari hanno studiato, per vincere poi un premio Ig Nobel, se ai rinoceronti fa male...", rispostaVera: "volare appesi per le zampe", balleCasa: ["volare chiusi in una rete da pesca", "viaggiare in mongolfiera", "navigare legati a una zattera"], cat: "scienza" },
  { domanda: "Certe lumache di mare studiate in Giappone, per rifarsi un corpo tutto nuovo, fanno una cosa incredibile:...", rispostaVera: "si staccano la testa", balleCasa: ["si chiudono in un bozzolo", "si fanno mangiare la coda", "si gonfiano fino a scoppiare"], cat: "animali" },
  { domanda: "Per oltre 30 anni sulle spiagge della Bretagna sono finiti a riva, di continuo, dei...", rispostaVera: "telefoni a forma di Garfield", balleCasa: ["giocattoli a forma di Snoopy", "sandali di un solo piede", "nani da giardino in plastica"], cat: "mondo" },
  { domanda: "Il pesce pappagallo, di notte, per tenere lontani i parassiti, si fabbrica attorno...", rispostaVera: "un bozzolo di muco", balleCasa: ["un muro di sassi", "una tenda di alghe", "una gabbia di coralli"], cat: "animali" },
  { domanda: "Il granchio boxeur va in giro tenendo in ciascuna chela, come un pon pon...", rispostaVera: "un anemone di mare vivo", balleCasa: ["una stella marina piccola", "un riccio di mare senza spine", "un pezzo di corallo rosso"], cat: "animali" },
  { domanda: "In Venezuela alcune scimmie cappuccine, per tenere lontane le zanzare, si strofinano addosso...", rispostaVera: "dei millepiedi", balleCasa: ["delle bucce di banana", "del fango rosso", "dei fiori viola"], cat: "animali" },
  { domanda: "Nel 2018 degli scienziati hanno scoperto che le api riescono a capire un concetto che confonde anche i bambini, cioè...", rispostaVera: "lo zero", balleCasa: ["il domani", "la metà", "il doppio"], cat: "scienza" },
  { domanda: "Secondo uno studio inglese, se non vuoi che un gabbiano ti rubi le patatine, ti conviene...", rispostaVera: "fissarlo negli occhi", balleCasa: ["sventolargli un tovagliolo", "voltargli le spalle", "fargli un verso forte"], cat: "scienza" },
  { domanda: "In uno zoo giapponese il pinguino Grape-kun si innamorò di...", rispostaVera: "una sagoma di cartone", balleCasa: ["una papera di gomma", "il secchio del pesce", "un ombrellone rosso"], cat: "animali" },
  { domanda: "A Münster, in Germania, il cigno nero Petra si innamorò perdutamente di...", rispostaVera: "un pedalò a forma di cigno", balleCasa: ["una fontana a forma di cigno", "un gommone a forma di paperella", "una barca dei pompieri"], cat: "animali" },
  { domanda: "L'istrice nordamericano maschio, per corteggiare la femmina, ha un metodo poco romantico: le...", rispostaVera: "fa la pipì addosso", balleCasa: ["tira gli aculei sulla coda", "morde piano tutte le zampe", "porta in regalo un ramo marcio"], cat: "animali" },
  { domanda: "A Fermignano, nelle Marche, la domenica dopo Pasqua le contrade corrono spingendo carriole con sopra...", rispostaVera: "una rana viva", balleCasa: ["un'oca viva", "un nonno vero", "una zucca gigante"], cat: "italia" },
  { domanda: "A Pontelandolfo, in Campania, a Carnevale ci si sfida per le strade del paese facendo rotolare...", rispostaVera: "forme di pecorino", balleCasa: ["ruote di carretto", "zucche invernali", "botti di aglianico"], cat: "italia" },
  { domanda: "Nel 2005 Torino approvò una regola: si rischiava una multa fino a 500 euro se non si...", rispostaVera: "portava il cane fuori 3 volte al giorno", balleCasa: ["lavava il cane 2 volte al mese", "spazzolava il gatto 2 volte al giorno", "portava il cane al parco 4 volte a settimana"], cat: "italia" },
  { domanda: "Nel 2004 Monza vietò di tenere i pesci rossi nelle bocce di vetro rotonde perché, spiegò il Comune, da lì...", rispostaVera: "vedono il mondo distorto", balleCasa: ["si credono in un acquario", "soffrono il mal di mare", "diventano più aggressivi"], cat: "italia" },
  { domanda: "A Guardia Piemontese, un paese della Calabria, ancora oggi tanti abitanti parlano...", rispostaVera: "l'occitano", balleCasa: ["il piemontese", "l'albanese", "il catalano"], cat: "italia" },
  { domanda: "A Carloforte, su un'isoletta della Sardegna, la gente non parla sardo: parla un dialetto...", rispostaVera: "ligure", balleCasa: ["siciliano", "veneziano", "pugliese"], cat: "italia" },
  { domanda: "A Celleno, in provincia di Viterbo, c'è una pista apposta per il campionato di chi sputa più lontano...", rispostaVera: "il nocciolo di ciliegia", balleCasa: ["il seme di anguria", "la buccia di lupino", "il nocciolo di oliva"], cat: "italia" },
  { domanda: "Il paese di Piobbico, nelle Marche, è famoso perché ospita il club internazionale dei...", rispostaVera: "brutti", balleCasa: ["pigri", "calvi", "bugiardi"], cat: "italia" },
  { domanda: "Nella Corsa dei Ceri di Gubbio tre squadre corrono su per il monte con enormi strutture di legno, ma...", rispostaVera: "è vietato superarsi", balleCasa: ["vince chi arriva ultimo", "è vietato guardare avanti", "vince chi suda di meno"], cat: "italia" },
  { domanda: "A Gignese, sopra il Lago Maggiore, dal 1939 c'è un museo dedicato interamente...", rispostaVera: "all'ombrello", balleCasa: ["allo zerbino", "al pettine", "alla ciabatta"], cat: "italia" },
  { domanda: "Vicino al Lago di Como c'è un piccolo santuario dove, come ex voto, sono appese tante...", rispostaVera: "biciclette", balleCasa: ["racchette", "chitarre", "padelle"], cat: "italia" },
  { domanda: "A Orvieto, a Pentecoste, una colomba scende su un filo davanti al Duomo; finita la festa viene regalata...", rispostaVera: "a una coppia di sposini", balleCasa: ["a una classe di bambini", "a un convento di suore", "a una casa di riposo"], cat: "italia" },
  { domanda: "Per secoli a Bologna, ogni 24 agosto, dal balcone del palazzo del Comune lanciavano alla folla...", rispostaVera: "una porchetta arrosto", balleCasa: ["una mortadella gigante", "una pioggia di tortellini", "un bue di cartapesta"], cat: "italia" },
  { domanda: "A Capri, per non disturbare la quiete, un tempo un'ordinanza vietava di andare in giro con...", rispostaVera: "gli zoccoli di legno", balleCasa: ["il fischietto al collo", "le scarpe col tacco", "i bambini piangenti"], cat: "italia" },
  { domanda: "A Lacchiarella, vicino a Milano, dal 1976 c'è un palio in cui i concorrenti gareggiano tenendo al guinzaglio...", rispostaVera: "delle oche", balleCasa: ["dei maiali", "delle capre", "dei tacchini"], cat: "italia" },
  { domanda: "In Italia c'è un piccolo museo che raccoglie da tutto il mondo barattoli e bottiglie con dentro...", rispostaVera: "il vento", balleCasa: ["la nebbia", "il silenzio", "la sabbia"], cat: "italia" },
  { domanda: "Il famoso Caffè Pedrocchi di Padova, fino al 1916, era soprannominato «il caffè senza ___».", rispostaVera: "porte", balleCasa: ["sedie", "conto", "camerieri"], cat: "italia" },
  { domanda: "A Portofino, dal 2023, in alcuni punti vicino al mare si rischia una multa fino a 275 euro se...", rispostaVera: "ci si ferma in piedi", balleCasa: ["si ride a voce alta", "si fischia alle barche", "si gira con le pinne"], cat: "italia" },
  { domanda: "Lo Stilton, il famoso formaggio inglese con la muffa, per legge non si può produrre...", rispostaVera: "nel paese di Stilton", balleCasa: ["nella contea di Leicester", "nella città di Nottingham", "nelle campagne del Derby"], cat: "invenzioni" },
  { domanda: "Il Tabasco invecchia fino a tre anni in vecchie botti di whisky, coperte in cima da uno strato di...", rispostaVera: "sale", balleCasa: ["cera", "lardo", "sabbia"], cat: "invenzioni" },
  { domanda: "Nel Dorset, in Inghilterra, dal 1986 c'è un campionato mondiale in cui si mangiano crude...", rispostaVera: "foglie di ortica", balleCasa: ["cipolle rosse", "radici di rafano", "teste d'aglio"], cat: "mondo" },
  { domanda: "A Malmö, in Svezia, c'è il Museo del cibo disgustoso, dove il biglietto d'ingresso è stampato...", rispostaVera: "su un sacchetto per il vomito", balleCasa: ["su una foglia di cavolo secca", "su un tovagliolo già usato", "su una crosta di formaggio"], cat: "mondo" },
  { domanda: "Nel 2015 in un parco termale di Hakone, in Giappone, i clienti potevano fare il bagno in una vasca di...", rispostaVera: "brodo dei ramen", balleCasa: ["crema di funghi", "purè di patate", "gelato sciolto"], cat: "mondo" },
  { domanda: "Il libro dei Guinness dei primati nacque dopo una discussione, durante una caccia, su quale fosse...", rispostaVera: "l'uccello più veloce", balleCasa: ["la birra più vecchia", "il cane più fedele", "il fucile più preciso"], cat: "invenzioni" },
  { domanda: "Negli anni Sessanta la Heineken progettò una bottiglia di birra che, una volta vuota, doveva servire da...", rispostaVera: "mattone per le case", balleCasa: ["vaso per i tulipani", "birillo da bowling", "lampada da comodino"], cat: "invenzioni" },
  { domanda: "A Saint-Vith, in Belgio, c'è una «biblioteca» dove al posto dei libri si conservano e si accudiscono...", rispostaVera: "lieviti madre", balleCasa: ["croste di formaggio", "semi di cacao", "muffe da birra"], cat: "mondo" },
  { domanda: "Nel 396 a.C. le Olimpiadi antiche aggiunsero una vera gara, con tanto di vincitori, riservata ai...", rispostaVera: "suonatori di tromba", balleCasa: ["lanciatori di sandali", "spremitori d'olio", "imitatori di uccelli"], cat: "spettacolo" },
  { domanda: "Nell'antica Grecia alcune palestre raccoglievano l'olio misto a sudore e polvere raschiato dagli atleti e lo...", rispostaVera: "vendevano come medicina", balleCasa: ["vendevano come colla", "vendevano come esca per pesci", "vendevano come cera per la barba"], cat: "spettacolo" },
  { domanda: "A Olimpia, con le multe pagate dagli atleti che baravano, si facevano...", rispostaVera: "statue di Zeus con scritta la colpa", balleCasa: ["banchetti per tutti gli arbitri", "gradinate nuove per lo stadio", "corone d'oro per i secondi arrivati"], cat: "spettacolo" },
  { domanda: "Alle Olimpiadi di Parigi del 1900 due canottieri olandesi vinsero l'oro dopo aver preso come timoniere...", rispostaVera: "un bambino pescato tra la folla", balleCasa: ["un fantino in vacanza a Parigi", "il cameriere del loro albergo", "un sacco di patate con un fischietto"], cat: "spettacolo" },
  { domanda: "La bandiera coi cinque cerchi delle Olimpiadi di Anversa 1920 sparì: un tuffatore americano l'aveva presa e la tenne per quasi 80 anni...", rispostaVera: "in una valigia", balleCasa: ["sopra il letto", "nella cuccia del cane", "come tovaglia"], cat: "spettacolo" },
  { domanda: "Nel 1936 due saltatori con l'asta giapponesi, arrivati secondo e terzo, tornati a casa fecero...", rispostaVera: "segare le medaglie e unire le metà", balleCasa: ["fondere le medaglie per due anelli", "un sorteggio per scambiarsi le medaglie", "a turno un mese con l'argento"], cat: "spettacolo" },
  { domanda: "Alle Olimpiadi del 1904 il ginnasta americano George Eyser vinse sei medaglie in un giorno nonostante avesse...", rispostaVera: "una gamba di legno", balleCasa: ["un braccio ingessato", "gli occhi bendati", "quasi sessant'anni"], cat: "spettacolo" },
  { domanda: "Margaret Abbott fu la prima americana a vincere un torneo olimpico, il golf nel 1900, ma per tutta la vita...", rispostaVera: "non seppe che erano le Olimpiadi", balleCasa: ["credette di essere arrivata seconda", "usò il premio come portaombrelli", "non toccò più una mazza da golf"], cat: "spettacolo" },
  { domanda: "Il nome «Ciao», la mascotte dei Mondiali di Italia '90, fu scelto dagli italiani votando...", rispostaVera: "con le schedine del Totocalcio", balleCasa: ["con i tappi delle bibite", "con le cartoline del Festival", "telefonando a Domenica In"], cat: "spettacolo" },
  { domanda: "Nel calcio il calcio di rigore fu ideato verso il 1890 da un irlandese che di ruolo faceva...", rispostaVera: "il portiere", balleCasa: ["l'arbitro", "il centravanti", "il custode del campo"], cat: "spettacolo" },
  { domanda: "Nella partita Barbados-Grenada del 1994, per colpa di un regolamento assurdo, un difensore di Barbados...", rispostaVera: "segnò apposta nella propria porta", balleCasa: ["si sedette sul pallone per minuti", "tirò apposta fuori un rigore", "nascose il pallone sotto la maglia"], cat: "spettacolo" },
  { domanda: "Il chessboxing, sport con veri campionati mondiali in cui si alternano scacchi e pugilato, è nato copiando...", rispostaVera: "un fumetto francese", balleCasa: ["un quadro di Picasso", "una barzelletta russa", "un film di Bud Spencer"], cat: "spettacolo" },
  { domanda: "A Willaston, in Inghilterra, dal 1980 si disputa un campionato mondiale in cui vince chi riesce a...", rispostaVera: "far uscire più lombrichi dal prato", balleCasa: ["far ridere per prima una mucca", "addormentare più galline in fila", "tenere in equilibrio più carote"], cat: "spettacolo" },
  { domanda: "Ai campionati mondiali di calci negli stinchi, in Inghilterra, i concorrenti possono proteggersi le gambe con...", rispostaVera: "della paglia nei pantaloni", balleCasa: ["delle foglie di cavolo nei calzini", "del pane raffermo nelle ghette", "delle bucce di patata nei pantaloni"], cat: "spettacolo" },
  { domanda: "Nel regolamento del polo sugli elefanti è fallo se un elefante, davanti alla porta, si...", rispostaVera: "sdraia per terra", balleCasa: ["mette a barrire", "gratta la schiena", "volta di spalle"], cat: "spettacolo" },
  { domanda: "Ai campionati mondiali di tiro di piselli con la cerbottana, a Witcham, alcuni concorrenti si presentano con...", rispostaVera: "cerbottane col mirino laser", balleCasa: ["piselli lucidati con la cera", "un allenatore di respirazione", "cannucce lunghe quattro metri"], cat: "spettacolo" },
  { domanda: "Secondo gli organizzatori dei mondiali di chitarra immaginaria, in Finlandia, se il mondo intero suonasse senza chitarra...", rispostaVera: "finirebbero le guerre", balleCasa: ["si farebbe meno traffico", "sparirebbe il lunedì", "calerebbero le bollette"], cat: "spettacolo" },
  { domanda: "Nel baseball professionistico americano, le palle nuove prima della partita vengono strofinate con...", rispostaVera: "il fango di un posto segreto", balleCasa: ["la cera delle tavole da surf", "la schiuma da barba di marca", "una buccia di salame piccante"], cat: "spettacolo" },
  { domanda: "Nei Paesi del Golfo, nelle corse di cammelli, in groppa agli animali come fantini ci sono...", rispostaVera: "piccoli robot telecomandati", balleCasa: ["scimmiette con il casco", "pupazzi pieni di sabbia", "droni legati con una corda"], cat: "spettacolo" },
  { domanda: "La voce di E.T. è soprattutto quella di una signora che il tecnico del suono aveva sentito parlare in un negozio e che...", rispostaVera: "fumava due pacchetti al giorno", balleCasa: ["aveva appena tolto le tonsille", "vendeva il pesce al mercato", "faceva il verso alle oche"], cat: "spettacolo" },
  { domanda: "Il rombo del masso che insegue Indiana Jones ne «I predatori dell'arca perduta» è in realtà...", rispostaVera: "un'auto che scende sulla ghiaia", balleCasa: ["una palla da bowling in cantina", "una lavatrice piena di sassi", "un tuono registrato al contrario"], cat: "spettacolo" },
  { domanda: "Per i cori di guerra degli orchi ne «Il Signore degli Anelli», Peter Jackson registrò...", rispostaVera: "il pubblico di una partita di cricket", balleCasa: ["i soci di un coro di montagna", "una mandria di mucche all'alba", "la fila fuori da una discoteca"], cat: "spettacolo" },
  { domanda: "In «Space Invaders» gli alieni vanno più veloci man mano che li elimini perché all'inizio...", rispostaVera: "il computer faticava a disegnarli tutti", balleCasa: ["il programmatore voleva fare una pausa", "la cassa a monete si stava scaldando", "il gioco era pensato per i bambini"], cat: "spettacolo" },
  { domanda: "Donkey Kong nacque per ripiego: in origine Nintendo voleva fare un videogioco con...", rispostaVera: "Braccio di Ferro", balleCasa: ["Topolino e Pippo", "la Pantera Rosa", "l'orso Yoghi"], cat: "spettacolo" },
  { domanda: "Durante lo sviluppo del primo gioco, il protagonista rosa che oggi conosciamo come Kirby si chiamava...", rispostaVera: "Popopo", balleCasa: ["Bubu", "Gommolo", "Pallotto"], cat: "spettacolo" },
  { domanda: "Per gran parte della lavorazione del primo gioco, Crash Bandicoot non si chiamava Crash ma «Willie il ___».", rispostaVera: "Vombato", balleCasa: ["Koala", "Canguro", "Ornitorinco"], cat: "spettacolo" },
  { domanda: "Nel cabinato del videogioco Q*bert, per il tonfo di quando il personaggio cade giù, misero dentro...", rispostaVera: "un martelletto da flipper", balleCasa: ["una campana da mucca", "un guantone da boxe", "un tamburello"], cat: "spettacolo" },
  { domanda: "La canzone dei Queen «Radio Ga Ga» nacque quando il figlio piccolo del batterista, parlando della radio, disse...", rispostaVera: "che era cacca", balleCasa: ["che aveva fame", "che era la nonna", "che andava a nanna"], cat: "spettacolo" },
  { domanda: "Il celebre rumore del Tardis, la cabina del telefilm «Doctor Who», fu fatto strisciando sulle corde di un pianoforte...", rispostaVera: "la chiave di casa della mamma", balleCasa: ["la dentiera finta del regista", "un cucchiaio preso in mensa", "il tacco di una scarpa da ballo"], cat: "spettacolo" },
  { domanda: "Nel cartone Disney «Zootropolis», da un Paese all'altro, il conduttore del telegiornale...", rispostaVera: "cambia specie di animale", balleCasa: ["porta una cravatta diversa", "si toglie gli occhiali", "ha i baffi oppure no"], cat: "spettacolo" },
  { domanda: "Nella versione giapponese di «Inside Out» i broccoli che disgustano la bambina sono stati sostituiti con...", rispostaVera: "dei peperoni verdi", balleCasa: ["delle cime di rapa", "dei cavolini lessi", "delle alghe crude"], cat: "spettacolo" },
  { domanda: "Per la voce di Gollum ne «Il Signore degli Anelli», l'attore Andy Serkis si ispirò al suo gatto che...", rispostaVera: "sputava una palla di pelo", balleCasa: ["russava sul termosifone", "litigava con lo specchio", "miagolava sotto la doccia"], cat: "spettacolo" },
  { domanda: "Nel 2015 il creatore di Super Mario ha confermato che tutto il gioco «Super Mario Bros. 3» è in realtà...", rispostaVera: "una recita a teatro", balleCasa: ["un sogno di Luigi", "una pubblicità di Peach", "un racconto di Toad"], cat: "spettacolo" },
  { domanda: "L'attore Mike Myers aveva già registrato le battute di Shrek quando chiese di rifarle tutte...", rispostaVera: "con l'accento scozzese", balleCasa: ["con la erre moscia", "cantando come un tenore", "con la voce da bambino"], cat: "spettacolo" },
  { domanda: "Sul finire degli anni Novanta, in Inghilterra, gli appassionati provarono a far entrare tra gli sport olimpici la...", rispostaVera: "lotta con gli alluci", balleCasa: ["corsa con le pantofole", "guerra con i cuscini", "sfida a solletico"], cat: "spettacolo" },
  { domanda: "In Inghilterra, dal 1795, chi pagava la tassa per potersi incipriare la parrucca veniva preso in giro col soprannome di...", rispostaVera: "porcellino d'India", balleCasa: ["gallina infarinata", "barboncino di Stato", "fantasmino del re"], cat: "storia" },
  { domanda: "Nella Londra dell'Ottocento c'era chi si guadagnava da vivere girando per strada a raccogliere, per venderla alle concerie...", rispostaVera: "la cacca dei cani", balleCasa: ["la cera delle candele", "la barba dei barbieri", "la bava delle lumache"], cat: "storia" },
  { domanda: "La parola inglese per «leccapiedi» viene dall'aiutante dei ciarlatani del Seicento, che in piazza per lavoro fingeva di...", rispostaVera: "mangiare rospi", balleCasa: ["baciare stivali", "perdere tutti i denti", "dormire coi maiali"], cat: "storia" },
  { domanda: "Il filosofo romano Seneca, che abitava sopra un bagno pubblico, si lamentò per iscritto del chiasso fatto da...", rispostaVera: "chi depilava le ascelle", balleCasa: ["chi vendeva le anguille", "chi insegnava a fischiare", "chi lucidava gli elmi"], cat: "storia" },
  { domanda: "Per cenare senza avere servitori intorno, re Ludovico II di Baviera aveva un tavolo che...", rispostaVera: "spariva nel pavimento", balleCasa: ["calava giù dal soffitto", "usciva da una parete finta", "arrivava su rotaie nascoste"], cat: "storia" },
  { domanda: "Di un passatempo dello zar Pietro il Grande resta un'intera collezione in un museo di San Pietroburgo: gli piaceva...", rispostaVera: "cavare i denti alla gente", balleCasa: ["tagliare le unghie ai nobili", "misurare il naso alla gente", "pesare le orecchie ai ministri"], cat: "storia" },
  { domanda: "Nel 1463, in Inghilterra, re Edoardo IV fece vietare a chiunque fosse sotto il rango di lord di portare...", rispostaVera: "scarpe con la punta lunga", balleCasa: ["cappelli più alti del re", "mantelli con lo strascico", "calze di due colori"], cat: "storia" },
  { domanda: "Nell'America degli anni Venti scoppiò la moda di farsi notare restando per giorni interi...", rispostaVera: "seduti in cima a un palo", balleCasa: ["sdraiati dentro una botte", "in piedi su una gamba sola", "chiusi in una cabina del telefono"], cat: "storia" },
  { domanda: "Jack Black, che nella Londra dell'Ottocento si presentava come acchiappatopi della regina, girava con una fascia decorata con...", rispostaVera: "topi di peltro", balleCasa: ["code di ratto vere", "trappole d'argento", "gatti ricamati"], cat: "storia" },
  { domanda: "Per secoli diverse chiese inglesi hanno pagato un addetto che, durante le funzioni, aveva il compito di...", rispostaVera: "cacciare fuori i cani", balleCasa: ["zittire le galline", "lucidare le teste calve", "contare gli sbadigli"], cat: "storia" },
  { domanda: "In molte fabbriche di sigari di Cuba, fin dall'Ottocento, c'è una persona pagata per passare il turno a...", rispostaVera: "leggere romanzi ad alta voce", balleCasa: ["cantare canzoni d'amore a richiesta", "raccontare barzellette a raffica", "suonare la chitarra sottovoce"], cat: "storia" },
  { domanda: "Nel 1916, a Vernal, paesino dello Utah, per risparmiare sul trasporto i mattoni per la facciata della nuova banca arrivarono...", rispostaVera: "per posta, a pacchi", balleCasa: ["giù per il fiume", "a dorso di cammello", "nelle valigie dei turisti"], cat: "storia" },
  { domanda: "Nel 1986 il Regno Unito ha scritto in una legge un reato preciso: maneggiare in circostanze sospette...", rispostaVera: "un salmone", balleCasa: ["un cigno", "un formaggio", "un ombrello"], cat: "mondo" },
  { domanda: "In Inghilterra una legge del 1872 punisce chi, per strada, è ubriaco mentre ha in custodia...", rispostaVera: "una mucca", balleCasa: ["un'oca", "una cornamusa", "una scala a pioli"], cat: "mondo" },
  { domanda: "A Londra una legge del 1839 vieta di scuotere tappeti per strada, ma concede lo zerbino, purché lo si faccia...", rispostaVera: "prima delle 8 del mattino", balleCasa: ["a 10 passi da ogni porta", "per non più di 3 colpi", "in 2, tenendolo per gli angoli"], cat: "mondo" },
  { domanda: "Nel 1954 il sindaco di Châteauneuf-du-Pape, paese francese del vino, vietò con un'ordinanza di atterrare nel suo territorio...", rispostaVera: "ai dischi volanti", balleCasa: ["alle mongolfiere", "agli stormi di storni", "ai paracadutisti"], cat: "mondo" },
  { domanda: "Il villaggio scozzese di Dull, nome che in inglese vuol dire «noioso», nel 2012 ha stretto un'amicizia ufficiosa con...", rispostaVera: "la cittadina di Boring, negli USA", balleCasa: ["il borgo di Sleepy, in Canada", "la città di Yawn, in Irlanda", "il paese di Nothing, in Galles"], cat: "mondo" },
  { domanda: "Ogni luglio sul Tamigi, da secoli, uomini in barca a remi passano cinque giorni a fare per il re...", rispostaVera: "il censimento dei cigni", balleCasa: ["il censimento delle lontre", "la conta di tutte le anguille", "la pesa ufficiale delle trote"], cat: "mondo" },
  { domanda: "Sul fiume che divide Francia e Spagna c'è un'isoletta disabitata che per un antico accordo...", rispostaVera: "cambia nazione ogni sei mesi", balleCasa: ["passa di mano ogni 2 regate vinte", "è governata a turno da 3 pescatori", "segna 2 ore diverse sulle 2 rive"], cat: "mondo" },
  { domanda: "A Nenana, in Alaska, dal 1917 si vincono soldi indovinando il giorno e il minuto esatto in cui...", rispostaVera: "si romperà il ghiaccio del fiume", balleCasa: ["passerà il primo alce in paese", "cadrà l'ultima neve dal tetto", "si sveglierà l'orso del parco"], cat: "mondo" },
  { domanda: "A Talkeetna, in Alaska, per anni una festa ha fatto una lotteria lanciando dall'alto su un bersaglio...", rispostaVera: "cacche di alce numerate", balleCasa: ["salmoni col numero addosso", "stivali vecchi numerati", "polli di gomma con il nome"], cat: "mondo" },
  { domanda: "A Ibi, in Spagna, ogni 28 dicembre un gruppo in divisa finge un colpo di Stato combattendo a colpi di...", rispostaVera: "farina e uova", balleCasa: ["panna montata", "cuscini di piume", "arance marce"], cat: "mondo" },
  { domanda: "In Svezia, di uno che ha ottenuto tutto facile e senza fatica si dice che è arrivato scivolando...", rispostaVera: "su un panino ai gamberetti", balleCasa: ["su una buccia di aringa", "su un tappeto di burro", "su uno slittino di formaggio"], cat: "mondo" },
  { domanda: "In Danimarca, per dire «tranquillo, non c'è nessun problema», si dice che non c'è nessuna...", rispostaVera: "mucca sul ghiaccio", balleCasa: ["capra sul tetto", "foca nella vasca", "gallina in chiesa"], cat: "mondo" },
  { domanda: "In Giappone, per dire che un giardino o una stanza sono minuscoli, si dice che sono grandi come...", rispostaVera: "la fronte di un gatto", balleCasa: ["il naso di un panda", "l'ascella di un grillo", "il palmo di una rana"], cat: "mondo" },
  { domanda: "In Olanda, quando finalmente si scoprono le vere intenzioni di qualcuno, si dice che dalla manica esce...", rispostaVera: "la scimmia", balleCasa: ["il coniglio", "la salsiccia", "il pesce rosso"], cat: "mondo" },
  { domanda: "In Germania, per dire che non ci capisce proprio niente, uno esclama: «Capisco solo ___!».", rispostaVera: "stazione", balleCasa: ["patata", "ombrello", "cetriolo"], cat: "mondo" },
  { domanda: "Nel 2012 l'olandese Niek Vermeulen aveva un record del Guinness grazie alla sua collezione di oltre 6.000...", rispostaVera: "sacchetti per il mal d'aria", balleCasa: ["mascherine per dormire", "posate di plastica da volo", "etichette di valigie smarrite"], cat: "mondo" },
  { domanda: "Nel 2011 l'americana Charlotte Lee aveva un record del Guinness dei primati perché possedeva oltre 5.600...", rispostaVera: "paperelle di gomma tutte diverse", balleCasa: ["nani da giardino tutti diversi", "calamite da frigo tutte diverse", "spazzolini da denti mai usati"], cat: "mondo" },
  { domanda: "Nel paesino giapponese di Nagoro gli abitanti sono poche decine, ma per strada e a scuola si vedono centinaia di...", rispostaVera: "pupazzi a grandezza naturale", balleCasa: ["robot che salutano i turisti", "scimmie con il cappello", "sagome di cartone di attori"], cat: "mondo" },
  { domanda: "A Whittlesea, in Inghilterra, a gennaio si fa una festa in cui per le strade balla un uomo travestito da...", rispostaVera: "orso di paglia", balleCasa: ["cavolo gigante", "pecora di muschio", "lampione fiorito"], cat: "mondo" },
  { domanda: "Alcuni ricercatori giapponesi hanno vinto un Ig Nobel inventando un allarme antincendio che, per svegliare chi dorme,...", rispostaVera: "spruzza nell'aria il wasabi", balleCasa: ["spara in faccia acqua gelata", "fa tremare forte il materasso", "diffonde puzza di gorgonzola"], cat: "scienza" },
  { domanda: "Il medico americano William Bean si è guadagnato un Ig Nobel per aver misurato per 35 anni...", rispostaVera: "la crescita di una sua unghia", balleCasa: ["la lunghezza del proprio naso", "il peso dei suoi starnuti", "la durata dei suoi sbadigli"], cat: "scienza" },
  { domanda: "Un gruppo di studiosi giapponesi ha vinto un Ig Nobel per aver studiato seriamente come si usano le dita per...", rispostaVera: "girare una manopola", balleCasa: ["contare i soldi", "schiacciare un brufolo", "fare l'autostop"], cat: "scienza" },
  { domanda: "Il geologo Jan Zalasiewicz ha vinto un Ig Nobel nel 2023 spiegando perché tanti scienziati...", rispostaVera: "leccano i sassi", balleCasa: ["annusano la sabbia", "parlano ai vulcani", "dormono sulle rocce"], cat: "scienza" },
  { domanda: "In Inghilterra due scienziati hanno registrato l'attività di una cellula del cervello di una cavalletta mentre guardava...", rispostaVera: "scene di Guerre Stellari", balleCasa: ["una puntata dei Teletubbies", "una finale dei Mondiali", "un documentario sui corvi"], cat: "scienza" },
  { domanda: "Un gruppo di veterinari francesi ha dimostrato, vincendo un Ig Nobel, che le pulci dei cani...", rispostaVera: "saltano più in alto di quelle dei gatti", balleCasa: ["vivono più a lungo di quelle dei gatti", "russano più forte di quelle dei gatti", "si annoiano prima di quelle dei gatti"], cat: "scienza" },
  { domanda: "Uno studio neozelandese premiato con l'Ig Nobel dice che, per scivolare meno sul ghiaccio, conviene...", rispostaVera: "mettere i calzini sopra le scarpe", balleCasa: ["camminare all'indietro sui talloni", "spalmare miele sotto le suole", "tenere un mattone in ogni mano"], cat: "scienza" },
  { domanda: "Per studiare come reagiscono le renne, un ricercatore norvegese si è...", rispostaVera: "travestito da orso polare", balleCasa: ["vestito da Babbo Natale", "nascosto in un pupazzo di neve", "finto una renna innamorata"], cat: "scienza" },
  { domanda: "Se a una gallina si attacca un bastone al sedere, hanno scoperto dei ricercatori da Ig Nobel, lei...", rispostaVera: "cammina come un dinosauro", balleCasa: ["balla come un pinguino", "prova a volare all'indietro", "fa uova molto più lunghe"], cat: "scienza" },
  { domanda: "Il designer inglese Thomas Thwaites si è costruito delle protesi per poter vivere qualche giorno come...", rispostaVera: "una capra", balleCasa: ["un cinghiale", "una giraffa", "un castoro"], cat: "scienza" },
  { domanda: "Per studiare come un alligatore produce i suoi versi, degli scienziati premiati con l'Ig Nobel gli hanno fatto...", rispostaVera: "respirare elio", balleCasa: ["ascoltare l'opera", "mangiare menta", "indossare un microfono"], cat: "scienza" },
  { domanda: "L'asteroide 2309, battezzato Mr. Spock, non rende omaggio al personaggio di Star Trek ma...", rispostaVera: "al gatto di chi l'ha scoperto", balleCasa: ["al maestro di chi l'ha trovato", "al pappagallo dell'osservatorio", "a un barista dalle orecchie a punta"], cat: "scienza" },
  { domanda: "In matematica esiste un risultato serissimo che si chiama teorema del...", rispostaVera: "panino al prosciutto", balleCasa: ["cornetto alla crema", "piatto di lasagne", "gelato a due gusti"], cat: "scienza" },
  { domanda: "In matematica c'è un teorema che, tradotto in italiano, si chiama teorema della...", rispostaVera: "palla pelosa", balleCasa: ["ciambella unta", "patata storta", "calza spaiata"], cat: "scienza" },
  { domanda: "Lo scienziato australiano Karl Kruszelnicki ha vinto un Ig Nobel per una grande indagine tra migliaia di persone su...", rispostaVera: "la lanugine nell'ombelico", balleCasa: ["le briciole nel letto", "i calzini spaiati in casa", "la forma delle orecchie"], cat: "scienza" },
  { domanda: "Per cambiare il sapore del cibo, alcuni ricercatori giapponesi premiati con l'Ig Nobel 2023 hanno provato a...", rispostaVera: "dare la scossa alle bacchette", balleCasa: ["far vibrare tutti i piatti", "colorare di blu le posate", "mettere musica nelle ciotole"], cat: "scienza" },
  { domanda: "In Texas alcuni ingegneri meccanici hanno vinto un Ig Nobel trasformando in pinze per afferrare oggetti...", rispostaVera: "dei ragni morti", balleCasa: ["dei vecchi calzini", "delle bucce di banana", "dei gusci di lumaca"], cat: "scienza" },
  { domanda: "Tre studiosi dell'università dello Utah hanno vinto un Ig Nobel nel 2021 con esperimenti che dicono che la barba...", rispostaVera: "aiuta a incassare i pugni", balleCasa: ["fa sembrare più bravi a scuola", "protegge i denti dal freddo", "tiene lontane le zanzare"], cat: "scienza" },
  { domanda: "Una proteina dell'occhio, scoperta in Giappone nel 2008, è stata chiamata per la sua velocità...", rispostaVera: "pikachurina, come Pikachu", balleCasa: ["sonicina, come Sonic", "flashina, come Flash", "ferrarina, come la Ferrari"], cat: "scienza" },
  { domanda: "Nel 1977 un padre e un figlio della Florida ottennero un brevetto per un metodo con cui...", rispostaVera: "fare il riporto e coprire la pelata", balleCasa: ["sbucciare le arance senza mani", "piegare le lenzuola da soli", "russare senza svegliare nessuno"], cat: "invenzioni" },
  { domanda: "Nel 2002 l'ufficio brevetti americano concesse a un bambino il brevetto per un modo tutto suo di...", rispostaVera: "andare in altalena di lato", balleCasa: ["salire le scale saltellando", "scendere dallo scivolo seduti", "fare bolle col chewing gum"], cat: "invenzioni" },
  { domanda: "Un brevetto americano degli anni Novanta descrive un cono gelato che, grazie alle batterie...", rispostaVera: "gira da solo mentre lo lecchi", balleCasa: ["suona una canzone se si scioglie", "resta caldo sotto e freddo sopra", "avvisa quando cola sulle dita"], cat: "invenzioni" },
  { domanda: "Negli Stati Uniti, nel 1996, è stata brevettata una calza di Natale con un congegno pensato per...", rispostaVera: "segnalare l'arrivo di Babbo Natale", balleCasa: ["denunciare i bambini che fanno i capricci", "riempirsi di carbone tutta da sola", "suonare se la tocca il fratellino"], cat: "invenzioni" },
  { domanda: "Nel 1994 negli Stati Uniti è stato brevettato un braccio finto con la molla, che serve per...", rispostaVera: "battere il cinque da soli", balleCasa: ["darsi una pacca sulla spalla", "svegliare chi russa forte", "salutare senza fare fatica"], cat: "invenzioni" },
  { domanda: "In America è stato brevettato un sottile schermo con il manico, da tenere in mezzo per poter...", rispostaVera: "baciarsi senza scambiarsi germi", balleCasa: ["mangiare la cipolla in compagnia", "starnutire a tavola senza danni", "sussurrare senza farsi sentire"], cat: "invenzioni" },
  { domanda: "Negli Stati Uniti, nel 2003, è stato brevettato un minuscolo ombrello che serve a...", rispostaVera: "tenere la birra all'ombra", balleCasa: ["riparare il naso dalla pioggia", "proteggere il telefono al mare", "coprire la pizza dalle mosche"], cat: "invenzioni" },
  { domanda: "Negli anni Sessanta McDonald's provò un panino per chi il venerdì non mangiava carne: dentro c'era...", rispostaVera: "una fetta di ananas", balleCasa: ["una banana fritta", "una frittata al cocco", "un pomodoro intero"], cat: "invenzioni" },
  { domanda: "William Wrigley, quello delle gomme da masticare, all'inizio vendeva sapone e poi lievito, e le gomme erano...", rispostaVera: "il regalo per chi comprava", balleCasa: ["la colla per le etichette", "lo scarto della lavorazione", "la medicina per i commessi"], cat: "invenzioni" },
  { domanda: "Prima di diventare famosa con i giocattoli, nel 1945 la Mattel fabbricava in un garage...", rispostaVera: "cornici per foto", balleCasa: ["grucce di legno", "gabbie per canarini", "manici di scopa"], cat: "invenzioni" },
  { domanda: "Una delle prime foto mai messe sul web, nel 1992, ritraeva...", rispostaVera: "una band comica di sole donne", balleCasa: ["il criceto di un programmatore", "la mensa di un'università", "un ufficio pieno di cravatte"], cat: "invenzioni" },
  { domanda: "Il primissimo prodotto dell'azienda coreana da cui è nata LG, nel 1947, fu...", rispostaVera: "una crema per il viso", balleCasa: ["un ventaglio di carta", "una salsa piccante", "un sapone per cani"], cat: "invenzioni" },
  { domanda: "Il creatore di Linux ha raccontato che la sua simpatia per i pinguini viene anche dal fatto che uno, allo zoo,...", rispostaVera: "gli diede un morso", balleCasa: ["gli rubò il panino", "gli si addormentò addosso", "gli starnutì in faccia"], cat: "invenzioni" },
  { domanda: "In Gran Bretagna il primo Walkman della Sony arrivò nei negozi con un altro nome, che significava...", rispostaVera: "«clandestino»", balleCasa: ["«canterino»", "«vagabondo»", "«orecchione»"], cat: "invenzioni" },
  { domanda: "Instagram è nato da un'app precedente di Kevin Systrom, che aveva un nome ispirato...", rispostaVera: "al whisky che gli piaceva", balleCasa: ["al cane della sorella", "alla pizzeria sotto casa", "al suo prof di liceo"], cat: "invenzioni" },
  { domanda: "Il programma di messaggi da ufficio Slack nacque come chat interna di un gruppo che stava creando...", rispostaVera: "un videogioco, poi fallito", balleCasa: ["un frigo parlante, mai uscito", "un sito di incontri per cani", "un motore per barche solari"], cat: "invenzioni" },
  { domanda: "Nel 2009 un Ig Nobel è andato a chi aveva brevettato un reggiseno che, in caso di emergenza, diventa...", rispostaVera: "due maschere antigas", balleCasa: ["una coppia di paracadute", "due borracce da viaggio", "un paio di salvagenti"], cat: "invenzioni" },
  { domanda: "Uno dei primi grandi successi di Nintendo tra i giocattoli, nel 1966, fu...", rispostaVera: "un braccio che si allunga", balleCasa: ["un cappello con l'elica", "una rana che fa i gargarismi", "un cane che conta fino a dieci"], cat: "invenzioni" },
  { domanda: "Nel 1999 negli Stati Uniti è stato brevettato un indumento pensato per gli uccellini di casa, cioè...", rispostaVera: "un pannolino con le bretelle", balleCasa: ["un impermeabile col cappuccio", "un pigiama con la cerniera", "un casco con i paraorecchie"], cat: "invenzioni" },
  { domanda: "Nel 1979 la Clairol lanciò uno shampoo che fu un fiasco: tra gli ingredienti che vantava in etichetta c'era...", rispostaVera: "lo yogurt", balleCasa: ["la maionese", "il brodo", "il cetriolo"], cat: "invenzioni" },
  // 📰 23 dic 2026, secondo blocco (stesso controllo).
  { domanda: "Il 30 luglio 2017, nella cittadina di Kupres, in Bosnia, più di 2.000 persone si radunarono per un record: erano tutte...", rispostaVera: "persone di nome Ivan", balleCasa: ["coppie di gemelli", "maestri di scuola", "persone coi baffi"], cat: "mondo" },
  { domanda: "Il turco Ilker Yilmaz nel 2004 a Istanbul è entrato nel Guinness arrivando a quasi 3 metri di distanza mentre spruzzava...", rispostaVera: "il latte da un occhio", balleCasa: ["l'acqua da un orecchio", "l'aranciata dal naso", "il tè tra due denti"], cat: "mondo" },
  { domanda: "Nel 2019 nella città tedesca di Lauchringen, per battere un primato, si radunarono più di 2.700 persone tutte travestite da...", rispostaVera: "Puffi", balleCasa: ["Teletubbies", "Minion", "Babbi Natale"], cat: "mondo" },
  { domanda: "L'inglese David Morgan è nel Guinness dei primati dal 2000 per la sua collezione di...", rispostaVera: "coni stradali", balleCasa: ["tombini di ghisa", "cassette della posta", "semafori usati"], cat: "mondo" },
  { domanda: "A Peaks Island, nel Maine, Nancy Hoffman ha aperto un museo, finito nel Guinness nel 2012, dedicato soltanto...", rispostaVera: "alle foderine degli ombrelli", balleCasa: ["ai tappi delle penne biro", "ai lacci delle scarpe spaiati", "alle etichette dei cuscini"], cat: "mondo" },
  { domanda: "Il dermatologo americano Manfred Rothstein è nel Guinness perché nel suo studio, in North Carolina, conserva centinaia di...", rispostaVera: "grattaschiena", balleCasa: ["spazzolini", "cerotti d'epoca", "spugne da bagno"], cat: "mondo" },
  { domanda: "Nel 2012 in Florida è entrata nel Guinness Happie, che ha percorso 36 metri sullo skateboard. Happie è...", rispostaVera: "una capra", balleCasa: ["una gallina", "una tartaruga", "un maialino"], cat: "mondo" },
  { domanda: "Nel 2011, a Milano, l'inglese Edd China ha stabilito un record di velocità, quasi 70 all'ora, guidando...", rispostaVera: "un bagno con water e vasca", balleCasa: ["una cucina con forno e frigo", "un pollaio con nido e galline", "un orto con zappa e pomodori"], cat: "mondo" },
  { domanda: "Nel 2020, vicino a York, l'inglese Andy Jennings ha stabilito il record di velocità a bordo di...", rispostaVera: "un bidone della spazzatura", balleCasa: ["un carrello della spesa", "una vasca da bagno", "un passeggino gigante"], cat: "mondo" },
  { domanda: "Nel 2025, in Oregon, Gary Kristensen ha stabilito un record navigando per più di 90 chilometri dentro...", rispostaVera: "una zucca gigante svuotata", balleCasa: ["una botte di vino tagliata", "un frigorifero senza porta", "un pianoforte impermeabile"], cat: "mondo" },
  { domanda: "La collezione del Museo della Senape, nel Wisconsin, cominciò nel 1986 perché il futuro fondatore voleva consolarsi...", rispostaVera: "della sconfitta della sua squadra", balleCasa: ["della bocciatura all'esame di guida", "del no della ragazza al matrimonio", "del furto della sua bicicletta"], cat: "mondo" },
  { domanda: "A Southport, in Inghilterra, c'è un museo che espone con orgoglio quelli appartenuti al principe Carlo e a Brian May: sono...", rispostaVera: "dei tosaerba", balleCasa: ["dei bollitori", "degli spazzolini", "delle cravatte"], cat: "mondo" },
  { domanda: "A Cottonwood, nell'Idaho, nel 2003 aprì un piccolo albergo dove si dormiva dentro...", rispostaVera: "un cane beagle gigante", balleCasa: ["una patata di cemento", "uno stivale da cowboy", "una caffettiera enorme"], cat: "mondo" },
  { domanda: "A Ottensheim, in Austria, c'è un albergo dove si paga quello che si vuole e le camere sono...", rispostaVera: "grossi tubi di cemento per le fogne", balleCasa: ["vecchie cabine della funivia", "botti di birra in cantina", "silos del grano dipinti"], cat: "mondo" },
  { domanda: "In Giappone c'è una catena di alberghi dove, in alcune sedi, alla reception ti accolgono...", rispostaVera: "dei dinosauri robot", balleCasa: ["dei pinguini robot", "dei lottatori di sumo robot", "delle giraffe robot"], cat: "invenzioni" },
  { domanda: "Nella città di Enterprise, in Alabama, dal 1919 c'è un monumento in onore di...", rispostaVera: "un insetto che rovina il cotone", balleCasa: ["un mulo che tirò il primo treno", "un cane che spense un incendio", "un maiale che scoprì il petrolio"], cat: "mondo" },
  { domanda: "A Novosibirsk, in Russia, davanti a un istituto di ricerca c'è la statua di un topo con gli occhiali che...", rispostaVera: "lavora a maglia il DNA", balleCasa: ["suona il violoncello", "guarda in un telescopio", "mescola una minestra"], cat: "mondo" },
  { domanda: "A Reykjavík c'è un monumento al «burocrate ignoto»: un uomo in giacca con la valigetta che al posto della testa ha...", rispostaVera: "un enorme blocco di pietra", balleCasa: ["una pila di vecchi timbri", "un grande orologio fermo", "una cassettiera di ferro"], cat: "mondo" },
  { domanda: "Nel 1985 in Giappone i tifosi di baseball in festa buttarono in un fiume di Osaka, dove rimase per 24 anni...", rispostaVera: "la statua del colonnello di KFC", balleCasa: ["l'allenatore di cartone gigante", "il distributore di bibite", "la campana dello stadio"], cat: "spettacolo" },
  { domanda: "A Ramsbottom, in Inghilterra, c'è un campionato dove si lanciano sanguinacci per far cadere da un ripiano alto...", rispostaVera: "dei tortini dello Yorkshire", balleCasa: ["delle forme di formaggio Cheddar", "dei panini al cetriolo inglesi", "delle torte di mele della nonna"], cat: "mondo" },
  { domanda: "In Corea del Sud, a Seul, si fa ogni anno una gara seguita dal pubblico in cui vince chi per 90 minuti riesce meglio a...", rispostaVera: "non fare assolutamente niente", balleCasa: ["tenere in equilibrio un libro", "non ridere davanti ai comici", "sbucciare una sola mela"], cat: "mondo" },
  { domanda: "Nel villaggio giapponese di Tsumagoi, una volta l'anno i mariti vanno in mezzo a un campo di cavoli per...", rispostaVera: "urlare il loro amore alla moglie", balleCasa: ["chiedere scusa alla suocera", "confessare quanto russano", "promettere di lavare i piatti"], cat: "mondo" },
  { domanda: "Nel 1950 in Germania, per farsi pubblicità, un circo fece salire sulla monorotaia sospesa di Wuppertal...", rispostaVera: "un elefante, che saltò nel fiume", balleCasa: ["una giraffa, che ruppe il tetto", "un orso, che tirò il freno", "un leone, che si addormentò"], cat: "storia" },
  { domanda: "All'aeroporto di Gisborne, in Nuova Zelanda, i piloti devono fare attenzione perché la pista è attraversata da...", rispostaVera: "una linea ferroviaria", balleCasa: ["un campo da golf", "un piccolo torrente", "un sentiero per pecore"], cat: "mondo" },
  { domanda: "Nel 1946, sull'isola sperduta di Tristan da Cunha, stamparono dei bollini per la posta col valore indicato anche in...", rispostaVera: "patate", balleCasa: ["aragoste", "uova", "candele"], cat: "mondo" },
  { domanda: "Negli anni '70 il piccolo regno del Bhutan, in Asia, emise francobolli speciali che si potevano...", rispostaVera: "suonare sul giradischi", balleCasa: ["mangiare come biscotti", "piantare in un vaso", "leggere solo al buio"], cat: "invenzioni" },
  { domanda: "All'ufficio postale di Hoolehua, alle Hawaii, si può spedire a un amico, senza scatola né busta...", rispostaVera: "una noce di cocco", balleCasa: ["un ananas maturo", "un casco di banane", "una tavola da surf"], cat: "mondo" },
  { domanda: "Nello Stato di Vanuatu, nell'Oceano Pacifico, c'è un ufficio postale dove per imbucare una cartolina bisogna...", rispostaVera: "nuotare sott'acqua", balleCasa: ["scalare una palma", "entrare in una grotta", "remare fino a un vulcano"], cat: "mondo" },
  { domanda: "Sull'isoletta di Märket il confine tra Svezia e Finlandia fa un assurdo zigzag perché nell'Ottocento...", rispostaVera: "il faro fu costruito dal lato sbagliato", balleCasa: ["un cartografo starnutì sulla mappa", "due pescatori se la giocarono a carte", "un masso fu spostato da una tempesta"], cat: "mondo" },
  { domanda: "Per decenni Canada e Danimarca si contesero un isolotto ghiacciato, e alcune delle loro spedizioni vi lasciarono...", rispostaVera: "una bottiglia di liquore", balleCasa: ["un barattolo di aringhe", "una scatola di biscotti", "un paio di calzettoni"], cat: "storia" },
  { domanda: "A Tokyo nel 2015 è nato un servizio che manda negli uffici un bel ragazzo, il cui compito principale è...", rispostaVera: "asciugare le lacrime agli impiegati", balleCasa: ["massaggiare i piedi agli impiegati", "riordinare la scrivania al capo", "cantare la ninna nanna ai colleghi"], cat: "mondo" },
  { domanda: "Per più di vent'anni la città di Christchurch, in Nuova Zelanda, ha pagato uno stipendio al suo...", rispostaVera: "mago ufficiale", balleCasa: ["pirata ufficiale", "giullare ufficiale", "fantasma ufficiale"], cat: "mondo" },
  { domanda: "Nel 2019 le Isole Faroe hanno fatto una cosa insolita con i loro posti più belli: li hanno...", rispostaVera: "chiusi per manutenzione", balleCasa: ["affittati a un solo turista", "ridipinti di colori vivaci", "vietati a chi porta il rosso"], cat: "mondo" },
  { domanda: "In una provincia delle Ande, in Perù, ogni 25 dicembre molti abitanti chiudono le liti dell'anno in un modo diretto:...", rispostaVera: "prendendosi a pugni in pubblico", balleCasa: ["tirandosi addosso le patate", "sfidandosi a chi balla di più", "scambiandosi i vestiti di casa"], cat: "mondo" },
  { domanda: "Nel 2016 la Svezia attivò un numero di telefono: chiamandolo da qualsiasi parte del mondo ti rispondeva...", rispostaVera: "uno svedese a caso", balleCasa: ["il verso di un'alce", "il rumore di un bosco", "un coro di Babbi Natale"], cat: "mondo" },
  { domanda: "La piccola isola di Niue, nel Pacifico, nel 2001 coniò vere monete con valore legale che raffiguravano...", rispostaVera: "Pikachu e altri Pokémon", balleCasa: ["Homer e i suoi figli", "Barbie e le sue amiche", "Lupin e la sua banda"], cat: "mondo" },
  { domanda: "In Niger, tra i nomadi Wodaabe, c'è una grande festa in cui le donne fanno da giuria...", rispostaVera: "a un concorso di bellezza per uomini", balleCasa: ["a una corsa di cammelli tra fratelli", "a una gara di poesia tra pastori", "a una prova di cucina tra scapoli"], cat: "mondo" },
  { domanda: "In Sudafrica i proprietari di una fattoria avevano ricavato, dentro il tronco di un enorme baobab...", rispostaVera: "un bar con tanto di cantina", balleCasa: ["un ufficio postale con lo sportello", "una cappella con tanto di altare", "una scuola con tanto di lavagna"], cat: "mondo" },
  { domanda: "Nel 1959 le Poste americane fecero un esperimento e spedirono 3.000 lettere dentro...", rispostaVera: "un missile sparato da un sottomarino", balleCasa: ["un siluro lanciato sotto il ghiaccio", "una palla di cannone di una fortezza", "un pallone gigante sopra il deserto"], cat: "invenzioni" },
  { domanda: "Nel 2021 in Nuova Zelanda il concorso «Uccello dell'anno» è stato vinto a sorpresa da...", rispostaVera: "un pipistrello", balleCasa: ["un delfino", "un'anguilla", "una lucertola"], cat: "mondo" },
  { domanda: "Ad Alliance, in Nebraska, un uomo ha costruito nel 1987 una copia di Stonehenge usando al posto delle pietre...", rispostaVera: "vecchie automobili", balleCasa: ["balle di fieno", "frigoriferi rotti", "cabine telefoniche"], cat: "mondo" },
  { domanda: "Il 1° aprile 1962 la tv svedese, allora in bianco e nero, spiegò che per vedere i colori bastava mettere sullo schermo...", rispostaVera: "una calza di nylon", balleCasa: ["un foglio di cellophane", "una fetta di anguria", "un vetro di bottiglia"], cat: "storia" },
  { domanda: "Il 1° aprile 1976 un astronomo disse alla radio della BBC che, per un raro allineamento di pianeti, alle 9:47 in punto gli ascoltatori avrebbero potuto...", rispostaVera: "galleggiare in aria con un salto", balleCasa: ["sentire il ronzio di Giove nelle orecchie", "crescere di un dito con uno starnuto", "vedere al buio con un occhio solo"], cat: "storia" },
  { domanda: "Il 1° aprile 1980 la BBC annunciò per radio che il Big Ben, il famoso orologio della torre di Londra, sarebbe presto diventato...", rispostaVera: "un orologio digitale", balleCasa: ["una meridiana solare", "una clessidra gigante", "un cucù con l'uccellino"], cat: "storia" },
  { domanda: "Nel 1910 la scrittrice Virginia Woolf e alcuni amici riuscirono a farsi mostrare l'ammiraglia della flotta inglese fingendosi...", rispostaVera: "principi venuti dall'Abissinia", balleCasa: ["ispettori mandati dal Vaticano", "astronomi arrivati dal Giappone", "pompieri in gita dalla Norvegia"], cat: "storia" },
  { domanda: "Nel 1749 a Londra un teatro si riempì perché un annuncio sul giornale prometteva un artista che, davanti a tutti, sarebbe...", rispostaVera: "entrato in una bottiglia di vino", balleCasa: ["sparito dentro un cappello", "uscito da un uovo di struzzo", "passato dal buco di una serratura"], cat: "storia" },
  { domanda: "Nel 1810 a Londra un burlone, con migliaia di lettere, fece arrivare in un solo giorno a casa di una signora...", rispostaVera: "spazzacamini e fornitori a centinaia", balleCasa: ["cantanti lirici e orchestrali a dozzine", "finti mariti e pretendenti a frotte", "pecore e pastori in gran numero"], cat: "storia" },
  { domanda: "Lo storico Svetonio racconta che l'imperatore Domiziano, all'inizio del regno, passava ore chiuso da solo a...", rispostaVera: "infilzare mosche con uno stilo", balleCasa: ["contare i fagioli con le dita", "fare smorfie davanti allo specchio", "piegare barchette di papiro"], cat: "storia" },
  { domanda: "Plinio il Vecchio racconta che la nobildonna romana Antonia era così affezionata a una murena della sua vasca che le mise...", rispostaVera: "un paio di orecchini", balleCasa: ["un paio di braccialetti", "un mantello di seta", "una coroncina di fiori"], cat: "storia" },
  { domanda: "Nel 1909 l'aviatore inglese Moore-Brabazon, per scherzare su un vecchio modo di dire, portò in volo sul suo aereo...", rispostaVera: "un maialino in un cestino", balleCasa: ["un asino legato sull'ala", "un tacchino con gli occhiali", "una mucca in un sacco di tela"], cat: "storia" },
  { domanda: "Nell'Inghilterra degli anni 1860 molte signore, per imitare la bella principessa Alessandra, presero la moda di...", rispostaVera: "camminare zoppicando", balleCasa: ["parlare con la erre moscia", "ridere coprendosi un occhio", "salutare con la mano sinistra"], cat: "storia" },
  { domanda: "Nel 1726 in Inghilterra una contadina, Mary Toft, ingannò perfino un chirurgo del re facendo credere di partorire...", rispostaVera: "dei conigli", balleCasa: ["dei gattini", "delle uova", "delle rane"], cat: "storia" },
  { domanda: "L'esploratrice Mary Kingsley, caduta in Africa in una trappola piena di punte aguzze, si salvò grazie...", rispostaVera: "alla sua gonna pesante", balleCasa: ["al suo ombrellino di ferro", "ai suoi stivali di gomma", "al suo cappello di sughero"], cat: "storia" },
  { domanda: "Nell'Inghilterra di mille anni fa molti villaggi e mulini pagavano l'affitto ai signori del posto con...", rispostaVera: "migliaia di anguille", balleCasa: ["migliaia di lumache", "migliaia di castagne", "migliaia di candele"], cat: "storia" },
  { domanda: "Un elenco telefonico americano del 1878, tra i primissimi, consigliava di chiudere le chiamate dicendo, invece di «arrivederci»...", rispostaVera: "«è tutto»", balleCasa: ["«passo»", "«ossequi»", "«ho finito»"], cat: "storia" },
  { domanda: "Nel 1917 il giornalista americano Mencken inventò per scherzo la storia di un oggetto, poi citata come vera per anni: era...", rispostaVera: "la vasca da bagno", balleCasa: ["la forchetta", "lo spazzolino", "il cuscino"], cat: "storia" },
  { domanda: "Nel 1869 negli USA un «gigante di pietra» faceva il pienone di curiosi. Il celebre impresario Barnum, che non riuscì a comprarlo...", rispostaVera: "ne fece una copia e la disse vera", balleCasa: ["lo fece rubare di notte dai suoi", "giurò che era suo zio pietrificato", "pagò un pastore per maledirlo"], cat: "storia" },
  { domanda: "Nel 1898 Harrods, a Londra, installò la sua prima scala mobile; in cima un commesso aspettava i clienti più scossi con...", rispostaVera: "un bicchierino di brandy", balleCasa: ["una coperta di lana calda", "una sedia a rotelle", "un sacchetto di caramelle"], cat: "storia" },
  { domanda: "Nel 1778 in Francia alcune dame alla moda, con i capelli altissimi e incipriati, ci piazzavano in cima...", rispostaVera: "un modellino di nave", balleCasa: ["un nido con uova vere", "un piccolo cannone", "una torta di zucchero"], cat: "storia" },
  { domanda: "Verso il 1898 il ricco naturalista Walter Rothschild arrivò a Buckingham Palace con una carrozza trainata da...", rispostaVera: "zebre", balleCasa: ["cervi", "struzzi", "cammelli"], cat: "storia" },
  { domanda: "Nel 2010 in Antartide, sotto la baracca della spedizione di Shackleton del 1908, tirarono fuori dal ghiaccio...", rispostaVera: "casse piene di whisky", balleCasa: ["un pianoforte a coda", "forme intere di formaggio", "bauli di cappelli a cilindro"], cat: "storia" },
  { domanda: "Nel 1843 il grande ingegnere inglese Brunel, facendo un gioco di prestigio ai figli, finì per ritrovarsi con...", rispostaVera: "una moneta nei polmoni", balleCasa: ["un ditale su per il naso", "una carta nella gola", "una colomba tra i capelli"], cat: "storia" },
  { domanda: "Nel 1874 il giornale New York Herald gettò la città nel panico con una notizia tutta inventata: diceva che...", rispostaVera: "le belve dello zoo erano scappate", balleCasa: ["i pirati avevano occupato il porto", "un vulcano si era aperto in centro", "una balena stava risalendo il fiume"], cat: "storia" },
  { domanda: "Nel 1961 le Poste italiane ritirarono il famoso francobollo «Gronchi rosa» perché sopra c'era stampato...", rispostaVera: "il Perù coi confini sbagliati", balleCasa: ["il presidente senza cravatta", "un aereo con una sola ala", "Colombo con gli occhiali"], cat: "italia" },
  { domanda: "Nel 1959 il compositore americano John Cage vinse 5 milioni di lire a «Lascia o raddoppia?» rispondendo a domande sui...", rispostaVera: "funghi", balleCasa: ["treni", "francobolli", "formaggi"], cat: "italia" },
  { domanda: "Negli anni Venti il poeta D'Annunzio scrisse al fondatore della Fiat per spiegargli che, secondo lui, l'automobile era...", rispostaVera: "una creatura femminile", balleCasa: ["una creatura da stalla", "una divinità greca", "una poesia a motore"], cat: "italia" },
  { domanda: "Il «Corriere dei Piccoli», dal 1908, pubblicava i fumetti americani ma al posto delle nuvolette ci metteva...", rispostaVera: "filastrocche in rima", balleCasa: ["spiegazioni in latino", "spartiti da cantare", "domande per i genitori"], cat: "italia" },
  { domanda: "Nel 1955 la Ford chiese a una famosa poetessa un nome per la sua nuova auto, e lei propose seriamente...", rispostaVera: "«Tartaruga Utopica»", balleCasa: ["«Fenicottero Cortese»", "«Armadillo Volante»", "«Prugna Trionfale»"], cat: "invenzioni" },
  { domanda: "Nel 2009 le vendite del succo Tropicana crollarono in poche settimane, e l'azienda dovette fare marcia indietro: aveva tolto dalla confezione...", rispostaVera: "l'arancia con la cannuccia", balleCasa: ["il contadino col cappello", "la scimmietta col bicchiere", "il sole con gli occhiali"], cat: "invenzioni" },
  { domanda: "Nel 1992, in Gran Bretagna, chi spendeva almeno 100 sterline in elettrodomestici Hoover riceveva in regalo...", rispostaVera: "due voli per l'America", balleCasa: ["un pony da giardino", "un mese di spesa gratis", "una roulotte di seconda mano"], cat: "invenzioni" },
  { domanda: "Dal 1997, quando un'onda rovesciò in mare un container, sulle spiagge della Cornovaglia continuano ad arrivare...", rispostaVera: "pezzi di Lego", balleCasa: ["nanetti da giardino", "tasti di pianoforte", "dentiere finte"], cat: "invenzioni" },
  { domanda: "Nell'Inghilterra vittoriana si vendevano apposta tazze da tè con dentro...", rispostaVera: "un ripiano salva-baffi", balleCasa: ["un fischietto per la cameriera", "uno specchio sul fondo", "un cucchiaino attaccato"], cat: "invenzioni" },
  { domanda: "Tra gli antenati dell'IBM, il colosso dei computer, c'era un'azienda che fabbricava anche...", rispostaVera: "affettatrici per il formaggio", balleCasa: ["trappole per le talpe", "ombrelli per carrozze", "stufe per i pollai"], cat: "invenzioni" },
  { domanda: "L'omino Michelin ha uno strano nome latino perché nel suo manifesto del 1898, pieno di chiodi e vetri rotti, stava facendo...", rispostaVera: "un brindisi", balleCasa: ["un inchino", "una pernacchia", "una capriola"], cat: "invenzioni" },
  { domanda: "Il 1° aprile 1996 la catena Taco Bell annunciò sui giornali di aver comprato...", rispostaVera: "la Campana della Libertà", balleCasa: ["la Statua della Libertà", "il ponte di Brooklyn", "il monte Rushmore"], cat: "invenzioni" },
  { domanda: "Il 1° aprile 1998 Burger King pubblicizzò un nuovo panino pensato apposta per...", rispostaVera: "i mancini", balleCasa: ["i vegetariani", "i cani", "i dentisti"], cat: "invenzioni" },
  { domanda: "Nel 1962 la Avis, autonoleggio in crisi, si risollevò con una pubblicità che ammetteva con orgoglio di essere...", rispostaVera: "solo la numero due", balleCasa: ["solo la più cara", "solo la più brutta", "solo la numero sette"], cat: "invenzioni" },
  { domanda: "Nel 2007 la Cadbury rilanciò il suo cioccolato con uno spot in cui non si vedeva nessuno mangiarlo, ma c'era...", rispostaVera: "un gorilla che suona la batteria", balleCasa: ["un bradipo che stira le camicie", "un pinguino che guida un taxi", "un cammello che gioca a golf"], cat: "invenzioni" },
  { domanda: "In Metal Gear Solid 3 il vecchissimo cecchino The End si può battere senza sparare un colpo: basta salvare e...", rispostaVera: "lasciar passare una settimana vera", balleCasa: ["riprendere a giocare a mezzanotte", "staccare il joystick per un minuto", "azzerare del tutto il volume"], cat: "spettacolo" },
  { domanda: "Nell'ultimo livello di Doom II, nascosta dentro il mostro finale, i giocatori curiosi hanno trovato...", rispostaVera: "la testa di uno degli autori del gioco", balleCasa: ["la voce del figlio di un grafico", "la foto di nozze di un disegnatore", "l'automobile del capo dello studio"], cat: "spettacolo" },
  { domanda: "In Australia un episodio di Peppa Pig è stato tolto dalla TV perché insegnava ai bambini che...", rispostaVera: "i ragni non fanno paura", balleCasa: ["i serpenti amano le coccole", "le meduse si possono toccare", "i coccodrilli non mordono"], cat: "spettacolo" },
  { domanda: "Nel 2014 la band americana Vulfpeck, per pagarsi un tour gratis per i fan, pubblicò su Spotify un album...", rispostaVera: "fatto solo di silenzio", balleCasa: ["fatto solo di applausi", "fatto solo di miagolii", "fatto solo di russate"], cat: "spettacolo" },
  { domanda: "Nel 2013 i Metallica suonarono in Antartide: per rispettare l'ambiente, il pubblico...", rispostaVera: "li ascoltò solo in cuffia", balleCasa: ["li guardò da una nave", "cantò solo sottovoce", "stette seduto sulla paglia"], cat: "spettacolo" },
  { domanda: "Nel 1997 i Flaming Lips pubblicarono «Zaireeka», un album che, per sentirlo completo, va...", rispostaVera: "suonato su quattro stereo insieme", balleCasa: ["ascoltato in tre stanze diverse", "fatto girare due volte al contrario", "suonato in cinque automobili in fila"], cat: "spettacolo" },
  { domanda: "Nel parco olandese Efteling, dal 1959, ci sono buffi cestini a forma di personaggio che...", rispostaVera: "chiedono a voce alta la carta", balleCasa: ["risputano la plastica con sdegno", "pesano i rifiuti e li criticano", "fanno il solletico a chi passa"], cat: "spettacolo" },
  { domanda: "In Inghilterra, ogni anno, c'è un mondiale di lotta in cui i concorrenti si azzuffano dentro...", rispostaVera: "una vasca di sugo d'arrosto", balleCasa: ["una vasca di budino alla vaniglia", "una vasca di purè di patate", "una vasca di fagioli al pomodoro"], cat: "spettacolo" },
  { domanda: "Nel videogioco Mortal Kombat II, dopo certi colpi ben assestati, in un angolo dello schermo spunta...", rispostaVera: "la faccia del tecnico del suono", balleCasa: ["la faccia del figlio del capo", "la mano di un disegnatore", "la nonna di un programmatore"], cat: "spettacolo" },
  { domanda: "Nel 2013, all'ultimo minuto di una partita in Brasile, il massaggiatore dell'Aparecidense...", rispostaVera: "entrò in campo e salvò un gol", balleCasa: ["entrò in campo e rubò il pallone", "si finse ferito in mezzo all'area", "fischiò la fine col suo fischietto"], cat: "spettacolo" },
  { domanda: "Nel 2009 il parco inglese Thorpe Park, nei giorni più caldi, chiese a chi saliva sulle montagne russe di non...", rispostaVera: "alzare le braccia, per la puzza", balleCasa: ["levarsi le scarpe, per la puzza", "bere le bibite, per gli schizzi", "portare parrucche, per la colla"], cat: "spettacolo" },
  { domanda: "Nel 2020 il parco giapponese Fuji-Q chiese a chi saliva sulle montagne russe di...", rispostaVera: "urlare solo dentro il proprio cuore", balleCasa: ["fare un inchino a ogni curva", "cantare piano l'inno del parco", "tenere in bocca una caramella"], cat: "spettacolo" },
  { domanda: "Per far sembrare piccoli i Teletubbies, sul loro prato furono messi...", rispostaVera: "dei conigli giganti veri", balleCasa: ["dei gatti giganti veri", "delle tartarughe giganti vere", "dei polli giganti veri"], cat: "spettacolo" },
  { domanda: "Nel 2015 il quartiere di Shinjuku, a Tokyo, ha consegnato ufficialmente a Godzilla...", rispostaVera: "un certificato di residenza", balleCasa: ["una patente di guida speciale", "un abbonamento della metro", "la tessera dei vigili del fuoco"], cat: "spettacolo" },
  { domanda: "Per «Interstellar» il regista Christopher Nolan fece piantare un enorme campo di mais vero e alla fine...", rispostaVera: "lo vendette, guadagnandoci pure", balleCasa: ["lo regalò, tenendosi solo la paglia", "ne fece popcorn, offerto alla prima", "ne ricavò un labirinto a pagamento"], cat: "spettacolo" },
  { domanda: "In «L'Impero colpisce ancora», fra gli asteroidi che sfrecciano nello spazio ci sono anche...", rispostaVera: "delle patate vere", balleCasa: ["delle noci col guscio", "delle polpette fritte", "delle castagne arrosto"], cat: "spettacolo" },
  { domanda: "A Disneyland, in California, quando il parco chiude la sera entrano in azione...", rispostaVera: "decine di gatti a caccia di topi", balleCasa: ["squadre di furetti contro gli scoiattoli", "cani addestrati a trovare telefoni", "gruppi di capre che brucano le aiuole"], cat: "spettacolo" },
  { domanda: "Nel 2016 l'astronauta Scott Kelly, sulla Stazione Spaziale, si mise a inseguire un collega indossando...", rispostaVera: "un costume da gorilla", balleCasa: ["una maschera da alieno", "un lenzuolo da fantasma", "una pinna da squalo"], cat: "scienza" },
  { domanda: "Per creare numeri casuali che proteggono i siti, l'azienda informatica Cloudflare filma...", rispostaVera: "un muro pieno di lampade lava", balleCasa: ["un acquario pieno di pesci rossi", "una stanza piena di criceti", "un tavolo pieno di dadi rotanti"], cat: "scienza" },
  { domanda: "Nel 2017 un Ig Nobel è andato a uno studio secondo cui, per russare di meno, fa bene...", rispostaVera: "suonare il didgeridoo", balleCasa: ["suonare la cornamusa", "suonare il flauto col naso", "suonare il trombone da sdraiati"], cat: "scienza" },
  { domanda: "Nel 2018 un Ig Nobel è andato a due medici: secondo loro le montagne russe possono aiutare a...", rispostaVera: "espellere i calcoli renali", balleCasa: ["far passare il singhiozzo", "stappare le orecchie chiuse", "raddrizzare la schiena storta"], cat: "scienza" },
  { domanda: "Nel 2015 un Ig Nobel per la chimica è andato a chi aveva scoperto come...", rispostaVera: "far tornare un po' crudo un uovo sodo", balleCasa: ["far restare fredda la pasta nel forno", "rimettere il latte nel formaggio fresco", "ridare le bollicine alle bibite sgasate"], cat: "scienza" },
  { domanda: "Nel 2005 un Ig Nobel è andato a due studiosi che hanno calcolato con che forza i pinguini...", rispostaVera: "sparano fuori la cacca", balleCasa: ["sbattono le ali sott'acqua", "starnutiscono il sale marino", "spaccano il ghiaccio col becco"], cat: "scienza" },
  { domanda: "Nel 2007 un Ig Nobel ha premiato la scoperta che i ratti a volte non distinguono giapponese e olandese se...", rispostaVera: "li sentono parlati al contrario", balleCasa: ["li sentono cantati da un coro", "li sentono sussurrati piano", "li sentono in sottofondo alla TV"], cat: "scienza" },
  { domanda: "Nel 2008 un Ig Nobel per l'archeologia ha mostrato che a mescolare gli strati di uno scavo può bastare...", rispostaVera: "un solo armadillo", balleCasa: ["un solo fenicottero", "una sola gallina", "un solo tacchino"], cat: "scienza" },
  { domanda: "Per scaramanzia, la sera prima di partire per lo spazio, i cosmonauti a Baikonur...", rispostaVera: "guardano sempre lo stesso film", balleCasa: ["mangiano sempre la stessa zuppa", "giocano sempre la stessa partita", "raccontano sempre la stessa barzelletta"], cat: "scienza" },
  { domanda: "Per anni i cosmonauti russi hanno avuto nel kit, in caso di atterraggio in mezzo ai boschi,...", rispostaVera: "una pistola a tre canne", balleCasa: ["una balestra a tre frecce", "una trombetta a tre toni", "una slitta a tre posti"], cat: "scienza" },
  { domanda: "Negli USA, per capire quanto è grave il danno di un uragano, c'è chi controlla...", rispostaVera: "se sono aperti i ristoranti di waffle", balleCasa: ["se i gatti sono tornati nelle case", "se passa ancora il camion dei gelati", "se i parrucchieri stanno lavorando"], cat: "scienza" },
  { domanda: "Nel 2009 un Ig Nobel è andato a chi ha ridotto del 90% i rifiuti di cucina grazie a batteri scovati...", rispostaVera: "nella cacca dei panda", balleCasa: ["nella saliva dei lama", "nella bava delle lumache", "nel sudore dei maiali"], cat: "scienza" },
  { domanda: "Per tenere i cervi lontani dai binari, in Giappone alcuni ricercatori hanno fatto fare ai treni...", rispostaVera: "versi di cervo e latrati di cane", balleCasa: ["ruggiti di tigre e ululati di lupo", "strilli di aquila e soffi di gatto", "colpi di tosse e fischi di pastore"], cat: "animali" },
  { domanda: "Nel 2008 il polpo Otto, in un acquario in Germania, mandò in tilt la corrente perché...", rispostaVera: "spruzzava acqua sul faretto", balleCasa: ["staccava le spine dal muro", "rosicchiava i fili elettrici", "batteva sassi sul quadro"], cat: "animali" },
  { domanda: "Negli Stati Uniti alcuni tecnici del gas scoprivano le perdite nei tubi seguendo...", rispostaVera: "gli avvoltoi che ci volavano sopra", balleCasa: ["le api che ci ronzavano attorno", "le capre che ci dormivano sopra", "le rane che ci saltellavano sopra"], cat: "animali" },
  { domanda: "Negli anni '80 un'azienda americana proponeva agli allevatori, per far litigare meno le galline, di mettere loro...", rispostaVera: "delle lenti a contatto rosse", balleCasa: ["dei tappi per le orecchie verdi", "delle parrucche da signora blu", "dei guantini imbottiti gialli"], cat: "animali" },
  { domanda: "Nel 2018 al parco francese Puy du Fou dei corvi addestrati ricevevano un premio ogni volta che...", rispostaVera: "raccoglievano un mozzicone", balleCasa: ["salutavano un visitatore", "ritrovavano un biglietto", "scacciavano un piccione"], cat: "animali" },
  { domanda: "In un santuario dello Zambia una femmina di scimpanzé lanciò una moda, copiata dal gruppo: girare con...", rispostaVera: "un filo d'erba nell'orecchio", balleCasa: ["una buccia di banana in testa", "un sasso sotto l'ascella", "un bastoncino fra le labbra"], cat: "animali" },
  { domanda: "Nel 2019 a Wellington, in Nuova Zelanda, la polizia dovette cacciare da un chiosco di sushi...", rispostaVera: "una coppia di pinguini", balleCasa: ["una famiglia di opossum", "un branco di paperelle", "due giovani foche"], cat: "animali" },
  { domanda: "Le quattro cifre stampate sui vecchi gettoni del telefono, per esempio 7607, indicavano...", rispostaVera: "l'anno e il mese di produzione", balleCasa: ["il prefisso della città di vendita", "il numero di telefonate pagate", "la cabina a cui erano destinati"], cat: "italia" },
  { domanda: "Al Campionato mondiale di nascondino, nato a Bergamo nel 2010, la squadra che vince si porta a casa...", rispostaVera: "la Foglia di Fico d'Oro", balleCasa: ["la Tenda Invisibile d'Argento", "il Cespuglio di Cristallo", "l'Armadio di Bronzo"], cat: "italia" },
  { domanda: "Lo scooter Lambretta, rivale della Vespa, deve il suo nome...", rispostaVera: "al fiume che scorreva vicino alla fabbrica", balleCasa: ["alla figlia più piccola del fondatore", "a un ballo di moda nelle balere di Milano", "al cane da guardia dello stabilimento"], cat: "italia" },
  { domanda: "La Linea, l'omino brontolone disegnato con un solo tratto, nacque nel 1969 a Carosello per fare pubblicità a...", rispostaVera: "delle pentole", balleCasa: ["delle penne", "dei materassi", "delle calze"], cat: "italia" },
  { domanda: "A Gubbio chi fa tre giri di corsa attorno alla Fontana del Bargello, e si fa schizzare con l'acqua, si guadagna...", rispostaVera: "la patente da matto", balleCasa: ["il diploma di asino", "la tessera da gufo", "il titolo di scemo"], cat: "italia" },
  { domanda: "In Sicilia, vicino a Enna, tutto intorno al lago naturale di Pergusa è stato costruito...", rispostaVera: "un circuito per le corse d'auto", balleCasa: ["un muro per tenere fuori le capre", "un trenino per i pescatori", "un campo da golf a 40 buche"], cat: "italia" },
  { domanda: "A Trieste, nel tratto più ripido, il vecchio tram di Opicina va in salita...", rispostaVera: "spinto da un carrello tirato da un cavo", balleCasa: ["trainato da una squadra di facchini", "agganciato a una ruota ad acqua", "spinto da un motore d'aereo"], cat: "italia" },
  { domanda: "In provincia di Piacenza un allevatore ha aperto un museo che vende tazze e piatti fatti impastando l'argilla con...", rispostaVera: "la cacca secca delle sue mucche", balleCasa: ["la crosta del suo formaggio", "il pelo caduto dei suoi cavalli", "la paglia masticata dalle capre"], cat: "italia" },
  { domanda: "A Castelnuovo Rangone, vicino a Modena, nella piazza principale c'è una statua di bronzo dedicata...", rispostaVera: "al maiale", balleCasa: ["al tortellino", "al facchino", "alla zanzara"], cat: "italia" },
  { domanda: "La bottiglietta del Campari Soda, disegnata nel 1932 dal futurista Depero, ha la forma di...", rispostaVera: "un calice capovolto", balleCasa: ["un razzo in partenza", "un campanile storto", "un birillo da bowling"], cat: "italia" },
  { domanda: "Al Festival di Sanremo del 1961 un giovane Adriano Celentano fece scandalo perché cantò...", rispostaVera: "voltando le spalle al pubblico", balleCasa: ["masticando una gomma americana", "sdraiato sul pianoforte", "con le mani infilate nelle scarpe"], cat: "italia" },
  { domanda: "Il condottiero Colleoni voleva una sua statua in piazza San Marco: Venezia accontentò a metà, mettendola...", rispostaVera: "davanti alla Scuola Grande di San Marco", balleCasa: ["dentro un caffè chiamato San Marco", "sopra la barca di nome San Marco", "in una calletta intitolata a San Marco"], cat: "italia" },
  { domanda: "In certe famiglie italiane, quando nasceva una bambina, per la sua futura dote si cominciava...", rispostaVera: "una serie di botti di aceto balsamico", balleCasa: ["una forma di formaggio gigante", "un prosciutto da aprire alle nozze", "un frutteto di soli meli cotogni"], cat: "invenzioni" },
  { domanda: "L'imperatore Augusto, d'inverno, per non prendere freddo si metteva addosso una pesante toga e...", rispostaVera: "ben quattro tuniche", balleCasa: ["ben due pellicce di lupo", "ben tre paia di brache", "ben cinque mantelli di lana"], cat: "storia" },
  { domanda: "Il paese di Le Piastre, sulle montagne di Pistoia, è famoso perché dal 1966 ospita il campionato italiano...", rispostaVera: "della bugia", balleCasa: ["dello sbadiglio", "del singhiozzo", "della pernacchia"], cat: "italia" },
  { domanda: "A Rocca Canterano, un paesino vicino a Roma, si tiene da decenni una sagra con una sfilata dedicata...", rispostaVera: "ai cornuti", balleCasa: ["agli stonati", "ai pelati", "ai ritardatari"], cat: "italia" },
  { domanda: "Quando il Grande Torino giocava fiacco, un capostazione tifoso, dagli spalti, scuoteva la squadra...", rispostaVera: "suonando la tromba", balleCasa: ["battendo due coperchi", "suonando un campanaccio", "sventolando un prosciutto"], cat: "italia" },
  { domanda: "Il Palermo gioca in rosa e nero dal 1907: nell'idea di un suo socio erano i colori...", rispostaVera: "del dolce e dell'amaro", balleCasa: ["del mattino e della notte", "del mare e dello scoglio", "del gelato e del caffè"], cat: "italia" },
  { domanda: "Nella Venezia antica certi condannati dovevano correre nudi, fra due ali di folla, da San Marco fino a Rialto e lì...", rispostaVera: "baciare la statua di un gobbo", balleCasa: ["baciare la coda di un leone di pietra", "abbracciare la statua di un doge", "inchinarsi a un pesce di marmo"], cat: "italia" },
  { domanda: "La celebre borsa di Gucci del 1947, nata quando i materiali scarseggiavano, ha il manico fatto di...", rispostaVera: "canna di bambù", balleCasa: ["corno di bue", "corda di nave", "legno di botte"], cat: "invenzioni" },
  { domanda: "Nell'Inghilterra del Settecento chi voleva fare bella figura a una festa senza spendere una fortuna poteva...", rispostaVera: "prendere un ananas in affitto", balleCasa: ["noleggiare un finto maggiordomo", "comprare un arrosto di cartone", "farsi prestare un pavone vivo"], cat: "mondo" },
  { domanda: "Sulla prima autostrada italiana, la Milano-Varese del 1924, i casellanti a ogni auto che passava dovevano...", rispostaVera: "fare il saluto militare", balleCasa: ["offrire un bicchiere d'acqua", "lucidare i fanali", "suonare una campanella"], cat: "italia" },
  { domanda: "Tra le migliaia di statue che decorano il Duomo di Milano, in mezzo a santi e martiri, ci sono anche...", rispostaVera: "dei pugili in guantoni", balleCasa: ["dei bagnini in ciabatte", "dei fornai col grembiule", "dei postini in bicicletta"], cat: "italia" },
  { domanda: "Agli inizi, nella ditta Panini di Modena, per mescolare bene le figurine prima di metterle nelle bustine si usava...", rispostaVera: "una pala da muratore", balleCasa: ["un forcone da fieno", "un ventilatore da stalla", "un cesto del bucato"], cat: "italia" },
  { domanda: "Nel 1924 Alfonsina Strada corse il Giro d'Italia insieme agli uomini: negli elenchi il suo nome comparve...", rispostaVera: "senza l'ultima lettera, come da uomo", balleCasa: ["preceduto dalla parola «signorina»", "sostituito da quello di suo marito", "scritto a matita, in fondo al foglio"], cat: "italia" },
  { domanda: "Nel quiz televisivo «Il Musichiere», per poter rispondere i due concorrenti dovevano scattare da...", rispostaVera: "sedie a dondolo e suonare una campanella", balleCasa: ["brandine e spegnere una candela", "vasche vuote e tirare una catena", "altalene e scoppiare un palloncino"], cat: "italia" },
  { domanda: "Prima di diventare famosa per le moto, la Ducati di Bologna fabbricava soprattutto...", rispostaVera: "componenti per le radio", balleCasa: ["tappi per le bottiglie", "pentole per le caserme", "bottoni per le divise"], cat: "italia" },
  { domanda: "Nella reggia di Nerone, la Domus Aurea, le sale da pranzo avevano soffitti d'avorio dai quali sugli ospiti...", rispostaVera: "si spruzzava profumo", balleCasa: ["si calavano salsicce", "si soffiava neve fresca", "si versava miele caldo"], cat: "storia" },
  { domanda: "Negli spot del Carosello l'attore Ernesto Calindri sorseggiava il suo Cynar seduto a un tavolino...", rispostaVera: "in mezzo al traffico", balleCasa: ["sopra un tetto spiovente", "dentro una piscina", "in cima a un palo"], cat: "italia" },
  { domanda: "I vigili urbani di Roma sono soprannominati «pizzardoni» per via di un vecchio cappello a punte che ricordava...", rispostaVera: "il becco di una beccaccia", balleCasa: ["una fetta di pizza bianca", "le orecchie di un asino", "la prua di una barca"], cat: "italia" },
  { domanda: "Nell'Ottocento, alla Scala di Milano, mentre l'opera andava in scena, dietro i palchi la servitù...", rispostaVera: "cucinava la cena", balleCasa: ["faceva il bucato", "mungeva una capretta", "distillava la grappa"], cat: "italia" },
  { domanda: "Al primo Festival di Sanremo, nel 1951, mentre i cantanti si esibivano il pubblico in sala...", rispostaVera: "cenava ai tavolini", balleCasa: ["giocava a carte", "ballava il tango", "faceva la maglia"], cat: "italia" },
  { domanda: "Nel 2024, in un acquario giapponese chiuso per lavori, un pesce luna smise di mangiare. Si riprese quando il personale mise accanto alla vasca...", rispostaVera: "sagome di cartone di visitatori", balleCasa: ["uno specchio grande come una porta", "un televisore con i documentari", "dei palloncini a forma di medusa"], cat: "animali" },
  { domanda: "Negli anni Sessanta l'orango Fu Manchu continuava a scappare dal suo recinto allo zoo di Omaha: si scoprì che teneva nascosto in bocca...", rispostaVera: "un fil di ferro per scassinare", balleCasa: ["la copia di una chiave di riserva", "un cacciavite piccolo da orologi", "delle noccioline per il custode"], cat: "animali" },
  { domanda: "Nel 1985, per capire come l'orango Ken Allen riuscisse a evadere, i guardiani dello zoo di San Diego decisero di...", rispostaVera: "spiarlo travestiti da turisti", balleCasa: ["dormire nel recinto con lui", "dargli un finto mazzo di chiavi", "assumere un ex ladro di banche"], cat: "animali" },
  { domanda: "In un istituto di ricerca tedesco, nel 2021, alcuni vitelli hanno imparato una cosa che aiuta l'ambiente:...", rispostaVera: "a fare la pipì in un apposito bagno", balleCasa: ["a spegnere la luce della stalla", "a separare il fieno dalla plastica", "a bere solo acqua piovana riciclata"], cat: "animali" },
  { domanda: "In uno studio del 2023 alcuni pappagalli domestici impararono a suonare un campanellino quando volevano...", rispostaVera: "videochiamare un altro pappagallo", balleCasa: ["ordinare uno spuntino sul tablet", "cambiare canale alla televisione", "far partire la loro canzone"], cat: "animali" },
  { domanda: "In Norvegia dei ricercatori hanno insegnato a 23 cavalli a toccare dei cartelli con simboli per far sapere se...", rispostaVera: "volevano mettere o togliere la coperta", balleCasa: ["preferivano le carote o le mele", "avevano voglia di fare una passeggiata", "gradivano il cavaliere di quel giorno"], cat: "animali" },
  { domanda: "A Vienna alcuni cacatua in un laboratorio, prima di mangiare patate o tagliolini, li insaporivano...", rispostaVera: "nello yogurt ai mirtilli", balleCasa: ["nel succo di pompelmo", "nella marmellata di fichi", "nel latte al cioccolato"], cat: "animali" },
  { domanda: "Negli anni Settanta i servizi segreti inglesi studiarono un piano per scovare le spie con l'aiuto di...", rispostaVera: "gerbilli che annusano il sudore", balleCasa: ["pappagalli che ripetono i sussurri", "criceti che fiutano l'inchiostro", "gatti che soffiano agli impostori"], cat: "animali" },
  { domanda: "Nel 2023 a Santa Cruz, in California, le autorità cercarono di catturare una lontra che aveva preso il vizio di...", rispostaVera: "rubare le tavole ai surfisti", balleCasa: ["sfilare i costumi ai bagnanti", "slegare le barche dal porto", "nascondere le pinne ai sub"], cat: "animali" },
  { domanda: "In un locale giapponese di Utsunomiya, per anni, a portare ai clienti le salviette calde c'erano...", rispostaVera: "una coppia di scimmie vestite", balleCasa: ["una coppia di pinguini col papillon", "una coppia di cani in grembiule", "una coppia di robot da geisha"], cat: "animali" },
  { domanda: "Nel 2024 uno zoo cinese attirò proteste perché quelli che sembravano piccoli panda erano in realtà...", rispostaVera: "cani chow chow tinti di bianco e nero", balleCasa: ["orsetti lavatori con la parrucca", "maialini truccati con il pennarello", "gatti persiani pitturati a chiazze"], cat: "animali" },
  { domanda: "In certi zoo giapponesi, per allenarsi in caso di evasione di un animale feroce, il personale dà la caccia a...", rispostaVera: "un collega in costume da leone", balleCasa: ["un robot telecomandato a pelo", "un pallone gigante a forma di tigre", "un drone con attaccata una bistecca"], cat: "animali" },
  { domanda: "Nel 2016 in Giappone la catena Domino's, per fare le consegne anche con la neve, provò ad addestrare...", rispostaVera: "delle renne a portare le pizze", balleCasa: ["delle foche a trainare le slitte", "dei cani husky a suonare i citofoni", "dei pinguini a tenere il conto"], cat: "animali" },
  { domanda: "A Sydney i cacatua hanno imparato, copiandosi l'un l'altro, un trucco che fa impazzire gli abitanti:...", rispostaVera: "aprire i bidoni della spazzatura", balleCasa: ["suonare i campanelli delle case", "staccare le mollette dal bucato", "accendere gli irrigatori dei prati"], cat: "animali" },
  { domanda: "Nel 1965 a Londra il traffico andò in tilt perché migliaia di persone erano accorse a guardare...", rispostaVera: "un'aquila scappata dallo zoo", balleCasa: ["un tricheco sdraiato in un viale", "un cammello fermo al semaforo", "un gorilla salito su un lampione"], cat: "animali" },
  { domanda: "Il border collie Piper lavorava in un aeroporto del Michigan cacciando gli uccelli dalle piste, e andava in servizio con...", rispostaVera: "occhialoni e cuffie antirumore", balleCasa: ["un casco e un fischietto al collo", "stivali gialli e un lampeggiante", "una radio e una bandierina rossa"], cat: "animali" },
  { domanda: "Nel 2024 il Giappone ha mandato nello spazio un piccolo satellite sperimentale costruito in gran parte con...", rispostaVera: "legno di magnolia", balleCasa: ["canne di bambù", "sughero pressato", "carta di riso"], cat: "scienza" },
  { domanda: "Nel 2006 dalla Stazione Spaziale lanciarono nel vuoto, come satellite che trasmetteva via radio,...", rispostaVera: "una vecchia tuta piena di stracci", balleCasa: ["una lavatrice rotta con l'antenna", "un frigo vuoto con dentro i sensori", "una sedia con legata una radiolina"], cat: "scienza" },
  { domanda: "Nel 2008 l'astronauta Don Pettit, stufo di bere il caffè dalla busta, si costruì in orbita una tazza usando...", rispostaVera: "la plastica di un suo manuale", balleCasa: ["la visiera di un vecchio casco", "il tubo di un dentifricio finito", "la suola di una pantofola"], cat: "scienza" },
  { domanda: "In Perù, nel 2010, un inventore provò a far tornare il ghiacciaio su una montagna...", rispostaVera: "pitturando le rocce di bianco", balleCasa: ["coprendola di specchi usati", "sparando neve dai camion", "stendendo lenzuola sulle cime"], cat: "scienza" },
  { domanda: "Nel 2025 degli scienziati di Napoli hanno spiegato che per l'uovo sodo perfetto, in 32 minuti, bisogna...", rispostaVera: "spostarlo spesso fra due pentole", balleCasa: ["scuoterlo forte prima di cuocerlo", "farlo ruotare come una trottola", "metterlo a testa in giù nel sale"], cat: "scienza" },
  { domanda: "In un esperimento del 2021 alcune persone che stavano sognando riuscirono, muovendo gli occhi, a...", rispostaVera: "risolvere dei calcoli di matematica", balleCasa: ["dettare la lista della spesa", "giocare a tris con i ricercatori", "indovinare il colore di una stanza"], cat: "scienza" },
  { domanda: "A Berkeley degli studenti bendati hanno dimostrato che anche gli esseri umani, andando carponi in un prato, sanno...", rispostaVera: "seguire col naso una scia di cioccolato", balleCasa: ["trovare a fiuto il proprio calzino", "distinguere dall'odore due cani uguali", "scovare una pizza sepolta nella terra"], cat: "scienza" },
  { domanda: "Per sapere quanto ci mette un corpo estraneo a uscire, sei medici inglesi e australiani hanno...", rispostaVera: "ingoiato la testa di un omino Lego", balleCasa: ["mandato giù una biglia fosforescente", "inghiottito un dado da gioco rosso", "deglutito un campanellino d'argento"], cat: "scienza" },
  { domanda: "Verso il 1970 girava tra i computer universitari un programma dispettoso che ti bloccava finché non scrivevi...", rispostaVera: "la parola biscotto in inglese", balleCasa: ["il nome di tua madre al contrario", "una poesia di almeno quattro versi", "le tue scuse alla macchina"], cat: "scienza" },
  { domanda: "Nel 1982 un quindicenne creò uno dei primi virus per computer: ogni tanto, al posto del programma, sullo schermo compariva...", rispostaVera: "una poesiola scritta da lui", balleCasa: ["il disegno di un gatto che ride", "la pagella del suo professore", "una ricetta della torta di mele"], cat: "scienza" },
  { domanda: "Nel 1971 «Creeper», il primo «verme» informatico della storia, passava da un computer all'altro e scriveva sullo schermo...", rispostaVera: "«prendimi se ci riesci»", balleCasa: ["«oggi non ho voglia»", "«offrimi un caffè»", "«indovina dove sono»"], cat: "scienza" },
  { domanda: "Un celebre virus informatico degli anni Ottanta aveva uno scherzo particolare: sullo schermo, all'improvviso,...", rispostaVera: "le lettere cadevano giù a mucchio", balleCasa: ["le parole si leggevano al contrario", "le righe ballavano il valzer", "le vocali sparivano una per una"], cat: "scienza" },
  { domanda: "Nel 2013, per il primo anniversario su Marte, il robot Curiosity della NASA...", rispostaVera: "si è cantato tanti auguri da solo", balleCasa: ["ha disegnato una torta nella sabbia", "ha sparato dei sassi come coriandoli", "si è fatto un balletto sulle ruote"], cat: "scienza" },
  { domanda: "Nel 1995 il lancio dello Space Shuttle Discovery fu rimandato perché il suo grande serbatoio era stato...", rispostaVera: "bucherellato dai picchi", balleCasa: ["rosicchiato dai procioni", "occupato da uno sciame", "riempito di ghiande"], cat: "scienza" },
  { domanda: "Nel 2020, per proteggere la sua ricetta dal passaggio di un asteroide, la marca di biscotti Oreo costruì...", rispostaVera: "un bunker vicino al Polo Nord", balleCasa: ["una cassaforte in fondo al mare", "un razzo per spedirla sulla Luna", "una piramide nel deserto del Nevada"], cat: "invenzioni" },
  { domanda: "Nel 2018 in Russia Domino's promise pizze gratis per cento anni, ma ritirò l'offerta dopo pochi giorni: chiedeva di...", rispostaVera: "tatuarsi il logo della pizzeria", balleCasa: ["chiamare un figlio col nome della ditta", "dipingere l'auto coi colori aziendali", "sposarsi dentro uno dei loro locali"], cat: "invenzioni" },
  { domanda: "Nel 2019 in Svizzera fecero stagionare delle forme di Emmental in modi diversi: agli assaggi spiccò per odore e sapore quella che...", rispostaVera: "aveva ascoltato musica hip hop", balleCasa: ["aveva dormito accanto a un camino", "era stata massaggiata ogni mattina", "aveva viaggiato in camion per un mese"], cat: "invenzioni" },
  { domanda: "In Germania la Volkswagen produce da decenni, con tanto di codice ufficiale da pezzo di ricambio,...", rispostaVera: "i suoi würstel per il currywurst", balleCasa: ["le sue caramelle alla liquirizia", "il suo dentifricio alla menta", "i suoi cetriolini sottaceto"], cat: "invenzioni" },
  { domanda: "Nel 2020 la Corte suprema d'Irlanda stabilì che, per le tasse, quello dei panini Subway non è pane perché...", rispostaVera: "contiene troppo zucchero", balleCasa: ["non lievita abbastanza", "arriva già surgelato", "ha troppo poca crosta"], cat: "invenzioni" },
  { domanda: "Nel 2018 la catena americana dei pancake IHOP cambiò per un periodo il suo nome in IHOb: la «b» stava per...", rispostaVera: "«burger», cioè hamburger", balleCasa: ["«bacon», cioè pancetta", "«breakfast», la colazione", "«banana», il nuovo gusto"], cat: "invenzioni" },
  { domanda: "Nel 2019 in Svezia McDonald's fece costruire un suo ristorante in miniatura, perfetto in ogni dettaglio, riservato...", rispostaVera: "alle api, che ci vivevano dentro", balleCasa: ["ai criceti, che ci mangiavano", "ai passeri, che ci facevano il nido", "alle formiche, per studiarle"], cat: "invenzioni" },
  { domanda: "Per la Festa della mamma del 2017 la catena KFC regalò in versione digitale...", rispostaVera: "un romanzo rosa col suo colonnello", balleCasa: ["un corso di yoga per galline", "un disco di ninne nanne croccanti", "un oroscopo basato sulle salse"], cat: "invenzioni" },
  // 📰 23 dic 2026, ultima lista.
  { domanda: "Nel 2018 a Trivento, in Molise, in piazza spuntò un albero di Natale alto sei metri e fatto interamente...", rispostaVera: "all'uncinetto", balleCasa: ["con le scope", "di caciocavalli", "con le ciabatte"], cat: "italia" },
  { domanda: "Colobraro, in Basilicata, ha una tale fama di portare sfortuna che nei dintorni evitano di nominarlo e lo chiamano...", rispostaVera: "«quel paese»", balleCasa: ["«il gatto nero»", "«lo sgabuzzino»", "«tocca ferro»"], cat: "italia" },
  { domanda: "A Sacile, in Friuli, c'è perfino un campionato europeo in cui i concorrenti si sfidano a...", rispostaVera: "imitare il canto degli uccelli", balleCasa: ["gonfiare palloncini col naso", "riconoscere i funghi bendati", "imitare le campane delle chiese"], cat: "italia" },
  { domanda: "Ad Aosta, a metà Ottocento, l'inventore Innocenzo Manzetti costruì a grandezza d'uomo...", rispostaVera: "un automa che suonava il flauto", balleCasa: ["un cameriere che versava il vino", "una mucca meccanica da mungere", "un barbiere a molla con le forbici"], cat: "italia" },
  { domanda: "Nel 2011 il paesino di Filettino, nel Lazio, per non farsi accorpare ai Comuni vicini...", rispostaVera: "si proclamò principato", balleCasa: ["si mise in vendita online", "adottò duemila cittadini", "chiese di passare alla Svizzera"], cat: "italia" },
  { domanda: "Negli anni Trenta, vicino a Verona, un ingegnere si fece costruire una villa capace di...", rispostaVera: "girare per seguire il sole", balleCasa: ["abbassarsi sotto il giardino", "dondolare come una culla", "allargarsi quando c'erano ospiti"], cat: "italia" },
  { domanda: "Nel 1855 un avvocato di Novara brevettò una delle prime macchine da scrivere e la chiamò...", rispostaVera: "cembalo scrivano", balleCasa: ["mitragliera poetica", "fisarmonica notaia", "telaio chiacchierone"], cat: "italia" },
  { domanda: "Al palio di Passignano sul Trasimeno, in Umbria, le squadre corrono per i vicoli del paese...", rispostaVera: "con la barca in spalla", balleCasa: ["con le pinne ai piedi", "con un luccio in braccio", "con il remo in equilibrio"], cat: "italia" },
  { domanda: "Ogni anno ad Accettura, in Basilicata, il paese fa festa per giorni per celebrare il matrimonio fra...", rispostaVera: "due alberi", balleCasa: ["due asini", "due campane", "due forni"], cat: "italia" },
  { domanda: "In una grotta vicino a Trieste, per misurare i più piccoli movimenti della Terra, sono appesi...", rispostaVera: "due pendoli lunghi quasi 100 metri", balleCasa: ["due secchi di mercurio da 3 quintali", "due palle di granito da 5 quintali", "due catene d'ancora lunghe 80 metri"], cat: "italia" },
  { domanda: "A San Maurizio d'Opaglio, sul lago d'Orta, c'è un intero museo dedicato...", rispostaVera: "al rubinetto", balleCasa: ["al citofono", "allo scolapasta", "al tergicristallo"], cat: "italia" },
  { domanda: "Un museo di Montappone, nelle Marche, conserva un cimelio donato dalla famiglia, cioè...", rispostaVera: "un cappello di Federico Fellini", balleCasa: ["un pigiama di Luciano Pavarotti", "un pettine di Sophia Loren", "un ombrello di Alberto Sordi"], cat: "italia" },
  { domanda: "A Sant'Elena Sannita, paesino del Molise con poche centinaia di abitanti, c'è un museo dedicato...", rispostaVera: "al profumo", balleCasa: ["al parrucchino", "al semaforo", "al materasso"], cat: "italia" },
  { domanda: "Nel 2025 il sindaco di Belcastro, in Calabria, firmò un'ordinanza che invitava i cittadini a non...", rispostaVera: "ammalarsi", balleCasa: ["invecchiare", "russare", "traslocare"], cat: "italia" },
  { domanda: "A Città della Pieve, in Umbria, c'è un vicolo così stretto che tutti lo chiamano...", rispostaVera: "vicolo Baciadonne", balleCasa: ["vicolo Schiacciapancia", "vicolo Trattenifiato", "vicolo Salutasuocere"], cat: "italia" },
  { domanda: "In Valle d'Aosta migliaia di persone vanno a tifare a un torneo in cui si sfidano a spintoni...", rispostaVera: "delle mucche incinte", balleCasa: ["dei montoni col casco", "delle pecore tosate", "delle asine anziane"], cat: "italia" },
  { domanda: "Nel fiolet, sport della Valle d'Aosta, prima di colpire al volo la pallina con la mazza bisogna...", rispostaVera: "farla saltare da un sasso con un colpetto", balleCasa: ["farla rotolare giù da un tetto", "lanciarla in aria con un piede", "farsela tirare dal proprio avversario"], cat: "italia" },
  { domanda: "Un registro di 3.200 anni fa segna le assenze degli operai egizi: uno non andò al lavoro perché stava...", rispostaVera: "preparando la birra", balleCasa: ["pettinando il gatto", "tingendo i sandali", "litigando col cognato"], cat: "storia" },
  { domanda: "Tra i giannizzeri, i soldati scelti dell'Impero ottomano, il titolo di un comandante voleva dire...", rispostaVera: "«quello che fa la zuppa»", balleCasa: ["«quello che lucida i baffi»", "«quello che porta le ciabatte»", "«quello che conta le pecore»"], cat: "storia" },
  { domanda: "Nel 1858 il Tamigi puzzava così tanto che nel Parlamento di Londra provarono a salvarsi...", rispostaVera: "inzuppando le tende di disinfettante", balleCasa: ["spruzzando colonia sui deputati", "appendendo limoni sopra ogni sedia", "facendo sventolare ventagli ai paggi"], cat: "storia" },
  { domanda: "L'imperatore inca viveva tra le montagne, ma poteva mangiare pesce fresco di mare grazie a...", rispostaVera: "corridori che si davano il cambio", balleCasa: ["lama carichi di vasche d'acqua di mare", "zattere trainate controcorrente sui fiumi", "aquile ammaestrate a fare le consegne"], cat: "storia" },
  { domanda: "Nel 1873 a Tokyo scoppiò una tale febbre di affari che le autorità dovettero mettere una tassa su...", rispostaVera: "ogni coniglio posseduto", balleCasa: ["ogni pesce rosso venduto", "ogni ombrello colorato", "ogni bonsai sul balcone"], cat: "storia" },
  { domanda: "Nel Settecento un signore di Londra veniva deriso per strada e insultato dai vetturini perché girava con...", rispostaVera: "un ombrello", balleCasa: ["gli occhiali", "un ventaglio", "le galosce"], cat: "storia" },
  { domanda: "Nel Settecento molti ricchi viaggiatori superavano il valico del Moncenisio...", rispostaVera: "in poltroncina portata a spalla", balleCasa: ["in carriola spinta da due montanari", "in una cassa chiusa contro le vertigini", "in groppa a buoi addestrati"], cat: "storia" },
  { domanda: "A Bologna nel 1317 un professore che voleva lasciare la città anche per pochi giorni doveva prima...", rispostaVera: "avere il permesso degli studenti", balleCasa: ["superare un esame davanti al rettore", "lasciare in ostaggio un parente", "offrire da bere a tutta la classe"], cat: "storia" },
  { domanda: "In Cina si usavano sveglie a incenso: quando la brace arrivava al punto giusto...", rispostaVera: "un filo bruciava e cadevano palline", balleCasa: ["un grillo scappava e iniziava a cantare", "un ventaglio si apriva sul tuo naso", "una candela accendeva un petardo"], cat: "storia" },
  { domanda: "A Parigi, fino al 1984, molti messaggi urgenti viaggiavano da un quartiere all'altro...", rispostaVera: "sparati in tubi ad aria compressa", balleCasa: ["legati al collare di cani corrieri", "lanciati da un tetto con le fionde", "infilati in barchette nelle fogne"], cat: "storia" },
  { domanda: "Nella Cina del Duecento un primo ministro scrisse un manuale molto serio dedicato...", rispostaVera: "ai combattimenti tra grilli", balleCasa: ["alle gare tra lumache", "ai concorsi di rutti", "alle corse dei pesci rossi"], cat: "storia" },
  { domanda: "Nel 1996 lo sconosciuto Ali Dia riuscì a giocare in Premier League con il Southampton grazie a...", rispostaVera: "una telefonata del falso Weah", balleCasa: ["un video di gol fatti da un altro", "una lettera con la firma di Pelé", "una scommessa persa dal presidente"], cat: "spettacolo" },
  { domanda: "Nel 2002 Lloyd Scott finì la maratona di Londra in più di cinque giorni perché la corse...", rispostaVera: "vestito da palombaro", balleCasa: ["camminando all'indietro", "spingendo un pianoforte", "dentro un'armatura vera"], cat: "spettacolo" },
  { domanda: "Chi creò il codice verde che cola sugli schermi di «Matrix» raccontò di averlo ricavato scannerizzando...", rispostaVera: "ricette di sushi", balleCasa: ["bollette del gas", "spartiti di tango", "orari dei treni"], cat: "spettacolo" },
  { domanda: "Nel 2009 il Sunderland batté il Liverpool con un gol nato da un tiro deviato da...", rispostaVera: "un pallone da spiaggia", balleCasa: ["un piccione distratto", "il cappello di un tifoso", "la bandierina volata via"], cat: "spettacolo" },
  { domanda: "La musichetta del «Ballo del qua qua» fu scritta negli anni Cinquanta da un fisarmonicista...", rispostaVera: "svizzero, per il doposci", balleCasa: ["messicano, per i matrimoni", "olandese, per i casari", "siciliano, per i pescatori"], cat: "spettacolo" },
  { domanda: "Alle Olimpiadi del 1908 gli americani, battuti al tiro alla fune dai poliziotti di Liverpool, protestarono per i loro...", rispostaVera: "scarponi", balleCasa: ["cinturoni", "guantoni", "pancioni"], cat: "spettacolo" },
  { domanda: "In uno dei finali segreti dell'horror «Silent Hill 2» si scopre che a manovrare tutto era...", rispostaVera: "un cane seduto ai comandi", balleCasa: ["un postino in pensione", "un bambino col joystick", "un gatto con gli occhiali"], cat: "spettacolo" },
  { domanda: "Nel 1996 il Manchester United, sotto 3-0, cambiò maglia all'intervallo perché i giocatori dicevano di...", rispostaVera: "non vedersi fra loro", balleCasa: ["avere troppo prurito", "sentirsi portare male", "sembrare dei postini"], cat: "spettacolo" },
  { domanda: "Per «L'Impero colpisce ancora» si provò a far recitare il saggio Yoda a...", rispostaVera: "una scimmia mascherata", balleCasa: ["un pappagallo parlante", "un cane con la tunica", "un tacchino truccato"], cat: "spettacolo" },
  { domanda: "Prima di inventarsi la buffa lingua dei Sims, gli sviluppatori fecero delle prove con gli attori usando...", rispostaVera: "il navajo", balleCasa: ["il latino", "l'islandese", "il sardo"], cat: "spettacolo" },
  // notizie del 24 dicembre 2026 (fonti in D:/SG-balla-frasi/tenute-NO.json, terzo/esiti/5-1.jsonl)
  { domanda: "Nel 2024 uno zoo inglese, per far smettere i suoi pappagalli di dire parolacce, ha provato a...", rispostaVera: "metterli con 92 pappagalli beneducati", balleCasa: ["far loro ascoltare 10 ore di Mozart", "premiarli con 50 noci per ogni silenzio", "affidarli a 3 maestri di galateo"], cat: "animali" },
  { domanda: "Nel 2020 a Takikawa, in Giappone, per tenere gli orsi lontani dal paese hanno installato...", rispostaVera: "un lupo robot con gli occhi rossi", balleCasa: ["un orso gonfiabile alto tre metri", "un karaoke acceso tutta la notte", "un samurai meccanico col tamburo"], cat: "animali" },
  { domanda: "Nel 2015, a Lima, il bulldog Otto è entrato nel Guinness passando in skateboard...", rispostaVera: "sotto le gambe di 30 persone", balleCasa: ["sopra una fila di 20 materassi", "dentro un tubo lungo 50 metri", "in mezzo a 40 birilli in piedi"], cat: "animali" },
  { domanda: "In una cantina vicino a Paarl, in Sudafrica, le capre di casa hanno a disposizione...", rispostaVera: "una torre con la rampa a chiocciola", balleCasa: ["una piscina con il trampolino", "una funivia fino al vigneto", "un terrazzo con le amache"], cat: "animali" },
  { domanda: "All'hotel Peabody di Memphis, due volte al giorno, stendono un tappeto rosso per far sfilare...", rispostaVera: "delle anatre attraverso la hall", balleCasa: ["dei cani attraverso il ristorante", "dei pavoni attraverso il salone", "dei gatti attraverso la biblioteca"], cat: "animali" },
  { domanda: "L'attrice Jamie Lee Curtis ha brevettato un pannolino che ha in più...", rispostaVera: "una tasca per le salviette", balleCasa: ["un sensore che suona", "una finestrella trasparente", "due maniglie per sollevarlo"], cat: "invenzioni" },
  { domanda: "A Farmington, nel Maine, ogni dicembre fanno una parata in onore del ragazzo di 15 anni che inventò...", rispostaVera: "i paraorecchie", balleCasa: ["le ciaspole", "lo slittino", "le muffole"], cat: "mondo" },
  { domanda: "Il chitarrista Eddie Van Halen ha brevettato un sostegno che permette di suonare la chitarra...", rispostaVera: "come fosse un pianoforte", balleCasa: ["tenendola dietro la testa", "stando sdraiati sul divano", "con i piedi e una mano sola"], cat: "spettacolo" },
  { domanda: "In Sudafrica la Marina britannica arruolò davvero un alano, Just Nuisance, che così poté...", rispostaVera: "viaggiare gratis sul treno", balleCasa: ["mangiare alla mensa ufficiali", "ricevere lo stipendio in carne", "dormire nella cabina del comandante"], cat: "animali" },
  { domanda: "Il cane Sinbad, mascotte di una nave della Guardia costiera americana, fu bandito dalla Groenlandia perché...", rispostaVera: "dava la caccia alle pecore", balleCasa: ["rubava il pesce al mercato", "abbaiava durante i discorsi", "mordeva i cani da slitta"], cat: "animali" },
  { domanda: "A Sestri Levante, in Liguria, nel 2026 sono comparsi dei cartelli che vietano di...", rispostaVera: "arrampicarsi sugli alberi", balleCasa: ["abbracciare i lampioni", "fischiettare sul lungomare", "giocare a carte in spiaggia"], cat: "italia" },
  { domanda: "Nel 2002, vicino a Monaco di Baviera, squadre di dieci Paesi si sfidarono nel primo mondiale di...", rispostaVera: "stiratura in posti estremi", balleCasa: ["cucina appesi a una corda", "sonnellino in alta quota", "lavaggio calzini nei torrenti"], cat: "spettacolo" },
  { domanda: "L'attrice Geena Davis, premio Oscar, nel 1999 provò a qualificarsi per le Olimpiadi nel...", rispostaVera: "tiro con l'arco", balleCasa: ["lancio del disco", "salto con l'asta", "pattinaggio veloce"], cat: "spettacolo" },
  { domanda: "Da ragazzo, prima di diventare attore, Christopher Walken lavorò per un'estate in un circo come...", rispostaVera: "aiutante domatore di leoni", balleCasa: ["assistente del lanciatore di coltelli", "controfigura dell'uomo cannone", "spalla di un clown sui trampoli"], cat: "spettacolo" },
  { domanda: "Il cantante Rod Stewart ha passato oltre vent'anni, spesso lavorandoci anche in tour, a costruire...", rispostaVera: "un enorme plastico ferroviario", balleCasa: ["un veliero in scala nel giardino", "il Colosseo con i tappi di sughero", "una giostra a cavalli funzionante"], cat: "spettacolo" },
  { domanda: "Nel 1910 il famoso mago Houdini andò in Australia e stupì tutti perché fu uno dei primi a...", rispostaVera: "volarci in aereo", balleCasa: ["girarla in moto", "scalarne l'Uluru", "attraversarla in cammello"], cat: "storia" },
  { domanda: "Bill Nye, divulgatore scientifico molto famoso in America, ha brevettato un nuovo tipo di...", rispostaVera: "scarpetta da ballerina classica", balleCasa: ["cappello da cuoco con ventola", "casco da pompiere con megafono", "pinna da sub per bambini"], cat: "invenzioni" },
  { domanda: "Nel 1994 il cantante Prince ottenne un brevetto per il disegno di...", rispostaVera: "una tastiera da suonare a tracolla", balleCasa: ["un microfono a forma di rosa", "un paio di stivali col tacco a molla", "un pianoforte che si piega in valigia"], cat: "invenzioni" },
  { domanda: "Le Crocs, prima di finire ai piedi di mezzo mondo, furono presentate nel 2002 come scarpe per...", rispostaVera: "andare in barca", balleCasa: ["pulire le stalle", "stare in ospedale", "camminare in piscina"], cat: "invenzioni" },
  { domanda: "In alcuni paesi della Carnia, in Friuli, la sera di San Giovanni si usa lanciare nel buio...", rispostaVera: "dischetti di legno infuocati", balleCasa: ["ciambelle di pane benedette", "lanterne fatte con le zucche", "scarponi vecchi con le campane"], cat: "italia" },
  { domanda: "In Svezia alcuni scienziati hanno scommesso tra loro, per anni, a chi infilava nei propri articoli più...", rispostaVera: "versi di Bob Dylan", balleCasa: ["nomi di formaggi", "battute di Star Wars", "ricette della nonna"], cat: "scienza" },
  { domanda: "In Finlandia la città di Naantali festeggia la giornata del dormiglione svegliando un personaggio scelto e...", rispostaVera: "buttandolo in mare", balleCasa: ["mettendolo in galera", "portandolo in carriola", "rasandogli la barba"], cat: "mondo" },
  { domanda: "Nel 2019 la città tedesca di Bielefeld promise un milione di euro a chi fosse riuscito a...", rispostaVera: "dimostrare che non esiste", balleCasa: ["dormire in piazza un anno", "pronunciarne il nome al contrario", "trovarci un turista contento"], cat: "mondo" },
  { domanda: "Monowi, in Nebraska, ha una sola abitante, che da sindaca deve perfino...", rispostaVera: "darsi da sola la licenza del bar", balleCasa: ["farsi da sola le multe in divieto", "votarsi contro alle elezioni", "leggere il bando in piazza da sola"], cat: "mondo" },
  { domanda: "A Vilnius, la «repubblica» di Užupis ha una Costituzione in cui c'è scritto che un cane ha il diritto di...", rispostaVera: "essere un cane", balleCasa: ["votare il sindaco", "salire sul divano", "non fare la guardia"], cat: "mondo" },
  { domanda: "Nel 1950 la cittadina di Hot Springs, nel New Mexico, cambiò nome, e lo tiene ancora, per prendere quello di...", rispostaVera: "un quiz alla radio", balleCasa: ["una marca di bibite", "un cavallo da corsa", "un cane del cinema"], cat: "mondo" },
  { domanda: "Nel 1982, a Key West, il sindaco «dichiarò guerra» agli Stati Uniti spaccando in testa a un uomo in divisa...", rispostaVera: "una pagnotta di pane raffermo", balleCasa: ["una chitarra di cartone", "una torta alla crema", "un pesce spada di gomma"], cat: "storia" },
  { domanda: "Nel centro NASA che guida le sonde spaziali, nei momenti più delicati, per scaramanzia si distribuiscono...", rispostaVera: "le noccioline", balleCasa: ["le caramelle", "i cornetti", "i ghiaccioli"], cat: "scienza" },
  { domanda: "Al CERN di Ginevra le misure di un enorme acceleratore di particelle venivano disturbate dal passaggio...", rispostaVera: "dei treni diretti in Francia", balleCasa: ["dei camion del latte svizzero", "delle mucche sopra il tunnel", "dei turisti in pullman"], cat: "scienza" },
  { domanda: "A Vendersi, piccolo paese del Piemonte, gli abitanti hanno ripopolato le strade mettendoci...", rispostaVera: "decine di spaventapasseri", balleCasa: ["decine di manichini da sposa", "sagome di cartone di calciatori", "pupazzi di neve di polistirolo"], cat: "italia" },
  { domanda: "La diva di Hollywood Hedy Lamarr, con l'aiuto dei chimici di Howard Hughes, provò a inventare...", rispostaVera: "una pastiglia che diventa cola", balleCasa: ["un rossetto che non sbava", "una calza che non si smaglia", "una polvere che diventa caffè"], cat: "invenzioni" },
  { domanda: "Il geologo William Buckland, deciso ad assaggiare ogni animale, diceva che tra i sapori peggiori c'era quello della...", rispostaVera: "talpa", balleCasa: ["foca", "giraffa", "puzzola"], cat: "scienza" },
  { domanda: "Benjamin Franklin era convinto che facesse bene alla salute, ogni mattina presto, starsene per mezz'ora...", rispostaVera: "nudo in camera a prendere aria", balleCasa: ["a testa in giù contro la porta", "a mollo coi piedi nel ghiaccio", "sdraiato per terra a sudare"], cat: "storia" },
  { domanda: "Edison, che voleva usare il cemento per tutto, progettò perfino un...", rispostaVera: "pianoforte di cemento", balleCasa: ["ombrello di cemento", "pallone di cemento", "paio di scarpe di cemento"], cat: "invenzioni" },
  { domanda: "Ogni settembre a Santa Maria Maggiore, in Piemonte, sfilano per il paese più di mille...", rispostaVera: "spazzacamini di tutto il mondo", balleCasa: ["arrotini di tutta Europa", "ombrellai di ogni regione", "lustrascarpe in giacca e cravatta"], cat: "italia" },
  { domanda: "In un campo da golf di Brevard, negli Stati Uniti, a portare le mazze dei giocatori ci pensano...", rispostaVera: "dei lama", balleCasa: ["degli struzzi", "dei pony", "dei maialini"], cat: "animali" },
  { domanda: "Prima di sfondare come attore, Danny DeVito lavorò nel negozio della sorella facendo...", rispostaVera: "il parrucchiere", balleCasa: ["il salumiere", "il fioraio", "il fotografo"], cat: "spettacolo" },
  { domanda: "A Banner Elk, in North Carolina, le previsioni sull'inverno si fanno leggendo le strisce del vincitore di...", rispostaVera: "una corsa di bruchi", balleCasa: ["una gara di maiali", "un torneo di lancio di calzini", "un concorso per gatti tigrati"], cat: "mondo" },
  { domanda: "Alla Casa Bianca i figli di Theodore Roosevelt, per consolare il fratellino a letto, gli portarono in camera...", rispostaVera: "un pony, usando l'ascensore", balleCasa: ["un asino, salendo lo scalone", "una capra, con il suo carretto", "un vitello, passando dal balcone"], cat: "storia" },
  { domanda: "Alla Casa Bianca il presidente Hoover e sua moglie, quando non volevano farsi capire da chi ascoltava,...", rispostaVera: "parlavano tra loro in cinese", balleCasa: ["si passavano bigliettini in codice", "fischiettavano motivetti convenuti", "chiamavano tutti con nomi di frutta"], cat: "storia" },
  { domanda: "Il dotto inglese Samuel Johnson, autore di un celebre dizionario, metteva da parte senza voler spiegare perché...", rispostaVera: "le bucce delle arance spremute", balleCasa: ["i tappi delle bottiglie bevute", "le code delle candele consumate", "i noccioli delle ciliegie mangiate"], cat: "storia" },
  { domanda: "Lewis Carroll, per annotare le idee di notte senza accendere la lampada, inventò un cartoncino forato e...", rispostaVera: "un alfabeto tutto suo a punti e trattini", balleCasa: ["una matita legata al dito del piede", "un inchiostro che brillava al buio", "un sistema di nodi su uno spago"], cat: "invenzioni" },
  { domanda: "Il presidente americano Coolidge, per tenersi in forma senza uscire dalla Casa Bianca, nel suo spogliatoio teneva...", rispostaVera: "un cavallo elettrico", balleCasa: ["un vogatore a vapore", "una mucca da mungere", "un orso da pugilato"], cat: "storia" },
  { domanda: "A Newcastle, in Inghilterra, alcuni scienziati, per i loro esperimenti, hanno fornito a delle mantidi religiose...", rispostaVera: "dei minuscoli occhialini 3D", balleCasa: ["dei minuscoli guantoni da boxe", "dei minuscoli sci di plastica", "dei minuscoli caschetti da cantiere"], cat: "scienza" },
  { domanda: "Nel 2008 tre fisici messicani, partendo da una comune bottiglia di tequila, sono riusciti a ottenere...", rispostaVera: "sottili strati di diamante", balleCasa: ["un vetro che non si graffia", "un filo che conduce la luce", "una plastica che si scioglie"], cat: "scienza" },
  { domanda: "In Olanda i comuni si sfidano ogni anno in un campionato nazionale dove vince chi riesce a...", rispostaVera: "togliere più mattonelle dai giardini", balleCasa: ["piantare il tulipano più alto", "far dormire più gente in un parco", "stendere il bucato più lungo"], cat: "mondo" },
  { domanda: "Nel 2003 in Germania è nato un mondiale in cui si scende lungo le piste da bob seduti...", rispostaVera: "dentro una padella wok", balleCasa: ["sopra un tagliere da polenta", "dentro una vasca da bagno", "sopra un vassoio da mensa"], cat: "spettacolo" },
  { domanda: "Nel villaggio francese di Trie-sur-Baïse si tiene un campionato in cui i concorrenti, davanti a un pubblico,...", rispostaVera: "imitano i versi del maiale", balleCasa: ["mungono capre bendati", "russano dentro un microfono", "insultano un formaggio"], cat: "mondo" },
  { domanda: "A Killorglin, in Irlanda, per i tre giorni della fiera d'agosto il paese incorona come re...", rispostaVera: "un caprone di montagna", balleCasa: ["un asino col cappello", "il più anziano postino", "un tacchino ben pettinato"], cat: "mondo" },
  { domanda: "Paul Winchell, il ventriloquo americano che dava la voce a Tigro di Winnie the Pooh, ha anche brevettato...", rispostaVera: "un cuore artificiale", balleCasa: ["un ombrello gonfiabile", "una trappola musicale", "un cuscino antirussare"], cat: "invenzioni" },
  { domanda: "Lo scrittore di fiabe Hans Christian Andersen, quando viaggiava, si portava sempre in valigia...", rispostaVera: "una lunga corda", balleCasa: ["un secondo cuscino", "una campana d'ottone", "un grosso martello"], cat: "storia" },
  { domanda: "Il compositore francese Erik Satie scrisse di sé che mangiava soltanto...", rispostaVera: "cibi di colore bianco", balleCasa: ["pietanze di forma rotonda", "piatti che facevano rumore", "roba cucinata di martedì"], cat: "spettacolo" },
  { domanda: "Il cavallo del presidente americano Zachary Taylor brucava nel prato della Casa Bianca, e i visitatori di passaggio...", rispostaVera: "gli strappavano peli per ricordo", balleCasa: ["gli sussurravano richieste di favori", "gli appendevano medaglie al collo", "gli facevano il ritratto a matita"], cat: "animali" },
  { domanda: "In Giappone un ricercatore, per dare una mano alle api in difficoltà, ha impollinato un frutteto di peri usando...", rispostaVera: "le bolle di sapone", balleCasa: ["i piumini da cipria", "le pistole ad acqua", "gli aquiloni pelosi"], cat: "scienza" },
  { domanda: "Seamus Blackley, uno dei papà della console Xbox, nel 2019 ha fatto parlare di sé perché ha cotto il pane usando...", rispostaVera: "un lievito preso da antichi vasi egizi", balleCasa: ["una farina trovata in un relitto", "un'acqua sciolta da un iceberg", "il calore di 25 console accese"], cat: "invenzioni" },
  { domanda: "Alcuni ingegneri del MIT hanno usato strumenti di laboratorio per capire se si riesce mai a...", rispostaVera: "dividere un Oreo con la crema a metà", balleCasa: ["aprire le patatine senza farle volare", "staccare un'etichetta senza lasciare colla", "tagliare una torta senza fare briciole"], cat: "scienza" },
  { domanda: "Condannato al carcere a vita, il giurista olandese Ugo Grozio nel 1621 evase da un castello nascosto...", rispostaVera: "dentro un baule di libri", balleCasa: ["sotto la gonna della cuoca", "in un barile di aringhe", "dietro un grande arazzo"], cat: "storia" },
  { domanda: "Il maschio della foca dal cappuccio, per far colpo sulle femmine,...", rispostaVera: "gonfia un pallone rosso da una narice", balleCasa: ["fa girare un sasso sulla punta del naso", "batte il ritmo sul ghiaccio con la coda", "si rotola nelle alghe fino a sembrare verde"], cat: "animali" },
  { domanda: "Certe cecilie, strani anfibi senza zampe, hanno piccoli che per crescere...", rispostaVera: "mangiano la pelle della mamma", balleCasa: ["succhiano il fango del nido", "si fanno masticare il cibo dal papà", "vivono nella bocca di un parente"], cat: "animali" },
  { domanda: "Nel 2019 alcuni studiosi hanno raccontato di aver visto un pulcinella di mare afferrare un bastoncino per...", rispostaVera: "grattarsi la schiena", balleCasa: ["difendere il suo nido", "tirare fuori un verme", "sfidare un gabbiano"], cat: "animali" },
  { domanda: "Nel 1588 un giovane Galileo tenne a Firenze due lezioni molto serie per calcolare...", rispostaVera: "forma e misure dell'Inferno di Dante", balleCasa: ["rotta e tappe del viaggio di Ulisse", "peso e altezza del ciclope Polifemo", "peso e velocità di un cavallo alato"], cat: "italia" },
  { domanda: "Il grande tenore napoletano Enrico Caruso aveva una seconda passione: per anni un giornale di New York pubblicò le sue...", rispostaVera: "caricature", balleCasa: ["ricette", "parole crociate", "poesie in rima"], cat: "italia" },
  { domanda: "A Tetbury, in Inghilterra, ogni maggio si fa a gara a correre su per una ripida salita portando sulle spalle...", rispostaVera: "un grosso sacco di lana", balleCasa: ["un barile di sidro", "una pecora di pezza", "una forma di formaggio"], cat: "mondo" },
  { domanda: "Nel 2022 due gruppi di scienziati hanno scoperto quali animali vivevano in uno zoo senza guardarli, semplicemente...", rispostaVera: "aspirando l'aria per cercarne il DNA", balleCasa: ["registrando di notte tutti i loro rumori", "pesando ogni sera il cibo avanzato", "contando le mosche attorno alle gabbie"], cat: "scienza" },
  { domanda: "Un acquario del Tennessee ha collegato la vasca della sua anguilla elettrica a un computer perché, a ogni forte scossa,...", rispostaVera: "pubblicasse un messaggio su Twitter", balleCasa: ["accendesse la macchina del caffè", "suonasse il campanello della biglietteria", "cambiasse canzone nel negozio di ricordi"], cat: "scienza" },
  { domanda: "Alcuni scoiattoli rossi, per fare la scorta per l'inverno senza che vada a male,...", rispostaVera: "stendono i funghi sui rami a seccare", balleCasa: ["seppelliscono le mele nella neve", "nascondono le ghiande sott'acqua", "infilano le noci dentro nidi altrui"], cat: "animali" },
  { domanda: "I maschi dei lemuri dalla coda ad anelli, per sfidare un rivale anche senza azzuffarsi,...", rispostaVera: "si sventolano addosso le code puzzolenti", balleCasa: ["si fissano negli occhi a testa in giù", "fanno a gara a chi salta più in alto", "si tirano la frutta acerba dai rami"], cat: "animali" },
  { domanda: "Nel «Signore degli Anelli», per il cupo brontolio del mostro di fuoco, il Balrog, il tecnico del suono registrò...", rispostaVera: "un blocco di cemento trascinato", balleCasa: ["un frigorifero spinto giù per le scale", "un elefante con il raffreddore", "una pentola di fagioli che bolle"], cat: "spettacolo" },
  { domanda: "Nel 2014 il capo di McDonald's raccontò che l'azienda, per convincere i bambini, aveva provato a creare dei broccoli...", rispostaVera: "al gusto di gomma da masticare", balleCasa: ["a forma di animaletti fritti", "che scoppiettavano in bocca", "ripieni di cioccolato fuso"], cat: "invenzioni" },
  { domanda: "Secondo uno studio del 2022, il dito lunghissimo dell'aye-aye, un piccolo primate del Madagascar, può arrivare...", rispostaVera: "fino in gola passando dal naso", balleCasa: ["fino al cervello passando dall'orecchio", "fino alla coda passando sulla schiena", "fino allo stomaco di un altro aye-aye"], cat: "animali" },
  { domanda: "Prima di diventare il colosso dell'elettronica, il gruppo che fondò la Sony fece un prototipo disastroso:...", rispostaVera: "un cuociriso di legno", balleCasa: ["un ventaglio a pedali", "un bollitore a manovella", "un tostapane di bambù"], cat: "invenzioni" },
  { domanda: "A Tokyo c'è un caffè per chi ha testi da consegnare: se scegli il livello di pressione più duro, il personale...", rispostaVera: "ti sta in piedi dietro le spalle", balleCasa: ["ti legge il testo ad alta voce", "suona un gong ogni dieci minuti", "ti toglie la sedia da sotto"], cat: "mondo" },
  { domanda: "Nel 2013 la televisione pubblica norvegese tenne incollata quasi un milione di persone trasmettendo per ore...", rispostaVera: "la legna che brucia in un camino", balleCasa: ["la neve che si scioglie su un tetto", "una pecora che dorme nella stalla", "un pane che lievita in una ciotola"], cat: "spettacolo" },
  { domanda: "A Londra è nato un convegno, spesso esaurito, in cui uno dopo l'altro i relatori parlano di...", rispostaVera: "cose di una noia mortale", balleCasa: ["sogni fatti la notte prima", "figuracce fatte al lavoro", "oggetti persi sul tram"], cat: "mondo" },
  { domanda: "A Torino c'è un museo che mette in mostra circa mille esemplari di...", rispostaVera: "frutta finta", balleCasa: ["baffi finti", "torte finte", "nasi di gesso"], cat: "italia" },
  { domanda: "Certi granchi, per non farsi notare dai predatori, con le chele si ritagliano e si mettono addosso...", rispostaVera: "un cappello fatto di spugna", balleCasa: ["una sciarpa fatta di medusa", "una cravatta fatta di corallo", "un paio di baffi fatti di sabbia"], cat: "animali" },
  { domanda: "L'astronauta Alan Bean, diventato pittore di paesaggi lunari, prima di dipingere i suoi quadri spesso...", rispostaVera: "li prendeva a martellate", balleCasa: ["li lasciava in freezer", "ci dormiva sopra", "li bagnava nel caffè"], cat: "scienza" },
  { domanda: "L'imperatore Tiberio voleva i suoi cetrioli in tavola tutto l'anno, così i giardinieri li coltivavano...", rispostaVera: "in aiuole montate su ruote", balleCasa: ["dentro le stalle degli asini", "nelle acque calde delle terme", "su barche ancorate al sole"], cat: "storia" },
  { domanda: "James Dyson, prima dei famosi aspirapolvere, si fece notare inventando un attrezzo da giardino: una...", rispostaVera: "carriola con una palla per ruota", balleCasa: ["pala che scava stando seduti", "zappa con il manico a molla", "scala che cammina da sola"], cat: "invenzioni" },
  // secondo blocco del 24 dicembre 2026 (fonti in D:/SG-balla-frasi/tenute-PQRS.json, controllate a pagina aperta)
  { domanda: "Nel 1992, invitato a una mostra in un castello piemontese, l'artista Maurizio Cattelan presentò come opera...", rispostaVera: "lenzuola annodate calate dalla finestra", balleCasa: ["un buco scavato sotto il portone", "le chiavi del castello in un panino", "una scala a pioli appoggiata al muro"], cat: "italia" },
  { domanda: "Nel circolo fondato a Torre del Lago da Puccini e dai suoi amici, lo statuto diceva che il cassiere...", rispostaVera: "ha la facoltà di fuggire con la cassa", balleCasa: ["deve essere scelto tra chi non sa contare", "paga da bere ogni volta che sbaglia", "può tenere i conti soltanto in rima"], cat: "italia" },
  { domanda: "Nel 2019 il sindaco di Luzzara, in Emilia, firmò un'ordinanza per vietare...", rispostaVera: "la cattiveria, anche su internet", balleCasa: ["il broncio, soprattutto il lunedì", "i pettegolezzi, pure sottovoce", "le lamentele, perfino sul meteo"], cat: "italia" },
  { domanda: "Ad Anghiari, in Toscana, chi partecipa alla «Scampanata» e alle sei del mattino non è in piazza viene...", rispostaVera: "caricato su un carretto e portato in giro", balleCasa: ["svegliato da un secchio d'acqua gelata", "costretto a offrire la colazione a tutti", "obbligato a suonare le campane in pigiama"], cat: "italia" },
  { domanda: "Il pittore Piero di Cosimo viveva di uova sode e, per risparmiare il fuoco, le cuoceva a decine...", rispostaVera: "insieme alla colla per i suoi quadri", balleCasa: ["dentro la tinozza del bucato", "sotto la cenere del vicino fornaio", "nella stessa acqua del bagno caldo"], cat: "italia" },
  { domanda: "Il pittore fiorentino Pontormo, nel Cinquecento, aveva una camera da letto molto particolare: per entrarci...", rispostaVera: "saliva con una scala che poi tirava su", balleCasa: ["si calava dal tetto con una fune", "doveva scavalcare un grosso armadio", "strisciava sotto una porta bassissima"], cat: "italia" },
  { domanda: "Un inventore inglese brevettò un modo per irrigare il deserto australiano: far arrivare fin lì, sparate in un lunghissimo tubo...", rispostaVera: "delle palle di neve dall'Antartide", balleCasa: ["delle nuvole catturate in Scozia", "delle secchiate di mare filtrato", "delle nebbie raccolte a Londra"], cat: "invenzioni" },
  { domanda: "Nel 1986 un uomo di Brooklyn brevettò un casco trasparente in cui, attorno alla testa, stanno...", rispostaVera: "delle piantine che danno ossigeno", balleCasa: ["dei pesci rossi che calmano i nervi", "dei grilli che conciliano il sonno", "delle candele che profumano l'aria"], cat: "invenzioni" },
  { domanda: "Nel 1981 un americano brevettò un tubo per chi è bloccato dal fumo in albergo: si respira l'aria presa...", rispostaVera: "dallo scarico del water", balleCasa: ["dal frigobar della camera", "dai cuscini ben gonfi", "dalla cornetta del telefono"], cat: "invenzioni" },
  { domanda: "Nel 1879, per saltare dai palazzi in fiamme, un americano brevettò scarpe super imbottite e un paracadute da legare...", rispostaVera: "alla testa", balleCasa: ["al sedere", "alle caviglie", "ai polsi"], cat: "invenzioni" },
  { domanda: "Negli anni Trenta un'americana vendeva un congegno a molla da stringere sulla faccia per...", rispostaVera: "farsi venire le fossette", balleCasa: ["tenere su le sopracciglia", "imparare a sorridere storto", "allungarsi il mento"], cat: "invenzioni" },
  { domanda: "Il compositore Haydn, da ragazzo, fu cacciato dal coro di Vienna dopo aver...", rispostaVera: "tagliato il codino a un compagno", balleCasa: ["messo un rospo dentro l'organo", "cantato una canzonaccia a messa", "venduto le candele del maestro"], cat: "spettacolo" },
  { domanda: "Da anziano, Rossini compose quattro brani per pianoforte e li intitolò...", rispostaVera: "ravanelli, acciughe, cetriolini e burro", balleCasa: ["calli, pantofole, sbadigli e raffreddore", "lunedì, bollette, suocera e singhiozzo", "cuscino, pigiama, russare e risveglio"], cat: "spettacolo" },
  { domanda: "Alexander Graham Bell, quello del telefono, passò anni ad allevare pecore per ottenerne con...", rispostaVera: "sempre più capezzoli", balleCasa: ["la lana già a righe", "le orecchie a punta", "zampe tutte corte"], cat: "invenzioni" },
  { domanda: "Prima di inventare videogiochi come «Space Invaders», la ditta giapponese Taito fu tra le prime nel suo Paese a produrre...", rispostaVera: "la vodka", balleCasa: ["il chewing gum", "la maionese", "il borotalco"], cat: "spettacolo" },
  { domanda: "Namco, la ditta che poi creò Pac-Man, cominciò nel 1955 piazzando sul tetto di un grande magazzino...", rispostaVera: "due cavallucci a dondolo", balleCasa: ["tre gabbie di scimmiette", "un cannocchiale a monete", "quattro bilance parlanti"], cat: "spettacolo" },
  { domanda: "Il rocker Neil Young è diventato comproprietario, e ha perfino firmato brevetti, di un'azienda di...", rispostaVera: "trenini elettrici", balleCasa: ["canne da pesca", "stufe a legna", "tosaerba a mano"], cat: "spettacolo" },
  { domanda: "Nel videogioco «Desert Bus», otto ore di strada dritta nel nulla, uno dei rarissimi colpi di scena è...", rispostaVera: "un insetto spiaccicato sul parabrezza", balleCasa: ["un autostoppista vestito da gallina", "un cactus che saluta con un braccio", "una telefonata dalla mamma dell'autista"], cat: "spettacolo" },
  { domanda: "A Trento, durante le Feste Vigiliane, chi nell'ultimo anno l'ha combinata grossa rischia di finire...", rispostaVera: "in una gabbia tuffata nell'Adige", balleCasa: ["in un tino di vino davanti al Duomo", "in una botte fatta rotolare in piazza", "in una vasca di polenta tiepida"], cat: "italia" },
  { domanda: "A Mirano, vicino a Venezia, ogni novembre la piazza principale si trasforma in un gigantesco...", rispostaVera: "gioco dell'oca con sei squadre", balleCasa: ["Monopoli con gli alberghi di paglia", "Risiko con i trattori per carri armati", "Forza 4 con le botti del vino"], cat: "italia" },
  { domanda: "Il libro con cui nel 1927 il futurista Depero presentò le sue opere ha le pagine tenute insieme da...", rispostaVera: "due grossi bulloni con i dadi", balleCasa: ["un guinzaglio di cuoio rosso", "quattro mollette da bucato", "una catena da bicicletta"], cat: "italia" },
  { domanda: "L'artista Pino Pascali diventò famoso anche per degli enormi bruchi colorati, fatti mettendo in fila...", rispostaVera: "spazzoloni di plastica per pulire", balleCasa: ["paralumi presi ai mercatini", "cuscini avanzati da un albergo", "cappelli da bagno gonfiati"], cat: "italia" },
  { domanda: "Tra gli anni Venti e Trenta furono provati, montati davanti alle automobili, dei congegni per...", rispostaVera: "raccogliere al volo i pedoni", balleCasa: ["spazzare i ricci dalla strada", "annaffiare la via polverosa", "spostare di lato le galline"], cat: "invenzioni" },
  { domanda: "Nel 2001 il tennista Goran Ivanisevic vinse Wimbledon; per scaramanzia, durante il torneo, ogni mattina...", rispostaVera: "guardava i Teletubbies alla tv", balleCasa: ["stirava da solo i suoi calzini", "mangiava una cipolla cruda", "telefonava alla stessa edicola"], cat: "spettacolo" },
  { domanda: "La scimmia del pittore Rosso Fiorentino devastò la vigna dei vicini: i magistrati di Firenze la condannarono a...", rispostaVera: "girare con un peso legato addosso", balleCasa: ["portare in regalo un cesto d'uva", "vivere un mese senza frutta", "stare chiusa in casa la domenica"], cat: "italia" },
  { domanda: "Per una beffa, l'architetto Brunelleschi e i suoi amici convinsero un povero falegname di Firenze di...", rispostaVera: "essere diventato un'altra persona", balleCasa: ["aver dormito per dieci anni di fila", "essere il nipote segreto di un re", "avere una bottega anche sulla luna"], cat: "italia" },
  { domanda: "Nel 1957 i designer Castiglioni crearono un celebre sgabello da salotto usando come seduta...", rispostaVera: "il sedile di un trattore", balleCasa: ["il coperchio di una pentola", "la sella di un cammello", "il fondo di una gondola"], cat: "italia" },
  { domanda: "Quando faceva il tappezziere, il rocker Jack White nascondeva dentro i mobili dei clienti...", rispostaVera: "le sue poesie", balleCasa: ["i suoi autoritratti", "le sue figurine doppie", "i suoi denti da latte"], cat: "spettacolo" },
  { domanda: "Nel videogioco giapponese «Boktai», uscito nel 2003, per ricaricare la propria arma il giocatore doveva...", rispostaVera: "andare fuori a prendere il sole vero", balleCasa: ["soffiare forte dentro la console", "scuotere la console come un dado", "mettere la console nel freezer"], cat: "spettacolo" },
  { domanda: "Nel 1995, per lanciare in America il videogioco «EarthBound», le pubblicità puntarono su uno slogan stranissimo...", rispostaVera: "«questo gioco puzza»", balleCasa: ["«questo gioco russa»", "«questo gioco morde»", "«questo gioco è bollito»"], cat: "spettacolo" },
  { domanda: "Nel 1954 il primo ruggito di Godzilla non venne da nessun animale: fu ottenuto...", rispostaVera: "strofinando un guanto su un contrabbasso", balleCasa: ["soffiando dentro un tubo della grondaia", "trascinando un armadio su delle piastrelle", "facendo gargarismi dentro un secchio vuoto"], cat: "spettacolo" },
  { domanda: "Alex James, bassista dei Blur diventato casaro in campagna, ha dato a un suo formaggio erborinato il nome di...", rispostaVera: "una canzone dei New Order", balleCasa: ["un personaggio dei Simpson", "un vecchio arbitro inglese", "una marca di motorini"], cat: "spettacolo" },
  { domanda: "Jacques Plante, leggendario portiere di hockey canadese, aveva l'abitudine di...", rispostaVera: "farsi a maglia i berretti di lana", balleCasa: ["stirarsi da solo le divise di gara", "allevare canarini nello spogliatoio", "cucinare crêpes prima delle partite"], cat: "spettacolo" },
  { domanda: "Nel 1973 Rosey Grier, colosso del football americano, pubblicò un libro per insegnare agli uomini...", rispostaVera: "a ricamare", balleCasa: ["a farsi la permanente", "a cambiare i pannolini", "a stirare i calzini"], cat: "spettacolo" },
  { domanda: "Nel 1999 un americano brevettò un modo per portarsi a spasso i criceti senza mai perderli di vista:...", rispostaVera: "un gilet pieno di tubi trasparenti", balleCasa: ["un paio di scarpe con la zeppa abitabile", "un bastone da passeggio tutto cavo", "una cintura con sei casette"], cat: "invenzioni" },
  { domanda: "Nel 1980 un americano brevettò due tubi con i laccetti, da mettere al cane perché...", rispostaVera: "non intinga le orecchie nella pappa", balleCasa: ["non senta i botti di Capodanno", "possa nuotare senza bagnarsi i timpani", "tenga sempre le orecchie dritte"], cat: "invenzioni" },
  { domanda: "A Offida, nelle Marche, a Carnevale la folla corre dietro a un finto bue; la festa finisce quando il bue viene...", rispostaVera: "portato a toccare una colonna con le corna", balleCasa: ["portato a fare il bagno nella fontana", "portato a dormire nel letto del sindaco", "portato a fare un brindisi in municipio"], cat: "italia" },
  { domanda: "L'artista torinese Alighiero Boetti, a un certo punto della sua carriera, cominciò a firmarsi...", rispostaVera: "come se fosse due persone diverse", balleCasa: ["con l'impronta del suo naso", "usando il nome del suo portinaio", "con il numero di telefono di casa"], cat: "italia" },
  { domanda: "Al Carnevale di Laza, in Galizia, uno dei momenti più attesi è quando sulla folla in piazza si lanciano...", rispostaVera: "formiche vive e arrabbiate", balleCasa: ["calzini sporchi e spaiati", "sardine salate e unte", "cipolle marce e molli"], cat: "mondo" },
  { domanda: "Ad Anguiano, in Spagna, durante la festa del paese alcuni ballerini scendono una ripida stradina...", rispostaVera: "girando come trottole sui trampoli", balleCasa: ["seduti su sedie senza gambe", "rotolando dentro botti di vino", "saltellando chiusi nei sacchi"], cat: "mondo" },
  { domanda: "A Ottery St Mary, in Inghilterra, ai primi di novembre la gente corre per le strade affollate portandosi in spalla...", rispostaVera: "barili di catrame in fiamme", balleCasa: ["pecore vestite a festa", "vecchie vasche piene di birra", "il sindaco seduto in poltrona"], cat: "mondo" },
  { domanda: "A Hallaton, in Inghilterra, a Pasquetta, prima della grande zuffa coi barili di birra contro il paese vicino, sulla folla si lancia...", rispostaVera: "un pasticcio di lepre", balleCasa: ["un budino di prugne", "una torta di rape", "un polpettone di anguilla"], cat: "mondo" },
  { domanda: "Negli anni Novanta il sindaco di Bogotà, per rimettere in riga automobilisti e pedoni indisciplinati, mandò agli incroci...", rispostaVera: "dei mimi che li prendevano in giro", balleCasa: ["delle nonne che li sgridavano", "dei tenori che cantavano i loro errori", "dei clown che li inzuppavano d'acqua"], cat: "mondo" },
  { domanda: "Nel 1906 lo scienziato Francis Galton scrisse alla serissima rivista «Nature» per spiegare il metodo scientifico di...", rispostaVera: "tagliare una torta rotonda", balleCasa: ["inzuppare un biscotto secco", "piegare una camicia pulita", "sbucciare un'arancia intera"], cat: "scienza" },
  { domanda: "Il fisico americano Robert Wood faceva correre il suo gatto dentro il lungo tubo di un suo strumento scientifico per...", rispostaVera: "togliere le ragnatele", balleCasa: ["scaldare bene l'aria", "lucidarne le pareti", "caricarlo di elettricità"], cat: "scienza" },
  { domanda: "Nel 1875 l'americano Paul Boyton attraversò la Manica senza barca e senza nuotare davvero: lo fece...", rispostaVera: "pagaiando in una tuta gonfiabile", balleCasa: ["remando dentro un pianoforte", "seduto su una botte a vela", "trainato da un grosso aquilone"], cat: "storia" },
  { domanda: "Il maschio della monachella nera, un uccellino che vive anche in Spagna, per fare colpo sulla compagna...", rispostaVera: "trasporta un mucchio di sassi", balleCasa: ["colleziona tappi colorati", "finge di essere ferito", "si rotola nella lavanda"], cat: "animali" },
  { domanda: "Secondo gli studiosi, certi oranghi del Borneo, quando lanciano l'allarme, si mettono delle foglie davanti alla bocca per...", rispostaVera: "sembrare più grossi", balleCasa: ["non sputacchiare i vicini", "sembrare dei pappagalli", "tenere lontani i moscerini"], cat: "animali" },
  { domanda: "In Australia il cacatua delle palme, per conquistare la femmina, si fabbrica con un rametto...", rispostaVera: "una bacchetta e suona il tamburo", balleCasa: ["un pettine e si fa il ciuffo", "una canna e pesca un regalo", "uno spazzolino e pulisce il nido"], cat: "animali" },
  { domanda: "Charles Babbage, il matematico considerato il padre del computer, condusse per anni una battaglia furiosa contro...", rispostaVera: "i suonatori di organetto per strada", balleCasa: ["i piccioni sui davanzali di Londra", "i fornai che vendevano pane storto", "le signore con cappelli troppo alti"], cat: "storia" },
  { domanda: "Nel 1894 Annie Kopchovsky partì per fare il giro del mondo in bici e, in cambio di 100 dollari, accettò di farsi chiamare come...", rispostaVera: "un'acqua minerale", balleCasa: ["un lucido da scarpe", "un sapone per cavalli", "una colla per dentiere"], cat: "storia" },
  { domanda: "Lo scienziato inglese Francis Galton, per fare la mappa delle donne più belle del suo Paese, girava per strada...", rispostaVera: "bucando di nascosto un foglietto in tasca", balleCasa: ["contando i sassolini infilati in una scarpa", "tossendo in codice a un assistente nascosto", "facendo nodi segreti alla propria cravatta"], cat: "scienza" },
  { domanda: "Nel Seicento il medico italiano Santorio, per una sua ricerca, passò circa trent'anni a mangiare e lavorare spesso...", rispostaVera: "seduto sopra una bilancia", balleCasa: ["immerso in una tinozza tiepida", "a testa in giù come i pipistrelli", "chiuso dentro un armadio di vetro"], cat: "scienza" },
  { domanda: "In Islanda, secondo un'usanza raccontata nell'Ottocento, per accogliere il mese di Þorri il contadino doveva girare intorno a casa...", rispostaVera: "saltellando con una sola gamba nei pantaloni", balleCasa: ["camminando con un secchio pieno sulla testa", "gattonando con un pesce crudo fra i denti", "ruzzolando con le calze infilate sulle mani"], cat: "mondo" },
  { domanda: "In Estonia a Carnevale si va in slittino: secondo la vecchia tradizione, più lunga è la scivolata, più...", rispostaVera: "crescerà alto il lino", balleCasa: ["faranno latte le mucche", "sarà dolce la birra", "durerà il fidanzamento"], cat: "mondo" },
  { domanda: "In Argentina «ñoqui», cioè gnocco, è anche il soprannome che si dà a chi...", rispostaVera: "prende lo stipendio senza lavorare mai", balleCasa: ["si addormenta sempre sul divano degli altri", "scoppia a piangere a tutti i matrimoni", "arriva alle feste solo quando si mangia"], cat: "mondo" },
  { domanda: "A Montpelier, negli Stati Uniti, da decenni c'è una gara in cui dei bambini vincono premi presentando ai giudici...", rispostaVera: "le scarpe da ginnastica più puzzolenti", balleCasa: ["i calzini più bucati della scuola", "le ginocchia più sbucciate della città", "le magliette più macchiate di sugo"], cat: "mondo" },
  { domanda: "Nello Yucatán, in Messico, c'è chi porta appuntato sul vestito, legato a una catenella, uno speciale gioiello:...", rispostaVera: "un coleottero vivo ornato di pietruzze", balleCasa: ["un peperoncino vero laccato d'oro", "un dente di giaguaro con lo specchietto", "una minuscola boccetta di cioccolata"], cat: "mondo" },
  { domanda: "In Giappone la provincia di Yamagata ha approvato nel 2024 una norma, senza multe, che invita i cittadini a...", rispostaVera: "ridere almeno una volta al giorno", balleCasa: ["salutare gli alberi ogni mattina", "cantare sotto la doccia ogni sera", "abbracciare un collega il venerdì"], cat: "mondo" },
  { domanda: "In un paesino australiano c'è un campionato in cui due sfidanti, a quattro zampe uno di fronte all'altro,...", rispostaVera: "fanno il tiro alla fune con il collo", balleCasa: ["si spingono usando solamente la fronte", "si rubano le calze a vicenda coi denti", "si soffiano in faccia una piuma di emù"], cat: "mondo" },
  { domanda: "Il compositore Erik Satie aveva due pianoforti messi uno sopra l'altro: suonava quello sotto e usava l'altro per...", rispostaVera: "tenerci le lettere mai aperte", balleCasa: ["allevarci una famiglia di topi", "stagionarci salami e formaggi", "nasconderci le scarpe infangate"], cat: "storia" },
  { domanda: "Il filosofo Jeremy Bentham chiamava il suo gatto «Sir John»; quando il micio mise la testa a posto, lo promosse a...", rispostaVera: "reverendo dottore", balleCasa: ["ammiraglio in congedo", "giudice supremo", "console onorario"], cat: "storia" },
  { domanda: "Lo scrittore Roald Dahl teneva in bella mostra sulla scrivania, come un soprammobile,...", rispostaVera: "un pezzo della sua stessa anca", balleCasa: ["un dente del suo vecchio cane", "un'unghia del suo alluce sinistro", "una ciocca della sua prima barba"], cat: "storia" },
  { domanda: "Gli svassi, uccelli di lago, fanno mangiare ai loro pulcini appena nati, oltre ai pesciolini, anche...", rispostaVera: "le proprie piume", balleCasa: ["le alghe del nido", "i gusci delle uova", "le lumache intere"], cat: "animali" },
  { domanda: "Uno studio del 2023 sui pinguini antartici che covano ha scoperto che ogni giorno fanno più di diecimila...", rispostaVera: "pisolini di quattro secondi", balleCasa: ["inchini di due secondi ai vicini", "starnuti di tre secondi per il sale", "giretti di cinque passi intorno al nido"], cat: "animali" },
  { domanda: "Allo zoo di Berlino un'elefantessa si fa la doccia col tubo dell'acqua, e una compagna più giovane è stata filmata mentre...", rispostaVera: "lo piegava per chiuderle l'acqua", balleCasa: ["lo puntava contro i visitatori", "lo nascondeva sotto il fieno", "glielo sfilava per lavarsi le zampe"], cat: "animali" },
  { domanda: "In Australia degli studiosi misero a cinque gazze dei piccoli localizzatori con l'imbracatura, ma gli uccelli...", rispostaVera: "se li slacciarono a vicenda", balleCasa: ["se li scambiarono per giorni", "se li portarono dritti nel nido", "se li contesero a beccate"], cat: "animali" },
  { domanda: "In Giappone si è visto che certi pesciolini pulitori, prima di decidere se attaccare un rivale, vanno a...", rispostaVera: "guardarsi allo specchio", balleCasa: ["gonfiare le guance sul fondo", "fare tre capriole di fila", "nascondersi in una conchiglia"], cat: "animali" },
  { domanda: "In California certi scoiattoli di terra masticano ___ e poi si leccano tutto il pelo.", rispostaVera: "vecchie pelli di serpente", balleCasa: ["vecchie penne di gufo", "foglie di menta selvatica", "radici di cipolla puzzolente"], cat: "animali" },
  { domanda: "In Vietnam certe api, quando girano i calabroni giganti, vanno a raccogliere ___ da spalmare all'ingresso del nido.", rispostaVera: "cacca di altri animali", balleCasa: ["polpa di peperoncino", "bava di grosse lumache", "cenere di vecchi falò"], cat: "animali" },
  { domanda: "Nell'Ottocento lo studioso inglese John Lubbock insegnò al suo barboncino Van a chiedergli da mangiare...", rispostaVera: "portandogli un cartoncino scritto", balleCasa: ["suonandogli un campanello d'ottone", "sventolando un fazzoletto rosso", "battendo la zampa su tre tasti"], cat: "scienza" },
  { domanda: "In Michigan va avanti dal 1879 un esperimento: ogni tanti anni gli scienziati vanno in un posto segreto a...", rispostaVera: "dissotterrare bottiglie piene di semi", balleCasa: ["pesare un masso lasciato nel bosco", "assaggiare un barile di aceto antico", "dissotterrare casse di formaggi"], cat: "scienza" },
  { domanda: "In Olanda lasciarono all'aperto delle ruote per criceti: oltre ai topi selvatici, ci salirono perfino...", rispostaVera: "rane e lumache", balleCasa: ["talpe e ricci", "gazze e merli", "rospi e tartarughe"], cat: "scienza" },
  { domanda: "Degli scienziati, partendo dal DNA di un vecchio campione conservato a Harvard, sono riusciti a far tornare...", rispostaVera: "il profumo di un fiore estinto", balleCasa: ["il colore di una farfalla estinta", "il verso di un uccello estinto", "il sapore di una mela estinta"], cat: "scienza" },
  { domanda: "Nel 2017, nella piramide di Cheope, gli studiosi hanno scoperto un enorme vuoto nascosto grazie a...", rispostaVera: "particelle piovute dallo spazio", balleCasa: ["microfoni piantati nella sabbia", "termometri infilati tra le pietre", "tamburi suonati nelle gallerie"], cat: "scienza" },
  { domanda: "Al Gran Sasso, per proteggere un delicatissimo esperimento di fisica, hanno usato il piombo recuperato da...", rispostaVera: "una nave romana affondata", balleCasa: ["un organo del Seicento", "una vecchia tipografia", "migliaia di soldatini"], cat: "scienza" },
  { domanda: "Nel 2013 la NASA, per provare a comunicare col laser, spedì a una sonda che girava attorno alla Luna...", rispostaVera: "un'immagine della Gioconda", balleCasa: ["la ricetta della pizza margherita", "la foto di un gattino assonnato", "lo spartito di «Volare»"], cat: "scienza" },
  { domanda: "Nel 1891 un fornaio francese, Sylvain Dornon, andò da Parigi fino a Mosca in 58 giorni...", rispostaVera: "camminando sui trampoli", balleCasa: ["spingendo una carriola", "pedalando su un triciclo", "saltellando con un bastone"], cat: "storia" },
  { domanda: "Il dotto inglese Samuel Johnson, ormai cinquantenne, un giorno in campagna si svuotò le tasche e...", rispostaVera: "rotolò giù per una collina", balleCasa: ["si arrampicò in cima a un melo", "si tuffò vestito in uno stagno", "ballò sul tetto di un fienile"], cat: "storia" },
  { domanda: "Il compositore norvegese Edvard Grieg, prima di salire sul palco, per scaramanzia...", rispostaVera: "strofinava la schiena a una rana finta", balleCasa: ["mordicchiava un bottone d'argento", "annusava una fetta di salmone affumicato", "strofinava un vecchio dado di legno"], cat: "storia" },
  // terzo blocco del 24 dicembre 2026 (fonti in D:/SG-balla-frasi/tenute-TWUV.json, controllate a pagina aperta)
  { domanda: "In un paesino della Cornovaglia, un bar ha esposto per anni su una mensola, ciascuno sotto una campanella di vetro,...", rispostaVera: "gli avanzi di cibo lasciati dai vip", balleCasa: ["i tappi delle bottiglie stappate ai matrimoni", "i denti da latte dei figli dei clienti", "le briciole dei dolci che hanno vinto gare"], cat: "mondo" },
  { domanda: "L'attore Gary Burghoff, il caporale Radar della serie M*A*S*H, ha inventato e brevettato un aggeggio che serve a...", rispostaVera: "attirare i pesci per chi va a pesca", balleCasa: ["calmare i cani durante i temporali", "scovare le talpe sotto il prato", "chiamare le galline all'ora di cena"], cat: "invenzioni" },
  { domanda: "Nel 1882 un americano brevettò una sveglia che, quando suona, fa cadere in testa a chi dorme tanti...", rispostaVera: "pezzetti di sughero", balleCasa: ["cucchiaini di legno", "sacchetti di fagioli", "rotoli di calzini"], cat: "invenzioni" },
  { domanda: "In un laboratorio americano alcuni ricercatori hanno insegnato a distinguere il blues dalla musica classica a...", rispostaVera: "tre carpe giapponesi", balleCasa: ["due maialini vietnamiti", "quattro galline padovane", "tre tartarughe greche"], cat: "scienza" },
  { domanda: "In Germania, per studiare come funziona il loro cervello, hanno fatto ascoltare Bach dentro la risonanza magnetica a...", rispostaVera: "cinque giovani coccodrilli", balleCasa: ["cinque anziani pappagalli", "sei paffute marmotte", "quattro pigri fenicotteri"], cat: "scienza" },
  { domanda: "A Londra la signora Ruth Belville, fino al 1940 circa, si guadagnava da vivere facendo il giro dei clienti per portare loro...", rispostaVera: "l'ora esatta nella borsetta", balleCasa: ["l'aria di mare in un barattolo", "l'acqua santa in una teiera", "i pettegolezzi di corte a voce"], cat: "storia" },
  { domanda: "A Elva, in Piemonte, molti uomini nella brutta stagione giravano per i paesi a comprare dalle donne perfino...", rispostaVera: "i capelli rimasti nei pettini", balleCasa: ["i bottoni persi sotto i letti", "le piume uscite dai cuscini", "le croste avanzate nei piatti"], cat: "italia" },
  { domanda: "In Ohio un reverendo, dopo un regalo della moglie, riempì un capanno in giardino con migliaia di...", rispostaVera: "temperamatite", balleCasa: ["schiaccianoci", "apribottiglie", "portachiavi"], cat: "mondo" },
  { domanda: "Nel 1937 un negoziante della Carolina del Nord costruì davanti alla bottega una macchina a manovella che serviva a...", rispostaVera: "farsi prendere a calci nel sedere", balleCasa: ["farsi pettinare i capelli da soli", "farsi stringere la mano da un guanto", "farsi togliere gli stivali al volo"], cat: "mondo" },
  { domanda: "Un negoziante americano raccolse 900 barattoli per il «viaggio su Marte» promesso per scherzo da una crema da barba. La ditta lo spedì...", rispostaVera: "in una cittadina tedesca di nome Moers", balleCasa: ["in un deserto rosso del Nevada", "in un villaggio siciliano detto Marte", "in cima a un planetario di Chicago"], cat: "storia" },
  { domanda: "In un ufficio di un planetario universitario del Michigan si nasconde un piccolo museo dedicato soltanto...", rispostaVera: "alle salviettine umidificate", balleCasa: ["alle gomme da cancellare usate", "alle stringhe da scarpe spaiate", "ai bicchierini di plastica"], cat: "mondo" },
  { domanda: "Per uno studio pubblicato nel 2016, dieci pinguini reali belli grassi sono stati messi dagli scienziati a...", rispostaVera: "camminare su un tapis roulant", balleCasa: ["salire e scendere da una scaletta", "dormire in una cella frigorifera", "nuotare in una piscina olimpica"], cat: "animali" },
  { domanda: "La IBM nel 2001 ottenne un brevetto per un sistema pensato per chi viaggia in aereo, che permette di...", rispostaVera: "prenotare il turno per il gabinetto", balleCasa: ["ordinare il silenzio al vicino di posto", "votare il film da vedere in cabina", "scambiare il sedile con uno sconosciuto"], cat: "invenzioni" },
  { domanda: "Nel 2018 a Manchester, per imparare a costruire piccoli robot, dei ricercatori hanno insegnato a saltare a comando a...", rispostaVera: "un ragno di nome Kim", balleCasa: ["una pulce di nome Bob", "una rana di nome Lola", "un grillo di nome Max"], cat: "scienza" },
  { domanda: "Nel castello di Leeds, in Inghilterra, c'è un museo dove si ammirano, alcuni vecchi di secoli,...", rispostaVera: "i collari dei cani", balleCasa: ["i pettini dei re", "le pantofole dei cuochi", "i tappi delle botti"], cat: "mondo" },
  { domanda: "Il collezionista italiano Edoardo Flores ha raccolto, da quasi 200 Paesi, migliaia di...", rispostaVera: "cartellini «non disturbare»", balleCasa: ["sottobicchieri macchiati", "saponette mai scartate", "biglietti del tram timbrati"], cat: "italia" },
  { domanda: "Nel 1907 una marca di cereali promise alle signore di New York una scatola in omaggio se, di mercoledì, dal droghiere avessero...", rispostaVera: "fatto l'occhiolino al commesso", balleCasa: ["cantato una strofa allo sportello", "baciato la mano al proprietario", "fatto il verso del gallo in coda"], cat: "storia" },
  { domanda: "Sull'Altopiano di Asiago, alla sagra di San Marco, i ragazzi innamorati regalavano alle ragazze come pegno...", rispostaVera: "un fischietto di terracotta", balleCasa: ["un mestolo di legno inciso", "una zolla di terra fiorita", "un salame legato col nastro"], cat: "italia" },
  { domanda: "All'Università di Tokyo, per progettare robot che annusano, hanno messo al volante di una macchinetta...", rispostaVera: "una falena maschio innamorata", balleCasa: ["una lumaca reduce da un pranzo", "una formica rimasta senza amiche", "una mosca ghiotta di formaggio"], cat: "scienza" },
  { domanda: "In Giappone, di chi non riesce a mangiare o bere cose bollenti si dice che ha...", rispostaVera: "la lingua di gatto", balleCasa: ["la bocca di neonato", "il palato di farfalla", "i denti di coniglio"], cat: "mondo" },
  { domanda: "Nel 2019 in Giappone hanno creato una coda robotica per aiutare gli anziani a non cadere, copiando la coda di...", rispostaVera: "un cavalluccio marino", balleCasa: ["un canguro rosso", "uno scoiattolo volante", "un castoro canadese"], cat: "invenzioni" },
  { domanda: "A McLean, in Texas, c'è un museo dedicato al filo spinato, ospitato in un edificio che prima era una fabbrica di...", rispostaVera: "reggiseni", balleCasa: ["dentiere", "parrucche", "fisarmoniche"], cat: "mondo" },
  { domanda: "Negli Stati Uniti un'arpista ha fondato un piccolo museo dedicato soltanto...", rispostaVera: "al cibo bruciato", balleCasa: ["alle pentole bucate", "ai mestoli storti", "ai coperchi spaiati"], cat: "mondo" },
  { domanda: "In Colombia, di chi si mette da solo nella condizione di farsi fregare, per esempio sventolando il telefono, si dice che sta dando...", rispostaVera: "papaya", balleCasa: ["mango", "cocco", "ananas"], cat: "mondo" },
  { domanda: "In Mongolia, avvicinandosi alla tenda di qualcuno, invece di chiedere «permesso?» per tradizione si grida: «___»", rispostaVera: "tenete il cane!", balleCasa: ["coprite il latte!", "ho già mangiato!", "vengo senza sella!"], cat: "mondo" },
  { domanda: "In Cambogia, quando due trenini di bambù si incontrano sull'unico binario, quello col carico più leggero...", rispostaVera: "viene smontato e tolto dai binari", balleCasa: ["torna in retromarcia fino al via", "paga da bere all'equipaggio dell'altro", "viene caricato sopra quello pesante"], cat: "mondo" },
  { domanda: "Alle isole Trobriand, in Papua Nuova Guinea, il cricket è stato reinventato con danze e canti, e per regola alla fine...", rispostaVera: "vince sempre la squadra di casa", balleCasa: ["vince chi ha ballato peggio", "vincono sempre i più anziani", "si scambiano le squadre e si rifà"], cat: "spettacolo" },
  { domanda: "Intorno al 1970 il regno di Tonga, nell'Oceano Pacifico, stupì i collezionisti con dei francobolli adesivi...", rispostaVera: "a forma di banana", balleCasa: ["a forma di infradito", "a forma di ukulele", "a forma di dentiera"], cat: "invenzioni" },
  { domanda: "Nel 2017 un paesino del Québec è finito nel Guinness dei primati perché nel suo nome ufficiale ci sono...", rispostaVera: "due punti esclamativi", balleCasa: ["tre punti interrogativi", "due parentesi tonde", "cinque lettere Q"], cat: "mondo" },
  { domanda: "Nel deserto della Namibia c'è una pianta che può vivere più di mille anni e che in tutta la sua vita ha soltanto...", rispostaVera: "due foglie", balleCasa: ["un fiore", "tre spine", "sei petali"], cat: "animali" },
  { domanda: "Nella stagione degli amori un uccello marino dell'Alaska, un'alchetta col ciuffo, emana un forte profumo di...", rispostaVera: "mandarino", balleCasa: ["liquirizia", "popcorn", "vaniglia"], cat: "animali" },
  { domanda: "In Madagascar una bevanda di tutti i giorni si prepara versando acqua bollente su...", rispostaVera: "il riso bruciato sul fondo della pentola", balleCasa: ["le bucce di vaniglia messe a seccare", "la cenere dolce del focolare di casa", "le foglie usate per cuocere il pesce"], cat: "invenzioni" },
  { domanda: "In Cile il ragazzo con cui esci si chiama «pololo», che è anche il nome di...", rispostaVera: "un coleottero", balleCasa: ["un dolce fritto", "un pesce di fiume", "un berretto di lana"], cat: "mondo" },
  { domanda: "A Hum, in Croazia, una delle cittadine più piccole del mondo, ogni anno si sceglie il sindaco...", rispostaVera: "incidendo tacche su un bastone", balleCasa: ["lanciando sassi dentro una botte", "infilando fagioli in un cappello", "con un torneo di braccio di ferro"], cat: "mondo" },
  { domanda: "In Kazakistan, quando un bambino comincia a camminare, si fa una festa in cui...", rispostaVera: "gli legano i piedi e poi tagliano il filo", balleCasa: ["gli ungono le piante dei piedi col burro", "gli infilano gli stivali del nonno", "gli fanno calpestare una torta di riso"], cat: "mondo" },
  { domanda: "Sugli altipiani del Perù c'è chi mangia le patate appena raccolte intingendole in una salsa di acqua, sale e...", rispostaVera: "argilla", balleCasa: ["cenere", "muschio", "cactus"], cat: "mondo" },
  { domanda: "In Lettonia, di uno che sta raccontando un sacco di frottole si dice che sta...", rispostaVera: "soffiando anatroccoli", balleCasa: ["pettinando rane", "vendendo nebbia", "ferrando zanzare"], cat: "mondo" },
  { domanda: "Chi entra a Palau, nel Pacifico, deve firmare sul passaporto una promessa di rispettare la natura, rivolta...", rispostaVera: "ai bambini delle isole", balleCasa: ["ai pesci della laguna", "alle tartarughe marine", "agli anziani del villaggio"], cat: "mondo" },
  { domanda: "Sulla banconota da tre dollari delle Isole Cook è disegnata una ragazza che...", rispostaVera: "cavalca uno squalo", balleCasa: ["bacia un polpo", "pettina una tartaruga", "suona una conchiglia"], cat: "mondo" },
  { domanda: "A El Alto, in Bolivia, alcuni palazzi coloratissimi hanno una facciata che sembra...", rispostaVera: "un robot dei Transformers", balleCasa: ["un lama con gli occhiali", "un gigantesco flipper", "una fisarmonica aperta"], cat: "mondo" },
  { domanda: "In Bulgaria c'è chi, vista la prima cicogna, mette il braccialetto portafortuna di marzo sotto un sasso e più tardi torna a...", rispostaVera: "guardare quali insetti ci sono sotto", balleCasa: ["vedere se il filo bianco è diventato verde", "contare quanti nodi si sono sciolti", "controllare se una capra lo ha mangiato"], cat: "mondo" },
  { domanda: "In Armenia, quando gli sposi arrivano a casa, la mamma dello sposo mette sulle loro spalle...", rispostaVera: "larghe sfoglie di pane", balleCasa: ["lunghi rami di albicocco", "rossi tappetini di lana", "grosse trecce di aglio"], cat: "mondo" },
  { domanda: "Il maluro, un uccellino australiano, mentre cova insegna ai piccoli ancora dentro l'uovo...", rispostaVera: "una parola d'ordine", balleCasa: ["il verso del gatto", "la strada per l'acqua", "il richiamo del falco"], cat: "animali" },
  { domanda: "C'è un melone africano che matura sottoterra e che, per spargere i suoi semi, si affida a...", rispostaVera: "un animale che mangia formiche", balleCasa: ["una talpa che non ci vede", "un serpente che ingoia uova", "un uccello che scava col becco"], cat: "animali" },
  { domanda: "A Tallinn, in Estonia, c'è una grande torre medievale il cui nome significa...", rispostaVera: "«sbircia in cucina»", balleCasa: ["«paga la birra»", "«zitta, suocera»", "«gamba di capra»"], cat: "storia" },
  { domanda: "Per rinfrescarsi quando fa molto caldo, l'echidna, un animaletto australiano pieno di aculei...", rispostaVera: "fa le bolle col naso", balleCasa: ["si sventola con le orecchie", "dorme a pancia all'aria", "si lecca le zampe davanti"], cat: "animali" },
  { domanda: "Alla fiera delle miniature di La Paz, in Bolivia, a chi cerca l'anima gemella si regala...", rispostaVera: "un galletto o una gallinella", balleCasa: ["una chiavetta o un lucchettino", "una scarpetta o uno scarponcino", "un cucchiaino o una forchettina"], cat: "mondo" },
  { domanda: "In Kirghizistan c'è un gioco a cavallo in cui un ragazzo insegue una ragazza per baciarla: se non ci riesce, lei...", rispostaVera: "lo insegue e lo prende a frustate", balleCasa: ["lo insegue e gli ruba uno stivale", "lo insegue e gli tira le orecchie", "lo insegue e gli sporca la faccia"], cat: "spettacolo" },
  { domanda: "Chi va a cavalcare in Islanda, per non far ammalare i cavalli del posto, non può portarsi da casa nemmeno...", rispostaVera: "i guanti da equitazione già usati", balleCasa: ["i calzini di lana già usati", "un cappello da cowboy già usato", "i fazzoletti di stoffa già usati"], cat: "animali" },
  { domanda: "A Nakashibetsu, cittadina del Giappone, un'ordinanza comunale chiede che alle feste il brindisi si faccia...", rispostaVera: "con un bicchiere di latte", balleCasa: ["con una tazza di brodo", "con un succo di carota", "con un bicchierino d'aceto"], cat: "mondo" },
  { domanda: "Nel 2009 il sindaco di Granville, in Normandia, firmò un'ordinanza per vietare spiagge e bagni in mare...", rispostaVera: "agli elefanti", balleCasa: ["ai dromedari", "agli struzzi", "ai suonatori di tromba"], cat: "mondo" },
  { domanda: "Nel 2021 il sindaco di Cerdon, paesino francese, stufo delle lamentele, firmò un'ordinanza che vietava...", rispostaVera: "alla neve di cadere", balleCasa: ["ai galli di cantare", "al vento di soffiare", "alle campane di suonare"], cat: "mondo" },
  { domanda: "In «Terminator 2», il rumore del robot di metallo liquido che passa tra le sbarre è in realtà quello di...", rispostaVera: "cibo per cani che esce dal barattolo", balleCasa: ["maionese spremuta fuori da un tubetto", "una ventosa staccata dal lavandino", "una spugna strizzata in una bacinella"], cat: "spettacolo" },
  { domanda: "Per registrare certi cori di «Billie Jean», il tecnico del suono fece cantare Michael Jackson...", rispostaVera: "dentro un tubo di cartone", balleCasa: ["dentro un secchio di plastica", "dentro un armadio di legno", "dentro un imbuto di latta"], cat: "spettacolo" },
  { domanda: "In Baviera c'è un campionato in cui due uomini seduti a un tavolo provano a trascinarsi a vicenda tirando...", rispostaVera: "un cappio di cuoio con un solo dito", balleCasa: ["un salame legato con i soli denti", "una sciarpa di lana col solo mento", "una catena di ferro col solo pollice"], cat: "mondo" },
  { domanda: "Nel 1998 negli Stati Uniti fu brevettato un paio di collant che, contro le smagliature, aveva...", rispostaVera: "una terza gamba di scorta", balleCasa: ["un tubetto di colla in vita", "una toppa di riserva in tasca", "un rocchetto di filo nel tallone"], cat: "invenzioni" },
  { domanda: "In un parco inglese con duemila nanetti da giardino ai visitatori si prestava un cappello a punta, per...", rispostaVera: "non mettere in imbarazzo i nani", balleCasa: ["non farli scappare di notte", "non confonderli coi giardinieri", "non disturbare le talpe di casa"], cat: "mondo" },
  { domanda: "Nel 2006 le Poste austriache misero in vendita un francobollo tondo con incollata sopra...", rispostaVera: "vera polvere di meteorite", balleCasa: ["vera sabbia del Danubio", "vera segatura di larice", "vere briciole di torta Sacher"], cat: "invenzioni" },
  { domanda: "Lo zar Paolo I di Russia, che detestava le mode francesi, vietò ai sudditi di andare in giro con...", rispostaVera: "il cappello tondo", balleCasa: ["i guanti gialli", "il parasole viola", "il fiore all'occhiello"], cat: "storia" },
  { domanda: "Nel 2021 l'aeroporto di Amsterdam, per tenere le oche lontane dalle piste, ha provato a mettere al lavoro...", rispostaVera: "una ventina di maiali", balleCasa: ["una ventina di lama", "una ventina di struzzi", "una ventina di volpi"], cat: "animali" },
  { domanda: "A New York una biblioteca pubblica ha deciso di prestare, con la stessa tessera dei libri, anche...", rispostaVera: "cravatte per i colloqui", balleCasa: ["sci per la settimana bianca", "ombrelli per la pioggia", "fisarmoniche per le serenate"], cat: "mondo" },
  { domanda: "Nel 2019 una cittadina canadese si mobilitò con tanto di sindaco perché in Norvegia era spuntata...", rispostaVera: "un'alce più alta della loro", balleCasa: ["un'oca più grande della loro", "un'aragosta più lunga della loro", "una trota più grossa della loro"], cat: "mondo" },
  { domanda: "Vicino a un aeroporto del Belgio, un albergo offriva a chi viaggia da solo, per pochi euro a notte, la compagnia di...", rispostaVera: "un pesce rosso", balleCasa: ["un coniglio nano", "un canarino giallo", "un pappagallo muto"], cat: "animali" },
  { domanda: "Il tecnico americano George Aldrich ha fatto parte per decenni di una squadra della NASA che, prima dei lanci, aveva il compito di...", rispostaVera: "annusare le cose che vanno in orbita", balleCasa: ["assaggiare le merende degli astronauti", "stirare le tute che vanno in orbita", "contare i bottoni di ogni tuta spaziale"], cat: "scienza" },
  { domanda: "Prima di diventare un attore tutto muscoli, Terry Crews nella sua città natale lavorò anche come...", rispostaVera: "disegnatore di processi in aula", balleCasa: ["pittore di insegne di macellerie", "animatore di feste per bambini", "truccatore in un'agenzia funebre"], cat: "spettacolo" },
  { domanda: "In Florida, nel 2026, un vice sceriffo alle prese con un fuggitivo finì per mettere le manette alle zampe di...", rispostaVera: "un emù che scalciava", balleCasa: ["un lama che sputava", "un maiale che mordeva", "un tacchino che beccava"], cat: "animali" },
  { domanda: "In Germania una pecora salì su un autobus fermo in deposito, e i poliziotti finirono per accompagnarla...", rispostaVera: "dentro il lavaggio a spazzole", balleCasa: ["fino al capolinea in centro", "a fare il pieno di gasolio", "davanti alla scuola del paese"], cat: "animali" },
  { domanda: "Nel 2008 la ditta Hime & Company di Tokyo dava permessi pagati per cuore spezzato, e anche mattine libere per...", rispostaVera: "correre ai saldi", balleCasa: ["andare dal parrucchiere", "portare il gatto a spasso", "provare i videogiochi nuovi"], cat: "mondo" },
  { domanda: "Nel 2012 il paesino francese di Pincé, per diminuire la spazzatura, ha regalato a ogni famiglia che lo voleva...", rispostaVera: "due galline", balleCasa: ["due conigli", "due tritacarne", "due sacchi di lombrichi"], cat: "mondo" },
  { domanda: "Nella cittadina tedesca di Friedberg, su alcuni semafori, al posto del solito omino per i pedoni, si illumina...", rispostaVera: "Elvis che balla", balleCasa: ["un cuoco col würstel", "un vigile coi baffoni", "una mucca al pascolo"], cat: "mondo" },
  { domanda: "Nel 1986 un corvo ufficiale della Torre di Londra fu cacciato e spedito in uno zoo del Galles per cattiva condotta: aveva il vizio di...", rispostaVera: "distruggere le antenne della tv", balleCasa: ["rubare le dentiere ai turisti", "imitare gli ordini del capitano", "mordere le scarpe delle guardie"], cat: "animali" },
  { domanda: "All'ufficio oggetti smarriti dei trasporti di Londra, tra ombrelli e telefoni, è arrivato una volta anche un sacchetto di...", rispostaVera: "rane cotte", balleCasa: ["polpi crudi", "cozze ripiene", "cavallette fritte"], cat: "mondo" },
  { domanda: "Nel Settecento, chi aveva le guance scavate e voleva sembrare più in carne, prima di uscire...", rispostaVera: "si metteva in bocca palline di sughero", balleCasa: ["si faceva prendere a schiaffetti dal servo", "si incollava sul viso cuscinetti di seta", "si spalmava sulle gote lardo ben caldo"], cat: "storia" },
  { domanda: "Nel 1870 la prima metropolitana di prova di New York accoglieva i passeggeri in una sala d'attesa con...", rispostaVera: "un pianoforte e i pesci rossi", balleCasa: ["un biliardo e due pappagalli", "un'arpa e un ruscello finto", "un teatrino con le marionette"], cat: "invenzioni" },
  { domanda: "Il matematico Charles Babbage, pioniere del computer, pubblicò nel 1857 una tabella sulle cause di...", rispostaVera: "464 vetri rotti", balleCasa: ["312 cappelli volati", "528 carrozze ribaltate", "276 lampioni spenti"], cat: "scienza" },
  { domanda: "Il 1° aprile 1878 un giornale di New York annunciò, e molti ci credettero, che Edison sapeva ormai...", rispostaVera: "fare cereali e vino da terra e acqua", balleCasa: ["fare latte e burro da nebbia e sabbia", "fare birra e salame da sassi e neve", "fare pane e formaggio da aria e carta"], cat: "invenzioni" },
  { domanda: "Un amico raccontò di aver sorpreso a letto, una mattina, il poeta Lord Byron con addosso...", rispostaVera: "i bigodini di carta", balleCasa: ["la retina della cuoca", "una maschera d'albume", "due fette di cetriolo"], cat: "storia" },
  { domanda: "Si racconta che il compositore Percy Grainger avesse un passatempo: attraversare di corsa una casa per...", rispostaVera: "riprendere una palla lanciata sul tetto", balleCasa: ["arrivare al telefono prima della moglie", "chiudere il cancello con un calcione", "battere il suo cane alla porta sul retro"], cat: "spettacolo" },
  { domanda: "Nel 1924 Paul Jordan-Smith, per prendere in giro l'arte moderna, dipinse malissimo una donna che brandisce...", rispostaVera: "una banana", balleCasa: ["un'aringa", "un mestolo", "uno stivale"], cat: "storia" },
  { domanda: "Mentre scriveva il dramma «Brand», in Italia, Henrik Ibsen teneva sulla scrivania, in un bicchiere da birra...", rispostaVera: "uno scorpione vivo", balleCasa: ["un ranocchio verde", "un grillo canterino", "una ciocca di capelli"], cat: "spettacolo" },
  { domanda: "Nel 1903 a Parigi un giornale sportivo organizzò una marcia di dodici chilometri riservata...", rispostaVera: "alle giovani sartine", balleCasa: ["alle giovani balie", "alle fioraie di strada", "alle portinaie dei palazzi"], cat: "mondo" },
  { domanda: "Verso il 1907 a Parigi una moda divenne così pericolosa per i passanti che la polizia vietò per strada...", rispostaVera: "il gioco del diabolo", balleCasa: ["il tiro con la cerbottana", "il lancio del boomerang", "la corsa sui trampoli"], cat: "mondo" },
  { domanda: "Per capire come si muovono davvero le zampe dei cavalli al galoppo, il pittore francese Meissonier si costruì...", rispostaVera: "una piccola ferrovia", balleCasa: ["una giostra con le selle", "un enorme specchio curvo", "un fosso dove sdraiarsi"], cat: "invenzioni" },
  { domanda: "Il 1° aprile 1949 un dj neozelandese annunciò uno sciame di vespe in arrivo e consigliò di uscire di casa...", rispostaVera: "coi calzini sopra i pantaloni", balleCasa: ["con uno scolapasta in testa", "con le scarpe unte di aceto", "con un giornale acceso in mano"], cat: "mondo" },
  { domanda: "Nel 1878 l'americano Lyman Potter, per scommessa, andò a piedi da Albany fino a San Francisco...", rispostaVera: "spingendo una carriola", balleCasa: ["trascinando una slitta", "rotolando una botte", "suonando un tamburo"], cat: "storia" },
  { domanda: "Nel 1907, in testa alla corsa in auto da Pechino a Parigi, il principe Scipione Borghese allungò di parecchio la strada per...", rispostaVera: "andare a un banchetto a San Pietroburgo", balleCasa: ["andare a caccia di orsi sugli Urali", "andare a sentire un'opera a Vienna", "andare a fare i bagni di mare a Odessa"], cat: "italia" },
  { domanda: "Nel 1928, sul treno di lusso «Flying Scotsman» da Londra a Edimburgo, durante il viaggio si poteva andare...", rispostaVera: "dal barbiere", balleCasa: ["in sauna", "al minigolf", "dal dentista"], cat: "invenzioni" },
  { domanda: "Si racconta che il naturalista inglese Charles Waterton, con ospiti in casa, si nascondesse a volte sotto un tavolo per...", rispostaVera: "morderli alle gambe come un cane", balleCasa: ["legargli insieme i lacci delle scarpe", "fargli il verso del gufo a squarciagola", "sfilargli le monete dalle tasche"], cat: "storia" },
  { domanda: "Il geniale Oliver Heaviside, padre di tante formule dell'elettricità, da anziano usava blocchi di granito come mobili e si...", rispostaVera: "dipingeva le unghie di rosa", balleCasa: ["tingeva le basette di verde", "profumava i calzini di lavanda", "disegnava i baffi col carbone"], cat: "scienza" },
  { domanda: "Intorno al 1900, in Giappone, i vagoni passeggeri tra Odawara e Atami andavano avanti grazie a...", rispostaVera: "uomini che li spingevano", balleCasa: ["buoi che li tiravano", "vele issate sul tetto", "viaggiatori ai pedali"], cat: "mondo" },
  { domanda: "Nell'Ottocento un ufficiale inglese inventò per gli esploratori dell'Artico un mantello che diventava...", rispostaVera: "un canotto gonfiabile", balleCasa: ["una tenda per due", "una slitta da neve", "un sacco a pelo doppio"], cat: "invenzioni" },
  { domanda: "Si racconta che il compositore Antonín Dvořák, una volta, mandò in stazione il fidanzato di sua figlia a...", rispostaVera: "segnarsi il numero di una locomotiva", balleCasa: ["contare i vagoni del treno merci", "imitare il fischio del capostazione", "misurare il fumo delle ciminiere"], cat: "spettacolo" },
  // quarto blocco del 24 dicembre 2026 (fonti in D:/SG-balla-frasi/tenute-JKXY.json, controllate a pagina aperta)
  { domanda: "Il primo G.I. Joe uscì con un errore di fabbrica che la casa decise di tenere, per smascherare le imitazioni:...", rispostaVera: "l'unghia del pollice al contrario", balleCasa: ["l'ombelico in mezzo alla schiena", "una mano con sei dita tutte uguali", "un orecchio più in basso dell'altro"], cat: "spettacolo" },
  { domanda: "In «Bad Guy» di Billie Eilish c'è un suono che lei registrò col telefono in Australia: è quello di...", rispostaVera: "un semaforo pedonale", balleCasa: ["un bancomat guasto", "un forno a microonde", "un autobus che frena"], cat: "spettacolo" },
  { domanda: "L'avvocato John Kirby fece vincere a Nintendo la causa su Donkey Kong: per ringraziarlo l'azienda gli regalò...", rispostaVera: "una barca a vela chiamata Donkey Kong", balleCasa: ["un pianoforte con sopra Super Mario", "un cavallo da corsa di nome Luigi", "una moto d'acqua a forma di banana"], cat: "spettacolo" },
  { domanda: "Nel 1904 un'azienda americana pubblicizzò un nuovo tipo di maglietta intima, pensata apposta per...", rispostaVera: "gli scapoli che non sanno cucire", balleCasa: ["i pigri che si vestono a letto", "i nuotatori senza asciugamano", "i mariti che russano forte"], cat: "invenzioni" },
  { domanda: "La catena americana di colazioni Waffle House dagli anni Ottanta ha una cosa tutta sua, che pochi si aspettano:...", rispostaVera: "una casa discografica", balleCasa: ["una squadra di wrestling", "una scuola di ballo", "una fabbrica di pigiami"], cat: "invenzioni" },
  { domanda: "Il pasticciere americano James Dewar chiamò «Twinkie» la sua nuova merendina dopo aver visto un cartellone che pubblicizzava...", rispostaVera: "una marca di scarpe", balleCasa: ["una marca di calze", "un lucido per mobili", "un circo di passaggio"], cat: "invenzioni" },
  { domanda: "Ne «L'Impero colpisce ancora» un uomo in fuga stringe un oggetto misterioso: l'attrezzo di scena era in realtà...", rispostaVera: "una macchina per fare il gelato", balleCasa: ["un aspirapolvere da macchina", "una pentola a pressione", "un distributore di popcorn"], cat: "spettacolo" },
  { domanda: "Nel 1893 lo stand di Heinz a una grande fiera era al secondo piano e quasi nessuno saliva: l'azienda attirò la folla regalando...", rispostaVera: "un ciondolo a forma di cetriolino", balleCasa: ["un fischietto a forma di pomodoro", "un ventaglio a forma di fagiolo", "un cappellino a forma di bottiglia"], cat: "invenzioni" },
  { domanda: "Nel baseball americano dell'Ottocento, prima del 1887, il battitore aveva un diritto incredibile: poteva...", rispostaVera: "ordinare il lancio alto o basso", balleCasa: ["scegliere chi doveva lanciargli", "spostare un avversario a piacere", "chiedere una mazza più lunga"], cat: "spettacolo" },
  { domanda: "Un'azienda americana di cestini si costruì la sede a forma di cesto gigante, e nei due enormi manici sul tetto fece mettere...", rispostaVera: "il riscaldamento", balleCasa: ["gli altoparlanti", "un ascensore", "l'idromassaggio"], cat: "invenzioni" },
  { domanda: "Nel 1915 l'azienda di gomme da masticare Wrigley, per farsi pubblicità, ne spedì in omaggio a...", rispostaVera: "tutti quelli sull'elenco del telefono", balleCasa: ["tutti i postini degli Stati Uniti", "tutte le spose dell'anno", "tutti i dentisti del Paese"], cat: "invenzioni" },
  { domanda: "La sfida a più giocatori di «GoldenEye 007», amatissima sul Nintendo 64, fu aggiunta verso la fine e...", rispostaVera: "senza dirlo ai capi", balleCasa: ["per vincere una scommessa", "su richiesta di una nonna", "dal figlio del portinaio"], cat: "spettacolo" },
  { domanda: "In Giappone la Nestlé ha messo in vendita dei Kit Kat speciali, pensati apposta per essere...", rispostaVera: "cotti nel fornetto", balleCasa: ["sciolti nel brodo", "fritti in pastella", "inzuppati nella birra"], cat: "invenzioni" },
  { domanda: "Nel 2001, mentre la stazione spaziale russa Mir stava cadendo, la catena Taco Bell mise in mare...", rispostaVera: "un bersaglio: se centrato, tacos per tutti", balleCasa: ["una rete: se usata, nachos per tutti", "un cartello: se letto, burritos per tutti", "un tavolino: se sfasciato, cene per tutti"], cat: "mondo" },
  { domanda: "Il pallone Wilson, compagno di Tom Hanks in «Cast Away», ha vinto davvero un premio:...", rispostaVera: "miglior oggetto inanimato", balleCasa: ["miglior silenzio drammatico", "miglior amico dell'anno", "miglior sorriso disegnato"], cat: "spettacolo" },
  { domanda: "Alle Olimpiadi di Parigi del 1900, per le gare di croquet, fu venduto un solo biglietto: a comprarlo fu...", rispostaVera: "un inglese venuto apposta da Nizza", balleCasa: ["un postino che aveva sbagliato campo", "un turista che cercava solo il bagno", "un russo arrivato in mongolfiera"], cat: "spettacolo" },
  { domanda: "Nel primo basket il tabellone dietro il canestro fu aggiunto soprattutto per impedire che...", rispostaVera: "i tifosi sul balcone deviassero i tiri", balleCasa: ["il pallone rompesse le finestre", "l'arbitro si nascondesse lì dietro", "i giocatori si arrampicassero sul muro"], cat: "spettacolo" },
  { domanda: "Nel New Jersey c'è un elefante di legno alto come un palazzo, costruito nell'Ottocento per attirare chi doveva...", rispostaVera: "comprare terreni", balleCasa: ["votare il sindaco", "farsi cavare un dente", "iscriversi a scuola"], cat: "mondo" },
  { domanda: "Chi guida il furgone a forma di würstel della marca Oscar Mayer deve prima passare due settimane in una scuola chiamata...", rispostaVera: "il Liceo dell'Hot Dog", balleCasa: ["l'Accademia della Senape", "il Collegio del Würstel", "l'Istituto del Panino"], cat: "invenzioni" },
  { domanda: "In Val d'Orcia, a Natale, c'è una sfida in cui si lancia su un lungo tavolo, cercando di fermarsi vicino al bordo,...", rispostaVera: "un panforte", balleCasa: ["un torrone", "un salame", "una pantofola"], cat: "italia" },
  { domanda: "A Cantalupo, frazione di Varazze, c'è una gara a coppie in cui si completa un percorso per il paese lanciando più e più volte...", rispostaVera: "uno stoccafisso", balleCasa: ["un materasso", "un'anguria", "una ciabatta"], cat: "italia" },
  { domanda: "A Rocca di Mezzo, in Abruzzo, c'è una gara che parte di notte: le squadre devono riuscire a fare, puntando verso il campanile,...", rispostaVera: "il solco più dritto", balleCasa: ["il falò più alto", "il fischio più lungo", "il muro più storto"], cat: "italia" },
  { domanda: "A Gandino, vicino a Bergamo, dal 1931 uno corre per circa 11 chilometri e l'avversario, nel frattempo, deve...", rispostaVera: "raccogliere 100 uova una a una", balleCasa: ["pelare 30 chili di patate", "mangiare 50 gnocchi uno a uno", "gonfiare 100 palloncini a fiato"], cat: "italia" },
  { domanda: "A Empoli, per il Corpus Domini, dal campanile si fa «volare» un asino di cartapesta, che per tradizione prende il nome di...", rispostaVera: "un cittadino che non ha brillato", balleCasa: ["l'ultimo sposo dell'anno", "il barista più lento del centro", "il vigile con più multe fatte"], cat: "italia" },
  { domanda: "A Santarcangelo di Romagna, durante la grande fiera di novembre, sotto un arco della piazza viene appeso...", rispostaVera: "un grosso paio di corna", balleCasa: ["un prosciutto da 80 chili", "un enorme scolapasta", "un reggiseno gigante"], cat: "italia" },
  { domanda: "Allo zoo di Berlino l'elefantessa Pang Pha mangia intere le banane verdi e gialle, ma quelle un po' macchiate...", rispostaVera: "se le sbuccia", balleCasa: ["se le schiaccia", "le sciacqua", "le regala"], cat: "animali" },
  { domanda: "In Australia alcuni polpi sono stati filmati mentre, quando i vicini danno fastidio,...", rispostaVera: "gli lanciano sabbia e conchiglie", balleCasa: ["gli murano la tana con sassi", "gli rubano la cena dalla tana", "gli fanno il solletico ai piedi"], cat: "animali" },
  { domanda: "Ricercatori italiani hanno scoperto che un pipistrello, quando viene afferrato, per spaventare i gufi imita...", rispostaVera: "il ronzio di un calabrone", balleCasa: ["il miagolio di un gatto", "il sibilo di un serpente", "il verso di un'aquila"], cat: "animali" },
  { domanda: "In un laboratorio tedesco alcune cornacchie hanno imparato, quando vedono un numero sullo schermo, a...", rispostaVera: "fare altrettanti «cra»", balleCasa: ["portare altrettanti sassi", "fare altrettanti saltelli", "battere altrettante volte le ali"], cat: "animali" },
  { domanda: "In Scozia una foca grigia di nome Zola ha imparato a rifare con la voce le prime note...", rispostaVera: "del tema di Star Wars", balleCasa: ["della sigla dei Simpson", "di un successo dei Queen", "dell'inno della Champions"], cat: "animali" },
  { domanda: "I delfini sanno riconoscere un vecchio amico senza vederlo né sentirlo:...", rispostaVera: "assaggiando la sua pipì", balleCasa: ["leccandogli una pinna", "strofinandogli la pancia", "assaggiando le sue bolle"], cat: "animali" },
  { domanda: "Allo zoo di Barcellona, con carote e zucchine in contenitori trasparenti, si è scoperto che le giraffe se la cavano con...", rispostaVera: "la statistica", balleCasa: ["le sottrazioni", "le tabelline", "la geometria"], cat: "animali" },
  { domanda: "A Taiwan, nella stagione degli amori, i maschi di una raganella hanno scoperto che conviene mettersi a cantare...", rispostaVera: "nei canali di scolo in cemento", balleCasa: ["dentro le lattine vuote", "sul cofano delle auto", "sotto le campane dei templi"], cat: "animali" },
  { domanda: "Nel 2016 le Poste finlandesi offrirono un nuovo servizio: il martedì il postino, se volevi, veniva anche a...", rispostaVera: "tagliarti l'erba", balleCasa: ["portarti fuori il cane", "lavarti la macchina", "annaffiarti le piante"], cat: "mondo" },
  { domanda: "In Giappone, sul treno invernale della linea Tsugaru, i passeggeri possono farsi arrostire sulla stufa del vagone...", rispostaVera: "dei calamari secchi", balleCasa: ["delle banane mature", "dei marshmallow verdi", "delle cavallette"], cat: "mondo" },
  { domanda: "In Islanda il computer si chiama «tölva», una parola inventata negli anni Sessanta mettendo insieme «numero» e...", rispostaVera: "profetessa", balleCasa: ["lavandaia", "pescatrice", "ricamatrice"], cat: "mondo" },
  { domanda: "La parola inglese «clue», che oggi vuol dire indizio, in origine indicava...", rispostaVera: "un gomitolo di filo", balleCasa: ["un buco della serratura", "un'impronta di stivale", "una briciola di pane"], cat: "storia" },
  { domanda: "Nel 2013 gli islandesi hanno votato la parola più bella della loro lingua, «ljósmóðir», che significa...", rispostaVera: "ostetrica", balleCasa: ["lucciola", "aurora boreale", "neve fresca"], cat: "mondo" },
  { domanda: "La parola «ragazzo», secondo il vocabolario Treccani, viene da una parola araba che indicava...", rispostaVera: "il fattorino", balleCasa: ["il pasticcione", "il dormiglione", "il capretto"], cat: "italia" },
  { domanda: "A Karlsruhe, nel 2018, un uomo chiamò la polizia perché uno scoiattolino lo inseguiva. L'inseguimento finì quando la bestiola...", rispostaVera: "si addormentò di colpo", balleCasa: ["salì sull'auto degli agenti", "si mise a fare il morto", "trovò un altro da inseguire"], cat: "animali" },
  { domanda: "Nel 2025 in Baviera la polizia cercava chi, dopo mezzanotte, suonava i citofoni di un condominio facendo scherzi. Il colpevole era...", rispostaVera: "una lumaca senza guscio", balleCasa: ["un pipistrello raffreddato", "un ghiro che non dormiva mai", "una cornacchia molto annoiata"], cat: "mondo" },
  { domanda: "A Bremerhaven, in Germania, per un rumore notturno arrivarono polizia e pompieri: due gatti rimasti soli in casa avevano...", rispostaVera: "acceso l'aspirapolvere", balleCasa: ["avviato la lavatrice", "azionato il frullatore", "fatto partire il karaoke"], cat: "animali" },
  { domanda: "Nel 2011 Austin, in Texas, chiese sul web come ribattezzare il servizio rifiuti. Stravinse l'idea di intitolarlo a...", rispostaVera: "Fred Durst, il cantante dei Limp Bizkit", balleCasa: ["Steven Seagal, l'attore dei film d'azione", "Vanilla Ice, il rapper di Ice Ice Baby", "David Hasselhoff, il bagnino di Baywatch"], cat: "mondo" },
  { domanda: "Nel 2017, negli USA, un enorme strumento che capta le onde gravitazionali registrava strani disturbi. La causa erano...", rispostaVera: "dei corvi che beccavano tubi ghiacciati", balleCasa: ["dei coyote che scavavano vicino ai cavi", "dei cervi che si grattavano ai tunnel", "dei castori che rosicchiavano le antenne"], cat: "scienza" },
  { domanda: "Nel 1996 il grande acceleratore di particelle del CERN non riusciva a far girare il fascio: dentro il tubo qualcuno aveva lasciato...", rispostaVera: "due bottiglie di birra", balleCasa: ["due panini ancora incartati", "due calzini di lana spaiati", "due cacciaviti arrugginiti"], cat: "scienza" },
  { domanda: "Nella base americana di McMurdo, in Antartide, per anni una delle «celebrità» più amate, con tanto di soprannome, è stata...", rispostaVera: "la macchina del gelato", balleCasa: ["la vecchia lavatrice", "il forno per le pizze", "la stampante dell'ufficio"], cat: "scienza" },
  { domanda: "A Oxford, una volta ogni cento anni, i professori del collegio All Souls girano di notte con le torce al seguito di...", rispostaVera: "un'anatra di legno su un palo", balleCasa: ["un maialino di pezza su un carretto", "un cappello gigante su un bastone", "una forma di formaggio su un vassoio"], cat: "storia" },
  { domanda: "Nel 2008 due sorelle americane misero all'asta su eBay, e vendettero davvero, un fiocco di cereali a forma...", rispostaVera: "dello Stato dell'Illinois", balleCasa: ["della testa di Elvis Presley", "di un cowboy a cavallo", "della Statua della Libertà"], cat: "spettacolo" },
  { domanda: "Nel 2012 in Inghilterra andò all'asta quello che una signora giurava di conservare dal 1981, giorno delle nozze di Carlo e Diana:...", rispostaVera: "il toast avanzato a Carlo", balleCasa: ["il guscio dell'uovo di Carlo", "la bustina di tè della regina", "la gomma masticata da un paggetto"], cat: "storia" },
  { domanda: "Nel 2017 in California un negozio di liquori fu devastato per un'ora e mezza. Il vandalo, ripreso in video, era...", rispostaVera: "una femmina di pavone", balleCasa: ["una capretta tibetana", "un cigno molto nervoso", "un tacchino selvatico"], cat: "animali" },
  { domanda: "Nel 2011 tra le cose finite all'ufficio oggetti smarriti dell'Oktoberfest di Monaco c'era anche...", rispostaVera: "una grossa cavalletta ancora viva", balleCasa: ["un piccolo granchio ancora vivo", "un grosso pesce rosso ancora vivo", "una piccola tartaruga ancora viva"], cat: "mondo" },
  { domanda: "La catena di hotel Travelodge raccontò che nel 2019, in un suo parcheggio in Inghilterra, qualcuno aveva dimenticato...", rispostaVera: "due alpaca di nome Ant e Dec", balleCasa: ["due capre di nome Tom e Jerry", "tre oche di nome Qui, Quo e Qua", "due lama di nome Posh e Becks"], cat: "animali" },
  { domanda: "Nel 2020 un albergo con pub nell'entroterra australiano mise una corda sulle scale per tenere fuori, per cattivo comportamento,...", rispostaVera: "due emù che rubavano il cibo", balleCasa: ["due cammelli che bevevano le birre", "due canguri che rompevano le sedie", "due pappagalli che dicevano parolacce"], cat: "animali" },
  { domanda: "All'hotel Savoy di Londra, quando una tavolata è di tredici persone, come quattordicesimo commensale si aggiunge...", rispostaVera: "un gatto nero di legno", balleCasa: ["un manichino in smoking", "un grosso orso di peluche", "un maialino di porcellana"], cat: "storia" },
  { domanda: "Nel 2012 il web spedì per scherzo il rapper Pitbull in un supermercato su un'isola dell'Alaska. Lui ci andò, e gli regalarono...", rispostaVera: "uno spray contro gli orsi", balleCasa: ["un salmone lungo un metro", "una slitta con quattro husky", "un colbacco di vera volpe"], cat: "spettacolo" },
  { domanda: "Nel 2022 in Nuova Zelanda un biologo marino si ritrovò con una foca in casa: era entrata passando...", rispostaVera: "dalla gattaiola", balleCasa: ["dalla finestra del bagno", "dal tubo del camino", "dal finestrino del furgone"], cat: "animali" },
  { domanda: "Nel 1991, per studiare come crescevano senza peso, la NASA mandò in orbita sullo Shuttle circa 2.500...", rispostaVera: "piccole meduse", balleCasa: ["piccoli paguri", "cavallucci marini", "stelle marine"], cat: "scienza" },
  { domanda: "Nel 2018, in Polonia, una mucca scappata da una fattoria fu avvistata mentre passava l'inverno insieme a...", rispostaVera: "un branco di bisonti selvatici", balleCasa: ["una famiglia di cinghiali", "un gruppetto di alci curiose", "una mandria di cavalli bradi"], cat: "animali" },
  { domanda: "Nel 2015, dopo una gran nevicata, la polizia di una cittadina americana annunciò per scherzo un mandato d'arresto contro...", rispostaVera: "la marmotta delle previsioni", balleCasa: ["il meteorologo della TV locale", "il pupazzo di neve del municipio", "l'autista dello spazzaneve"], cat: "mondo" },
  { domanda: "Nel 2018 il Museo di Belle Arti di Boston arruolò un cucciolo di cane con un compito preciso:...", rispostaVera: "fiutare le tarme tra le opere d'arte", balleCasa: ["calmare i bambini in gita scolastica", "riportare i guanti persi dai visitatori", "scacciare i piccioni dalle statue"], cat: "animali" },
  { domanda: "Una mattina del 1958 a Cambridge si scoprì che alcuni studenti avevano piazzato sul tetto del palazzo dell'università...", rispostaVera: "una vecchia automobile", balleCasa: ["un vecchio pianoforte", "una barca a remi", "una cabina del telefono"], cat: "storia" },
  { domanda: "A Carnevale in Lituania va in scena una lotta: da una parte l'Uomo Lardo, dall'altra l'Uomo...", rispostaVera: "Canapa", balleCasa: ["Cipolla", "Segale", "Aringa"], cat: "mondo" },
  { domanda: "In Azerbaigian, quando si chiede la mano di una ragazza, la sua famiglia può far capire che la risposta è sì...", rispostaVera: "servendo il tè già zuccherato", balleCasa: ["servendo la frutta già sbucciata", "regalando alla madre di lui un cuscino", "riempiendo due volte il piatto di lui"], cat: "mondo" },
  { domanda: "Al primo torneo di videogiochi, a Stanford nel 1972, il premio per chi vinceva era...", rispostaVera: "un abbonamento a Rolling Stone", balleCasa: ["un televisore in bianco e nero", "una cena col professore di fisica", "un sacco di gettoni del flipper"], cat: "invenzioni" },
  { domanda: "Nel 1975 un appassionato fece suonare al suo computer Altair una canzone dei Beatles: la musica usciva da...", rispostaVera: "una radio tenuta lì vicino", balleCasa: ["un citofono smontato in casa", "una pentola usata come cassa", "una bambola parlante modificata"], cat: "invenzioni" },
  { domanda: "Nel 1890 lo scrittore russo Čechov tornò da un viaggio in Oriente portandosi a casa...", rispostaVera: "una mangusta", balleCasa: ["un pappagallo", "una scimmietta", "una tartaruga"], cat: "storia" },
  { domanda: "Lo scrittore russo Gogol, quello de «Il naso», aveva fin da bambino una passione che non ti aspetti:...", rispostaVera: "lavorare a maglia sciarpe", balleCasa: ["costruire gabbie per grilli", "ritagliare bambole di carta", "lucidare i bottoni degli amici"], cat: "storia" },
  { domanda: "Le prime volte che dirigeva un'orchestra, Čajkovskij si teneva il mento con una mano perché temeva che...", rispostaVera: "gli si staccasse la testa", balleCasa: ["gli volasse via la parrucca", "gli cadesse la dentiera", "gli scappasse uno sbadiglio"], cat: "spettacolo" },
  { domanda: "A Kuldīga, in Lettonia, per secoli certi pesci si sono pescati in un modo insolito:...", rispostaVera: "al volo, coi cesti sulla cascata", balleCasa: ["a mani nude, cantando piano", "dal ponte, usando dei rastrelli", "di notte, attirandoli col miele"], cat: "mondo" },
  { domanda: "Il primo Walkman della Sony, nel 1979, aveva un tasto arancione che serviva a...", rispostaVera: "parlarsi senza togliere le cuffie", balleCasa: ["far ripartire la canzone preferita", "chiamare aiuto con un fischio forte", "accendere una lucina per leggere"], cat: "invenzioni" },
  { domanda: "La prima console di casa, del 1972, per disegnare campi da tennis e case stregate faceva...", rispostaVera: "attaccare fogli di plastica alla TV", balleCasa: ["colorare lo schermo coi pennarelli", "spegnere tutte le luci del salotto", "puntare una torcia contro la TV"], cat: "invenzioni" },
  { domanda: "Nella versione giapponese del primo «The Legend of Zelda» certi mostri si potevano sconfiggere...", rispostaVera: "urlando nel joypad", balleCasa: ["soffiando sulla cartuccia", "staccando il secondo joypad", "restando fermi un minuto"], cat: "invenzioni" },
  { domanda: "C'è un minerale, l'ulexite, che per il suo strano effetto ottico è soprannominato...", rispostaVera: "la pietra televisione", balleCasa: ["la pietra fotocopiatrice", "la pietra lampadina", "la pietra cannocchiale"], cat: "scienza" },
  { domanda: "In Sudafrica c'è un campionato in cui vince chi riesce a sputare più lontano...", rispostaVera: "una pallina di cacca di antilope", balleCasa: ["un occhio di pecora bollito", "un bolo di pelo di leopardo", "una pallina di grasso di struzzo"], cat: "mondo" },
  { domanda: "Negli anni '30 i dipendenti della IBM avevano un libro ufficiale pieno di...", rispostaVera: "canzoni in onore del capo", balleCasa: ["ricette preferite dal capo", "ginnastica da scrivania", "barzellette da ufficio"], cat: "storia" },
  { domanda: "Sull'isoletta estone di Kihnu è normale vedere le donne, con la gonna tradizionale a righe,...", rispostaVera: "sfrecciare in moto col sidecar", balleCasa: ["pattinare portando il pane", "andare in giro sui trampoli", "pescare dal tetto di casa"], cat: "mondo" },
  { domanda: "In un parco dell'Estonia dicono di avere una quinta stagione, cioè quella in cui...", rispostaVera: "si va in canoa tra gli alberi", balleCasa: ["si raccolgono funghi giganti", "si dorme fuori per il caldo", "si vedono due albe al giorno"], cat: "mondo" },
  { domanda: "Nel 1994 uno dei primissimi banner pubblicitari di Internet chiedeva: «Hai mai cliccato col mouse proprio qui?» e rispondeva...", rispostaVera: "«Lo farai»", balleCasa: ["«Peggio per te»", "«Ora sì»", "«Ritenta»"], cat: "invenzioni" },
  { domanda: "In Turkmenistan, ogni anno ad agosto, c'è una festa nazionale dedicata...", rispostaVera: "al melone", balleCasa: ["al cetriolo", "alla cipolla", "al ravanello"], cat: "mondo" },
  { domanda: "La prima trackball, costruita in Canada nei primi anni Cinquanta per la Marina, come pallina usava...", rispostaVera: "una palla da bowling", balleCasa: ["un gomitolo di lana", "un pomello d'ottone", "un'arancia di legno"], cat: "invenzioni" },
  { domanda: "James Joyce, che ci vedeva pochissimo, di notte scriveva a letto coi pastelli e per avere più luce si metteva...", rispostaVera: "una giacca bianca", balleCasa: ["un cappello lucido", "due paia di occhiali", "una candela in testa"], cat: "storia" },
  { domanda: "La Fuligo septica, una melma gialla che spunta nei giardini dopo la pioggia, in inglese è chiamata...", rispostaVera: "vomito di cane", balleCasa: ["starnuto di mucca", "bava di drago", "cuscino di gnomo"], cat: "scienza" },
  { domanda: "Nelle gare di tiro con l'arco del Bhutan, per far sbagliare chi tira, gli avversari possono...", rispostaVera: "ballare e prenderlo in giro", balleCasa: ["russare e fingere di dormire", "starnutire e fingere di svenire", "muggire e tirargli del riso"], cat: "mondo" },
  { domanda: "Il pittore surrealista René Magritte per anni non ebbe un vero atelier: dipingeva...", rispostaVera: "in sala da pranzo, in cravatta", balleCasa: ["in cantina, con l'ombrello", "sul balcone, in vestaglia", "in cucina, col cappotto"], cat: "storia" },
  { domanda: "In Mongolia, se per sbaglio tocchi col piede il piede di qualcuno, è buona educazione...", rispostaVera: "stringergli subito la mano", balleCasa: ["offrirgli subito una tazza di latte", "pulirgli subito la scarpa", "toccargli subito il cappello"], cat: "mondo" },
  { domanda: "Il romanziere americano Thomas Wolfe, alto quasi due metri, scriveva spesso in piedi usando come scrivania...", rispostaVera: "il frigorifero", balleCasa: ["l'armadio", "la lavatrice", "il caminetto"], cat: "storia" },
  { domanda: "In Kazakistan, nelle grandi feste, sugli ospiti d'onore si lanciano per augurio caramelle, monetine e...", rispostaVera: "palline di formaggio secco", balleCasa: ["palline di feltro colorato", "noccioli di albicocca dipinti", "ossicini di pecora lucidati"], cat: "mondo" },
  // quinto blocco del 24 dicembre 2026 (fonti in D:/SG-balla-frasi/tenute-ZJAKAXA.json, controllate a pagina aperta)
  { domanda: "Nel 2007 a Bangkok i poliziotti che arrivavano in ritardo o parcheggiavano male dovevano portare al braccio...", rispostaVera: "una fascia rosa di Hello Kitty", balleCasa: ["una fascia rosa di Barbie", "una fascia gialla dei Teletubbies", "una fascia azzurra dei Puffi"], cat: "mondo" },
  { domanda: "Nel 2007 la catena inglese Travelodge dovette spiegare ai receptionist come gestire un problema in forte aumento:...", rispostaVera: "i sonnambuli nudi", balleCasa: ["i clienti con le galline", "i falsi critici gastronomici", "gli amanti negli armadi"], cat: "mondo" },
  { domanda: "In un college di Oxford, alla cena d'inizio anno, a ogni ospite viene appuntato sulla giacca ___ con l'augurio di essere parsimonioso.", rispostaVera: "un ago col filo", balleCasa: ["un penny bucato", "un bottone di scorta", "un tappo di sughero"], cat: "storia" },
  { domanda: "Al Merton College di Oxford, una notte all'anno, gli studenti si mettono l'abito accademico e passano un'ora intera a...", rispostaVera: "camminare all'indietro", balleCasa: ["parlare soltanto in rima", "saltellare su un piede", "giocare a mosca cieca"], cat: "scienza" },
  { domanda: "Nel 1933 alcuni studenti di una rivista umoristica di Harvard portarono via dal parlamento del Massachusetts...", rispostaVera: "un grosso merluzzo di legno", balleCasa: ["un'enorme aragosta d'ottone", "un grosso tacchino di gesso", "un grosso castoro di bronzo"], cat: "storia" },
  { domanda: "Nel 1926 la polizia di Gottinga, in Germania, vietò un'usanza, e uno studente di legge andò in tribunale pur di poter...", rispostaVera: "baciare la statua di una ragazza", balleCasa: ["mungere una mucca in piazza", "suonare il trombone di notte", "portare un'oca a lezione"], cat: "storia" },
  { domanda: "In un college femminile americano le laureande fanno una gara correndo dietro a un cerchio: chi vince, per tradizione,...", rispostaVera: "viene buttata in un lago", balleCasa: ["riceve una torta in faccia", "viene coperta di panna", "deve cantare sul tetto"], cat: "mondo" },
  { domanda: "Da circa un secolo gli studenti del Reed College, negli Stati Uniti, fanno a botte per rubarsi a vicenda...", rispostaVera: "un gufo di cemento", balleCasa: ["un nano da giardino", "un rospo di bronzo", "un cavallo a dondolo"], cat: "mondo" },
  { domanda: "Due università dell'Oregon, rivali nel football, si contendevano un trofeo a forma di ___, poi sparito per oltre quarant'anni.", rispostaVera: "ornitorinco", balleCasa: ["armadillo", "formichiere", "tricheco"], cat: "spettacolo" },
  { domanda: "Negli Stati Uniti, dal 1950, le squadre di football di Indiana e Michigan State si contendono come trofeo...", rispostaVera: "una vecchia sputacchiera", balleCasa: ["una vecchia zangola", "una vecchia dentiera", "una vecchia stufa"], cat: "spettacolo" },
  { domanda: "Nel 2009 allo zoo di Vienna una femmina di orango diventò famosissima perché...", rispostaVera: "pubblicava le sue foto su Facebook", balleCasa: ["commentava le partite su Twitter", "recensiva le banane su YouTube", "faceva il meteo per una radio"], cat: "animali" },
  { domanda: "Nel 2023 lo zoo di Blackpool, in Inghilterra, cercò personale da pagare per...", rispostaVera: "girare vestito da uccello gigante", balleCasa: ["fare ginnastica coi pinguini", "leggere fiabe alle giraffe", "assaggiare la frutta dei lemuri"], cat: "animali" },
  { domanda: "Nel 2020, con gli aerei fermi, la Thai Airways si mise a guadagnare davanti alla sua sede, con code fin dal mattino presto,...", rispostaVera: "vendendo frittelle", balleCasa: ["lavando motorini", "affittando sedili", "tagliando capelli"], cat: "mondo" },
  { domanda: "Nel 2019 una locanda giapponese affittava una stanza a circa un euro a notte, a patto che il cliente...", rispostaVera: "si facesse riprendere in diretta web", balleCasa: ["cucinasse la cena per tutti", "si vestisse da rana a colazione", "lavorasse due ore alla reception"], cat: "mondo" },
  { domanda: "Nel 1999 la rivista femminile Cosmopolitan mise nei supermercati ___ con il suo marchio, ritirato dopo un anno e mezzo.", rispostaVera: "uno yogurt", balleCasa: ["un dentifricio", "un detersivo", "un ketchup"], cat: "invenzioni" },
  { domanda: "La polizia di Bangor, negli Stati Uniti, diventò famosa su Facebook grazie a una mascotte salvata dalla spazzatura:...", rispostaVera: "un'anatra impagliata", balleCasa: ["un'aragosta di plastica", "un alce di peluche", "un pesce che canta"], cat: "animali" },
  { domanda: "Nel 2005 a New York i pompieri dovettero lavare una piazza, sommersa per colpa di una trovata pubblicitaria:...", rispostaVera: "un ghiacciolo gigante che si scioglieva", balleCasa: ["un budino gigante che crollava", "una lattina gigante che perdeva", "un soufflé gigante che esplodeva"], cat: "invenzioni" },
  { domanda: "Negli anni Settanta la Bic, quella delle penne, provò a sfondare anche vendendo...", rispostaVera: "collant", balleCasa: ["parrucche", "materassi", "ombrelli"], cat: "invenzioni" },
  { domanda: "Nel 2019 in Austria la polizia fermò l'auto di un pensionato: dietro, al posto dei sedili, viaggiava...", rispostaVera: "un pony", balleCasa: ["un cigno", "un cinghiale", "uno struzzo"], cat: "animali" },
  { domanda: "Nel 1990 la Coca-Cola fece lattine da cui saltava fuori un premio; se il trucco si rompeva, ci si ritrovava a bere...", rispostaVera: "acqua puzzolente", balleCasa: ["acqua di cetriolini", "acqua di mare", "acqua dei broccoli"], cat: "invenzioni" },
  { domanda: "Al mondiale di torte in faccia di Coxheath, in Inghilterra, per regolamento bisogna lanciare la torta...", rispostaVera: "solo con la mano sinistra", balleCasa: ["solo da sopra la testa", "solo con un occhio chiuso", "solo stando in ginocchio"], cat: "spettacolo" },
  { domanda: "Ai mondiali di lancio dell'haggis, l'insaccato scozzese, il lanciatore di solito tira stando in piedi su...", rispostaVera: "mezzo barile di whisky", balleCasa: ["una cassa di cornamuse rotte", "mezza ruota di un vecchio carro", "una balla di lana di pecora"], cat: "mondo" },
  { domanda: "A Knaresborough, in Inghilterra, si corre una gara di letti spinti a mano che finisce con le squadre che, letto compreso...", rispostaVera: "attraversano un fiume a nuoto", balleCasa: ["salgono in cima a un castello", "entrano in un pub a brindare", "si tuffano in una vasca di fango"], cat: "mondo" },
  { domanda: "Nel 2007 a Wigan un cane divorò 20 torte del mondiale dei mangiatori. Il padrone, che le custodiva, disse che era distratto da...", rispostaVera: "un piccione incastrato nel camino", balleCasa: ["un gabbiano entrato in lavanderia", "un vicino rimasto fuori in mutande", "una mucca affacciata alla finestra"], cat: "mondo" },
  { domanda: "Alle terme di Bath, in Inghilterra, un antico romano chiese a una dea di punire il ladro che gli aveva rubato...", rispostaVera: "un paio di guanti", balleCasa: ["un pettine d'osso", "una fetta di formaggio", "la spugna per la schiena"], cat: "storia" },
  { domanda: "Lo storico greco Erodoto raccontò stupito che in Egitto, al contrario che a casa sua, gli uomini...", rispostaVera: "facevano pipì accovacciati", balleCasa: ["facevano il bagno vestiti", "salutavano alzando un piede", "mangiavano sotto il tavolo"], cat: "storia" },
  { domanda: "In un libro di barzellette dell'antica Grecia uno studente tonto compra un corvo per controllare se davvero...", rispostaVera: "campa più di 200 anni", balleCasa: ["impara il greco in 2 mesi", "depone più di 9 uova al dì", "porta sfortuna per 7 anni"], cat: "storia" },
  { domanda: "Secondo un antico scrittore, nella città greca di Sibari un cuoco che inventava un piatto nuovo riceveva...", rispostaVera: "l'esclusiva per un anno", balleCasa: ["una statua al mercato", "il doppio del suo peso in olio", "un posto a tavola dal re"], cat: "storia" },
  { domanda: "In una novella del Trecento una fiorentina, sgridata per i troppi bottoni vietati, ribatte che non sono bottoni ma...", rispostaVera: "scodelline senza occhiello", balleCasa: ["campanelline senza batacchio", "medagliette senza santo", "ghiande senza cappello"], cat: "storia" },
  { domanda: "In Olanda il piatto di patatine, kebab e formaggio fuso nato a Rotterdam ha un nome che, tradotto, vuol dire...", rispostaVera: "«negozio di barbiere»", balleCasa: ["«ultimo autobus»", "«zio disoccupato»", "«lunedì mattina»"], cat: "mondo" },
  { domanda: "In Danimarca il purè di patate coperto di pancetta e cipolle fritte ha un nome che, tradotto, vuol dire...", rispostaVera: "«amore ardente»", balleCasa: ["«suocera furiosa»", "«nonno contento»", "«vulcano povero»"], cat: "mondo" },
  { domanda: "In Cile il cocktail chiamato «terremoto» si prepara con vino bianco giovane, un po' di granatina e...", rispostaVera: "una pallina di gelato all'ananas", balleCasa: ["una fetta di salame piccante", "una nuvola di zucchero filato", "una cucchiaiata di purè di avocado"], cat: "mondo" },
  { domanda: "A Hong Kong la bevanda che mescola caffè e tè al latte prende il nome da...", rispostaVera: "una coppia di anatre", balleCasa: ["due vecchi pompieri", "un gatto bicolore", "un ponte mai finito"], cat: "mondo" },
  { domanda: "Nelle birrerie ceche le salsicce marinate sott'aceto con le cipolle si chiamano, letteralmente,...", rispostaVera: "«gli annegati»", balleCasa: ["«i pensionati»", "«i raffreddati»", "«gli sposini»"], cat: "mondo" },
  { domanda: "Alla Rificolona di Firenze i ragazzi bersagliano le lanterne di carta con le cerbottane, sparando...", rispostaVera: "palline di stucco", balleCasa: ["palline di marzapane", "palline di naftalina", "palline di baccalà"], cat: "italia" },
  { domanda: "A Fano la banda di Carnevale che suona caffettiere e barattoli si chiama «Musica Arabita», cioè musica...", rispostaVera: "arrabbiata", balleCasa: ["araba", "ubriaca", "rimediata"], cat: "italia" },
  { domanda: "A Borgosesia, al funerale del Carnevale, si sfila in frac e cilindro con appeso al collo...", rispostaVera: "un mestolo per bere il vino", balleCasa: ["un salame per la merenda", "un imbuto per la grappa", "una sveglia per il brindisi"], cat: "italia" },
  { domanda: "In un vecchio Carosello di un olio d'oliva, un uomo si svegliava da un incubo e gridava felice...", rispostaVera: "«la pancia non c'è più!»", balleCasa: ["«la gobba non c'è più!»", "«ho ancora tutti i capelli!»", "«era solo il cognato!»"], cat: "italia" },
  { domanda: "Al Carnevale di Frosinone chi arriva da fuori viene «battezzato» con un tocco sulla schiena dato con...", rispostaVera: "una foglia di agave", balleCasa: ["una scopa di saggina", "un salame stagionato", "un cuscino di piume"], cat: "italia" },
  { domanda: "A Milano, nell'Ottocento, Enrico Mangili mise in vendita i coriandoli di carta: erano gli scarti...", rispostaVera: "dei fogli per i bachi da seta", balleCasa: ["dei biglietti del tram", "delle carte da gioco difettose", "delle etichette del panettone"], cat: "invenzioni" },
  { domanda: "Nel 2018 in una cittadina dell'Ohio i postini smisero di consegnare la posta in alcune case per colpa di...", rispostaVera: "alcuni tacchini selvatici aggressivi", balleCasa: ["alcuni pensionati troppo chiacchieroni", "alcune capre molto permalose", "alcuni nani da giardino parlanti"], cat: "animali" },
  { domanda: "Nel 2016 nel Maryland la polizia fu chiamata in un negozio, dove trovò un castoro intento a...", rispostaVera: "esaminare gli alberi di Natale finti", balleCasa: ["provare le ciabatte di peluche", "rosicchiare i manici delle scope", "specchiarsi nel reparto cosmetici"], cat: "animali" },
  { domanda: "Nel 2015 un circolo inglese trovò il bar a soqquadro, bicchieri rotti e birra ovunque: il colpevole era...", rispostaVera: "uno scoiattolo", balleCasa: ["un tasso", "un pony", "un pavone"], cat: "animali" },
  { domanda: "In California un maiale enorme scappò di casa: una vice sceriffa lo convinse a tornare indietro...", rispostaVera: "con una scia di Doritos", balleCasa: ["con una canzone di Adele", "con una fila di ciambelle", "con un ombrello colorato"], cat: "animali" },
  { domanda: "Nel 2025, in un paese del Massachusetts, a sfasciare gli specchietti di decine di auto era...", rispostaVera: "un grosso picchio", balleCasa: ["un vecchio postino miope", "un tacchino geloso", "un cigno permaloso"], cat: "animali" },
  { domanda: "Nel 2015 in Scozia un mezzo agricolo sfondò una recinzione e finì in autostrada: al volante c'era...", rispostaVera: "un cane da pastore", balleCasa: ["una pecora curiosa", "un nonno in pigiama", "un bimbo di tre anni"], cat: "animali" },
  { domanda: "Nel 2023 ad Auckland, in Nuova Zelanda, la polizia dovette vedersela con una foca che si era presentata...", rispostaVera: "davanti a un fast food di pollo", balleCasa: ["davanti a un centro estetico", "dentro una lavanderia a gettoni", "in coda davanti a una banca"], cat: "animali" },
  { domanda: "In Cile migliaia di monete uscirono dalla zecca con il nome del Paese sbagliato: c'era scritto...", rispostaVera: "«CHIIE»", balleCasa: ["«CHILI»", "«CHILLE»", "«CHLIE»"], cat: "mondo" },
  { domanda: "A Geldrop, in Olanda, c'è un quartiere in cui decine di vie portano i nomi...", rispostaVera: "dei personaggi del Signore degli Anelli", balleCasa: ["delle mosse più famose degli scacchi", "dei formaggi più famosi del mondo", "dei cani dei vecchi sindaci"], cat: "mondo" },
  { domanda: "Nel 2000 il paesino di Halfway, in Oregon, accettò in cambio di regali di chiamarsi per un anno come...", rispostaVera: "un sito per comprare l'usato", balleCasa: ["una marca di patatine surgelate", "un videogioco di corse in moto", "una catena di pizzerie a domicilio"], cat: "mondo" },
  { domanda: "Nel 2026 nel Wisconsin, per costringere chi guida a fare attenzione, hanno messo un cartello col limite di velocità...", rispostaVera: "con i decimali", balleCasa: ["in numeri romani", "in rima baciata", "a testa in giù"], cat: "mondo" },
  { domanda: "Nel paesino turistico di Dorset, in Minnesota, nel 2013 fu confermato sindaco...", rispostaVera: "un bambino di quattro anni", balleCasa: ["un manichino con la cravatta", "un pupazzo a forma di alce", "un turista tedesco di passaggio"], cat: "mondo" },
  { domanda: "In Giappone una piccola ferrovia in crisi vendette a una ditta il nome di una stazione, che diventò più o meno...", rispostaVera: "«i capelli crescono neri»", balleCasa: ["«qui si dorme benissimo»", "«il riso è sempre caldo»", "«scendi e sarai felice»"], cat: "mondo" },
  { domanda: "In Giappone la piccola ferrovia di Choshi si è salvata dalla chiusura soprattutto vendendo...", rispostaVera: "cracker di riso umidicci", balleCasa: ["gelati al tonno affumicato", "caramelle di soia frizzanti", "biscotti durissimi al wasabi"], cat: "mondo" },
  { domanda: "Nel 2013 il governatore di Kumamoto, in Giappone, convocò i giornalisti: la mascotte orso Kumamon aveva perso...", rispostaVera: "le sue guance rosse", balleCasa: ["il suo fiocco blu", "la sua coda nera", "le sue scarpe gialle"], cat: "mondo" },
  { domanda: "Nel 2015 in Giappone la mascotte ufficiale Kumamon fu retrocessa di grado perché...", rispostaVera: "non era riuscita a dimagrire", balleCasa: ["si era addormentata sul palco", "aveva saltato troppe riunioni", "ballava meno bene di prima"], cat: "mondo" },
  { domanda: "A Yubari, in Giappone, c'è una mascotte che fa piangere i bambini: un orso ringhiante che al posto della testa ha...", rispostaVera: "un melone", balleCasa: ["un cavolfiore", "una zucca", "un ananas"], cat: "mondo" },
  { domanda: "Per festeggiare i suoi 100 anni, nel 2014, una signora dell'Ohio espresse un desiderio:...", rispostaVera: "tagliare l'erba di un prato", balleCasa: ["fare il pieno alle auto", "guidare il camion della spazzatura", "lavare le finestre di un municipio"], cat: "mondo" },
  { domanda: "Nel 2011 McDonald's a Hong Kong lanciò i pacchetti per matrimoni, con tanto di torta nuziale fatta di...", rispostaVera: "tortine di mele impilate", balleCasa: ["panini impilati e glassati", "crocchette di pollo a piramide", "gelati nel cono a torre"], cat: "mondo" },
  { domanda: "Due americani si sposarono nel supermercato dove si erano conosciuti, proprio nella corsia...", rispostaVera: "della maionese", balleCasa: ["della carta igienica", "dei surgelati", "del cibo per gatti"], cat: "mondo" },
  { domanda: "Nella band di Noel Gallagher una musicista è salita per anni sul palco per suonare...", rispostaVera: "un paio di forbici", balleCasa: ["una grattugia da cucina", "un asciugacapelli", "un mazzo di chiavi"], cat: "spettacolo" },
  { domanda: "Per avere il suono giusto in «Second Hand News» dei Fleetwood Mac, Lindsey Buckingham prese le bacchette e picchiò su...", rispostaVera: "una sedia in finta pelle", balleCasa: ["un divano di velluto", "un casco da motociclista", "un bidone della vernice"], cat: "spettacolo" },
  { domanda: "Nel 2002 Paul McCartney chiedeva in camerino sei grandi piante, precisando che non voleva assolutamente vedere...", rispostaVera: "dei tronchi", balleCasa: ["dei fiori gialli", "dei cactus", "dei vasi bianchi"], cat: "spettacolo" },
  { domanda: "Nel tour del 1976 i texani ZZ Top si portarono dietro, per averli sul palco insieme a loro,...", rispostaVera: "un bisonte e degli avvoltoi", balleCasa: ["un dromedario e due struzzi", "un alligatore e dei tacchini", "un puledro e dei fenicotteri"], cat: "spettacolo" },
  { domanda: "In «Not Fade Away» di Buddy Holly il batterista lasciò stare la batteria e il ritmo lo suonò su...", rispostaVera: "una scatola di cartone", balleCasa: ["un elenco del telefono", "una pentola rovesciata", "una valigia di pelle"], cat: "spettacolo" },
  { domanda: "Keith Richards ha scritto che dietro le quinte dei Rolling Stones nessuno doveva osare, prima di lui,...", rispostaVera: "toccare lo sformato di carne", balleCasa: ["sedersi sulla poltrona rossa", "aprire il barattolo di senape", "accendere il televisore"], cat: "spettacolo" },
  { domanda: "I Pink Floyd provarono a fare un disco senza strumenti: al posto della grancassa, raccontò il batterista, usava...", rispostaVera: "un'ascia e un grosso ceppo", balleCasa: ["un materasso e una scopa", "un baule e uno scarpone", "un divano e una mazza"], cat: "spettacolo" },
  { domanda: "Sul circuito di Martinsville, in Virginia, chi vince la gara di auto si porta a casa...", rispostaVera: "un orologio a pendolo", balleCasa: ["una poltrona a dondolo", "un tosaerba dorato", "una vasca da bagno"], cat: "spettacolo" },
  { domanda: "Nella corsa ciclistica Tro-Bro Léon, in Francia, il miglior corridore bretone vince...", rispostaVera: "un maialino vivo", balleCasa: ["un agnello vivo", "una grossa oca viva", "un barile di sidro"], cat: "spettacolo" },
  { domanda: "Nel 2025 in Norvegia il portiere del Bryne, votato migliore in campo, ricevette come premio...", rispostaVera: "quattro vassoi di uova", balleCasa: ["due sacchi di patate", "cinque forme di pane", "tre cassette di aringhe"], cat: "spettacolo" },
  { domanda: "A Steamboat, in Colorado, c'è una gara in cui, dopo la discesa e il salto con gli sci, prima del traguardo bisogna anche...", rispostaVera: "sellare un cavallo", balleCasa: ["mungere una capra", "accendere un falò", "friggere due uova"], cat: "spettacolo" },
  { domanda: "In Inghilterra i tifosi del Grimsby Town sono famosi perché in trasferta agitano sugli spalti...", rispostaVera: "grossi pesci gonfiabili", balleCasa: ["grosse salsicce gonfiabili", "grossi dinosauri gonfiabili", "grosse teiere gonfiabili"], cat: "spettacolo" },
  { domanda: "Nel 2015 un artista famoso disegnò la nuova mascotte del Partick Thistle, squadra di Glasgow:...", rispostaVera: "un sole dall'aria inquietante", balleCasa: ["una nuvola con le occhiaie", "un cardo con i baffi", "un haggis con i denti storti"], cat: "spettacolo" },
  { domanda: "Alle partite di baseball dei Saints, in Minnesota, a portare le palline nuove all'arbitro ci pensa...", rispostaVera: "un maialino", balleCasa: ["un pinguino", "un tacchino", "un alpaca"], cat: "spettacolo" },
  { domanda: "Chi vince la Kuurne-Bruxelles-Kuurne, classica belga di ciclismo, sul podio riceve...", rispostaVera: "un asino di peluche", balleCasa: ["un gallo di peluche", "un castoro di peluche", "un cinghiale di peluche"], cat: "spettacolo" },
  { domanda: "In Belgio, chi vince una delle gare di ciclocross del trofeo X2O riceve sul podio...", rispostaVera: "una grossa papera gialla", balleCasa: ["un grosso stivale verde", "un grande rubinetto dorato", "una grossa spugna rosa"], cat: "spettacolo" },
  { domanda: "Un tempo in Islanda la tv di Stato non trasmetteva il giovedì, e fino al 1983 restava spenta anche...", rispostaVera: "per l'intero mese di luglio", balleCasa: ["durante la tosatura delle pecore", "nelle notti di aurora boreale", "per tutta la stagione del merluzzo"], cat: "spettacolo" },
  { domanda: "Negli anni '50, quando c'era un guasto o un buco tra i programmi, la tv inglese BBC mandava in onda...", rispostaVera: "le mani di un vasaio al tornio", balleCasa: ["i piedi di un pigiatore d'uva", "le dita di un sarto che cuce", "un fornaio che impasta il pane"], cat: "spettacolo" },
  { domanda: "Per dire che le trasmissioni erano finite, la tv neozelandese mostrava un cartone in cui un kiwi andava a dormire...", rispostaVera: "dentro una parabola satellitare", balleCasa: ["dentro una vecchia teiera", "sopra l'antenna di un tetto", "nel cassetto di un armadio"], cat: "spettacolo" },
  { domanda: "In un quiz inglese sulle freccette, chi perdeva tornava a casa con un torello di gomma e...", rispostaVera: "i soldi per l'autobus", balleCasa: ["i calzini del conduttore", "un sacchetto di patatine", "una foto del montepremi"], cat: "spettacolo" },
  { domanda: "Nel quiz per bambini «Crackerjack», della BBC, chi sbagliava una risposta doveva tenere in braccio...", rispostaVera: "un cavolo", balleCasa: ["un'anguria", "una gallina", "un mattone"], cat: "spettacolo" },
  { domanda: "In un gioco a premi della BBC ambientato su un pianeta alieno, per due stagioni il sovrano di quel pianeta fu...", rispostaVera: "una pianta in vaso", balleCasa: ["un aspirapolvere", "un telefono a disco", "una lampada da tavolo"], cat: "spettacolo" },
  { domanda: "Negli anni '50 lo scienziato Claude Shannon si costruì per sfizio una calcolatrice che faceva i conti...", rispostaVera: "in numeri romani", balleCasa: ["in note musicali", "in alfabeto Morse", "in dita alzate"], cat: "invenzioni" },
  { domanda: "Il robot Elektro, star della fiera di New York del 1939, camminava, parlava e in carriera imparò perfino a...", rispostaVera: "fumare e gonfiare palloncini", balleCasa: ["pelare e tagliare patate", "lucidare e allacciare scarpe", "mescolare e distribuire carte"], cat: "invenzioni" },
  { domanda: "Nel 1928 Eric, il primo robot inglese, inaugurò una mostra a Londra; secondo i giornali, mentre parlava...", rispostaVera: "sparava scintille dai denti", balleCasa: ["soffiava vapore dalle orecchie", "lanciava coriandoli dal naso", "faceva girare gli occhi"], cat: "invenzioni" },
  { domanda: "Negli anni '30 nelle hall di certi cinema americani c'era una macchina con un casco che, per divertimento,...", rispostaVera: "ti leggeva i bernoccoli", balleCasa: ["ti faceva la messa in piega", "ti misurava gli sbadigli", "ti prediceva il marito"], cat: "invenzioni" },
  { domanda: "Negli anni '30 un inventore inglese presentò un nuovo mezzo di trasporto: chi lo guidava stava seduto...", rispostaVera: "dentro un'unica ruota gigante", balleCasa: ["dentro una grossa palla di vetro", "sopra quattro lunghi trampoli", "sotto un grosso ombrellone a vela"], cat: "invenzioni" },
  // sesto blocco del 24 dicembre 2026 (fonti in D:/SG-balla-frasi/tenute-YAZAJBKB.json, controllate a pagina aperta)
  { domanda: "Nel 1990 il biologo Dale Clayton, per rendere omaggio al fumettista Gary Larson, ha dato il suo nome a...", rispostaVera: "un pidocchio dei gufi", balleCasa: ["una zecca delle capre", "un verme delle triglie", "una pulce dei criceti"], cat: "animali" },
  { domanda: "Nel 1977 un entomologo chiamò per scherzo una nuova vespa australiana con il nome scientifico di...", rispostaVera: "«Aha ha»", balleCasa: ["«Ops bis»", "«Uffa mo»", "«Boh boh»"], cat: "animali" },
  { domanda: "Uno studio svizzero del 2020 ha scoperto che i bombi a corto di polline, per far fiorire prima le piante,...", rispostaVera: "ne mordicchiano le foglie", balleCasa: ["ne annaffiano le radici", "ci ronzano sopra per ore", "ne strofinano il fusto"], cat: "animali" },
  { domanda: "La cincia giapponese, davanti al nido, sbatte le ali per dire al partner...", rispostaVera: "«prima tu»", balleCasa: ["«ho fame»", "«tocca a te pulire»", "«dove sei stato?»"], cat: "animali" },
  { domanda: "A Cuba una liana ha una foglia a forma di scodella che serve a...", rispostaVera: "farsi trovare dai pipistrelli", balleCasa: ["dar da bere alle raganelle", "fare ombra ai propri fiori", "far scivolare giù le formiche"], cat: "animali" },
  { domanda: "Il bruco della sfinge del noce, quando un uccello prova a beccarlo,...", rispostaVera: "si mette a fischiare", balleCasa: ["si finge un rametto secco", "si lascia cadere con un filo", "gli sputa addosso una schiuma"], cat: "animali" },
  { domanda: "In Amazzonia un ragnetto, forse per ingannare i nemici, con foglie e avanzi costruisce nella sua tela...", rispostaVera: "un pupazzo di ragno più grande di lui", balleCasa: ["una porta finta con tanto di maniglia", "un muso di rana con due occhioni", "una seconda tela fatta per bellezza"], cat: "animali" },
  { domanda: "C'è un piccolo insetto, la cicalina, che quando deve fare la pipì non si limita a lasciarla cadere:...", rispostaVera: "lancia le gocce con una catapulta", balleCasa: ["si appende a testa in giù", "aspetta che passi una formica", "la spruzza girando come una trottola"], cat: "animali" },
  { domanda: "C'è un grillo indiano che, per far colpo sulle femmine lontane,...", rispostaVera: "si fa un megafono con una foglia", balleCasa: ["canta dentro un guscio di lumaca", "sale a cantare sui fili della luce", "si fa un tamburo con un seme secco"], cat: "animali" },
  { domanda: "In Inghilterra, nel palazzo del vescovo di Wells, i cigni del fossato quando vogliono mangiare...", rispostaVera: "suonano una campana tirando una corda", balleCasa: ["bussano col becco al portone", "fanno la fila davanti alla cucina", "sbattono le ali contro i vetri"], cat: "animali" },
  { domanda: "Nel 2016 in Galles un gabbiano fu portato in un centro di recupero tutto arancione: era finito in...", rispostaVera: "un bidone di pollo al curry", balleCasa: ["una vasca di aranciata", "un secchio di vernice da cantiere", "una cassa di patatine alla paprika"], cat: "animali" },
  { domanda: "A Sapporo, in Giappone, c'era un banchetto gestito «in prima persona» da un cane, che vendeva...", rispostaVera: "patate dolci arrostite", balleCasa: ["biglietti della lotteria", "ombrelli per la pioggia", "calzini fatti a mano"], cat: "animali" },
  { domanda: "A Yale hanno scoperto che chi guarda foto di cuccioli tenerissimi, rispetto agli altri,...", rispostaVera: "scoppia più bolle del pluriball", balleCasa: ["mangia più patatine", "parla con la voce più bassa", "stringe meno forte la mano"], cat: "scienza" },
  { domanda: "Due fisici americani hanno studiato i video dei concerti metal e scoperto che la gente che poga si muove come...", rispostaVera: "le molecole di un gas", balleCasa: ["un branco di sardine", "le palle da biliardo a fine partita", "i chicchi di riso in pentola"], cat: "scienza" },
  { domanda: "Nel 2016 due matematici di Liverpool hanno trovato nuovi modi di tagliare la pizza in fette tutte uguali, di cui alcune...", rispostaVera: "non toccano il centro", balleCasa: ["non hanno nemmeno un angolo", "hanno un buco in mezzo", "hanno la forma di una stella"], cat: "scienza" },
  { domanda: "Alcuni fisici hanno filmato al rallentatore i popcorn e scoperto che, scoppiando, il chicco...", rispostaVera: "fa una capriola in aria", balleCasa: ["si sgonfia per un istante", "lancia fuori un seme minuscolo", "cambia colore due volte"], cat: "scienza" },
  { domanda: "Per non far schizzare la pipì, degli ingegneri canadesi hanno progettato un orinatoio a forma di...", rispostaVera: "conchiglia di nautilus", balleCasa: ["imbuto da cantina", "foglia di insalata", "campana rovesciata"], cat: "scienza" },
  { domanda: "Alcuni matematici, per mettere alla prova i loro metodi, hanno calcolato il più breve percorso a piedi che tocca quasi...", rispostaVera: "tutti i pub britannici", balleCasa: ["tutte le cabine rosse inglesi", "tutti i castelli scozzesi", "tutte le statue con un cavallo"], cat: "scienza" },
  { domanda: "In uno studio neozelandese, dopo un breve video senza spiegazioni, molte persone si sentivano più capaci di...", rispostaVera: "far atterrare un aereo di linea", balleCasa: ["far partorire una mucca", "portare una nave in porto", "domare un cavallo selvaggio"], cat: "scienza" },
  { domanda: "Un ricercatore americano ha fatto calcolare al computer il percorso migliore da seguire con gli occhi per...", rispostaVera: "trovare Wally nei suoi libri", balleCasa: ["leggere le etichette dello shampoo", "cercare le chiavi in salotto", "guardare un quadro in un museo"], cat: "scienza" },
  { domanda: "Il maschio di una seppia australiana, mentre corteggia una femmina con un rivale accanto,...", rispostaVera: "si traveste da femmina solo da un lato", balleCasa: ["cambia colore a ritmo come un semaforo", "si nasconde sotto un finto sasso", "disegna sulla pelle un secondo paio d'occhi"], cat: "animali" },
  { domanda: "In Sudamerica c'è un uccellino che, per conquistare la femmina,...", rispostaVera: "suona le proprie ali come un violino", balleCasa: ["batte il becco sui rami come un batterista", "gonfia il petto e fa la cornamusa", "fischia dalle narici come un flauto"], cat: "animali" },
  { domanda: "Il piccione dal ciuffo australiano, quando scappa da un pericolo, dà l'allarme agli altri...", rispostaVera: "con il fischio di una penna", balleCasa: ["con uno schiocco del becco", "sbattendo i piedi per terra", "lasciando cadere un sassolino"], cat: "animali" },
  { domanda: "In Sudamerica c'è una raganella che, per non seccarsi al sole, con le zampe...", rispostaVera: "si spalma addosso la cera che produce", balleCasa: ["si copre la testa con una foglia", "si bagna a turno i fianchi di saliva", "si impasta una tuta di fango rosso"], cat: "animali" },
  { domanda: "A Sausalito, in California, gli abitanti delle case galleggianti non dormivano per un misterioso ronzio: era...", rispostaVera: "un coro di pesci in amore", balleCasa: ["il russare di un leone marino", "un alveare sotto il molo", "la radio persa di un pescatore"], cat: "animali" },
  { domanda: "Per studiare l'imbarazzo, degli psicologi americani mandarono alcuni studenti in una stanza con altri ragazzi, facendo loro indossare...", rispostaVera: "la maglietta col faccione di un cantante", balleCasa: ["il cappello gigante da cuoco", "il pigiama con gli orsetti", "le ciabatte a forma di coniglio"], cat: "scienza" },
  { domanda: "In un famoso esperimento del 1966, un concorrente di quiz bravissimo risultava ancora più simpatico se...", rispostaVera: "si rovesciava addosso il caffè", balleCasa: ["sbagliava il nome del presentatore", "aveva un calzino di un altro colore", "starnutiva prima di rispondere"], cat: "scienza" },
  { domanda: "In Argentina una fetta di formaggio con la cotognata è un dolce così comune che ha un soprannome:...", rispostaVera: "«il vigile»", balleCasa: ["«il ragioniere»", "«il cognato»", "«il portiere»"], cat: "mondo" },
  { domanda: "In Brasile alle feste di compleanno si mangia un dolcetto di prugna e cocco che si chiama, tradotto,...", rispostaVera: "«occhio di suocera»", balleCasa: ["«dente del nonno»", "«naso di zia»", "«orecchio del capo»"], cat: "mondo" },
  { domanda: "In Olanda c'è un piatto di purè e fagioli il cui nome, tradotto, significa...", rispostaVera: "«culetti nudi nell'erba»", balleCasa: ["«piedi freddi nel fango»", "«nasi rossi nella neve»", "«pance molli al sole»"], cat: "mondo" },
  { domanda: "In Norvegia un dolce al bicchiere con mele, panna e briciole di pane si chiama, tradotto,...", rispostaVera: "«contadinelle col velo»", balleCasa: ["«pompieri col cappello»", "«postini sotto la neve»", "«sagrestani in vestaglia»"], cat: "mondo" },
  { domanda: "In Frisia orientale, in Germania, se non vuoi che ti riempiano ancora la tazza di tè devi...", rispostaVera: "lasciarci dentro il cucchiaino", balleCasa: ["metterci sopra il tovagliolo", "nasconderla sotto la sedia", "darle due colpetti col dito"], cat: "mondo" },
  { domanda: "A Vancouver un negozio, per far vergognare chi non portava la borsa, stampò sui sacchetti finte insegne, come «Ingrosso di pomata per ___».", rispostaVera: "le verruche", balleCasa: ["i calli ai piedi", "la forfora grassa", "le ascelle pelose"], cat: "mondo" },
  { domanda: "Nel 2009 in Gran Bretagna misero in vendita delle patatine, senza carne dentro, al gusto di...", rispostaVera: "scoiattolo piccante", balleCasa: ["cinghiale affumicato", "piccione alla brace", "lumaca all'aglio"], cat: "invenzioni" },
  { domanda: "Nel 2014 la popolare marca giapponese di ghiaccioli Garigari-kun ne mise in vendita uno al gusto di...", rispostaVera: "spaghetti al ketchup", balleCasa: ["ramen al maiale", "riso al curry", "frittata alle cipolle"], cat: "invenzioni" },
  { domanda: "Nelle bancarelle delle Filippine le orecchie di maiale alla griglia si chiamano...", rispostaVera: "«walkman»", balleCasa: ["«parabole»", "«infradito»", "«ventagli»"], cat: "mondo" },
  { domanda: "In Messico c'è un cocktail di ostriche e frutti di mare con un nome che, tradotto, vuol dire...", rispostaVera: "«ritorna in vita»", balleCasa: ["«bacio di sirena»", "«baffi del marinaio»", "«schiaffo dell'onda»"], cat: "mondo" },
  { domanda: "In Polonia la gelatina di carne di maiale ha un soprannome che, tradotto, vuol dire...", rispostaVera: "«piedini freddi»", balleCasa: ["«guance tremanti»", "«pancino molle»", "«nasino bagnato»"], cat: "mondo" },
  { domanda: "In Repubblica Ceca se ordini un «uccellino spagnolo» ti portano...", rispostaVera: "un involtino di manzo", balleCasa: ["una frittella di patate", "un formaggio fritto", "una salsiccia in aceto"], cat: "mondo" },
  { domanda: "In Islanda la torta di avena e marmellata di rabarbaro ha un nome che, tradotto, vuol dire...", rispostaVera: "«felicità coniugale»", balleCasa: ["«pace tra vicini»", "«gioia del postino»", "«orgoglio di zio»"], cat: "mondo" },
  { domanda: "In Svizzera c'è un piatto di pane raffermo, uova e latte che ha un nome curioso:...", rispostaVera: "«fieno degli uccelli»", balleCasa: ["«paglia del parroco»", "«colla delle mucche»", "«neve dei pompieri»"], cat: "mondo" },
  { domanda: "In Renania il piatto di purè di patate e mele, spesso servito col sanguinaccio, si chiama...", rispostaVera: "«cielo e terra»", balleCasa: ["«sole e fango»", "«nonno e nipote»", "«prima e dopo»"], cat: "mondo" },
  { domanda: "Nel 2019 la metro di Tokyo, per convincere i pendolari a viaggiare prima dell'ora di punta, offrì in premio...", rispostaVera: "spaghetti di grano saraceno", balleCasa: ["palline di riso al salmone", "cuscini a forma di vagone", "biglietti della lotteria"], cat: "mondo" },
  { domanda: "In Svizzera il celebre clacson a tre note degli autobus postali di montagna viene da...", rispostaVera: "un'opera di Rossini", balleCasa: ["un valzer di Strauss", "una marcia di Verdi", "un minuetto di Mozart"], cat: "mondo" },
  { domanda: "A Melbourne, per mettere in guardia i pedoni distratti, una campagna del 2011 paragonò il tram a...", rispostaVera: "un rinoceronte sullo skateboard", balleCasa: ["un ippopotamo sul monopattino", "un bisonte sui pattini a rotelle", "un tricheco in bicicletta"], cat: "mondo" },
  { domanda: "Nel 2016 l'aeroporto di San Francisco, per calmare i passeggeri nervosi, arruolò...", rispostaVera: "un maiale con le unghie smaltate", balleCasa: ["un'oca col gilet catarifrangente", "un lama con gli occhiali da sole", "una capra col cappello da hostess"], cat: "animali" },
  { domanda: "Nel 2013 in una stazione della metro di Mosca c'era una macchinetta che dava un biglietto gratis a chi...", rispostaVera: "faceva 30 piegamenti sulle gambe", balleCasa: ["cantava 2 strofe senza stonare", "stava 3 minuti su un piede solo", "abbracciava 10 passeggeri di fila"], cat: "mondo" },
  { domanda: "La compagnia sudafricana Kulula coprì un aereo di scritte con le frecce: quella puntata sul posto del comandante diceva...", rispostaVera: "«il pezzo grosso»", balleCasa: ["«l'unico sveglio»", "«il tizio coi baffi»", "«il nostro autista»"], cat: "mondo" },
  { domanda: "Al Magic Castle Hotel di Los Angeles, a bordo piscina, c'è un telefono rosso per farsi portare...", rispostaVera: "ghiaccioli gratis", balleCasa: ["pannocchie gratis", "angurie a fette gratis", "hot dog gratis"], cat: "mondo" },
  { domanda: "Vicino ad Anversa, in Belgio, si può passare la notte dentro un'opera d'arte a forma di...", rispostaVera: "intestino gigante", balleCasa: ["orecchio gigante", "dentiera gigante", "ombelico gigante"], cat: "mondo" },
  { domanda: "A Tokyo è nato un ostello dove i letti sono nascosti dentro...", rispostaVera: "gli scaffali di una libreria", balleCasa: ["le cabine di una funivia", "i cassetti di una merceria", "gli armadietti di una palestra"], cat: "invenzioni" },
  { domanda: "Sull'isola di Vancouver, in Canada, c'è un albergo nel bosco dove si dorme dentro...", rispostaVera: "grandi palle appese agli alberi", balleCasa: ["vecchie canoe legate ai rami", "enormi funghi con la porticina", "grosse botti nascoste nel muschio"], cat: "mondo" },
  { domanda: "Un famigerato souvenir dell'isola giapponese di Hokkaido è la caramella al gusto di...", rispostaVera: "agnello alla griglia", balleCasa: ["tonno e maionese", "zuppa di alghe", "cavolo in umido"], cat: "mondo" },
  { domanda: "Il Galateo, nel Cinquecento, vietava di guardare nel fazzoletto dopo essersi soffiati il naso, come se dal cervello fossero scesi...", rispostaVera: "perle e rubini", balleCasa: ["pensieri e poesie", "monete e anelli", "pesci e gamberi"], cat: "storia" },
  { domanda: "Il re del Portogallo João VI, duro d'orecchi, aveva un trono speciale: chi voleva parlargli doveva inginocchiarsi e parlare...", rispostaVera: "nella bocca di un leone scolpito", balleCasa: ["nella proboscide di un elefante", "nel becco di un'aquila dorata", "nell'ombelico di un angioletto"], cat: "storia" },
  { domanda: "Nelle università tedesche del Cinquecento, per diventare veri studenti, le matricole dovevano indossare un cappuccio con le corna e in bocca...", rispostaVera: "due zanne di cinghiale", balleCasa: ["due code di volpe", "due ferri di cavallo", "due gusci di noce"], cat: "storia" },
  { domanda: "A High Wycombe, in Inghilterra, il nuovo sindaco, appena eletto, per tradizione deve davanti a tutti...", rispostaVera: "salire su una bilancia", balleCasa: ["cavalcare una mucca", "mungere una capra", "mangiare una cipolla"], cat: "mondo" },
  { domanda: "Nei teatri di Parigi dell'Ottocento si assoldavano applauditori di varie specialità: quelli che ridevano, quelle che piangevano e perfino i...", rispostaVera: "solleticatori", balleCasa: ["sbadigliatori", "russatori", "starnutitori"], cat: "storia" },
  { domanda: "Nelle fiere inglesi del Medioevo le liti si risolvevano subito in un tribunale speciale, detto il tribunale...", rispostaVera: "dei piedi polverosi", balleCasa: ["delle mani unte", "dei nasi rossi", "delle tasche vuote"], cat: "storia" },
  { domanda: "A Dunmow, in Inghilterra, chi giura di non essersi pentito delle nozze per un anno e un giorno può vincere, col coniuge,...", rispostaVera: "un enorme pezzo di pancetta", balleCasa: ["un'enorme forma di formaggio", "una grossa botte di sidro", "un robusto letto di quercia"], cat: "mondo" },
  { domanda: "La prima protesta studentesca di Harvard, nel 1766, scoppiò perché alla mensa continuavano a servire ___ andato a male.", rispostaVera: "il burro", balleCasa: ["il pesce", "il latte", "lo stufato"], cat: "storia" },
  { domanda: "Nel 1855 il medico inglese Richard Deakin pubblicò un intero libro dedicato a tutto quello che aveva trovato dentro il Colosseo, cioè...", rispostaVera: "420 specie di piante", balleCasa: ["130 specie di lumache", "600 bottoni smarriti", "250 tipi di ragnatele"], cat: "storia" },
  { domanda: "Al college di Eton, fino al 1844, nel giorno di una festa i ragazzi fermavano i passanti per soldi e in cambio davano loro...", rispostaVera: "un pizzico di sale", balleCasa: ["un pelo di cavallo", "una foglia d'insalata", "un verso in latino"], cat: "storia" },
  { domanda: "Nel 2016 due americani lanciarono una spazzola di silicone per il gatto che il padrone deve...", rispostaVera: "tenere in bocca per leccarlo", balleCasa: ["legare al mento per strofinarlo", "calzare al piede per grattarlo", "mettere sul naso per annusarlo"], cat: "invenzioni" },
  { domanda: "Un californiano brevettò una macchina a motore da agganciare alla culla che, per far addormentare il neonato...", rispostaVera: "gli dà pacche sul sedere", balleCasa: ["gli soffia piano in faccia", "gli gratta la pianta dei piedi", "gli tira piano un orecchio"], cat: "invenzioni" },
  { domanda: "Negli anni 2000 negli Stati Uniti si vendeva davvero, per circa venti dollari, un apparecchio inutilissimo:...", rispostaVera: "il riavvolgitore di DVD", balleCasa: ["la gomma per cancellare gli sms", "il temperino per chiavette USB", "la spazzola per pulire le email"], cat: "invenzioni" },
  { domanda: "Jeff Bezos ha chiesto il brevetto per un telefono che, mentre cade, per non atterrare dalla parte sbagliata...", rispostaVera: "spara piccoli getti di gas", balleCasa: ["sbatte due piccole alette", "allunga una coda di gomma", "apre una minuscola vela"], cat: "invenzioni" },
  { domanda: "Chi giocava a una copia pirata del videogioco «Serious Sam 3» veniva inseguito per tutta la partita da...", rispostaVera: "uno scorpione rosa immortale", balleCasa: ["un coniglio gigante immortale", "un pagliaccio viola immortale", "una vecchietta armata immortale"], cat: "spettacolo" },
  { domanda: "Il nome dell'errore «Guru Meditation» dei computer Amiga viene da un passatempo: i programmatori stavano immobili, come santoni, sopra...", rispostaVera: "una pedana per videogiochi", balleCasa: ["un cuscino per massaggi", "una bilancia per neonati", "un tappeto per la ginnastica"], cat: "invenzioni" },
  { domanda: "Steve Wozniak di Apple ottenne il numero di telefono 888-8888, ma era inutilizzabile: chiamavano di continuo...", rispostaVera: "neonati che premevano tasti a caso", balleCasa: ["pizzerie con il fax inceppato", "fidanzati che provavano il telefono", "nonne che cercavano il meteo"], cat: "invenzioni" },
  { domanda: "Nei vecchi computer Mac, la finestra «Imposta pagina» mostrava come sarebbe uscito il foglio col disegno di...", rispostaVera: "un animale mezzo cane e mezzo mucca", balleCasa: ["un animale mezzo gatto e mezzo foca", "un animale mezzo gufo e mezzo maiale", "un animale mezzo topo e mezzo cervo"], cat: "invenzioni" },
  { domanda: "La disegnatrice del robottino verde di Android ha raccontato di essersi ispirata...", rispostaVera: "agli omini sulle porte dei bagni", balleCasa: ["ai birilli di un vecchio bowling", "agli idranti davanti al suo ufficio", "alle mollette stese sul balcone"], cat: "invenzioni" },
  { domanda: "In Linux esiste davvero un messaggio d'errore che, anche per un guaio banale, avvisa che la stampante...", rispostaVera: "sta andando a fuoco", balleCasa: ["si è offesa a morte", "è andata in ferie", "ha ancora fame"], cat: "scienza" },
  { domanda: "Nel salvaschermo di Windows coi tubi colorati, ogni tanto in una giuntura, al posto dello snodo, spuntava...", rispostaVera: "una teiera", balleCasa: ["una paperella", "una ciabatta", "una melanzana"], cat: "invenzioni" },
  { domanda: "In «Batman: Arkham Asylum», dietro un muro qualunque, gli sviluppatori nascosero una stanza con dentro...", rispostaVera: "i progetti del gioco successivo", balleCasa: ["le foto di loro tutti in mutande", "la cameretta d'infanzia del Joker", "un flipper funzionante di Batman"], cat: "spettacolo" },
  { domanda: "Per le corse e i salti del primo «Prince of Persia», l'autore filmò e poi ricalcò...", rispostaVera: "il fratello minore in un parcheggio", balleCasa: ["un postino inseguito da un cane", "il suo professore di ginnastica", "la zia che saltava sul letto"], cat: "spettacolo" },
  { domanda: "Un informatico trasformò lo sparatutto «Doom» in un attrezzo da lavoro: sparando ai mostri si...", rispostaVera: "chiudevano i programmi del computer", balleCasa: ["cancellavano le mail di pubblicità", "pagavano le bollette dell'ufficio", "ordinavano le pizze per i colleghi"], cat: "invenzioni" },
  { domanda: "Nel football universitario americano, il primo trofeo messo in palio tra Illinois e Ohio State era...", rispostaVera: "una tartaruga viva", balleCasa: ["una capra viva", "una papera viva", "una puzzola viva"], cat: "spettacolo" },
  { domanda: "Nel football universitario americano, da uno scherzo su Twitter è nato un trofeo fatto di 5 dollari e...", rispostaVera: "pezzi di una sedia rotta", balleCasa: ["cocci di una tazza rotta", "resti di un ombrello rotto", "denti di un pettine rotto"], cat: "spettacolo" },
  { domanda: "Al mondiale inglese di lancio del sanguinaccio, perché non si spappoli, il salume si tira avvolto in...", rispostaVera: "un paio di collant", balleCasa: ["un vecchio calzino", "un guanto da forno", "una cuffia da doccia"], cat: "mondo" },
  { domanda: "In Giappone chi vince un torneo di sumo, oltre alla coppa, può portarsi a casa anche...", rispostaVera: "benzina per un anno", balleCasa: ["dentifricio per un anno", "gelato per un anno", "bucato gratis per un anno"], cat: "spettacolo" },
  { domanda: "Negli Stati Uniti si corrono vere gare di velocità, con tanto di pista e classifiche, tra...", rispostaVera: "levigatrici elettriche", balleCasa: ["aspirapolvere senza fili", "frullatori a immersione", "spazzolini elettrici"], cat: "mondo" },
  { domanda: "Il golfista Luke Donald, vincendo un torneo in Giappone, si guadagnò come premio anche...", rispostaVera: "una mucca", balleCasa: ["un tonno", "una risaia", "un ciliegio"], cat: "spettacolo" },
  { domanda: "Ai «Redneck Games», in America, per la gara di lancio dei ferri di cavallo al posto dei ferri si usavano...", rispostaVera: "tavolette del water", balleCasa: ["ciabatte di gomma", "coperchi di pentola", "ruote di passeggino"], cat: "mondo" },
  { domanda: "In California c'è una gara di strambe sculture a pedali che assegna anche un premio per la migliore...", rispostaVera: "bustarella ai giudici", balleCasa: ["scenata davanti ai giudici", "scusa per il ritardo", "caduta nel fango"], cat: "mondo" },
  { domanda: "Per il viscido strisciare dei serpenti ne «I predatori dell'arca perduta», il tecnico del suono registrò...", rispostaVera: "le mani in un pasticcio al formaggio", balleCasa: ["le mani in un secchio di trippa", "i piedi in una teglia di lasagne", "un mocio strizzato in una bacinella"], cat: "spettacolo" },
  { domanda: "Per il rumore dei pugni di «Fight Club» i tecnici del suono presero a botte, tra l'altro,...", rispostaVera: "dei polli ripieni di noci", balleCasa: ["delle angurie ripiene di biscotti", "delle zucche ripiene di sedani", "dei cuscini ripieni di grissini"], cat: "spettacolo" },
  { domanda: "Il famoso ritmo di batteria di «Umbrella» di Rihanna nasce da...", rispostaVera: "una base gratis già dentro GarageBand", balleCasa: ["un demo già dentro una tastiera Casio", "un jingle già pronto dentro Windows XP", "un esercizio preso da un corso su CD"], cat: "spettacolo" },
  { domanda: "A metà di «Sweet Dreams» degli Eurythmics, quei rintocchi sono Annie Lennox e Dave Stewart che suonano...", rispostaVera: "delle bottiglie del latte", balleCasa: ["dei barattoli di pelati", "dei tubi dell'aspirapolvere", "dei termosifoni di casa"], cat: "spettacolo" },
  { domanda: "In «L'esorcista» lo scricchiolio della testa che gira fu ottenuto torcendo davanti al microfono un vecchio...", rispostaVera: "portafoglio di pelle", balleCasa: ["cestino di vimini", "scarpone da sci", "guanto da baseball"], cat: "spettacolo" },
  { domanda: "Per il risucchio del verme gigante in «Dune», un tecnico del suono...", rispostaVera: "si ficcò in bocca un microfono", balleCasa: ["risucchiò uno spaghetto lunghissimo", "infilò la testa in un secchio", "registrò il nonno mentre russava"], cat: "spettacolo" },
  { domanda: "Il creatore di Wallace e Gromit scelse il formaggio preferito di Wallace, il Wensleydale, perché il nome...", rispostaVera: "gli faceva muovere bene la bocca", balleCasa: ["ricordava quello del suo dentista", "stava giusto su un cartellone", "faceva abbaiare il suo cane"], cat: "spettacolo" },
  { domanda: "La celebre sigla della serie «Seinfeld» è fatta con un basso suonato alla tastiera e con...", rispostaVera: "schiocchi fatti con la bocca", balleCasa: ["colpi di forchetta sui piatti", "cigolii di una sedia da bar", "rimbalzi di una pallina da ping pong"], cat: "spettacolo" },
  // settimo blocco del 24 dicembre 2026 (fonti in D:/SG-balla-frasi/tenute-LAMANAOA.json, controllate a pagina aperta)
  { domanda: "Nel 2024 in Olanda la polizia sorprese un ladro ancora dentro la casa in cui era entrato: stava tranquillamente...", rispostaVera: "friggendosi delle salsicce", balleCasa: ["stirandosi una camicia", "lavando i piatti sporchi", "facendo il bagno al gatto"], cat: "mondo" },
  { domanda: "Nel 2018 in Inghilterra la polizia fermò un'auto senza volante: l'uomo guidava seduto su un secchio e sterzava con...", rispostaVera: "un paio di pinze", balleCasa: ["il manico di una scopa", "il coperchio di una pentola", "un mestolo da cucina"], cat: "mondo" },
  { domanda: "La marca Columbia ha cucito in certe camicie da donna ___ anche per pagare meno tasse alla dogana.", rispostaVera: "una taschina vicino alla vita", balleCasa: ["un cappuccio finto dietro il collo", "un bottone di legno sul gomito", "una cerniera lunga sulla schiena"], cat: "invenzioni" },
  { domanda: "Nel 2011 la polizia norvegese fermò due svedesi con un furgone carico di ___ da rivendere di contrabbando.", rispostaVera: "circa 250 chili di burro", balleCasa: ["circa 300 chili di caramelle", "circa 200 chili di caffè", "circa 150 chili di Nutella"], cat: "mondo" },
  { domanda: "Nel 2023 vicino a Seattle un agente fermò un'auto nella corsia riservata a chi viaggia almeno in due: il passeggero era...", rispostaVera: "un pupazzo da pagliaccio", balleCasa: ["un manichino da sposa", "un orso di peluche gigante", "un Babbo Natale gonfiabile"], cat: "mondo" },
  { domanda: "Nel 2021 la polizia australiana fermò un uomo senza patente che se ne andava in giro alla guida di...", rispostaVera: "un frigo portatile a motore", balleCasa: ["un divano con le ruote a motore", "una valigia con il motore", "una carriola a motore"], cat: "mondo" },
  { domanda: "Nel 2021 la catena inglese Marks & Spencer portò in tribunale il discount Aldi per difendere...", rispostaVera: "una torta a forma di bruco", balleCasa: ["un budino a forma di gufo", "un panino a forma di riccio", "un biscotto a forma di rana"], cat: "mondo" },
  { domanda: "In Colorado un giudice puniva chi faceva troppo rumore obbligandolo ad ascoltare per un'ora cose come...", rispostaVera: "le canzoni del dinosauro Barney", balleCasa: ["le sigle dei Teletubbies", "i gorgheggi dello yodel svizzero", "i canti delle balene"], cat: "mondo" },
  { domanda: "Tra le cose dimenticate sulle auto di Uber, l'azienda ha raccontato nel 2025 di aver trovato anche ___", rispostaVera: "175 mini hamburger", balleCasa: ["200 paperelle di gomma", "120 palline da tennis", "90 calzini spaiati"], cat: "mondo" },
  { domanda: "Nel 2024 la biblioteca di Worcester, negli USA, perdonava i debiti per libri persi o rovinati a chi portava...", rispostaVera: "una foto di un gatto", balleCasa: ["una poesia d'amore", "un calzino spaiato", "una ricetta della nonna"], cat: "mondo" },
  { domanda: "In Alaska c'è una biblioteca dove con la tessera, oltre ai libri, si possono prendere in prestito...", rispostaVera: "pellicce e teschi di animali", balleCasa: ["costumi da orso e da salmone", "fisarmoniche e cornamuse", "motoslitte con il pieno"], cat: "animali" },
  { domanda: "In diverse biblioteche americane con la tessera si possono prendere in prestito ___ a forma di personaggi dei cartoni.", rispostaVera: "teglie per torte", balleCasa: ["cuscini da divano", "costumi da bagno", "lampade da notte"], cat: "invenzioni" },
  { domanda: "In Olanda, quando un ragazzo supera la maturità, la famiglia espone la bandiera e ci appende anche...", rispostaVera: "il suo zaino di scuola", balleCasa: ["una sua vecchia scarpa", "il suo diario segreto", "le sue mutande portafortuna"], cat: "mondo" },
  { domanda: "Nel 2015 il Comune olandese di Purmerend consigliò di uscire la sera con l'ombrello, per colpa di...", rispostaVera: "un gufo molto aggressivo", balleCasa: ["un pavone molto aggressivo", "un cigno molto aggressivo", "un gabbiano molto aggressivo"], cat: "animali" },
  { domanda: "A Tokyo è nata un'agenzia di viaggi che porta in gita, e fotografa davanti ai monumenti, soltanto...", rispostaVera: "i peluche dei clienti", balleCasa: ["le piante dei clienti", "i nani da giardino dei clienti", "le foto dei nonni"], cat: "mondo" },
  { domanda: "Al MIT, la famosa università americana, gli studenti possono vincere a sorteggio il diritto di tenersi in camera per un anno...", rispostaVera: "un'opera d'arte vera", balleCasa: ["un robot di laboratorio", "uno scheletro di dinosauro", "un sasso venuto dalla Luna"], cat: "mondo" },
  { domanda: "Nel paesino canadese di Komarno c'è una gigantesca statua di metallo che fa anche da banderuola: raffigura...", rispostaVera: "una zanzara", balleCasa: ["un castoro", "un'oca", "una trota"], cat: "mondo" },
  { domanda: "Sulla riva di un fiume a Ekaterinburg, in Russia, c'è un grande monumento di cemento dedicato...", rispostaVera: "alla tastiera del computer", balleCasa: ["al telecomando della televisione", "al joystick dei videogiochi", "al mouse senza filo"], cat: "mondo" },
  { domanda: "A Oviedo, in Spagna, davanti a un teatro c'è una scultura di bronzo alta circa 4 metri che raffigura...", rispostaVera: "un enorme sedere", balleCasa: ["un enorme orecchio", "un enorme naso", "un enorme piede"], cat: "mondo" },
  { domanda: "Una famosa statua di Bruxelles mostra un tizio che sbuca da un tombino e...", rispostaVera: "fa lo sgambetto a un poliziotto", balleCasa: ["solletica il piede a un turista", "ruba le patatine a un passante", "fa la linguaccia a una suora"], cat: "mondo" },
  { domanda: "La cittadina di Riverside, in Iowa, ha messo una pietra commemorativa per segnare il punto esatto in cui...", rispostaVera: "nascerà il capitano Kirk", balleCasa: ["atterrerà il primo alieno", "tornerà a cantare Elvis", "parcheggerà Babbo Natale"], cat: "spettacolo" },
  { domanda: "La mascotte del carcere di Asahikawa, in Giappone, ha un faccione quadrato e, al posto dei capelli,...", rispostaVera: "un enorme fiore viola", balleCasa: ["un enorme fungo rosso", "un enorme cavolo verde", "un'enorme chiave dorata"], cat: "mondo" },
  { domanda: "La mascotte non ufficiale dell'università Delta State, negli USA, ha i guantoni da boxe ed è...", rispostaVera: "una verdura arrabbiata", balleCasa: ["una ciambella arrabbiata", "un tostapane arrabbiato", "un formaggio arrabbiato"], cat: "spettacolo" },
  { domanda: "La mascotte ufficiale dell'Evergreen State College, nello Stato di Washington, si chiama Speedy ed è...", rispostaVera: "una grossa vongola", balleCasa: ["un grosso bradipo", "una grossa tartaruga", "una grossa patata"], cat: "animali" },
  { domanda: "La mascotte della città giapponese di Fukaya è un coniglio un po' cervo che al posto delle corna ha...", rispostaVera: "due porri", balleCasa: ["due carote", "due banane", "due pannocchie"], cat: "mondo" },
  { domanda: "A Simon's Town, in Sudafrica, dei cartelli chiedono di controllare, prima di partire, che sotto l'auto non ci sia...", rispostaVera: "un pinguino", balleCasa: ["un istrice", "un cucciolo di foca", "un'iguana"], cat: "animali" },
  { domanda: "A Seattle, sotto un ponte, c'è un troll di cemento alto più di 5 metri che stringe in una mano...", rispostaVera: "un vero Maggiolino", balleCasa: ["una vera cabina telefonica", "una vera barca a remi", "un vero carretto dei gelati"], cat: "mondo" },
  { domanda: "Nella cittadina canadese di Mundare c'è un monumento alto circa 13 metri a forma di...", rispostaVera: "salsiccia", balleCasa: ["pannocchia", "carota", "matita"], cat: "mondo" },
  { domanda: "In Svezia il simbolo #, quello degli hashtag, ha un soprannome che vuol dire...", rispostaVera: "deposito di legname", balleCasa: ["tagliere per le aringhe", "pettine per le alci", "finestra di prigione"], cat: "mondo" },
  { domanda: "In gallese la coccinella si chiama «buwch goch gota», cioè alla lettera...", rispostaVera: "mucca rossa e corta", balleCasa: ["pecora rossa a pois", "capra rossa volante", "maialina rossa tonda"], cat: "animali" },
  { domanda: "In irlandese la medusa ha un nome poco elegante, «smugairle róin», che vuol dire...", rispostaVera: "moccio di foca", balleCasa: ["pancia di merluzzo", "ciabatta di sirena", "budino di balena"], cat: "animali" },
  { domanda: "In Giappone, se un ristorante ti propone un «baikingu», cioè un «vichingo», ti sta offrendo...", rispostaVera: "un pranzo a buffet", balleCasa: ["un piatto di pesce crudo", "una birra da un litro", "un tavolo da dividere"], cat: "mondo" },
  { domanda: "In Kenya e Tanzania la parola più usata in swahili per la rotonda stradale viene...", rispostaVera: "dal cartello inglese «tenere la sinistra»", balleCasa: ["dal cognome del primo vigile inglese", "dal verso dei clacson in coda", "dalla marca di un vecchio camion"], cat: "mondo" },
  { domanda: "In malese il tacchino si è chiamato «ayam belanda», che alla lettera vuol dire...", rispostaVera: "pollo olandese", balleCasa: ["gallina portoghese", "oca spagnola", "pavone cinese"], cat: "animali" },
  { domanda: "In Corea, a chi si dimentica sempre tutto, per scherzo si chiede se per caso ha mangiato...", rispostaVera: "carne di corvo", balleCasa: ["brodo di lumache", "uova di piccione", "coda di lucertola"], cat: "mondo" },
  { domanda: "In giapponese far finta di dormire, per non avere scocciature, si dice fare il sonno...", rispostaVera: "del cane procione", balleCasa: ["del gatto del tempio", "della carpa anziana", "del panda impiegato"], cat: "animali" },
  { domanda: "In Norvegia, di uno che sta benissimo e ha avuto una gran fortuna, si dice che è finito in mezzo...", rispostaVera: "al burro fuso nel porridge", balleCasa: ["alla panna montata sulle fragole", "al formaggio filante della fonduta", "al miele in fondo alla tazza"], cat: "mondo" },
  { domanda: "In cinese il gufo ha un nome composto da tre parole, che alla lettera vogliono dire...", rispostaVera: "aquila con la testa di gatto", balleCasa: ["gallina con gli occhi di rana", "corvo con la faccia di nonno", "piccione col collo di gomma"], cat: "animali" },
  { domanda: "In tedesco i dolori ai muscoli dopo la palestra hanno un nome che alla lettera sembra dire...", rispostaVera: "il gattone dei muscoli", balleCasa: ["il riccio dei muscoli", "il mulo dei muscoli", "il granchio dei muscoli"], cat: "mondo" },
  { domanda: "Le palle di gommapiuma Nerf nacquero mentre alcuni inventori provavano un gioco...", rispostaVera: "sugli uomini delle caverne", balleCasa: ["sulle battaglie a cuscinate", "sugli astronauti sulla Luna", "sui cuochi di una pizzeria"], cat: "invenzioni" },
  { domanda: "Il gioco dell'Allegro Chirurgo in origine non aveva pazienti: con la sonda si doveva...", rispostaVera: "cercare acqua nel deserto", balleCasa: ["disinnescare una bomba", "pescare anelli in un lago", "rubare gioielli in un museo"], cat: "invenzioni" },
  { domanda: "La scrittrice Tove Jansson disegnò il primo antenato dei Mumin, dopo un litigio col fratello, sul muro...", rispostaVera: "del gabinetto all'aperto", balleCasa: ["di un faro abbandonato", "della sua aula di scuola", "del forno di un panettiere"], cat: "spettacolo" },
  { domanda: "Mafalda, la bambina dei fumetti che odia la minestra, fu inventata per fare pubblicità a...", rispostaVera: "degli elettrodomestici", balleCasa: ["dei dadi da brodo", "dei biscotti al latte", "delle scarpe per bambini"], cat: "spettacolo" },
  { domanda: "Un granchio degli abissi antartici ha il petto così peloso che il suo soprannome è un omaggio a...", rispostaVera: "David Hasselhoff di Baywatch", balleCasa: ["Tom Selleck di Magnum P.I.", "Sean Connery di James Bond", "Robin Williams di Mrs. Doubtfire"], cat: "animali" },
  { domanda: "L'enorme camion-casa costruito nel 1939 per esplorare l'Antartide sulla neve andava meglio...", rispostaVera: "in retromarcia", balleCasa: ["con una ruota in meno", "spinto a mano", "con il motore spento"], cat: "scienza" },
  { domanda: "Nel 2015 l'astronauta Kjell Lindgren, sulla Stazione Spaziale, tirò fuori e suonò...", rispostaVera: "una cornamusa", balleCasa: ["un sassofono", "una fisarmonica", "un corno alpino"], cat: "scienza" },
  { domanda: "Nel 2018, al largo dell'Antartide, filmarono un cetriolo di mare soprannominato il mostro...", rispostaVera: "pollo senza testa", balleCasa: ["calzino con le pinne", "sedere che nuota", "budino con le orecchie"], cat: "animali" },
  { domanda: "Nel 2007 la spada laser di Luke Skywalker andò nello spazio sullo Shuttle. A consegnarla in aeroporto per il viaggio fu...", rispostaVera: "Chewbacca in persona", balleCasa: ["Harrison Ford in persona", "il maestro Yoda in persona", "il robottino R2-D2 in persona"], cat: "spettacolo" },
  { domanda: "Nel 2012 la mascotte di una missione NASA, lanciata con un pallone in mezzo a una tempesta solare, era...", rispostaVera: "una gallina di gomma", balleCasa: ["un nano da giardino", "una papera da bagno", "un maialino di peluche"], cat: "scienza" },
  { domanda: "Ogni 1° gennaio, al Polo Sud, gli scienziati devono fare una cosa curiosa:...", rispostaVera: "spostare il palo del Polo di circa 10 metri", balleCasa: ["spalare la neve dal tetto per circa 10 ore", "rimettere avanti gli orologi di circa 10 ore", "contare i pinguini nel raggio di 10 miglia"], cat: "scienza" },
  { domanda: "La colla Vinavil ha un nome composto: «vin» sta per vinile e «vil» sta per...", rispostaVera: "una cittadina tra le montagne", balleCasa: ["il cognome di un bidello", "una vecchia cartoleria", "la moglie del suo inventore"], cat: "italia" },
  { domanda: "Nel 2023 in Italia è nata una batteria che si può mangiare: per tenerne separate le due parti usa...", rispostaVera: "l'alga che avvolge il sushi", balleCasa: ["la sfoglia delle lasagne", "la buccia della mortadella", "l'ostia che ricopre il torrone"], cat: "scienza" },
  { domanda: "A Bologna, se un amico fermo sotto casa ti grida «Dammi il tiro!», vuole che tu...", rispostaVera: "gli apra il portone", balleCasa: ["gli presti l'accendino", "gli lanci le chiavi", "gli offra da bere"], cat: "italia" },
  { domanda: "A Padova hanno scoperto che anche ___ appena usciti dall'uovo mettono i numeri in fila da sinistra a destra.", rispostaVera: "i pulcini", balleCasa: ["i polpi", "le tartarughe", "i coccodrilli"], cat: "scienza" },
  { domanda: "Nel 2019, a Genova, un robot a quattro zampe ha mostrato la sua forza trascinando...", rispostaVera: "un aereo di circa 3 tonnellate", balleCasa: ["un tram di circa 8 tonnellate", "un trattore di circa 4 tonnellate", "un traghetto di circa 9 tonnellate"], cat: "scienza" },
  { domanda: "Il signore coi baffoni sull'etichetta della birra Moretti è nato da...", rispostaVera: "uno sconosciuto visto in trattoria", balleCasa: ["un vigile urbano di Venezia", "il portiere di un albergo di Trieste", "un postino della Carnia"], cat: "italia" },
  { domanda: "La Invicta, quella degli zaini di scuola, in realtà è nata nel 1906 in...", rispostaVera: "Inghilterra", balleCasa: ["Svizzera", "Norvegia", "Giappone"], cat: "italia" },
  { domanda: "Una delle più amate sigle italiane del cartone di Lupin fu suonata da...", rispostaVera: "un'orchestra di liscio", balleCasa: ["una banda dei carabinieri", "un complesso di piano bar", "un coro di alpini"], cat: "spettacolo" },
  { domanda: "A Genova hanno creato un robot che imita le piante rampicanti e si allunga...", rispostaVera: "stampando in 3D il proprio corpo", balleCasa: ["gonfiandosi con l'acqua piovana", "srotolando un metro da sarto", "montando mattoncini da costruzione"], cat: "scienza" },
  { domanda: "A Santarcangelo di Romagna c'è un museo con migliaia di pezzi dedicato interamente...", rispostaVera: "ai bottoni", balleCasa: ["alle mollette", "agli zerbini", "ai ditali"], cat: "italia" },
  { domanda: "Nel 2026, sul fiume Aterno in Abruzzo, l'Italia ha vinto il primo mondiale di...", rispostaVera: "corsa con le paperelle di gomma", balleCasa: ["discesa dentro le botti di vino", "regata sulle porte di casa", "navigazione su zucche giganti"], cat: "italia" },
  { domanda: "In Danimarca, al matrimonio, gli amici sollevano lo sposo, gli tolgono le scarpe e...", rispostaVera: "gli tagliano la punta dei calzini", balleCasa: ["gli pitturano le unghie dei piedi", "gli riempiono i calzini di riso", "gli legano insieme gli alluci"], cat: "mondo" },
  { domanda: "In Scozia un tempo lo sposo doveva girare per il paese finché la sposa non lo baciava, portandosi...", rispostaVera: "un cesto di pietre sulla schiena", balleCasa: ["un materasso sopra la testa", "una botte vuota sotto il braccio", "una capra legata alla cintura"], cat: "mondo" },
  { domanda: "In Giappone, per il primo compleanno, a molti bambini si mette sulla schiena...", rispostaVera: "un dolce di riso di quasi 2 chili", balleCasa: ["un sacco di monete di quasi 2 chili", "un cocomero vero di quasi 2 chili", "un pesce di stoffa di quasi 2 chili"], cat: "mondo" },
  { domanda: "In molti matrimoni indiani le sorelle e le cugine della sposa hanno una missione:...", rispostaVera: "rubare le scarpe allo sposo", balleCasa: ["nascondere il cavallo dello sposo", "tagliare un baffo allo sposo", "chiudere in bagno il suocero"], cat: "mondo" },
  { domanda: "Nel 2021 una bambina di Hong Kong è finita nel Guinness, insieme alla sorella, con oltre 3.000...", rispostaVera: "burrocacao", balleCasa: ["fermagli a farfalla", "gomme profumate", "calzini spaiati"], cat: "mondo" },
  { domanda: "In Florida un collezionista ha trasformato la sua Harley-Davidson in...", rispostaVera: "un gigantesco hamburger", balleCasa: ["un gigantesco cono gelato", "un gigantesco trancio di pizza", "un gigantesco hot dog"], cat: "mondo" },
  { domanda: "In alcune zone del Canada, a chi compie gli anni si fa un agguato e gli si spalma sul naso...", rispostaVera: "del burro", balleCasa: ["del miele", "della senape", "del dentifricio"], cat: "mondo" },
  { domanda: "In inglese i centrini sugli schienali delle poltrone si chiamano «antimacassar», dal nome di...", rispostaVera: "un olio per capelli", balleCasa: ["un sarto di Londra", "un gatto della regina", "una danza di corte"], cat: "storia" },
  { domanda: "Nel Settecento certi signori eleganti, per fare bella figura, indossavano di nascosto...", rispostaVera: "dei polpacci finti", balleCasa: ["dei bicipiti finti", "dei piedi più piccoli", "una pancia finta"], cat: "storia" },
  { domanda: "Il parrucchiere che inventò la permanente, nei primi anni del Novecento, mise sui capelli anche...", rispostaVera: "pipì di mucca", balleCasa: ["bava di lumaca", "birra scura", "latte d'asina"], cat: "invenzioni" },
  { domanda: "A Grasse, capitale francese dei profumi, i profumi presero piede per coprire il cattivo odore...", rispostaVera: "dei guanti di pelle", balleCasa: ["dei formaggi di capra", "delle reti dei pescatori", "delle parrucche di crine"], cat: "storia" },
  { domanda: "Un dentista americano colleziona tubetti di dentifricio: ne ha perfino al gusto di...", rispostaVera: "whisky e pancetta", balleCasa: ["lenticchie e cotechino", "aglio e prezzemolo", "tonno e cipolla"], cat: "mondo" },
  { domanda: "Nel 2011 la mucca Yvonne scappò nei boschi della Baviera e non voleva tornare: per sedurla le portarono un toro scelto per...", rispostaVera: "il suo muggito da baritono", balleCasa: ["il suo ciuffo biondo", "i suoi modi da gentiluomo", "le sue corna a manubrio"], cat: "animali" },
  { domanda: "Nel 2016 una cittadina del Texas votò lo sfratto del gatto della biblioteca. Secondo il sindaco fu una ripicca: un impiegato...", rispostaVera: "non poteva portare in ufficio il suo cane", balleCasa: ["era stato soffiato davanti a tutti", "trovava sempre il micio sulla sua sedia", "aveva perso il posto da bibliotecario"], cat: "animali" },
  { domanda: "Lala, un pinguino adottato da una famiglia giapponese, andava a piedi in pescheria portando con sé...", rispostaVera: "uno zainetto a forma di pinguino", balleCasa: ["un carrellino a forma di pesce", "un marsupio con la foto del padrone", "un cestino di paglia con il fiocco"], cat: "animali" },
  { domanda: "Nel 2016, in Alabama, la segugia Ludivine, fatta uscire di casa solo per fare la pipì,...", rispostaVera: "corse una mezza maratona e arrivò settima", balleCasa: ["sfilò a un concorso di miss e arrivò terza", "entrò in una gara di rutti e arrivò quarta", "giocò una partita di calcio e segnò due gol"], cat: "animali" },
  { domanda: "Nel 2017, in Oregon, un'associazione affittava per far divertire gli invitati ai matrimoni...", rispostaVera: "dei lama vestiti da cerimonia", balleCasa: ["delle pecore tinte di rosa", "dei pony con la parrucca", "delle oche con il papillon"], cat: "animali" },
  { domanda: "Nel 1987 il lanciatore di baseball Charlie Kerfeld firmò un contratto che, oltre allo stipendio, gli garantiva...", rispostaVera: "37 scatole di gelatina all'arancia", balleCasa: ["37 paia di calzini fosforescenti", "37 barattoli di burro di arachidi", "37 confezioni di gomme alla ciliegia"], cat: "spettacolo" },
  { domanda: "Nel 2005 il padrone degli Houston Astros promise al lanciatore Roy Oswalt che, se vinceva la partita decisiva, gli regalava...", rispostaVera: "una ruspa", balleCasa: ["un elicottero", "una giostra", "un sottomarino"], cat: "spettacolo" },
  { domanda: "La stella del basket americano Jason Terry, la sera prima di ogni partita, andava a dormire...", rispostaVera: "coi pantaloncini della squadra avversaria", balleCasa: ["con il pallone della partita sotto il cuscino", "con la canottiera portafortuna della nonna", "con le scarpe da gioco ancora ai piedi"], cat: "spettacolo" },
  { domanda: "Il giocatore di baseball Kevin Rhomberg doveva sempre toccare chi lo aveva toccato. Se quello gli sfuggiva, lui...", rispostaVera: "gli spediva una lettera", balleCasa: ["gli telefonava di notte", "lo aspettava sotto casa", "toccava un suo parente"], cat: "spettacolo" },
  { domanda: "Il lanciatore di baseball Turk Wendell, per scaramanzia, tra un inning e l'altro correva in panchina a...", rispostaVera: "lavarsi i denti", balleCasa: ["pettinarsi i baffi", "cambiarsi i calzini", "chiamare la mamma"], cat: "spettacolo" },
  { domanda: "Nel 1978 la squadra di calcio americana dei Colorado Caribous giocava con maglie che avevano sul petto...", rispostaVera: "una frangia di cuoio da cowboy", balleCasa: ["una vera stella di latta da sceriffo", "due corna di stoffa imbottita", "un taschino con la cerniera"], cat: "spettacolo" },
  { domanda: "Nel 1999 il calciatore Guié-Mien, secondo la stampa, mise una condizione per giocare nell'Eintracht Francoforte:...", rispostaVera: "un corso di cucina per sua moglie", balleCasa: ["un divano nuovo per sua suocera", "lezioni di ballo per sua madre", "un pony per il compleanno del figlio"], cat: "spettacolo" },
  { domanda: "La squadra di calcio inglese del Forest Green ha giocato con maglie fatte in parte con...", rispostaVera: "fondi di caffè", balleCasa: ["bucce di banana", "gusci d'uovo", "erba del campo"], cat: "spettacolo" },
  { domanda: "Allo stadio del baseball di Milwaukee, a ogni partita in casa, c'è una gara di corsa tra persone travestite da...", rispostaVera: "salsicce giganti", balleCasa: ["boccali di birra", "mucche da latte", "nonne in vestaglia"], cat: "spettacolo" },
  { domanda: "Nell'hornussen, antico sport svizzero, il dischetto vola a circa 300 all'ora e i difensori provano a fermarlo...", rispostaVera: "lanciando in aria delle palette di legno", balleCasa: ["agitando in coro dei grossi ombrelli", "stendendo fra due pali delle lenzuola", "tirando in aria i loro cappelli di feltro"], cat: "spettacolo" },
  { domanda: "Nel 2015 la squadra spagnola La Hoya Lorca presentò una maglia da trasferta stampata tutta a...", rispostaVera: "broccoli", balleCasa: ["carciofi", "peperoni", "melanzane"], cat: "spettacolo" },
  { domanda: "Un'agenzia di Tokyo ha concesso fino a 10 giorni di ferie pagate ai dipendenti quando...", rispostaVera: "il loro idolo si sposa", balleCasa: ["il loro gatto fa i cuccioli", "la loro squadra retrocede", "la loro serie tv finisce"], cat: "mondo" },
  { domanda: "Una piccola azienda di Osaka, per attirare nuovi assunti pur pagando poco, ha pensato di offrire...", rispostaVera: "alcol in ufficio e permessi per la sbornia", balleCasa: ["karaoke in ufficio e pisolini pagati", "massaggi in ufficio e ferie per amore", "gelato in ufficio e venerdì in pigiama"], cat: "mondo" },
  { domanda: "Un'azienda giapponese di matrimoni ha premiato con punti da spendere in mensa i dipendenti che...", rispostaVera: "dormono almeno sei ore a notte", balleCasa: ["salutano almeno venti colleghi al giorno", "bevono almeno otto bicchieri d'acqua", "stanno almeno due ore senza telefono"], cat: "mondo" },
  { domanda: "Nel 2010 la banca svizzera UBS scrisse un galateo di oltre 40 pagine: per far durare le calze, consigliava alle impiegate di...", rispostaVera: "tenere limate le unghie dei piedi", balleCasa: ["camminare senza mai strisciare i piedi", "sedersi senza accavallare le gambe", "sfilare le scarpe sotto la scrivania"], cat: "mondo" },
  { domanda: "In un'azienda giapponese di videogiochi, ogni mese un pezzo in più dello stipendio viene deciso...", rispostaVera: "tirando un dado", balleCasa: ["con la morra cinese", "pescando una carta", "a braccio di ferro"], cat: "mondo" },
  { domanda: "Nel 2009 una ferrovia giapponese faceva misurare ogni mattina ai dipendenti, con un computer,...", rispostaVera: "quanto era bello il loro sorriso", balleCasa: ["quanto era profondo il loro inchino", "quanto era dritta la loro cravatta", "quanto era squillante la loro voce"], cat: "mondo" },
  { domanda: "Una birreria del Colorado, a chi ha appena compiuto un anno di lavoro, regala...", rispostaVera: "una bicicletta personalizzata", balleCasa: ["un barile col suo nome sopra", "una tuta a forma di luppolo", "un cucciolo di bassotto"], cat: "mondo" },
  { domanda: "Una ditta informatica di Tokyo dà ogni mese un extra in busta paga ai dipendenti che...", rispostaVera: "hanno salvato un gatto", balleCasa: ["hanno piantato un albero", "hanno imparato il tango", "hanno donato il sangue"], cat: "mondo" },
  // ottavo blocco del 24 dicembre 2026 (fonti in D:/SG-balla-frasi/tenute-PAQARASATA.json, controllate a pagina aperta)
  { domanda: "A Dunedin, in Nuova Zelanda, per beneficenza si facevano rotolare giù da una delle strade più ripide del mondo migliaia di...", rispostaVera: "palline di cioccolato", balleCasa: ["gomitoli di lana", "palline da ping pong", "rotoli di carta igienica"], cat: "mondo" },
  { domanda: "A Bristol, sulla nave museo SS Great Britain, c'è una cabina in cui ai visitatori si fa sentire apposta...", rispostaVera: "puzza di vomito", balleCasa: ["puzza di uova marce", "profumo di torta di mele", "puzza di calzini bagnati"], cat: "mondo" },
  { domanda: "A Tokyo ci sono appartamenti col pavimento tutto a gobbe e a pendenze, progettati da due artisti con l'idea di...", rispostaVera: "non far invecchiare chi ci abita", balleCasa: ["non far litigare chi ci abita", "far dormire meglio chi ci abita", "far scappare presto gli ospiti"], cat: "mondo" },
  { domanda: "A Nantes, in Francia, c'era un alloggio per turisti dove per una notte si poteva vivere proprio come...", rispostaVera: "un criceto", balleCasa: ["un pipistrello", "un castoro", "un piccione"], cat: "mondo" },
  { domanda: "La grande attrazione di Kawakawa, cittadina della Nuova Zelanda, progettata da un famoso artista austriaco, sono...", rispostaVera: "i bagni pubblici", balleCasa: ["i cassonetti", "le fermate dei bus", "i tombini"], cat: "mondo" },
  { domanda: "A Matsunoyama, in Giappone, c'è un'usanza: il paese prende gli uomini sposati da poco e...", rispostaVera: "li lancia giù nella neve", balleCasa: ["li chiude dentro una botte", "li copre di farina da capo a piedi", "li fa correre in mutande"], cat: "mondo" },
  { domanda: "A Furano, in Giappone, c'è una festa estiva in cui si sfila per strada ballando con...", rispostaVera: "una faccia dipinta sulla pancia", balleCasa: ["un gatto dipinto sulla schiena", "un paio di baffi sulle ginocchia", "un numero dipinto sui piedi"], cat: "mondo" },
  { domanda: "C'è una festa in Giappone in cui la gente sale a un santuario e, per portarsi fortuna, può liberamente...", rispostaVera: "insultarsi a vicenda", balleCasa: ["farsi il solletico", "tirarsi le orecchie", "sbadigliarsi in faccia"], cat: "mondo" },
  { domanda: "A Tokyo c'è un rito per fermare la pioggia in cui due uomini vengono portati per le strade chiusi dentro...", rispostaVera: "enormi rotoli di paglia", balleCasa: ["enormi lanterne di carta", "vecchie botti di sakè", "grosse ceste di bambù"], cat: "mondo" },
  { domanda: "Nell'isola giapponese di Miyako, a una festa, degli uomini mascherati girano per il paese e, per portare fortuna,...", rispostaVera: "spalmano fango su tutti", balleCasa: ["tirano farina a tutti", "soffiano nelle orecchie a tutti", "svuotano secchi su tutti"], cat: "mondo" },
  { domanda: "A Winton, in Australia, si corre una gara in cui le squadre tirano e spingono, con uno seduto sopra,...", rispostaVera: "dei gabinetti con le ruote", balleCasa: ["dei frigoriferi con le ruote", "delle vasche con le ruote", "dei pianoforti con le ruote"], cat: "mondo" },
  { domanda: "A Chinchilla, in Australia, alla festa del paese si fa una specie di sci d'acqua in cui ai piedi si mettono...", rispostaVera: "due angurie", balleCasa: ["due padelle", "due materassini", "due cassette di birra"], cat: "mondo" },
  { domanda: "In California c'è un fungo che, una volta essiccato, profuma fortissimo di...", rispostaVera: "sciroppo d'acero", balleCasa: ["popcorn al burro", "sapone di Marsiglia", "pancetta affumicata"], cat: "scienza" },
  { domanda: "C'è un albero dell'America tropicale i cui frutti svuotati, un tempo, finivano sulle scrivanie per tenerci...", rispostaVera: "la sabbia per asciugare l'inchiostro", balleCasa: ["le briciole per il canarino di casa", "il tabacco da fiuto del capoufficio", "i pennini spuntati da buttare via"], cat: "storia" },
  { domanda: "C'è un fiorellino giallo originario del Brasile che, se lo mastichi, ti...", rispostaVera: "fa frizzare e formicolare la bocca", balleCasa: ["fa diventare la lingua tutta blu", "fa venire la voce da paperino", "fa sbadigliare per mezz'ora"], cat: "scienza" },
  { domanda: "In Gran Bretagna è stato registrato come marchio l'odore di birra amara applicato a...", rispostaVera: "le alette delle freccette", balleCasa: ["le palline da golf", "le carte da gioco", "i lacci delle scarpe"], cat: "invenzioni" },
  { domanda: "Nel 2021 un museo olandese, per far «entrare» il pubblico nei suoi quadri, permetteva ai visitatori di sentire...", rispostaVera: "la puzza dei canali del Seicento", balleCasa: ["l'odore dei piedi del pittore", "il profumo del pane di un fornaio", "l'alito dei marinai dopo cena"], cat: "mondo" },
  { domanda: "Un artista francese alleva larve d'insetto che vivono in acqua e dà loro, per costruirsi l'astuccio,...", rispostaVera: "pagliuzze d'oro e perle", balleCasa: ["mattoncini e bottoni", "coriandoli e lustrini", "stuzzicadenti e spaghi"], cat: "animali" },
  { domanda: "Sull'Île de Ré, in Francia, per tradizione agli asini che lavoravano nelle saline si facevano indossare...", rispostaVera: "dei pantaloni contro le zanzare", balleCasa: ["degli stivali contro il sale", "degli occhiali contro il sole", "dei cappelli contro le mosche"], cat: "mondo" },
  { domanda: "Nel quartetto d'archi che Stockhausen fece eseguire nel 1995, i quattro musicisti suonavano...", rispostaVera: "ognuno su un elicottero diverso", balleCasa: ["ognuno dentro un ascensore diverso", "ognuno su una barca a remi diversa", "ognuno in una cabina telefonica"], cat: "spettacolo" },
  { domanda: "Il compositore Ligeti scrisse negli anni Sessanta un brano che si esegue facendo partire insieme...", rispostaVera: "cento metronomi", balleCasa: ["cento sveglie", "cinquanta frullatori", "sessanta telefoni"], cat: "spettacolo" },
  { domanda: "Nel 1956 il compositore Malcolm Arnold scrisse un'ouverture per orchestra, quattro fucili e...", rispostaVera: "tre aspirapolvere", balleCasa: ["sette campanelli di bici", "quattro lavatrici", "due macchine da cucire"], cat: "spettacolo" },
  { domanda: "Nel 2010, davanti al Teatro dell'Opera di Sydney, l'artista Laurie Anderson diede un concerto pensato per...", rispostaVera: "un pubblico di cani", balleCasa: ["un pubblico di neonati", "una platea di pensionati", "una folla di sonnambuli"], cat: "spettacolo" },
  { domanda: "Negli anni Cinquanta una delle trasmissioni più seguite della radio inglese aveva come protagonista...", rispostaVera: "un ventriloquo col suo pupazzo", balleCasa: ["un mimo con la sua valigia", "un illusionista con il suo coniglio", "un giocoliere con i suoi birilli"], cat: "spettacolo" },
  { domanda: "Negli anni Trenta mezza Italia cercava una figurina rarissima legata a una parodia radiofonica: quella...", rispostaVera: "del feroce Saladino", balleCasa: ["del perfido Barbanera", "del terribile Gengis Khan", "del temibile Robin Hood"], cat: "italia" },
  { domanda: "In Germania la Haribo ha organizzato per decenni uno scambio: caramelle gommose in cambio di...", rispostaVera: "castagne e ghiande", balleCasa: ["tappi e cortecce", "figurine e biglie", "bottiglie e lattine"], cat: "mondo" },
  { domanda: "Nel 2003 la ditta americana Jones mise in vendita una bibita gassata al gusto di...", rispostaVera: "tacchino col sugo", balleCasa: ["purè col burro", "pannocchia salata", "ripieno alle erbe"], cat: "invenzioni" },
  { domanda: "Nell'estate del 2007 in Giappone uscì un'edizione limitata della Pepsi al gusto di...", rispostaVera: "cetriolo", balleCasa: ["sedano", "pisello", "zucchina"], cat: "invenzioni" },
  { domanda: "Nel 2016 a Hong Kong la catena KFC presentò, per farsi pubblicità,...", rispostaVera: "uno smalto da leccare al gusto di pollo", balleCasa: ["un rossetto da mordere al gusto di pollo", "un francobollo da leccare al gusto di pollo", "una cannuccia da mordere al gusto di pollo"], cat: "invenzioni" },
  { domanda: "Nel 2017 in Giappone la marca dei Cup Noodle presentò una forchetta elettronica fatta apposta per...", rispostaVera: "coprire il rumore del risucchio", balleCasa: ["contare gli spaghetti mangiati", "soffiare sulla pasta bollente", "vibrare se si mangia in fretta"], cat: "invenzioni" },
  { domanda: "Nel 2021, per eliminare l'adesivo di plastica che teneva chiuso il coperchio dei Cup Noodle, la Nissin lo ridisegnò con...", rispostaVera: "due orecchie da gatto", balleCasa: ["una coda da castoro", "due antenne da lumaca", "un becco da papera"], cat: "invenzioni" },
  { domanda: "A Città del Messico alcuni passeri hanno scoperto che, per tenere lontani i parassiti dal nido, conviene foderarlo con...", rispostaVera: "le cicche delle sigarette", balleCasa: ["le gomme da masticare", "le bustine del tè usate", "le bucce dei mandarini"], cat: "animali" },
  { domanda: "In Giappone c'è un'antica arte raffinata in cui, per tradizione, i profumi dell'incenso non si annusano:...", rispostaVera: "si «ascoltano»", balleCasa: ["si «assaggiano»", "si «accarezzano»", "si «contemplano»"], cat: "mondo" },
  { domanda: "L'autore di canzoni americano Dion McGregor finì su un disco, uscito nel 1964, grazie al coinquilino che lo registrava mentre...", rispostaVera: "raccontava i suoi sogni dormendo", balleCasa: ["litigava col gatto del vicino", "cantava stonato sotto la doccia", "provava le imitazioni allo specchio"], cat: "spettacolo" },
  { domanda: "Nel Seicento certi medici, per far guarire un ferito, spalmavano la loro pomata miracolosa...", rispostaVera: "sull'arma che l'aveva ferito", balleCasa: ["sul ritratto del ferito", "sul cuscino del feritore", "sulla porta di casa sua"], cat: "storia" },
  { domanda: "Nel 1306 il re inglese Edoardo I, per fare un giuramento solenne durante un banchetto, lo pronunciò davanti a...", rispostaVera: "due cigni", balleCasa: ["due forme di formaggio", "due botti di birra", "due cavalli bardati"], cat: "storia" },
  { domanda: "Nelle scuole inglesi dell'Ottocento, a chi non teneva ferme le mani si poteva mettere...", rispostaVera: "una piccola gogna per le dita", balleCasa: ["un paio di guanti cuciti insieme", "un campanellino legato al polso", "un uovo crudo dentro ogni mano"], cat: "storia" },
  { domanda: "In un vecchio gioco di Natale inglese uno, bendato e con la testa in grembo a un altro, doveva...", rispostaVera: "indovinare chi lo aveva colpito", balleCasa: ["indovinare chi lo aveva baciato", "riconoscere i piedi dall'odore", "riconoscere i parenti dal naso"], cat: "storia" },
  { domanda: "I nipoti di Jane Austen a Natale affettavano a turno una montagna di farina: chi la faceva franare doveva...", rispostaVera: "pescare una pallottola con la bocca", balleCasa: ["cantare un inno con la bocca piena", "baciare il cane con il naso bianco", "lavare i piatti con la parrucca su"], cat: "storia" },
  { domanda: "Ogni anno la City di Londra paga alla Corona un antichissimo affitto consegnando due lame e...", rispostaVera: "sei ferri da cavallo e 61 chiodi", balleCasa: ["sette zoccoli di legno e 40 uova", "tre selle di cuoio e 12 candele", "due barili di birra e 30 aringhe"], cat: "storia" },
  { domanda: "In un gioco di Natale dell'Inghilterra vittoriana si spegnevano le luci e si cercava di...", rispostaVera: "rubare l'uvetta dal brandy in fiamme", balleCasa: ["rubare la parrucca al padrone di casa", "leccare la panna dai baffi del nonno", "sfilare le calze a uno zio addormentato"], cat: "storia" },
  { domanda: "Per il provino di Harry Potter il piccolo Rupert Grint spedì un video in cui faceva un rap e si...", rispostaVera: "travestiva dalla sua prof di teatro", balleCasa: ["travestiva da gufo con un piumino", "dipingeva i capelli col ketchup", "faceva intervistare dal suo cane"], cat: "spettacolo" },
  { domanda: "In Germania il film «Mrs. Doubtfire» ha un sottotitolo che in italiano suona come...", rispostaVera: "«La tata che punge»", balleCasa: ["«Il papà in gonnella»", "«La nonna coi baffi»", "«La zia che russa»"], cat: "spettacolo" },
  { domanda: "In Danimarca il terzo film della serie «Die Hard» è uscito col titolo «Die Hard: ___».", rispostaVera: "Mega Hard", balleCasa: ["Super Boom", "Ultra Kaos", "Turbo Bum"], cat: "spettacolo" },
  { domanda: "In Francia il film «Una notte da leoni», «The Hangover», è uscito con un altro titolo, sempre in inglese...", rispostaVera: "«Very Bad Trip»", balleCasa: ["«Crazy Wedding Party»", "«Oh My Head»", "«Where Is Doug»"], cat: "spettacolo" },
  { domanda: "In Brasile «Io e Annie» di Woody Allen è uscito col titolo...", rispostaVera: "«Fidanzato nevrotico, fidanzata nervosa»", balleCasa: ["«Marito ipocondriaco, moglie svampita»", "«Amante paranoico, ragazza isterica»", "«Scapolo ansioso, biondina confusa»"], cat: "spettacolo" },
  { domanda: "In Messico il film «Mamma, ho perso l'aereo» si intitola invece...", rispostaVera: "«Il mio povero angioletto»", balleCasa: ["«Il piccolo re del salotto»", "«La mia peste di Natale»", "«Il bimbo contro i banditi»"], cat: "spettacolo" },
  { domanda: "Nel 2001 l'artista Martin Creed vinse il famoso Turner Prize con una stanza vuota in cui...", rispostaVera: "le luci si accendevano e spegnevano", balleCasa: ["un ventilatore girava al contrario", "si sentiva qualcuno starnutire", "pioveva soltanto in un angolo"], cat: "mondo" },
  { domanda: "Il MoMA di New York possiede un foglio bianco che l'artista Tom Friedman dice di aver...", rispostaVera: "fissato per mille ore", balleCasa: ["stirato per mille volte", "annusato per cento giorni", "tenuto sotto il cuscino"], cat: "mondo" },
  { domanda: "Lo scrittore George Bernard Shaw chiamò il suo capanno in giardino ___, così agli scocciatori si poteva dire che lui era lì.", rispostaVera: "«Londra»", balleCasa: ["«Altrove»", "«Il bagno»", "«Dal dentista»"], cat: "storia" },
  { domanda: "Prima di diventare famoso lo scrittore Kurt Vonnegut provò a guadagnarsi da vivere...", rispostaVera: "vendendo auto svedesi", balleCasa: ["allevando cincillà", "riparando ombrelli", "insegnando il tango"], cat: "storia" },
  { domanda: "La Svezia del Seicento coniò una moneta di rame così grossa che pesava quanto...", rispostaVera: "un bambino di cinque anni", balleCasa: ["un tacchino di Natale", "un cavaliere in armatura", "un cucciolo di elefante"], cat: "storia" },
  { domanda: "Nel 2015 la Banca del Canada disse che non era il caso di usare la penna sulle banconote da 5 dollari per...", rispostaVera: "trasformare il ritratto in Spock", balleCasa: ["dare al ritratto il naso di Pinocchio", "far fumare la pipa al ritratto", "vestire il ritratto da pirata"], cat: "mondo" },
  { domanda: "Il famoso tornado del film «Il mago di Oz», del 1939, era in realtà...", rispostaVera: "un enorme calzino di stoffa", balleCasa: ["un enorme cono di zucchero filato", "un vecchio tubo di aspirapolvere", "un grosso ombrello fatto girare"], cat: "spettacolo" },
  { domanda: "Agli inizi Amazon doveva ordinare 10 libri per volta: se gliene serviva uno solo, completava l'ordine con nove copie...", rispostaVera: "di un libro introvabile sui licheni", balleCasa: ["di un manuale esaurito sui bottoni", "di un atlante sparito sulle lumache", "di un romanzo mai arrivato sui trattori"], cat: "invenzioni" },
  { domanda: "Nel 2018 un supermercato scozzese «licenziò» dopo pochi giorni il suo robot commesso: a chi cercava la birra rispondeva...", rispostaVera: "«nel reparto alcolici»", balleCasa: ["«in fondo a sinistra»", "«accanto alla cassa»", "«chieda a un collega»"], cat: "invenzioni" },
  { domanda: "Mentre lo sviluppavano, il dinosauro che corre su Chrome senza internet aveva un nome in codice dedicato a...", rispostaVera: "un cantante glam rock", balleCasa: ["un pugile dei pesi massimi", "un cuoco della mensa", "un idraulico di fiducia"], cat: "invenzioni" },
  { domanda: "Il primo «doodle», il disegnino sul logo di Google, nel 1998 serviva ad avvisare che i due fondatori...", rispostaVera: "erano a un festival nel deserto", balleCasa: ["erano in coda per un concerto", "erano a letto col raffreddore", "erano in vacanza in campeggio"], cat: "invenzioni" },
  { domanda: "Nel 1994, in uno dei primi acquisti in rete pagati con carta e dati criptati, un americano comprò...", rispostaVera: "un CD di Sting", balleCasa: ["un CD di Madonna", "un paio di Levi's", "un mazzo di rose"], cat: "invenzioni" },
  { domanda: "Per anni uno dei suoni di avviso dei Mac si è chiamato «Sosumi»: in inglese suona quasi come la frase...", rispostaVera: "«allora fammi causa»", balleCasa: ["«lasciami dormire»", "«hai sbagliato tu»", "«chiama tua madre»"], cat: "invenzioni" },
  { domanda: "Le versioni di Debian, un sistema operativo usato su milioni di computer, prendono il nome da...", rispostaVera: "i personaggi di Toy Story", balleCasa: ["i gusti di un gelataio", "i pianeti di Star Wars", "le fermate di un autobus"], cat: "invenzioni" },
  { domanda: "Nel 2012 un ricercatore giapponese presentò un robot per esprimere emozioni fatto soltanto di...", rispostaVera: "un paio di chiappe", balleCasa: ["un paio di labbra", "un grosso ombelico", "due sopracciglia"], cat: "invenzioni" },
  { domanda: "L'inventore del fenicottero rosa di plastica da giardino e sua moglie, per oltre trent'anni,...", rispostaVera: "si vestirono uguali ogni giorno", balleCasa: ["dormirono in una roulotte rosa", "cenarono solo con cibi rosa", "si parlarono in rima a colazione"], cat: "invenzioni" },
  { domanda: "Nel 1993 il paesino di Ismay, negli Stati Uniti, per una stagione di football si fece chiamare...", rispostaVera: "Joe, come un quarterback", balleCasa: ["Elvis, come il suo sosia", "Rambo, come un film", "Coach, come l'allenatore"], cat: "mondo" },
  { domanda: "Il paesino di Why, in Arizona, cioè «Perché», si chiama così per via...", rispostaVera: "di un incrocio a forma di Y", balleCasa: ["di un bambino che chiedeva troppo", "di un refuso di un impiegato", "di un cartello pieno di domande"], cat: "mondo" },
  { domanda: "Si può partire dalla Spagna e arrivare in Portogallo un'ora prima di essere partiti, passando il confine...", rispostaVera: "lanciati su una teleferica", balleCasa: ["a cavallo di un mulo", "su un pedalò a noleggio", "dentro un tunnel per bici"], cat: "mondo" },
  { domanda: "Nel 1659 la Spagna cedette alla Francia i villaggi della Cerdagna, ma Llívia rimase spagnola perché...", rispostaVera: "era una città, non un villaggio", balleCasa: ["sulla mappa c'era una macchia", "si erano scordati di contarla", "il sindaco non aprì la lettera"], cat: "storia" },
  { domanda: "Angle Inlet è un pezzo di Stati Uniti raggiungibile in auto solo passando dal Canada: per anni chi arrivava passava la dogana...", rispostaVera: "con un videotelefono in un casotto", balleCasa: ["con un quaderno appeso a un palo", "con una cartolina dal benzinaio", "con un fischietto in una baracca"], cat: "mondo" },
  { domanda: "In Australia c'è un paesino sul mare che di solito scrive il suo nome...", rispostaVera: "con quattro numeri", balleCasa: ["con tre punti di domanda", "con due sole consonanti", "con una faccina allegra"], cat: "mondo" },
  { domanda: "Un pesce americano cammina sul fondo con sei zampette, che gli servono anche per...", rispostaVera: "assaggiare la sabbia", balleCasa: ["annusare i vicini", "ascoltare le barche", "grattarsi la schiena"], cat: "animali" },
  { domanda: "Il maschio di una piccola rana tropicale prepara il nido per le uova...", rispostaVera: "montando una schiuma con le zampe", balleCasa: ["arrotolando una foglia a tubo", "impastando palline di fango", "cucendo due petali insieme"], cat: "animali" },
  { domanda: "Certe piccole lucertole, per restare a lungo nascoste sott'acqua,...", rispostaVera: "respirano da una bolla sul muso", balleCasa: ["usano la coda come boccaglio", "si riempiono le guance d'aria", "succhiano aria dalle canne"], cat: "animali" },
  { domanda: "I maschi di un pesciolino della California, per decidere chi è il più forte,...", rispostaVera: "spalancano la bocca e si «baciano»", balleCasa: ["fanno a gara a chi sta più fermo", "si gonfiano fino a diventare tondi", "si prendono a colpi di pancia"], cat: "animali" },
  { domanda: "Nel 2009 Burger King regalava un panino a chi, su Facebook,...", rispostaVera: "cancellava dieci amici", balleCasa: ["metteva la foto di sua nonna", "scriveva una poesia al re", "cambiava il nome in Patatina"], cat: "invenzioni" },
  { domanda: "Nel 2011 Obermutten, paesino svizzero di circa 80 abitanti, promise a chi metteva «Mi piace» alla sua pagina di...", rispostaVera: "appendere la sua foto in bacheca", balleCasa: ["dare il suo nome a una capra", "suonare per lui le campane", "spedirgli un sasso del sentiero"], cat: "mondo" },
  { domanda: "In Austria c'è un museo delle invenzioni inutili: fra le trovate c'è un'attrezzatura salvavita pensata apposta per...", rispostaVera: "le mosche cadute nella minestra", balleCasa: ["le formiche cadute nel caffè", "le api finite nella limonata", "i biscotti caduti nel latte"], cat: "mondo" },
  { domanda: "A Bengtsfors, in Svezia, c'è un museo con mostre, corsi e negozio dedicati interamente...", rispostaVera: "alla paglia", balleCasa: ["al muschio", "al sughero", "allo spago"], cat: "mondo" },
  { domanda: "A Toral de los Guzmanes, paesino spagnolo, un castello-palazzo ha accolto una raccolta da Guinness di migliaia di...", rispostaVera: "brocche di coccio col beccuccio", balleCasa: ["fischietti di coccio a forma di gallo", "grattugie di latta dei contadini", "campanacci di ferro per le mucche"], cat: "mondo" },
  { domanda: "A Cascante del Río, paesino spagnolo di un centinaio di abitanti, alla festa patronale si gareggia a chi lancia più lontano...", rispostaVera: "una carriola di ferro", balleCasa: ["un'incudine di ferro", "una stufa di ghisa", "un bidone del latte"], cat: "mondo" },
  { domanda: "Nella prefettura giapponese di Kochi si disputa un campionato mondiale in cui vince chi lancia più lontano...", rispostaVera: "un cipollotto", balleCasa: ["un sedano", "un ravanello", "un fagiolino"], cat: "mondo" },
  { domanda: "In Giappone, alla gara in cui si ribalta con rabbia un tavolino, vince chi fa volare più lontano...", rispostaVera: "il pesce finto che c'è sopra", balleCasa: ["la teiera vuota che c'è sopra", "il gatto di peluche che c'è sopra", "le bacchette giganti che ci sono sopra"], cat: "mondo" },
  { domanda: "In un caseificio-fattoria giapponese si tiene un campionato nazionale: squadre di sei hanno mezz'ora per...", rispostaVera: "scavare la buca più profonda", balleCasa: ["impilare più balle di fieno", "fare il budino più alto", "spalare il letame più lontano"], cat: "mondo" },
  { domanda: "Sull'isola tedesca di Usedom c'è un campionato mondiale in cui le coppie corrono sulla sabbia portando a braccia...", rispostaVera: "una poltrona-cesta di vimini", balleCasa: ["una vasca da bagno di ghisa", "un tronco d'albero bagnato", "una boa di ferro arrugginita"], cat: "mondo" },
  { domanda: "In Olanda c'è un purè di patate e mele che ha un nome piuttosto drammatico, cioè...", rispostaVera: "«fulmine bollente»", balleCasa: ["«vulcano arrabbiato»", "«grandine calda»", "«tuono cotto»"], cat: "mondo" },
  { domanda: "In Germania il dolce senza forno fatto a strati di biscotti e cioccolato ha un nome curioso, cioè...", rispostaVera: "«cane freddo»", balleCasa: ["«gatto nero»", "«mattone dolce»", "«talpa stanca»"], cat: "mondo" },
  { domanda: "A Murcia, in Spagna, c'è un dolce fritto e zuccherato in cui la pastella avvolge una cosa che poi non si mangia:...", rispostaVera: "una foglia di limone", balleCasa: ["un bastoncino di liquirizia", "una pigna piccolina", "una buccia di banana"], cat: "mondo" },
  { domanda: "In Finlandia non è affatto strano entrare in gelateria e ordinare un bel cono al gusto di...", rispostaVera: "catrame", balleCasa: ["cuoio", "sughero", "segatura"], cat: "mondo" },
  { domanda: "I polacchi hanno degli gnocchi di formaggio fresco il cui nome, tradotto, è «pierogi ___».", rispostaVera: "pigri", balleCasa: ["distratti", "furbi", "sbadati"], cat: "mondo" },
  { domanda: "In Svezia il dolce budino fatto col primo latte della mucca dopo il parto ha un nome allegro, cioè...", rispostaVera: "«ballo del vitello»", balleCasa: ["«risata della mucca»", "«salto del contadino»", "«sogno del fienile»"], cat: "mondo" },
  { domanda: "Nella piazza del mercato di una città tedesca c'è un finto tombino per le offerte: se ci infili una moneta, da sottoterra...", rispostaVera: "si sentono versi di animali", balleCasa: ["si sente un applauso registrato", "si sente un organetto stonato", "si sente una pernacchia registrata"], cat: "mondo" },
  { domanda: "A Turku, in Finlandia, è diventata un simbolo cittadino una grossa scultura che è metà papera e metà...", rispostaVera: "maialino di marzapane", balleCasa: ["orsetto di gelatina", "pupazzo di neve", "cavallino a dondolo"], cat: "mondo" },
  { domanda: "Alla stazione di Utsunomiya, in Giappone, c'è una statua di pietra di Venere avvolta...", rispostaVera: "in un gigantesco raviolo", balleCasa: ["in un gigantesco kimono", "in un'enorme foglia di cavolo", "in un enorme rotolo di sushi"], cat: "mondo" },
  // nono blocco del 24 dicembre 2026 (fonti in D:/SG-balla-frasi/tenute-UAVA.json, controllate a pagina aperta)
  { domanda: "Le reti delle porte di diversi Mondiali di calcio, a partire da Italia '90, sono state fatte in Italia,...", rispostaVera: "su un'isola in mezzo a un lago", balleCasa: ["in un faro in mezzo al mare", "in una baita in cima a una montagna", "in un mulino in fondo a una valle"], cat: "italia" },
  { domanda: "Prima di diventare l'inno del liscio, nel 1954, la canzone «Romagna mia» di Secondo Casadei si doveva intitolare...", rispostaVera: "«Casetta mia»", balleCasa: ["«Piadina mia»", "«Nonnina mia»", "«Spiaggia mia»"], cat: "italia" },
  { domanda: "La musica del «Gioca Jouer», il ballo di gruppo lanciato da Claudio Cecchetto nel 1981, l'ha scritta...", rispostaVera: "il tastierista di «Profondo rosso»", balleCasa: ["il maestro di ginnastica di Cecchetto", "il direttore della banda dei vigili", "il pianista di un villaggio turistico"], cat: "italia" },
  { domanda: "A Genova c'è un ascensore pubblico molto particolare: prima di salire, la cabina con dentro i passeggeri...", rispostaVera: "viaggia in orizzontale su rotaie", balleCasa: ["gira lentamente su se stessa", "scende per due piani nel buio", "aspetta il suono di una campana"], cat: "italia" },
  { domanda: "La Isetta, la piccolissima auto poi resa famosa dalla BMW, fu inventata da una ditta italiana che era nata fabbricando...", rispostaVera: "frigoriferi", balleCasa: ["ascensori", "lavatrici", "passeggini"], cat: "italia" },
  { domanda: "A Pantelleria si costruiscono alte torri rotonde di pietra, senza tetto, ognuna per proteggere dal vento...", rispostaVera: "un solo albero di agrumi", balleCasa: ["un solo asino della famiglia", "il bucato appena steso", "la scorta di capperi salati"], cat: "italia" },
  { domanda: "Nel 1954 il primo Compasso d'Oro, il famoso premio italiano del design, andò anche a...", rispostaVera: "una scimmietta di gommapiuma", balleCasa: ["una paperella di terracotta", "un aquilone di carta velina", "una trottola di alluminio"], cat: "italia" },
  { domanda: "La Kartell, ditta milanese famosa per sedie e lampade di plastica, mise in vendita come primo prodotto...", rispostaVera: "un portasci per automobili", balleCasa: ["uno scolapasta pieghevole", "un sottosella per moto", "un secchiello per la spiaggia"], cat: "italia" },
  { domanda: "Il designer Marco Zanuso paragonava il suo televisore portatile Algol, del 1964, inclinato all'insù, a...", rispostaVera: "un cane che guarda il padrone", balleCasa: ["un bambino che chiede il gelato", "un turista davanti al Duomo", "una rana che aspetta la mosca"], cat: "italia" },
  { domanda: "Il primo gioco da tavolo inventato da Clementoni, nel 1963 in un garage di Recanati, era una tombola fatta con...", rispostaVera: "le canzoni di Sanremo", balleCasa: ["le ricette della nonna", "le targhe delle province", "le facce dei ciclisti"], cat: "italia" },
  { domanda: "Negli anni Quaranta l'Alfa Romeo, rimasta con la fabbrica a pezzi, per tirare avanti si mise a produrre anche...", rispostaVera: "cucine e infissi di metallo", balleCasa: ["ombrelloni e sedie a sdraio", "biciclette e passeggini", "giocattoli e trenini di latta"], cat: "italia" },
  { domanda: "Caballero e Carmencita, i pupazzi innamorati delle pubblicità di Carosello, erano fatti in pratica di...", rispostaVera: "due semplici coni bianchi", balleCasa: ["due grossi chicchi di caffè", "due gomitoli di lana colorata", "due rotoli di carta igienica"], cat: "italia" },
  { domanda: "A Grandate, vicino a Como, la ditta della Chicco ha aperto un intero museo dedicato...", rispostaVera: "ai cavalli giocattolo", balleCasa: ["ai ciucci d'epoca", "ai vasini da notte", "agli orsi di pezza"], cat: "italia" },
  { domanda: "A Tradate, in provincia di Varese, c'è una collezione privata da Guinness dei primati fatta di vecchie...", rispostaVera: "pompe di benzina", balleCasa: ["cabine del telefono", "macchine da cucire", "bilance da bottega"], cat: "italia" },
  { domanda: "A Cedogno, un paesino sull'Appennino di Parma, c'è un museo che mette in mostra migliaia di...", rispostaVera: "lucchetti", balleCasa: ["grattugie", "campanacci", "schiaccianoci"], cat: "italia" },
  { domanda: "Il motivetto «Mah Nà Mah Nà», reso famoso dai Muppet, fu scritto dall'italiano Piero Umiliani per...", rispostaVera: "un documentario sulla Svezia", balleCasa: ["uno spot di un dentifricio", "un corso di ginnastica in tv", "una recita di fine anno"], cat: "italia" },
  { domanda: "Nel 1971 la ditta torinese Gufram mise in vendita una seduta molto strana, che sembra in tutto e per tutto...", rispostaVera: "un pezzo di prato gigante", balleCasa: ["un toast lasciato a metà", "un gomitolo di spaghetti giganti", "una fetta di anguria morsa"], cat: "italia" },
  { domanda: "Nella Milano del primo Novecento le «foche barbise», le foche coi baffi, erano in realtà...", rispostaVera: "tram che lavavano le strade", balleCasa: ["vigili con i baffoni a manubrio", "carri che portavano il ghiaccio", "nuotatori del Naviglio d'inverno"], cat: "italia" },
  { domanda: "Prima di andare in stampa, nel 1948, il cowboy dei fumetti Tex Willer doveva chiamarsi Tex ___.", rispostaVera: "Killer", balleCasa: ["Bill", "Pistola", "Fulmine"], cat: "italia" },
  { domanda: "Negli anni Sessanta la Graziella, la bici pieghevole italiana, veniva pubblicizzata come...", rispostaVera: "la Rolls-Royce di Brigitte Bardot", balleCasa: ["il cavallo bianco di Gianni Morandi", "la carrozza privata di Sophia Loren", "il tappeto volante di Alberto Sordi"], cat: "italia" },
  { domanda: "Nel 2026 un ragazzo di Guanzate, in provincia di Como, è entrato nel Guinness con oltre 24.000...", rispostaVera: "bustine di zucchero", balleCasa: ["scontrini del bar", "tappi di spumante", "biglietti del treno"], cat: "italia" },
  { domanda: "Un bergamasco è entrato nel Guinness dei primati perché ha messo da parte più di 100.000...", rispostaVera: "volantini di discoteche", balleCasa: ["braccialetti dei concerti", "ombrellini da cocktail", "sottobicchieri di pub"], cat: "italia" },
  { domanda: "Il primo semaforo italiano, acceso a Milano nel 1925, oltre al rosso, al giallo e al verde aveva anche...", rispostaVera: "una luce bianca per i pedoni", balleCasa: ["una luce blu per i pompieri", "una campanella per i ciclisti", "una tromba per i distratti"], cat: "italia" },
  { domanda: "Nel 1936 un matematico polacco promise un premio a chi avesse risolto un suo problema. Nel 1972 il vincitore ricevette...", rispostaVera: "un'oca viva", balleCasa: ["una botte di birra", "un maiale arrosto", "una bici usata"], cat: "scienza" },
  { domanda: "Nel 2004 Stephen Hawking ammise di aver perso una scommessa sui buchi neri e pagò il rivale con...", rispostaVera: "un'enciclopedia del baseball", balleCasa: ["un abbonamento a un fumetto", "un cappello da cowboy", "una cassa di birra inglese"], cat: "scienza" },
  { domanda: "Nel 2003 due chimici americani costruirono apposta per i ragazzi delle molecole a forma di...", rispostaVera: "omini con tanto di cappello", balleCasa: ["omini con gli sci ai piedi", "omini in sella a una bici", "cagnolini con tanto di collare"], cat: "scienza" },
  { domanda: "La forma che i matematici cercavano da decenni, capace di coprire un pavimento senza mai ripetersi, la trovò nel 2022...", rispostaVera: "un tecnico di stampa in pensione", balleCasa: ["un idraulico in pensione", "un controllore di treni in pensione", "un maestro di ballo in pensione"], cat: "scienza" },
  { domanda: "Nel 2017 un college americano nominò studioso ospite, con tanto di spazio in facoltà,...", rispostaVera: "una muffa melmosa", balleCasa: ["una colonia di formiche", "un pesce rosso", "una pianta carnivora"], cat: "scienza" },
  { domanda: "Nel 2008 degli scienziati scoprirono che srotolando del nastro adesivo nel vuoto si ottengono...", rispostaVera: "raggi X per una radiografia", balleCasa: ["microonde per scaldare una tazza di tè", "onde radio per sentire una partita", "corrente per accendere una lampadina"], cat: "scienza" },
  { domanda: "Per fare i primi elettrocardiogrammi, all'inizio del Novecento, il paziente doveva stare...", rispostaVera: "con mani e un piede a mollo in secchi", balleCasa: ["a mollo in una tinozza fino alla cintura", "con la testa in una gabbia di ferro", "in piedi scalzo su una lastra di zinco"], cat: "scienza" },
  { domanda: "Nel 2026 al CERN, per la prima volta, degli scienziati hanno preso dell'antimateria e...", rispostaVera: "l'hanno portata a spasso in camion", balleCasa: ["l'hanno spedita in una busta", "l'hanno fatta girare in bicicletta", "l'hanno messa su un treno merci"], cat: "scienza" },
  { domanda: "Un problema di matematica aperto dal 1966, e forse risolto solo nel 2024, chiede qual è il più grande...", rispostaVera: "divano che passa da un angolo", balleCasa: ["tappeto che entra in un ascensore", "panino che si taglia in tre", "armadio che sale per le scale"], cat: "scienza" },
  { domanda: "Nel 1942 due fisici americani, per scherzo, diedero a un'unità di misura piccolissima, usata ancora oggi, un nome inglese che vuol dire...", rispostaVera: "fienile", balleCasa: ["cuscino", "tombino", "lenzuolo"], cat: "scienza" },
  { domanda: "C'è un ragno che non tesse la ragnatela: per catturare le falene, invece,...", rispostaVera: "fa roteare un filo con una pallina di colla", balleCasa: ["sputa piccole gocce di veleno in aria", "accende una lucina sul suo addome", "imita il suono di una foglia che cade"], cat: "animali" },
  { domanda: "Il ghiozzo, un pesciolino, sa saltare da una pozza all'altra senza vederla perché con l'alta marea...", rispostaVera: "ha imparato a memoria il fondale", balleCasa: ["ha lasciato una scia di bollicine", "ha seguito il riflesso della luna", "ha segnato la strada con la saliva"], cat: "animali" },
  { domanda: "Le formiche tessitrici cuciono le foglie del nido usando come tubetto di colla...", rispostaVera: "i propri figlioletti", balleCasa: ["una goccia di resina", "un bruco rapito", "la bava di lumaca"], cat: "animali" },
  { domanda: "Lo spray antimacchia Scotchgard nacque dopo che in laboratorio un po' di miscela cadde...", rispostaVera: "sulle scarpe da tennis di un'assistente", balleCasa: ["sul camice nuovo del direttore", "sulla cravatta di un cliente", "sul sedile dell'auto del capo"], cat: "invenzioni" },
  { domanda: "Prima di correggere le stonature dei cantanti, l'inventore dell'Auto-Tune usava la sua matematica per aiutare a...", rispostaVera: "cercare il petrolio", balleCasa: ["allevare salmoni", "riparare ascensori", "prevedere le maree"], cat: "invenzioni" },
  // decimo blocco del 24 dicembre 2026 (fonti in D:/SG-balla-frasi/tenute-WAWB.json, controllate a pagina aperta)
  { domanda: "Nel calcio di Serie D la Pro Palazzolo prese 1.500 euro di multa perché i suoi tifosi avevano lanciato in campo...", rispostaVera: "dei pesci veri", balleCasa: ["delle angurie intere", "delle mutande rosse", "dei salami nostrani"], cat: "spettacolo" },
  { domanda: "Il Signor Rossi dei cartoni di Bruno Bozzetto, con il suo nasone e i baffetti, era praticamente il ritratto del...", rispostaVera: "capo del festival che gli bocciò un film", balleCasa: ["vigile che gli aveva fatto una multa", "dentista che gli aveva tolto un molare", "portinaio che gli perdeva la posta"], cat: "spettacolo" },
  { domanda: "Lorenzo Beccati, la voce del Gabibbo, scrive anche romanzi: uno si intitola «Il guaritore di ___».", rispostaVera: "maiali", balleCasa: ["ombrelli", "lumache", "fantasmi"], cat: "spettacolo" },
  { domanda: "Ricercatori di Firenze hanno scoperto che il lievito del vino può superare l'inverno al riparo...", rispostaVera: "nella pancia delle vespe", balleCasa: ["nel pelo dei ghiri di cantina", "sotto il guscio delle lumache", "nella barba dei vignaioli"], cat: "scienza" },
  { domanda: "In Valchiavenna c'è un salume di capra che per tradizione si affetta tenendolo...", rispostaVera: "sulla spalla, come un violino", balleCasa: ["tra le ginocchia, a occhi chiusi", "in piedi sulla sedia, come un re", "in braccio, come un neonato"], cat: "italia" },
  { domanda: "A Roma il «cazzimperio» non è una parolaccia né un insulto: è...", rispostaVera: "il pinzimonio di verdure crude", balleCasa: ["il tappo di sughero della damigiana", "l'ultimo bicchiere dell'osteria", "l'avanzo di pasta del giorno prima"], cat: "italia" },
  { domanda: "A Viareggio si fa un dolce chiamato «scarpaccia», cioè scarpa vecchia, che ha come ingrediente principale...", rispostaVera: "le zucchine", balleCasa: ["le castagne", "le acciughe", "le melanzane"], cat: "italia" },
  { domanda: "Nel fumetto «Alan Ford» gli squattrinati agenti segreti del gruppo TNT hanno la loro base dentro...", rispostaVera: "un negozio di fiori", balleCasa: ["una lavanderia a gettoni", "un'agenzia di viaggi", "un negozio di cappelli"], cat: "spettacolo" },
  { domanda: "Al Palio di Asti il primo vince il drappo, mentre all'ultimo classificato tocca per scherno...", rispostaVera: "un'acciuga con l'insalata", balleCasa: ["un cavolo con il fiocco", "una cipolla su un cuscino", "un calzino pieno di fagioli"], cat: "italia" },
  { domanda: "Il fumettista Jacovitti riempiva le sue vignette di cose assurde; il suo marchio di fabbrica erano...", rispostaVera: "salami sparsi un po' ovunque", balleCasa: ["calzini bucati un po' ovunque", "caffettiere sparse un po' ovunque", "dentiere perse un po' ovunque"], cat: "spettacolo" },
  { domanda: "In Basilicata c'è un salume di maiale, protetto da Slow Food, che porta il poco elegante nome di...", rispostaVera: "«pezzente»", balleCasa: ["«sbruffone»", "«scroccone»", "«bifolco»"], cat: "italia" },
  { domanda: "Nel 2017 a Cairo Montenotte, nel Savonese, due quattordicenni presero una multa di 340 euro perché...", rispostaVera: "stavano sedute sulle altalene", balleCasa: ["stavano sdraiate su una panchina", "davano il gelato ai piccioni", "cantavano sotto i portici"], cat: "italia" },
  { domanda: "Prima del nome ufficiale Makemake, gli astronomi che lo scoprirono nel 2005 chiamavano quel pianeta nano...", rispostaVera: "«Coniglio di Pasqua»", balleCasa: ["«Palla di gelato»", "«Nonno Surgelato»", "«Orso Polare»"], cat: "scienza" },
  { domanda: "Nel 2011, in un'università del Texas, dei chimici ottennero il grafene, materiale delle meraviglie, partendo da...", rispostaVera: "dei biscotti delle Girl Scout", balleCasa: ["delle croste di pizza fredda", "dei popcorn avanzati al cinema", "delle unghie appena tagliate"], cat: "scienza" },
  { domanda: "Per costruire case su Marte, a Manchester hanno inventato un cemento: finta polvere marziana tenuta insieme da...", rispostaVera: "fecola di patate", balleCasa: ["marmellata di fichi", "gomma da masticare", "purè di banane"], cat: "scienza" },
  { domanda: "La tarantola Aphonopelma johnnycashi ha preso il nome del cantante anche perché ne hanno trovate tante vicino...", rispostaVera: "al carcere di una sua canzone", balleCasa: ["al ranch dove lui era cresciuto", "allo studio del suo primo disco", "al distributore di un suo video"], cat: "scienza" },
  { domanda: "Trovato un moscerino che si ubriaca prima degli altri, gli scienziati chiamarono la mutazione con parole inglesi che vogliono dire...", rispostaVera: "«appuntamento che costa poco»", balleCasa: ["«amico da non invitare»", "«ultimo giro, ragazzi»", "«qualcuno lo riporti a casa»"], cat: "scienza" },
  { domanda: "Per capire se un terreno è in salute, c'è chi ci seppellisce ___ e due mesi dopo va a vedere cosa ne è rimasto.", rispostaVera: "un paio di mutande di cotone", balleCasa: ["un panino col prosciutto cotto", "un cappello di paglia nuovo", "un paio di ciabatte di pelle"], cat: "scienza" },
  { domanda: "In California una ricercatrice ha fabbricato minuscoli chip da laboratorio con una stampante da ufficio e...", rispostaVera: "un giocattolo che si rimpicciolisce", balleCasa: ["la pasta di sale dei bambini", "i mattoncini fusi con il phon", "un album di figurine adesive"], cat: "scienza" },
  { domanda: "La Panasonic vende in Giappone un robottino da compagnia, tenero e un po' imbranato, che ogni tanto...", rispostaVera: "molla una puzzetta", balleCasa: ["scoppia a piangere", "chiede due spiccioli", "attacca col liscio"], cat: "invenzioni" },
  { domanda: "La Ford, quella delle automobili, ha presentato nel 2019 il prototipo di un letto che, quando serve,...", rispostaVera: "rispedisce il partner nella sua metà", balleCasa: ["sveglia chi russa suonando il clacson", "frena chi si alza per aprire il frigo", "gonfia un airbag tra i due cuscini"], cat: "invenzioni" },
  { domanda: "Nel 2018 la Nissan, per pubblicizzare il suo parcheggio automatico, applicò la stessa idea...", rispostaVera: "alle pantofole di una locanda", balleCasa: ["ai carrelli di un supermercato", "alle ciotole di un canile", "agli ombrelloni di un lido"], cat: "invenzioni" },
  { domanda: "Nel 1968 un americano ottenne un brevetto per delle suole da scarpe che, camminando,...", rispostaVera: "lasciano impronte da animale", balleCasa: ["suonano come zoccoli di cavallo", "profumano l'aria di pane caldo", "si illuminano vicino ai funghi"], cat: "invenzioni" },
  { domanda: "Nel 1949 un'azienda di Brooklyn mise in vendita un casco coloniale, di quelli da esploratore, con incorporata...", rispostaVera: "una radio con tanto di antenna", balleCasa: ["una borraccia con la cannuccia", "una tendina contro le zanzare", "una macchinetta del caffè"], cat: "invenzioni" },
  { domanda: "Per la maratona di Tokyo del 2015 un'azienda giapponese presentò un robot da portare sulle spalle che...", rispostaVera: "ti imbocca di pomodori", balleCasa: ["ti asciuga il sudore", "ti urla di non mollare", "ti soffia sul collo"], cat: "invenzioni" },
  { domanda: "Per covare, la femmina del bucero si chiude nel buco di un albero e l'ingresso viene murato con...", rispostaVera: "fango, frutta e cacca", balleCasa: ["piume, muschio e bava", "sassi, paglia e resina", "foglie, cera e ragnatele"], cat: "animali" },
  { domanda: "Quando fa molto caldo, le cicogne hanno un modo tutto loro per rinfrescarsi:...", rispostaVera: "si fanno la cacca sulle zampe", balleCasa: ["si stendono con le zampe all'aria", "si soffiano aria sotto la pancia", "si fanno il solletico col becco"], cat: "animali" },
  { domanda: "In Borneo certe piccole rane di torrente, per avvisare i rivali che è meglio stare alla larga,...", rispostaVera: "sventolano un piede in aria", balleCasa: ["sputano acqua verso l'alto", "fanno l'occhiolino a turno", "si mettono a testa in giù"], cat: "animali" },
  { domanda: "Nel 2015 una matematica di Londra e un suo studente hanno pubblicato su una rivista di fisica uno studio serissimo su come funziona...", rispostaVera: "la fontana di cioccolato", balleCasa: ["la schiuma del cappuccino", "il filo della mozzarella", "la panna spray da bar"], cat: "scienza" },
  { domanda: "Nel 2012 dei botanici di un'università americana hanno battezzato un intero genere di felci in onore di...", rispostaVera: "Lady Gaga", balleCasa: ["Britney Spears", "Miley Cyrus", "Katy Perry"], cat: "scienza" },
  { domanda: "Nel 2006 gli scienziati hanno dato a un polpo del Sud-est asiatico il nome ufficiale di Wunderpus, seguito da un secondo nome in latino che significa...", rispostaVera: "«fotogenico»", balleCasa: ["«permaloso»", "«spettinato»", "«ficcanaso»"], cat: "scienza" },
  // undicesimo blocco del 24 dicembre 2026 (fonti in D:/SG-balla-frasi/tenute-WCWD.json, controllate a pagina aperta)
  { domanda: "Per scoprire con quale pelle è fatta la pagina di un libro medievale, senza rovinarla, a York analizzano...", rispostaVera: "le briciole di una gomma da cancellare", balleCasa: ["i granelli di un talco per neonati", "le setole di uno spazzolino morbido", "i pelucchi di un panno per occhiali"], cat: "scienza" },
  { domanda: "Un professore di ingegneria ha acceso una lucina con un circuito fatto su una fetta di pane: al posto del filo elettrico c'era...", rispostaVera: "la Vegemite", balleCasa: ["il burro d'arachidi", "la crema di nocciole", "il miele di castagno"], cat: "scienza" },
  { domanda: "Nel 2010 due studentesse del Texas, per scoprire l'anemia dove manca la corrente, trasformarono in strumento da laboratorio...", rispostaVera: "una centrifuga per l'insalata", balleCasa: ["un macinino per il caffè", "una ruota per criceti", "un carillon per neonati"], cat: "scienza" },
  { domanda: "Nel 2024 tre matematici hanno dimostrato che era sbagliata un'ipotesi degli anni Ottanta, da tutti chiamata la congettura...", rispostaVera: "del letto a castello", balleCasa: ["del calzino spaiato", "del carrello che cigola", "della coperta troppo corta"], cat: "scienza" },
  { domanda: "Un famoso rompicapo dell'informatica, di cui un caso è stato risolto nel 2024 da appassionati in rete, in inglese si chiama problema del...", rispostaVera: "castoro indaffarato", balleCasa: ["criceto insonne", "bradipo puntuale", "polpo annodato"], cat: "scienza" },
  { domanda: "In Sudafrica il radiotelescopio HERA, che cerca i segnali delle prime stelle, è fatto con rete metallica, tubi di plastica e...", rispostaVera: "pali del telefono", balleCasa: ["porte da calcio smontate", "manici di vecchie scope", "sedie a sdraio rotte"], cat: "scienza" },
  { domanda: "In una stella esplosa c'è una strana struttura verde, soprannominata nel 2023 «mostro verde» in onore...", rispostaVera: "del muro di uno stadio di baseball", balleCasa: ["dell'insegna di un vecchio motel", "della tenda di una gelateria", "del portone di un'università"], cat: "scienza" },
  { domanda: "Per scovare galassie debolissime, due astronomi hanno costruito un telescopio mettendo insieme tanti...", rispostaVera: "teleobiettivi per macchine fotografiche", balleCasa: ["lenti per occhiali da nonno", "specchietti retrovisori di camion", "fondi di bottiglia lucidati a mano"], cat: "scienza" },
  { domanda: "Nel 2018 gli astronomi videro un'esplosione spaziale stranissima e, per via delle lettere del suo codice, la soprannominarono...", rispostaVera: "«la Mucca»", balleCasa: ["«il Cetriolo»", "«la Zanzara»", "«il Tostapane»"], cat: "scienza" },
  { domanda: "Al Polo Sud alcuni scienziati sono andati a caccia di granelli caduti dallo spazio frugando...", rispostaVera: "nel pozzo dell'acqua da bere", balleCasa: ["nei filtri delle lavatrici", "nelle barbe dei colleghi", "sotto le suole degli scarponi"], cat: "scienza" },
  { domanda: "In Canada una strana striscia viola nel cielo fu chiamata STEVE dagli appassionati, che si ispirarono...", rispostaVera: "a una siepe di un cartone animato", balleCasa: ["al criceto di un meteorologo", "al barista di un paesino sperduto", "al cane di una sitcom anni Novanta"], cat: "scienza" },
  { domanda: "A Monaco di Baviera dei ricercatori, per provare a stampare sensori su cose morbide, hanno usato come supporto perfino...", rispostaVera: "un orsetto gommoso", balleCasa: ["una fetta di mortadella", "un petalo di rosa", "una scorza d'arancia"], cat: "scienza" },
  { domanda: "C'è un pesciolino sudamericano che, per deporre le uova lontano dai predatori, fa così: la coppia...", rispostaVera: "salta fuori e le attacca a una foglia", balleCasa: ["salta fuori e le lascia in un nido", "le sputa dentro un fiore che galleggia", "le incolla al guscio di una tartaruga"], cat: "animali" },
  { domanda: "In Spagna le coppie di nibbi più in forma arredano il nido, come per dire «qui comandiamo noi», con...", rispostaVera: "pezzi di plastica bianca", balleCasa: ["tappi di bottiglia rossi", "carte di caramelle dorate", "lacci di scarpe colorati"], cat: "animali" },
  { domanda: "Tra certe mosche che ballano in sciame, il maschio corteggia la femmina presentandosi con un regalo:...", rispostaVera: "un palloncino di seta vuoto", balleCasa: ["una goccia di resina profumata", "un sassolino tutto lucido", "un pelo di cane arrotolato"], cat: "animali" },
  { domanda: "Certe formiche, quando devono sparire di colpo davanti a un pericolo,...", rispostaVera: "si sparano via con le mascelle", balleCasa: ["si tuffano in una goccia d'acqua", "si fanno lanciare da una compagna", "si arrotolano dentro un petalo"], cat: "animali" },
  { domanda: "Certe api «cuculo», che depongono le uova nei nidi altrui, spesso si fanno una dormita...", rispostaVera: "appese a uno stelo con la bocca", balleCasa: ["a pancia in su sopra un fungo", "aggrappate alla coda di una mucca", "abbracciate in due a un sassolino"], cat: "animali" },
  { domanda: "Per mostrare alla murena dov'è nascosta la preda, la cernia dei coralli si piazza sul punto esatto...", rispostaVera: "facendo la verticale", balleCasa: ["sputando un sassolino", "chiudendo un occhio", "facendo il morto"], cat: "animali" },
  { domanda: "Secondo uno studio giapponese del 2024, i pesci pagliaccio decidono quanto arrabbiarsi con un intruso...", rispostaVera: "contandogli le righe", balleCasa: ["annusandogli la coda", "misurandogli la bocca", "toccandogli la pancia"], cat: "animali" },
  { domanda: "Negli abissi vive un verme che, quando viene disturbato,...", rispostaVera: "sgancia delle bombette", balleCasa: ["sgancia dei coriandoli", "sgancia delle puzzette", "sgancia dei finti baffi"], cat: "animali" },
  { domanda: "In Brasile ci sono rospetti più piccoli di un'unghia che, quando fanno un salto, quasi sempre...", rispostaVera: "atterrano malissimo", balleCasa: ["strillano fortissimo", "restano paralizzati", "diventano blu"], cat: "animali" },
  { domanda: "Nel 2022 si è visto che certe spugne di mare, per ripulirsi dallo sporco, fanno...", rispostaVera: "uno starnuto di mezz'ora", balleCasa: ["uno sbadiglio di un giorno", "una grattata di una settimana", "un rutto al rallentatore"], cat: "animali" },
  { domanda: "I ragni di mare hanno un cuore debolino: per far girare l'ossigeno nel corpo usano soprattutto...", rispostaVera: "la pancia che hanno nelle zampe", balleCasa: ["le antenne che agitano come pale", "i salti che fanno sul fondale", "le bolle che tengono sotto il mento"], cat: "animali" },
  { domanda: "Il maschio del colibrì di Anna, quando si tuffa davanti alla femmina, fa un forte «cip» usando...", rispostaVera: "le penne della coda", balleCasa: ["le unghie delle zampe", "il becco contro un ramo", "una foglia accartocciata"], cat: "animali" },
  { domanda: "Nel 1889 un uomo del Tennessee brevettò un ciondolo apribile, da portare addosso, fatto apposta per tenerci dentro...", rispostaVera: "la gomma da masticare", balleCasa: ["la senape per i panini", "un cetriolino di scorta", "la cera per i baffi"], cat: "invenzioni" },
  { domanda: "Nel 2004 negli Stati Uniti è stato brevettato un cuscino da fissare al muro del bagno, che serve ad...", rispostaVera: "appoggiare la fronte mentre si fa pipì", balleCasa: ["appoggiare il mento mentre ci si rade", "riposare i gomiti mentre ci si pettina", "strofinare la schiena dopo la doccia"], cat: "invenzioni" },
  { domanda: "Nel 2013 Google ha brevettato un gesto per i suoi occhiali col computer: per scegliere e condividere quello che hai davanti devi...", rispostaVera: "inquadrarlo facendo un cuore con le mani", balleCasa: ["puntarlo col dito e fare un fischio", "guardarlo e tirare fuori la lingua", "toccarti il naso per tre volte di fila"], cat: "invenzioni" },
  { domanda: "Nel 2016 la Apple, quella degli iPhone, ha chiesto di brevettare un oggetto che di elettronico non ha niente:...", rispostaVera: "un sacchetto di carta", balleCasa: ["un bicchiere di cartone", "un elastico per capelli", "una gruccia di legno"], cat: "invenzioni" },
  { domanda: "Nel 2013 la Sony ha chiesto il brevetto per un accessorio da indossare con nascosti dentro sensori, GPS e puntatore laser:...", rispostaVera: "una parrucca", balleCasa: ["una cravatta", "una dentiera", "una ciabatta"], cat: "invenzioni" },
  { domanda: "Nel 2013 la Motorola ha chiesto il brevetto per un microfono da telefono, capace pure di fare da macchina della verità, da portare come...", rispostaVera: "tatuaggio elettronico sulla gola", balleCasa: ["neo finto appiccicato sul labbro", "anello elettronico dentro il naso", "cerotto elettronico sotto la lingua"], cat: "invenzioni" },
  { domanda: "Nel 2014 Amazon ottenne un brevetto che fece ridere i fotografi di mezzo mondo, perché in pratica riguardava il modo di...", rispostaVera: "fotografare le cose su sfondo bianco", balleCasa: ["scattare foto col sole alle spalle", "fotografare i gatti dentro le scatole", "mettere in posa le scarpe a coppie"], cat: "invenzioni" },
  { domanda: "Nel 1900 un uomo di Pittsburgh brevettò una vasca da bagno molto speciale, perché mentre ti lavavi la vasca...", rispostaVera: "dondolava avanti e indietro", balleCasa: ["girava in tondo come una giostra", "suonava come un carillon", "camminava per casa sulle ruote"], cat: "invenzioni" },
  { domanda: "Nel 2022 la Heineken ha presentato un apribottiglie che, nel momento in cui stappi la birra,...", rispostaVera: "ti manda in standby il computer", balleCasa: ["avvisa gli amici con un messaggio", "ordina una pizza al posto tuo", "fa partire un coro da stadio"], cat: "invenzioni" },
  { domanda: "Nel 2018 la Citroën ha messo in vendita degli strani occhiali senza lenti, con quattro anelli che...", rispostaVera: "hanno dentro un liquido blu che ondeggia", balleCasa: ["hanno dentro palline rosse che saltano", "si illuminano quando freni troppo forte", "fanno da specchietto per i sedili dietro"], cat: "invenzioni" },
  { domanda: "La Bridgestone, quella delle gomme per le auto, è nata da un'azienda di famiglia che in Giappone fabbricava...", rispostaVera: "calzini con l'alluce separato", balleCasa: ["ventagli con il manico lungo", "sandali di legno col tacco", "cappelli di paglia a punta"], cat: "invenzioni" },
  { domanda: "Nel 1981 in Giappone per una piccola utilitaria si vendeva un accessorio fatto su misura per stare nel bagagliaio:...", rispostaVera: "un motorino pieghevole", balleCasa: ["una doccia da campeggio", "un tavolino per il sushi", "un frigorifero a pedali"], cat: "invenzioni" },
  { domanda: "Nel 2001 Toyota e Sony presentarono il prototipo di un'auto che provava emozioni: quando era contenta...", rispostaVera: "scodinzolava con l'antenna", balleCasa: ["faceva le fusa col motore", "sbadigliava col cofano", "applaudiva coi tergicristalli"], cat: "invenzioni" },
  { domanda: "In Giappone hanno creato un robot paziente per far pratica ai futuri dentisti, così realistico che se la visita va per le lunghe...", rispostaVera: "gli si stanca la mascella", balleCasa: ["si addormenta e russa", "gli brontola la pancia", "sbuffa e guarda l'ora"], cat: "invenzioni" },
  { domanda: "Nel 2020 dei ricercatori giapponesi hanno costruito una mano finta da tenere a passeggio che, per sembrare più vera,...", rispostaVera: "suda un pochino", balleCasa: ["si mangia le unghie", "fa il solletico", "saluta i passanti"], cat: "invenzioni" },
  { domanda: "Yotaro è un neonato robot giapponese creato per far pratica ai futuri genitori: ride, si agita e in più...", rispostaVera: "gli cola il naso", balleCasa: ["si ciuccia un piede", "si toglie i calzini", "tira i capelli a tutti"], cat: "invenzioni" },
  { domanda: "In Giappone è stato costruito un robot gigante da guidare da dentro, che spara raffiche di pallini quando il pilota...", rispostaVera: "sorride", balleCasa: ["fischia", "sbadiglia", "starnutisce"], cat: "invenzioni" },
  { domanda: "Nel 2016 la coreana LG mise in vendita un televisore che, secondo la ditta, anche da spento...", rispostaVera: "scaccia le zanzare", balleCasa: ["profuma il salotto", "annaffia le piante", "asciuga i calzini"], cat: "invenzioni" },
  { domanda: "Per aiutare chi lavora in uffici affollati, la Panasonic ha presentato una specie di cuffia che fa anche da...", rispostaVera: "paraocchi come quelli dei cavalli", balleCasa: ["ombrello per le briciole", "cuscino per i pisolini", "cartello «non disturbare» luminoso"], cat: "invenzioni" },
  { domanda: "Nel 2013 la Nivea fece uscire su una rivista brasiliana una pagina di pubblicità che, stando in spiaggia,...", rispostaVera: "ricaricava il telefono", balleCasa: ["teneva fresca la birra", "suonava se ti scottavi", "scacciava i gabbiani"], cat: "invenzioni" },
  // dodicesimo blocco del 24 dicembre 2026 (fonti in D:/SG-balla-frasi/tenute-WEWF.json, controllate a pagina aperta)
  { domanda: "Al MIT hanno creato un robottino da ingoiare che si apre nello stomaco come un origami: tra i suoi materiali c'è...", rispostaVera: "budello da salsicce", balleCasa: ["sfoglia da lasagne", "pellicola da caramelle", "gelatina da pasticceria"], cat: "scienza" },
  { domanda: "Nel 2012 alcuni scienziati hanno costruito un pezzo base di computer che funziona usando...", rispostaVera: "sciami di granchi", balleCasa: ["file di lumache", "branchi di criceti", "stormi di piccioni"], cat: "scienza" },
  { domanda: "A Tokyo hanno pressato scarti di cucina per farne lastre più robuste del cemento: le migliori erano fatte con...", rispostaVera: "foglie di cavolo cinese", balleCasa: ["gusci di uova sode", "noccioli di pesca", "croste di pane vecchio"], cat: "scienza" },
  { domanda: "A Singapore, nel 2021, hanno creato un cerotto morbido e antibatterico partendo da...", rispostaVera: "la buccia del durian", balleCasa: ["il nocciolo del mango", "il guscio del cocco", "il torsolo dell'ananas"], cat: "scienza" },
  { domanda: "A Dublino hanno mescolato il grafene a una pasta gommosa giocattolo e ottenuto un sensore che sente perfino...", rispostaVera: "i passi di un ragnetto", balleCasa: ["il respiro di un moscerino", "le fusa di un gatto lontano", "lo sbadiglio di un pesce"], cat: "scienza" },
  { domanda: "Per capire quanto era sporca l'aria nei secoli passati, un gruppo guidato da uno scienziato greco ha misurato...", rispostaVera: "i tramonti nei quadri famosi", balleCasa: ["le facce rosse nei ritratti", "la polvere sulle vecchie statue", "le nuvole negli arazzi antichi"], cat: "scienza" },
  { domanda: "Nel 2011 un fungo appena scoperto nel Borneo ha ricevuto un nome scientifico in onore di...", rispostaVera: "SpongeBob", balleCasa: ["Homer Simpson", "Mister Bean", "Willy il Coyote"], cat: "scienza" },
  { domanda: "Un passo avanti su un vecchio problema di matematica lo scrisse nel 2011 un anonimo, durante...", rispostaVera: "una lite su un cartone giapponese", balleCasa: ["una lite sulla ricetta della carbonara", "una lite su una partita di scacchi", "una lite sul gatto più grasso"], cat: "scienza" },
  { domanda: "Certi piccoli acari dei fiori, per cambiare pianta, viaggiano nascosti...", rispostaVera: "nelle narici dei colibrì", balleCasa: ["nelle orecchie dei gechi", "nella coda degli scoiattoli", "nella barba delle capre"], cat: "animali" },
  { domanda: "Certi ragnetti riescono a decollare anche senza un filo di vento, sfruttando...", rispostaVera: "l'elettricità dell'aria", balleCasa: ["il rumore dei tuoni", "il respiro delle mucche", "il ronzio delle api"], cat: "animali" },
  { domanda: "La capasanta ha decine di occhi che, al posto della lente, usano...", rispostaVera: "minuscoli specchi", balleCasa: ["minuscole gocce d'olio", "piccole bolle d'aria", "granelli di sabbia lucida"], cat: "animali" },
  { domanda: "Una cozza d'acqua dolce americana, per affidare le sue larve a un pesciolino,...", rispostaVera: "gli chiude il guscio sulla testa", balleCasa: ["gli si incolla sulla coda", "lo ospita dentro per una notte", "gli fa il solletico sulla pancia"], cat: "animali" },
  { domanda: "Certi chitoni, molluschi corazzati, hanno sulla schiena tanti occhietti con lenti fatte di...", rispostaVera: "roccia", balleCasa: ["cera", "zucchero", "ambra"], cat: "animali" },
  { domanda: "In Sudafrica, per scoprire che clima faceva migliaia di anni fa, gli scienziati studiano...", rispostaVera: "mucchi di pipì pietrificata", balleCasa: ["palle di pelo di leopardo", "cumuli di unghie di babbuino", "montagnole di bava secca"], cat: "scienza" },
  { domanda: "Per sapere quanto sono state stressate le balene nell'ultimo secolo e mezzo, gli scienziati analizzano...", rispostaVera: "i loro tappi di cerume", balleCasa: ["le rughe sulle loro pinne", "i graffi sulle loro code", "i diari dei guardiani dei fari"], cat: "scienza" },
  { domanda: "Nel 2024 a Zurigo hanno recuperato l'oro dai vecchi computer con una spugna fatta partendo da...", rispostaVera: "gli avanzi del formaggio", balleCasa: ["le bucce del melone", "i noccioli delle olive", "l'acqua della pasta"], cat: "scienza" },
  { domanda: "Dei volontari che catalogavano galassie su internet ne scoprirono un tipo nuovo e lo chiamarono...", rispostaVera: "«piselli»", balleCasa: ["«polpette»", "«coriandoli»", "«lenticchie»"], cat: "scienza" },
  { domanda: "Nel 2022, studiando un fossile trovato in Cina, gli scienziati hanno riconosciuto per la prima volta in un dinosauro...", rispostaVera: "l'ombelico", balleCasa: ["il doppio mento", "un neo peloso", "il singhiozzo"], cat: "scienza" },
  { domanda: "Nel 2017 un dinosauro corazzato con la coda a mazza è stato battezzato come un mostro del film...", rispostaVera: "«Ghostbusters»", balleCasa: ["«Gremlins»", "«Labyrinth»", "«Beetlejuice»"], cat: "scienza" },
  { domanda: "C'è un uccellino africano che, mentre corteggia, fa una cosa così veloce che si scopre solo al rallentatore:...", rispostaVera: "balla il tip tap", balleCasa: ["fa l'occhiolino", "mostra la lingua", "fa una giravolta"], cat: "animali" },
  { domanda: "Nel 1961 la Goodyear presentò degli pneumatici sperimentali che avevano una particolarità:...", rispostaVera: "si illuminavano da dentro", balleCasa: ["profumavano di vaniglia", "cambiavano suono in curva", "lasciavano cuoricini per terra"], cat: "invenzioni" },
  { domanda: "Prima di diventare il colosso dei computer, i fondatori della HP lavorarono, tra le altre cose, a...", rispostaVera: "uno sciacquone automatico", balleCasa: ["uno spazzolino elettrico", "uno sparacoriandoli a molla", "un ombrello a motore"], cat: "invenzioni" },
  { domanda: "Prima di fondare la Capcom, quella di Street Fighter, Kenzo Tsujimoto girava il Giappone vendendo...", rispostaVera: "macchine per lo zucchero filato", balleCasa: ["distributori di palline a sorpresa", "padelle per fare le crêpes", "gabbie per grilli canterini"], cat: "spettacolo" },
  { domanda: "La Yonex, famosa per le racchette da badminton, cominciò nel 1946 fabbricando tappi per il sakè e...", rispostaVera: "galleggianti di legno per le reti", balleCasa: ["manici di legno per gli ombrelli", "zoccoli di legno per i pescatori", "bacchette di legno per i tamburi"], cat: "invenzioni" },
  { domanda: "La Salomon, quella degli scarponi, nacque nel 1947 in una piccola officina francese che faceva...", rispostaVera: "lame per le seghe", balleCasa: ["molle per materassi", "cerniere per le porte", "ferri di cavallo"], cat: "invenzioni" },
  { domanda: "La Hasbro, oggi colosso dei giocattoli, fu fondata nel 1923 da tre fratelli che vendevano...", rispostaVera: "ritagli di stoffa", balleCasa: ["tappi di bottiglia", "fiori di carta", "bottoni spaiati"], cat: "invenzioni" },
  { domanda: "Nel 1902 la Shiseido, marca giapponese di cosmetici, mise in un angolo della sua farmacia...", rispostaVera: "un bancone di bibite e gelati", balleCasa: ["un teatrino di marionette", "una pista per le biglie", "una voliera di canarini"], cat: "invenzioni" },
  { domanda: "Nel 2019 la catena americana di panini Arby's, per prendere in giro i finti hamburger vegetali, creò...", rispostaVera: "una carota fatta di tacchino", balleCasa: ["un broccolo fatto di prosciutto", "una zucchina fatta di salsiccia", "un cetriolo fatto di pollo"], cat: "mondo" },
  { domanda: "Nel 2018 la Ford, quella delle auto, presentò il prototipo di una cuccia che...", rispostaVera: "annulla il rumore dei botti", balleCasa: ["culla il cane come in viaggio", "spruzza odore di finestrino", "simula le buche della strada"], cat: "invenzioni" },
  { domanda: "Nel 1984 la Atari preparò un controller, mai uscito, da legare in testa: per giocare bisognava...", rispostaVera: "muovere la fronte", balleCasa: ["soffiare col naso", "battere i denti", "dondolare le orecchie"], cat: "spettacolo" },
  { domanda: "Il Tetris uscito in Giappone per il Nintendo 64 aveva in scatola un sensore da attaccare...", rispostaVera: "all'orecchio, per leggere il battito", balleCasa: ["al naso, per contare i respiri", "al ginocchio, per sentire i tremiti", "al pollice, per misurare il sudore"], cat: "spettacolo" },
  { domanda: "Nel 1998 in Giappone si vendeva un accessorio che trasformava il Game Boy in...", rispostaVera: "un ecoscandaglio per trovare i pesci", balleCasa: ["un metal detector per la spiaggia", "un radar per misurare la velocità", "un sismografo da comodino"], cat: "invenzioni" },
  { domanda: "Verso il 2000 in Giappone si poteva collegare il Game Boy, per scegliere i disegni, a...", rispostaVera: "una macchina da cucire", balleCasa: ["una macchina per fare il pane", "una lavatrice di casa", "un distributore di caramelle"], cat: "invenzioni" },
  { domanda: "Nel 1995 in Giappone uscì una console pensata per le ragazze, che aveva dentro...", rispostaVera: "una stampante di adesivi", balleCasa: ["un profumatore alla fragola", "un piccolo phon rosa", "una bilancia per dolci"], cat: "spettacolo" },
  { domanda: "In un videogioco giapponese del 1999 si allevava, chiacchierandoci al microfono,...", rispostaVera: "un pesce con la faccia umana", balleCasa: ["un granchio con la cravatta", "un polpo vestito da impiegato", "una patata con i baffi"], cat: "spettacolo" },
  { domanda: "Un telefono LG venduto in Corea aveva l'etilometro: se avevi bevuto troppo, sullo schermo compariva...", rispostaVera: "un'auto che sbanda tra i coni", balleCasa: ["una mucca che scuote la testa", "un maiale che barcolla su due zampe", "la foto di tua mamma arrabbiata"], cat: "invenzioni" },
  { domanda: "In Giappone certi figli tengono d'occhio i genitori anziani lontani con una mail che dice a che ora hanno...", rispostaVera: "usato il bollitore", balleCasa: ["innaffiato il bonsai", "cantato sotto la doccia", "pettinato il gatto"], cat: "invenzioni" },
  { domanda: "Nel 1991 la Swatch fece tre orologi d'artista: uno a forma di cetriolo, uno di peperoncino e il terzo di...", rispostaVera: "uovo al tegamino con pancetta", balleCasa: ["panino con la mortadella", "sardina in scatola aperta", "fetta di formaggio coi buchi"], cat: "mondo" },
  { domanda: "Nel 1955 l'auto americana Dodge La Femme, pensata per le donne, aveva di serie una borsetta rosa e anche, in tinta con gli interni,...", rispostaVera: "impermeabile, cuffia e ombrello", balleCasa: ["grembiule, guanti e mattarello", "vestaglia, cuffia e pantofole", "coperta, cuscino e termos"], cat: "mondo" },
  { domanda: "La lussuosissima Cadillac Eldorado Brougham del 1957 aveva di serie, nel cassetto del cruscotto,...", rispostaVera: "sei bicchierini con la calamita", balleCasa: ["sei tazzine che si scaldano da sole", "sei cucchiaini placcati d'oro", "sei tovaglioli con le iniziali"], cat: "mondo" },
  { domanda: "Il giapponese Kenji Ekuan, che disegnò la boccetta della salsa di soia Kikkoman, disegnò anche...", rispostaVera: "un treno ad alta velocità", balleCasa: ["una tuta da astronauta", "il cono dei gelati confezionati", "una pista da sci coperta"], cat: "invenzioni" },
  { domanda: "Stretch Armstrong, il celebre pupazzo muscoloso che si allunga a dismisura, dentro era pieno di...", rispostaVera: "sciroppo di mais", balleCasa: ["colla da parati", "purè di patate", "gel per capelli"], cat: "invenzioni" },
  // tredicesimo blocco, 25 dicembre 2026 (fonti in D:/SG-balla-frasi/tenute-WGWH.json, controllate a pagina aperta)
  { domanda: "Nel 2019 una sonda cinese ha fatto spuntare il primo germoglio sulla faccia nascosta della Luna: era una piantina di...", rispostaVera: "cotone", balleCasa: ["basilico", "peperoncino", "bambù"], cat: "scienza" },
  { domanda: "La cometa Lovejoy, studiata nel 2015, nel momento di massima attività spruzzava nello spazio, ogni secondo,...", rispostaVera: "l'alcol di almeno 500 bottiglie di vino", balleCasa: ["il latte di almeno 500 cartoni della spesa", "il caffè di almeno 500 tazzine da bar", "l'aceto di almeno 500 barattoli di cetrioli"], cat: "scienza" },
  { domanda: "Nel 2024 l'Agenzia Spaziale Europea ha stampato in 3D dei mattoncini tipo LEGO usando un impasto con dentro...", rispostaVera: "un meteorite tritato", balleCasa: ["gusci di noce tritati", "un vecchio satellite tritato", "bucce di patata essiccate"], cat: "scienza" },
  { domanda: "In Indonesia, nel 2023, dei ricercatori hanno costruito una casetta mettendo nel cemento, al posto di un po' di sabbia,...", rispostaVera: "pannolini usati tritati", balleCasa: ["parrucche usate tritate", "spazzolini usati tritati", "ciabatte usate tritate"], cat: "scienza" },
  { domanda: "A Tolosa, nel 2017, si è corsa la prima gara internazionale tra automobiline fatte ciascuna di...", rispostaVera: "una sola molecola", balleCasa: ["un solo spaghetto", "una sola zucchina", "un solo foglio di giornale"], cat: "scienza" },
  { domanda: "Sulla sonda della NASA partita nel 2024 verso Giove c'è una targa di metallo su cui è incisa...", rispostaVera: "la parola «acqua» in tante lingue", balleCasa: ["la parola «ciao» in tanti dialetti", "la risata umana in tante versioni", "la ricetta del pane di tanti Paesi"], cat: "scienza" },
  { domanda: "Nel 2017, a Harvard, dei ricercatori sono riusciti a salvare nel DNA di batteri vivi...", rispostaVera: "un filmino di un cavallo al galoppo", balleCasa: ["un filmino di un gatto che sbadiglia", "un filmino di un bebè che ride", "un filmino di una coppia che balla il tango"], cat: "scienza" },
  { domanda: "In Costa Rica il maschio di un pipistrello, mentre canta per attirare le femmine, si tira su fino al naso...", rispostaVera: "una mascherina fatta con la pelle", balleCasa: ["una sciarpa fatta con la coda", "un sipario fatto con le ali", "un fazzoletto fatto con le orecchie"], cat: "animali" },
  { domanda: "In Canada, nel 2024, le telecamere hanno ripreso una lupa che, per procurarsi uno spuntino,...", rispostaVera: "tirava a riva una trappola per granchi", balleCasa: ["apriva la borsa frigo di un campeggio", "scuoteva un distributore di merendine", "sfilava il secchio a un pescatore"], cat: "animali" },
  { domanda: "In Amazzonia il maschio del delfino di fiume, per fare colpo, si mette in mostra tenendo in bocca...", rispostaVera: "rami, erbacce e pezzi di argilla", balleCasa: ["fiori, conchiglie e sassi colorati", "piume, bacche e semi di cacao", "lattine, ciabatte e bottiglie vuote"], cat: "animali" },
  { domanda: "Il maschio di un pipistrello del Centro America, per piacere alle femmine, ogni giorno si riempie delle tasche sulle ali con...", rispostaVera: "un profumo fatto anche con la pipì", balleCasa: ["una crema fatta anche con il polline", "un trucco fatto anche con il fango", "un olio fatto anche con la frutta marcia"], cat: "animali" },
  { domanda: "La Coleco, che negli anni Ottanta vendeva console per videogiochi, aveva cominciato nel 1932 rifornendo...", rispostaVera: "i calzolai di cuoio", balleCasa: ["i circhi di tendoni", "i cowboy di selle", "le bande di tamburi"], cat: "invenzioni" },
  { domanda: "Prima di pubblicare «Dragon Quest», la giapponese Enix era nata stampando giornaletti con...", rispostaVera: "annunci di case", balleCasa: ["ricette di ramen", "oroscopi d'amore", "orari dei traghetti"], cat: "spettacolo" },
  { domanda: "La Square di «Final Fantasy» nacque come reparto dell'azienda di famiglia del fondatore, una ditta che...", rispostaVera: "tirava i cavi della corrente", balleCasa: ["puliva i vetri dei grattacieli", "montava le scale mobili", "imbottigliava l'acqua minerale"], cat: "spettacolo" },
  { domanda: "La Guzzini di Recanati, famosa per gli oggetti di plastica colorata, nel 1912 cominciò lavorando...", rispostaVera: "il corno di bue", balleCasa: ["il guscio di noce", "la paglia intrecciata", "le conchiglie di mare"], cat: "invenzioni" },
  { domanda: "Il nome Epson, che si legge su tante stampanti, vuole richiamare...", rispostaVera: "il figlio di una stampantina", balleCasa: ["il ronzio di una vecchia stampante", "le iniziali di cinque tipografi", "il monte visto dalla stamperia"], cat: "invenzioni" },
  { domanda: "Circa cent'anni fa l'americana Maytag vendeva lavatrici che, con un accessorio apposta, servivano anche a...", rispostaVera: "fare il burro", balleCasa: ["spennare i polli", "fare la maionese", "lucidare le posate"], cat: "invenzioni" },
  { domanda: "Nel 1987 la Nintendo mostrò ai negozianti un accessorio per la sua console che, invece di far giocare,...", rispostaVera: "faceva maglioni", balleCasa: ["stirava camicie", "annaffiava le piante", "cuoceva le uova"], cat: "spettacolo" },
  { domanda: "Negli anni Ottanta un furgone Toyota si poteva avere con un optional tra i sedili davanti che, mentre guidavi,...", rispostaVera: "faceva cubetti di ghiaccio", balleCasa: ["tostava due fette di pane", "cuoceva il riso al vapore", "spremeva le arance"], cat: "invenzioni" },
  { domanda: "Negli anni Sessanta in America i mattoncini LEGO li fabbricava, su licenza, una ditta famosa per...", rispostaVera: "le valigie", balleCasa: ["i frigoriferi", "le caramelle", "le chitarre"], cat: "invenzioni" },
  { domanda: "La Wham-O, quella del frisbee, cominciò con una fionda che i due fondatori usavano per...", rispostaVera: "lanciare carne ai loro falchi", balleCasa: ["tirare le olive nei cocktail", "spedire messaggi oltre il fiume", "spegnere le candele da lontano"], cat: "invenzioni" },
  { domanda: "La Smucker's, famosa in America per le marmellate, comprò da due inventori il brevetto per...", rispostaVera: "un panino senza crosta sigillato", balleCasa: ["un biscotto che non fa briciole", "un barattolo che si apre da sotto", "un cucchiaio che non gocciola mai"], cat: "invenzioni" },
  { domanda: "La Bose, famosa per casse e cuffie, nel 2010 mise in vendita anche...", rispostaVera: "un sedile anti-buche per camionisti", balleCasa: ["un materasso che culla i neonati", "un frullatore che non fa rumore", "una doccia che canta insieme a te"], cat: "invenzioni" },
  { domanda: "La giapponese Kyocera, quella delle stampanti, dagli anni Settanta vende anche...", rispostaVera: "smeraldi cresciuti in laboratorio", balleCasa: ["violini stampati in ceramica", "rose che non appassiscono mai", "tartufi coltivati in cantina"], cat: "invenzioni" }
];

/* =========================================================
   «👥 PARLIAMO DI TE» — le domande sugli amici.
   {nome} = il protagonista del round: lui scrive la VERITÀ, gli altri le balle.
     domanda   -> finisce con "..." (il pezzo mancante va in fondo); scritta senza maschile/femminile
                  (va bene per tutti: niente "stanco/stanca", "da piccolo/piccola")
     balleCasa -> 3 risposte credibili della "redazione", per quando le risposte sono poche. Massimo 45 lettere.
   Niente emoji nelle risposte (le risposte si confrontano solo con le lettere e i numeri).
   ========================================================= */
window.SG_BALLA_AMICI = [
  { domanda: "Il cibo che {nome} non mangerebbe nemmeno per 100 euro è...", balleCasa: ["il fegato", "le acciughe", "i broccoli"] },
  { domanda: "Se potesse cenare con una persona famosa, {nome} sceglierebbe...", balleCasa: ["Totti", "Freddie Mercury", "Barack Obama"] },
  { domanda: "La cosa che {nome} fa sempre quando nessuno guarda è...", balleCasa: ["cantare in macchina", "ballare davanti allo specchio", "parlare da solo"] },
  { domanda: "Il primo cantante che {nome} ha ascoltato a ripetizione è...", balleCasa: ["Vasco Rossi", "Laura Pausini", "Eros Ramazzotti"] },
  { domanda: "Se {nome} fosse un animale, sarebbe...", balleCasa: ["un bradipo", "un gatto", "un panda"] },
  { domanda: "Il cartone animato che {nome} guardava sempre era...", balleCasa: ["Dragon Ball", "Holly e Benji", "Sailor Moon"] },
  { domanda: "La cosa più strana che {nome} abbia mai mangiato è...", balleCasa: ["le lumache", "un insetto fritto", "la trippa"] },
  { domanda: "Con un milione di euro, la prima cosa che {nome} comprerebbe è...", balleCasa: ["una casa al mare", "una Ferrari", "un viaggio in Giappone"] },
  { domanda: "Il superpotere che {nome} vorrebbe avere è...", balleCasa: ["volare", "diventare invisibile", "leggere nel pensiero"] },
  { domanda: "La paura più grande di {nome} è...", balleCasa: ["i ragni", "il buio", "l'aereo"] },
  { domanda: "Il soprannome che davano a {nome} alle elementari era...", balleCasa: ["Topolino", "Pulce", "Ciccio"] },
  { domanda: "Il lavoro che {nome} sognava di fare alle elementari era...", balleCasa: ["l'astronauta", "il calciatore", "il veterinario"] },
  { domanda: "La canzone che {nome} canta sotto la doccia è...", balleCasa: ["Azzurro", "Volare", "Bohemian Rhapsody"] },
  { domanda: "Il piatto che {nome} cucina meglio è...", balleCasa: ["la carbonara", "le uova strapazzate", "la pasta al pomodoro"] },
  { domanda: "L'oggetto che {nome} perde più spesso è...", balleCasa: ["le chiavi", "il telefono", "gli occhiali da sole"] },
  { domanda: "La serie TV che {nome} ha visto tutta in pochi giorni è...", balleCasa: ["La casa di carta", "Stranger Things", "Mare fuori"] },
  { domanda: "Il posto dove {nome} vorrebbe vivere è...", balleCasa: ["alle Maldive", "a New York", "in una baita in montagna"] },
  { domanda: "Se potesse cambiare nome, {nome} si farebbe chiamare...", balleCasa: ["Ambrogio", "Gennaro", "Brigitte"] },
  { domanda: "Il primo videogioco di {nome} è stato...", balleCasa: ["Super Mario", "Pokémon", "Tetris"] },
  { domanda: "La materia che {nome} odiava a scuola era...", balleCasa: ["matematica", "latino", "educazione fisica"] },
  { domanda: "La cosa che fa arrabbiare {nome} più di tutte è...", balleCasa: ["chi arriva in ritardo", "chi mastica a bocca aperta", "la fila alla posta"] },
  { domanda: "Il gusto di gelato preferito di {nome} è...", balleCasa: ["pistacchio", "stracciatella", "nocciola"] },
  { domanda: "Il personaggio dei cartoni in cui {nome} si riconosce è...", balleCasa: ["Paperino", "Homer Simpson", "Shrek"] },
  { domanda: "Il regalo più brutto che {nome} abbia mai ricevuto è...", balleCasa: ["un pigiama di pile", "un portachiavi", "una cravatta a pois"] },
  { domanda: "Il film che fa sempre piangere {nome} è...", balleCasa: ["Titanic", "Il re leone", "Up"] },
  { domanda: "La prima cosa che {nome} fa la mattina è...", balleCasa: ["guardare il telefono", "fare il caffè", "lamentarsi"] },
  { domanda: "Il vizio che {nome} proprio non riesce a togliersi è...", balleCasa: ["mangiarsi le unghie", "il caffè", "dormire troppo"] },
  { domanda: "In un film sulla vita di {nome}, il ruolo di {nome} lo farebbe...", balleCasa: ["Checco Zalone", "Mr. Bean", "Sophia Loren"] },
  { domanda: "Su un'isola deserta {nome} porterebbe...", balleCasa: ["il telefono", "un coltellino", "la Nutella"] },
  { domanda: "Per {nome} la pizza perfetta è con...", balleCasa: ["salsiccia e friarielli", "l'ananas", "le patatine fritte"] },
  { domanda: "I caffè che {nome} beve in un giorno sono...", balleCasa: ["due", "cinque", "nessuno"] },
  { domanda: "Lo sport che {nome} ha provato e ha mollato subito è...", balleCasa: ["il nuoto", "la danza", "il karate"] },
  { domanda: "La cosa più costosa che {nome} abbia mai rotto è...", balleCasa: ["il telefono", "la macchina di papà", "un televisore"] },
  { domanda: "Se {nome} fosse un piatto di pasta, sarebbe...", balleCasa: ["una carbonara", "una pasta e fagioli", "uno spaghetto scotto"] },
  { domanda: "La frase che {nome} ripete di continuo è...", balleCasa: ["sto arrivando", "ma dai!", "che fame"] },
  { domanda: "La prima cotta famosa di {nome} è stata...", balleCasa: ["Leonardo DiCaprio", "Britney Spears", "Raoul Bova"] },
  { domanda: "Per 1.000 euro {nome} accetterebbe di...", balleCasa: ["rasarsi a zero", "mangiare un grillo", "fare un tatuaggio in fronte"] },
  { domanda: "L'app che {nome} usa di più sul telefono è...", balleCasa: ["WhatsApp", "TikTok", "la calcolatrice"] },
  { domanda: "La vacanza più bella di {nome} è stata...", balleCasa: ["a Ibiza", "a Parigi", "in campeggio in Puglia"] },
  { domanda: "Il gioco da tavolo in cui {nome} imbroglia sempre è...", balleCasa: ["Monopoli", "il gioco dell'Uno", "Risiko"] },
  { domanda: "L'odore che {nome} adora è...", balleCasa: ["la benzina", "il pane appena sfornato", "i libri nuovi"] },
  { domanda: "La cosa che {nome} compra sempre al supermercato, anche se non serve, è...", balleCasa: ["le patatine", "la cioccolata", "i biscotti"] },
  { domanda: "Il colore che {nome} non indosserebbe mai è...", balleCasa: ["il fucsia", "il giallo", "l'arancione"] },
  { domanda: "Il cantante che {nome} ascolta di nascosto è...", balleCasa: ["Gigi D'Alessio", "Al Bano", "Cristina D'Avena"] },
  { domanda: "Con la macchina del tempo, {nome} andrebbe...", balleCasa: ["nell'antica Roma", "nell'anno 3000", "tra i dinosauri"] },
  { domanda: "La scusa che {nome} usa di più per non uscire è...", balleCasa: ["ho mal di testa", "domani lavoro", "devo studiare"] },
  { domanda: "Il talento nascosto di {nome} è...", balleCasa: ["fare le imitazioni", "fare il giocoliere", "muovere le orecchie"] },
  { domanda: "Il dolce preferito di {nome} è...", balleCasa: ["il tiramisù", "la sfogliatella", "il babà"] },
  { domanda: "Le cose che {nome} colleziona (o collezionava) sono...", balleCasa: ["le figurine", "i tappi", "le calamite"] },
  { domanda: "L'animale che {nome} vorrebbe tenere in casa è...", balleCasa: ["un pappagallo", "un furetto", "un maialino"] },
  { domanda: "Il posto più strano dove {nome} abbia dormito è...", balleCasa: ["in macchina", "su una panchina", "in aeroporto"] },
  { domanda: "Il mestiere che {nome} farebbe malissimo è...", balleCasa: ["il chirurgo", "il pilota d'aereo", "il cuoco"] },
  { domanda: "La prima cosa che {nome} guarda in una persona è...", balleCasa: ["gli occhi", "le scarpe", "il sorriso"] },
  { domanda: "Se aprisse un negozio, {nome} venderebbe...", balleCasa: ["calzini", "panini", "piante grasse"] },
  { domanda: "Il piatto della nonna che {nome} preferisce è...", balleCasa: ["le polpette", "la parmigiana", "il ragù"] },
  { domanda: "La squadra del cuore di {nome} è...", balleCasa: ["il Napoli", "la Juventus", "l'Inter"] },
  { domanda: "L'ultima cosa che {nome} ha cercato su internet è...", balleCasa: ["come cucinare il riso", "il meteo di domani", "i sintomi del raffreddore"] },
  { domanda: "Il programma TV che {nome} guarda di nascosto è...", balleCasa: ["Uomini e Donne", "Il Grande Fratello", "Temptation Island"] },
  { domanda: "Se {nome} fosse un elettrodomestico, sarebbe...", balleCasa: ["un frullatore", "un ferro da stiro", "una lavatrice"] },
  { domanda: "Il rumore che {nome} non sopporta è...", balleCasa: ["le unghie sulla lavagna", "chi mastica forte", "il trapano del vicino"] },
  { domanda: "Il primo telefono di {nome} era...", balleCasa: ["un Nokia 3310", "un Motorola a conchiglia", "un iPhone 4"] },
  { domanda: "La festa preferita di {nome} è...", balleCasa: ["Natale", "Halloween", "Capodanno"] },
  { domanda: "Il film che ha fatto più paura a {nome} è...", balleCasa: ["It", "L'esorcista", "Lo squalo"] },
  { domanda: "Il gioco che {nome} faceva sempre in cortile era...", balleCasa: ["nascondino", "campana", "palla avvelenata"] },
  { domanda: "Potendo rubare una cosa al Louvre, {nome} prenderebbe...", balleCasa: ["la Gioconda", "una cornice d'oro", "una panchina"] },
  { domanda: "Il nome che {nome} darebbe a un cane è...", balleCasa: ["Pippo", "Brontolo", "Gennarino"] },
  { domanda: "La figuraccia più grande di {nome} è stata...", balleCasa: ["cadere per strada", "chiamare la maestra mamma", "restare chiusi in bagno"] },
  { domanda: "Il sapore che {nome} proprio non sopporta è...", balleCasa: ["il coriandolo", "la liquirizia", "il cocco"] },
  { domanda: "L'attore o l'attrice preferita di {nome} è...", balleCasa: ["Brad Pitt", "Julia Roberts", "Toni Servillo"] },
  { domanda: "Al bar {nome} ordina sempre...", balleCasa: ["un cornetto alla crema", "uno spritz", "un caffè macchiato"] },
  { domanda: "La città che {nome} vorrebbe visitare prima di tutte è...", balleCasa: ["Tokyo", "New York", "Rio de Janeiro"] },
  { domanda: "La cosa a cui {nome} non sa dire di no è...", balleCasa: ["una pizza", "un dolce", "un pisolino"] },
  { domanda: "Il cibo che {nome} mangerebbe per un mese di fila è...", balleCasa: ["la pizza", "il sushi", "le patatine fritte"] },
  { domanda: "Se {nome} fosse un supereroe, si chiamerebbe...", balleCasa: ["Capitan Pigrizia", "Super Ritardo", "Mister Fame"] },
  { domanda: "Il mezzo di trasporto che {nome} odia è...", balleCasa: ["l'aereo", "il pullman", "la nave"] },
  { domanda: "La stanza della casa dove {nome} passa più tempo è...", balleCasa: ["la cucina", "il bagno", "la camera da letto"] },
  { domanda: "Il libro o il fumetto preferito di {nome} è...", balleCasa: ["Harry Potter", "Topolino", "Il piccolo principe"] },
  { domanda: "Il difetto che gli amici rinfacciano sempre a {nome} è...", balleCasa: ["il ritardo", "la tirchieria", "la testardaggine"] },
  { domanda: "La moda di cui {nome} si vergogna di più è...", balleCasa: ["i jeans a vita bassa", "il gel nei capelli", "le scarpe con le luci"] },
  { domanda: "La domenica perfetta di {nome} è...", balleCasa: ["dormire fino a tardi", "il pranzo dalla mamma", "la partita allo stadio"] },
  { domanda: "Lo strumento che {nome} vorrebbe saper suonare è...", balleCasa: ["la batteria", "il pianoforte", "il sassofono"] },
  { domanda: "Se fosse invisibile per un giorno, {nome} andrebbe...", balleCasa: ["in banca", "negli spogliatoi del Napoli", "a casa dei vicini"] },
  { domanda: "Il cibo che {nome} ha sempre in frigo è...", balleCasa: ["la mozzarella", "il ketchup", "le uova"] },
  { domanda: "La cosa che {nome} fa meglio di tutti in questa stanza è...", balleCasa: ["dormire", "mangiare", "chiacchierare"] },
  { domanda: "Da sindaco, la prima cosa che {nome} farebbe è...", balleCasa: ["togliere le multe", "la pizza gratis il venerdì", "più parcheggi"] },
  { domanda: "Il personaggio storico che {nome} vorrebbe conoscere è...", balleCasa: ["Napoleone", "Cleopatra", "Leonardo da Vinci"] },
  { domanda: "La bevanda preferita di {nome} è...", balleCasa: ["la Coca-Cola", "il tè freddo", "lo spritz"] },
  { domanda: "L'animale che {nome} sa imitare meglio è...", balleCasa: ["il gatto", "la gallina", "il cane"] },
  { domanda: "Il giocattolo che {nome} ricorda con più affetto è...", balleCasa: ["il Game Boy", "un orsacchiotto", "le macchinine"] },
  { domanda: "Il ballo che {nome} sa fare (più o meno) è...", balleCasa: ["la macarena", "il tango", "il moonwalk"] },
  { domanda: "La faccenda di casa che {nome} odia di più è...", balleCasa: ["stirare", "lavare i piatti", "pulire il bagno"] },
  { domanda: "Il posto dove {nome} nasconde le cose è...", balleCasa: ["sotto il materasso", "nel cassetto dei calzini", "nel freezer"] },
  { domanda: "Il personaggio dei videogiochi che {nome} vorrebbe essere è...", balleCasa: ["Super Mario", "Lara Croft", "Pikachu"] },
  { domanda: "Il motto di {nome} è...", balleCasa: ["domani è un altro giorno", "chi dorme non piglia pesci", "prima il dovere"] },
  { domanda: "La cosa che {nome} non presterebbe mai a nessuno è...", balleCasa: ["lo spazzolino", "la macchina", "il caricabatterie"] },
  { domanda: "Il posto dove {nome} si sente più a casa è...", balleCasa: ["al mare", "in cucina", "sul divano"] },
  { domanda: "Il programma che {nome} guardava sempre dopo la scuola era...", balleCasa: ["Bim Bum Bam", "Art Attack", "Lupo Alberto"] },
  { domanda: "La cosa che {nome} sa cucinare solo bruciata è...", balleCasa: ["le uova al tegamino", "il pollo", "le frittelle"] },
  { domanda: "Il nome che {nome} darebbe a un pesce rosso è...", balleCasa: ["Nemo", "Bollicina", "Ciro"] },
  { domanda: "Una festa a sorpresa per {nome} avrebbe come tema...", balleCasa: ["i pirati", "gli anni '80", "Harry Potter"] },
  { domanda: "Il regalo che {nome} vorrebbe ricevere adesso è...", balleCasa: ["un viaggio", "un cagnolino", "una console nuova"] },
  { domanda: "Il gruppo WhatsApp col nome più strano di {nome} si chiama...", balleCasa: ["Calcetto del giovedì", "Cugini pazzi", "Mamme in fuga"] },
  { domanda: "Il complimento più bello che {nome} abbia ricevuto è...", balleCasa: ["hai un bel sorriso", "cucini benissimo", "sei una forza"] },
  { domanda: "Per {nome} la colazione perfetta è...", balleCasa: ["cappuccino e cornetto", "uova e pancetta", "latte e biscotti"] },
  { domanda: "Appena arriva in spiaggia, {nome}...", balleCasa: ["si tuffa subito", "si mette la crema", "cerca il bar"] },
  { domanda: "Se la vita di {nome} fosse un film, il titolo sarebbe...", balleCasa: ["Tutto in ritardo", "Fame da lupi", "Domani lo faccio"] },
  { domanda: "Quando non riesce a dormire, {nome}...", balleCasa: ["conta le pecore", "guarda video sul telefono", "va a mangiare qualcosa"] },
  { domanda: "Il personaggio delle fiabe che {nome} potrebbe essere è...", balleCasa: ["Cappuccetto Rosso", "il lupo cattivo", "Pinocchio"] },
  { domanda: "La frase che la mamma di {nome} ripete sempre è...", balleCasa: ["metti la maglia", "hai mangiato?", "copriti che fa freddo"] },
  { domanda: "In un menù, {nome} guarda per prima cosa...", balleCasa: ["i dolci", "i prezzi", "le pizze"] },
  { domanda: "La marca di scarpe preferita di {nome} è...", balleCasa: ["Nike", "Adidas", "Converse"] },
  { domanda: "Il gioco in cui {nome} vince sempre è...", balleCasa: ["il gioco dell'Uno", "la briscola", "nascondino"] },
  { domanda: "La cosa che {nome} non ha mai fatto e vorrebbe fare è...", balleCasa: ["lanciarsi col paracadute", "un tatuaggio", "un viaggio in solitaria"] },
  { domanda: "Quando è in fila alla posta, {nome}...", balleCasa: ["sbuffa", "gioca col telefono", "chiacchiera con tutti"] },
  { domanda: "La parte della pizza che {nome} preferisce è...", balleCasa: ["il cornicione", "il centro", "la mozzarella filante"] },
  { domanda: "La cosa che {nome} ha sempre in tasca è...", balleCasa: ["le chiavi", "una caramella", "gli scontrini"] },
  { domanda: "Potendo far sparire una verdura dal mondo, {nome} sceglierebbe...", balleCasa: ["i broccoli", "il cavolfiore", "i carciofi"] },
  { domanda: "L'ora a cui {nome} va a dormire di solito è...", balleCasa: ["mezzanotte", "le due di notte", "le dieci"] },
  { domanda: "Lo sport che {nome} guarderebbe per ore è...", balleCasa: ["il calcio", "il tennis", "la Formula 1"] },
  { domanda: "Il soprannome che {nome} vorrebbe avere è...", balleCasa: ["il Professore", "la Leggenda", "il Boss"] },
  { domanda: "La cosa più strana nella borsa o nello zaino di {nome} è...", balleCasa: ["un cacciavite", "una forchetta", "un calzino spaiato"] },
  { domanda: "Il gioco sul telefono che {nome} non riesce a mollare è...", balleCasa: ["Candy Crush", "Ruzzle", "Clash Royale"] },
  { domanda: "La canzone che fa sempre ballare {nome} è...", balleCasa: ["Despacito", "YMCA", "Gioca jouer"] },
  { domanda: "Per fare colpo, {nome} cucinerebbe...", balleCasa: ["le lasagne", "il risotto ai funghi", "la pizza fatta in casa"] },
  { domanda: "Il pensiero fisso di {nome} è...", balleCasa: ["il cibo", "le vacanze", "il fine settimana"] },
  { domanda: "La regola di casa che {nome} non rispettava mai era...", balleCasa: ["rientrare presto", "rifare il letto", "niente telefono a tavola"] },
  { domanda: "La meta perfetta per la luna di miele di {nome} è...", balleCasa: ["le Maldive", "Parigi", "il Giappone"] },
  { domanda: "Il verso che {nome} fa quando si sveglia è...", balleCasa: ["un grugnito", "uno sbadiglio infinito", "un lamento"] },
  { domanda: "La cosa che {nome} faceva da bambini e non confesserebbe mai è...", balleCasa: ["mangiare la sabbia", "parlare coi peluche", "nascondere le verdure"] },
  { domanda: "Il personaggio di Harry Potter più simile a {nome} è...", balleCasa: ["Hagrid", "Hermione", "Ron"] },
  { domanda: "Il cibo che {nome} ruba sempre dal piatto degli altri è...", balleCasa: ["le patatine", "il pane", "il dolce"] },
  { domanda: "Dovendo vivere in un film, {nome} sceglierebbe...", balleCasa: ["Harry Potter", "Il signore degli anelli", "Ritorno al futuro"] },
  { domanda: "Il nome della band di {nome}, se ne avesse una, sarebbe...", balleCasa: ["I Ritardatari", "Pizza e Fichi", "Gli Stonati"] },
  { domanda: "La cosa che {nome} fa quando è sotto pressione è...", balleCasa: ["mangiare", "ridere", "pulire casa"] },
  { domanda: "Il personaggio dei Simpson più simile a {nome} è...", balleCasa: ["Homer", "Lisa", "Ned Flanders"] },
  { domanda: "La cosa più inutile che {nome} abbia mai comprato è...", balleCasa: ["una bici da camera", "un tostapane a forma di gatto", "un monopattino"] },
  { domanda: "Il santo protettore di {nome} dovrebbe essere quello...", balleCasa: ["dei ritardatari", "dei golosi", "degli smemorati"] },
  { domanda: "Il primo concerto o spettacolo dal vivo di {nome} è stato...", balleCasa: ["il circo", "Vasco a San Siro", "una recita a scuola"] },
  { domanda: "La parola che {nome} sbaglia sempre a scrivere è...", balleCasa: ["qual è", "un po'", "perché"] },
  { domanda: "L'ultimo sogno strano di {nome} parlava di...", balleCasa: ["un esame a sorpresa", "denti che cadono", "una gara di cucina"] }
];

/* =========================================================
   DATI — «🔥 La Balla Finale» de "La Balla Colossale": l'ultima notizia della partita ha DUE pezzi mancanti (punti tripli).
   Ogni notizia è VERA (controllata):
     domanda      -> la frase con DUE "___" nei punti dei pezzi mancanti
     risposteVere -> i due pezzi veri, nell'ordine (massimo 30 lettere l'uno)
     balleCasa    -> 3 coppie di pezzi FALSI ma credibili, della "redazione" (quando le risposte sono poche)
     cat          -> l'argomento
   ========================================================= */
window.SG_BALLA_FINALE = [
  { domanda: "Il pappagallo Alex inventò la parola «___» per indicare la mela, forse unendo i nomi di due frutti che conosceva; ogni sera salutava la ricercatrice dicendo: «___».", risposteVere: ["banerry", "fai il bravo, a domani"], balleCasa: [["cherryple", "buonanotte, dormi bene"], ["lemonana", "grazie di tutto, a presto"], ["berrypear", "non fare tardi, ciao ciao"]], cat: "animali" },
  { domanda: "Nel Settecento il naturalista italiano Lazzaro Spallanzani, per capire come nascono i nuovi animali, infilò minuscoli pantaloncini di ___ ai maschi delle ___.", risposteVere: ["taffettà", "rane"], balleCasa: [["velluto", "tartarughe"], ["pelle di coniglio", "lucertole"], ["lana grezza", "chiocciole"]], cat: "animali" },
  { domanda: "La border collie Chaser conosceva il nome di 1.022 ___; il suo padrone, che la addestrò per tre anni, era un ___ in pensione.", risposteVere: ["giocattoli", "professore di psicologia"], balleCasa: [["biscotti", "maestro di scuola"], ["foto di cani", "guardia forestale"], ["rumori", "allenatore di calcio"]], cat: "animali" },
  { domanda: "Per studiare come vedono le seppie, degli scienziati hanno fissato loro con il Velcro minuscoli ___ e hanno mostrato filmati di ___.", risposteVere: ["occhialini 3D", "gamberetti"], balleCasa: [["occhiali da sole", "pesciolini"], ["paraocchi di plastica", "granchi"], ["mascherine da sub", "vermi di mare"]], cat: "animali" },
  { domanda: "Nel 1859 una tempesta solare illuminò il cielo: alcuni telegrafisti trasmisero anche senza ___, e dei minatori, credendo fosse l'alba, si misero a ___.", risposteVere: ["le batterie", "preparare la colazione"], balleCasa: [["le lampade a olio", "caricare i muli"], ["i campanelli d'allarme", "scendere in miniera"], ["le molle dei tasti", "lavarsi nel torrente"]], cat: "scienza" },
  { domanda: "Sul disco d'oro mandato nello spazio con le sonde Voyager ci sono saluti in tante lingue, il suono di ___ e le onde del cervello di una donna che pensava anche a ___.", risposteVere: ["un bacio", "come ci si innamora"], balleCasa: [["uno starnuto", "la sua infanzia"], ["un sospiro", "un viaggio in barca"], ["uno sbadiglio", "i suoi nonni"]], cat: "scienza" },
  { domanda: "Nel 2019 la sonda israeliana Beresheet si schiantò sulla Luna portando migliaia di ___, minuscoli animali disidratati, e un disco-archivio con anche ___.", risposteVere: ["tardigradi", "campioni di DNA umano"], balleCasa: [["rotiferi", "polvere di meteorite"], ["pulci d'acqua", "granelli di sabbia"], ["acari", "pezzetti di corallo"]], cat: "scienza" },
  { domanda: "Nel 1990 si scoprì che lo specchio di Hubble era sbagliato per colpa di ___; l'idea delle lenti correttive venne a un ingegnere guardando ___ in un albergo.", risposteVere: ["una lente di prova spostata", "il doccino della doccia"], balleCasa: [["un conto in pollici", "un ventilatore a soffitto"], ["una botta durante il lancio", "una tapparella a stecche"], ["un vetro di serie sbagliata", "un lampadario a bracci"]], cat: "scienza" },
  { domanda: "Nel 2015, sull'isola tedesca di Amrum, una donna trovò una bottiglia lanciata in mare 108 anni prima: dentro c'era ___ e come premio ricevette ___.", risposteVere: ["una cartolina da rispedire", "uno scellino"], balleCasa: [["una mappa del tesoro", "una medaglia d'argento"], ["una lettera d'amore", "una sterlina d'oro"], ["il diario di un marinaio", "una bottiglia di rum"]], cat: "scienza" },
  { domanda: "Per l'eruzione del vulcano ___, l'estate del 1816 fu gelida: a Ginevra Mary Shelley inventò Frankenstein e il medico Polidori il primo racconto moderno di ___.", risposteVere: ["Tambora", "vampiri"], balleCasa: [["Krakatoa", "fantasmi"], ["Vesuvio", "mummie"], ["Etna", "lupi mannari"]], cat: "storia" },
  { domanda: "Prima di prendere il nome di un topografo britannico, l'Everest si chiamava ___; lui stesso era contrario, perché diceva che il suo cognome ___.", risposteVere: ["Picco XV", "era impronunciabile in India"], balleCasa: [["Cima Reale", "non suonava bene in inglese"], ["Picco del Sole", "faceva ridere gli indiani"], ["Monte Vittoria", "era già dato a un lago"]], cat: "mondo" },
  { domanda: "Il primo volo dei fratelli Wright, nel 1903, durò ___; l'elicottero Ingenuity, su Marte, ha portato con sé ___ del loro aereo.", risposteVere: ["12 secondi", "un pezzetto di tela"], balleCasa: [["un minuto", "una scheggia di legno"], ["40 secondi", "un'elica in miniatura"], ["3 minuti", "un bullone d'acciaio"]], cat: "scienza" },
  { domanda: "In Russia hanno scavato il buco più profondo del mondo, 12 chilometri: si sono fermati perché in fondo faceva ___, molto più del previsto, e la roccia ___.", risposteVere: ["circa 180 gradi", "si comportava come plastica"], balleCasa: [["quasi 600 gradi", "era diventata liquida"], ["circa 300 gradi", "si sbriciolava come sabbia"], ["più di 400 gradi", "si riempiva di gas"]], cat: "scienza" },
  { domanda: "Lo Scrabble lo inventò negli anni Trenta un ___ rimasto senza lavoro, che per sapere quante volte usare ogni lettera contò quelle sulla prima pagina del ___.", risposteVere: ["architetto", "New York Times"], balleCasa: [["maestro", "Washington Post"], ["bibliotecario", "Chicago Tribune"], ["ingegnere", "Wall Street Journal"]], cat: "invenzioni" },
  { domanda: "Il primo cruciverba uscì nel 1913 su un giornale di New York: lo ideò un giornalista nato a ___ e aveva la forma di ___.", risposteVere: ["Liverpool", "un rombo vuoto"], balleCasa: [["Dublino", "una stella"], ["Manchester", "una croce"], ["Glasgow", "un cuore"]], cat: "invenzioni" },
  { domanda: "Nel 1767 Joseph Priestley inventò l'acqua frizzante abitando accanto a una ___; sperava che servisse contro ___.", risposteVere: ["fabbrica di birra", "lo scorbuto"], balleCasa: [["fonderia di ferro", "il raffreddore"], ["tintoria", "il mal di testa"], ["fabbrica di sapone", "il mal di denti"]], cat: "invenzioni" },
  { domanda: "Nel 1901, a Terranova, Marconi ricevette il primo segnale radio arrivato dall'Inghilterra: era la lettera ___ in Morse, e l'antenna era tenuta in alto da ___.", risposteVere: ["S, tre puntini", "un aquilone"], balleCasa: [["M, due linee", "un pennone di nave"], ["O, tre linee", "una torre di ferro"], ["A, punto e linea", "un traliccio di legno"]], cat: "italia" },
  { domanda: "Per inventare gli spaghetti istantanei, nel 1958, Momofuku Ando lavorò in ___ nel cortile di casa; l'idea di friggerli gli venne vedendo la moglie fare ___.", risposteVere: ["un capanno", "la tempura"], balleCasa: [["un gazebo", "le frittelle"], ["una serra", "le crocchette"], ["un pollaio", "i bomboloni"]], cat: "invenzioni" },
  { domanda: "L'inventore della lampada di lava ebbe l'idea in un pub, vedendo ___; la sua ditta, Mathmos, prende il nome da ___ del fumetto Barbarella.", risposteVere: ["un timer per le uova", "un lago di energia"], balleCasa: [["un'insegna al neon", "un mostro di lava"], ["una lampada a petrolio", "un vulcano d'argento"], ["un acquario da bar", "una palude luminosa"]], cat: "invenzioni" },
  { domanda: "La prima aspirapolvere a motore, nel 1901, stava su un carro con i cavalli e si chiamava ___; con lei pulirono i tappeti di ___ prima dell'incoronazione del re.", risposteVere: ["Puffing Billy", "Westminster Abbey"], balleCasa: [["Big Mama", "Buckingham Palace"], ["Dusty Jack", "Windsor Castle"], ["Old Betsy", "la Torre di Londra"]], cat: "invenzioni" },
  { domanda: "Per ridurre il botto nei tunnel, il treno giapponese Shinkansen ha il muso copiato dal becco di un ___ e il pantografo dalle piume di un ___.", risposteVere: ["martin pescatore", "gufo"], balleCasa: [["pellicano", "falco"], ["picchio", "gabbiano"], ["tucano", "cigno"]], cat: "invenzioni" },
  { domanda: "Le valigie con le rotelle arrivarono solo nel 1970: Bernard Sadow ebbe l'idea in aeroporto guardando un operaio che spostava ___; la sua valigia si trascinava con ___.", risposteVere: ["una macchina su un carrello", "una cinghia"], balleCasa: [["un pianoforte su un carro", "un manico di scopa"], ["una cassa su dei rulli", "un bastone telescopico"], ["un frigorifero su una slitta", "una molla d'acciaio"]], cat: "invenzioni" },
  { domanda: "Il papà di SpongeBob, biologo marino, nel 1989 disegnò un fumetto sulle pozze di marea intitolato «___»; il nome SpongeBoy fu cambiato perché già usato per ___.", risposteVere: ["The Intertidal Zone", "uno straccio per pavimenti"], balleCasa: [["Tide Pool Tales", "una marca di dentifricio"], ["The Rock Pool Gang", "una marca di saponette"], ["Under the Waves", "una bambola di pezza"]], cat: "spettacolo" },
  { domanda: "Prima di dipingere in TV, Bob Ross arrivò al grado di ___ nell'aeronautica americana, in Alaska; la sua celebre permanente nacque per ___.", risposteVere: ["sergente maggiore", "risparmiare sul parrucchiere"], balleCasa: [["capitano", "nascondere una cicatrice"], ["tenente colonnello", "una scommessa persa"], ["caporale", "imitare un cantante"]], cat: "spettacolo" },
  { domanda: "Il rumore dei caccia TIE di Guerre Stellari è un mix tra un ___ e il suono di ___.", risposteVere: ["barrito di elefante", "un'auto sull'asfalto bagnato"], balleCasa: [["verso di balena", "un trattore nel fango"], ["ruggito di leone", "un treno in galleria"], ["raglio d'asino", "un frullatore in cucina"]], cat: "spettacolo" },
  { domanda: "Nelle prime idee di Toy Story, Woody era un antipatico pupazzo da ___ e Buzz Lightyear si chiamava ___.", risposteVere: ["ventriloquo", "Lunar Larry"], balleCasa: [["circo", "Space Sam"], ["vetrina", "Captain Cosmo"], ["luna park", "Star Steve"]], cat: "spettacolo" },
  { domanda: "In «Ritorno al futuro» Marty McFly fu interpretato all'inizio da ___; dopo circa un mese lo sostituirono con Michael J. Fox, che girava anche ___.", risposteVere: ["Eric Stoltz", "la serie TV Casa Keaton"], balleCasa: [["Tom Cruise", "la serie TV Happy Days"], ["Matthew Broderick", "la serie TV Dallas"], ["Rob Lowe", "la serie TV Miami Vice"]], cat: "spettacolo" },
  { domanda: "Il nome James Bond non l'ha inventato Ian Fleming: era quello di un vero ___ americano; quando quell'uomo se ne accorse, Fleming gli offrì di ___.", risposteVere: ["ornitologo", "usare il nome Ian Fleming"], balleCasa: [["entomologo", "scrivere il suo prossimo libro"], ["botanico", "fare un cameo nel film"], ["geologo", "chiedergli scusa in TV"]], cat: "spettacolo" },
  { domanda: "Prima di scegliere Dracula, lo scrittore Bram Stoker voleva che il suo romanzo si chiamasse ___ e il conte ___.", risposteVere: ["The Un-Dead", "Wampyr"], balleCasa: [["The Night Lord", "Orlok"], ["The Crimson Night", "Balthazar"], ["The Eternal Dark", "Kronstadt"]], cat: "spettacolo" },
  { domanda: "Nel 1976 un maiale gonfiabile di 12 metri, usato per la copertina di un disco dei Pink Floyd, si staccò e volò ___; lo ritrovarono ___.", risposteVere: ["tra gli aerei di Heathrow", "in una fattoria nel Kent"], balleCasa: [["sopra lo stadio di Wembley", "in un parco di Londra"], ["tra gli aerei di Gatwick", "su un tetto di Brighton"], ["sopra la città di Oxford", "in un campo da golf"]], cat: "spettacolo" },
  { domanda: "Nel 1975 la casa discografica dei Queen trovava «Bohemian Rhapsody» troppo lunga, ma il DJ ___ la mise in onda ___ in due giorni.", risposteVere: ["Kenny Everett", "14 volte"], balleCasa: [["Tony Blackburn", "3 volte"], ["John Peel", "60 volte"], ["Noel Edmonds", "30 volte"]], cat: "spettacolo" },
  { domanda: "Rita Levi-Montalcini, futura premio Nobel, nel 1940 cominciò le sue ricerche in un laboratorio che si era fatta ___, studiando ___.", risposteVere: ["nella camera da letto", "embrioni di pollo"], balleCasa: [["nella cantina", "cuccioli di topo"], ["in una soffitta", "embrioni di rana"], ["nel garage", "uova di tartaruga"]], cat: "italia" },
  { domanda: "Per dimostrare che le ulcere vengono da un batterio, nel 1984 il medico Barry Marshall ne bevve un ___ pieno di batteri; dopo tre giorni la moglie notò ___.", risposteVere: ["brodo", "il suo alito cattivo"], balleCasa: [["frullato", "che russava più forte"], ["caffè", "che parlava nel sonno"], ["succo di frutta", "che era pallidissimo"]], cat: "scienza" },
  { domanda: "Nell'anno 897, a Roma, papa Stefano VI fece processare ___; a rispondere alle accuse al suo posto fu ___.", risposteVere: ["il cadavere del papa Formoso", "un giovane diacono"], balleCasa: [["il cadavere di un re barbaro", "un notaio con la barba finta"], ["la statua di un imperatore", "un pappagallo ammaestrato"], ["lo scheletro di un vescovo", "un giovane sacrestano"]], cat: "storia" },
  { domanda: "Nel 1270, a Viterbo, i cardinali discutevano da un anno e mezzo senza scegliere il papa: gli abitanti allora ___; alla fine fu eletto ___.", risposteVere: ["tolsero il tetto del palazzo", "uno che non era ancora prete"], balleCasa: [["spensero tutte le luci", "un frate di novant'anni"], ["portarono via tutti i mobili", "un contadino senza istruzione"], ["suonarono le campane di notte", "un re straniero in visita"]], cat: "storia" },
  { domanda: "Nel 1859, in un'isola vicino al Canada, americani e inglesi rischiarono una guerra per colpa di ___; a decidere chi aveva ragione fu poi ___.", risposteVere: ["un maiale che mangiava patate", "l'imperatore di Germania"], balleCasa: [["una mucca entrata in un orto", "il re del Belgio"], ["un'oca che rubava il grano", "lo zar di Russia"], ["una pecora fuggita dal recinto", "il papa Pio IX"]], cat: "storia" },
  { domanda: "L'imperatore Augusto aveva una gran paura dei temporali: per protezione portava sempre con sé ___, e al primo tuono correva a nascondersi ___.", risposteVere: ["un pezzo di pelle di foca", "in una stanza sotterranea"], balleCasa: [["un osso di cavallo", "dentro una grande botte"], ["una lamina di piombo", "sotto il suo letto"], ["una zampa di gatto", "nel fondo dei bagni imperiali"]], cat: "storia" },
  { domanda: "Nel 476 il re Odoacre non uccise l'ultimo imperatore romano d'Occidente, Romolo Augustolo, perché era ___; lo mandò in una villa dove oggi sorge ___.", risposteVere: ["ancora giovane e molto bello", "Castel dell'Ovo, a Napoli"], balleCasa: [["il suo figlioccio preferito", "il Maschio Angioino, a Napoli"], ["amico d'infanzia di sua moglie", "il porto di Pozzuoli"], ["molto simile a suo padre", "il Duomo di Capua"]], cat: "storia" },
  { domanda: "Più di 2.300 anni fa, ai Giochi di Olimpia, le donne sposate non potevano assistere: Callipatira si travestì da ___; scoperta, fu perdonata perché ___.", risposteVere: ["allenatore", "era figlia e madre di campioni"], balleCasa: [["venditore di fichi", "aveva portato un bue in dono"], ["suonatore di flauto", "era la sorella di un re"], ["portatore d'acqua", "il suo discorso fece ridere"]], cat: "storia" },
  { domanda: "Per rimettere in ordine il calendario, nel 46 a.C. Giulio Cesare fece durare quell'anno ___ giorni; per i calcoli si fece aiutare dall'astronomo ___.", risposteVere: ["445", "Sosigene di Alessandria"], balleCasa: [["380", "Demetrio di Rodi"], ["410", "Callia di Siracusa"], ["520", "Nabu di Babilonia"]], cat: "storia" },
  { domanda: "Il 23 maggio 1618, a Praga, dei nobili buttarono da una finestra alta circa venti metri ___; sopravvissero tutti e a uno l'imperatore diede il titolo di ___.", risposteVere: ["due reggenti e un segretario", "barone di «Alta Caduta»"], balleCasa: [["tre ambasciatori stranieri", "conte della Finestra Aperta"], ["il sindaco e due consiglieri", "conte di Bella Vista"], ["un vescovo e due soldati", "duca di Cielo Basso"]], cat: "storia" },
  { domanda: "Nel 1661, più di due anni dopo la sua morte, il corpo di Oliver Cromwell fu ___ e la testa messa su una picca; nel 1960 la testa fu sepolta ___.", risposteVere: ["dissepolto e impiccato", "in segreto, in un'università"], balleCasa: [["bruciato sulla piazza", "sotto un ponte sul Tamigi"], ["portato in processione", "in un giardino di Londra"], ["chiuso in una gabbia di ferro", "dentro un museo di Oxford"]], cat: "storia" },
  { domanda: "Nel 1522 la Victoria, finito il primo giro del mondo, toccò Capo Verde: i marinai scoprirono ___; la comandava ___, perché Magellano era morto nelle Filippine.", risposteVere: ["di aver perso un giorno", "Juan Sebastián Elcano"], balleCasa: [["di aver guadagnato un'ora", "il pilota Martín de Ayala"], ["che i calendari erano cambiati", "il capitano Gonzalo de Vigo"], ["di non conoscere più la lingua", "l'hidalgo Pedro de Salcedo"]], cat: "storia" },
  { domanda: "Guerra dei Pasticcini, 1838: la Francia attaccò il Messico per un pasticciere che voleva ___ pesos per una bottega da meno di mille; la gamba persa da Santa Anna ebbe ___.", risposteVere: ["60.000", "un funerale con onori militari"], balleCasa: [["6 milioni", "una statua di bronzo"], ["300.000", "un posto nel museo militare"], ["2.000", "una scatola d'argento"]], cat: "storia" },
  { domanda: "Nel 1816, anno senza estate, Byron e gli amici, chiusi in casa dalla pioggia, gareggiarono a scrivere storie di paura: nacquero Frankenstein e ___, del dottor ___.", risposteVere: ["Il Vampiro", "John Polidori"], balleCasa: [["La Mummia", "Edward Lawley"], ["Il Lupo del Lago", "Thomas Hartley"], ["La Strega di Ginevra", "Henry Wickham"]], cat: "storia" },
  { domanda: "Nel 1514 il re del Portogallo regalò a papa Leone X l'elefante Annone: spaventato dal rumore durante una sfilata, scaricò ___; quando morì, gli fu dedicato ___.", risposteVere: ["il poeta che aveva in groppa", "un affresco, oggi perduto"], balleCasa: [["il cardinale che lo guidava", "una statua d'argento"], ["un cavaliere in armatura", "una medaglia d'oro"], ["il suo domatore portoghese", "una cappella a suo nome"]], cat: "italia" },
  { domanda: "Il 14 luglio 1902 il campanile di San Marco, a Venezia, crollò da solo: l'unica vittima fu ___, e delle cinque campane si salvò solo ___.", risposteVere: ["il gatto del custode", "la più grande, la Marangona"], balleCasa: [["un guardiano notturno", "la più piccola di tutte"], ["il cane del sagrestano", "quella suonata a mezzogiorno"], ["un vecchio piccione", "la campana dei dogi"]], cat: "italia" },
  { domanda: "Nel gennaio 1996 il teatro La Fenice di Venezia fu distrutto da un incendio: lo appiccarono ___, per ___.", risposteVere: ["due elettricisti cugini", "evitare multe per i ritardi"], balleCasa: [["due fratelli falegnami", "far saltare uno spettacolo"], ["due vecchi macchinisti", "nascondere dei furti"], ["due pittori di scena", "farsi pagare di più"]], cat: "italia" },
  { domanda: "Nel 1796 i soldati di Napoleone usarono il refettorio con il Cenacolo di Leonardo come ___; nel 1943 una bomba lo colpì, ma il dipinto si salvò grazie a ___.", risposteVere: ["stalla e armeria", "sacchi di sabbia"], balleCasa: [["teatro e palestra", "una grande tenda di velluto"], ["forno e lavanderia", "una lastra di vetro blindato"], ["scuola e biblioteca", "una nebbia fitta quella notte"]], cat: "italia" },
  { domanda: "Nella spedizione dei Mille di Garibaldi, nel 1860, c'era una sola donna, Rosalia Montmasson, chiamata dai compagni ___; era la moglie di ___, che diventò primo ministro.", risposteVere: ["l'Angelo di Calatafimi", "Francesco Crispi"], balleCasa: [["la Regina di Marsala", "Ettore Falcone"], ["la Madonna dei Mille", "Pietro Ravaschieri"], ["la Garibaldina d'Oro", "Luigi Santorelli"]], cat: "italia" },
  { domanda: "Quando fu trovato Ötzi, la mummia di 5.300 anni, una misura ufficiale stabilì che il corpo era ___; il suo ultimo pasto includeva carne di ___.", risposteVere: ["92,5 metri dentro l'Italia", "stambecco"], balleCasa: [["40 metri dentro l'Austria", "marmotta"], ["esattamente sul confine", "lepre di montagna"], ["3 chilometri dal confine", "pernice bianca"]], cat: "italia" },
  { domanda: "Nel novembre 1860, dopo aver conquistato il Sud Italia, Garibaldi rifiutò ogni premio e salpò per Caprera con un sacco di legumi, qualche pacco di ___ e una balla di ___.", risposteVere: ["caffè e zucchero", "merluzzo secco"], balleCasa: [["sale e tabacco", "lana grezza"], ["pasta e olio", "tabacco in foglie"], ["farina e candele", "camicie rosse"]], cat: "italia" },
  { domanda: "Nel 1499 i soldati francesi entrati a Milano usarono il gigantesco cavallo di argilla di Leonardo come ___; il bronzo per fonderlo era già stato dato via per fare ___.", risposteVere: ["bersaglio per gli arcieri", "dei cannoni"], balleCasa: [["legna da ardere", "campane per il Duomo"], ["stalla per i cavalli", "armature per i soldati"], ["segnale per le navi", "ponti sul Naviglio"]], cat: "italia" },
  { domanda: "Nel 1610 Galileo scoprì quattro lune di Giove e le chiamò ___; i nomi di oggi (Io, Europa, Ganimede, Callisto) li propose un altro astronomo, ___.", risposteVere: ["Astri Medicei", "il tedesco Simon Marius"], balleCasa: [["Stelle di Firenze", "il danese Jens Madsen"], ["Pianeti di Pisa", "il francese Louis Verdon"], ["Quattro Sorelle", "l'inglese John Pembrey"]], cat: "scienza" },
  { domanda: "Nel 1967 la Svezia passò di colpo alla guida a destra (il «Dagen H»): la canzone del concorso TV si chiamava ___ e il simbolo «H» fu stampato anche su ___.", risposteVere: ["«Tieniti a destra, Svensson»", "mutande e cartoni del latte"], balleCasa: [["«Svensson, guida piano»", "sacchetti del pane e bandiere"], ["«Tutti a destra, ragazzi!»", "tazze da tè e berretti"], ["«La strada è di tutti»", "biglietti del tram e sciarpe"]], cat: "mondo" },
  { domanda: "A Castrillo de Murcia, in Spagna, per il Corpus Domini degli uomini vestiti da diavolo, i Colacho, saltano sopra ___; in mano tengono ___.", risposteVere: ["neonati sdraiati su materassi", "fruste e nacchere giganti"], balleCasa: [["fuochi accesi in strada", "forconi e campanacci"], ["tori di cartapesta", "spade di legno e lanterne"], ["lunghe file di botti", "ventagli e trombette"]], cat: "mondo" },
  { domanda: "In Perù, sul fiume Apurímac, c'è un ponte sospeso di origine inca, fatto soltanto di ___; ogni anno, a giugno, ___.", risposteVere: ["erba intrecciata", "quattro comunità lo rifanno"], balleCasa: [["canne di bambù", "lo rifanno i soldati"], ["pelle di lama cucita", "lo rinnovano gli archeologi"], ["fili di rame antico", "lo ritessono i monaci"]], cat: "mondo" },
  { domanda: "Franco vietò la Tomatina, la battaglia di pomodori di Buñol; nel 1957 gli abitanti protestarono con ___ e oggi, finita la battaglia, a pulire le strade aiuta ___.", risposteVere: ["un finto funerale del pomodoro", "l'acido dei pomodori"], balleCasa: [["uno sciopero dei contadini", "la sabbia dei fiumi"], ["una marcia con le pentole", "l'aceto dei ristoranti"], ["una cena in piazza per tutti", "il sale sparso dai vigili"]], cat: "mondo" },
  { domanda: "Ogni Martedì Grasso, a Olney, in Inghilterra, le donne corrono per circa 380 metri ___; dal 1950 la loro corsa è una sfida con una cittadina americana, ___.", risposteVere: ["con una frittella in padella", "Liberal, nel Kansas"], balleCasa: [["con un uovo in un cucchiaio", "Paris, nel Texas"], ["con una candela accesa", "Salem, nel Missouri"], ["con una brocca sulla testa", "Dover, nel Delaware"]], cat: "mondo" },
  { domanda: "In Svezia, a Pasqua, i bambini si travestono da ___ e vanno di casa in casa a chiedere dolci; a volte in cambio regalano ___.", risposteVere: ["streghe", "biglietti fatti a mano"], balleCasa: [["pirati", "uno spettacolo di burattini"], ["fantasmi", "monetine di cioccolato"], ["troll", "piccoli giochi di legno"]], cat: "mondo" },
  { domanda: "Nel 1923 la famosa scritta di Hollywood diceva «HOLLYWOODLAND» ed era la pubblicità di ___; doveva restare in piedi soltanto ___.", risposteVere: ["un quartiere residenziale", "un anno e mezzo"], balleCasa: [["un cinema all'aperto", "una settimana"], ["una marca di sigari", "tre mesi"], ["una fabbrica di pellicole", "cinque anni"]], cat: "spettacolo" },
  { domanda: "La principessa Zelda del videogioco del 1986 prende il nome da una donna americana vera, ___; il creatore Shigeru Miyamoto si ispirò a ciò che esplorava da bambino: ___.", risposteVere: ["Zelda Fitzgerald, scrittrice", "boschi, campi e grotte"], balleCasa: [["Zelda Pickford, attrice", "palazzi e castelli abbandonati"], ["Zelda Moore, cantante", "stazioni e vecchi treni"], ["Zelda Hale, pilota", "fiumi e miniere di carbone"]], cat: "spettacolo" },
  { domanda: "Hello Kitty ha una biografia ufficiale: si chiama Kitty White, vive in un sobborgo di ___ e la sua altezza ufficiale è di ___.", risposteVere: ["Londra", "cinque mele"], balleCasa: [["Tokyo", "tre palle di riso"], ["New York", "sei fragole"], ["Parigi", "sette pesche"]], cat: "invenzioni" },
  { domanda: "Nel 1917 il cane Stubby, trovato in un'università, fu portato di nascosto in guerra da un soldato; scoperto da un ufficiale, Stubby ___; morto nel 1926, oggi si trova ___.", risposteVere: ["gli fece il saluto militare", "impagliato, in un museo"], balleCasa: [["gli leccò la mano", "sotto un albero di New Haven"], ["abbaiò tre volte", "sepolto con le sue medaglie"], ["si mise a ballare", "in un cimitero per cani eroi"]], cat: "animali" },
  { domanda: "La pizza Hawaiana, con prosciutto e ananas, non è nata alle Hawaii: la inventò nel 1962 un ristoratore ___, in una cittadina ___.", risposteVere: ["greco di nome Sam Panopoulos", "del Canada, a Chatham"], balleCasa: [["italiano di nome Gino Moretti", "della Florida, a Tampa"], ["tedesco di nome Hans Vogel", "dell'Australia, a Perth"], ["inglese di nome Tom Harley", "della Scozia, a Dundee"]], cat: "invenzioni" },
  { domanda: "L'orsa vera che ispirò Winnie the Pooh fu comprata nel 1914 per 20 dollari da un veterinario canadese ___; il nome Pooh Christopher Robin lo prese da ___.", risposteVere: ["in una stazione ferroviaria", "un cigno visto in vacanza"], balleCasa: [["in un circo ambulante", "un pappagallo di famiglia"], ["a un mercato di Winnipeg", "una bambola di pezza"], ["su una nave in porto", "il cane del giardiniere"]], cat: "animali" },
  { domanda: "Il logo della Nike, il «baffo», fu disegnato nel 1971 dalla studentessa Carolyn Davidson, pagata ___; nel 1983 l'azienda le regalò ___.", risposteVere: ["35 dollari", "un anello d'oro e delle azioni"], balleCasa: [["500 dollari", "un orologio con il baffo"], ["una scatola di scarpe", "una macchina sportiva"], ["10 dollari", "un viaggio in Giappone"]], cat: "invenzioni" },
  // 1 dic 2026: notizie nuove, ognuna controllata su internet (fonte accanto).
  // fonte: https://en.wikipedia.org/wiki/Play-Doh · https://www.smithsonianmag.com/innovation/accidental-invention-play-doh-180973527/
  { domanda: "La pasta da modellare Play-Doh all'inizio era un prodotto per pulire ___ dalla fuliggine; a trasformarla in un gioco fu l'idea di ___.", risposteVere: ["la carta da parati", "una maestra d'asilo"], balleCasa: [["i vetri delle finestre", "un pasticciere"], ["i camini di casa", "un dentista"], ["le tende di velluto", "un ferroviere"]], cat: "invenzioni" },
  // fonte: https://en.wikipedia.org/wiki/Slinky · https://www.pbs.org/wgbh/americanexperience/features/slinky
  { domanda: "La molla giocattolo Slinky nacque nel 1943 quando a un ingegnere della marina cadde ___; il nome lo trovò sua moglie ___.", risposteVere: ["una molla da uno scaffale", "sfogliando il dizionario"], balleCasa: [["una catena da un tavolo", "leggendo un giornale"], ["un orologio dalla tasca", "ascoltando la radio"], ["una bobina dal camion", "guardando un film"]], cat: "invenzioni" },
  // fonte: https://en.wikipedia.org/wiki/Lizzie_Magie · https://www.history.com/news/monopoly-game-inventor-elizabeth-magie
  { domanda: "Il Monopoly deriva da un gioco brevettato nel 1904 da ___, che voleva mostrare ___.", risposteVere: ["una donna, Lizzie Magie", "i guai di chi vive d'affitti"], balleCasa: [["un banchiere di Boston", "come diventare ricchi"], ["un maestro di Chicago", "come si gioca in borsa"], ["un ferroviere inglese", "come si costruisce una città"]], cat: "invenzioni" },
  // fonte: https://www.gamberorosso.it/notizie/storie/storia-nutella/ · https://www.agi.it/cronaca/ferrero_nutella-5077631/news/2019-03-02/
  { domanda: "Nel 1946, ad Alba, la nonna della Nutella si chiamava ___ ed era ___, perché il cacao costava troppo e c'erano soprattutto nocciole.", risposteVere: ["Giandujot", "un panetto da tagliare a fette"], balleCasa: [["Cioccolatina", "una polvere da sciogliere"], ["Crema Alba", "una bibita da bere calda"], ["Nocciolina", "una caramella da succhiare"]], cat: "italia" },
  // fonte: https://www.space.com/16688-what-does-space-smell-like.html · https://www.nbcnews.com/news/amp/wbna48265519
  { domanda: "Gli astronauti raccontano che, tornando dalle passeggiate spaziali, le tute sanno di ___ e di ___.", risposteVere: ["bistecca bruciata", "fumi di saldatura"], balleCasa: [["pane appena sfornato", "gomma bagnata"], ["menta piperita", "polvere di gesso"], ["lavanda", "benzina"]], cat: "scienza" },
  // fonte: https://en.wikipedia.org/wiki/Apollo_insurance_covers · https://www.npr.org/sections/money/2012/08/30/160267398/what-the-apollo-astronauts-did-for-life-insurance
  { domanda: "Nessuno voleva assicurare la vita agli astronauti dell'Apollo 11: così prima di partire firmarono ___, da far vendere alle famiglie ___.", risposteVere: ["centinaia di buste", "se non fossero tornati"], balleCasa: [["le loro tute di riserva", "dopo dieci anni"], ["un libro di ricordi", "in un'asta di beneficenza"], ["mille cartoline della Luna", "a ogni compleanno"]], cat: "scienza" },
  // fonte: https://en.wikipedia.org/wiki/Samsung · https://www.britannica.com/money/Samsung-Electronics
  { domanda: "Samsung nacque nel 1938 in Corea come piccola ditta che vendeva ___ e ___.", risposteVere: ["pesce essiccato", "spaghetti"], balleCasa: [["radio a valvole", "biciclette"], ["stoffe di seta", "tè verde"], ["orologi da tasca", "lampadine"]], cat: "invenzioni" },
  // fonte: https://en.wikipedia.org/wiki/Ruth_Graves_Wakefield · https://www.history.com/news/history-chocolate-chip-cookie-toll-house
  { domanda: "I biscotti con le gocce di cioccolato li inventò Ruth Wakefield, che gestiva ___; cedette la ricetta a Nestlé in cambio di ___.", risposteVere: ["una locanda", "cioccolato gratis a vita"], balleCasa: [["una scuola di cucina", "una casa al mare"], ["un panificio", "un'auto nuova"], ["una mensa di fabbrica", "mille dollari al mese"]], cat: "invenzioni" },
  // fonte: https://en.wikipedia.org/wiki/Chewbacca · https://www.denverartmuseum.org/en/blog/how-george-lucas-dog-inspired-chewbacca
  { domanda: "Chewbacca di Guerre Stellari nacque guardando ___ seduto in macchina; lo stesso nome, Indiana, fu poi dato ___.", risposteVere: ["il cane di George Lucas", "a Indiana Jones"], balleCasa: [["un orso dello zoo", "a un pianeta di Star Wars"], ["il gatto di un attore", "a una nave spaziale"], ["un peluche di sua figlia", "a un robot"]], cat: "spettacolo" },
  // fonte: https://en.wikipedia.org/wiki/Big_Ben · https://www.britannica.com/topic/Big-Ben-clock-London
  { domanda: "L'orologio del Big Ben si mette a punto appoggiando sul pendolo ___: ognuna lo fa andare più svelto di ___ al giorno.", risposteVere: ["vecchie monetine da un penny", "quasi mezzo secondo"], balleCasa: [["sacchetti di sabbia", "un minuto"], ["gocce di olio", "dieci secondi"], ["piccoli pesi di piombo", "un secondo intero"]], cat: "mondo" },
  // fonte: https://www.npr.org/2019/09/13/760666490/crows-are-they-scary-or-just-scary-smart · https://www.audubon.org/magazine/march-april-2016/bird-brainiacs-american-crow
  { domanda: "All'Università di Washington chi catturava i corvi indossava ___; per anni, chiunque passasse con quella faccia veniva ___ dai corvi.", risposteVere: ["una maschera da uomo primitivo", "sgridato e inseguito"], balleCasa: [["un cappello da cowboy", "seguito fino a casa"], ["occhiali da sole rossi", "salutato con un verso"], ["una sciarpa a righe", "derubato del pranzo"]], cat: "animali" },
  // fonte: https://www.scientificamerican.com/article/why-venus-spins-the-wrong/ · https://www.universetoday.com/articles/retrograte-rotation-of-venus
  { domanda: "Venere gira così piano che un suo giro su se stessa dura più di ___; e siccome gira al contrario, lassù il Sole sorge a ___.", risposteVere: ["un anno intero di Venere", "ovest"], balleCasa: [["un secolo terrestre", "nord"], ["mille giorni terrestri", "mezzanotte"], ["la vita di una tartaruga", "sud"]], cat: "scienza" },
  // fonte: https://www.nokia.com/about-us/newsroom/media-resources/media-library/nokia-history/ · https://finland.fi/business-innovation/nokias-tradition-of-adaptability/
  { domanda: "Prima dei telefonini, Nokia nacque nel 1865 come ___ e per decenni fu famosa in Finlandia per ___.", risposteVere: ["una cartiera", "gli stivali di gomma"], balleCasa: [["una fabbrica di sci", "le slitte da neve"], ["un negozio di orologi", "le sveglie a carica"], ["una birreria", "i cappotti di lana"]], cat: "invenzioni" },
  // fonte: https://en.wikipedia.org/wiki/Corradino_D%27Ascanio · https://www.pirelli.com/global/en-ww/road/75-years-old-the-vespa-an-italian-icon-that-conquered-the-world
  { domanda: "La Vespa la progettò Corradino D'Ascanio, che fino ad allora costruiva ___ e che ___.", risposteVere: ["elicotteri", "detestava le motociclette"], balleCasa: [["biciclette da corsa", "non sapeva guidare"], ["navi da crociera", "amava solo le auto"], ["trattori", "aveva paura della velocità"]], cat: "italia" },
  // fonte: https://en.wikipedia.org/wiki/Paul_the_Octopus · https://www.npr.org/2010/07/07/128365836/the-german-soccer-teams-octopus-oracle
  { domanda: "Ai Mondiali del 2010 il polpo Paul indovinò tutte le partite della Germania: sceglieva ___, ognuna con ___.", risposteVere: ["una cozza in una scatola", "la bandiera di una squadra"], balleCasa: [["un pallone in una vasca", "il nome di un giocatore"], ["un pesce in un secchio", "il colore della maglia"], ["una conchiglia sul fondo", "lo stemma della squadra"]], cat: "animali" },
  // fonte: https://en.wikipedia.org/wiki/Codex_Leicester · https://www.theartnewspaper.com/2017/11/30/bill-gates-to-send-his-leonardo-manuscript-to-the-uffizi
  { domanda: "Nel 1994 un quaderno di appunti di ___ fu comprato all'asta per oltre 30 milioni di dollari da ___.", risposteVere: ["Leonardo da Vinci", "Bill Gates"], balleCasa: [["Albert Einstein", "Steven Spielberg"], ["Galileo Galilei", "la regina Elisabetta"], ["Michelangelo", "Michael Jackson"]], cat: "storia" },
  // fonte: https://en.wikipedia.org/wiki/Great_Canadian_Maple_Syrup_Heist · https://www.thecanadianencyclopedia.ca/en/article/great-canadian-maple-syrup-heist
  { domanda: "In Canada esiste una riserva strategica di ___; nel 2012 dei ladri ne rubarono migliaia di tonnellate, riempiendo i barili vuoti ___.", risposteVere: ["sciroppo d'acero", "d'acqua"], balleCasa: [["salmone affumicato", "di ghiaccio"], ["legna da ardere", "di sassi"], ["pellicce di castoro", "di segatura"]], cat: "mondo" },
  // fonte: https://www.britannica.com/technology/gondola-boat · https://imagesofvenice.com/the-gondolas-of-venice/
  { domanda: "Le gondole di Venezia sono tutte ___ per una legge del 1562 contro il lusso; e non sono simmetriche: hanno ___.", risposteVere: ["nere", "un fianco più largo dell'altro"], balleCasa: [["lunghe uguali", "la prua più alta della poppa"], ["senza dorature", "due remi di misure diverse"], ["di legno di quercia", "il fondo piatto da un lato"]], cat: "italia" },
  // fonte: https://en.wikipedia.org/wiki/Pez · https://www.smithsonianmag.com/innovation/how-pez-evolved-from-anti-smoking-tool-to-beloved-collectors-item-180976545/
  { domanda: "Le caramelle PEZ nacquero a Vienna nel 1927 per aiutare a ___; il nome viene dalla parola tedesca per ___.", risposteVere: ["smettere di fumare", "menta piperita"], balleCasa: [["studiare di più", "zucchero"], ["dormire meglio", "tasca"], ["non mangiarsi le unghie", "dolcetto"]], cat: "invenzioni" },
  // fonte: https://www.nps.gov/thrb/learn/historyculture/storyofteddybear.htm · https://en.wikipedia.org/wiki/Morris_Michtom
  { domanda: "Il primo orsacchiotto «Teddy» porta il nome di ___, che a caccia si era rifiutato di ___.", risposteVere: ["un presidente americano", "sparare a un orso legato"], balleCasa: [["un re inglese", "mangiare carne d'orso"], ["un pugile famoso", "combattere contro un orso"], ["un domatore del circo", "frustare un orso"]], cat: "invenzioni" },
  // fonte: https://en.wikipedia.org/wiki/Twister_(game) · https://www.history.com/news/how-johnny-carson-saved-twister
  { domanda: "Il gioco Twister all'inizio si chiamava ___; non lo comprava nessuno finché ___.", risposteVere: ["Pretzel, come il salatino", "un presentatore ci giocò in TV"], balleCasa: [["Spaghetti", "lo regalarono a Natale"], ["Nodo", "lo vietarono nelle scuole"], ["Ginnastica", "lo provò un calciatore"]], cat: "invenzioni" },
  // fonte: https://en.wikipedia.org/wiki/Nescaf%C3%A9 · https://www.nescafe.com/gb/about-us/
  { domanda: "Il caffè solubile Nescafé nacque nel 1938 perché ___ aveva troppo caffè ___.", risposteVere: ["il Brasile", "che non riusciva a vendere"], balleCasa: [["l'esercito svizzero", "da portare in montagna"], ["la regina d'Inghilterra", "che le andava a male"], ["l'Italia", "da bere in treno"]], cat: "invenzioni" },
  // fonte: https://en.wikipedia.org/wiki/Frank_Zamboni · https://www.smithsonianmag.com/innovation/history-zamboni-revolutionized-fun-ice-180983068/
  { domanda: "La macchina che rifà il ghiaccio delle piste da pattinaggio la inventò Frank Zamboni, figlio di ___, che prima ___.", risposteVere: ["emigrati italiani", "aveva una fabbrica di ghiaccio"], balleCasa: [["un campione di hockey", "vendeva gelati"], ["un pilota d'aereo", "riparava trattori"], ["un pattinatore russo", "costruiva slitte"]], cat: "invenzioni" },
  // fonte: https://en.wikipedia.org/wiki/Kit_Kats_in_Japan · https://japanhouse.illinois.edu/education/insights/kitkat
  { domanda: "In Giappone, prima degli esami, agli studenti si regala ___, perché il suo nome suona come ___.", risposteVere: ["un Kit Kat", "«vincerai di sicuro»"], balleCasa: [["una mela rossa", "«testa fresca»"], ["un pennarello", "«scrivi bene»"], ["una gomma da cancellare", "«niente errori»"]], cat: "mondo" },
  // fonte: https://www.npr.org/2015/09/18/441530790/how-the-desperate-norwegian-salmon-industry-created-a-sushi-staple · https://en.wikipedia.org/wiki/Bj%C3%B8rn_E._Olsen
  { domanda: "Il sushi col salmone crudo lo hanno fatto conoscere in Giappone, negli anni '80, ___; prima lì il salmone si mangiava ___.", risposteVere: ["i norvegesi", "solo cotto o affumicato"], balleCasa: [["gli americani", "solo in scatola"], ["i cuochi francesi", "solo dai pescatori"], ["gli italiani", "solo nella zuppa"]], cat: "mondo" },
  // fonte: https://en.wikipedia.org/wiki/Fortune_cookie · https://www.smithsonianmag.com/arts-culture/cracking-open-the-history-of-fortune-cookies-28538557/
  { domanda: "I biscotti della fortuna dei ristoranti cinesi d'America hanno un antenato in ___; in Cina, invece, ___.", risposteVere: ["Giappone, a Kyoto", "quasi nessuno li conosce"], balleCasa: [["Italia, a Venezia", "si regalano ai matrimoni"], ["Corea, a Seul", "sono vietati"], ["India, a Bombay", "si mangiano a Capodanno"]], cat: "mondo" },
  // fonte: https://en.wikipedia.org/wiki/Silly_Putty · https://www.sciencehistory.org/stories/magazine/a-successful-failure/
  { domanda: "La pasta che rimbalza Silly Putty nacque durante la guerra come ___; diventò un giocattolo venduto dentro ___.", risposteVere: ["gomma finta per l'esercito", "uova di plastica"], balleCasa: [["colla per gli aerei", "barattoli di marmellata"], ["cibo per i soldati", "scatole di fiammiferi"], ["tappo per le navi", "lattine di birra"]], cat: "invenzioni" },
  // fonte: https://en.wikipedia.org/wiki/Jeans · https://www.merriam-webster.com/dictionary/denim
  { domanda: "La parola «jeans» viene dal nome francese di ___, e «denim» vuol dire tessuto ___.", risposteVere: ["Genova", "di Nîmes, in Francia"], balleCasa: [["Ginevra", "dei minatori"], ["Gent", "da lavoro"], ["Jena", "blu scuro"]], cat: "italia" },
  // fonte: https://www.livescience.com/axolotl-facts.html · https://www.nationalgeographic.com/health/article/axolotl-regrow-limbs-retinoic-acid-human-medicine
  { domanda: "L'axolotl, una salamandra del Messico, sa far ricrescere ___; e il suo nome viene da ___.", risposteVere: ["le zampe e pezzi di cuore", "un dio degli Aztechi"], balleCasa: [["la coda e i denti", "un vulcano"], ["gli occhi e le pinne", "un lago"], ["la pelle e le unghie", "un re dei Maya"]], cat: "animali" },
  // fonte: https://vcahospitals.com/resources/lifestyle/true-or-false-dog-and-cat-nose-prints-are-as-unique-as-a-fingerprint · https://pmc.ncbi.nlm.nih.gov/articles/PMC8697952
  { domanda: "Il ___ di ogni cane è unico come le nostre impronte digitali; in Canada, fino agli anni '90, si usava per ___.", risposteVere: ["disegno del naso", "registrare i cani di razza"], balleCasa: [["colore della lingua", "le gare di bellezza"], ["verso dell'abbaio", "entrare nei negozi"], ["disegno dei polpastrelli", "il passaporto"]], cat: "animali" },
  // fonte: https://en.wikipedia.org/wiki/Mr._Potato_Head · https://www.pbs.org/wgbh/americanexperience/features/mr-potato-head
  { domanda: "Mister Potato, nel 1952, fu il primo giocattolo con ___; e all'inizio nella scatola non c'era la patata: ___.", risposteVere: ["la pubblicità in TV", "si usava una patata vera"], balleCasa: [["le pile dentro", "si comprava a parte"], ["un nome inglese", "era di legno dipinto"], ["un cartone animato", "si usava una mela"]], cat: "invenzioni" },
  // fonte: https://www.thecanadianencyclopedia.ca/en/article/trivial-pursuit · https://en.wikipedia.org/wiki/Trivial_Pursuit
  { domanda: "Trivial Pursuit lo inventarono nel 1979 due ___ canadesi, che ci pensarono mentre ___.", risposteVere: ["giornalisti", "giocavano a Scarabeo"], balleCasa: [["professori", "correggevano i compiti"], ["poliziotti", "aspettavano un ladro"], ["baristi", "guardavano un quiz in TV"]], cat: "invenzioni" },
  // fonte: https://collections.vam.ac.uk/item/O27368 · https://en.wikipedia.org/wiki/Jenga
  { domanda: "La torre di legno Jenga la inventò una donna cresciuta in ___; il nome viene da una parola swahili che vuol dire ___.", risposteVere: ["Africa", "costruire"], balleCasa: [["Svezia", "cadere"], ["Giappone", "pazienza"], ["Canada", "torre"]], cat: "invenzioni" },
  // fonte: https://en.wikipedia.org/wiki/Merle_Robbins · https://www.museumofplay.org/toys/uno/
  { domanda: "Il gioco di carte UNO lo inventò nel 1971 ___ dell'Ohio, per smettere di ___.", risposteVere: ["un barbiere", "litigare sulle regole"], balleCasa: [["un postino", "annoiarsi la sera"], ["un maestro", "giocare d'azzardo"], ["un pompiere", "aspettare gli allarmi"]], cat: "invenzioni" },
  // fonte: https://en.wikipedia.org/wiki/Anthony_E._Pratt · https://www.history.com/news/clue-game-origin-wwii
  { domanda: "Cluedo lo inventò ___ inglese, per passare il tempo durante ___ della guerra.", risposteVere: ["un musicista", "i coprifuoco e gli oscuramenti"], balleCasa: [["un poliziotto", "i turni di guardia"], ["un cuoco", "i razionamenti del cibo"], ["un maestro", "le scuole chiuse"]], cat: "invenzioni" },
  // fonte: https://en.wikipedia.org/wiki/Pedro_Flores_(inventor) · https://www.britannica.com/topic/yo-yo
  { domanda: "Il nome «yo-yo» viene da ___, e la prima fabbrica di yo-yo in America la aprì nel 1928 ___.", risposteVere: ["una lingua delle Filippine", "un immigrato filippino"], balleCasa: [["un verso del cane", "un orologiaio svizzero"], ["un saluto giapponese", "un clown del circo"], ["un ballo cubano", "un fabbro italiano"]], cat: "invenzioni" },
  // fonte: https://en.wikipedia.org/wiki/Andr%C3%A9_Cassagnes · https://www.history.com/articles/etch-a-sketch-toy-history
  { domanda: "La lavagnetta magica con le due manopole la inventò ___ e alla prima fiera dei giocattoli ___.", risposteVere: ["un elettricista francese", "non la volle nessuno"], balleCasa: [["un pittore olandese", "vinse il primo premio"], ["un ingegnere della NASA", "la vietarono ai bambini"], ["un maestro di disegno", "andò a ruba in un'ora"]], cat: "invenzioni" },
  // fonte: https://en.wikipedia.org/wiki/David_Prowse · https://www.cbc.ca/news/entertainment/david-prowse-darth-vader-actor-1.5821101
  { domanda: "Dentro il costume di Darth Vader c'era ___ inglese; la sua voce fu cambiata perché sul set, per il suo accento, lo chiamavano ___.", risposteVere: ["un culturista", "«Darth il contadino»"], balleCasa: [["un ballerino", "«Darth il postino»"], ["un pugile", "«Darth la nonna»"], ["un jockey", "«Darth il cuoco»"]], cat: "spettacolo" },
  // fonte: https://www.cbsnews.com/news/more-evidence-slaves-didnt-build-pyramids · https://www.harvardmagazine.com/2003/07/who-built-the-pyramids.html
  { domanda: "Le piramidi di Giza non le costruirono gli schiavi ma ___, che mangiavano pane e bevevano ___.", risposteVere: ["operai pagati", "birra"], balleCasa: [["prigionieri di guerra", "latte di capra"], ["soldati in castigo", "acqua del Nilo"], ["monaci del tempio", "vino di palma"]], cat: "storia" },
  // fonte: https://en.wikipedia.org/wiki/Garum · https://www.nationalgeographic.com/history/history-magazine/article/what-is-garum-rome-fish-sauce
  { domanda: "La salsa preferita degli antichi Romani, il garum, si faceva con ___ e sale, lasciati ___.", risposteVere: ["interiora di pesce", "fermentare al sole"], balleCasa: [["olive schiacciate", "seccare al vento"], ["uova di gallina", "in cantina un anno"], ["fichi e miele", "bollire tre giorni"]], cat: "storia" },
  // fonte: https://www.lucasfilm.com/news/history-in-objects-reel-2-dialog-2/ · https://en.wikipedia.org/wiki/R2-D2
  { domanda: "Il nome del robottino R2-D2 viene dalla scritta ___ su una bobina, che George Lucas sentì chiedere mentre ___.", risposteVere: ["«Rullo 2, Dialogo 2»", "montava un altro film"], balleCasa: [["una targa d'auto", "era fermo al semaforo"], ["un modello di aspirapolvere", "faceva le pulizie"], ["una formula di chimica", "era a scuola"]], cat: "spettacolo" },
  // fonte: https://soranews24.com/2018/05/03/shocking-news-star-pokemon-pikachus-design-isnt-based-on-a-mouse/ · https://en.wikipedia.org/wiki/Pikachu
  { domanda: "Secondo chi lo ha disegnato, Pikachu non nasce da un topo ma da ___; e la sua forma tonda da ___.", risposteVere: ["uno scoiattolo", "un dolcetto di riso"], balleCasa: [["un criceto", "una palla da tennis"], ["un gatto", "una nuvola"], ["un pulcino", "un limone"]], cat: "spettacolo" },
  // fonte: https://en.wikipedia.org/wiki/The_Smurfs · https://www.lambiek.net/artists/p/peyo.htm
  { domanda: "Il nome francese dei Puffi, «Schtroumpf», nacque a tavola: il loro autore non si ricordava la parola ___ e al suo posto disse ___.", risposteVere: ["sale", "un suono inventato"], balleCasa: [["forchetta", "il nome del suo cane"], ["pane", "una parola in tedesco"], ["vino", "il nome di sua moglie"]], cat: "spettacolo" },
  // fonte: https://en.wikipedia.org/wiki/Garfield_(character) · https://www.mentalfloss.com/entertainment/comics/20-things-you-might-not-know-about-garfield
  { domanda: "Il gatto Garfield porta il nome ___ del suo autore, e ama le lasagne perché ___.", risposteVere: ["del nonno", "le adora anche lui"], balleCasa: [["del primo gatto", "erano in offerta"], ["del vicino di casa", "glielo chiese un'azienda"], ["di una via", "sono arancioni come lui"]], cat: "spettacolo" },
  // fonte: https://en.wikipedia.org/wiki/Woodstock_(Peanuts) · https://www.history.com/news/9-things-you-might-not-know-about-peanuts
  { domanda: "Snoopy doveva chiamarsi ___, ma il nome era già preso; e il suo amico uccellino Woodstock prende il nome da ___.", risposteVere: ["Sniffy", "un famoso festival rock"], balleCasa: [["Spotty", "una marca di matite"], ["Biscuit", "un bosco inglese"], ["Rocky", "una città del Canada"]], cat: "spettacolo" },
  // fonte: https://www.britannica.com/biography/Herge · https://www.tintin.com/en/herge
  { domanda: "Hergé, il papà di Tintin, è un nome d'arte: è il suono ___ del suo vero nome, Georges Remi; prima aveva provato a firmarsi ___.", risposteVere: ["delle iniziali al contrario", "Jérémie"], balleCasa: [["del cognome della mamma", "Tintin"], ["di un paese del Belgio", "Remy"], ["del suo nome in fiammingo", "Georgette"]], cat: "spettacolo" },
  // fonte: https://en.wikipedia.org/wiki/Topolino · https://www.ilfattoquotidiano.it/2022/10/29/il-topolino-italiano-compie-90-anni-ecco-le-rocambolesche-avventure-delle-prime-uscite-in-edicola-come-quando-si-chiamo-topo-lino/6835320/
  { domanda: "Il primo giornalino italiano di Topolino uscì nel 1932 a ___; per un problema di diritti, per un po' si chiamò ___.", risposteVere: ["Firenze", "«Topo Lino»"], balleCasa: [["Milano", "«Topolone»"], ["Torino", "«Mickey»"], ["Roma", "«Topino»"]], cat: "italia" },
  // ---- 23 dic 2026: le Balle Finali nuove, controllate due volte ----
  // fonte: https://www.nbcnews.com/mach/science/watch-these-lab-rats-drive-tiny-cars-get-froot-loops-ncna1072031 · https://magazine.richmond.edu/article/-/25752
  { domanda: "In un'università americana dei ratti hanno imparato a guidare macchinine fatte con ___; come premio ricevevano ___.", risposteVere: ["un contenitore per alimenti", "cereali colorati"], balleCasa: [["una scarpa da ginnastica", "scaglie di parmigiano"], ["un telecomando rotto", "mini biscotti al cacao"], ["una lattina di fagioli", "noccioline salate"]], cat: "animali" },
  // fonte: https://www.npr.org/blogs/krulwich/2011/06/01/120587095/ants-that-count · https://www.snexplores.org/article/ants-stilts
  { domanda: "Per capire se le formiche del deserto contano i passi, degli scienziati ne hanno messe alcune su ___ fatti di ___.", risposteVere: ["trampoli", "setole di maiale"], balleCasa: [["pattini", "chicchi di riso"], ["zatteroni", "cera d'api"], ["tapis roulant", "capelli umani"]], cat: "animali" },
  // fonte: https://www.nature.com/articles/nature.2012.11635 · https://www.nationalgeographic.com/animals/article/121022-whales-voices-science-animals-humans-marine-mammals
  { domanda: "Un sommozzatore riemerse chiedendo chi gli avesse detto di ___: a parlare, imitando la voce umana, era stato ___.", risposteVere: ["uscire dall'acqua", "un beluga"], balleCasa: [["non toccare i pesci", "un tricheco"], ["fare più piano", "un delfino"], ["portare la cena", "un leone marino"]], cat: "animali" },
  // fonte: https://en.wikipedia.org/wiki/Hoover_(seal) · https://www.pbs.org/wgbh/nova/article/seals-mimic-speech
  { domanda: "Hoover, un cucciolo di ___ allevato da un pescatore, all'acquario di Boston stupiva tutti perché ___.", risposteVere: ["foca", "parlava in inglese"], balleCasa: [["lontra", "suonava il campanello"], ["tricheco", "russava a comando"], ["pinguino", "fischiava l'inno"]], cat: "animali" },
  // fonte: https://www.popsci.com/article/science/geophysicists-are-turning-peanut-butter-diamond-gemstones/ · https://www.mining.com/german-scientist-makes-diamonds-from-peanut-butter-51234/
  { domanda: "In Germania un geologo, per studiare l'interno della Terra, ha trasformato ___ in piccoli ___.", risposteVere: ["del burro di arachidi", "diamanti"], balleCasa: [["della crema di nocciole", "rubini"], ["del ketchup", "cristalli neri"], ["del latte di cocco", "smeraldi"]], cat: "scienza" },
  // fonte: https://www.guinnessworldrecords.com/world-records/114725-first-fine-for-littering-from-space · https://www.mentalfloss.com/article/70708/nasas-unpaid-400-littering-ticket-skylab-debris-australia
  { domanda: "Quando la stazione spaziale Skylab cadde in Australia, un comune multò la NASA per ___; a pagare, trent'anni dopo, fu ___.", risposteVere: ["aver sporcato", "un dj radiofonico"], balleCasa: [["eccesso di velocità", "una scolaresca"], ["disturbo della quiete", "un produttore di vino"], ["parcheggio abusivo", "un campione di surf"]], cat: "scienza" },
  // fonte: https://en.wikipedia.org/wiki/Cosmic_latte · https://science.nasa.gov/image-article/apod-2009-november-1-the-average-color-of-the-universe/
  { domanda: "Nel 2002 degli astronomi annunciarono che il colore medio dell'universo è il ___; poi si corressero: è un ___.", risposteVere: ["turchese", "beige caffellatte"], balleCasa: [["rosa", "grigio topo"], ["lilla", "giallo senape"], ["verde mela", "marrone cacao"]], cat: "scienza" },
  // fonte: https://www.nationalgeographic.com/science/article/discovering-my-microbiome-you-my-friend-are-a-wonderland · https://www.npr.org/2013/04/03/176145197/the-remarkable-biodiversity-of-belly-buttons
  { domanda: "Nell'___ di un giornalista americano è stato trovato un batterio noto solo nella terra del ___, dove lui non era mai stato.", risposteVere: ["ombelico", "Giappone"], balleCasa: [["orecchio", "Madagascar"], ["ascella", "Perù"], ["alluce", "Sahara"]], cat: "scienza" },
  // fonte: https://www.nationalgeographic.com/science/article/the-mantis-shrimp-has-the-worlds-fastest-punch · https://doi.org/10.1038/428819a
  { domanda: "La canocchia pavone tira pugni così veloci che l'acqua accanto ___ e può perfino fare ___.", risposteVere: ["si mette a bollire", "lampi di luce"], balleCasa: [["si ghiaccia", "piccoli arcobaleni"], ["diventa verde", "nuvole di fumo nero"], ["si divide in due", "rintocchi di campana"]], cat: "animali" },
  // fonte: https://news.ucsc.edu/2013/04/sea-lion-beat/ · https://www.nbcnews.com/science/weird-science/ronan-sea-lion-can-keep-beat-better-humans-rcna204136
  { domanda: "Ronan, una ___ della California, è famosa nella scienza perché tiene il tempo muovendo la testa a ritmo di ___.", risposteVere: ["leonessa marina", "disco music"], balleCasa: [["tartaruga", "reggae"], ["capra", "heavy metal"], ["gallina", "valzer"]], cat: "animali" },
  // fonte: https://www.nbcnews.com/science/science-news/marshmallow-toasting-bonobo-charms-internet-n82441 · https://www.upi.com/Top_News/US/2011/12/30/Chimp-starts-his-own-fires-and-cooks/52791325270368/
  { domanda: "Il bonobo Kanzi, cresciuto tra gli scienziati, ha imparato a ___ per prepararsi ___.", risposteVere: ["accendere un falò", "i marshmallow arrostiti"], balleCasa: [["usare il frullatore", "i frappè alla banana"], ["usare il microonde", "i popcorn al burro"], ["mungere le capre", "la ricotta fresca"]], cat: "animali" },
  // fonte: https://darwinproject.ac.uk/earthworms · https://news.harvard.edu/gazette/story/2011/12/worming-out-of-listening
  { domanda: "Per capire se ___ ci sentono, Charles Darwin provò a far suonare per loro ___.", risposteVere: ["i lombrichi", "il fagotto"], balleCasa: [["le lumache", "il violino"], ["i rospi", "la cornamusa"], ["le api", "l'armonica"]], cat: "scienza" },
  // fonte: https://en.wikipedia.org/wiki/James_Lovelock · https://blog.sciencemuseumgroup.org.uk/remembering-james-lovelock/
  { domanda: "Negli anni '50 lo scienziato James Lovelock congelava ___ e poi li risvegliava con ___.", risposteVere: ["dei criceti", "il microonde"], balleCasa: [["dei pesci rossi", "un phon"], ["dei pipistrelli", "la musica classica"], ["dei ranocchi", "un ferro da stiro"]], cat: "scienza" },
  // fonte: https://pmc.ncbi.nlm.nih.gov/articles/PMC4291908 · https://www.mcgill.ca/oss/node/11915
  { domanda: "Otto Loewi sognò un esperimento, ma al risveglio non riuscì a ___; per fortuna la notte dopo l'idea tornò e la provò con ___.", risposteVere: ["leggere i suoi appunti", "due cuori di rana"], balleCasa: [["trovare i suoi occhiali", "tre code di lucertola"], ["spegnere la sveglia", "due occhi di trota"], ["ritrovare le pantofole", "due zampe di rospo"]], cat: "scienza" },
  // fonte: https://www.universetoday.com/articles/flying-carpets-in-space-yes-folding-laundry-no · https://phys.org/news/2009-03-japan-astronaut-carpet-space-lab.html
  { domanda: "Sulla Stazione Spaziale un astronauta giapponese, su richiesta del pubblico, ha provato a volare su ___ e a ___.", risposteVere: ["un tappeto volante", "piegare il bucato"], balleCasa: [["una scopa", "stirare una camicia"], ["una tavola da surf", "friggere un uovo"], ["un cuscino", "giocare a bocce"]], cat: "scienza" },
  // fonte: https://airandspace.si.edu/stories/editorial/discoverys-first-mission-30-years-ago · https://ntrs.nasa.gov/api/citations/19900020594/downloads/19900020594.pdf
  { domanda: "Nel 1984 il braccio robotico dello Space Shuttle fu usato per staccare un ___ fatto di ___.", risposteVere: ["ghiacciolo", "pipì"], balleCasa: [["pupazzo", "schiuma da barba"], ["groviglio", "calzini"], ["nido", "carta igienica"]], cat: "scienza" },
  // fonte: https://www.mprnews.org/story/2014/12/19/astros-needed-a-wrench-nasa-e-mailed-one · https://physicstoday.aip.org/news/space-stations-3d-printer-fabricates-socket-wrench
  { domanda: "Quando sulla Stazione Spaziale a un astronauta serviva ___, la NASA gliela mandò ___.", risposteVere: ["una chiave a cricchetto", "via email"], balleCasa: [["una padella antiaderente", "con un razzo apposta"], ["una forchetta da dolce", "dentro una busta"], ["una spazzola per cani", "con un drone"]], cat: "scienza" },
  // fonte: https://www.nobelprize.org/prizes/physics/2010/speedread/ · https://www.graphene.manchester.ac.uk/about/history/
  { domanda: "Due scienziati da Nobel ottennero il grafene con ___, durante i loro esperimenti ___.", risposteVere: ["del nastro adesivo", "del venerdì sera"], balleCasa: [["del dentifricio", "di mezzanotte"], ["del burro fuso", "della pausa pranzo"], ["dello smalto", "della domenica mattina"]], cat: "scienza" },
  // fonte: https://www.themarginalian.org/2010/12/01/the-englishman-who-posted-himself-and-other-curious-objects/ · https://www.postcrossing.com/blog/2010/09/19/the-englishman-who-posted-himself-and-other-curious-objects
  { domanda: "All'inizio del Novecento l'inglese Reginald Bray, per mettere alla prova le Poste, spedì senza imballo ___ e perfino ___.", risposteVere: ["una rapa", "il teschio di un coniglio"], balleCasa: [["un cocomero", "la dentiera di uno zio"], ["un'aringa", "il remo di una barca"], ["una parrucca", "l'elmo di un pompiere"]], cat: "storia" },
  // fonte: https://blog.scienceandmediamuseum.org.uk/the-story-of-the-cottingley-fairies-shows-that-image-manipulation-is-nothing-new · https://psi-encyclopedia.spr.ac.uk/articles/cottingley-fairies/
  { domanda: "Nel 1920 il papà di Sherlock Holmes credette vere le foto di due ragazzine con ___: erano figure di cartone tenute su con ___.", risposteVere: ["delle fatine", "spilloni da cappello"], balleCasa: [["un fantasma", "fili da pesca"], ["un unicorno", "gomme da masticare"], ["dei marziani", "mollette da bucato"]], cat: "storia" },
  // fonte: https://en.wikipedia.org/wiki/Nat_Tate:_An_American_Artist_1928%E2%80%931960 · https://theartsdesk.com/node/76928
  { domanda: "Nel 1998 David Bowie diede una festa a New York per lanciare la biografia di un ___ che ___.", risposteVere: ["pittore", "non era mai esistito"], balleCasa: [["cuoco", "cucinava solo al buio"], ["poeta", "scriveva solo sui muri"], ["scultore", "lavorava solo col burro"]], cat: "storia" },
  // fonte: https://blog.library.si.edu/2013/08/great_moon_hoax_1835 · https://www.history.com/this-day-in-history/august-25/the-great-moon-hoax
  { domanda: "Nel 1835 un giornale di New York raccontò che sulla Luna un astronomo aveva visto ___ e ___.", risposteVere: ["uomini pipistrello", "castori a due zampe"], balleCasa: [["donne farfalla", "mucche con le ali"], ["nani di cristallo", "giraffe senza collo"], ["frati volanti", "maiali con la tromba"]], cat: "storia" },
  // fonte: https://www.olympedia.org/athletes/920613 · https://www.olympics.com/ioc/pierre-de-coubertin
  { domanda: "Il barone de Coubertin, papà delle Olimpiadi moderne, vinse l'oro nel 1912 nella gara di ___, iscrivendosi ___.", risposteVere: ["letteratura", "sotto falso nome"], balleCasa: [["scultura", "col nome del cane"], ["architettura", "vestito da donna"], ["pittura", "a gara già finita"]], cat: "storia" },
  // fonte: https://www.sardegnaturismo.it/it/sartiglia-emozioni-senza-tempo · https://www.unionesarda.it/bella-sardegna/ricorrenze/sa-sartiglia-riti-e-tradizioni-del-carnevale-oristanese-amunztfh
  { domanda: "Alla Sartiglia di Oristano il capocorsa viene vestito e mascherato sopra ___, e da quel momento non può più ___.", risposteVere: ["un tavolo", "toccare terra"], balleCasa: [["un balcone", "dire una parola"], ["un carretto", "togliersi i guanti"], ["una botte", "bere acqua"]], cat: "italia" },
  // fonte: https://www.italdesign.it/project/marille · https://museoomero.it/opere/marille/
  { domanda: "Nel 1983 il designer di automobili Giorgetto Giugiaro inventò un nuovo ___, ispirandosi alle ___ delle portiere.", risposteVere: ["formato di pasta", "guarnizioni"], balleCasa: [["gusto di gelato", "maniglie"], ["tipo di biscotto", "serrature"], ["cappello da donna", "cerniere"]], cat: "italia" },
  // fonte: https://spectrum.ieee.org/the-making-of-arduino · https://hackaday.com/2021/12/01/the-medieval-history-of-your-favourite-dev-board
  { domanda: "Arduino, la scheda elettronica nata in Italia e usata in tutto il mondo, prende il nome da ___ che a sua volta ricorda ___.", risposteVere: ["un bar di Ivrea", "un re medievale"], balleCasa: [["un cane di Torino", "un pittore famoso"], ["un treno di Biella", "un esploratore"], ["un cuoco di Aosta", "un santo eremita"]], cat: "italia" },
  // fonte: https://alessi.com/it/products/juicy-salif-studio-n-3-multiple · https://en.wikipedia.org/wiki/Juicy_Salif
  { domanda: "Philippe Starck ebbe l'idea del suo famoso spremiagrumi con le zampe lunghe mentre in Italia mangiava ___: il primo schizzo è su una ___.", risposteVere: ["calamari", "tovaglietta"], balleCasa: [["spaghetti", "scatola di fiammiferi"], ["polpette", "cartolina"], ["carciofi", "bolletta della luce"]], cat: "italia" },
  // fonte: https://en.wikipedia.org/wiki/Black_Day_(South_Korea) · https://www.sbs.com.au/news/article/singles-drown-sorrows-in-noodle-soup-for-annual-black-day/p97gmwgi7
  { domanda: "In Corea del Sud, ogni 14 aprile, c'è una ricorrenza in cui ___ si ritrovano a mangiare ___.", risposteVere: ["i single", "spaghetti neri"], balleCasa: [["i bocciati", "torte rosa"], ["i disoccupati", "riso blu"], ["i tifosi delusi", "uova verdi"]], cat: "mondo" },
  // fonte: https://en.wikipedia.org/wiki/Yule_cat · https://www.smithsonianmag.com/smart-news/each-christmas-icelands-yule-cat-takes-fashion-policing-extreme-180961420/
  { domanda: "Secondo il folclore islandese, a Natale un enorme ___ si mangia chi non ha ricevuto in regalo ___.", risposteVere: ["gatto", "un vestito nuovo"], balleCasa: [["troll", "una candela accesa"], ["merluzzo", "un libro"], ["caprone", "un paio di sci"]], cat: "mondo" },
  // fonte: https://en.wikipedia.org/wiki/The_Burryman · https://news.stv.tv/east-central/what-is-the-burryman-one-of-scotlands-most-intriguing-folk-traditions-explained
  { domanda: "In Scozia, a South Queensferry, un uomo coperto di ___ dalla testa ai piedi cammina per ore e beve whisky con ___.", risposteVere: ["lappole", "una cannuccia"], balleCasa: [["piume di gabbiano", "un imbuto"], ["muschio", "un cucchiaino"], ["ortiche", "una conchiglia"]], cat: "mondo" },
  // fonte: https://www.cbsnews.com/miami/news/hemingway-look-alikes-spoof-running-of-the-bulls-in-key-west · https://www.wlrn.org/arts-culture/2026-07-25/the-45th-annual-hemingway-days-festival-brings-wooden-bulls-and-hundreds-of-papas-to-key-west
  { domanda: "A Key West, in Florida, i sosia di ___ fanno la corsa dei tori come in Spagna, ma i loro tori hanno ___.", risposteVere: ["Hemingway", "le ruote"], balleCasa: [["Elvis", "il pannolone"], ["Babbo Natale", "le ciabatte"], ["Charlie Chaplin", "i baffi"]], cat: "mondo" },
  // fonte: https://www.amusingplanet.com/2010/06/unexpected-turn-of-events-at-guinea-pig.html · http://www.colorsmagazine.com/blog/article/beauty-is-the-beast
  { domanda: "In Perù, a Huacho, c'è un festival con la sfilata di moda dei ___, vestiti da ___.", risposteVere: ["porcellini d'India", "minatori"], balleCasa: [["tacchini", "toreri"], ["lama", "astronauti"], ["galli", "poliziotti"]], cat: "mondo" },
  // fonte: https://www.bremen.eu/legends-and-monuments · https://uwyo.pressbooks.pub/deutschimalltag3ch/?p=97
  { domanda: "A Brema e in altre città tedesche, l'uomo che compie 30 anni da scapolo deve ___ davanti a tutti, e la donna lucidare ___.", risposteVere: ["spazzare una scalinata", "le maniglie"], balleCasa: [["lavare una fontana", "le campane"], ["lucidare una statua", "i lampioni"], ["pelare un sacco di patate", "le biciclette"]], cat: "mondo" },
  // fonte: https://en.wikipedia.org/wiki/Bertha_Benz · https://www.dpma.de/english/our_office/publications/ingeniouswomen/berthabenz_1/index.html
  { domanda: "Nel 1888 Bertha Benz fece il primo lungo viaggio in auto: comprò il carburante in ___ e riparò un filo elettrico con ___.", risposteVere: ["una farmacia", "una giarrettiera"], balleCasa: [["una birreria", "un nastro da regalo"], ["una panetteria", "la mollica del pane"], ["una profumeria", "un calzino"]], cat: "storia" },
  // fonte: https://en.wikipedia.org/wiki/Frederic_Tudor · https://www.nationalgeographic.com/culture/article/frederic-tudor-king-ice
  { domanda: "Nell'Ottocento il mercante di Boston Frederic Tudor faceva arrivare via nave fino in India ___, stivato in mezzo alla ___.", risposteVere: ["del ghiaccio", "segatura"], balleCasa: [["del burro", "lana di pecora"], ["del cioccolato", "sabbia bagnata"], ["del gelato", "carta di giornale"]], cat: "storia" },
  // fonte: https://en.wikipedia.org/wiki/Satoshi_Tajiri · https://time.com/archive/6951818/the-ultimate-game-freak
  { domanda: "I Pokémon sono nati da un uomo che da bambino collezionava ___ e che, da grande, li immaginò camminare avanti e indietro dentro ___.", risposteVere: ["insetti", "il cavo del Game Boy"], balleCasa: [["francobolli", "una vecchia TV"], ["sassolini", "il tubo dell'acqua"], ["tappi", "il filo del telefono"]], cat: "spettacolo" },
  // fonte: https://en.wikipedia.org/wiki/1913_Tour_de_France · https://www.welovecycling.com/wide/2020/09/10/eugene-christophe-broken-fork-at-the-1913-tour/
  { domanda: "Al Tour de France del 1913 un corridore si riparò la bici da solo in un'officina, ma fu punito perché ___ lo aveva aiutato ___.", risposteVere: ["un bambino di sette anni", "azionando il mantice"], balleCasa: [["un gendarme in pausa", "reggendogli la ruota"], ["la moglie del fabbro", "passandogli il martello"], ["un turista inglese", "prestandogli le pinze"]], cat: "spettacolo" },
  // fonte: https://en.wikipedia.org/wiki/Godzilla · https://www.slashfilm.com/1099719/godzillas-terrifying-name-might-have-had-a-not-so-terrifying-origin
  { domanda: "Il nome giapponese di Godzilla, «Gojira», è un misto delle parole giapponesi che vogliono dire ___ e ___.", risposteVere: ["gorilla", "balena"], balleCasa: [["drago", "terremoto"], ["lucertola", "tuono"], ["tigre", "vulcano"]], cat: "spettacolo" },
  // fonte: https://en.wikipedia.org/wiki/Topo_Gigio · https://www.edsullivan.com/?p=3071
  { domanda: "Negli anni Sessanta ___ era ospite fisso di un famoso show della TV americana e salutava chiedendo al presentatore ___.", risposteVere: ["il nostro Topo Gigio", "un bacio della buonanotte"], balleCasa: [["il nostro Calimero", "una fetta di torta"], ["il nostro Provolino", "di cantare in coro"], ["il nostro Mago Zurlì", "le chiavi di casa"]], cat: "spettacolo" },
  // fonte: https://en.wikipedia.org/wiki/Ben_Burtt · https://nerdist.com/article/star-wars-blasters-sound-effect-origin-ben-burtt/
  { domanda: "Il «piu piu» delle pistole laser di Guerre Stellari nacque colpendo con un attrezzo ___ che teneva ferma ___.", risposteVere: ["un cavo d'acciaio", "un'antenna radio"], balleCasa: [["una molla", "una vecchia altalena"], ["una catena", "una nave in porto"], ["una fune", "una tenda da circo"]], cat: "spettacolo" },
  // fonte: https://bfi.org.uk/interviews/psycho-shower-scene-alfred-hitchcock · https://www.history.com/articles/psycho-shower-scene-hitchcock-tricks-fooled-censors
  { domanda: "Per le coltellate nella doccia di «Psycho» il rumore si fece pugnalando un ___ e una grossa ___.", risposteVere: ["melone", "bistecca"], balleCasa: [["cavolo", "mortadella"], ["cuscino", "anguilla"], ["ananas", "forma di pane"]], cat: "spettacolo" },
  // fonte: https://www.acmi.net.au/stories-and-ideas/the-strangest-foley-sounds-in-cinema/ · https://mixmag.net/feature/sound-effects-engineers-techniques-sound-movies-star-wars-dune-jurassic-park-et
  { domanda: "In «E.T.» il rumore dell'alieno che si muove fu creato in studio usando ___ e ___.", risposteVere: ["gelatina", "fegato confezionato"], balleCasa: [["panna montata", "polpo surgelato"], ["polenta calda", "cozze aperte"], ["mozzarella", "trippa avanzata"]], cat: "spettacolo" },
  // fonte: https://californiaherps.com/films/snakefilms/IndianaJonesAndTheRaidersLostArk.html · https://moviefone.com/news/raiders-of-the-lost-ark-indiana-jones-facts
  { domanda: "Nella fossa dei serpenti del primo film di Indiana Jones, in mezzo a quelli veri c'erano ___ e pezzi di ___.", risposteVere: ["lucertole senza zampe", "tubo di gomma"], balleCasa: [["anguille del mercato", "corda dipinta"], ["lombrichi giganti", "vecchie cinture"], ["salamandre nere", "liquirizia"]], cat: "spettacolo" },
  // fonte: https://en.wikipedia.org/wiki/John_Boyd_Dunlop · https://www.dpma.de/en/explore/milestones/inventions-that-made-history/dunlops-pneumatic-tyre
  { domanda: "A rilanciare le gomme gonfiabili fu un ___ scozzese che voleva far stare più comodo suo figlio sul ___.", risposteVere: ["veterinario", "triciclo"], balleCasa: [["dentista", "carretto"], ["fornaio", "monopattino"], ["farmacista", "passeggino"]], cat: "invenzioni" },
  // fonte: https://en.wikipedia.org/wiki/John_Joseph_Merlin · https://www.nationalgeographic.com/history/history-magazine/article/roller-skating-revolution-swept-world-1800s
  { domanda: "Nel Settecento l'inventore dei pattini a rotelle li provò a una festa suonando ___ e finì contro ___.", risposteVere: ["il violino", "un grande specchio"], balleCasa: [["la cornamusa", "una torta nuziale"], ["il flauto", "un lampadario"], ["la tromba", "il re d'Inghilterra"]], cat: "invenzioni" },
  // fonte: https://airandspace.si.edu/collection-objects/propeller-fixed-pitch-jacuzzi-bros-co/nasm_A19711208000 · https://en.wikipedia.org/wiki/Jacuzzi
  { domanda: "Prima delle vasche idromassaggio, i fratelli Jacuzzi, italiani in America, costruivano ___ e ___.", risposteVere: ["eliche per aerei", "pompe per i campi"], balleCasa: [["pedali per bici", "torchi per il vino"], ["ali per alianti", "forni per il pane"], ["motori per barche", "trebbiatrici"]], cat: "invenzioni" },
  // fonte: https://us.peugeot-saveurs.com/en_us/inspiration/history/ · https://peugeot.com.au/brand/about-us/diversification.html
  { domanda: "Prima di fare automobili, la Peugeot produceva ___ e anche le ___ per le gonne delle signore.", risposteVere: ["macinacaffè", "gabbie d'acciaio"], balleCasa: [["campanacci", "cerniere di ottone"], ["forbici", "fibbie d'argento"], ["orologi a cucù", "stecche di legno"]], cat: "invenzioni" },
  // fonte: https://www.nbcnews.com/business/business-news/hasbro-trademarks-play-doh-s-scent-sweet-slightly-musky-n875606 · https://www.cbsnews.com/news/hasbro-trademarks-play-dohs-distinctive-sweet-slightly-musky-scent
  { domanda: "Il profumo del Play-Doh è un marchio registrato: sa di ___ con un tocco di ___ e di pasta salata.", risposteVere: ["vaniglia", "ciliegia"], balleCasa: [["cannella", "limone"], ["mandorla", "fragola"], ["cocco", "banana"]], cat: "invenzioni" },
  // fonte: https://en.wikipedia.org/wiki/Comic_Sans · https://en.wikipedia.org/wiki/Vincent_Connare
  { domanda: "Il Comic Sans nacque perché il suo autore vide ___ di un programma Microsoft che parlava col serissimo carattere ___.", risposteVere: ["un cane a fumetti", "Times New Roman"], balleCasa: [["un mago animato", "Garamond"], ["un pappagallo animato", "Old English"], ["un pagliaccio digitale", "Courier New"]], cat: "invenzioni" },
  // fonte: https://pratt.duke.edu/news/glassfrogs-hide-red-blood-cells-their-liver-become-transparent/ · https://www.npr.org/2022/12/26/1145523973/glassfrog-hides-its-blood-glass-frogs
  { domanda: "Le rane di vetro, per diventare quasi invisibili mentre dormono, nascondono ___ dentro ___.", risposteVere: ["quasi tutti i globuli rossi", "il fegato"], balleCasa: [["quasi tutte le ossa", "la pancia"], ["il cuore intero", "la schiena"], ["tutti i loro colori", "la lingua"]], cat: "animali" },
  // fonte: https://pmc.ncbi.nlm.nih.gov/articles/PMC6525594 · https://4vultures.org/?p=36016
  { domanda: "Il gipeto, un grande avvoltoio, ama fare il bagno in ___ per farsi venire ___.", risposteVere: ["fango pieno di ferro", "il petto arancione"], balleCasa: [["cenere ancora calda", "le ali blu"], ["succo di mirtilli", "la testa viola"], ["pozze di acqua salata", "una cresta bianca"]], cat: "animali" },
  // fonte: https://www.audubon.org/magazine/what-would-screech-owl-want-blind-snake · https://www.marfapublicradio.org/show/nature-notes/2015-09-10/a-curious-commensalism-the-screech-owl-and-the-texas-blindsnake
  { domanda: "Alcuni gufi americani portano nel nido ___ ancora vivi, che ai pulcini fanno da ___.", risposteVere: ["serpentelli ciechi", "addetti alle pulizie"], balleCasa: [["topolini appena nati", "baby sitter"], ["lombrichi giganti", "stufette"], ["piccoli ricci", "guardie del corpo"]], cat: "animali" },
  // fonte: https://blogs.nasa.gov/letters/2012/04/03/post_1333471169633 · https://www.space.com/15280-space-zucchini-orbit-astronaut-pettit.html
  { domanda: "Sulla Stazione Spaziale l'astronauta Don Pettit tenne un diario fingendosi ___ che aveva per compagni ___.", risposteVere: ["una zucchina", "un broccolo e un girasole"], balleCasa: [["un calzino", "una penna e un cucchiaio"], ["un moscerino", "due gocce d'acqua"], ["un pomodoro", "una patata e un cactus"]], cat: "scienza" },
  // fonte: https://en.wikipedia.org/wiki/Oxford_Electric_Bell · https://archwww.physics.ox.ac.uk/history/Exhibit1.html
  { domanda: "A Oxford c'è ___ che va avanti quasi senza soste dal 1840: le sue misteriose pile sono ricoperte di ___.", risposteVere: ["un campanello elettrico", "zolfo"], balleCasa: [["un orologio a cucù", "cera d'api"], ["un carillon a molla", "catrame"], ["un trenino elettrico", "piombo fuso"]], cat: "scienza" },
  // fonte: https://www.dutchnews.nl/2017/03/dead-animals-with-a-story/ · https://www.museum.nl/en/natuurhistorisch-museum-rotterdam/showpiece/botsing-tussen-mens-en-dier
  { domanda: "Nel 2016 ___ mandò in tilt il più grande acceleratore di particelle del mondo; in un museo olandese è in mostra insieme a ___.", risposteVere: ["una faina", "un riccio finito nel gelato"], balleCasa: [["una talpa", "un topo finito nel formaggio"], ["una civetta", "un rospo finito nella birra"], ["una cicogna", "un gufo finito nel camino"]], cat: "animali" },
  // fonte: https://audubon.org/news/attention-scorpions-dont-mess-murderous-cannibalistic-mouse · https://www.science.org/doi/abs/10.1126/science.1236451
  { domanda: "Nei deserti americani c'è un topolino che caccia gli scorpioni: prima di uccidere ___, e il loro veleno per lui fa da ___.", risposteVere: ["ulula come un lupo", "antidolorifico"], balleCasa: [["fa le flessioni", "caffè"], ["batte le zampe", "sonnifero"], ["gonfia le guance", "digestivo"]], cat: "animali" },
  // fonte: https://www.nationalgeographic.com/science/article/this-caterpillar-builds-a-protective-hat-from-old-heads · https://peerj.com/articles/1714
  { domanda: "Un bruco australiano a ogni muta si tiene ___ sopra quella nuova: per questo è soprannominato il bruco ___.", risposteVere: ["la vecchia testa", "Cappellaio Matto"], balleCasa: [["la vecchia coda", "Unicorno"], ["la vecchia bocca", "Torre di Pisa"], ["la vecchia zampa", "Re Magio"]], cat: "animali" },
  // fonte: https://www.nottingham.ac.uk/news/pressreleases/2017/may/the-slither-of-tiny-feet-%e2%80%93-rare-'lefty'-snails-produce-offspring-following-public-appeal.aspx · https://www.cbc.ca/lite/story/1.4119647
  { domanda: "Per la lumaca Jeremy, col guscio ___, partì un appello mondiale per trovarle compagnia: i due candidati arrivati però ___.", risposteVere: ["avvolto al contrario", "si accoppiarono tra loro"], balleCasa: [["quasi trasparente", "si addormentarono subito"], ["a forma di cubo", "provarono a morderla"], ["di colore blu", "si ignorarono del tutto"]], cat: "animali" },
  // fonte: https://en.wikipedia.org/wiki/John_Bentinck,_5th_Duke_of_Portland · https://www.amusingplanet.com/2024/06/the-reclusive-john-bentinck-and-welbeck.html
  { domanda: "Il duca di Portland, ricchissimo e solitario, fece dipingere di ___ quasi tutte le stanze di casa e per i suoi dipendenti costruì ___.", risposteVere: ["rosa", "una pista di pattinaggio"], balleCasa: [["nero", "una sala da biliardo"], ["giallo canarino", "una finta spiaggia"], ["verde pisello", "un teatro di marionette"]], cat: "mondo" },
  // fonte: https://www.balarm.it/news/storto-e-minorto-come-i-mostri-della-sua-villa-storia-del-principe-brutto-di-palagonia-121575 · https://romeartlover.it/Bagheria.html
  { domanda: "A Bagheria il principe di Palagonia aveva sedie con ___ e, sotto la stoffa dei cuscini, gli ospiti potevano trovare ___.", risposteVere: ["le gambe disuguali", "delle spine"], balleCasa: [["tre braccioli", "delle trombette"], ["lo schienale storto", "delle uova sode"], ["le ruote nascoste", "dei campanelli"]], cat: "italia" },
  // fonte: https://www.ilpost.it/2023/02/21/carnevale-satriano-rumit/ · https://www.carnevalilucani.it/carnevale-satriano-di-lucania/
  { domanda: "A Carnevale, a Satriano di Lucania, uomini coperti da capo a piedi di ___ bussano in silenzio alle porte con un bastone che ha in cima ___.", risposteVere: ["edera", "un rametto che punge"], balleCasa: [["paglia", "un campanaccio di rame"], ["piume di gallina", "una salsiccia secca"], ["foglie di fico", "un guanto imbottito"]], cat: "italia" },
  // fonte: https://en.wikipedia.org/wiki/Giacomo_Casanova · https://en.wikipedia.org/wiki/Casanova%27s_Lottery
  { domanda: "In Francia Giacomo Casanova contribuì a far nascere ___ e passò i suoi ultimi anni in un castello della Boemia facendo ___.", risposteVere: ["la lotteria di Stato", "il bibliotecario"], balleCasa: [["la posta a cavallo", "il giardiniere"], ["la prima gelateria", "il cuoco"], ["il servizio di taxi", "l'orologiaio"]], cat: "italia" },
  // fonte: https://worldathletics.org/heritage/news/ugo-frigerio-italy-race-walk-olympics · https://en.wikipedia.org/wiki/Ugo_Frigerio
  { domanda: "Alle Olimpiadi del 1920 il marciatore italiano Ugo Frigerio, in piena gara, se la prese con ___ perché ___.", risposteVere: ["la banda dello stadio", "non teneva il tempo"], balleCasa: [["il re del Belgio", "si era addormentato"], ["un venditore di gelati", "lo superava in bici"], ["il fotografo ufficiale", "lo ritraeva male"]], cat: "italia" },
  // fonte: https://www.theawl.com/?p=69935 · https://www.themarginalian.org/2014/01/21/futurist-cookbook-marinetti/
  { domanda: "Nella cucina futurista un pollo si serviva farcito di ___, e un altro piatto si mangiava accarezzando con l'altra mano ___.", risposteVere: ["sfere d'acciaio", "della carta vetrata"], balleCasa: [["bulloni di ottone", "un gatto vivo"], ["tappi di sughero", "una spazzola dura"], ["biglie di vetro", "del ghiaccio secco"]], cat: "italia" },
  // fonte: https://en.wikipedia.org/wiki/Piero_Manzoni · https://pieromanzoni.org/pieromanzoni/biographies/33/?lang=en
  { domanda: "Nel 1960 l'artista Piero Manzoni firmò col pollice delle ___ e le fece mangiare al pubblico; poi mise in un prato un piedistallo ___ per esporre la Terra.", risposteVere: ["uova sode", "capovolto"], balleCasa: [["mele cotte", "gonfiabile"], ["fette di salame", "di ghiaccio"], ["polpette fritte", "a molle"]], cat: "italia" },
  // fonte: https://en.wikipedia.org/wiki/Giovanni_Battista_Belzoni · https://www.aramcoworld.com/articles/2018/egyptologys-pioneering-giant
  { domanda: "Il padovano Belzoni, prima di scoprire tombe egizie, a Londra faceva ___ a teatro, e in Egitto era andato per proporre ___.", risposteVere: ["l'uomo forzuto", "una macchina per l'acqua"], balleCasa: [["il mangiatore di spade", "un mulino a vento"], ["il prestigiatore", "dei fuochi d'artificio"], ["il ventriloquo", "una macchina del ghiaccio"]], cat: "italia" },
  // fonte: https://en.wikipedia.org/wiki/Luisa_Casati · https://italysegreta.com/it/luisa-casati-stampa/
  { domanda: "La marchesa Casati, milanese eccentrica, portava a spasso al guinzaglio ___ e come gioielli indossava ___.", risposteVere: ["due ghepardi", "serpenti vivi"], balleCasa: [["due pavoni", "lampadine accese"], ["un coccodrillo", "pesci secchi"], ["tre fenicotteri", "scarafaggi dorati"]], cat: "italia" },
  // fonte: https://magicoveneto.it/Cadore/Sappada/Carnevale-di-Sappada-i-Rollate.htm · http://www.borghibellifvg.it/it/i-borghi/sappada/le-tradizioni
  { domanda: "A Sappada il Rollate, maschera di Carnevale, porta pantaloni di una tela che un tempo serviva a ___, e gira con in mano ___.", risposteVere: ["coprire le mucche", "una scopa"], balleCasa: [["avvolgere i formaggi", "un mestolo"], ["fare le vele", "una canna da pesca"], ["foderare le botti", "un soffietto"]], cat: "italia" },
  // fonte: https://historynet.com/into-the-air/ · https://atlasobscura.com/articles/vincenzo-lunardi-hot-air-balloon-ride-london
  { domanda: "Nel 1784 il lucchese Lunardi, primo a volare in pallone in Inghilterra, portò a bordo ___ per guidarlo e, una volta in aria, si mangiò ___.", risposteVere: ["dei remi", "una coscia di pollo"], balleCasa: [["un timone", "un piatto di lasagne"], ["due grandi ventagli", "un gelato al limone"], ["un ombrello", "una forma di pecorino"]], cat: "italia" },
  // fonte: https://en.wikipedia.org/wiki/Princess_Caraboo · https://www.mentalfloss.com/history/mystery/mysterious-19th-century-princess-who-fooled-town-thinking-she-was-royalty
  { domanda: "Nel 1817 l'inglese Mary Baker si finse principessa di un'isola inventata, esibendosi con ___; anni dopo si guadagnava da vivere vendendo ___ agli ospedali.", risposteVere: ["arco e frecce", "sanguisughe"], balleCasa: [["un ventaglio di piume", "lumache"], ["un serpente finto", "ragnatele"], ["tamburo e flauto", "muschio"]], cat: "storia" },
  // fonte: https://en.wikipedia.org/wiki/John_Mytton · https://numberonelondon.net/2017/01/the-story-of-mad-jack-mytton/
  { domanda: "L'inglese John Mytton diede fuoco alla propria camicia per farsi passare ___, e aveva anche l'abitudine di stupire la gente cavalcando ___.", risposteVere: ["il singhiozzo", "un orso"], balleCasa: [["il raffreddore", "un maiale"], ["il sonno", "uno struzzo"], ["la sbornia", "un toro"]], cat: "storia" },
  // fonte: https://en.wikipedia.org/wiki/Lord_Berners · https://www.futilitycloset.com/2009/03/24/birds-of-a-feather/
  { domanda: "L'eccentrico Lord Berners tingeva di colori vivaci ___ della sua tenuta e ai suoi cani faceva indossare ___.", risposteVere: ["i piccioni", "collane di perle"], balleCasa: [["le pecore", "cravatte a farfalla"], ["le oche", "occhiali da sole"], ["i cigni", "cappelli a cilindro"]], cat: "mondo" },
  // fonte: https://www.rnz.co.nz/news/national/380525/man-vs-beast-in-the-whangamomona-presidential-race · https://www.pressreader.com/new-zealand/sunday-star-times/20210124/281848646263358
  { domanda: "A Whangamomona, paesino della Nuova Zelanda che si è proclamato repubblica, sono stati eletti presidenti anche ___ e ___.", risposteVere: ["una capra", "un barboncino"], balleCasa: [["una mucca", "un pappagallo"], ["una gallina", "un criceto"], ["un'alpaca", "un gatto rosso"]], cat: "mondo" },
  // fonte: https://thenextweb.com/news/airbnb-rent-an-entire-country-for-just-70000 · https://techcrunch.com/2011/04/14/airbnb-country
  { domanda: "Nel 2011 su Airbnb si poteva affittare, a 70.000 dollari a notte, ___, con tanto di ___ personalizzati.", risposteVere: ["il Liechtenstein", "cartelli stradali"], balleCasa: [["il Principato di Monaco", "francobolli"], ["l'Islanda", "semafori"], ["la città di Bruges", "tombini"]], cat: "mondo" },
  // fonte: https://en.wikipedia.org/wiki/Henley-on-Todd_Regatta · https://alicespringsnews.com.au/2012/08/19/missed-the-henley-battle-of-the-big-boats-watch-it-here/
  { domanda: "Ad Alice Springs, in Australia, la regata nel fiume in secca finisce con una battaglia tra pirati e ___ su camion, a colpi di ___.", risposteVere: ["vichinghi", "farina"], balleCasa: [["cowboy", "spaghetti"], ["antichi romani", "mango"], ["pinguini", "coriandoli"]], cat: "mondo" },
  // fonte: https://en.wikipedia.org/wiki/Et_le_soleil_s%27endormit_sur_l%27Adriatique · https://signal.sciencespo-lyon.fr/article/64608
  { domanda: "Nel 1910 a Parigi finì in una mostra d'arte, presa sul serio dai critici, una tela dipinta da ___ usando ___.", risposteVere: ["un asino", "la coda"], balleCasa: [["un pompiere", "l'idrante"], ["un maiale", "il muso"], ["un bimbo di 2 anni", "i piedi"]], cat: "storia" },
  // fonte: https://archive.org/download/mypetsdumas00dumauoft/mypetsdumas00dumauoft.pdf · https://www.mentalfloss.com/literature/authors/authors-who-owned-strange-pets
  { domanda: "Lo scrittore Alexandre Dumas teneva in casa un ___ di nome Diogene e delle scimmie, una delle quali si chiamava come un celebre ___.", risposteVere: ["avvoltoio", "traduttore"], balleCasa: [["pellicano", "macellaio"], ["tasso", "generale"], ["gufo", "pasticcere"]], cat: "storia" },
  // fonte: https://hoaxes.org/archive/permalink/pierre_brassau_monkey_artist · https://www.todayifoundout.com/index.php/2013/03/the-monkey-artist-hoax/
  { domanda: "Un pittore del 1964, lodato dai critici, amava mangiare ___; scoperto che era uno scimpanzé, un critico disse che i suoi quadri restavano ___.", risposteVere: ["il colore blu", "i migliori della mostra"], balleCasa: [["la cornice", "degni di un museo"], ["i pennelli", "i più moderni di tutti"], ["la tela", "profondi e commoventi"]], cat: "storia" },
  // fonte: https://www.sardegnacultura.it/en/articles/carnevale-di-bosa · https://idese.cultura.gov.it/en/place/carnival-of-bosa-karrasegare-osinku/
  { domanda: "A Bosa, il martedì di Carnevale, si gira in abiti da lutto piangendo per ___ e chiedendo alle donne ___.", risposteVere: ["un pupazzo senza braccia", "un goccio di latte"], balleCasa: [["un salame gigante", "un bacio sul naso"], ["una botte di vino vuota", "un pezzo di pane"], ["un gallo di paglia", "una calza spaiata"]], cat: "italia" },
  // fonte: https://www.espn.com/sportscentury/features/00194728.html · https://en.wikipedia.org/wiki/Jim_Thorpe
  { domanda: "Nel 1912 Jim Thorpe vinse decathlon e pentathlon alle Olimpiadi, ma anche un torneo universitario di ___. Tra i premi dei Giochi ebbe un trofeo a forma di ___.", risposteVere: ["ballo da sala", "nave vichinga"], balleCasa: [["scacchi", "testa di bisonte"], ["uncinetto", "scarpa alata"], ["canto lirico", "renna in corsa"]], cat: "spettacolo" },
  // fonte: https://en.wikipedia.org/wiki/Red_Special · https://hackaday.com/2017/06/13/the-red-special-brian-mays-handmade-guitar
  { domanda: "Brian May dei Queen costruì la sua chitarra con il padre, usando il legno di un vecchio ___ e, per la leva, delle molle ___.", risposteVere: ["camino", "da motocicletta"], balleCasa: [["pianoforte", "di un materasso"], ["armadio", "da orologio"], ["carretto", "di una carrozzina"]], cat: "spettacolo" },
  // fonte: https://kotaku.com/sonics-shoes-inspired-by-michael-jackson-5420201 · https://gonintendo.com/stories/114167-sonic-character-creator-japan-can-t-live-on-cartoon-style-games
  { domanda: "Il disegnatore di Sonic ha raccontato che per le scarpe del porcospino si ispirò agli stivali di ___ e ai colori di ___.", risposteVere: ["Michael Jackson", "Babbo Natale"], balleCasa: [["Elvis Presley", "Topolino"], ["David Bowie", "Superman"], ["Freddie Mercury", "Pinocchio"]], cat: "spettacolo" },
  // fonte: https://avclub.com/ridley-scott-got-elbow-deep-in-sheep-intestines-to-make-1833746628 · https://www.slashfilm.com/580505/stories-about-the-making-of-alien/
  { domanda: "Nell'uovo di «Alien» ciò che si muove sono ___: ad agitare il tutto, con i guanti di gomma, c'era ___.", risposteVere: ["interiora di pecora", "il regista"], balleCasa: [["calamari freschi", "l'attrice"], ["budini al limone", "il produttore"], ["lumache vive", "il truccatore"]], cat: "spettacolo" },
  // fonte: https://www.npr.org/2011/07/03/137558144/marlon-brandos-lost-musical-innovation · https://patents.google.com/patent/US6441286
  { domanda: "L'attore Marlon Brando ottenne dei brevetti per un sistema che accorda ___ con ___.", risposteVere: ["le congas", "una sola leva"], balleCasa: [["le arpe", "un pedale"], ["i violini", "una manovella"], ["le cornamuse", "un bottone"]], cat: "invenzioni" },
  // fonte: https://www.uspto.gov/learning-and-resources/journeys-innovation/mark-twain · https://www.smithsonianmag.com/smart-news/how-mark-twains-hatred-suspenders-drove-him-invent-180967577/
  { domanda: "Mark Twain detestava così tanto ___ che brevettò un rimpiazzo; molto più fortunata fu un'altra sua invenzione: ___.", risposteVere: ["le bretelle", "un album già incollato"], balleCasa: [["i bottoni", "un cuscino gonfiabile"], ["le cravatte", "una matita a due punte"], ["i calzini", "un ombrello tascabile"]], cat: "invenzioni" },
  // fonte: https://world.casio.com/corporate/history1/ · https://en.wikipedia.org/wiki/Casio
  { domanda: "Prima delle calcolatrici, i fratelli che fondarono la Casio ebbero successo con un ___ che permetteva di ___.", risposteVere: ["anello", "fumare fino in fondo"], balleCasa: [["ditale", "scrivere al buio"], ["bracciale", "contare gli spiccioli"], ["guanto", "mangiare senza sporcarsi"]], cat: "invenzioni" },
  // fonte: https://en.wikipedia.org/wiki/Tokuji_Hayakawa · https://global.sharp/100th/hayakawa/1915-1923
  { domanda: "Il fondatore della Sharp cominciò inventando una ___, e il nome della ditta viene da un'altra sua creazione: un ___.", risposteVere: ["fibbia senza buchi", "portamine"], balleCasa: [["molletta antivento", "rasoio"], ["stringa elastica", "temperino"], ["gruccia pieghevole", "apriscatole"]], cat: "invenzioni" },
  // fonte: https://news.yahoo.com/netflix-ta-dum-sound-almost-120045836.html · https://nerdist.com/article/netflix-ta-dum-almost-goat-bleat/
  { domanda: "Per il suo suono d'apertura, Netflix pensò anche al verso di una ___, poi scelse ___ battuto su un mobile.", risposteVere: ["capra", "un anello nuziale"], balleCasa: [["mucca", "un cucchiaio d'argento"], ["foca", "un sandalo di legno"], ["gallina", "un tappo di bottiglia"]], cat: "spettacolo" },
  // fonte: https://en.wikipedia.org/wiki/Sam_Lake · https://gameinformer.com/b/features/archive/2016/03/27/making-max-payne-how-hong-kong-kung-fu-and-family-photo-shoots-built-a-noir-thriller
  { domanda: "Nel videogioco «Max Payne» il protagonista ha la faccia del suo ___ e la cattiva ha quella di sua ___.", risposteVere: ["sceneggiatore", "mamma"], balleCasa: [["postino", "nonna"], ["compositore", "maestra"], ["benzinaio", "dentista"]], cat: "spettacolo" },
  // fonte: https://www.uspto.gov/learning-and-resources/journeys-innovation/historical-stories/perseverance-thy-name-bette · https://lemelson.mit.edu/resources/bette-graham
  { domanda: "La segretaria che inventò il bianchetto lo preparava nel ___ di casa, copiando il trucco di certi ___.", risposteVere: ["frullatore", "pittori di vetrine"], balleCasa: [["pentolino", "truccatori da circo"], ["macinacaffè", "pasticcieri francesi"], ["secchio", "restauratori di chiese"]], cat: "invenzioni" },
  // fonte: https://en.wikipedia.org/wiki/Equestrian_events_at_the_1956_Summer_Olympics · https://www.olympics.com/ioc/news/melbourne-1956-a-shared-olympic-games
  { domanda: "Nel 1956 le Olimpiadi erano a Melbourne, ma le gare di ___ si fecero cinque mesi prima in ___.", risposteVere: ["equitazione", "Svezia"], balleCasa: [["vela", "Grecia"], ["canottaggio", "Olanda"], ["ciclismo", "Francia"]], cat: "spettacolo" }
];

/* =========================================================
   GIOCO — "La Balla Colossale" (ispirato a Balderdash / Fibbage)
   Nello studio del game show (js/studio.js): su un telefono solo (ce lo si passa) oppure online. Niente bot.
   Ogni round sul maxischermo esce una notizia VERA ma incredibile, con un pezzo mancante.
   1. A turno ognuno, in segreto, scrive una BALLA credibile per completarla.
   2. Le balle e la risposta vera si mescolano (due balle uguali diventano una sola); se le risposte
      sono meno di 5 la "redazione" aggiunge qualche balla sua (balleCasa: chi ci casca non dà punti a nessuno).
   3. A turno ognuno vota in segreto quella che crede vera (la sua non la può votare).
   4. La rivelazione: +2 a chi trova la verità, +1 all'autore di una balla per ogni voto che prende.
      L'ultimo round vale doppio. A fine partita i premi: Re delle balle, Detective, Credulone, Balla d'oro.
   5. «😂 Che balla!» (regola dell'host, accesa di partenza): alla rivelazione chi vuole mette un 😂 alle balle che lo
      fanno ridere (non alla sua). La balla con più 😂 del round è la «Balla d'oro»: +1 a chi l'ha scritta.
   6. «👥 Parliamo di te» (regola dell'host: solo notizie / notizie e amici / solo amici): la domanda è su uno di voi
      («Il cibo che Luca non mangerebbe mai è…»). Lui scrive la VERITÀ, gli altri le balle; lui non vota e prende +1
      per ogni amico che trova la sua verità. Se non la scrive (online, tempo finito) si passa a una notizia.
   Le notizie sono in data/balla-domande.js: SG_BALLA = [{ domanda, rispostaVera, balleCasa: [..] }]
   e, in fondo allo stesso file, le domande sugli amici: SG_BALLA_AMICI = [{ domanda (con {nome}), balleCasa: [..] }].
   La domanda finisce con "..." (il pezzo mancante va in fondo) oppure ha "___" dove va il pezzo.
   ========================================================= */
(function () {
  "use strict";

  var ST = window.SGStudio;
  var MAX_BALLA = 50;   // caratteri al massimo per una balla (20 nov 2026, il proprietario: da 45 a 50)
  // i caratteri (mai corsivo né scritto a mano: si legge al volo): le risposte col carattere dell'app, chiaro e grosso;
  // il titolo della prima pagina con un carattere da giornale (Playfair Display, licenza SIL Open Font, dentro questo file)
  var TESTO = "'SG Testo','Plus Jakarta Sans',system-ui,sans-serif";
  var TITOLO = "'BC Titolo','Playfair Display',Georgia,'Times New Roman',serif";
  // «🔥 La Balla Finale»: l'ultima notizia ha due pezzi mancanti; una risposta sono i due pezzi attaccati con SEP
  var SEP = " ‖ ";

  // =========================================================
  //  LE REGOLE (senza grafica: serviranno uguali anche all'online)
  // =========================================================
  function mescola(a) { var b = a.slice(); for (var i = b.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), x = b[i]; b[i] = b[j]; b[j] = x; } return b; }
  // per confrontare due frasi: minuscole, senza accenti, punteggiatura, articoli e preposizioni (1.000 = 1000)
  function norm(s) {
    return String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/(\d)[.,](?=\d)/g, "$1").replace(/[^a-z0-9]+/g, " ")
      .replace(/\b(il|lo|la|i|gli|le|l|un|uno|una|del|dello|della|dell|dei|degli|delle|di|d|con|col)\b/g, " ").replace(/\s+/g, " ").trim();
  }
  // i numeri di una frase (in cifre o in lettere): se cambia un numero è un'altra risposta, mai "la verità"
  var NUMERI = { zero: 0, due: 2, tre: 3, quattro: 4, cinque: 5, sei: 6, sette: 7, otto: 8, nove: 9, dieci: 10, undici: 11, dodici: 12,
    tredici: 13, quattordici: 14, quindici: 15, sedici: 16, diciassette: 17, diciotto: 18, diciannove: 19, venti: 20, trenta: 30,
    quaranta: 40, cinquanta: 50, sessanta: 60, settanta: 70, ottanta: 80, novanta: 90, cento: 100, mille: 1000, mezzo: 0.5, mezza: 0.5,
    milione: 1e6, milioni: 1e6, miliardo: 1e9, miliardi: 1e9, primo: "1o", prima: "1o", secondo: "2o", terzo: "3o" };
  function numeri(n) { return n.split(" ").filter(function (w) { return /^\d+$/.test(w) || NUMERI[w] != null; }).map(function (w) { return /^\d+$/.test(w) ? String(+w) : String(NUMERI[w]); }).join(" "); }
  // la parola senza l'ultima vocale: "cubo" e "cubi", "verde" e "verdi" sono la stessa risposta
  function radice(n) { return n.split(" ").map(function (w) { return w.length > 3 ? w.replace(/[aeiou]$/, "") : w; }).join(" "); }
  function distanza(a, b) {   // quante lettere cambiare per passare da a a b
    var r = [], i, j;
    for (j = 0; j <= b.length; j++) r.push(j);
    for (i = 1; i <= a.length; i++) {
      var prec = r[0]; r[0] = i;
      for (j = 1; j <= b.length; j++) { var tmp = r[j]; r[j] = Math.min(r[j] + 1, r[j - 1] + 1, prec + (a[i - 1] === b[j - 1] ? 0 : 1)); prec = tmp; }
    }
    return r[b.length];
  }
  // la balla è (quasi) la risposta vera? (perdona un errore di battitura, al singolare o al plurale; i numeri devono essere uguali)
  function eLaVerita(balla, vera) {
    var a = norm(balla), b = norm(vera); if (!a) return false;
    if (a === b) return true;
    if (numeri(a) !== numeri(b)) return false;   // "39 minuti" non è "38 minuti"
    if (radice(a) === radice(b)) return true;
    var la = a.replace(/[0-9 ]/g, ""), lb = b.replace(/[0-9 ]/g, "");   // gli errori di battitura si contano solo sulle lettere
    return distanza(la, lb) <= (lb.length >= 12 ? 2 : lb.length >= 6 ? 1 : 0);
  }
  function pulisci(s) { return String(s || "").replace(/‖/g, "|").replace(/\s+/g, " ").trim().replace(/[.…]+$/, "").trim().slice(0, MAX_BALLA); }
  // la Balla Finale: i due pezzi di una risposta; pulita (vuota se manca un pezzo); è la verità solo se lo sono tutti e due i pezzi
  function dueDi(s) { var p = String(s || "").split("‖"); return [String(p[0] || "").trim(), p.slice(1).join(" ").trim()]; }
  function pulisciR(s, doppia) { if (!doppia) return pulisci(s); var p = dueDi(s).map(pulisci); return p[0] && p[1] ? p[0] + SEP + p[1] : ""; }
  function eLaVeritaR(b, vera, doppia) {
    if (!doppia) return eLaVerita(b, vera);
    var a = dueDi(b), v = dueDi(vera); return eLaVerita(a[0], v[0]) && eLaVerita(a[1], v[1]);
  }
  // come si legge una risposta (la Balla Finale: «primo pezzo / secondo pezzo»)
  function vis(s) { return String(s || "").split("‖").map(function (x) { return x.trim(); }).join(" / "); }
  // le scelte del round: la verità più le balle (quelle uguali diventano una sola, con tutti i loro autori), mescolate.
  // Se le risposte sono poche (pochi giocatori, chi non ha scritto, balle uguali) la redazione aggiunge le sue balle (casa: true)
  var MIN_SCELTE = 5;
  // (22 dic 2026) «Un gatto» scritto con la maiuscola si riconosceva subito fra le risposte: l'articolo davanti diventa minuscolo
  // per tutti (anche per la verità di «Parliamo di te»); se la notizia vuole un titolo («Il Gladiatore») non si tocca niente
  var ART = /^(?:(?:Il|Lo|La|I|Gli|Le|Un|Uno|Una|Del|Dello|Della|Dei|Degli|Delle|Di|Da|In|Con|Per|A|Al|Alla|Ai|Due|Tre)(?= )|(?:L|Un|Dell|All)(?=['’]))/;
  function minuscoli(s) { return String(s || "").split("‖").map(function (p) { return p.trim().replace(ART, function (x) { return x.toLowerCase(); }); }).join(SEP); }
  function preparaScelte(vera, balle, casa, doppia) {
    if (!(casa || []).some(function (c) { return String(c || "").split(/[‖,]/).some(function (p) { return ART.test(p.trim()); }); })) { vera = minuscoli(vera); balle = balle.map(function (b) { return b ? minuscoli(b) : b; }); }
    var scelte = [{ testo: vera, vera: true, autori: [] }];
    balle.forEach(function (b, i) {
      if (!b) return;
      var n = norm(b), gia = scelte.filter(function (x) { return !x.vera && norm(x.testo) === n; })[0];
      if (gia) gia.autori.push(i); else scelte.push({ testo: b, vera: false, autori: [i] });
    });
    mescola(casa || []).forEach(function (c) {
      c = pulisciR(c, doppia);
      if (!c || scelte.length >= MIN_SCELTE || eLaVeritaR(c, vera, doppia)) return;
      if (scelte.some(function (x) { return norm(x.testo) === norm(c); })) return;
      scelte.push({ testo: c, vera: false, autori: [], casa: true });
    });
    return mescola(scelte);
  }
  // 🙏 «Aiutami a mentire» (14 dic 2026, idea del proprietario: «farlo apparire giusto a uno, tipo all'ultimo»): solo a chi è
  // ultimo in classifica, dal secondo round; se gli ultimi sono più d'uno, a ognuno balle DIVERSE; se sono tutti pari, a
  // nessuno. Le balle sono quelle della redazione per quella notizia (2 a testa finché bastano, poi 1, poi niente tasto).
  // punti[i], ammessi[i] = può scrivere una balla (non è il protagonista di «Parliamo di te», non è uscito). → { i: [balle] }
  function pianoAiuti(punti, ammessi, casa, vera, doppia, giro) {
    var out = {}; if (!(giro >= 1)) return out;
    var ch = punti.map(function (_, i) { return i; }).filter(function (i) { return ammessi[i]; });
    if (ch.length < 2) return out;
    var min = Math.min.apply(null, ch.map(function (i) { return punti[i] || 0; }));
    var ult = ch.filter(function (i) { return (punti[i] || 0) === min; });
    if (ult.length === ch.length) return out;
    var pool = mescola((casa || []).filter(function (c) { var p = pulisciR(c, doppia); return p && !(vera && eLaVeritaR(p, vera, doppia)); }));
    mescola(ult).forEach(function (i) { if (pool.length) out[i] = pool.splice(0, Math.min(2, pool.length)); });
    return out;
  }
  // le balle della redazione che restano per la tavola: via quelle date in aiuto (la scelta e quella scartata)
  function casaSenza(casa, usate) { return (casa || []).filter(function (c) { return (usate || []).indexOf(c) < 0; }); }
  // l'ultimo round vale doppio (la Balla Finale, coi due pezzi mancanti, triplo)
  function moltiplica(giro, giri, doppia) { return giri > 1 && giro + 1 >= giri ? (doppia ? 3 : 2) : 1; }
  // i punti del round: voti[i] = la scelta votata da i. Restituisce, per ogni giocatore, i punti presi con la verità e con le balle
  // (più i numeri per i premi: verità trovate, amici ingannati, volte che ci è cascato, balla che ha ingannato tutti)
  // votanti = quanti potevano votare (chi è rimasto, senza il protagonista di «Parliamo di te»);
  // prot = il posto del protagonista (+1 per ogni amico che trova la sua verità);
  // risate = i 😂 di ogni scelta (con «Che balla!» accesa): le risate prese e la Balla d'oro (+1 a chi l'ha scritta)
  function calcola(scelte, voti, n, m, votanti, prot, risate, quanti) {
    m = m || 1;
    var d = []; for (var i = 0; i < n; i++) d.push({ vera: 0, inganni: 0, capito: 0, oro: 0, risate: 0, trovata: 0, ingannati: 0, cascato: 0, perfetta: 0, ori: 0 });
    var conProt = prot != null && prot >= 0 && prot < n;
    voti.forEach(function (v, i) {
      if (v == null || !scelte[v] || (conProt && i === prot)) return;
      if (scelte[v].vera) { d[i].vera += 2 * m; d[i].trovata = 1; if (conProt) d[prot].capito += m; }
      else { d[i].cascato = 1; scelte[v].autori.forEach(function (a) { if (a !== i) { d[a].inganni += m; d[a].ingannati++; } }); }
    });
    // la balla perfetta: l'hanno votata tutti gli altri (almeno 2)
    var altri = (votanti == null ? n - (conProt ? 1 : 0) : votanti) - 1;
    d.forEach(function (x) { if (altri >= 2 && x.ingannati >= altri) x.perfetta = 1; });
    if (risate) {
      scelte.forEach(function (sc, k) { (sc.autori || []).forEach(function (a) { if (d[a]) d[a].risate += risate[k] || 0; }); });
      var conta = scelte.map(function () { return 0; }); voti.forEach(function (v) { if (v != null && conta[v] != null) conta[v]++; });
      var oro = calcolaOro(scelte, risate, conta, quanti || n);
      if (oro) oro.ks.forEach(function (k) { scelte[k].autori.forEach(function (a) { if (d[a]) { d[a].oro = 1; d[a].ori = 1; } }); });
    }
    return d;
  }
  // la Balla d'oro del round: la balla di un giocatore (non della redazione) con più 😂.
  // 🏆 (14 dic 2026, il Cervello dopo il ripasso: prima bastava una risata e a pari merito vincevano tutte) UNA sola a round:
  //   servono almeno 2 😂 (in 3 giocatori ne basta 1); a pari 😂 vince quella che ha ingannato più amici (conta = i voti
  //   di ogni scelta); se sono pari anche lì, niente Balla d'oro. n = quanti giocano
  function calcolaOro(scelte, risate, conta, n) {
    var min = n && n <= 3 ? 1 : 2, max = 0, ks = [];
    scelte.forEach(function (sc, k) {
      if (sc.vera || sc.casa || !(sc.autori || []).length) return;
      var r = (risate && risate[k]) || 0; if (r < min) return;
      if (r > max) { max = r; ks = [k]; } else if (r === max) ks.push(k);
    });
    if (ks.length > 1) {
      var v = function (k) { return (conta && conta[k]) || 0; }, vmax = Math.max.apply(null, ks.map(v));
      ks = ks.filter(function (k) { return v(k) === vmax; });
    }
    return ks.length === 1 ? { ks: ks, n: max } : null;
  }
  // i punti del round di un giocatore
  function puntiDi(d) { return d.vera + d.inganni + d.capito + d.oro; }
  // 💯 (20 nov 2026, il proprietario) i punti si MOSTRANO ×100, come in un game show (200 la verità, 100 a amico ingannato):
  // i conti dentro restano piccoli, cambia solo quello che si legge
  function P(n) { return (+n || 0) * 100; }
  function fmtP(n) { var v = Math.abs(P(n)), t = String(v).replace(/\B(?=(\d{3})+(?!\d))/g, "."); return (n < 0 ? "−" : "") + t; }
  // il piano dei round: "n" = notizia, "a" = «Parliamo di te», "f" = la Balla Finale (due pezzi mancanti, punti tripli).
  // modo: "no" (solo notizie), "solo" (solo amici), altrimenti mescolate
  // (si comincia sempre con una notizia e si chiude con la Balla Finale; senza le sue notizie, con una notizia a punti doppi)
  function pianoRound(giri, modo) {
    var ci = (window.SG_BALLA_AMICI || []).length > 0, p = [];
    for (var i = 0; i < giri; i++) p.push(!ci || modo === "no" ? "n" : modo === "solo" ? "a" : i % 2 === 1 && i + 1 < giri ? "a" : "n");
    if (giri > 1 && p[giri - 1] === "n" && finali().length) p[giri - 1] = "f";
    return p;
  }
  // la domanda sugli amici col nome del protagonista
  function riempi(tpl, nome) { return String(tpl || "").replace(/\{nome\}/g, nome); }
  // la domanda divisa attorno ai pezzi mancanti: i testi prima, in mezzo e dopo (uno in più dei pezzi mancanti)
  function pezziN(domanda) {
    var s = String(domanda || "").trim();
    if (/_{3,}/.test(s)) return s.split(/_{3,}/).map(function (x) { return x.trim(); });
    return [s.replace(/(...|…)s*$/, "").trim(), ""];
  }
  // la domanda divisa attorno al pezzo mancante
  function pezzi(domanda) {
    var s = String(domanda || "").trim(), m = s.match(/_{3,}/);
    if (m) return { prima: s.slice(0, m.index).trim(), dopo: s.slice(m.index + m[0].length).trim() };
    return { prima: s.replace(/(\.\.\.|…)\s*$/, "").trim(), dopo: "" };
  }

  // ---- quali notizie: mai le stesse finché non le avete viste tutte (ricordate su questo telefono) ----
  var CHIAVE_VISTE = "sg-balla-viste";
  function chiave(d) { return String(d.domanda).slice(0, 60); }
  // 👥 (8 dic 2026, il proprietario: cambiando chi ospita tornavano le stesse domande) la memoria delle uscite la scriveva solo chi
  //   tiene la partita: ora ognuno segna quello che vede (anche da ospite), entrando manda le sue ultime VISTE_AMICI (solo le
  //   impronte, poche lettere) e chi tiene la partita pesca prima quello che non ha visto nessuno, poi quello visto solo dagli amici.
  //   Tre liste: le notizie (n), le domande sugli amici (a, la domanda col «{nome}») e la Balla Finale (f).
  var VISTE_AMICI = 400, AMICI = { n: {}, a: {}, f: {} }, ULTIMA_VISTA = null;
  var LISTE_VISTE = { n: "sg-balla-viste", a: "sg-balla-amici-viste", f: "sg-balla-finale-viste" };
  function impronta(s) { s = String(s); var h = 5381; for (var i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0; return (h >>> 0).toString(36); }
  function vistePerJoin() {
    var o = {}; Object.keys(LISTE_VISTE).forEach(function (l) { try { o[l] = (JSON.parse(localStorage.getItem(LISTE_VISTE[l]) || "[]") || []).slice(-VISTE_AMICI).map(impronta); } catch (e) { o[l] = []; } });
    return o;
  }
  function prendiViste(m) {
    var v = m && m.viste; if (!v || typeof v !== "object") return;
    Object.keys(AMICI).forEach(function (l) { if (Array.isArray(v[l])) v[l].slice(-VISTE_AMICI).forEach(function (h) { if (typeof h === "string" && h.length <= 8) AMICI[l][h] = 1; }); });
  }
  function amiciDi(chiaveLS) { return chiaveLS === LISTE_VISTE.a ? AMICI.a : chiaveLS === LISTE_VISTE.f ? AMICI.f : AMICI.n; }
  // l'ospite: la notizia che vede (la domanda sugli amici col suo «{nome}», `ak`, la manda chi tiene la partita)
  function segnaVista(o) {
    if (!o || !o.domanda || o.fase === "lobby") return;
    var k = o.amici ? o.ak : String(o.domanda).slice(0, 60), ls = o.amici ? LISTE_VISTE.a : o.doppia ? LISTE_VISTE.f : LISTE_VISTE.n;
    if (typeof k !== "string" || !k || ls + k === ULTIMA_VISTA) return; ULTIMA_VISTA = ls + k;
    try { var a = JSON.parse(localStorage.getItem(ls) || "[]") || []; if (a.indexOf(k) >= 0) return; a.push(k); localStorage.setItem(ls, JSON.stringify(a.slice(-1500))); } catch (e) {}
  }
  // le domande sugli amici (stessa regola: mai le stesse finché non le avete viste tutte)
  function scegliAmici(n) {
    return n > 0 ? scegliDomande(n, (window.SG_BALLA_AMICI || []).filter(function (d) { return d && d.domanda && /\{nome\}/.test(d.domanda); }), "sg-balla-amici-viste") : [];
  }
  function scegliDomande(n, lista, chiaveLS) {
    var CHIAVE_VISTE = chiaveLS || "sg-balla-viste";
    var tutte = lista || (window.SG_BALLA || []).filter(function (d) { return d && d.domanda && d.rispostaVera; });
    var viste = {}; try { (JSON.parse(localStorage.getItem(CHIAVE_VISTE) || "[]") || []).forEach(function (k) { viste[k] = 1; }); } catch (e) {}
    var am = amiciDi(CHIAVE_VISTE);   // (prima quelle che non ha visto nessuno, poi quelle viste solo dagli amici)
    var scelte = mescola(tutte.filter(function (d) { return !viste[chiave(d)] && !am[impronta(chiave(d))]; })).slice(0, n);
    if (scelte.length < n) scelte = scelte.concat(mescola(tutte.filter(function (d) { return !viste[chiave(d)] && scelte.indexOf(d) < 0; })).slice(0, n - scelte.length));
    if (scelte.length < n) {   // finite le nuove: si ricomincia il giro di tutte (di questa lista: le altre restano ricordate)
      tutte.forEach(function (d) { delete viste[chiave(d)]; });
      scelte = scelte.concat(mescola(tutte.filter(function (d) { return scelte.indexOf(d) < 0; })).slice(0, n - scelte.length));
    }
    scelte.forEach(function (d) { viste[chiave(d)] = 1; });
    try { localStorage.setItem(CHIAVE_VISTE, JSON.stringify(Object.keys(viste).slice(-1500))); } catch (e) {}
    return scelte;
  }
  // ---- «🔥 La Balla Finale»: le notizie coi due pezzi mancanti (SG_BALLA_FINALE: { domanda con due "___", risposteVere: [a, b], balleCasa: [[a, b] ×3] }) ----
  function finali() { return (window.SG_BALLA_FINALE || []).filter(function (d) { return d && d.domanda && (String(d.domanda).match(/_{3,}/g) || []).length === 2 && d.risposteVere && d.risposteVere.length === 2; }); }
  function scegliFinale() {
    var d = scegliDomande(1, finali(), "sg-balla-finale-viste")[0]; if (!d) return null;
    return { domanda: d.domanda, rispostaVera: d.risposteVere.join(SEP), doppia: true,
      balleCasa: (d.balleCasa || []).map(function (b) { return [].concat(b).join(SEP); }) };
  }
  // ---- «🎯 Sceglie chi è ultimo»: prima di ogni notizia chi è ultimo in classifica sceglie l'argomento tra tre ----
  var CATEGORIE = [
    { k: "animali", ic: "🐾", nome: "Animali" }, { k: "storia", ic: "🏛️", nome: "Storia" }, { k: "italia", ic: "🍝", nome: "Italia" },
    { k: "scienza", ic: "🔬", nome: "Scienza e corpo" }, { k: "mondo", ic: "🌍", nome: "Dal mondo" },
    { k: "spettacolo", ic: "🎬", nome: "Spettacolo e sport" }, { k: "invenzioni", ic: "💡", nome: "Invenzioni e marchi" }
  ];
  var TEMPO_CAT = 12000;   // online: quanto tempo ha chi sceglie (poi si sceglie a caso)
  function catDi(k) { return CATEGORIE.filter(function (c) { return c.k === k; })[0] || { k: k, ic: "📰", nome: "Notizie" }; }
  function notizieDi(k) { return (window.SG_BALLA || []).filter(function (d) { return d && d.domanda && d.rispostaVera && (!k || d.cat === k); }); }
  // tre argomenti a caso tra quelli che hanno notizie (prima quelli con notizie mai uscite su questo telefono)
  function treCategorie() {
    var viste = {}; try { (JSON.parse(localStorage.getItem(CHIAVE_VISTE) || "[]") || []).forEach(function (k) { viste[k] = 1; }); } catch (e) {}
    var ok = CATEGORIE.filter(function (c) { return notizieDi(c.k).length; });
    var fresche = ok.filter(function (c) { return notizieDi(c.k).some(function (d) { return !viste[chiave(d)]; }); });
    var nuove = fresche.filter(function (c) { return notizieDi(c.k).some(function (d) { return !viste[chiave(d)] && !AMICI.n[impronta(chiave(d))]; }); });
    var l = mescola(nuove).slice(0, 3);
    if (l.length < 3) l = l.concat(mescola(fresche.filter(function (c) { return l.indexOf(c) < 0; })).slice(0, 3 - l.length));
    if (l.length < 3) l = l.concat(mescola(ok.filter(function (c) { return l.indexOf(c) < 0; })).slice(0, 3 - l.length));
    return l.map(function (c) { return c.k; });
  }
  function notiziaDi(k) { var l = notizieDi(k); return (l.length ? scegliDomande(1, l) : scegliDomande(1))[0]; }
  // chi sceglie: chi ha meno punti; a pari punti chi ha scelto meno volte, poi a caso.
  // perche: "zero" (tutti a zero), "pari" (più d'uno in fondo), "ultimo"
  function chiSceglie(lista) {
    var min = Math.min.apply(null, lista.map(function (g) { return g.punti || 0; }));
    var ultimi = lista.filter(function (g) { return (g.punti || 0) === min; });
    var meno = Math.min.apply(null, ultimi.map(function (g) { return g.nScelte || 0; }));
    var c = mescola(ultimi.filter(function (g) { return (g.nScelte || 0) === meno; }))[0];
    return { g: c, perche: ultimi.length === lista.length && !min ? "zero" : ultimi.length > 1 ? "pari" : "ultimo" };
  }

  SG.registra({
    id: "balla",
    nome: "La Balla Colossale",
    icona: "🤥",
    descrizione: "Notizie vere ma incredibili, con un pezzo mancante. Inventate una balla credibile e scovate quella vera in mezzo alle vostre!",
    giocatoriMin: 3,
    giocatoriMax: 8,
    postiOnline: 8,   // posti online
    riprende: true,   // se l'host ricarica a metà partita, la partita riprende da dove era (t.ripresa)
    riserva: true,   // online: se l'host sparisce del tutto (telefono spento), un amico porta avanti la partita
    ritardatari: "turno",   // online: chi arriva a partita cominciata gioca dal round dopo (con 0 punti)
    difficolta: 2,
    modi: [{ modo: "telefono", icona: "📱", nome: "Su questo telefono", sotto: "Vi passate il telefono e scrivete", amici: true }],
    regole: [
      "Esce una <b>notizia vera</b> ma incredibile, con un pezzo mancante.",
      "Ognuno, in segreto, scrive una <b>balla</b> per completarla: deve sembrare vera, per ingannare gli altri (sullo stesso telefono a turno, passandovi il telefono).",
      "Poi tutte le balle e la risposta vera si mescolano e ognuno <b>vota</b> in segreto quella che crede vera. La propria balla non si può votare.",
      "Quando le risposte sono poche, anche la <b>redazione</b> aggiunge qualche balla sua: occhio a non cascarci!",
      "<b>+200 punti</b> a chi trova la risposta vera. <b>+100</b> a chi ha scritto una balla, per ogni amico che ci è cascato.",
      "🔍 Poi le balle si scoprono una alla volta, con chi ci è cascato. Alla fine restano <b>due risposte</b>: una è la verità, l'altra una balla. Quale sarà?",
      "🙏 <b>Aiutami a mentire</b>: dal secondo round, chi è ultimo in classifica può farsi dare due balle pronte e sceglierne una. Vale come una balla sua, e nessuno lo saprà.",
      "👥 <b>Parliamo di te</b>: in certi round la domanda è su uno di voi («Il cibo che Luca non mangerebbe mai è…»). Lui scrive la <b>verità</b>, gli altri le balle. Lui non vota e prende <b>+100</b> per ogni amico che trova la sua verità.",
      "😂 <b>Che balla!</b> Quando le balle si scoprono, toccate 😂 su quelle che vi fanno ridere (non sulla vostra). La balla con più risate del round (almeno 2; in 3 giocatori ne basta 1) è la <b>Balla d'oro</b>: +100 a chi l'ha scritta. A pari risate vince quella che ha ingannato più amici.",
      "🎯 <b>Sceglie chi è ultimo</b>: prima di ogni notizia, tranne l'ultima, chi è ultimo in classifica sceglie l'argomento tra tre (🐾 Animali, 🏛️ Storia, 🍝 Italia…).",
      "🔥 <b>La Balla Finale</b>: l'ultima notizia ha <b>due pezzi mancanti</b>. Si inventano tutti e due e vale il <b>triplo</b>: +600 per la verità, +300 per ogni amico ingannato. (Con «👥 Solo amici» non c'è: l'ultima domanda è su uno di voi e vale il doppio.) Alla fine vince chi ha più punti, e sul podio ci sono i premi: Re delle balle, Detective, Credulone e Balla d'oro.",
      "<b>Online</b> ognuno scrive e vota dal suo telefono, tutti insieme: 75 secondi per la balla (100 nella Balla Finale) e 45 per il voto."
    ],

    impostazioni: function (box, dove, aiuti) {
      var el = aiuti.el;
      if ([3, 5, 7].indexOf(dove.round) < 0) dove.round = 5;
      if (["no", "misto", "solo"].indexOf(dove.amici) < 0) dove.amici = "misto";
      if (typeof dove.ride !== "boolean") dove.ride = true;
      if (typeof dove.sceglie !== "boolean") dove.sceglie = true;
      // un gruppo di scelte: un tocco accende quella e spegne le altre
      function gruppo(etichetta, chiave, voci) {
        box.appendChild(el("div", { class: "etichetta", text: etichetta }));
        var g = el("div", { class: "modo-griglia" }), bb = [];
        voci.forEach(function (v) {
          var b = el("button", { class: "modo-chip" + (dove[chiave] === v.v ? " attiva" : ""), type: "button", onclick: function () {
            dove[chiave] = v.v; bb.forEach(function (x) { x.b.className = "modo-chip" + (x.v === v.v ? " attiva" : ""); });
          } }, [ el("div", {}, [ el("div", { class: "mt", text: v.mt }), el("div", { class: "ms", text: v.ms }) ]) ]);
          bb.push({ b: b, v: v.v }); g.appendChild(b);
        });
        box.appendChild(g);
      }
      gruppo("Quanti round", "round", [ { v: 3, mt: "3 round", ms: "Una partita veloce" }, { v: 5, mt: "5 round", ms: "Il giusto" }, { v: 7, mt: "7 round", ms: "Serata lunga" } ]);
      if ((window.SG_BALLA_AMICI || []).length)
        gruppo("Di cosa si parla", "amici", [ { v: "no", mt: "📰 Solo notizie", ms: "Notizie vere e strane" },
          { v: "misto", mt: "🔀 Notizie e amici", ms: "Un round sì e uno no si parla di voi" }, { v: "solo", mt: "👥 Solo amici", ms: "Ogni round una domanda su uno di voi" } ]);
      gruppo("Chi sceglie la notizia", "sceglie", [ { v: true, mt: "🎯 Chi è ultimo", ms: "Sceglie l'argomento tra tre" }, { v: false, mt: "🎲 A caso", ms: "Notizie di ogni tipo" } ]);
      gruppo("Che balla!", "ride", [ { v: true, mt: "😂 Sì", ms: "Le risate alle balle e la Balla d'oro" }, { v: false, mt: "No", ms: "Solo voti e punti" } ]);
      box.appendChild(el("p", { class: "modulo-nota", text: aiuti.modo === "online" ? "Online ognuno scrive e vota dal suo telefono, tutti insieme: 75 secondi per la balla, 45 per il voto." : "Ogni round: si scrivono le balle passandosi il telefono, poi si vota, sempre in segreto." }));
    },
    // la riga "📜 Si gioca così" che leggono gli amici in saletta
    riassunto: function (imp) {
      imp = imp || {};
      var am = (window.SG_BALLA_AMICI || []).length ? ({ no: "Solo notizie", solo: "Solo amici" }[imp.amici] || "Notizie e amici") : "Solo notizie";
      return (imp.round || 5) + " round · " + am + (imp.sceglie === false || am === "Solo amici" ? "" : " · 🎯 sceglie chi è ultimo") + " · " + (imp.ride === false ? "senza «Che balla!»" : "😂 Che balla!");
    },

    avvia: function (t) {
      if (t.linkParams && t.linkParams.stanza) return ospiteB(t, t.linkParams.stanza);   // entrato da un invito
      if ((t.impostazioni || {}).modo === "online") { assicuraStile(); return hostB(t); }
      var imp = t.impostazioni || {};
      var C = window.SGCuore, gr = (C && C.gruppo) || [];   // (22 dic 2026: i gettoni scelti in «Prepariamo la partita»; prima in partita ne comparivano altri)
      var g = t.giocatori.map(function (n, i) { var o = null; try { if (gr[i] && String(gr[i].nome || "").trim() === n && C.prepara && C.prepara.gettoneDi) o = C.prepara.gettoneDi(gr[i], i); } catch (e) {} return { nome: n, omino: o, punti: 0, tot: nuoviTot() }; });
      try { window.SGGettone.preparaGente(g.map(function (x) { return x.omino; })); } catch (e) {}
      var domande = domandeLocali(imp.round || 5, imp.amici, g, imp.sceglie !== false);
      if (!domande.length) return niente(t);
      assicuraStile();
      var st = { t: t, domande: domande, giri: domande.length, giro: 0, g: g, ride: imp.ride !== false };
      st.S = ST.crea(t, st.g.map(function (g) { return { nome: g.nome, omino: g.omino }; }), { io: -1, esci: t.esci, titolo: "La Balla Colossale", logo: ["LA BALLA", "COLOSSALE"] }); chipStretti(st.S);
      st.S.vista.classList.add("bc-loc");   // (il posto del tasto in basso resta sempre libero: prima, quando compariva, tutto saltava e cambiava misura)
      ST.apertura(st.S).then(function () { round(st); });
    }
  });

  // le domande della partita sullo stesso telefono: notizie e (se si parla di voi) domande sugli amici, coi protagonisti a turno,
  // e alla fine la Balla Finale. sceglie = la notizia la sceglie chi è ultimo: al suo posto c'è { daScegliere: true }
  function domandeLocali(giri, modo, g, sceglie) {
    var piano = pianoRound(giri, modo);
    var nA = piano.filter(function (x) { return x === "a"; }).length, nN = piano.filter(function (x) { return x === "n"; }).length;
    var notizie = sceglie ? [] : scegliDomande(nN), amici = scegliAmici(nA);
    var turno = mescola(g.map(function (_, i) { return i; })), q = 0, out = [];
    piano.forEach(function (x) {
      var tpl = x === "a" ? amici.shift() : null;
      if (tpl) { var p = turno[q++ % turno.length]; out.push({ domanda: riempi(tpl.domanda, g[p].nome), rispostaVera: "", balleCasa: tpl.balleCasa || [], amici: true, prot: p, protNome: g[p].nome }); }
      else if (x === "f" && finali().length) out.push(scegliFinale());
      else if (sceglie && notizieDi().length) out.push({ daScegliere: true });
      else { var d = notizie.shift() || scegliDomande(1)[0]; if (d) out.push(d); }
    });
    return out;
  }
  function eProt(st, i) { return !!(st.d && st.d.amici && st.d.prot === i); }
  // (14 dic 2026) anche in «Parliamo di te» lo stesso avviso di sempre: «È proprio la risposta di Luca!» gli confermava la verità
  function avvisoVera(st) { return AVVISO_VERA; }

  // i numeri della partita di ogni giocatore (per i premi finali e i contatori)
  function nuoviTot() { return { trovate: 0, ingannati: 0, cascato: 0, perfette: 0, risate: 0, ori: 0 }; }
  function sommaTot(tot, d) { tot.trovate += d.trovata; tot.ingannati += d.ingannati; tot.cascato += d.cascato; tot.perfette += d.perfetta; tot.risate = (tot.risate || 0) + (d.risate || 0); tot.ori = (tot.ori || 0) + (d.ori || 0); }

  function niente(t) {
    var s = t.schermata({ chiara: true, icona: "🤥", titolo: "Mancano le notizie", indietro: t.esci });
    s._contenuto.appendChild(t.el("p", { text: "Le notizie del gioco non sono state caricate." }));
    s._piede.appendChild(t.el("button", { class: "btn btn-primario", text: "Ok", onclick: t.esci }));
    t.mostra(s);
  }

  // =========================================================
  //  NELLO STUDIO: un round
  // =========================================================
  function fac(el, g, faccia) { return el("span", { class: "fac", html: ST.avatarDi(g, faccia) }); }
  // la PRIMA PAGINA di un giornale, con la notizia come titolo e i pezzi mancanti in giallo; risposta = il testo da mettere
  // nei buchi (null = vuoti); grande = sul maxischermo (con le colonne del giornale sotto il titolo).
  // «Parliamo di te»: un foglietto giallo invece del giornale
  var GIORNI = ["Domenica", "Lunedì", "Martedì", "Mercoledì", "Giovedì", "Venerdì", "Sabato"];
  var MESI = ["gennaio", "febbraio", "marzo", "aprile", "maggio", "giugno", "luglio", "agosto", "settembre", "ottobre", "novembre", "dicembre"];
  function oggi() { var d = new Date(); return GIORNI[d.getDay()] + " " + d.getDate() + " " + MESI[d.getMonth()] + " " + d.getFullYear(); }
  function titoloNotizia(el, domanda, risposta) {
    var parti = pezziN(domanda), nb = parti.length - 1, r = risposta == null ? [] : nb > 1 ? dueDi(risposta) : [vis(risposta)];
    var nodi = [];
    parti.forEach(function (tx, n) {
      if (n) {   // un buco (e lo spazio prima del testo che segue, tranne davanti alla punteggiatura)
        var buco = el("span", { class: "bc-buco" + (r[n - 1] ? " pieno" : ""), text: r[n - 1] || "" }), segno = r[n - 1] ? null : /^[,.;:!?)»]+/.exec(tx || "");
        if (segno) { nodi.push(el("span", { style: "white-space:nowrap" }, [ buco, document.createTextNode(segno[0]) ])); tx = tx.slice(segno[0].length).replace(/^\s+/, ""); }   // (la virgola non va a capo da sola)
        else nodi.push(buco);
        if (tx) nodi.push(document.createTextNode((/^[,.;:!?)»]/.test(tx) ? "" : " ") + tx + (n < parti.length - 1 ? " " : "")));
      } else if (tx) nodi.push(document.createTextNode(tx + " "));
    });
    return el("p", { class: "bc-notizia" }, nodi);
  }
  function ritaglio(el, st, risposta, grande) {
    var am = !!st.d.amici, fin = !!st.d.doppia;
    if (am) return el("div", { class: "bc-ritaglio" + (grande ? " grande" : "") + " amici" }, [
      el("div", { class: "bc-testata", text: "👥 Parliamo di " + (st.d.protNome || "te") + " · " + (String(st.d.protNome || "").length > 9 ? "" : "round ") + (st.giro + 1) + " di " + st.giri }),
      titoloNotizia(el, st.d.domanda, risposta) ]);
    var cat = st.d.cat ? catDi(st.d.cat) : null;
    var colonne = grande ? el("div", { class: "bc-colonne" }, [0, 1, 2].map(function () { return el("div", {}, [0, 1, 2, 3, 4].map(function () { return el("i"); })); })) : null;
    return el("div", { class: "bc-ritaglio pagina" + (grande ? " grande" : "") + (fin ? " finale" : "") }, [
      el("div", { class: "bc-testata" }, [ el("div", { class: "bc-gn", text: "Il Colossale" }), grande ? el("div", { class: "bc-gs", text: "Quotidiano di notizie vere e incredibili" }) : null ]),
      el("div", { class: "bc-griga" }, [ el("span", { text: oggi() }), el("span", { text: "Round " + (st.giro + 1) + " di " + st.giri }), el("span", { text: "€ 1,50" }) ]),
      el("div", { class: "bc-occhio", text: fin ? "🔥 La Balla Finale · due pezzi" : (cat ? cat.ic + " " + cat.nome + " · " : "📰 ") + "Notizia vera" }),
      titoloNotizia(el, st.d.domanda, risposta), colonne ]);
  }
  // riempie i buchi di una notizia già disegnata (null = vuoti)
  function mettiNeiBuchi(nodo, testo) {
    var b = nodo.querySelectorAll(".bc-buco"), p = testo == null ? [] : b.length > 1 ? dueDi(testo) : [vis(testo)];
    [].forEach.call(b, function (x, n) { var t = p[n] || ""; if (x.textContent !== t) x.textContent = t; x.classList.toggle("pieno", !!t); });
  }

  async function round(st) {
    var S = st.S; if (!S.vivo()) return;
    st.d = st.domande[st.giro];
    if (st.d && st.d.daScegliere) {   // «🎯 Sceglie chi è ultimo»
      var dd = await scegliLocale(st); if (!S.vivo()) return;
      st.d = st.domande[st.giro] = dd || scegliDomande(1)[0];
    }
    st.balle = st.g.map(function () { return ""; });
    st.voti = st.g.map(function () { return null; });
    st.fatti = st.g.map(function () { return false; });
    ST.tutteNormali(S);
    st.g.forEach(function (g, i) { ST.puntiLeggio(S, i, P(g.punti), P(0)); });
    // la notizia sul maxischermo, da leggere ad alta voce
    ST.viaBarra(S); ST.accendiSolo(S, -1);
    await ST.suSchermo(S, 800);
    schermoTurno(st, null, "scrive");
    ST.FX.rullo(1);
    await ST.dorme(1100);
    ST.pubblico(S, "piano");
    if (st.d.amici) await annunciaAmici(S, st.d.prot, st.d.protNome);
    if (moltiplica(st.giro, st.giri) > 1) await annunciaDoppio(S, st.d.doppia);
    await ST.aspettaTasto(S, st.d.amici ? "Letta! Prima " + st.d.protNome + " ✍️" : "Letta! Ora le balle ✍️");
    // «Parliamo di te»: scrive per primo il protagonista (la verità), così le balle uguali alla verità si scoprono subito
    var ordine = st.g.map(function (_, i) { return i; });
    if (st.d.amici) ordine = [st.d.prot].concat(ordine.filter(function (i) { return i !== st.d.prot; }));
    st.aiuti = pianoAiuti(st.g.map(function (g) { return g.punti; }), st.g.map(function (g, i) { return !g.via && !(st.d.amici && i === st.d.prot); }),
      st.d.balleCasa, st.d.rispostaVera, st.d.doppia, st.giro);
    st.aiutiUsati = [];
    for (var q = 0; q < ordine.length; q++) {
      if (!S.vivo()) return;
      await turnoScrittura(st, ordine[q]);
    }
    if (!S.vivo()) return;
    st.scelte = preparaScelte(st.d.rispostaVera, st.balle, casaSenza(st.d.balleCasa, st.aiutiUsati), st.d.doppia);
    st.risate = st.scelte.map(function () { return 0; });
    // sullo stesso telefono i 😂 si contano a tocchi: al massimo uno per ogni amico che non l'ha scritta
    st.rideFn = function (k) { var sc = st.scelte[k]; if ((st.risate[k] || 0) >= st.g.length - (sc.autori || []).length) return false; st.risate[k]++; return true; };
    await presentaRisposte(st);
    if (!S.vivo()) return;
    await ST.aspettaTasto(S, "Si vota! 🗳️");
    st.fatti = st.g.map(function () { return false; });
    for (var i = 0; i < st.g.length; i++) {
      if (!S.vivo()) return;
      if (eProt(st, i)) continue;   // il protagonista la verità la sa: non vota
      await turnoVoto(st, i);
    }
    if (!S.vivo()) return;
    await rivelazione(st);
    if (!S.vivo()) return;
    st.oro = st.ride ? calcolaOro(st.scelte, st.risate, st.conta, st.g.filter(function (g) { return !g.via; }).length) : null;
    if (st.oro && st.giro + 1 >= st.giri) { await schermoOro(st, st.oro); if (!S.vivo()) return; }   // (gli altri round: nella classifica)
    await punteggi(st);
  }

  // «Parliamo di te»: lo studio annuncia di chi si parla
  async function annunciaAmici(S, i, nome) {
    ST.terzo(S, i, "👥 Parliamo di " + nome + "!", nome + " scrive la verità, gli altri le balle", "👥");
    ST.pubblico(S, "applauso");
    if (i != null && i >= 0) ST.faccia(S, i, "esulta");
    await ST.dorme(2000); ST.viaTerzo(S);
    if (i != null && i >= 0) ST.faccia(S, i, null);
  }

  // l'ultimo round: punti doppi; la Balla Finale (due pezzi mancanti) punti tripli (lo annuncia lo studio)
  async function annunciaDoppio(S, finale) {
    if (finale) ST.terzo(S, null, "🔥 La Balla Finale!", "Due pezzi mancanti, punti tripli: +600 per la verità, +300 per ogni amico ingannato", "🔥");
    else ST.terzo(S, null, "🔥 Ultimo round!", "Punti doppi: +400 per la verità, +200 per ogni amico ingannato", "🔥");
    ST.pubblico(S, finale ? "ovazione" : "applauso");
    await ST.dorme(finale ? 2600 : 2000); ST.viaTerzo(S);
  }

  // ---- «🎯 Sceglie chi è ultimo»: sul maxischermo i tre argomenti; chi sceglie li tocca (onScegli = null: si guardano soltanto) ----
  // c = { opz: [3 argomenti], perche }; io = online, sono io che scelgo
  function schermoCategoria(st, i, c, onScegli, io) {
    var S = st.S, el = st.t.el, g = st.g[i] || { nome: "?" };
    ST.fermaTimer(S); ST.vuota(S.sch);
    var perche = { zero: "Siete tutti a zero: comincia " + (io ? "tu" : g.nome), pari: "Siete pari in fondo: tocca a " + (io ? "te" : g.nome),
      ultimo: io ? "Sei ultimo in classifica: rifatti!" : g.nome + " è ultimo in classifica" }[c.perche] || "";
    var carte = (c.opz || []).map(function (k, n) {
      var cat = catDi(k), b = el("button", { class: "bc-cat-c", type: "button" }, [ el("span", { class: "ic", text: cat.ic }), el("span", { class: "nm", text: cat.nome }) ]);
      if (onScegli) b.addEventListener("click", function () {
        if (b.disabled) return;
        carte.forEach(function (x) { x.disabled = true; }); b.classList.add("toccata");
        try { if (navigator.vibrate) navigator.vibrate(12); } catch (e) {}
        onScegli(n);
      });
      else b.disabled = true;
      return b;
    });
    var box = el("div", { class: "bc-sch bc-catsch" }, [
      el("div", { class: "bc-giro", text: "Round " + (st.giro + 1) + " di " + st.giri }),
      el("div", { class: "bc-chi-sch bc-chi-cat" }, [ i >= 0 ? fac(el, g, "pensa") : null, el("span", { text: io ? "🎯 Scegli tu l'argomento!" : "🎯 " + g.nome + " sceglie l'argomento" }) ]),
      el("div", { class: "bc-perche", text: perche }),
      el("div", { class: "bc-cats" }, carte) ]);
    S.sch.appendChild(box); staSopraBarra(S, box, 1, "centro");
    return carte;
  }
  function segnaCategoria(carte, k) { (carte || []).forEach(function (b, n) { b.disabled = true; b.classList.toggle("scelta", n === k); b.classList.toggle("spenta", n !== k); }); }
  // sullo stesso telefono: chi è ultimo tocca uno dei tre argomenti (il telefono ce l'hanno tutti davanti), poi la notizia
  async function scegliLocale(st) {
    var S = st.S, vivi = st.g.filter(function (g) { return !g.via; }), ch = chiSceglie(vivi), i = st.g.indexOf(ch.g);
    ch.g.nScelte = (ch.g.nScelte || 0) + 1;
    var c = { opz: treCategorie(), perche: ch.perche };
    if (!c.opz.length) return null;
    ST.viaBarra(S); ST.viaTerzo(S); ST.tutteNormali(S); ST.accendiSolo(S, i);
    await ST.suSchermo(S, 800);
    if (!S.vivo()) return null;
    ST.faccia(S, i, "pensa"); ST.pubblico(S, "piano");
    var carte = null, k = await new Promise(function (fine) { carte = schermoCategoria(st, i, c, fine); });
    segnaCategoria(carte, k); ST.faccia(S, i, "esulta"); tic(880);
    await ST.dorme(1100); ST.faccia(S, i, null);
    return notiziaDi(c.opz[k]);
  }

  // il maxischermo tra un turno e l'altro: la notizia (o, quando si vota, il tabellone) e chi ha già finito
  function schermoTurno(st, i, cosa) {
    var S = st.S, el = st.t.el;
    var fatti = el("div", { class: "bc-fatti" }); st.boxFatti = fatti;
    st.g.forEach(function (g, k) {
      if (g.via || (cosa === "vota" && eProt(st, k))) return;   // (chi è uscito; e il protagonista, che non vota)
      fatti.appendChild(el("span", { class: st.fatti[k] ? "ok" : "" }, [ fac(el, g), el("span", { text: (st.fatti[k] ? "✅ " : "") + g.nome }) ]));
    });
    var chi = i == null ? (cosa === "scrive" ? (st.d.amici ? "✍️ " + st.d.protNome + " scrive la verità, voi una balla!" : "✍️ Inventate una balla per completarla!") : "🗳️ Qual è la risposta vera?")
      : (cosa === "scrive" ? (eProt(st, i) ? "🤫 Scrive la verità " : "✍️ Scrive ") : "🗳️ Vota ") + st.g[i].nome;
    if (cosa === "vota") return tabellone(st, { sotto: [ el("div", { class: "bc-chi-sch", text: chi }), fatti ] });
    ST.fermaTimer(S); ST.vuota(S.sch);
    var box = el("div", { class: "bc-sch" + (i == null && cosa === "scrive" && (st.d.amici || moltiplica(st.giro, st.giri, st.d.doppia) > 1) ? " con-terzo" : "") }, [ ritaglio(el, st, null, true), el("div", { class: "bc-chi-sch", text: chi }), fatti ]);
    S.sch.appendChild(box);
    stringiPagina(box);
    if (window.ResizeObserver) { var rifP = 0; new ResizeObserver(function () { if (rifP) return; rifP = requestAnimationFrame(function () { rifP = 0; if (box.isConnected) stringiPagina(box); }); }).observe(box); }
    try { document.fonts.ready.then(function () { if (box.isConnected) stringiPagina(box); }); } catch (e) {}
  }
  // la prima pagina sul maxischermo: con le notizie lunghe (o lo schermo basso) prima vanno via le colonne, poi il titolo si stringe
  function stringiPagina(box) {
    var pg = box.querySelector(".bc-ritaglio.grande"); if (!pg) return;
    // (14 dic 2026) come il tabellone: il posto della barra in basso e della targhetta «👀 Guardi» resta libero
    box.style.paddingBottom = "";
    if (box.isConnected) {
      var lim = limiteBasso(), rb = box.getBoundingClientRect();
      if (lim != null && rb.height && rb.bottom > lim) box.style.paddingBottom = Math.round(rb.bottom - lim) + "px";
    }
    // (22 dic 2026) coi nomi lunghi, su due righe, l'annuncio copriva la prima: sotto si tiene libero il suo posto vero
    if (box.isConnected && box.classList.contains("con-terzo")) {
      var alto = (window.innerHeight || 640) - 172, rt = box.getBoundingClientRect(), gia = parseFloat(box.style.paddingBottom) || 0;
      if (rt.height && rt.bottom - alto > gia) box.style.paddingBottom = Math.round(rt.bottom - alto) + "px";
    }
    // 📰 (20 nov 2026) la notizia grande quanto lo spazio permette (prima restava piccola in mezzo a tanto vuoto)
    var fs = Math.round(Math.max(pg.classList.contains("amici") ? 23 : 26, Math.min(SG.computer && SG.computer() ? 40 : 28, (box.clientHeight || 0) / 17))), cs = getComputedStyle(box);
    var troppo = function () {
      var k = [].filter.call(box.children, function (c) { return c.offsetHeight > 0; }); if (!k.length || !box.clientHeight) return false;
      var ul = k[k.length - 1], alto = ul.offsetTop + ul.offsetHeight - k[0].offsetTop + (parseFloat(cs.paddingTop) || 0) + (parseFloat(cs.paddingBottom) || 0);
      return alto > box.clientHeight + 1;
    };
    pg.classList.remove("bassa"); pg.style.setProperty("--ft", fs + "px");
    if (troppo()) pg.classList.add("bassa");
    var fs0 = fs, giu = function () { while (troppo() && fs > 15) { fs--; pg.style.setProperty("--ft", fs + "px"); } }, ft = box.querySelector(".bc-fatti");
    if (ft) ft.classList.remove("fitti");
    giu();
    // (23 dic 2026) in tanti coi nomi lunghi, uno per riga, la notizia finiva dietro i punteggi e l'ultimo nome sotto la scritta in basso: gettoni piccoli, due per riga
    if (ft && troppo()) { ft.classList.add("fitti"); fs = fs0; pg.style.setProperty("--ft", fs + "px"); giu(); }
  }

  // ---- il TABELLONE sul maxischermo: tutte le risposte numerate, balle e verità mescolate ----
  // o.entra = le righe compaiono una alla volta (le gira chi chiama); o.voti = accanto a ogni risposta chi l'ha votata; o.sotto = nodi sotto
  function tabellone(st, o) {
    var S = st.S, el = st.t.el; o = o || {};
    ST.fermaTimer(S); ST.vuota(S.sch);
    var righe = st.scelte.map(function (sc, k) {
      var r = el("div", { class: "bc-riga" + (o.entra ? " giu" : "") }, [ el("span", { class: "n", text: String(k + 1) }), el("span", { class: "tx", text: vis(sc.testo) }) ]);
      r._voti = el("span", { class: "vv" }); r.appendChild(r._voti);
      if (o.voti) chiHaVotato(st, k).forEach(function (v) { r._voti.appendChild(fac(el, st.g[v])); });
      return r;
    });
    var box = el("div", { class: "bc-sch tab", "data-fsmax": String(SG.computer && SG.computer() ? Math.min(30, Math.max(18, Math.round((window.innerHeight || 640) * 0.028))) : Math.min(21, Math.max(18, Math.round((window.innerHeight || 640) * 0.028)))) }, [ ritaglio(el, st, null, false), o.titolo ? el("div", { class: "bc-chi-sch", text: o.titolo }) : null, el("div", { class: "bc-tab" }, righe) ].concat(o.sotto || []));
    S.sch.appendChild(box);
    // tante risposte su un telefono piccolo: le scritte si stringono quanto basta per starci tutte
    // (si tiene già il posto per il tasto in basso, che compare quasi sempre col tabellone)
    stringiTab(box, S.vista.classList.contains("con-barra") || S.vista.classList.contains("bc-loc") ? 0 : 94);
    if (window.ResizeObserver) { var rifT = 0; new ResizeObserver(function () { if (rifT) return; rifT = requestAnimationFrame(function () { rifT = 0; if (box.isConnected) stringiTab(box, 0); }); }).observe(box); }
    [350, 1000, 2200].forEach(function (ms) { setTimeout(function () { if (box.isConnected) stringiTab(box, 0); }, ms); });
    return righe;
  }
  // fin dove si può scrivere: sopra la barra in basso (se c'è) e sopra la targhetta «👀 Guardi» di chi guarda
  function limiteBasso() {
    var b = document.querySelector(".st-barra.on"), gu = document.querySelector(".sg-guardo"), lim = null;
    // (dove ARRIVA la barra: mentre sale scivolando la sua posizione sullo schermo è ancora più in basso)
    if (b) lim = (b.offsetParent ? b.offsetParent.getBoundingClientRect().top + b.offsetTop : b.getBoundingClientRect().top) - 6;
    if (gu && gu.offsetHeight) lim = Math.min(lim == null ? Infinity : lim, gu.getBoundingClientRect().top - 6);
    return lim;
  }
  // la barra in basso è cambiata (es. «Votato! Aspettiamo gli altri…»): il maxischermo si rimette sopra (prima ci finiva sotto)
  function rifaiSch(S) {
    var go = function () {
      var tab = S.sch && S.sch.querySelector(".bc-sch.tab"); if (tab) return stringiTab(tab, 0);
      var pg = S.sch && S.sch.querySelector(".bc-sch"); if (pg && pg.querySelector(".bc-ritaglio.grande")) stringiPagina(pg);
    };
    go(); requestAnimationFrame(go); setTimeout(go, 400);
  }
  function barraB(S, nodi) { ST.barra(S, nodi); rifaiSch(S); }
  function stringiTab(box, riserva) {
    var fs = 18, cs = getComputedStyle(box), max = parseFloat(box.getAttribute("data-fsmax")) || 0;
    box.classList.remove("snello", "soloFacce", "minimo", "corto"); box.style.setProperty("--fs", fs + "px"); box.style.paddingBottom = "";
    // lo spazio vero: fin sopra la barra in basso (o sopra «👀 Guardi»), misurata dov'è davvero; prima si contava il posto tenuto
    // da parte per la barra, più alto della barra stessa: a chi non vota restavano scritte piccole e spazio vuoto sotto (B)
    var spazio = box.clientHeight - riserva;
    if (box.isConnected) {
      var rb = box.getBoundingClientRect(), lim = limiteBasso();
      if (lim != null && rb.height) spazio = lim - rb.top;
      // 📏 (14 dic 2026, ripasso: la targhetta «👀 Guardi» e la riga «Votato!» coprivano il fondo) il contenuto sta in mezzo allo
      //   spazio LIBERO, non a tutto il riquadro: sotto si tiene vuoto il posto della barra e della targhetta
      if (lim != null && rb.height && rb.bottom > lim) box.style.paddingBottom = Math.round(rb.bottom - lim) + "px";
    }
    var troppo = function () {   // quanto è alto il contenuto (dal primo all'ultimo pezzo visibile) rispetto allo spazio
      var k = [].filter.call(box.children, function (c) { return c.offsetHeight > 0; }); if (!k.length || !box.clientHeight) return false;
      var ul = k[k.length - 1], alto = ul.offsetTop + ul.offsetHeight - k[0].offsetTop + (parseFloat(cs.paddingTop) || 0);
      return alto > spazio + 1;
    };
    // 🔠 (14 dic 2026) prima di rimpicciolire le risposte va via quello che serve meno: la testata del giornale, poi i nomi di chi
    //   ha finito (resta l'avatar), poi le righe più fitte; le scritte scendono a 12 solo all'ultimo (prima chi guardava le leggeva a 12)
    if (max > 18 && !troppo()) { while (fs < max) { fs++; box.style.setProperty("--fs", fs + "px"); if (troppo()) { fs--; box.style.setProperty("--fs", fs + "px"); break; } } return; }
    while (troppo() && fs > 16) { fs--; box.style.setProperty("--fs", fs + "px"); }
    if (troppo()) box.classList.add("snello");
    if (troppo()) box.classList.add("soloFacce");   // ancora troppo: chi ha finito si vede solo dall'avatar
    while (troppo() && fs > 14) { fs--; box.style.setProperty("--fs", fs + "px"); }
    if (troppo()) box.classList.add("minimo");      // e le righe più fitte
    while (troppo() && fs > 12) { fs--; box.style.setProperty("--fs", fs + "px"); }
    if (troppo()) box.classList.add("corto");       // e solo alla fine via la notizia (prima andava via subito: in 6 sul telefono piccolo la domanda spariva)
  }
  function tic(freq) {
    var c = SG.audioCtx && SG.audioCtx(); if (!c) return;
    try { var o = c.createOscillator(), g = c.createGain(), n = c.currentTime; o.type = "square"; o.frequency.setValueAtTime(freq, n);
      g.gain.setValueAtTime(0.0001, n); g.gain.exponentialRampToValueAtTime(0.08, n + 0.005); g.gain.exponentialRampToValueAtTime(0.0001, n + 0.06);
      o.connect(g); g.connect(c.destination); o.start(n); o.stop(n + 0.07); } catch (e) {}
  }
  // finite le balle: sul tabellone compaiono le risposte, una alla volta, col rumore delle palette che girano
  async function presentaRisposte(st) {
    var S = st.S;
    ST.accendiSolo(S, -1); ST.tutteNormali(S);
    await ST.largo(S, 800);
    ST.terzo(S, null, "Le balle sono pronte!", "Ecco le risposte…", "🤥");
    ST.pubblico(S, "applauso");
    await ST.dorme(600); ST.viaTerzo(S);
    await ST.suSchermo(S, 800);
    var titolo = st.t.el("div", { class: "bc-chi-sch", text: "📋 Ecco le risposte!" });
    var righe = tabellone(st, { entra: true, sotto: [ titolo ] });
    for (var k = 0; k < righe.length; k++) {
      await ST.dorme(k ? 350 : 300);
      if (!S.vivo()) return;
      righe[k].classList.remove("giu"); tic(520 + k * 40);
    }
    await ST.dorme(300);
    titolo.textContent = "🤫 Una sola è vera… quale?"; titolo.classList.add("pulsa");
    ST.FX.rullo(1.2);
    await ST.dorme(800);
  }
  // i voti sul tabellone: accanto a ogni risposta compaiono gli avatar di chi l'ha votata
  async function mostraVoti(st) {
    var S = st.S, el = st.t.el;
    ST.accendiSolo(S, -1); ST.tutteNormali(S);
    await ST.suSchermo(S, 800);
    var titolo = el("div", { class: "bc-chi-sch", text: "🗳️ Ecco i voti!" });
    var righe = tabellone(st, { sotto: [ titolo ] });
    for (var k = 0; k < righe.length; k++) {
      var chi = chiHaVotato(st, k);
      for (var q = 0; q < chi.length; q++) {
        await ST.dorme(250);
        if (!S.vivo()) return;
        righe[k]._voti.appendChild(fac(el, st.g[chi[q]])); tic(700 + q * 60);
      }
    }
    await ST.dorme(500);
    titolo.textContent = "🔍 E adesso… la verità!"; titolo.classList.add("pulsa");
    ST.pubblico(S, "piano");
    await ST.dorme(700);
  }

  async function turnoScrittura(st, i) {
    var S = st.S, g = st.g[i];
    schermoTurno(st, i, "scrive");
    await ST.stacco(S, i, "Passa il telefono a " + g.nome);
    await ST.aspettaTasto(S, "📱 Sono " + g.nome + (g.nome.length > 11 ? " ▶" : ", tocca a me ▶"));
    if (!S.vivo()) return;
    ST.accendiSolo(S, i); ST.testoLeggio(S, i, eProt(st, i) ? "🤫 la verità" : "✍️ scrive");
    await ST.suLeggio(S, i, 400);
    ST.lampo(S);
    if (eProt(st, i)) { st.d.rispostaVera = await apriBiglietto(st, i, { vero: true }); st.balle[i] = ""; }   // la verità, non una balla
    else st.balle[i] = await apriBiglietto(st, i, st.aiuti && st.aiuti[i] ? { aiuto: function (dai) { st.aiutiUsati = st.aiutiUsati.concat(st.aiuti[i]); dai(st.aiuti[i]); } } : undefined);
    if (!S.vivo()) return;
    st.fatti[i] = true;
    ST.testoLeggio(S, i, "✅ fatto"); ST.faccia(S, i, "esulta");
    schermoTurno(st, i, "scrive");
    await ST.dorme(650);
    ST.faccia(S, i, null);
  }

  async function turnoVoto(st, i) {
    var S = st.S, g = st.g[i];
    schermoTurno(st, i, "vota");
    await ST.stacco(S, i, "Passa il telefono a " + g.nome);
    await ST.aspettaTasto(S, "📱 Sono " + g.nome + (g.nome.length > 11 ? " ▶" : ", tocca a me ▶"));
    if (!S.vivo()) return;
    ST.accendiSolo(S, i); ST.testoLeggio(S, i, "🗳️ vota");
    await ST.suLeggio(S, i, 400);
    ST.lampo(S);
    st.voti[i] = await apriVoto(st, i);
    if (!S.vivo()) return;
    st.fatti[i] = true;
    ST.testoLeggio(S, i, "✅ votato"); ST.faccia(S, i, "pensa");
    schermoTurno(st, i, "vota");
    await ST.dorme(650);
    ST.faccia(S, i, null);
  }

  // ---- il foglio segreto, sopra lo studio (si chiude da solo: niente resta a vista quando si passa il telefono) ----
  // ms = il tempo (online): una barra che si accorcia; S._chiudiVelo lo chiude da fuori (il tempo è finito per tutti)
  function apriVelo(S, el, nodi, cls, ms) {
    var velo = el("div", { class: "bc-velo" }), carta = el("div", { class: "bc-carta" + (cls ? " " + cls : "") }, nodi);
    var toPoco = null, toSec = null;
    if (ms) {
      // la barra del tempo e, accanto, i secondi che mancano (negli ultimi 5 un tic per secondo)
      var barraT = el("i"), tempo = el("div", { class: "bc-tempo" }, [barraT]), sec = el("b", { class: "bc-sec" });
      carta.insertBefore(el("div", { class: "bc-tempo-riga" }, [tempo, sec]), carta.firstChild);
      var parti = function () { if (barraT._via) return; barraT._via = 1; barraT.style.transition = "transform " + ms + "ms linear"; barraT.style.transform = "scaleX(0)"; };
      requestAnimationFrame(function () { requestAnimationFrame(parti); }); setTimeout(parti, 120);
      toPoco = setTimeout(function () { tempo.classList.add("poco"); sec.classList.add("poco"); }, Math.max(0, ms - 10000));
      var fineT = Date.now() + ms, ultimo = -1;
      var segna = function () {
        // il foglio non c'è più (es. nella Sala l'host è sparito e il core ha portato tutti fuori): il tempo si ferma, niente tic
        if (ultimo >= 0 && !document.body.contains(velo)) { clearTimeout(toPoco); clearInterval(toSec); return; }
        var s = Math.max(0, Math.ceil((fineT - Date.now()) / 1000)); if (s === ultimo) return;
        ultimo = s; sec.textContent = s;
        if (s > 0 && s <= 5) tic(980);
      };
      segna(); toSec = setInterval(segna, 250);
    }
    velo.appendChild(carta); S.vista.appendChild(velo);
    S.rec.classList.remove("on");
    requestAnimationFrame(function () { velo.classList.add("on"); });
    setTimeout(function () { velo.classList.add("on"); }, 90);
    return { velo: velo, carta: carta, chiudi: function (poi) {
      clearTimeout(toPoco); clearInterval(toSec); S._chiudiVelo = null;
      try { if (document.activeElement) document.activeElement.blur(); } catch (e) {}
      velo.classList.add("via");
      setTimeout(function () { velo.classList.remove("on"); setTimeout(function () { if (velo.parentNode) velo.parentNode.removeChild(velo); poi(); }, 260); }, 300);
    } };
  }
  // tante risposte lunghe su un telefono piccolo: le scritte si stringono quanto basta per stare tutte nello schermo, senza scorrere
  // (per gradi: scritte più piccole, notizia più piccola, risposte su due colonne, notizia nascosta: è già sul maxischermo)
  // lungo = la risposta più lunga: si misura con quella già dentro la notizia (quando si tocca una risposta la notizia si allunga)
  function adatta(v, tante, notizia, lungo) {
    var cs = getComputedStyle(v.velo), pad = (parseFloat(cs.paddingTop) || 0) + (parseFloat(cs.paddingBottom) || 0);
    var buchi = notizia ? [].slice.call(notizia.querySelectorAll(".bc-buco")) : [];
    var prima = buchi.map(function (b) { return [b.textContent, b.classList.contains("pieno")]; });
    if (buchi.length && lungo) mettiNeiBuchi(notizia, lungo);
    var troppo = function () { return v.carta.offsetHeight > v.velo.clientHeight - pad; }, fs = 16;
    var stringi = function () { fs = 16; v.carta.style.setProperty("--fs", fs + "px"); while (troppo() && fs > 12) { fs--; v.carta.style.setProperty("--fs", fs + "px"); } };
    (function () {
      if (!tante && SG.computer && SG.computer() && v.carta.querySelector(".bc-scelta")) {   // (22 dic 2026: solo sul computer; sul telefono la misura è quella della partita piena, anche in 3)
        var g = 22; v.carta.classList.add("larga"); v.carta.style.setProperty("--fsg", g + "px");
        while (!troppo() && g < 30) { g++; v.carta.style.setProperty("--fsg", g + "px"); }
        if (troppo() && g > 22) { g--; v.carta.style.setProperty("--fsg", g + "px"); }
        if (troppo()) v.carta.classList.remove("larga"); else return;
      }
      stringi(); if (!troppo()) return;
      v.carta.classList.add("piccola"); stringi(); if (!troppo()) return;
      if (tante) { v.carta.classList.add("due"); stringi(); if (!troppo()) return; }
      if (window.SGStudio && SGStudio.piatto) {   // (senza studio: notizia piccola, scritte fino a 11 px, mai la notizia nascosta)
        v.carta.classList.add("mini"); fs = 12; v.carta.style.setProperty("--fs", fs + "px");
        while (troppo() && fs > 11) { fs -= 0.5; v.carta.style.setProperty("--fs", fs + "px"); }
        return;
      }
      v.carta.classList.add("senza"); stringi();   // senza la notizia c'è più posto: le scritte tornano grandi quanto si può
    })();
    if (buchi.length && lungo) buchi.forEach(function (b, n) { b.textContent = prima[n][0]; b.classList.toggle("pieno", prima[n][1]); });
  }
  function testaSegreta(el, g) { return el("div", { class: "bc-chi" }, [ fac(el, g), el("b", { style: g.nome.length > 12 ? "font-size:16px;overflow-wrap:anywhere" : "", text: g.nome }), el("small", { text: "🤫 guarda solo tu" }) ]); }
  var AVVISO_VERA = "😱 Troppo vicina alla risposta vera! Inventa una balla diversa.";

  // scrivere la balla: la notizia col buco, la penna, "Fatto". Restituisce la balla (o "" se il tempo finisce col foglio vuoto).
  // o.ms = il tempo (online); o.avviso = un avviso subito; o.verita = false quando la verità la sa solo l'host (online);
  // o.vero = «Parliamo di te»: il protagonista scrive la VERITÀ su di sé (niente controllo)
  function apriBiglietto(st, i, o) {
    var S = st.S, el = st.t.el, g = st.g[i]; o = o || {};
    return new Promise(function (fine) {
      var chiuso = false, toFine = null, doppia = !!st.d.doppia;   // (la Balla Finale: due campi, uno per pezzo)
      var campi = (doppia ? [1, 2] : [0]).map(function (n) {
        return el("textarea", { class: "bc-penna", maxlength: String(MAX_BALLA), rows: doppia ? "1" : "2", autocomplete: "off", autocapitalize: "none", spellcheck: "true",
          enterkeyhint: n === 1 ? "next" : "done", placeholder: o.vero ? "scrivi qui la verità…" : n === 1 ? "il primo pezzo…" : n === 2 ? "il secondo pezzo…" : "scrivi qui la tua balla…" });
      });
      // ✍️ (20 nov 2026, il proprietario: «così tutti sanno dall'inizio che hanno 50 lettere») il conto delle lettere che restano,
      // da subito: «50 lettere», poi «ancora 49 lettere»… e a zero «niente più lettere»; verso la fine si colora
      var inp = campi[0], conte = campi.map(function () { return el("div", { class: "bc-conta", text: MAX_BALLA + " lettere" }); });
      function scriviConto(c, n) {
        var resta = Math.max(0, MAX_BALLA - c.value.length);
        var tx = !c.value.length ? MAX_BALLA + " lettere" : resta > 1 ? "ancora " + resta + " lettere" : resta === 1 ? "ancora 1 lettera" : "niente più lettere";
        if (conte[n].textContent !== tx) conte[n].textContent = tx;
        conte[n].classList.toggle("on", resta <= 10); conte[n].classList.toggle("poche", resta <= 3);
      }
      var avviso = el("div", { class: "bc-avviso" });
      var ok = el("button", { class: "btn btn-primario bc-ok", text: o.ms ? "✅ Fatto!" : "✅ Fatto, nascondi", disabled: "disabled" });
      var anteprima = ritaglio(el, st, null, false), buchi = anteprima.querySelectorAll(".bc-buco");
      function valore() { var p = campi.map(function (c) { return pulisci(c.value); }); return doppia ? (p[0] && p[1] ? p[0] + SEP + p[1] : "") : p[0]; }
      function aggiorna() {
        campi.forEach(function (c, n) {
          var v = pulisci(c.value), b = buchi[n];
          scriviConto(c, n);
          if (b) { b.textContent = v; b.classList.toggle("pieno", !!v); }   // la balla si vede già dentro la notizia
        });
        ok.disabled = !valore();
        avviso.classList.remove("on");
        grandeNotizia();
      }
      function chiudi(v) {
        if (chiuso) return; chiuso = true; ok.disabled = true; clearTimeout(toFine);
        if (vv) vv.removeEventListener("resize", tastiera);
        window.removeEventListener("sg-tastiera", tastiera); window.removeEventListener("resize", tastiera);
        v0.chiudi(function () { fine(v); });
      }
      // ⌨️ con la tastiera aperta (12 nov 2026, serata in 8: «il giornale diventa piccolissimo»): lo dice il core (html.tastiera);
      // la notizia prende TUTTO il posto sopra il campo e si scrive grande quanto ci sta; il campo e «Fatto» stanno in una riga sotto
      var vv = window.visualViewport;
      function tastiera() {
        if (chiuso) return;
        var su = document.documentElement.classList.contains("tastiera") || (window.innerHeight || 999) < 470;   // (20 nov 2026: anche i telefoni bassi)
        v0.carta.classList.toggle("tastiera", su); v0.velo.classList.toggle("tastiera", su);
        ok.textContent = su ? "✅ Fatto" : o.ms ? "✅ Fatto!" : "✅ Fatto, nascondi";
        grandeNotizia();
      }
      function grandeNotizia() {   // la scritta più grande con cui la notizia (con la balla dentro) sta tutta nel suo riquadro
        var n = anteprima.querySelector(".bc-notizia"); if (!n || !v0) return;
        if (!v0.carta.classList.contains("tastiera")) { n.style.fontSize = ""; return; }
        var lo = 14, hi = 40;
        while (hi - lo > 1) { var m = (lo + hi) >> 1; n.style.fontSize = m + "px"; if (anteprima.scrollHeight > anteprima.clientHeight + 1) hi = m; else lo = m; }
        n.style.fontSize = lo + "px";
      }
      function finito() {
        if (chiuso) return;
        var v = valore();
        if (!v) { var vuoto = campi.filter(function (c) { return !pulisci(c.value); })[0]; if (vuoto) try { vuoto.focus({ preventScroll: true }); } catch (e) {} return; }
        if (!o.vero && o.verita !== false && st.d.rispostaVera && eLaVeritaR(v, st.d.rispostaVera, doppia)) {   // ha scritto proprio la verità: deve inventare un'altra cosa
          avviso.textContent = avvisoVera(st); campi.forEach(function (c) { c.value = ""; }); aggiorna(); avviso.classList.add("on");
          try { inp.focus({ preventScroll: true }); } catch (e) {}
          return;
        }
        try { if (navigator.vibrate) navigator.vibrate(12); } catch (e) {}
        chiudi(v);
      }
      campi.forEach(function (c, n) {
        c.addEventListener("input", aggiorna);
        c.addEventListener("keydown", function (e) {   // a capo: dal primo pezzo si passa al secondo
          if (e.key !== "Enter") return; e.preventDefault();
          if (doppia && n === 0 && !pulisci(campi[1].value)) { try { campi[1].focus({ preventScroll: true }); } catch (x) {} } else finito();
        });
      });
      ok.addEventListener("click", finito);
      var scrivi = el("label", { class: "bc-scrivi" + (o.vero ? " vero" : "") + (doppia ? " doppia" : "") }, [
        el("span", { class: "bc-et", text: o.vero ? "🤫 Scrivi la VERITÀ: gli altri dovranno trovarla!" : doppia ? "✍️ La tua balla: inventa tutti e due i pezzi!" : "✍️ La tua balla: deve sembrare vera!" }) ]);
      campi.forEach(function (c, n) {
        if (doppia) scrivi.appendChild(el("div", { class: "bc-pezzo" }, [ el("span", { class: "nn", text: String(n + 1) }), el("div", { class: "cc" }, [ c, conte[n] ]) ]));
        else { scrivi.appendChild(c); scrivi.appendChild(conte[n]); }
      });
      // 🙏 «Aiutami a mentire»: il tasto, poi le balle pronte; toccandone una si scrive nel campo (si può anche cambiare)
      var aiutoBox = null;
      if (o.aiuto && !o.vero) {
        var bA = el("button", { class: "bc-aiuto", type: "button", text: "🙏 Aiutami a mentire" });
        aiutoBox = el("div", { class: "bc-aiuto-box" }, [ bA ]);
        bA.addEventListener("click", function () {
          if (bA.disabled || chiuso) return;
          bA.disabled = true; bA.textContent = "🙏 Un attimo…"; vibra(8);
          o.aiuto(function (balle) {
            if (chiuso) return;
            balle = (balle || []).filter(Boolean);
            if (!balle.length) { aiutoBox.style.display = "none"; return; }
            while (aiutoBox.firstChild) aiutoBox.removeChild(aiutoBox.firstChild);
            aiutoBox.appendChild(el("span", { class: "bc-aiuto-et", text: balle.length > 1 ? "🙏 Scegline una (nessuno lo saprà):" : "🙏 Eccone una (nessuno lo saprà):" }));
            balle.forEach(function (b) {
              var x = el("button", { class: "bc-aiuto-b", type: "button", text: vis(b) });
              x.addEventListener("click", function () {
                if (chiuso) return;
                var pz = doppia ? dueDi(b) : [b];
                campi.forEach(function (c, n) { c.value = String(pz[n] || "").trim().slice(0, MAX_BALLA); });
                [].forEach.call(aiutoBox.querySelectorAll(".bc-aiuto-b"), function (y) { y.classList.toggle("sel", y === x); });
                aggiorna(); vibra(8);
              });
              aiutoBox.appendChild(x);
            });
          });
        });
      }
      var v0 = apriVelo(S, el, [ testaSegreta(el, g), anteprima, scrivi, aiutoBox, avviso, ok ].filter(Boolean), doppia ? "doppia" : "", o.ms);
      if (o.avviso) { avviso.textContent = o.avviso; avviso.classList.add("on"); }
      if (vv) vv.addEventListener("resize", tastiera);
      window.addEventListener("sg-tastiera", tastiera); window.addEventListener("resize", tastiera); tastiera();
      S._chiudiVelo = function () { chiudi(valore()); };   // il tempo è finito: vale quello che c'è scritto (nella Balla Finale, se ci sono tutti e due i pezzi)
      S._veloFase = "scrittura";
      if (o.ms) toFine = setTimeout(S._chiudiVelo, o.ms);
      setTimeout(function () { try { inp.focus({ preventScroll: true }); } catch (e) {} }, 650);
    });
  }

  // votare: tutte le risposte, la propria balla non si può scegliere. Restituisce la scelta (o null se il tempo finisce).
  // o.mia(sc) = è la mia balla? (online la riconosco dal testo che ho scritto); o.ms = il tempo; o.avviso = un avviso subito
  function apriVoto(st, i, o) {
    var S = st.S, el = st.t.el, g = st.g[i]; o = o || {};
    var mia = o.mia || function (sc) { return (sc.autori || []).indexOf(i) >= 0; };
    return new Promise(function (fine) {
      var scelto = null, chiuso = false, bottoni = [], toFine = null;
      var ok = el("button", { class: "btn btn-primario bc-ok", text: "🗳️ Voto questa", disabled: "disabled" });
      var tante = st.scelte.length > 6;
      var lista = el("div", { class: "bc-scelte" + (tante ? " tante" : "") });
      var notizia = ritaglio(el, st, null, false);
      // la mia balla: grigia, con "✍️ la tua", non si tocca (online può arrivare dopo, se ho ricaricato la pagina)
      function segnaMia(b, sc) {
        if (!mia(sc) || b._mia) return;
        b._mia = true; b.disabled = true; b.classList.add("mia"); b.classList.remove("sel");
        b.appendChild(el("span", { class: "tag", text: "✍️ la tua" }));
        if (scelto === bottoni.indexOf(b)) { scelto = null; ok.disabled = true; anteprima(null); }
      }
      // la risposta toccata si legge già dentro la notizia
      function anteprima(testo) { mettiNeiBuchi(notizia, testo || null); }
      st.scelte.forEach(function (sc, k) {
        var b = el("button", { class: "bc-scelta" }, [ el("span", { class: "n", text: String(k + 1) }), el("span", { class: "tx", text: vis(sc.testo) }) ]);
        b.addEventListener("click", function () {
          if (chiuso || b._mia) return;
          scelto = k; bottoni.forEach(function (x, kk) { x.classList.toggle("sel", kk === k); });
          ok.disabled = false; anteprima(sc.testo);
          try { if (navigator.vibrate) navigator.vibrate(8); } catch (e) {}
        });
        bottoni.push(b); lista.appendChild(b);
      });
      bottoni.forEach(function (b, k) { segnaMia(b, st.scelte[k]); });
      S._segnaMia = function () { var n = bottoni.filter(function (b) { return b._mia; }).length; bottoni.forEach(function (b, k) { segnaMia(b, st.scelte[k]); }); if (bottoni.filter(function (b) { return b._mia; }).length !== n) rifai(); };
      var lungo = st.scelte.reduce(function (a, sc) { return sc.testo.length > a.length ? sc.testo : a; }, "");
      function rifai() {
        if (!v0 || chiuso || !v0.carta.isConnected) return;
        ["larga", "piccola", "due", "mini", "senza"].forEach(function (c) { v0.carta.classList.remove(c); });
        v0.carta.style.removeProperty("--fs"); v0.carta.style.removeProperty("--fsg");
        adatta(v0, tante, notizia, lungo);
      }
      function chiudi(k) { if (chiuso) return; chiuso = true; clearTimeout(toFine); S._segnaMia = null; window.removeEventListener("resize", rifai); v0.chiudi(function () { fine(k); }); }
      ok.addEventListener("click", function () { if (scelto != null) chiudi(scelto); });
      var avviso = el("div", { class: "bc-avviso" + (o.avviso ? " on" : ""), text: o.avviso || "" });
      var v0 = apriVelo(S, el, [ testaSegreta(el, g), notizia, avviso,
        el("div", { class: "bc-et", text: "🔍 Qual è la risposta VERA?" }), lista, ok ], st.scelte.length > 5 ? "stretta" : "", o.ms);
      adatta(v0, tante, notizia, lungo);
      // (anche quando lo schermo cambia misura, es. la tastiera che si chiude appena si passa al voto)
      try { document.fonts.ready.then(rifai); } catch (e) {}
      window.addEventListener("resize", rifai); setTimeout(rifai, 400); setTimeout(rifai, 1200);
      S._chiudiVelo = function () { chiudi(null); };   // il tempo è finito: niente voto
      S._veloFase = "voto";
      if (o.ms) toFine = setTimeout(S._chiudiVelo, o.ms);
    });
  }

  // =========================================================
  //  LA RIVELAZIONE (14 dic 2026, il proprietario: «Mi piacciono questi miglioramenti che vuoi apportare»): niente voti
  //  prima; le balle si scoprono UNA alla volta, in un ordine deciso da chi tiene la partita (quelle senza voti passano
  //  svelte, sempre una alla volta, mai in gruppo); alla fine restano DUE risposte, la verità e una balla, e solo lì si
  //  scopre quale è vera. Fino ai due timbri scene, tempi e scritte sono uguali in ogni esito
  // =========================================================
  // il piano: le balle prima del finale (mescolate) e le due del finale a due (in ordine a caso). La balla del finale: di
  // solito la più votata, a volte un'altra votata (così la regola non si legge); se nessuna è votata, una a caso
  function pianoRivela(scelte, conta) {
    var ks = scelte.map(function (_, k) { return k; }), kV = ks.filter(function (k) { return scelte[k].vera; })[0];
    var balle = ks.filter(function (k) { return k !== kV; });
    if (kV == null) return { ordine: mescola(balle), duello: [] };
    if (!balle.length) return { ordine: [], duello: [kV] };
    var votate = balle.filter(function (k) { return conta[k] > 0; }), kD;
    if (votate.length) {
      var max = Math.max.apply(null, votate.map(function (k) { return conta[k]; }));
      var top = votate.filter(function (k) { return conta[k] === max; }), altre = votate.filter(function (k) { return conta[k] < max; });
      kD = altre.length && Math.random() < 0.3 ? mescola(altre)[0] : mescola(top)[0];
    } else kD = mescola(balle)[0];
    return { ordine: mescola(balle.filter(function (k) { return k !== kD; })), duello: Math.random() < 0.5 ? [kV, kD] : [kD, kV] };
  }
  async function rivelazione(st) {
    var S = st.S, el = st.t.el;
    ST.accendiSolo(S, -1); ST.tutteNormali(S);
    st.conta = st.scelte.map(function () { return 0; });
    st.voti.forEach(function (v) { if (v != null) st.conta[v]++; });
    var piano = pianoRivela(st.scelte, st.conta);
    await ST.suSchermo(S, 800);
    tabellone(st, { sotto: [ el("div", { class: "bc-chi-sch", text: "🗳️ Hanno votato tutti!" }) ] });
    await ST.aspettaTasto(S, "Scopriamo la verità 🔍");
    if (!S.vivo()) return;
    st.g.forEach(function (g, i) { ST.puntiLeggio(S, i, P(g.punti), 0); });
    for (var q = 0; q < piano.ordine.length; q++) { if (!S.vivo()) return; await mostraScelta(st, piano.ordine[q]); }
    if (!S.vivo()) return;
    await mostraDuello(st, piano.duello, "tutto");
  }
  function vibra(x) { try { if (navigator.vibrate) navigator.vibrate(x); } catch (e) {} }
  // un biglietto della rivelazione: il testo e il timbro ancora nascosto (si scrive solo quando si timbra: prima, verità e
  // balla sono identiche), sotto le faccine di chi l'ha votata e lo spazio per i punti
  function pezzoRiv(st, k) {
    var el = st.t.el, sc = st.scelte[k], lt = vis(sc.testo).length, timbro = el("div", { class: "bc-timbro" });
    var big = el("div", { class: "bc-big" + (st.ride && st.rideFn ? " con-ride" : "") + (lt > 70 ? " lunghissima" : lt > 34 ? " lunga" : "") }, [ el("span", { class: "tx", text: vis(sc.testo) }), timbro ]);
    return { k: k, big: big, timbro: timbro, gente: el("div", { class: "bc-gente" }), sotto: el("div", { class: "bc-sotto" }), votanti: chiHaVotato(st, k) };
  }
  // i gettoni di chi l'ha votata, uno alla volta (ritmo 0 = tutti subito)
  async function mettiVotanti(st, p, ritmo) {
    var el = st.t.el;
    for (var q = 0; q < p.votanti.length; q++) {
      if (ritmo) { await ST.dorme(q ? ritmo : 350); if (!st.S.vivo()) return; }
      var v = p.votanti[q];
      p.gente.appendChild(el("span", { class: "bc-votante grande" }, [ fac(el, st.g[v]), el("span", { text: st.g[v].nome }) ]));
      if (ritmo) tic(700 + q * 60);
    }
    if (!p.votanti.length) p.gente.appendChild(el("span", { class: "bc-nessuno", text: "Nessuno l'ha votata" }));
  }
  function scrittaTimbro(st, sc) { var di = "Balla di " + nomi(st, sc.autori || []); return sc.vera ? "Verità!" : sc.casa || !(sc.autori || []).length ? "Balla della redazione" : di.length > 27 ? "Balla!" : di; }   // (coi nomi lunghi basta «Balla!»: chi l'ha scritta si legge subito sotto)

  function chiHaVotato(st, k) { var l = []; st.voti.forEach(function (v, i) { if (v === k) l.push(i); }); return l; }
  function quanti(n) { return ["", "uno", "due", "tre", "quattro", "cinque", "sei", "sette", "otto"][n] || String(n); }
  function nomi(st, lista) { var n = lista.map(function (i) { return st.g[i].nome; }); return n.length < 2 ? n.join("") : n.slice(0, -1).join(", ") + " e " + n[n.length - 1]; }

  // ✈️ i punti che volano dal palco al riquadro in alto di chi li prende (solo spettacolo: i numeri cambiano coi punti del round)
  function volaPunti(S, i, testo, da, delta) {
    var X = S.L && S.L[i]; if (!X || !X.el || !da || !da.getBoundingClientRect) return;
    var a = da.getBoundingClientRect(), b = X.el.getBoundingClientRect(); if (!a.width || !b.width) return;
    var v = document.createElement("div"); v.className = "bc-volapunti"; v.textContent = testo;
    v.style.left = Math.round(a.left + a.width / 2) + "px"; v.style.top = Math.round(a.top + a.height / 2) + "px";
    document.body.appendChild(v);
    requestAnimationFrame(function () { requestAnimationFrame(function () {
      v.style.transform = "translate(" + Math.round(b.left + b.width / 2 - a.left - a.width / 2) + "px," + Math.round(b.top + b.height / 2 - a.top - a.height / 2) + "px) scale(.55)"; v.style.opacity = ".15"; }); });
    setTimeout(function () { if (v.parentNode) v.parentNode.removeChild(v); X.el.classList.remove("bc-preso"); void X.el.offsetWidth; X.el.classList.add("bc-preso");
      if (delta) ST.puntiLeggio(S, i, (X.valore || 0) + delta, delta); }, 900);   // (il riquadro conta i punti appena arrivano)
  }
  // 🎬 la rivelazione «A» (20 nov 2026, scelta dal proprietario): in alto la notizia (la verità alla fine si stampa dentro),
  // al centro il biglietto grande, sotto le faccine di chi ci è cascato (o di chi l'ha trovata), il timbro, chi l'ha scritta
  // coi punti che volano sul suo riquadro. Il palco riempie lo schermo.
  function mostraScelta(st, k, online) {
    var S = st.S, el = st.t.el;
    return new Promise(async function (fine) {
      ST.fermaTimer(S); ST.vuota(S.sch);
      var p = pezzoRiv(st, k), notizia = ritaglio(el, st, null, false);
      var palco = el("div", { class: "bc-sch riv riv2" }, [
        el("div", { class: "bc-riv-testa" }, [ notizia ]),
        el("div", { class: "bc-giro", text: "Chi l'ha votata?" }),
        el("div", { class: "bc-riv-centro" }, [ p.big ]),
        el("div", { class: "bc-riv-gente" }, [ p.gente ]), p.sotto ]);
      if (p.votanti.length > 3 && (window.innerHeight || 640) < 760) p.gente.classList.add("fitta");   // (23 dic 2026: dal quarto voto in poi «L'ha scritta» copriva l'ultimo nome)
      S.sch.appendChild(palco); staSopraBarra(S, palco, 1, null, true);
      await mettiVotanti(st, p, 450);
      if (!S.vivo()) return fine();
      await ST.dorme(p.votanti.length ? 450 : 250);
      if (!S.vivo()) return fine();
      timbra(st, p, notizia);
      if (p.votanti.length) vibra(15);
      await ST.dorme(p.votanti.length ? 1200 : 700);
      if (!online && (p.votanti.length || (st.ride && st.rideFn))) await ST.aspettaTasto(S, "Avanti ▶");
      fine();
    });
  }
  // il finale a due: la verità e una balla, una sopra l'altra (sul computer una accanto all'altra); i gettoni di chi le ha
  // votate, un attimo di attesa, poi i due timbri insieme. fase: "tutto" (stesso telefono), "attesa" (online: fino
  // all'attesa) o "timbri" (online: i timbri; chi arriva adesso vede il palco già pronto, senza animazioni)
  function mostraDuello(st, ks, fase, R) {
    var S = st.S, el = st.t.el;
    return new Promise(async function (fine) {
      var c = R && R.duello;
      if (!(c && c.kR === st.kR && c.palco && c.palco.isConnected)) {
        ST.fermaTimer(S); ST.vuota(S.sch);
        var notizia = ritaglio(el, st, null, false), pz = ks.map(function (k) { return pezzoRiv(st, k); });
        var tit = el("div", { class: "bc-giro", text: pz.length > 1 ? "🤔 Una è vera, l'altra è una balla" : "…e la risposta vera era" });
        var palco = el("div", { class: "bc-sch riv riv2 bc-duello" }, [ el("div", { class: "bc-riv-testa" }, [ notizia ]), tit,
          el("div", { class: "bc-coppia" }, pz.map(function (p) { return el("div", { class: "bc-duo" }, [ p.big, p.gente, p.sotto ]); })) ]);
        S.sch.appendChild(palco); staSopraBarra(S, palco, 1, null, true);
        c = { kR: st.kR, palco: palco, notizia: notizia, p: pz, tit: tit };
        if (R) R.duello = c;
        for (var n = 0; n < pz.length; n++) { await mettiVotanti(st, pz[n], fase === "timbri" ? 0 : 450); if (!S.vivo()) return fine(); }
        if (fase !== "timbri") {
          await ST.dorme(400); if (!S.vivo()) return fine();
          tit.textContent = "🤔 Quale sarà la verità?"; tit.classList.add("pulsa"); ST.FX.rullo(1.3); ST.pubblico(S, "piano");
        }
      }
      if (fase === "attesa") return fine();
      if (fase === "tutto") { await ST.dorme(1300); if (!S.vivo()) return fine(); }
      c.tit.classList.remove("pulsa"); c.tit.textContent = pz && pz.length === 1 || c.p.length === 1 ? "…e la risposta vera era" : "✨ Ecco la verità!";
      c.p.forEach(function (p) { p.votanti = chiHaVotato(st, p.k); timbra(st, p, c.notizia); });
      vibra([30, 40, 60]);
      await ST.dorme(1400);
      if (fase === "tutto") await ST.aspettaTasto(S, "Avanti ▶");
      fine();
    });
  }
  // il timbro di una risposta e quello che segue: le faccine, chi l'ha scritta coi punti che volano, la verità stampata nella notizia
  function timbra(st, p, notizia) {
    var S = st.S, el = st.t.el, k = p.k, sc = st.scelte[k], votanti = p.votanti, gente = p.gente, sotto = p.sotto, biglietto = p.big, scritta = scrittaTimbro(st, sc);
    p.timbro.textContent = scritta;
    p.timbro.className = "bc-timbro " + (sc.vera ? "vero" : "balla") + (scritta.length > 12 ? " lungo" : "") + " on";
    if (sc.vera) biglietto.classList.add("vera");
    var m = moltiplica(st.giro, st.giri, st.d.doppia);
    // «😂 Che balla!»: appena il timbro dice «Balla» si può ridere (non della propria)
    if (!sc.vera && st.ride && st.rideFn) biglietto.appendChild(bottoneRide(st, k, false));
    if (sc.vera) {
        var am = st.d.amici;
        // la risposta vera si stampa dentro la notizia, in alto
        mettiNeiBuchi(notizia, sc.testo); notizia.classList.add("stampata");
        if (votanti.length) {
          var pv = el("div", { class: "bc-premio si", text: "+" + fmtP(2 * m) + " punti a " + nomi(st, votanti) });
          sotto.appendChild(pv);
          votanti.forEach(function (v2, n2) { setTimeout(function () { volaPunti(S, v2, "+" + fmtP(2 * m), gente.children[n2] || pv, P(2 * m)); }, 350 + n2 * 120); });
          if (am) { var po = el("div", { class: "bc-premio si oro", text: "+" + fmtP(votanti.length * m) + " a " + st.d.protNome + ": " + (votanti.length === 1 ? "l'ha capita 1 amico" : "l'hanno capita in " + quanti(votanti.length)) });
            sotto.appendChild(po); if (st.d.prot >= 0) setTimeout(function () { volaPunti(S, st.d.prot, "+" + fmtP(votanti.length * m), po, P(votanti.length * m)); }, 600); }
          gente.querySelectorAll(".bc-votante").forEach(function (n) { n.classList.add("giusto"); });
          votanti.forEach(function (v) { ST.faccia(S, v, "evviva"); });
          ST.pubblico(S, "ovazione"); ST.coriandoli();
        } else {
          sotto.appendChild(el("div", { class: "bc-premio no", text: am ? "Nessuno conosce davvero " + st.d.protNome + "! 😱" : "Nessuno ha trovato la verità! 😱" }));
          ST.pubblico(S, "ohh");
        }
        if (am && st.d.prot >= 0) ST.faccia(S, st.d.prot, votanti.length ? "evviva" : "esploso");
      } else {
        gente.querySelectorAll(".bc-votante").forEach(function (n) { n.classList.add("cascato"); });
        votanti.forEach(function (v) { ST.faccia(S, v, "esploso"); });
        sc.autori.forEach(function (a) { ST.faccia(S, a, "esulta"); });
        if (sc.casa || !sc.autori.length) {   // una balla della redazione: nessuno prende punti
          sotto.appendChild(el("div", { class: "bc-autore" }, [ el("small", { text: "L'ha scritta" }),
            el("div", { class: "bc-redazione", text: "🗞️ la redazione" }) ]));
        } else {
          var guadagno = sc.autori.map(function (a) { return votanti.filter(function (v) { return v !== a; }).length * m; });
          var schede = sc.autori.map(function (a, n) { return el("div", { class: "bc-autore-sch" }, [ fac(el, st.g[a], "esulta"),
            el("div", { class: "tx" }, [ el("small", { text: sc.autori.length > 1 ? "L'hanno scritta in " + quanti(sc.autori.length) : "L'ha scritta" }), el("b", { text: st.g[a].nome }),
              el("span", { class: "pp", text: guadagno[n] ? "+" + fmtP(guadagno[n]) : "+0" }) ]) ]); });
          // 🤝 (14 dic 2026) due (o più) hanno scritto la stessa balla: si legge bene che è di tutti e due, e i punti vanno a tutti
          if (sc.autori.length > 1) sotto.appendChild(el("div", { class: "bc-stessa", text: "🤝 Stessa balla! L'hanno scritta " + (sc.autori.length === 2 ? "in due" : "in " + quanti(sc.autori.length)) + ": " + nomi(st, sc.autori) }));
          sotto.appendChild(el("div", { class: "bc-autore" }, schede));
          sc.autori.forEach(function (a, n) { if (guadagno[n]) setTimeout(function () { volaPunti(S, a, "+" + fmtP(guadagno[n]), schede[n], P(guadagno[n])); }, 450 + n * 150); });
        }
        ST.pubblico(S, "ohh");
      }
  }

  // le balle a cui non ha creduto nessuno (sul maxischermo, tutte insieme)
  async function schermoIgnorate(st, lista, online) {
    var S = st.S, el = st.t.el;
    ST.fermaTimer(S); ST.vuota(S.sch);
    var righe = el("div", { class: "bc-ignorate" }), ride = st.ride && st.rideFn;
    lista.forEach(function (k, n) {
      var sc = st.scelte[k], r = el("div", { class: "bc-ign" }, [ el("span", { class: "tx", text: vis(sc.testo) }), el("span", { class: "di", text: sc.autori.length > 1 ? "🤝 " + nomi(st, sc.autori) + " · stessa balla" : sc.autori.length ? nomi(st, sc.autori) : "🗞️ redazione" }),
        ride ? bottoneRide(st, k, true) : null ]);
      r.style.animationDelay = (n * 0.12) + "s"; righe.appendChild(r);
    });
    var box = el("div", { class: "bc-sch bc-ign-sch" }, [ el("div", { class: "bc-riv-testa" }, [ ritaglio(el, st, null, false) ]),
      el("div", { class: "bc-chi-sch", text: "🙄 Nessuno ci è cascato" }), righe,
      ride ? el("div", { class: "bc-giro", text: "😂 Fanno ridere? Toccate 😂" }) : null ]);
    S.sch.appendChild(box); staSopraBarra(S, box, 1);
    ST.pubblico(S, "piano");
    if (!online) await ST.aspettaTasto(S, "E adesso le balle che hanno ingannato ▶");
  }

  // ---- «😂 Che balla!»: il tasto delle risate su una balla ----
  // st.rideFn(k) = conta la risata (false = non si può: già fatto, o troppi tocchi); st.hoRiso(k) = online, l'ho già fatto;
  // st.miaBalla(sc) = online, l'ho scritta io (non si ride della propria). piccolo = nella lista delle balle ignorate
  function bottoneRide(st, k, piccolo) {
    var el = st.t.el, sc = st.scelte[k], mia = !!(st.miaBalla && st.miaBalla(sc));
    var b = el("button", { class: "bc-ride" + (piccolo ? " pic" : ""), type: "button", "aria-label": "Che balla!" }, [
      el("span", { class: "em", text: "😂" }), piccolo ? null : el("span", { class: "rt", text: mia ? "La tua" : "Che balla!" }), el("b", { class: "nn" }) ]);
    b._n = 0;
    if (mia) { b.disabled = true; b.classList.add("mia"); }   // (della propria balla non si ride)
    segnaRide(b, (st.risate && st.risate[k]) || 0, st.hoRiso && st.hoRiso(k), true);
    b.addEventListener("click", function () {
      if (b.disabled) return;
      if (!st.rideFn(k)) { b.classList.remove("no"); void b.offsetWidth; b.classList.add("no"); return; }
      try { if (navigator.vibrate) navigator.vibrate(10); } catch (e) {}
      risatina();
      segnaRide(b, st.risate[k], st.hoRiso && st.hoRiso(k));
    });
    if (st.rideBtn) st.rideBtn[k] = b;
    return b;
  }
  // il numero di 😂 (a ogni risata in più vola su una faccina); mio = l'ho già toccato io
  function segnaRide(b, n, mio, subito) {
    if (!subito) for (var q = b._n; q < Math.min(n, b._n + 4); q++) vola(b, q - b._n);
    b._n = n;
    var nn = b.querySelector(".nn"), tx = n ? String(n) : "";
    if (nn.textContent !== tx) nn.textContent = tx;
    b.classList.toggle("mio", !!mio);
  }
  function vola(b, q) {
    var f = document.createElement("span"); f.className = "bc-vola"; f.textContent = "😂";
    f.style.left = (25 + Math.random() * 50) + "%"; f.style.animationDelay = (q * 0.12) + "s";
    b.appendChild(f); setTimeout(function () { if (f.parentNode) f.parentNode.removeChild(f); }, 1500);
  }
  function risatina() {   // "ah-ah-ah": tre note che scendono
    var c = SG.audioCtx && SG.audioCtx(); if (!c) return;
    try { [880, 740, 622].forEach(function (f, i) { var o = c.createOscillator(), g = c.createGain(), n = c.currentTime + i * 0.09;
      o.type = "triangle"; o.frequency.setValueAtTime(f, n); g.gain.setValueAtTime(0.0001, n); g.gain.exponentialRampToValueAtTime(0.09, n + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, n + 0.08);
      o.connect(g); g.connect(c.destination); o.start(n); o.stop(n + 0.09); }); } catch (e) {}
  }

  // ---- la Balla d'oro del round: la balla con più 😂, sul maxischermo (+1 a chi l'ha scritta) ----
  async function schermoOro(st, oro, online) {
    var S = st.S, el = st.t.el; if (!oro || !S.vivo()) return;
    ST.accendiSolo(S, -1); ST.tutteNormali(S); ST.viaBarra(S);
    await ST.suSchermo(S, 700);
    ST.fermaTimer(S); ST.vuota(S.sch);
    var autori = [];
    oro.ks.forEach(function (k) { (st.scelte[k].autori || []).forEach(function (a) { if (autori.indexOf(a) < 0) autori.push(a); }); });
    var carte = oro.ks.slice(0, 2).map(function (k) { return el("div", { class: "bc-big oro" }, [ el("span", { class: "tx", text: vis(st.scelte[k].testo) }) ]); });
    S.sch.appendChild(el("div", { class: "bc-sch riv bc-oro" }, [
      el("div", { class: "bc-coppa", text: "🏆" }),
      el("div", { class: "bc-chi-sch", text: oro.ks.length > 1 ? "Balle d'oro del round!" : "Balla d'oro del round!" }) ].concat(carte, [
      el("div", { class: "bc-giro", text: "😂 × " + oro.n + (oro.ks.length > 1 ? " a testa" : "") }),
      el("div", { class: "bc-autori" }, autori.map(function (a) { return el("span", { class: "bc-votante autore" }, [ fac(el, st.g[a], "evviva"), el("span", { text: st.g[a].nome + " +100" }) ]); }))
    ])));
    autori.forEach(function (a) { ST.faccia(S, a, "evviva"); });
    ST.pubblico(S, "ovazione"); ST.coriandoli(); tic(1046);
    try { if (navigator.vibrate) navigator.vibrate([30, 40, 60]); } catch (e) {}
    if (!online) await ST.aspettaTasto(S, "Vediamo i punti ▶");
  }

  // i punti scorrono sui leggii, poi la classifica sul maxischermo (o il gran finale)
  async function punteggi(st) {
    var S = st.S, t = st.t, el = t.el;
    ST.viaBarra(S); ST.tutteNormali(S);
    await ST.largo(S, 900);
    st.esito = calcola(st.scelte, st.voti, st.g.length, moltiplica(st.giro, st.giri, st.d.doppia), null, st.d.amici ? st.d.prot : null, st.ride ? st.risate : null, st.g.filter(function (g) { return !g.via; }).length);
    for (var i = 0; i < st.g.length; i++) {
      var d = st.esito[i], piu = puntiDi(d);
      st.g[i].punti += piu; st.g[i].ultimo = piu; sommaTot(st.g[i].tot, d);
      ST.puntiLeggio(S, i, P(st.g[i].punti), S.L[i] && S.L[i].valore === P(st.g[i].punti) ? 0 : P(piu));   // (se i punti sono già arrivati volando, niente doppio «+»)
      ST.faccia(S, i, piu > 0 ? "esulta" : "triste");
      await ST.dorme(150);
    }
    ST.pubblico(S, "applauso");
    await ST.dorme(500); ST.tutteNormali(S);
    var ordine = st.g.slice().sort(function (x, y) { return y.punti - x.punti; });
    var pos = function (g) { return 1 + st.g.filter(function (q) { return q.punti > g.punti; }).length; };   // a pari punti, stessa posizione
    if (st.giro + 1 >= st.giri) {
      await schermoPodio(S, el, st.g, false);
      if (!S.vivo()) return;
      var clas = ordine.map(function (g) { return { nome: g.nome, punti: P(g.punti), pos: pos(g) }; });
      salvaContatori(st.g.map(function (g) { return { nome: g.nome, pos: pos(g), punti: g.punti, tot: g.tot }; }), null, false);
      return t.fine(clas);
    }
    await ST.suSchermo(S, 800);
    ST.fermaTimer(S); ST.vuota(S.sch);
    var prossimoR = st.domande[st.giro + 1] || {}, ultimoR = moltiplica(st.giro + 1, st.giri) > 1;
    schermoClassifica(S, el, st.g.map(function (g) { return { g: g, nome: g.nome, punti: g.punti, ultimo: g.ultimo || 0 }; }),
      { giro: st.giro + 1, giri: st.giri, finale: ultimoR && !!prossimoR.doppia, doppio: ultimoR && !prossimoR.doppia, oro: oroPerClassifica(st, st.oro) });
    await ST.aspettaTasto(S, ultimoR ? "🔥 Avanti ▶" : "Prossima notizia ▶");
    st.giro += 1;
    round(st);
  }
  // 🏆 la Balla d'oro del round dentro la classifica (14 dic 2026): la balla, chi l'ha scritta, quante risate
  function oroPerClassifica(st, oro, mioId) {
    if (!oro || !oro.ks || !oro.ks.length || !st.scelte) return null;
    var sc = st.scelte[oro.ks[0]]; if (!sc) return null;
    var aut = (sc.autori || []).map(function (a) { return st.g[a]; }).filter(Boolean);
    return { testo: vis(sc.testo), n: oro.n, autori: aut, tu: mioId != null && aut.some(function (g) { return g.id === mioId; }) };
  }
  function medaglia(p) { return ["🥇", "🥈", "🥉"][p - 1] || p + "°"; }
  // 🏁 la classifica dopo ogni round (20 nov 2026, il proprietario): posizioni, chi sale e chi scende, quanto ha preso ognuno,
  // la frase del momento e, se tocca a lei, l'annuncio della Balla Finale a punti tripli. lista = [{ g (per la faccina), nome, punti, ultimo, tu }]
  function schermoClassifica(S, el, lista, o) {
    o = o || {};
    var pos = function (x, campo) { return 1 + lista.filter(function (q) { return q[campo] > x[campo]; }).length; };
    lista.forEach(function (x) { x.prima = x.punti - (x.ultimo || 0); });
    var ord = lista.slice().sort(function (a, b) { return b.punti - a.punti || a.prima - b.prima; });
    var max = Math.max(1, ord[0] ? ord[0].punti : 1), testa = ord[0], secondo = ord[1];
    var frase = "";
    if (testa && pos(testa, "prima") > 1 && testa.punti > (secondo ? secondo.punti : -1)) frase = "🔥 " + testa.nome + " passa in testa!";
    else if (testa && secondo && testa.punti === secondo.punti) {   // (14 dic 2026: pari in tre diceva «Paky e Luca appaiati»)
      var pari = ord.filter(function (x) { return x.punti === testa.punti; }), nn = pari.map(function (x) { return x.nome; });
      frase = pari.length === ord.length ? "⚖️ Tutti appaiati in testa!" : pari.length > 3 ? "⚖️ In " + pari.length + " appaiati in testa!"
        : "⚖️ " + nn.slice(0, -1).join(", ") + " e " + nn[nn.length - 1] + " appaiati in testa!";
    }
    else if (testa && secondo) frase = "👑 " + testa.nome + " in testa · " + secondo.nome + " a\u00a0−" + fmtP(testa.punti - secondo.punti);
    var sale = ord.filter(function (x) { return pos(x, "prima") - pos(x, "punti") >= 2; })[0];
    if (sale && sale !== testa) frase += (frase ? " · " : "") + "🚀 " + sale.nome + " vola su!";
    var box = el("div", { class: "bc-clas bc-clas2" + (lista.length > 5 || !(SG.computer && SG.computer()) ? " tanti" : "") }, [
      el("div", { class: "bc-giro", text: "Dopo il round " + o.giro + " di " + o.giri }),
      el("h2", { text: "🏁 Classifica" }),
      frase ? el("div", { class: "bc-frase", text: frase }) : null ]);
    var tuttiZero = lista.every(function (q) { return !q.prima; });
    ord.forEach(function (x, k) {
      var p1 = pos(x, "punti"), p0 = pos(x, "prima"), d = tuttiZero ? 0 : p0 - p1;
      var r = el("div", { class: "bc-cl" + (p1 === 1 ? " primo" : "") }, [
        el("span", { class: "barra", style: "width:" + Math.round(100 * Math.max(0, x.punti) / max) + "%" }),
        el("span", { class: "pos", text: p1 + "°" }), fac(el, x.g || x), el("span", { class: "nm" }, [ el("b", { class: "bc-nt" }, [ el("span", { class: "nt", text: x.nome }), x.tu ? el("span", { class: "tu", text: " (tu)" }) : null ]),
          el("small", { text: x.ultimo ? "+" + fmtP(x.ultimo) + " in questo round" : "niente in questo round" }) ]),
        d ? el("span", { class: d > 0 ? "su" : "giu", text: (d > 0 ? "↑" : "↓") + Math.abs(d) }) : null,
        el("span", { class: "pt", text: fmtP(x.punti) }) ]);
      r.style.animationDelay = (k * 0.08) + "s";
      box.appendChild(r);
    });
    if (o.oro) box.appendChild(el("div", { class: "bc-oro-cl" }, [ el("span", { class: "cp", text: "🏆" }),
      el("div", { class: "tx" }, [ el("small", { text: "Balla d'oro del round · 😂 × " + o.oro.n }), el("b", { text: "«" + o.oro.testo + "»" }),
        el("span", { class: "di", text: o.oro.autori.map(function (g) { return g.nome; }).join(" e ") + (o.oro.tu ? " (tu)" : "") + " +" + fmtP(1) }) ]),
      el("span", { class: "fc" }, o.oro.autori.slice(0, 2).map(function (g) { return fac(el, g, "evviva"); })) ]));
    if (o.finale) box.appendChild(el("div", { class: "bc-annuncio" }, [ el("b", { text: "🔥 Adesso la Balla Finale" }), el("small", { text: "due pezzi mancanti, punti tripli: può cambiare tutto!" }) ]));
    else if (o.doppio) box.appendChild(el("div", { class: "bc-annuncio" }, [ el("b", { text: "🔥 Ultimo round" }), el("small", { text: "punti doppi: può cambiare tutto!" }) ]));
    S.sch.appendChild(box);
    staSopraBarra(S, box, 1, "su");
    return box;
  }
  // 📏 (20 nov 2026) una schermata lunga (classifica in tanti, podio coi premi) si rimpicciolisce quel tanto che basta per stare
  // tutta sopra la barra dei tasti (prima in 6 sul telefono piccolo l'annuncio finiva sotto «⏩ Avanti»)
  // 💯 (20 nov 2026) coi punti ×100 in 4-5 «1.500» non stava nei riquadri in alto («1.5…»): il numero si stringe quanto basta
  function chipStretti(S) {
    if (!S || !S.puntiEl || S._chipObs || !window.MutationObserver) return;
    var metro = null;
    var fai = function () {
      (S.L || []).forEach(function (X) {
        var p = X.pt; if (!p || !p.isConnected) return;
        // C (20 nov 2026): le parole («✅ votato», «✍️ scrive») che non ci stanno diventano solo il simbolo (in 6: prima «vot…»)
        if (X.disp && X.disp.testo) {
          p.style.fontSize = ""; p.style.letterSpacing = "";
          var tx = X.disp.t, cs = getComputedStyle(p);
          if (!metro) { metro = document.createElement("span"); metro.style.cssText = "position:absolute;left:-9999px;top:0;visibility:hidden;white-space:nowrap;pointer-events:none"; document.body.appendChild(metro); }
          metro.style.font = cs.font; metro.style.letterSpacing = cs.letterSpacing; metro.textContent = tx;
          var giusto = metro.getBoundingClientRect().width > p.getBoundingClientRect().width - 0.5 ? String(tx).split(" ")[0] : tx;
          if (p.textContent !== giusto) p.textContent = giusto;
          return;
        }
        // (si misura il testo vero, coi decimali: «1.500» sforava di meno di un pixel e compariva «1.5…»)
        var rg = document.createRange(), largo = function () { rg.selectNodeContents(p); return rg.getBoundingClientRect().width > p.getBoundingClientRect().width - 0.5; };
        p.style.fontSize = ""; p.style.letterSpacing = ""; if (!largo()) return;
        var f = parseFloat(getComputedStyle(p).fontSize) || 15;
        while (largo() && f > 9.5) { f -= 0.5; p.style.fontSize = f + "px"; if (f < 12) p.style.letterSpacing = "-.03em"; }   // (360 px in 4: «1.500» ci sta a 10 px un po' stretto)
      });
    };
    S._chipObs = new MutationObserver(fai); S._chipObs.observe(S.puntiEl, { subtree: true, characterData: true, childList: true });
    window.addEventListener("resize", fai); fai();
  }
  // (20 nov 2026, il proprietario: «non rendiamo le cose giganti per riempire») mai più grande della misura normale (max 1):
  // si stringe solo se serve per stare sopra la barra in basso (e sopra la targhetta «👀 Guardi» di chi guarda); lo spazio che
  // avanza si usa per SPOSTARE il contenuto: dove = "giu" (attaccato alla barra: la classifica subito sopra «Avanti»),
  // "centro" (nel mezzo tra i punteggi e la barra), niente = resta in alto. segui = si rifà quando cambia il contenuto.
  // dove = "su" (20 nov 2026, il proprietario: «in alto, subito sotto i punteggi, Avanti subito sotto, lo spazio vuoto in fondo»):
  // il contenuto resta in alto e la barra con «Avanti» sale fin subito sotto (torna giù appena la schermata cambia)
  function staSopraBarra(S, box, max, dove, segui) {
    max = max || 1;
    var pad0 = null, barra = S.barraEl;
    function libera() { if (barra && barra.style.top) { barra.style.top = ""; barra.style.bottom = ""; } }
    function limite() {
      var b = S.barraEl, v = S.vista || document.body;
      var lim = b && b.classList.contains("on") ? v.getBoundingClientRect().top + b.offsetTop : window.innerHeight - (v.classList.contains("bc-loc") && dove !== "su" ? 86 : 0);
      var gu = document.querySelector(".sg-guardo"); if (gu && gu.offsetHeight) lim = Math.min(lim, gu.getBoundingClientRect().top - 4);
      return lim;
    }
    function misura() {
      var su = Infinity, giu = -Infinity;
      [].forEach.call(box.children, function (c) { var q = c.getBoundingClientRect(); if (!q.height) return; if (q.top < su) su = q.top; if (q.bottom > giu) giu = q.bottom; });
      return su === Infinity ? null : { su: su, giu: giu };
    }
    function fai() {
      if (!box.isConnected) { window.removeEventListener("resize", fai); if (oss) oss.disconnect(); if (ossB) ossB.disconnect(); if (dove === "su") libera(); return; }
      if (dove === "su") libera();
      if (pad0 == null) { pad0 = parseFloat(getComputedStyle(box).paddingTop) || 0; if (dove) box.style.justifyContent = "flex-start"; }
      if (dove) box.style.paddingTop = pad0 + "px";
      for (var giro = 0; giro < 2; giro++) {
        var z = parseFloat(box.style.zoom) || 1, lim = limite(), m = misura(), r = box.getBoundingClientRect();
        if (!m) return;
        var alto = m.giu - m.su, spazio = lim - m.su - 10;
        if (spazio < 80 || alto < 20) return;
        var largo = box.parentNode ? box.parentNode.getBoundingClientRect().width : window.innerWidth;
        var nz = Math.max(0.6, Math.min(max, z * spazio / alto, r.width > 0 ? z * largo / r.width : max));
        if (Math.abs(nz - z) < 0.01) break;
        box.style.zoom = Math.abs(nz - 1) > 0.005 ? nz.toFixed(3) : "";
      }
      if (!dove) return;
      var m2 = misura(); if (!m2) return;
      if (dove === "su") {
        if (!barra || !barra.classList.contains("on") || !S.vista) return;
        var vr = S.vista.getBoundingClientRect(), su = Math.round(m2.giu + 8 - vr.top);
        if (su + barra.offsetHeight <= vr.height - 2 && su < barra.offsetTop - 4) { barra.style.top = su + "px"; barra.style.bottom = "auto"; }
        return;
      }
      var libero = limite() - 12 - m2.giu, zz = parseFloat(box.style.zoom) || 1;
      if (libero > 2) box.style.paddingTop = (pad0 + (dove === "centro" ? libero / 2 : libero) / zz) + "px";
    }
    var oss = null, inCoda = false;
    if (segui && window.MutationObserver) {
      oss = new MutationObserver(function () { if (inCoda) return; inCoda = true; requestAnimationFrame(function () { inCoda = false; fai(); }); });
      oss.observe(box, { childList: true, subtree: true });
    }
    // la barra che compare o se ne va: si rifà subito (andandosene torna giù prima di scivolare via)
    var ossB = null;
    if (dove === "su" && barra && window.MutationObserver) {
      ossB = new MutationObserver(function () { if (!barra.classList.contains("on") || !box.isConnected) libera(); else fai(); });
      ossB.observe(barra, { attributes: true, attributeFilter: ["class"] });
      if (box.parentNode) { var ossP = new MutationObserver(function () { if (!box.isConnected) { libera(); ossP.disconnect(); if (ossB) ossB.disconnect(); } }); ossP.observe(box.parentNode, { childList: true }); }
    }
    fai(); requestAnimationFrame(fai); setTimeout(fai, 350); setTimeout(fai, 1000); setTimeout(fai, 2200);
    window.addEventListener("resize", fai);
  }

  // ---- fine partita: i premi della serata, poi il vincitore (o il pareggio) ----
  // g = i giocatori con i loro numeri (tot); online = non si aspetta il tasto
  var PREMI = [
    { k: "ingannati", icona: "🤥", nome: "Re delle balle", dice: function (n) { return n === 1 ? "1 amico ingannato" : n + " amici ingannati"; } },
    { k: "trovate", icona: "🔍", nome: "Detective", dice: function (n) { return n === 1 ? "1 verità scovata" : n + " verità scovate"; } },
    { k: "cascato", icona: "🙈", nome: "Credulone", dice: function (n, tanti) { return (tanti ? "ci sono cascati " : "ci è cascato ") + (n === 1 ? "1 volta" : n + " volte"); } },
    { k: "risate", icona: "😂", nome: "Balla d'oro", dice: function (n) { return n === 1 ? "1 risata per le sue balle" : n + " risate per le sue balle"; } }
  ];
  // 🏆 (20 nov 2026, il proprietario) il podio coi premi, tutto in una schermata: i primi tre sui gradini, sotto i premi della serata
  async function schermoPodio(S, el, g, online) {
    var vivi = g.filter(function (x) { return !x.via; }), pos = function (x) { return 1 + vivi.filter(function (q) { return q.punti > x.punti; }).length; };
    var ord = vivi.slice().sort(function (a, b) { return b.punti - a.punti; }).slice(0, 3);
    var premi = [];
    PREMI.forEach(function (pr) {
      var max = 0; vivi.forEach(function (x) { if (x.tot && x.tot[pr.k] > max) max = x.tot[pr.k]; });
      if (!max) return;
      var chi = vivi.filter(function (x) { return x.tot && x.tot[pr.k] === max; }).slice(0, 3);
      premi.push(el("div", { class: "bc-premio-riga" }, [ el("span", { class: "ic", text: pr.icona }),
        el("div", { class: "cosa" }, [ el("b", { text: pr.nome }), el("small", { text: chi.map(function (x) { return x.nome; }).join(", ") + " · " + pr.dice(max, chi.length > 1) }) ]),
        el("div", { class: "chi" }, chi.slice(0, 3).map(function (x) { return fac(el, x, "esulta"); })) ]));
    });
    if (!S.vivo()) return;
    ST.accendiSolo(S, -1); ST.tutteNormali(S);
    await ST.suSchermo(S, 800);
    ST.fermaTimer(S); ST.vuota(S.sch);
    var primi = vivi.filter(function (x) { return pos(x) === 1; });
    var gradini = el("div", { class: "bc-podio" }), posti = [1, 0, 2];   // (sinistra il 2°, al centro il 1°, a destra il 3°)
    posti.forEach(function (n) {
      var x = ord[n]; if (!x) return;
      var p = pos(x);
      gradini.appendChild(el("div", { class: "bc-gradino p" + p }, [ fac(el, x, p === 1 ? "evviva" : "esulta"), el("b", { class: "nm", text: x.nome }),
        el("div", { class: "blocco" }, [ el("span", { class: "n", text: p + "°" }), el("span", { class: "pt", text: fmtP(x.punti) }) ]) ]));
    });
    var box = el("div", { class: "bc-sch bc-premi bc-fine" }, [
      el("div", { class: "bc-giro", text: "La Balla Colossale · fine" }),
      el("h2", { class: "bc-vince", text: primi.length === 1 ? "🏆 Vince " + primi[0].nome + "!" : primi.length > 1 ? "🏆 Pareggio!" : "🏆 Fine partita" }),
      gradini, premi.length ? el("div", { class: "bc-giro piccolo", text: "🏅 I premi della serata" }) : null, el("div", { class: "bc-premi-lista" }, premi) ]);
    S.sch.appendChild(box); staSopraBarra(S, box, 1, "su");
    ST.pubblico(S, "ovazione"); ST.coriandoli(); if (ST.FX && ST.FX.fanfara) ST.FX.fanfara();
    try { if (navigator.vibrate) navigator.vibrate([30, 40, 70]); } catch (e) {}
    if (online) await ST.dorme(6500); else await ST.aspettaTasto(S, "Avanti ▶");
  }
  async function schermoPremi(S, el, g, online) {
    var righe = [];
    PREMI.forEach(function (pr) {
      var max = 0; g.forEach(function (x) { if (x.tot && !x.via && x.tot[pr.k] > max) max = x.tot[pr.k]; });
      if (!max) return;
      var chi = g.filter(function (x) { return x.tot && !x.via && x.tot[pr.k] === max; }).slice(0, 3);
      righe.push(el("div", { class: "bc-premio-riga" }, [ el("span", { class: "ic", text: pr.icona }),
        el("div", { class: "cosa" }, [ el("b", { text: pr.nome }), el("small", { text: pr.dice(max) }) ]),
        el("div", { class: "chi" }, chi.map(function (x) { return el("span", { class: "bc-votante" }, [ fac(el, x, "esulta"), el("span", { text: x.nome }) ]); })) ]));
    });
    if (!righe.length || !S.vivo()) return;
    ST.accendiSolo(S, -1); ST.tutteNormali(S);
    await ST.suSchermo(S, 800);
    ST.fermaTimer(S); ST.vuota(S.sch);
    var box = el("div", { class: "bc-sch bc-premi" }, [ el("div", { class: "bc-chi-sch", text: "🏅 I premi della serata" }) ]);
    S.sch.appendChild(box);
    for (var k = 0; k < righe.length; k++) {
      await ST.dorme(k ? 900 : 500);
      if (!S.vivo()) return;
      box.appendChild(righe[k]); tic(620 + k * 120); ST.pubblico(S, "applauso");
    }
    if (online) await ST.dorme(3200); else await ST.aspettaTasto(S, "E il vincitore è… ▶");
  }
  // il vincitore; a pari punti vincono in tanti
  async function granFinale(S, g, primi) {
    if (primi.length === 1) return ST.finale(S, g.indexOf(primi[0]), fmtP(primi[0].punti) + " punti");
    await ST.finale(S, -1);
    if (!S.vivo()) return;
    primi.forEach(function (p) { ST.faccia(S, g.indexOf(p), "esulta"); });
    ST.terzo(S, null, "Pareggio!", "Vincono " + primi.map(function (p) { return p.nome; }).join(", ").replace(/, ([^,]*)$/, " e $1") + " · " + fmtP(primi[0].punti) + " punti", "🏆");
    ST.pubblico(S, "ovazione"); ST.coriandoli(); if (ST.FX.fanfara) ST.FX.fanfara();
    await ST.dorme(3000); ST.viaTerzo(S);
  }

  // ---- i contatori per i trofei (solo per chi ha il profilo; online ognuno salva i suoi) ----
  // righe = [{ nome, id?, pos, punti, tot }]; mioId = online il mio id, altrimenti si cerca il nome del profilo
  var SALVATE = {};
  function salvaContatori(righe, mioId, online, sessione) {
    try {
      if (!(window.SGNube && SGNube.disponibile && SGNube.disponibile() && SGNube.profilo && SGNube.profilo() && SGNube.salvaProgressi)) return;
      var nomeP = String(SGNube.profilo().nome || "").trim().toLowerCase(); if (!nomeP) return;
      var me = righe.filter(function (r) { return online ? r.id === mioId : String(r.nome || "").trim().toLowerCase() === nomeP; })[0];
      if (!me || !me.tot) return;
      if (sessione) {   // online: una volta sola per partita, anche se si ricarica la pagina
        if (SALVATE[sessione]) return; SALVATE[sessione] = 1;
        try { if (localStorage.getItem("sg-balla-salvata") === sessione) return; localStorage.setItem("sg-balla-salvata", sessione); } catch (e) {}
      }
      var incr = [["partite", 1], ["veritaTrovate", me.tot.trovate], ["amiciIngannati", me.tot.ingannati], ["ballePerfette", me.tot.perfette],
        ["risatePrese", me.tot.risate || 0], ["balleDoro", me.tot.ori || 0]];
      if (online) incr.push(["partiteOnline", 1]);
      if (me.pos === 1) incr.push(["vinte", 1]);
      SGNube.salvaProgressi(null, "balla", incr.filter(function (x) { return x[1] > 0; }), [["puntiMax", me.punti || 0]]);
    } catch (e) {}
  }

  // =========================================================
  //  ONLINE — ognuno dal suo telefono: si scrive e si vota tutti insieme, col tempo.
  //  L'host tiene la partita (notizie, balle, voti, punti) e manda a tutti la "foto" (vm);
  //  ogni telefono ha il suo studio e la sua regia, e fa vedere gli stessi momenti.
  //  Segreti: le balle e i voti non sono mai nella foto finché non si scoprono.
  // =========================================================
  var MIN_ON = 3, MAX_ON = 8;
  var TEMPO_SCRIVI = 75000, TEMPO_VOTA = 45000;   // quanto tempo c'è per scrivere e per votare
  var TEMPO_SCRIVI_FINALE = 100000;                 // la Balla Finale: due pezzi da inventare
  var DURATA_SCELTA = 1400;                         // l'argomento scelto resta a vista, poi la notizia (14 dic 2026: da 2,2 a 1,4 s)
  var ANTICIPO = 1600;                              // la telecamera va sul leggio e si apre il foglio: poi parte il tempo
  var GRAZIA = 2500;                                // finito il tempo, aspetto i fogli che arrivano un po' in ritardo
  // ⏱️ (14 dic 2026, ripasso: «niente tempi morti») la notizia si legge anche sul foglio dove si scrive: qui basta l'annuncio.
  //   Più tempo quando lo studio annuncia «Parliamo di…» o l'ultimo round
  function durataNotizia(d, giro, giri) { return 3500 + (d && d.amici ? 2000 : 0) + (moltiplica(giro, giri, d && d.doppia) > 1 ? (d && d.doppia ? 2600 : 2000) : 0); }
  function durataRisposte(n) { return 600 + 300 + (n - 1) * 350 + 300 + 800 + 600; }   // le risposte che compaiono sul tabellone (come presentaRisposte, più un margine)
  function durataVoti(nv) { return nv * 250 + 1200 + 600; }                             // i voti che compaiono sul tabellone (come mostraVoti, più un margine)
  // i passi della rivelazione (14 dic 2026): una balla (con voti: i gettoni, il timbro, i punti; senza: svelta), il finale a
  // due (i gettoni e l'attesa) e i suoi timbri. Più un margine, perché la foto arriva un po' dopo
  function durataPassoB(nVoti, ride) { return (nVoti ? 350 + (nVoti - 1) * 450 + 450 + 1200 : 250 + 700) + (ride ? (nVoti ? 1500 : 1200) : 0) + 600; }
  function durataDuelloA(nVoti) { return 350 + Math.max(0, nVoti - 1) * 450 + 400 + 1300 + 500; }
  function durataDuelloB(ride) { return 2400 + (ride ? 1500 : 0) + 400; }
  var SEC_CLASSIFICA = 7000;   // la classifica del round (14 dic 2026: da 12 a 7 secondi; «⏩ Avanti» la salta)
  function durataPunti(n, oro) { return 1000 + n * 150 + SEC_CLASSIFICA + (oro ? 2500 : 0); }   // i punti sui riquadri, poi la classifica (con la Balla d'oro dentro)
  var RIDE_IN_PIU = 2500;            // «Che balla!»: un po' più di tempo su ogni balla scoperta, per toccare 😂
  var DURATA_IGNORATE_RIDE = 5600;   // e sulle balle a cui non ha creduto nessuno (20 nov 2026: in breve, prima delle altre)
  var DURATA_ORO = 4500;             // la Balla d'oro dell'ultimo round sul maxischermo (gli altri round: dentro la classifica)

  function avatarValido(o) { return o && typeof o === "object" && JSON.stringify(o).length < 3000 ? o : null; }
  function senzaRete(t) {
    var s = t.schermata({ chiara: true, icona: "🔗", titolo: "Serve il sito pubblicato", indietro: t.esci });
    s._contenuto.appendChild(t.el("p", { style: "font-size:1.05rem;line-height:1.5", text: "Online si gioca quando l'app è aperta dal sito pubblicato. Intanto potete giocare \"Su questo telefono\"." }));
    s._piede.appendChild(t.el("button", { class: "btn btn-primario", text: "Ok", onclick: t.esci }));
    t.mostra(s);
  }
  function errore(t, testo) {
    var s = t.schermata({ chiara: true, icona: "⚠️", titolo: "Ops" });
    s._contenuto.appendChild(t.el("p", { style: "font-size:1.05rem;line-height:1.5", text: testo }));
    s._piede.appendChild(t.el("button", { class: "btn btn-primario", text: "🏠 Torna alla home", onclick: t.esci }));
    t.mostra(s);
  }

  // ---------------- HOST ----------------
  function hostB(t) {
    if (!(window.SGNet && SGNet.disponibile())) return senzaRete(t);
    var imp = t.impostazioni || {};
    var nomeHost = (t.giocatori && t.giocatori[0]) || t.nomeProfilo() || "Host";
    var IO = t.mioId || "host";   // io che tengo la partita ("host", o l'amico che ha preso il posto dell'host)
    var H = { fase: "lobby", codice: "…", pronta: false, giri: imp.round || 5, giro: 0, d: null, notizie: [], amiciQ: [], piano: [],
      modoAmici: imp.amici || "misto", ride: imp.ride !== false, sceglie: imp.sceglie !== false, cat: null, giaProt: [], rif: 0, saltato: null,
      players: [{ id: IO, nome: nomeHost, omino: t.mioOmino(nomeHost), punti: 0 }],
      balle: {}, fatti: {}, voti: {}, scelte: [], scadenza: 0, passo: 0, ordine: [], ignorate: [], ultimo: {}, classifica: null, to: null,
      risate: {}, oro: null, avanti: [],
      guarda: [],   // nella Sala: chi non è stato scelto per giocare (guarda soltanto, col suo id nella foto)
      prossimi: [] };   // chi è arrivato a partita cominciata: { id, nome, omino }, entra all'inizio del round dopo (i punti del round vanno per posto)
    // la partita di prima (l'host ha ricaricato la pagina o riaperto l'app: t.ripresa): si riprende da lì.
    // Gli amici non si danno per usciti: si aspettano ("attesi") e rientrano da soli; chi non torna entro 10 secondi esce
    var R0 = t.ripresa && t.ripresa.stato, ripresa = !!(R0 && R0.fase && R0.fase !== "lobby" && R0.players), attesi = {}, tAttesi = null;
    if (ripresa) {
      H = R0; H.to = null; H.pronta = false; H.guarda = H.guarda || []; H.avanti = H.avanti || []; H.prossimi = H.prossimi || [];
      H.players.forEach(function (p) { if (p.id !== IO && !p.via) attesi[p.id] = 1; });
      H.prossimi.forEach(function (x) { attesi[x.id] = 1; });
      if (H.d && H.balle[IO]) MIA = { dom: H.d.domanda, testo: H.balle[IO] };   // la mia balla di questo round
    }
    function pById(id) { for (var i = 0; i < H.players.length; i++) if (H.players[i].id === id) return H.players[i]; return null; }
    function iDi(id) { for (var i = 0; i < H.players.length; i++) if (H.players[i].id === id) return i; return -1; }
    function presenti() { return H.players.filter(function (p) { return !p.via; }); }
    function prossimo(id) { return H.prossimi.some(function (x) { return x.id === id; }); }
    // chi aspettava entra in partita (all'inizio di un round, o nella saletta della partita dopo) con 0 punti
    function entrano() {
      H.prossimi.forEach(function (x) { if (!pById(x.id) && H.players.length < MAX_ON) H.players.push({ id: x.id, nome: x.nome, omino: x.omino || null, punti: 0, tot: nuoviTot() }); });
      H.prossimi = [];
    }
    // chi vota in questo round: chi è rimasto, senza il protagonista di «Parliamo di te» (la verità la sa)
    function votanti() { return presenti().filter(function (p) { return !(H.d && H.d.amici && p.id === H.d.prot); }); }
    function ferma() { if (H.to) { clearTimeout(H.to); H.to = null; } }
    function dopo(ms, f) { ferma(); H.to = setTimeout(f, ms); }

    // "⚙️ Regole" nella saletta: quanti round, di cosa si parla, «Che balla!»
    t.onRegole = function (im) {
      if (H.fase !== "lobby") return;
      im = im || {}; H.giri = im.round || 5; H.modoAmici = im.amici || "misto"; H.ride = im.ride !== false; H.sceglie = im.sceglie !== false; bd();
    };

    // chi se ne va (o, dopo una ripresa, non è tornato in tempo)
    function addio(id) {
      delete attesi[id];
      if (H.guarda.indexOf(id) >= 0) { H.guarda.splice(H.guarda.indexOf(id), 1); bd(); return; }
      if (prossimo(id)) { H.prossimi = H.prossimi.filter(function (x) { return x.id !== id; }); bd(); return; }   // aspettava il round dopo: via e basta
      var p = pById(id); if (!p || p.via) return;
      if (H.fase === "lobby") { H.players = H.players.filter(function (x) { return x.id !== id; }); bd(); return; }
      p.via = true;   // a partita iniziata resta in classifica, ma non gioca più
      controlla(); bd();
    }
    var rete = SGNet.ospita("balla", {
      onCodice: function (c) { H.codice = c; bd(); },
      onConnesso: function () { H.pronta = true; bd(); },
      onAddio: addio,
      onMsg: function (id, m) {
        if (!m || !m.t) return;
        if (m.t === "join") {
          prendiViste(m);
          delete attesi[id];   // (dopo una ripresa: è tornato)
          var p0 = pById(id), nomeJ = String(m.nome || "Amico").slice(0, 16);
          // nella Sala gioca solo chi è stato scelto: gli altri guardano
          if (!p0 && (H.guarda.indexOf(id) >= 0 || (t.puoSedersi && !t.puoSedersi(id, nomeJ)))) { if (H.guarda.indexOf(id) < 0) H.guarda.push(id); bd(); return; }
          if (H.fase === "lobby" && !p0 && H.players.length < MAX_ON)
            H.players.push({ id: id, nome: nomeJ, omino: avatarValido(m.omino), punti: 0, tot: nuoviTot() });
          // a partita cominciata: aspetta il round dopo (entrare a metà round sballerebbe i punti, che vanno per posto).
          // Se non c'è più posto guarda soltanto (entra alla prossima partita, se si libera un posto)
          else if (!p0 && H.fase !== "lobby" && !prossimo(id) && H.players.length + H.prossimi.length < MAX_ON)
            H.prossimi.push({ id: id, nome: nomeJ, omino: avatarValido(m.omino) });
          else if (p0 && p0.via) { p0.via = false; controlla(); }   // è tornato (stesso id): riprende a giocare coi suoi punti
          bd();   // anche se c'era già: rimanda la foto (serve a chi si ricollega)
          if (p0 && H.balle[id] && H.d && H.fase !== "lobby") privato(id, { t: "priv", k: "mia", testo: H.balle[id], dom: H.d.domanda });   // e la sua balla
          return;
        }
        if (m.t === "balla") balla(id, m.testo);
        else if (m.t === "cat") sceltaCat(id, m.k);
        else if (m.t === "voto") voto(id, m.k);
        else if (m.t === "ride") ride(id, m.k);
        else if (m.t === "aiuto") aiuto(id);
        else if (m.t === "avanti") avanti(id);
      },
      // (arriva solo se il primo collegamento non riesce: a partita cominciata la rete si ricollega da sola)
      onErrore: function () { if (!H.pronta) { ferma(); clearTimeout(tAttesi); t.ricorda(null); errore(t, "Non riesco ad aprire la stanza. Controlla la connessione e riprova."); } }
    }, { ripresa: ripresa });   // (gli amici non tornano in saletta: la partita riprende)
    if (!rete) return senzaRete(t);
    if (ripresa && rete.codice) H.codice = rete.codice;
    // la "foto" per tutti: SEMPRE con gli id; le balle, la verità e i voti solo quando si scoprono
    function vm() {
      var f = H.fase, o = { fase: f, codice: H.codice, pronta: H.pronta, giro: H.giro, giri: H.giri, rif: H.rif, classifica: H.classifica, sessione: H.sessione,
        ride: H.ride, modoAmici: H.modoAmici, sceglie: H.sceglie,
        players: H.players.map(function (p) { return { id: p.id, nome: p.nome, omino: p.omino || null, punti: p.punti, via: !!p.via }; }),
        fatti: Object.keys(H.fatti), guarda: H.guarda.slice() };
      if (H.prossimi.length) o.prossimi = H.prossimi.map(function (x) { return x.id; });   // chi gioca dal round dopo
      if (H.d && f !== "lobby") { o.domanda = H.d.domanda; if (H.d.amici) { o.amici = true; o.prot = H.d.prot; if (H.d.ak) o.ak = H.d.ak; } if (H.d.doppia) o.doppia = true; if (H.d.cat) o.catN = H.d.cat; }
      if (f === "categoria" && H.cat) o.cat = { chi: H.cat.chi, opz: H.cat.opz, k: H.cat.k, perche: H.cat.perche };
      if (f === "notizia" && H.saltato) o.saltato = H.saltato;
      if (f === "scrittura" || f === "voto" || f === "punti" || f === "categoria") o.rimMs = Math.max(0, H.scadenza - Date.now());
      if (f === "scrittura" && H.aiuti && Object.keys(H.aiuti).length) o.aiuto = Object.keys(H.aiuti);   // (chi può chiedere l'aiuto; le balle no)
      if (f === "risposte" || f === "voto") o.scelte = H.scelte.map(function (sc) { return { testo: sc.testo }; });
      // 🤫 (14 dic 2026) durante la rivelazione la foto dice solo quello che si è già scoperto: dei biglietti del finale a due
      // solo i voti, finché non si timbrano. Nessun telefono sa prima degli altri quale è la verità
      if (f === "rivela" && H.scelte.length) {
        var nP = H.ordine.length, du = H.duello || [], finito = H.passo > nP;
        o.scelte = H.scelte.map(function (sc) { return { testo: sc.testo }; });
        o.passo = H.passo; o.nPre = nP; o.riv = {};
        if (H.passo < nP) o.k = H.ordine[H.passo]; else o.duello = du.slice();
        H.ordine.slice(0, Math.min(H.passo + 1, nP)).concat(H.passo >= nP ? du : []).forEach(function (k) {
          var sc = H.scelte[k], r = { voti: [] };
          H.players.forEach(function (p, i) { if (H.voti[p.id] === k) r.voti.push(i); });
          if (du.indexOf(k) < 0 || finito) { r.vera = !!sc.vera; r.autori = sc.autori.slice(); if (sc.casa) r.casa = true; }
          o.riv[k] = r;
        });
        if (finito) o.vera = H.d.rispostaVera;
        o.risate = H.scelte.map(function (_, k) { return (H.risate[k] || []).slice(); });
      }
      if ((f === "voti" || f === "oro" || f === "punti" || f === "fine") && H.scelte.length) {
        o.vera = H.d.rispostaVera; o.scelte = H.scelte; o.ordine = H.ordine; o.ignorate = H.ignorate; o.passo = H.passo;
        o.voti = H.players.map(function (p) { return H.voti[p.id] != null ? H.voti[p.id] : null; });
        o.risate = H.scelte.map(function (_, k) { return (H.risate[k] || []).slice(); });
      }
      if (f === "oro" || f === "punti" || f === "fine") o.oro = H.oro;
      if (f === "punti") { o.avanti = H.avanti.slice(); o.servono = servono(); if (H.piano && H.piano[H.giro + 1] === "f") o.prossimaFinale = true; }
      if (f === "punti" || f === "fine") o.ultimo = H.ultimo;
      return o;
    }
    // un messaggio per un telefono solo: inviaVeloce con "to" (così non resta in stanza)
    function privato(id, m) { if (id === IO) return privatoB(m); m.to = id; rete.inviaVeloce(m); }
    function bd() { var v = vm(); rete.invia({ t: "vm", vm: v }); ricorda(); disegnaVM(t, v, cbHost); vici(); }
    // (host di riserva) chi porta avanti la partita se sparisco: prima chi guarda (non gioca: non ha niente da perdere)
    var viciK = "";
    function vici() { var k = H.guarda.join(","); if (k !== viciK && t.vici) { viciK = k; t.vici(H.guarda.length ? H.guarda.slice() : null); } }
    // la partita com'è adesso, per riprenderla se ricarico la pagina (tutto H tranne il timer; in saletta niente).
    // Le balle e i voti segreti restano qui (e nella copia per il vice), mai nella foto
    function ricorda() {
      if (H.fase === "lobby") return t.ricorda(null);
      var s = {}; Object.keys(H).forEach(function (k) { if (k !== "to") s[k] = H[k]; });
      t.ricorda(s);
    }
    // la ripresa: scrittura e voto si rifanno col tempo intero (le balle e i voti già dati restano), la rivelazione va
    // ai punti del round e poi alla notizia dopo. Il giro cambia chiave (rif), così ogni telefono riapre il suo foglio
    function riprendi() {
      var f = H.fase;
      tAttesi = setTimeout(function () { Object.keys(attesi).forEach(addio); }, 10000);
      if (f === "fine") return bd();
      if (f === "categoria" && H.cat) {   // «🎯 Sceglie chi è ultimo»: già scelto si va alla notizia, se no il tempo riparte (stesso argomenti, stessa persona)
        H.rif++;
        if (H.cat.k != null) return dopoCategoria();
        H.scadenza = Date.now() + TEMPO_CAT; bd(); return dopo(TEMPO_CAT + 400, aCaso);
      }
      if (f === "apertura" || !H.d) return nuovoRound();
      if (f === "notizia" || f === "scrittura") { H.rif++; H.saltato = null; H.fase = "notizia"; bd(); return dopo(durataNotizia(H.d, H.giro, H.giri), scrittura); }
      if (f === "risposte" || f === "voto") {   // le risposte di nuovo sul tabellone, poi si vota (chi aveva votato ha già fatto)
        H.rif++; H.fatti = {}; Object.keys(H.voti).forEach(function (id) { H.fatti[id] = 1; });
        H.fase = "risposte"; bd(); return dopo(durataRisposte(H.scelte.length), votazione);
      }
      if (f === "voti") return fineVoto();   // i voti di nuovo sul tabellone, poi la rivelazione
      if (f === "rivela") { bd(); return prossimoPasso(contaVoti(), true); }   // (si riprende dal passo dov'era)
      if (f === "oro") { bd(); return dopo(DURATA_ORO, punti); }
      if (f === "punti") {   // la classifica del round: il tempo che restava (almeno 5 secondi)
        var resta = Math.max(5000, (t.ripresa.ora(H.scadenza) || 0) - Date.now());
        H.avanti = []; H.scadenza = Date.now() + resta; bd(); return dopo(resta, prossimo);
      }
      nuovoRound();
    }

    // ----- la partita -----
    function comincia() {
      if (H.fase !== "lobby" || presenti().length < MIN_ON) return;
      H.piano = pianoRound(H.giri, H.modoAmici);
      var nA = H.piano.filter(function (x) { return x === "a"; }).length, nN = H.piano.filter(function (x) { return x === "n"; }).length;
      // (con «🎯 Sceglie chi è ultimo» la notizia si prende quando si sa l'argomento)
      H.notizie = H.sceglie ? [] : scegliDomande(nN); H.amiciQ = scegliAmici(nA);
      if (!notizieDi().length && !H.amiciQ.length) return;
      H.players.forEach(function (p) { p.nScelte = 0; }); H.cat = null;
      H.giro = 0; H.classifica = null; H.giaProt = []; H.rif = 0;
      H.sessione = Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
      H.players.forEach(function (p) { p.punti = 0; p.tot = nuoviTot(); });
      H.fase = "apertura"; bd();   // la sigla dello studio, uguale su tutti i telefoni
      dopo(ST.durataApertura(H.players.length), nuovoRound);
    }
    // la domanda del round: una notizia, oppure («Parliamo di te») una domanda su un amico che non è ancora stato protagonista
    function domandaDelRound() {
      if (H.piano[H.giro] === "a" && H.amiciQ.length && presenti().length >= MIN_ON) {
        var cand = presenti().filter(function (p) { return H.giaProt.indexOf(p.id) < 0; });
        if (!cand.length) { H.giaProt = []; cand = presenti(); }
        var p = cand[Math.floor(Math.random() * cand.length)], tpl = H.amiciQ.shift();
        H.giaProt.push(p.id);
        return { domanda: riempi(tpl.domanda, p.nome), rispostaVera: "", balleCasa: tpl.balleCasa || [], amici: true, prot: p.id, ak: chiave(tpl) };
      }
      if (H.piano[H.giro] === "f") { var fin = scegliFinale(); if (fin) return fin; }   // 🔥 la Balla Finale
      return H.notizie.shift() || scegliDomande(1)[0];
    }
    function pulisciRound() { H.balle = {}; H.fatti = {}; H.voti = {}; H.scelte = []; H.ordine = []; H.duello = []; H.ignorate = []; H.passo = 0; H.ultimo = {}; H.risate = {}; H.oro = null; H.avanti = []; H.aiuti = {}; }
    function nuovoRound() {
      entrano();   // chi è arrivato durante il round di prima gioca da questo
      if (t.aCheSiamo) t.aCheSiamo("Round " + (H.giro + 1) + " di " + H.giri);   // (nella Sala, per chi è fuori)
      H.saltato = null; pulisciRound(); H.cat = null;
      if (H.piano[H.giro] === "n" && H.sceglie && presenti().length >= 2 && treCategorie().length) return categoria();
      H.d = domandaDelRound();
      H.fase = "notizia"; bd();
      dopo(durataNotizia(H.d, H.giro, H.giri), scrittura);
    }
    // «🎯 Sceglie chi è ultimo»: chi ha meno punti sceglie l'argomento tra tre (TEMPO_CAT, poi a caso); poi la notizia
    function categoria() {
      var ch = chiSceglie(presenti());
      ch.g.nScelte = (ch.g.nScelte || 0) + 1;
      H.d = null; H.cat = { chi: ch.g.id, opz: treCategorie(), k: null, perche: ch.perche };
      // (14 dic 2026: 12 secondi come dice la regola; prima col margine della telecamera erano 16-18)
      H.fase = "categoria"; H.scadenza = Date.now() + TEMPO_CAT; bd();
      dopo(TEMPO_CAT + 400, aCaso);
    }
    function aCaso() { if (H.fase === "categoria" && H.cat && H.cat.k == null) sceltaCat(null, Math.floor(Math.random() * H.cat.opz.length)); }
    function sceltaCat(id, k) {
      k = Number(k);
      if (H.fase !== "categoria" || !H.cat || H.cat.k != null || !(k >= 0 && k < H.cat.opz.length)) return;
      if (id != null && id !== H.cat.chi) return;   // sceglie solo lui (null = il tempo è finito: a caso)
      H.cat.k = k; bd();
      dopo(DURATA_SCELTA, dopoCategoria);
    }
    function dopoCategoria() {
      H.d = notiziaDi(H.cat.opz[H.cat.k]) || domandaDelRound();
      H.fase = "notizia"; bd();
      dopo(durataNotizia(H.d, H.giro, H.giri), scrittura);
    }
    // il protagonista non ha scritto la sua verità (tempo finito o uscito): si passa a una notizia, stesso round
    function siPassaAUnaNotizia() {
      var p = pById(H.d.prot); H.saltato = p ? p.nome : "Il protagonista";
      H.d = H.notizie.shift() || scegliDomande(1)[0]; H.rif++; pulisciRound();
      H.fase = "notizia"; bd();
      dopo(durataNotizia(H.d, H.giro, H.giri) + 2600, scrittura);
    }
    function scrittura() {
      var ms = H.d && H.d.doppia ? TEMPO_SCRIVI_FINALE : TEMPO_SCRIVI;
      // 🙏 chi può chiedere «Aiutami a mentire» in questo round (le balle gliele mando solo se le chiede)
      var pa = pianoAiuti(H.players.map(function (p) { return p.punti; }), H.players.map(function (p) { return !p.via && !(H.d.amici && p.id === H.d.prot); }),
        H.d.balleCasa, H.d.rispostaVera, H.d.doppia, H.giro);
      H.aiuti = {}; Object.keys(pa).forEach(function (i) { H.aiuti[H.players[i].id] = { balle: pa[i], usato: false }; });
      H.fase = "scrittura"; H.scadenza = Date.now() + ms + ANTICIPO; bd(); dopo(ms + ANTICIPO + GRAZIA, fineScrittura);
    }
    function aiuto(id) {
      var a = H.aiuti && H.aiuti[id]; if (H.fase !== "scrittura" || !a || H.fatti[id]) return;
      a.usato = true; ricorda();
      privato(id, { t: "priv", k: "aiuto", balle: a.balle.slice() });
    }
    function balla(id, testo) {
      var p = pById(id); if (H.fase !== "scrittura" || !p || p.via || H.fatti[id]) return;
      var doppia = !!H.d.doppia, v = pulisciR(testo, doppia); if (!v) return;
      if (H.d.amici && id === H.d.prot) {   // «Parliamo di te»: questa è la verità
        H.d.rispostaVera = v; H.fatti[id] = 1;
        // chi aveva già scritto proprio la verità ne deve inventare un'altra
        Object.keys(H.balle).forEach(function (o) { if (eLaVerita(H.balle[o], v)) { delete H.balle[o]; delete H.fatti[o]; privato(o, { t: "priv", k: "vera" }); } });
        controlla(); bd(); return;
      }
      if (H.d.rispostaVera && eLaVeritaR(v, H.d.rispostaVera, doppia)) return privato(id, { t: "priv", k: "vera" });   // ha scritto la verità: ne deve inventare un'altra
      H.balle[id] = v; H.fatti[id] = 1; controlla(); bd();
      privato(id, { t: "priv", k: "mia", testo: v, dom: H.d.domanda });   // conferma: questa è la tua balla
    }
    function fineScrittura() {
      ferma();
      if (H.d.amici && !H.d.rispostaVera) return siPassaAUnaNotizia();
      var vera = H.d.rispostaVera;
      var usate = []; Object.keys(H.aiuti || {}).forEach(function (id) { if (H.aiuti[id].usato) usate = usate.concat(H.aiuti[id].balle); });
      H.scelte = preparaScelte(vera, H.players.map(function (p) { var b = H.balle[p.id] || ""; return b && !eLaVeritaR(b, vera, H.d.doppia) ? b : ""; }), casaSenza(H.d.balleCasa, usate), H.d.doppia);   // gli autori sono i posti dei giocatori
      H.fatti = {}; H.fase = "risposte"; bd();
      dopo(durataRisposte(H.scelte.length), votazione);
    }
    function votazione() { H.fase = "voto"; H.scadenza = Date.now() + TEMPO_VOTA + ANTICIPO; bd(); dopo(TEMPO_VOTA + ANTICIPO + GRAZIA, fineVoto); }
    function voto(id, k) {
      var i = iDi(id), p = H.players[i]; k = Number(k);
      if (H.fase !== "voto" || !p || p.via || H.voti[id] != null || !(k >= 0 && k < H.scelte.length)) return;
      if (H.d.amici && id === H.d.prot) return;   // il protagonista non vota
      if (H.scelte[k].autori.indexOf(i) >= 0) return privato(id, { t: "priv", k: "tua" });   // la propria balla non si vota
      H.voti[id] = k; H.fatti[id] = 1; controlla(); bd();
    }
    function fineVoto() {
      ferma();
      var conta = contaVoti(), piano = pianoRivela(H.scelte, conta);
      H.ordine = piano.ordine; H.duello = piano.duello; H.ignorate = [];
      H.fatti = {}; H.fase = "rivela"; H.passo = 0; bd();
      prossimoPasso(conta, true);
    }
    // la rivelazione: un passo alla volta. Prima le balle, una per passo (H.ordine); poi il finale a due in due passi:
    // i gettoni e l'attesa, poi i timbri. Con «Che balla!» accesa i passi durano un po' di più: c'è il tempo di toccare 😂
    function prossimoPasso(conta, primo) {
      var n = H.ordine.length, du = H.duello || [];
      var dur = H.passo < n ? durataPassoB(conta[H.ordine[H.passo]], H.ride)
        : H.passo === n ? durataDuelloA(du.reduce(function (a, k) { return a + (conta[k] || 0); }, 0))
        : durataDuelloB(H.ride);
      dopo(dur + (primo ? 900 : 0), function () {
        H.passo++;
        if (H.passo > n + 1) return dopoRivela();
        bd(); prossimoPasso(conta);
      });
    }
    // i 😂 di «Che balla!»: uno a testa per balla (anche chi guarda nella Sala), mai sulla propria
    function ride(id, k) {
      k = Number(k);
      if (!H.ride || H.fase !== "rivela" || !(k >= 0 && k < H.scelte.length) || H.scelte[k].vera) return;
      var i = iDi(id), p = H.players[i];
      if (p && p.via) return;   // (chi guarda, nella Sala o col link, e chi aspetta il round dopo ride anche lui: 14 dic 2026)
      if (i >= 0 && H.scelte[k].autori.indexOf(i) >= 0) return;
      var l = H.risate[k] || (H.risate[k] = []); if (l.indexOf(id) >= 0) return;
      l.push(id); bd();
    }
    function contaRisate() { return H.scelte.map(function (_, k) { return (H.risate[k] || []).length; }); }
    // finita la rivelazione: la Balla d'oro del round (se qualcuno ha riso), poi i punti
    function contaVoti() { var c = H.scelte.map(function () { return 0; }); H.players.forEach(function (p) { var v = H.voti[p.id]; if (v != null && c[v] != null) c[v]++; }); return c; }
    function dopoRivela() {
      H.oro = H.ride ? calcolaOro(H.scelte, contaRisate(), contaVoti(), presenti().length) : null;
      // (14 dic 2026) la Balla d'oro sta dentro la classifica del round; solo l'ultimo round, che va dritto al podio, ha la sua schermata
      if (!H.oro || H.giro + 1 < H.giri) return punti();
      H.fase = "oro"; bd();
      dopo(DURATA_ORO, punti);
    }
    function punti() {
      ferma();
      var esito = calcola(H.scelte, H.players.map(function (p) { return H.voti[p.id] != null ? H.voti[p.id] : null; }), H.players.length,
        moltiplica(H.giro, H.giri, H.d.doppia), votanti().length, H.d.amici ? iDi(H.d.prot) : null, H.ride ? contaRisate() : null, presenti().length);
      H.ultimo = {};
      H.players.forEach(function (p, i) { if (p.via) return; var d = puntiDi(esito[i]); p.punti += d; H.ultimo[p.id] = d; sommaTot(p.tot || (p.tot = nuoviTot()), esito[i]); });
      if (H.giro + 1 >= H.giri) return fine();
      // la classifica del round: si va avanti col conto alla rovescia, o subito se più di metà tocca «⏩ Avanti»
      var dur = durataPunti(H.players.length, !!H.oro);
      H.avanti = []; H.fase = "punti"; H.scadenza = Date.now() + dur; bd();   // (la foto dice anche se il prossimo è la Balla Finale: prossimaFinale)
      dopo(dur, prossimo);
    }
    function servono() { return Math.floor(presenti().length / 2) + 1; }
    function avanti(id) {
      var p = pById(id); if (H.fase !== "punti" || !p || p.via || H.avanti.indexOf(id) >= 0) return;
      H.avanti.push(id);
      if (H.avanti.length >= servono()) return prossimo();
      bd();
    }
    function prossimo() { if (H.fase !== "punti") return; ferma(); H.giro++; nuovoRound(); }
    // chi ha finito di scrivere / di votare: quando ci sono tutti si va avanti senza aspettare il tempo
    function controlla() {
      if (H.fase === "lobby" || H.fase === "fine") return;
      if (presenti().length < 2) return fine();   // è rimasto uno solo: finisce qui
      var tutti = function (lista) { return lista.every(function (p) { return H.fatti[p.id]; }); };
      if (H.fase === "scrittura") {
        var protVia = H.d && H.d.amici && !H.d.rispostaVera && (pById(H.d.prot) || {}).via;
        if (protVia || tutti(presenti())) dopo(1200, fineScrittura);
      }
      if (H.fase === "voto" && tutti(votanti())) dopo(1200, fineVoto);
      if (H.fase === "categoria" && H.cat && H.cat.k == null && (pById(H.cat.chi) || { via: true }).via) aCaso();   // chi sceglie è uscito: a caso
      if (H.fase === "punti" && H.avanti.length >= servono()) prossimo();
    }
    function fine() {
      ferma();
      // chi è uscito resta in classifica, ma in fondo (dopo tutti quelli rimasti): vince sempre il primo della classifica
      var perPunti = function (a, b) { return b.punti - a.punti; };
      var dentro = presenti().sort(perPunti), fuori = H.players.filter(function (p) { return p.via; }).sort(perPunti);
      var riga = function (gruppo, base) { return function (p) { return { id: p.id, nome: p.nome, punti: p.punti, via: !!p.via, tot: p.tot || nuoviTot(),
        pos: base + 1 + gruppo.filter(function (q) { return q.punti > p.punti; }).length }; }; };
      H.classifica = dentro.map(riga(dentro, 0)).concat(fuori.map(riga(fuori, dentro.length)));
      H.fase = "fine"; bd();
      if (t.risultato) t.risultato(H.classifica.map(function (r) { return { nome: r.nome, pos: r.pos }; }));
    }
    // "Nuova partita": stessa stanza, stessi amici (anche chi era uscito ed è tornato), tutti tornano nella saletta
    function nuova() { ferma(); H.fase = "lobby"; H.classifica = null; H.d = null; H.players = presenti(); entrano();   // (e chi aspettava)
      // chi tiene la partita è il primo (in saletta ha la corona); se l'ha presa guardando (host di riserva), si siede
      if (!pById(IO)) { H.guarda = H.guarda.filter(function (x) { return x !== IO; }); H.players.push({ id: IO, nome: nomeHost, omino: t.mioOmino(nomeHost), punti: 0 }); }
      H.players.sort(function (a, b) { return (b.id === IO) - (a.id === IO); }); H.players.forEach(function (p) { p.punti = 0; p.tot = nuoviTot(); }); bd(); }

    var cbHost = { sonoHost: true, myId: IO, onComincia: comincia, onNuova: nuova, onProssimo: prossimo,
      onBalla: function (testo) { balla(IO, testo); }, onVoto: function (k) { voto(IO, k); }, onCat: function (k) { sceltaCat(IO, k); },
      onRide: function (k) { ride(IO, k); }, onAvanti: function () { avanti(IO); }, onAiuto: function () { aiuto(IO); },
      onEsci: function (giaChiesto) {   // (dallo studio la domanda "Uscire dalla partita?" l'ha già fatta lui)
        if (giaChiesto !== true && H.fase !== "lobby" && H.fase !== "fine") return t.conferma("Chiudere la partita per tutti?", null, "Esci", function () { cbHost.onEsci(true); });   // un tocco sbagliato non chiude il gioco a tutti
        ferma(); clearTimeout(tAttesi); t.ricorda(null); rete.chiudi(); t.esci();
      } };
    // la Rivincita dei tasti di fine comuni: tutti di nuovo nella saletta, stessi amici (il core fa il 3-2-1)
    t.onRivincita = function () { if (H.fase === "fine") nuova(); };
    if (ripresa) riprendi(); else bd();
  }

  // ---------------- OSPITE ----------------
  function ospiteB(t, codice) {
    if (!(window.SGNet && SGNet.disponibile())) return senzaRete(t);
    var G = { rete: null, myId: null, nome: "", vm: null };
    var cb = { sonoHost: false, myId: null,
      onBalla: function (testo) { if (G.rete) G.rete.invia({ t: "balla", testo: testo }); },
      onVoto: function (k) { if (G.rete) G.rete.invia({ t: "voto", k: k }); },
      onCat: function (k) { if (G.rete) G.rete.invia({ t: "cat", k: k }); },
      onRide: function (k) { if (G.rete) G.rete.invia({ t: "ride", k: k }); },
      onAiuto: function () { if (G.rete) G.rete.invia({ t: "aiuto" }); },
      onAvanti: function () { if (G.rete) G.rete.invia({ t: "avanti" }); },
      onEsci: function (giaChiesto) {
        if (giaChiesto !== true && G.vm && G.vm.fase !== "lobby" && G.vm.fase !== "fine") return t.conferma("Uscire dalla partita?", null, "Esci", function () { cb.onEsci(true); });
        if (G.rete) G.rete.chiudi(); t.esci();
      } };
    if (t.nomeProfilo()) { G.nome = t.nomeProfilo(); collega(); } else chiediNome();   // col profilo si entra da soli
    function chiediNome() {
      var s = t.schermata({ chiara: true, icona: "🤥", titolo: "Entra nella partita", sotto: "Stanza " + String(codice).toUpperCase(), indietro: t.esci });
      var input = t.el("input", { type: "text", placeholder: "Il tuo nome", maxlength: "16", class: "link-campo" });
      s._contenuto.appendChild(input);
      s._piede.appendChild(t.el("button", { class: "btn btn-primario", text: "Entra ▶", onclick: function () {
        try { SG.audioCtx && SG.audioCtx(); } catch (e) {}
        G.nome = (input.value || "").trim().slice(0, 16) || "Amico"; collega();
      } }));
      t.mostra(s);
    }
    function collega() {
      var s = t.schermata({ chiara: true, icona: "🤥", titolo: "Entro nella partita…", sotto: "Stanza " + String(codice).toUpperCase(), indietro: t.esci });
      s._contenuto.appendChild(t.el("p", { class: "modulo-nota", style: "text-align:center;margin-top:24px", text: "Collegamento in corso…" }));
      t.mostra(s);
      G.rete = SGNet.entra(codice, {
        onAperto: function (id) { G.myId = id; cb.myId = id; G.rete.invia({ t: "join", nome: G.nome, omino: t.mioOmino(G.nome), viste: vistePerJoin() }); },
        onMsg: function (m) {
          if (!m || !m.t) return;
          if (m.to && m.to !== G.myId) return;   // era per un altro telefono
          if (m.t === "vm") { G.vm = m.vm; segnaVista(m.vm); disegnaVM(t, m.vm, cb); }
          else if (m.t === "priv") privatoB(m);
        },
        // l'host ha chiuso la stanza apposta (se sparisce e non torna, "La stanza è chiusa" lo dice il core):
        // sulla classifica finale resta la classifica, con la scritta giusta
        onChiuso: function () {
          if (G.vm && G.vm.fase === "fine") { cb.chiusa = true; if (RB && RB.notaFine) { RB.notaFine.textContent = NOTA_CHIUSA; RB.notaFine.hidden = false; } return; }
          errore(t, "🚪 L'host ha chiuso la partita.");
        },
        // (solo se il primo collegamento non riesce)
        onErrore: function () { errore(t, "Problema di collegamento. Controlla la connessione e riprova."); }
      }, { mosseGuarda: ["ride"] });   // (chi guarda col link può toccare 😂: il resto delle sue mosse il collegamento non lo manda)
    }
  }

  // ---------------- OGNI TELEFONO: la saletta, poi lo studio con la sua regia ----------------
  var RB = null, NOTA_CHIUSA = "🚪 L'host ha chiuso la stanza.";
  function idxDi(vm, id) { for (var i = 0; i < vm.players.length; i++) if (vm.players[i].id === id) return i; return -1; }
  // la mia balla del round (online): la tengo fuori dallo studio, così resta anche se la foto arriva dopo
  var MIA = null;   // { dom: la notizia, testo }
  // (20 nov 2026) la mia balla resta anche se ricarico la pagina: così la rileggo e al voto è ancora «la tua»
  try { MIA = JSON.parse(sessionStorage.getItem("sg-balla-mia") || "null"); } catch (e) {}
  function salvaMia() { try { sessionStorage.setItem("sg-balla-mia", JSON.stringify(MIA)); } catch (e) {} }
  // i messaggi solo per me: ho scritto la verità, ho votato la mia balla, o l'host mi dice qual è la mia balla
  function privatoB(m) {
    if (m.k === "aiuto") { if (RB && RB.aiutoCb) { var dai = RB.aiutoCb; RB.aiutoCb = null; dai(m.balle || []); } return; }
    if (m.k === "mia") { MIA = { dom: m.dom, testo: String(m.testo || "") }; if (RB && RB.S._segnaMia) RB.S._segnaMia(); return; }
    if (m.k === "vera") MIA = null;   // la verità non era una balla buona: non è "la mia"
    if (!RB) return;
    if (m.k === "vera") RB.vera = true;
    if (m.k === "tua") RB.tua = true;
    regiaTick(RB);
  }
  function disegnaVM(t, vm, cb) {
    assicuraStile();
    if (vm.fase === "lobby") { RB = null; return lobbyB(t, vm, cb); }
    // lo studio si fa una volta per partita (e di nuovo se l'host ricomincia dopo la fine)
    // (e da capo se il tavolo è un altro: l'amico che prende il posto dell'host sparito, Passo 5, non usa lo studio di quando era ospite)
    var ids = vm.players.map(function (p) { return p.id; }).join("|");
    if (!RB || RB.t !== t || (!RB.S.vivo() && (vm.fase !== "fine" || !RB.fineFatta))) {
      RB = { t: t, cb: cb, usciti: {}, mie: {}, ids: ids };
      RB.S = ST.crea(t, vm.players, { io: idxDi(vm, cb.myId), esci: function () { cb.onEsci(true); }, titolo: "La Balla Colossale", logo: ["LA BALLA", "COLOSSALE"] }); chipStretti(RB.S);
      if (conTarga(t)) RB.S.vista.classList.add("st-con-targa");   // chi guarda soltanto: il posto della targhetta del core in basso
      vm.players.forEach(function (p, i) { ST.puntiLeggio(RB.S, i, P(p.punti), P(0)); });
    } else if (RB.ids !== ids && RB.S.vivo()) {   // è entrato chi aspettava il round dopo: rifaccio i leggii (i posti di prima restano gli stessi)
      RB.ids = ids; RB.usciti = {};
      RB.S.impostaGiocatori(vm.players, idxDi(vm, cb.myId));
      vm.players.forEach(function (p, i) { ST.puntiLeggio(RB.S, i, P(p.punti), P(0)); });
      if (RB.S.shot) ST.camera(RB.S, RB.S.shot(), 0);
    }
    RB.vm = vm; RB.cb = cb; RB.vmTs = Date.now();
    // il tempo è finito per tutti (o, col telefono riacceso, si è già passati al voto): il foglio della fase di prima si chiude
    if (RB.S._chiudiVelo && (vm.fase !== "scrittura" && vm.fase !== "voto" || (RB.S._veloFase && vm.fase !== RB.S._veloFase))) RB.S._chiudiVelo();
    aggiornaRisate(RB); aggiornaAvanti(RB);   // (i 😂 degli altri e i tocchi di «⏩ Avanti»: solo i numeri, senza ridisegnare)
    regiaTick(RB);
  }
  // «😂 Che balla!»: i 😂 arrivati dagli altri telefoni sui tasti a vista (a ogni risata in più vola una faccina)
  function aggiornaRisate(R) {
    var vm = R.vm, btn = R.rideBtn; if (!btn || !vm.risate) return;
    Object.keys(btn).forEach(function (k) {
      var b = btn[k], l = vm.risate[k] || [], mia = l.indexOf(R.cb.myId) >= 0;
      if (!b.isConnected) return;
      segnaRide(b, l.length + (R.mie[R.kRide + "|" + k] && !mia ? 1 : 0), mia || !!R.mie[R.kRide + "|" + k]);
    });
  }
  function testoLobby(vm) {
    var am = vm.modoAmici === "solo" ? " Ogni round una domanda su uno di voi: lui scrive la verità, gli altri le balle."
      : vm.modoAmici === "no" ? "" : " Ogni tanto la domanda è su uno di voi (👥 Parliamo di te).";
    return "Si gioca con " + (vm.giri === 1 ? "1 round" : vm.giri + " round") + "." + am + (vm.sceglie === false || vm.modoAmici === "solo" ? "" : " 🎯 L'argomento lo sceglie chi è ultimo.")
      + (vm.modoAmici === "solo" ? "" : " 🔥 L'ultima notizia è la Balla Finale, coi punti tripli.") + (vm.ride === false ? "" : " 😂 Alle balle più divertenti va la Balla d'oro.");
  }
  function lobbyB(t, vm, cb) {
    t.lobby({ host: cb.sonoHost, codice: vm.codice, pronta: vm.pronta, min: MIN_ON,
      vuoti: Math.max(0, MIN_ON - vm.players.length),
      giocatori: vm.players.map(function (p, i) { return { id: p.id, nome: p.nome, omino: p.omino || null, host: i === 0, tu: p.id === cb.myId }; }),
      extra: [t.el("p", { class: "modulo-nota bc-lobby sl-doppione", text: testoLobby(vm) + " Ognuno scrive e vota dal suo telefono, tutti insieme." })],
      // nella Sala: chi non è stato scelto guarda soltanto
      spettatore: !cb.sonoHost && (vm.guarda || []).indexOf(cb.myId) >= 0 ? "👀 Questa volta guardi" : null,
      attesa: "Aspetta che l'host cominci!", onComincia: cb.onComincia, onEsci: cb.onEsci });
  }
  async function regiaTick(R) {
    if (R.corre) { R.ancora = true; return; }
    R.corre = true;
    try {
      for (var giri = 0; giri < 40; giri++) {
        R.ancora = false;
        var fatto = await regiaPasso(R);
        if (!fatto && !R.ancora) break;
      }
    } catch (e) {} finally { R.corre = false; }
  }
  // lo stato del round come lo usano le schermate (uguali a quelle del telefono che passa)
  function statoDa(R, vm) {
    var ip = vm.amici ? idxDi(vm, vm.prot) : -1, io = idxDi(vm, R.cb.myId), kR = vm.giro + "." + (vm.rif || 0);
    var rv = vm.fase === "rivela" ? rivDa(vm) : null;
    var st = { S: R.S, t: R.t, g: vm.players, giro: vm.giro, giri: vm.giri,
      d: { domanda: vm.domanda || "", rispostaVera: vm.vera || "", amici: !!vm.amici, prot: ip, protNome: ip >= 0 ? vm.players[ip].nome : "", doppia: !!vm.doppia, cat: vm.catN || null },
      scelte: rv ? rv.scelte : vm.scelte || [], voti: rv ? rv.voti : vm.voti || vm.players.map(function () { return null; }),
      fatti: vm.players.map(function (p) { return (vm.fatti || []).indexOf(p.id) >= 0; }),
      ride: vm.ride !== false, rideBtn: {}, kR: kR };
    // «😂 Che balla!» online: un 😂 a testa per balla (lo conta l'host), mai sulla propria
    var mieR = function (k) { return !!R.mie[kR + "|" + k] || ((vm.risate || [])[k] || []).indexOf(R.cb.myId) >= 0; };
    st.risate = st.scelte.map(function (_, k) { var l = (vm.risate || [])[k] || []; return l.length + (R.mie[kR + "|" + k] && l.indexOf(R.cb.myId) < 0 ? 1 : 0); });
    st.hoRiso = mieR;
    st.miaBalla = function (sc) { return io >= 0 && (sc.autori || []).indexOf(io) >= 0; };
    var me = vm.players[io], guardo = (vm.guarda || []).indexOf(R.cb.myId) >= 0 || (vm.prossimi || []).indexOf(R.cb.myId) >= 0 || (!me && conTarga(R.t));
    st.rideFn = !(me ? !me.via : guardo) ? null : function (k) {   // (chi è uscito non ride; chi guarda nella Sala e chi aspetta il round dopo sì)
      if (mieR(k) || R.vm.fase !== "rivela") return false;
      R.mie[kR + "|" + k] = 1; st.risate[k]++; R.cb.onRide(k); return true;
    };
    return st;
  }
  // la rivelazione online: di ogni risposta il testo e, di quelle già scoperte, voti, autori e verità (il resto non arriva)
  function rivDa(vm) {
    var riv = vm.riv || {}, voti = vm.players.map(function () { return null; });
    var scelte = (vm.scelte || []).map(function (s, k) {
      var r = riv[k];
      if (r) (r.voti || []).forEach(function (i) { if (i >= 0 && i < voti.length) voti[i] = k; });
      return { testo: s.testo, vera: !!(r && r.vera), autori: (r && r.autori) || [], casa: !!(r && r.casa) };
    });
    return { scelte: scelte, voti: voti };
  }
  // un passo della regia: true se ha fatto un momento dello spettacolo (poi si guarda lo stato più recente)
  async function regiaPasso(R) {
    var vm = R.vm, S = R.S;
    if (!S.vivo()) return false;
    vm.players.forEach(function (p, i) {
      if (p.via && !R.usciti[p.id]) { R.usciti[p.id] = true; ST.fuori(S, i, true); ST.testoLeggio(S, i, "👋 uscito", true); }
      else if (!p.via && R.usciti[p.id]) { delete R.usciti[p.id]; ST.fuori(S, i, false); ST.puntiLeggio(S, i, P(p.punti), P(0)); }   // è tornato
    });
    // la chiave del round: il giro e, se il protagonista non ha scritto e si è passati a una notizia, quante volte è successo
    var st = statoDa(R, vm), kG = st.kR;
    if (vm.fase === "apertura") {
      if (R.aperturaFatta) return false;
      R.aperturaFatta = true; await ST.apertura(S); return true;
    }
    R.aperturaFatta = true;
    if (vm.fase === "categoria") {
      if (R.kCat !== kG) { R.kCat = kG; await categoriaOnline(R, st); return true; }
      aggiornaCat(R); return false;
    }
    if (vm.fase === "notizia") {
      if (R.kN === kG) return false;
      R.kN = kG; R.vera = false; R.tua = false;
      ST.viaBarra(S); ST.accendiSolo(S, -1); ST.tutteNormali(S);
      vm.players.forEach(function (p, i) { if (!p.via) ST.puntiLeggio(S, i, P(p.punti), P(0)); });
      if (vm.saltato) {   // «Parliamo di te» saltato: lo studio lo dice, poi la notizia
        ST.terzo(S, null, "😶 " + vm.saltato + " non ha scritto la risposta", "Si passa a una notizia!", "📰"); ST.pubblico(S, "ohh");
        await ST.dorme(2400); ST.viaTerzo(S);
      }
      await ST.suSchermo(S, 800);
      schermoTurno(st, null, "scrive"); R.boxFatti = st.boxFatti;
      ST.FX.rullo(1); await ST.dorme(1100); ST.pubblico(S, "piano");
      if (st.d.amici && R.vm.fase === "notizia") await annunciaAmici(S, st.d.prot, st.d.protNome);
      if (moltiplica(vm.giro, vm.giri) > 1 && R.vm.fase === "notizia") await annunciaDoppio(S, st.d.doppia);
      return true;
    }
    // (chi rientra mentre si scrive o si vota: la prima foto può dirlo ancora "uscito"; quando torna dentro gli si apre il foglio)
    var dentro = function () { var me = vm.players[idxDi(vm, R.cb.myId)]; return !!me && !me.via; };
    if (vm.fase === "scrittura") {
      if (R.kS !== kG || R.vera || (R.fuoriS === kG && dentro())) { R.kS = R.kN = kG; R.fuoriS = dentro() ? null : kG; await scriviOnline(R, st); return true; }
      aggiornaFatti(R, vm, "scrive"); aggiornaAttesa(R); return false;
    }
    if (vm.fase === "risposte") {
      if (R.kR === kG) return false;
      R.kR = R.kS = R.kN = kG; ST.viaBarra(S);
      await presentaRisposte(st); return true;
    }
    if (vm.fase === "voto") {
      if (R.kV !== kG || R.tua || (R.fuoriV === kG && dentro())) { R.kV = R.kR = R.kS = R.kN = kG; R.fuoriV = dentro() ? null : kG; await votaOnline(R, st); return true; }
      aggiornaFatti(R, vm, "vota"); aggiornaAttesa(R); return false;
    }
    if (vm.fase === "voti") {
      if (R.kVo === kG) return false;
      R.kVo = R.kV = kG; ST.viaBarra(S);
      await mostraVoti(st); return true;
    }
    if (vm.fase === "rivela") {
      var kP = kG + "|" + vm.passo;
      if (R.kP === kP) return false;
      R.kP = kP; R.kVo = kG; ST.viaBarra(S);
      R.rideBtn = st.rideBtn; R.kRide = kG;   // (i 😂 degli altri arrivano su questi tasti)
      if (R.kRivP !== kG) {   // (i riquadri mostrano i punti; poi crescono coi punti che volano)
        R.kRivP = kG; R.duello = null; ST.accendiSolo(S, -1); ST.tutteNormali(S);
        vm.players.forEach(function (p, i) { if (!p.via) ST.puntiLeggio(S, i, P(p.punti), 0); });
        await ST.suSchermo(S, 600);
      }
      var nPre = vm.nPre || 0;
      if (vm.passo < nPre) await mostraScelta(st, vm.k, true);
      else await mostraDuello(st, vm.duello || [], vm.passo === nPre ? "attesa" : "timbri", R);
      return true;
    }
    if (vm.fase === "oro") {
      if (R.kOro === kG) return false;
      R.kOro = R.kP = R.kVo = kG; R.rideBtn = null;
      await schermoOro(st, vm.oro, true); return true;
    }
    if (vm.fase === "punti" || vm.fase === "fine") {
      R.rideBtn = null;
      if (R.kPunti !== kG && vm.ultimo) { R.kPunti = kG; await puntiOnline(R, vm); return true; }
      if (vm.fase === "fine") {
        if (R.fineFatta) return false;
        R.fineFatta = true; await finaleOnline(R, vm); return true;
      }
      if (R.kClas !== kG) { R.kClas = kG; await classificaOnline(R, vm); return true; }
      return false;
    }
    return false;
  }
  // «🎯 Sceglie chi è ultimo» online: i tre argomenti sul maxischermo; li tocca solo chi sceglie, gli altri guardano
  async function categoriaOnline(R, st) {
    var S = R.S, el = R.t.el, vm = R.vm, c = vm.cat || {}, i = idxDi(vm, c.chi), io = idxDi(vm, R.cb.myId);
    var mio = c.chi === R.cb.myId && io >= 0 && !vm.players[io].via, k0 = st.kR;
    ST.viaBarra(S); ST.viaTerzo(S); ST.tutteNormali(S); ST.accendiSolo(S, i);
    vm.players.forEach(function (p, n) { if (!p.via) ST.puntiLeggio(S, n, P(p.punti), P(0)); });
    await ST.suSchermo(S, 800);
    if (!S.vivo() || R.vm.fase !== "categoria" || R.kCat !== k0) return;
    if (i >= 0) ST.faccia(S, i, "pensa");
    R.carteCat = schermoCategoria(st, i, c, mio ? function (k) { R.catMia = k0; R.cb.onCat(k); } : null, mio);
    R.catSegnata = null;
    var conto = el("p", { class: "bc-attesa" }), sec = Math.max(1, Math.round(((R.vm.rimMs || TEMPO_CAT) - (Date.now() - R.vmTs)) / 1000));
    ST.barra(S, [ conto, faccineB(R.t) ]);
    R.t.contoAvanti(conto, sec, null, "bc-cat|" + vm.sessione + "|" + k0, mio ? "Scegli entro " : "Si sceglie a caso tra ");
    aggiornaCat(R);
  }
  // l'argomento scelto (arriva con la foto dopo): si accende quella carta, le altre si spengono (solo quella parte cambia)
  function aggiornaCat(R) {
    var c = R.vm.cat, k0 = statoDa(R, R.vm).kR;
    if (!c || c.k == null || !R.carteCat || R.catSegnata === k0 || R.kCat !== k0) return;
    R.catSegnata = k0;
    segnaCategoria(R.carteCat, c.k); ST.viaBarra(R.S); tic(880);
    var i = idxDi(R.vm, c.chi); if (i >= 0) ST.faccia(R.S, i, "esulta");
  }
  function tempoRimasto(R) { return Math.max(3000, (R.vm.rimMs || 0) - (Date.now() - R.vmTs)); }   // il tempo che resta secondo l'host
  // tutti scrivono insieme: la telecamera va sul mio leggio e si apre il MIO foglio
  async function scriviOnline(R, st) {
    var S = R.S, el = R.t.el, cb = R.cb, vm = R.vm, io = idxDi(vm, cb.myId), me = vm.players[io];
    var riprova = R.vera; R.vera = false;
    schermoTurno(st, null, "scrive"); R.boxFatti = st.boxFatti; aggiornaFatti(R, vm, "scrive", true);
    if (io < 0 || !me || me.via || (!riprova && (vm.fatti || []).indexOf(cb.myId) >= 0)) { await ST.suSchermo(S, 800); attesaOnline(R, io < 0 || !me || me.via); return; }
    var vero = eProt(st, io);   // «Parliamo di te» e la domanda è su di me: scrivo la verità
    ST.accendiSolo(S, io); ST.testoLeggio(S, io, vero ? "🤫 la verità" : "✍️ scrive");
    if (!riprova) {
      if (vero) ST.terzo(S, io, "La domanda è su di te!", "Scrivi la verità: gli altri dovranno trovarla", "🤫");
      else ST.terzo(S, io, "Scrivete tutti la vostra balla!", st.d.amici ? "Su " + st.d.protNome + ": deve sembrare vera" : "Deve sembrare vera", "✍️");
      await ST.suLeggio(S, io, 700); ST.viaTerzo(S); ST.lampo(S);
    }
    if (riprova && ST.viaBarra) ST.viaBarra(S);
    var puoAiuto = !vero && (vm.aiuto || []).indexOf(cb.myId) >= 0;
    var testo = await apriBiglietto(st, io, { ms: tempoRimasto(R), verita: false, vero: vero, avviso: riprova ? avvisoVera(st) : null,
      aiuto: puoAiuto ? function (dai) { R.aiutoCb = dai; cb.onAiuto(); } : null });
    if (!S.vivo()) return;
    if (testo && R.vm.fase === "scrittura") { if (!vero) { MIA = { dom: vm.domanda, testo: testo }; salvaMia(); } cb.onBalla(testo); }   // (l'host poi conferma, o dice "è la verità")
    ST.testoLeggio(S, io, testo ? "✅ fatto" : "😶 niente"); ST.faccia(S, io, testo ? "esulta" : "triste");
    await ST.suSchermo(S, 800);
    ST.faccia(S, io, null);
    if (R.vm.fase === "scrittura") barraB(S, [ el("p", { class: "bc-attesa", text: testo ? (vero ? "Fatto! Aspettiamo gli altri…" : "✅ La tua balla: «" + vis(testo) + "». Aspettiamo gli altri…") : "⏰ Tempo scaduto: salti questa balla, ma puoi votare" }), faccineB(R.t) ]);
  }
  // chi non scrive/vota adesso (guarda, oppure ha già finito): una riga e le faccine, mentre gli altri finiscono
  function attesaOnline(R, guardo) {
    var S = R.S, el = R.t.el, f = R.vm.fase;
    if (!S.vivo() || (f !== "scrittura" && f !== "voto")) return;
    var miaQui = !guardo && f === "scrittura" && MIA && MIA.dom === R.vm.domanda ? MIA.testo : "";
    barraB(S, [ el("p", { class: "bc-attesa", text: !guardo ? (miaQui ? "✅ La tua balla: «" + vis(miaQui) + "». Aspettiamo gli altri…" : "Fatto! Aspettiamo gli altri…") : testoGuardo(R) }), faccineB(R.t) ]);
  }
  // chi guarda: se intanto l'host l'ha messo tra chi gioca dal round dopo, la riga lo dice (cambia solo la scritta)
  // (12 nov 2026: senza la telecamera la riga si scrive prima che arrivi la foto con «prossimi»)
  function aggiornaAttesa(R) {
    var me = R.vm.players[idxDi(R.vm, R.cb.myId)]; if (me && !me.via) return;
    var p = R.S.barraEl.querySelector(".bc-attesa"), tx = testoGuardo(R);
    if (p && /^(👀|✋)/.test(p.textContent) && p.textContent !== tx) p.textContent = tx;
  }
  // la riga di chi non gioca questo round: aspetta il round dopo, guarda nella Sala, o guarda soltanto
  function testoGuardo(R) {
    var vm = R.vm, id = R.cb.myId;
    if ((vm.prossimi || []).indexOf(id) >= 0) return "✋ Giochi dal prossimo round: intanto guarda!";
    if ((vm.guarda || []).indexOf(id) >= 0) return "👀 Questa volta guardi: gioca chi è stato scelto.";
    return "👀 Stai guardando: alla prossima partita giochi anche tu.";
  }
  // chi guarda soltanto (col link "guarda", fuori dal torneo a eliminazione): le faccine e l'uscita le dà la targhetta del core
  function conTarga(t) { return !!(t && t.guarda && !t.eliminazione); }
  function faccineB(t) { return conTarga(t) || !t.faccine ? null : t.faccine(); }
  // tutti votano insieme, ognuno dal suo telefono; il tabellone resta sul maxischermo
  async function votaOnline(R, st) {
    var S = R.S, el = R.t.el, cb = R.cb, vm = R.vm, io = idxDi(vm, cb.myId), me = vm.players[io];
    var riprova = R.tua; R.tua = false;
    schermoTurno(st, null, "vota"); R.boxFatti = st.boxFatti; aggiornaFatti(R, vm, "vota", true);
    if (io < 0 || !me || me.via || (!riprova && (vm.fatti || []).indexOf(cb.myId) >= 0)) { await ST.suSchermo(S, 800); attesaOnline(R, io < 0 || !me || me.via); return; }
    if (eProt(st, io)) {   // «Parliamo di te» e la domanda è su di me: la verità la so, non voto
      ST.testoLeggio(S, io, "🤫 la sa"); await ST.suSchermo(S, 800);
      if (R.vm.fase === "voto") barraB(S, [ el("p", { class: "bc-attesa", text: "🤫 La domanda è su di te: non voti. Guarda chi ci casca!" }), faccineB(R.t) ]);
      return;
    }
    ST.accendiSolo(S, io); ST.testoLeggio(S, io, "🗳️ vota");
    if (!riprova) { ST.terzo(S, io, "Tutti al voto!", "Qual è la risposta vera?", "🗳️"); await ST.suLeggio(S, io, 700); ST.viaTerzo(S); ST.lampo(S); }
    var mia = function (sc) { return !!MIA && MIA.dom === R.vm.domanda && norm(sc.testo) === norm(MIA.testo); };
    var k = await apriVoto(st, io, { ms: tempoRimasto(R), mia: mia, avviso: riprova ? "✍️ Quella è la tua balla! Vota un'altra risposta." : null });
    if (!S.vivo()) return;
    if (k != null && R.vm.fase === "voto") cb.onVoto(k);
    ST.testoLeggio(S, io, k != null ? "✅ votato" : "😶 niente"); ST.faccia(S, io, "pensa");
    await ST.suSchermo(S, 800);
    ST.faccia(S, io, null);
    if (R.vm.fase === "voto") barraB(S, [ el("p", { class: "bc-attesa", text: k != null ? "Votato! Aspettiamo gli altri…" : "Aspettiamo gli altri…" }), faccineB(R.t) ]);
  }
  // chi ha già finito: le spunte sotto il maxischermo e sui leggii (si rifanno solo se cambia qualcosa)
  function aggiornaFatti(R, vm, cosa, forza) {
    var S = R.S, el = R.t.el, fatti = vm.fatti || [], k = cosa + "|" + fatti.join("|");
    if (!forza && R.kFatti === k) return;
    R.kFatti = k;
    var prot = vm.amici ? vm.prot : null;   // «Parliamo di te»: il protagonista scrive la verità e non vota
    if (R.boxFatti) {
      ST.vuota(R.boxFatti);
      vm.players.forEach(function (p) { if (p.via || (cosa === "vota" && p.id === prot)) return; var ok = fatti.indexOf(p.id) >= 0;
        R.boxFatti.appendChild(el("span", { class: ok ? "ok" : "" }, [ fac(el, p), el("span", { text: (ok ? "✅ " : "") + (p.id === R.cb.myId ? "Tu" : p.nome) }) ])); });
    }
    vm.players.forEach(function (p, i) {
      if (p.via) return; var ok = fatti.indexOf(p.id) >= 0;
      if (p.id === prot) return ST.testoLeggio(S, i, cosa === "vota" ? "🤫 la sa" : ok ? "✅ fatto" : "🤫 la verità");
      ST.testoLeggio(S, i, ok ? (cosa === "vota" ? "✅ votato" : "✅ fatto") : (cosa === "vota" ? "🗳️ vota" : "✍️ scrive"));
    });
  }
  // i punti del round scorrono sui leggii
  async function puntiOnline(R, vm) {
    var S = R.S, tot = vm.ultimo || {};
    ST.viaBarra(S); ST.accendiSolo(S, -1); ST.viaTerzo(S);
    await ST.largo(S, 900);
    for (var i = 0; i < vm.players.length; i++) {
      var p = vm.players[i]; if (p.via) continue;
      var d = tot[p.id] || 0;
      ST.puntiLeggio(S, i, P(p.punti), S.L[i] && S.L[i].valore === P(p.punti) ? 0 : P(d));
      ST.faccia(S, i, d > 0 ? "esulta" : "triste");
      await ST.dorme(150);
    }
    ST.pubblico(S, "applauso");
    await ST.dorme(500); ST.tutteNormali(S);
  }
  function ordineB(vm) { return vm.players.filter(function (p) { return !p.via; }).sort(function (x, y) { return y.punti - x.punti; }); }
  async function classificaOnline(R, vm) {
    var S = R.S, el = R.t.el, cb = R.cb, tot = vm.ultimo || {};
    await ST.suSchermo(S, 800);
    ST.fermaTimer(S); ST.vuota(S.sch);
    var ultimoR = moltiplica(vm.giro + 1, vm.giri) > 1;
    schermoClassifica(S, el, ordineB(vm).map(function (p) { return { g: p, nome: p.nome, punti: p.punti, ultimo: tot[p.id] || 0, tu: p.id === cb.myId }; }),
      { giro: vm.giro + 1, giri: vm.giri, finale: ultimoR && !!vm.prossimaFinale, doppio: ultimoR && !vm.prossimaFinale, oro: oroPerClassifica({ scelte: vm.scelte || [], g: vm.players }, vm.oro, cb.myId) });
    // "Si va avanti tra 12…" per tutti (il tempo lo tiene l'host); «⏩ Avanti» a chi gioca: si parte subito se lo tocca più di metà
    var sec = Math.max(1, Math.round(((R.vm.rimMs || 12000) - (Date.now() - R.vmTs)) / 1000)), k = "bc-notizia|" + vm.sessione + "|" + vm.giro;
    var conto = el("p", { class: "bc-attesa" }), me = vm.players[idxDi(vm, cb.myId)], bAv = null;
    if (me && !me.via) {
      bAv = el("button", { class: "btn btn-primario bc-avanti", type: "button", onclick: function () {
        if (bAv.disabled) return; R.avantiMio = k; bAv.disabled = true; aggiornaAvanti(R);
        try { if (navigator.vibrate) navigator.vibrate(10); } catch (e) {}
        cb.onAvanti();
      } }, [ el("span", { class: "tx", text: "⏩ Avanti" }), el("span", { class: "quanti" }) ]);
    }
    R.bAvanti = bAv; R.kAvanti = k;
    var tocca = !bAv && (vm.prossimi || []).indexOf(cb.myId) >= 0 ? el("p", { class: "bc-attesa", text: "✋ Al prossimo round giochi anche tu!" }) : null;
    ST.barra(S, [ conto, bAv || tocca, faccineB(R.t) ]);
    R.t.contoAvanti(conto, sec, null, k);
    aggiornaAvanti(R);
  }
  // «⏩ Avanti» sulla classifica del round: quanti l'hanno toccato (servono più di metà); il mio tocco resta segnato
  function aggiornaAvanti(R) {
    var b = R.bAvanti, vm = R.vm; if (!b || !b.isConnected || vm.fase !== "punti") return;
    var l = vm.avanti || [], mio = l.indexOf(R.cb.myId) >= 0 || R.avantiMio === R.kAvanti, n = l.length + (mio && l.indexOf(R.cb.myId) < 0 ? 1 : 0);
    var q = b.querySelector(".quanti"), tx = n + " su " + (vm.servono || 1);
    if (q.textContent !== tx) q.textContent = tx;
    var t0 = mio ? "✅ Avanti" : "⏩ Avanti", s = b.querySelector(".tx");
    if (s.textContent !== t0) s.textContent = t0;
    b.disabled = mio;
  }
  async function finaleOnline(R, vm) {
    var S = R.S, t = R.t, el = t.el, cb = R.cb, clas = vm.classifica || [];
    // vince il primo della classifica (chi è uscito sta in fondo); a pari punti vincono in tanti
    var gen = clas.map(function (r) { var p = vm.players[idxDi(vm, r.id)] || {}; return { id: r.id, nome: r.nome, omino: p.omino || null, punti: r.punti, via: r.via, tot: r.tot }; });
    salvaContatori(clas, cb.myId, true, vm.sessione);
    await schermoPodio(S, el, gen, true);
    if (!S.vivo()) return;
    var primi = clas.filter(function (r) { return r.pos === 1; });
    var titolo = !primi.length ? "Fine partita" : primi.length === 1 ? "Vince " + primi[0].nome + "!" : "Pareggio!";
    var s = t.schermata({ chiara: true, icona: "🏆", titolo: titolo, sotto: "La Balla Colossale" });
    var box = el("div", { class: "bc-fin" + (clas.length > 6 ? " tanti" : "") });
    clas.forEach(function (r) {
      var p = vm.players[idxDi(vm, r.id)] || r;
      box.appendChild(el("div", { class: "bc-cl" + (r.pos === 1 ? " primo" : "") }, [
        el("span", { class: "pos", text: medaglia(r.pos) }), fac(el, p), el("span", { class: "nm bc-nt" }, [ el("span", { class: "nt", text: r.nome }), r.id === cb.myId || r.via ? el("span", { class: "tu", text: r.id === cb.myId ? " (tu)" : " (uscito)" }) : null ]),
        el("span", { class: "pt", text: fmtP(r.punti) + ((window.innerWidth || 400) < 400 && clas.some(function (q) { return q.nome.length > 11; }) ? "" : " punti") }) ]));
    });
    s._contenuto.appendChild(box);
    // (23 dic 2026) i nomi lunghi sempre interi, mai coi puntini
    [0, 70, 420].forEach(function (ms) { setTimeout(function () { if (window.SGCuore && SGCuore.nomeIntero) [].forEach.call(box.querySelectorAll(".nt"), function (n) { SGCuore.nomeIntero(n); }); }, ms); });
    // i tasti di fine comuni (all'host e a chi ha giocato), se li disegna il core: allora niente tasti nostri né "Aspetta l'host"
    // (la nota resta nascosta: serve solo se l'host chiude la stanza)
    // (chi guarda soltanto: i tasti di fine del core se ci sono, se no la targhetta "👀 Guardi · ✕" basta: niente Esci nostro)
    var haGiocato = cb.sonoHost || idxDi(vm, cb.myId) >= 0, targa = conTarga(t);
    var comuni = (haGiocato || targa) && t.tastiFine(s._piede, cb.sonoHost ? { host: true, nuova: cb.onNuova, esci: cb.onEsci } : { host: false, esci: cb.onEsci });
    if (targa) s.classList.add("bc-con-targa");
    if (cb.sonoHost) { if (!comuni) s._piede.appendChild(el("button", { class: "btn btn-primario", text: "↻ Nuova partita (stessi amici)", onclick: cb.onNuova })); }
    else {
      var guardo = !haGiocato && (vm.guarda || []).indexOf(cb.myId) >= 0, aspetto = !haGiocato && (vm.prossimi || []).indexOf(cb.myId) >= 0;
      s._contenuto.appendChild(R.notaFine = el("p", { class: "modulo-nota", style: "text-align:center", text: cb.chiusa ? NOTA_CHIUSA
        : comuni ? "" : guardo ? "👀 Questa volta hai guardato." : aspetto ? "✋ Sei dentro: alla prossima partita giochi anche tu!"
        : targa ? "👀 Hai guardato: se l'host fa un'altra partita, entri anche tu." : "⏳ Aspetta l'host: se fa un'altra partita, torni da solo nella saletta." }));
      if (!R.notaFine.textContent) R.notaFine.hidden = true;
    }
    var fa = faccineB(t);   // le faccine mentre si guarda la classifica
    if (fa) { fa.style.marginTop = "10px"; s._contenuto.appendChild(fa); }
    if (!comuni && !targa) s._piede.appendChild(el("button", { class: "btn btn-fantasma", text: "🏠 Esci", onclick: cb.onEsci }));
    t.mostra(s);
  }

  // =========================================================
  //  LO STILE (prefisso bc-)
  // =========================================================
  // 🖥️ SUL COMPUTER (14 dic 2026, ripasso): la Balla a schermo largo. Solo col mouse e lo schermo largo (la stessa media di
  //   SG.computer()): telefoni e tablet non cambiano. Niente zoom né transform: le cose sono più larghe e le scritte più grandi.
  //   PC_LARGO = false: la colonna di prima
  var PC_LARGO = true;
  // 🔠 (22 dic 2026, la partita di controllo; regola del 21 dic: «non voglio le scritte così grandi che sembrano un gioco per vecchi
  // di 90 anni») sul telefono le risposte da votare hanno anche in 3 la misura della partita in 8. Sul computer resta tutto com'era
  var CSS_TEL = "@media not all and (hover:hover) and (pointer:fine) and (min-width:900px) and (min-aspect-ratio:5/4){" + [
    ".bc-scelta{font-size:clamp(17px,calc(var(--alt,640px) * .0197),18px)}",
    ".bc-chi b{line-height:1.1;min-width:0}.bc-chi small{white-space:nowrap;flex:0 0 auto}.bc-chi:has(small){padding-right:12px}",
    ".bc-ritaglio.amici .bc-testata{letter-spacing:.05em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.bc-duello>.bc-giro{letter-spacing:.07em}",
    ".bc-frase,.bc-annuncio small{text-wrap:balance}.bc-loc:not(.con-barra) .st-sch-in{padding-bottom:104px}.bc-loc:not(.con-barra) .st-terzo{bottom:calc(24px + env(safe-area-inset-bottom))}",
    ".bc-gradino .nm{line-height:1.1;white-space:normal;text-align:center;overflow-wrap:anywhere}"
  ].join("") + "}";
  var CSS_PC = "@media (hover:hover) and (pointer:fine) and (min-width:900px) and (min-aspect-ratio:5/4){" + [
    "#app:has(> .schermata.g-balla .st-vista){max-width:min(var(--col-largo),1180px)} .g-balla .st-barra{padding-left:max(14px,calc(50% - 410px));padding-right:max(14px,calc(50% - 410px))}",
    ".g-balla .st-vista{max-width:none}",
    ".g-balla .bc-coppia{flex-direction:row;align-items:flex-start;justify-content:center;gap:28px;max-width:1040px}.g-balla .bc-duo{flex:1 1 0;max-width:500px}",
    ".g-balla :is(.bc-ritaglio,.bc-tab,.bc-big,.bc-riv-testa,.bc-ignorate,.bc-clas2,.bc-podio,.bc-premi-lista,.bc-premio-riga,.bc-cats,.bc-fatti){max-width:820px}",
    ".g-balla .bc-sch.riv2 .bc-big{max-width:820px}.g-balla .bc-riv-testa .bc-notizia{font-size:24px}",
    ".g-balla .bc-carta{max-width:820px}",
    ".g-balla .bc-carta:not(.piccola):not(.stretta):not(.mini):not(.tastiera)>.bc-ritaglio .bc-notizia{font-size:30px}.g-balla .bc-carta .bc-penna{font-size:30px}",
    ".g-balla .bc-chi{font-size:24px}.g-balla .bc-chi .fac{width:52px;height:52px}.g-balla .bc-carta>.bc-et{font-size:20px}.g-balla .bc-et{font-size:16px}",
    ".g-balla .bc-scelte:not(.tante) .bc-scelta .n{width:32px;height:32px;font-size:16px}",
    ".g-balla .bc-chi-sch{font-size:30px}.g-balla .bc-giro{font-size:17px}",
    ".g-balla .bc-fatti>span{font-size:19px}.g-balla .bc-fatti .fac{width:38px;height:38px}",
    ".g-balla .bc-ign .tx{font-size:26px}.g-balla .bc-ign .di{font-size:16px}",
    ".g-balla .bc-cat-c{font-size:28px;min-height:92px}.g-balla .bc-cat-c .ic{font-size:42px}",
    ".g-balla .bc-clas2 .bc-cl .nm b{font-size:22px}.g-balla .bc-clas2 .bc-cl .pt{font-size:28px}.g-balla .bc-clas2 .bc-cl .fac{width:54px;height:54px}.g-balla .bc-frase{font-size:20px}",
    ".g-balla .bc-premio-riga .cosa b{font-size:22px}.g-balla .bc-premio-riga .cosa small{font-size:15px}.g-balla .bc-gradino .nm{font-size:19px}",
    ".g-balla .bc-attesa{font-size:18px}"
  ].join("") + "}";
  function assicuraStile() {
    if (document.getElementById("sg-balla-css")) return;
    var s = document.createElement("style"); s.id = "sg-balla-css";
    s.textContent = [
      "@font-face{font-family:'BC Titolo';font-style:normal;font-weight:900;font-display:swap;src:url(data:font/woff2;base64," + FONT_TITOLO + ") format('woff2')}",
      ".bc-sch .fac,.bc-chi .fac,.bc-cl .fac{border-radius:50%;overflow:hidden;background:rgba(255,255,255,.12);flex:0 0 auto}",
      ".bc-sch .fac svg,.bc-chi .fac svg,.bc-cl .fac svg{width:100%;height:100%;display:block}",
      // il maxischermo
      ".bc-sch{flex:1;min-height:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;text-align:center;padding:0 4px}",
      ".bc-chi-sch{font-size:22px;font-weight:900;color:#fff}",
      ".bc-giro{font-size:14px;font-weight:900;letter-spacing:.18em;text-transform:uppercase;color:var(--o-oro-testo)}",
      ".bc-fatti{display:flex;gap:8px;flex-wrap:wrap;justify-content:center;max-width:96%}",
      ".bc-fatti>span{display:flex;align-items:center;gap:6px;font-size:16px;font-weight:800;background:rgba(255,255,255,.1);border-radius:99px;padding:3px 11px 3px 3px}",
      ".bc-fatti>span.ok{background:rgba(55,212,126,.25)}",
      ".bc-fatti .fac{width:30px;height:30px}",
      ".bc-fatti.fitti{gap:5px}.bc-fatti.fitti>span{font-size:12.5px;gap:4px;padding:2px 9px 2px 2px}.bc-fatti.fitti .fac{width:22px;height:22px}",
      // il tabellone delle risposte
      ".bc-sch.tab{justify-content:flex-start;justify-content:safe center;overflow:visible;gap:10px;padding-top:46px}",
      ".bc-sch.tab .bc-notizia{font-size:calc(var(--fs,18px) + 1px)}.bc-sch.tab .bc-ritaglio{padding:9px 12px 11px}",
      ".bc-sch.tab.soloFacce .bc-fatti{gap:4px}.bc-sch.tab.soloFacce .bc-fatti>span{padding:2px}.bc-sch.tab.soloFacce .bc-fatti>span>span:not(.fac){display:none}.bc-sch.tab.corto .bc-ritaglio{display:none}",
      ".bc-sch.tab.minimo{gap:6px}.bc-sch.tab.minimo .bc-tab{gap:4px}.bc-sch.tab.minimo .bc-riga{padding:3px 8px 3px 4px}.bc-sch.tab.minimo .bc-riga .n{width:22px;height:22px;font-size:12px}.bc-sch.tab.minimo .bc-chi-sch{font-size:18px}",
      ".bc-tab{display:flex;flex-direction:column;gap:7px;width:100%;max-width:440px;perspective:700px}",
      ".bc-riga{display:flex;align-items:center;gap:9px;text-align:left;background:#f5efe0;color:#1b1610;border-radius:12px;padding:6px 10px 6px 6px;box-shadow:0 5px 14px rgba(0,0,0,.35);transform-origin:50% 0;transition:transform .4s cubic-bezier(.3,1.4,.5,1),opacity .3s}",
      ".bc-riga.giu{transform:none;opacity:.3;background:rgba(255,255,255,.14)}.bc-riga.giu .tx{visibility:hidden}",
      ".bc-riga .n{flex:0 0 auto;width:26px;height:26px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:#1b1610;color:#f5efe0;font-weight:900;font-size:14px}",
      ".bc-riga .tx{flex:1;min-width:0;font-family:" + TESTO + ";font-size:var(--fs,18px);font-weight:800;line-height:1.2;overflow-wrap:anywhere}",
      ".bc-riga .vv{flex:0 0 auto;display:flex;max-width:45%;flex-wrap:wrap;justify-content:flex-end}",
      ".bc-riga .vv .fac{width:26px;height:26px;margin-left:-6px;border:2px solid #fffdf4;background:#e9e3d2;animation:bcPop .35s cubic-bezier(.3,1.6,.5,1) both}",
      ".bc-chi-sch.pulsa,.bc-giro.pulsa{animation:bcPulsa 1.1s ease-in-out infinite}",
      ".bc-aiuto-box{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;align-items:center;flex:0 0 auto}",
      ".bc-aiuto{border:0;border-radius:99px;padding:7px 16px;font:inherit;font-size:14px;font-weight:800;color:#fff;background:rgba(255,255,255,.12);box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.28);cursor:pointer}",
      ".bc-aiuto-et{width:100%;text-align:center;font-size:13px;font-weight:800;color:var(--o-tenue)}",
      ".bc-aiuto-b{border:0;border-radius:12px;padding:7px 12px;font:inherit;font-size:15px;font-weight:800;background:#f5efe0;color:#1b1610;max-width:100%;cursor:pointer}.bc-aiuto-b.sel{box-shadow:0 0 0 3px #e0225a}",
      ".bc-carta.tastiera .bc-aiuto{padding:4px 12px;font-size:12px}.bc-carta.tastiera .bc-aiuto-et{display:none}.bc-carta.tastiera .bc-aiuto-b{font-size:13px;padding:4px 10px}",
      ".bc-sch.riv2 .bc-big .bc-timbro.lungo,.bc-timbro.lungo{font-size:clamp(14px,calc(var(--alt,640px) * .022),17px);white-space:nowrap;text-align:center;line-height:1.05;padding:3px 10px;top:-24px;letter-spacing:.02em}",
      ".bc-duello{gap:8px}.bc-sch.riv2.bc-duello>.bc-giro{margin:2px 0 16px}.bc-duello>*{flex:0 0 auto}",
      ".bc-coppia{display:flex;flex-direction:column;gap:clamp(26px,calc(var(--alt,640px) * .05),44px);width:100%;align-items:center}",
      ".bc-duo{display:flex;flex-direction:column;align-items:center;gap:8px;width:100%;max-width:460px;padding-top:20px}",
      ".bc-sch.riv2.bc-duello .bc-big .bc-timbro,.bc-sch.riv2.bc-duello .bc-big .bc-timbro.lungo{font-size:clamp(13px,calc(var(--alt,640px) * .022),19px);top:-30px;right:4px;border-width:3px;padding:2px 8px}",
      ".bc-sch.riv2.bc-duello .bc-big{padding-top:clamp(20px,calc(var(--alt,640px) * .034),32px)}",
      ".bc-sch.riv2.bc-duello .bc-big.con-ride{margin-bottom:24px}",
      ".bc-sch.riv2.bc-duello .bc-big{padding:clamp(20px,calc(var(--alt,640px) * .034),32px) 16px clamp(14px,calc(var(--alt,640px) * .026),28px)}.bc-sch.riv2.bc-duello .bc-big.con-ride{padding-bottom:26px}",
      ".bc-sch.riv2.bc-duello .bc-big .tx,.bc-sch.riv2.bc-duello .bc-big.lunga .tx{font-size:clamp(19px,calc(var(--alt,640px) * .032),30px)}.bc-sch.riv2.bc-duello .bc-big.lunghissima .tx{font-size:clamp(16px,calc(var(--alt,640px) * .026),24px)}",
      ".bc-duello .bc-votante.grande{font-size:15px;padding:2px 10px 2px 2px}.bc-duello .bc-votante.grande .fac{width:30px;height:30px}",
      ".bc-duello .bc-autore-sch{padding:6px 12px 6px 6px}.bc-duello .bc-autore-sch .fac{width:38px;height:38px}.bc-duello .bc-autore-sch .pp{font-size:20px}.bc-duello .bc-autore-sch b{font-size:17px}",
      ".bc-duello .bc-stessa{font-size:14px}.bc-duello .bc-premio{font-size:15px;padding:4px 12px}",
      "@keyframes bcPulsa{50%{transform:scale(1.07)}}",
      // il ritaglio di giornale
      ".bc-ritaglio{position:relative;width:100%;max-width:440px;margin:0 auto;padding:9px 12px 11px;box-sizing:border-box;text-align:left;color:#1b1610;",
        "background:repeating-linear-gradient(0deg,rgba(80,60,30,.03) 0 2px,transparent 2px 5px),#f5efe0;border-radius:2px;box-shadow:0 12px 28px rgba(0,0,0,.5);transform:rotate(-.8deg)}",
      ".bc-testata{text-align:center;border-bottom:3px double #1b1610;padding-bottom:2px}",
      ".bc-ritaglio .bc-gn{font:900 23px/1.08 " + TITOLO + ";letter-spacing:-.01em}",   // (più forte di «.st-schermo div» dello studio)
      ".bc-gs{font:800 9px/1.2 " + TESTO + ";letter-spacing:.12em;text-transform:uppercase;color:#5a4f40;margin:2px 0 1px}",
      ".bc-griga{display:flex;justify-content:space-between;gap:8px;font:800 9.5px/1.25 " + TESTO + ";letter-spacing:.04em;text-transform:uppercase;border-bottom:1px solid #1b1610;padding:3px 1px;white-space:nowrap}",
      ".bc-griga span{overflow:hidden;text-overflow:ellipsis}.bc-griga span:first-child{flex:0 1 auto;min-width:0}",
      ".bc-occhio{font:800 11px/1.25 " + TESTO + ";letter-spacing:.12em;color:#c92a2a;text-transform:uppercase;margin:7px 0 3px}",
      ".bc-ritaglio.finale .bc-occhio{display:inline-block;color:#fff;background:#c92a2a;padding:2px 7px;border-radius:2px}",
      ".bc-colonne{display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;margin-top:9px;border-top:1px solid #1b1610;padding-top:6px}",
      ".bc-colonne i{display:block;height:4px;background:#d8cfbb;margin:0 0 4px;border-radius:2px}.bc-colonne i:nth-child(3n){width:70%}",
      ".bc-ritaglio.grande{padding:11px 14px 13px}.bc-ritaglio.grande .bc-gn{font-size:31px}.bc-ritaglio.grande .bc-notizia{font-size:var(--ft,26px);line-height:1.14}",
      ".bc-ritaglio.grande.bassa .bc-colonne,.bc-ritaglio.grande.bassa .bc-gs{display:none}",
      ".bc-notizia{margin:0;font:900 19px/1.18 " + TITOLO + ";font-variant-numeric:lining-nums;letter-spacing:-.003em;overflow-wrap:break-word}",
      ".bc-buco{display:inline-block;min-width:4.2em;padding:0 .14em;vertical-align:-.12em;line-height:1.05;background:#ffd84a;border-bottom:.09em solid #c92a2a;border-radius:.06em .06em 0 0}",
      ".bc-buco:empty{height:.95em}",
      ".bc-buco.pieno{min-width:0;vertical-align:baseline;background:#ffe98a;font-family:" + TESTO + ";font-weight:800;font-size:.9em;letter-spacing:0;color:#14306b}",
      // il foglio segreto
      ".bc-velo{position:absolute;inset:0;z-index:21;overflow-y:auto;-webkit-overflow-scrolling:touch;padding:calc(12px + env(safe-area-inset-top)) 12px 24px;background:radial-gradient(80% 40% at 80% 0%,rgba(139,61,255,.22),transparent 70%),#0d1020;opacity:0;pointer-events:none;transition:opacity .25s}",
      ".bc-velo.on{opacity:1;pointer-events:auto}",
      ".bc-carta{position:relative;margin:0 auto;max-width:460px;display:flex;flex-direction:column;gap:12px;animation:bcEntra .55s cubic-bezier(.2,1.2,.4,1) both}",
      ".bc-velo.via .bc-carta{animation:bcEsce .3s ease-in forwards}",
      "@keyframes bcEntra{from{transform:translateY(40%) scale(.3) rotate(-6deg);opacity:0}to{transform:none;opacity:1}}",
      "@keyframes bcEsce{to{transform:translateY(55%) scale(.3) rotate(5deg);opacity:0}}",
      ".bc-chi{display:flex;align-items:center;gap:8px;color:#fff;font-size:20px;padding-right:46px}",
      ".bc-chi .fac{width:44px;height:44px}",
      ".bc-chi small{margin-left:auto;font-size:13px;font-weight:800;color:var(--o-oro-testo)}",
      ".bc-scrivi{display:block;background:#fffdf4;border-radius:14px;padding:10px 12px 8px;box-shadow:0 8px 20px rgba(0,0,0,.35)}",
      ".bc-et{display:block;font-size:14px;font-weight:900;color:#5a4a9a;margin-bottom:4px}",
      ".bc-carta>.bc-et{color:#fff;font-size:16px;text-align:center;margin:2px 0 -4px}",
      ".bc-penna{display:block;width:100%;box-sizing:border-box;resize:none;border:0;border-bottom:2px dashed rgba(27,22,16,.3);background:transparent;font-family:" + TESTO + ";font-size:22px;font-weight:800;line-height:1.3;color:#14306b;padding:2px;outline:none;border-radius:0}",
      ".bc-pezzo{display:flex;align-items:flex-start;gap:8px;margin-top:4px}.bc-pezzo .nn{flex:0 0 auto;width:26px;height:26px;margin-top:4px;border-radius:50%;background:#c92a2a;color:#fff;display:flex;align-items:center;justify-content:center;font:900 14px " + TESTO + "}.bc-pezzo .cc{flex:1;min-width:0}",
      ".bc-scrivi.doppia .bc-penna{font-size:20px}.bc-scrivi.doppia .bc-conta{margin-top:1px}",
      ".bc-penna:focus{border-bottom-color:#c92a2a}",
      ".bc-conta{text-align:right;font-size:14px;font-weight:800;color:#62668a;margin-top:4px}.bc-conta.on{color:#8a5a00}.bc-conta.poche{color:#c4213f}",
      ".bc-avviso{display:none;background:var(--o-ambra);color:#2a1a00;border-radius:12px;padding:9px 12px;font-weight:800;font-size:15px;line-height:1.35}",
      ".bc-avviso.on{display:block;animation:bcScuoti .4s}",
      "@keyframes bcScuoti{20%,60%{transform:translateX(-6px)}40%,80%{transform:translateX(6px)}}",
      ".bc-ok{width:100%;margin:0;position:sticky;bottom:0;z-index:2;box-shadow:0 -6px 16px rgba(10,12,24,.6)}",   // il tasto resta sempre a vista
      ".bc-tempo-riga{display:flex;align-items:center;gap:8px}.bc-tempo-riga .bc-tempo{flex:1}",
      ".bc-sec{min-width:30px;text-align:right;font-size:17px;font-weight:900;color:var(--o-oro-testo);font-variant-numeric:tabular-nums}.bc-sec.poco{color:var(--o-rosso-testo)}",
      // ⌨️ con la tastiera aperta: niente scorrere, la notizia riempie lo spazio (la scritta la regola grandeNotizia), sotto il campo e «Fatto» in una riga
      ".bc-velo.tastiera{overflow:hidden;display:flex;flex-direction:column;padding:8px}",
      ".bc-carta.tastiera{flex:1;min-height:0;width:100%;max-width:520px;display:grid;grid-template-columns:minmax(0,1fr) auto;grid-template-rows:auto minmax(0,1fr) auto auto;grid-template-areas:'t t' 'n n' 's k' 'a a';gap:6px;animation:none}",
      ".bc-carta.tastiera>.bc-tempo-riga{grid-area:t}.bc-carta.tastiera>.bc-ritaglio{grid-area:n;min-height:0;overflow:hidden;max-width:none;display:flex;flex-direction:column;justify-content:center;padding:8px 12px}.bc-carta.tastiera>.bc-scrivi{grid-area:s;min-width:0}.bc-carta.tastiera>.bc-ok{grid-area:k;width:auto;align-self:stretch;position:static;padding:0 14px;box-shadow:none}.bc-carta.tastiera>.bc-avviso{grid-area:a;padding:6px 10px;font-size:14px}",
      ".bc-carta.tastiera>.bc-chi,.bc-carta.tastiera .bc-testata,.bc-carta.tastiera .bc-griga,.bc-carta.tastiera .bc-occhio,.bc-carta.tastiera .bc-colonne,.bc-carta.tastiera .bc-et{display:none}",
      ".bc-carta.tastiera .bc-notizia{line-height:1.14}.bc-carta.tastiera .bc-scrivi{padding:6px 10px 4px;border-radius:12px}.bc-carta.tastiera .bc-penna{font-size:18px;line-height:1.25}.bc-carta.tastiera .bc-conta{font-size:13px;margin-top:1px}.bc-carta.tastiera .bc-scrivi.doppia .bc-penna{font-size:17px}",
      // le scelte da votare
      ".bc-scelte{display:flex;flex-direction:column;gap:8px}",
      ".bc-scelta .n{flex:0 0 auto;width:26px;height:26px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:#1b1610;color:#f5efe0;font-family:" + TESTO + ";font-weight:800;font-size:13px}",
      ".bc-tempo{height:6px;border-radius:3px;background:rgba(255,255,255,.18);overflow:hidden}.bc-tempo i{display:block;height:100%;width:100%;background:var(--o-oro);transform-origin:0 50%;will-change:transform}.bc-tempo.poco i{background:var(--o-rosso-testo)}",
      ".bc-attesa{margin:0;text-align:center;font-weight:800;color:var(--o-tenue)}",
      // chi guarda soltanto: in basso il posto della targhetta del core ("👀 Guardi · 😂 · ✕")
      ".st-vista.st-con-targa .st-barra{padding-bottom:calc(64px + env(safe-area-inset-bottom))}.st-vista.st-con-targa.con-barra .st-sch-in{padding-bottom:152px}",
      ".bc-con-targa{padding-bottom:calc(58px + env(safe-area-inset-bottom))}",
      ".bc-lobby{margin:0;font-size:14px;line-height:1.45}",
      ".bc-scelta{display:flex;align-items:center;gap:10px;width:100%;text-align:left;border:2px solid #e2d8c3;border-radius:14px;background:#f5efe0;color:#1b1610;padding:9px 12px;font-family:" + TESTO + ";font-size:19px;font-weight:800;line-height:1.22;cursor:pointer;-webkit-tap-highlight-color:transparent;transition:transform .12s}",
      ".bc-scelta:active{transform:scale(.97)}",
      ".bc-scelta .tx{flex:1;min-width:0;overflow-wrap:anywhere}",
      ".bc-scelta.sel{border-color:var(--n-lampone);background:#ffe3ec;box-shadow:0 0 0 3px rgba(224,34,90,.4)}",
      ".bc-scelta.mia{opacity:.55;cursor:default}",
      ".bc-scelta .tag{flex:0 0 auto;font-family:system-ui,sans-serif;font-size:11px;font-weight:900;color:#fff;background:#5a4a9a;border-radius:99px;padding:3px 8px}",
      ".bc-scelte.tante .bc-scelta{font-size:var(--fs,16px);line-height:1.18;padding:6px 10px}",
      ".bc-carta.piccola .bc-notizia{font-size:14px}.bc-carta.piccola .bc-testata,.bc-carta.piccola .bc-griga,.bc-carta.piccola .bc-occhio{display:none}.bc-carta.piccola .bc-chi small{display:none}",
      // tantissime risposte: su due colonne e, se non basta, senza la notizia (è già sul maxischermo)
      ".bc-carta.due .bc-scelte{display:grid;grid-template-columns:1fr 1fr;gap:6px}.bc-carta.due .bc-scelta{padding:5px 7px;gap:5px;align-items:flex-start}.bc-carta.due .bc-scelta .n{width:20px;height:20px;font-size:11px}",
      ".bc-carta.due .bc-scelta .tag{position:absolute;right:4px;bottom:-7px;font-size:9px;padding:1px 5px}.bc-carta.due .bc-scelta{position:relative}",
      ".bc-carta.senza .bc-ritaglio{display:none}",
      ".bc-carta.mini .bc-notizia{font-size:12px;line-height:1.25}.bc-carta.mini .bc-scelta{padding-top:3px;padding-bottom:3px}",
      ".bc-carta.stretta{gap:8px}.bc-carta.stretta .bc-ritaglio{padding:8px 12px 10px}.bc-carta.stretta .bc-notizia{font-size:15px}.bc-carta.stretta .bc-scelte{gap:6px}.bc-carta.stretta .bc-chi{font-size:17px}.bc-carta.stretta .bc-chi .fac{width:36px;height:36px}",
      // la rivelazione
      ".bc-sch.riv{gap:22px}",
      ".bc-big{position:relative;width:100%;max-width:420px;box-sizing:border-box;padding:22px 16px 30px;border-radius:16px;background:#f5efe0;color:#1b1610;box-shadow:0 14px 30px rgba(0,0,0,.45);transform:rotate(-1deg);animation:bcEntra .5s cubic-bezier(.2,1.2,.4,1) both}",
      ".bc-big .tx{font-family:" + TESTO + ";font-size:28px;font-weight:800;line-height:1.2;overflow-wrap:anywhere}",
      ".bc-timbro{position:absolute;right:8px;bottom:-26px;padding:2px 14px;border:5px solid currentColor;border-radius:10px;font-family:system-ui,sans-serif;font-size:28px;font-weight:900;text-transform:uppercase;letter-spacing:.04em;background:rgba(255,255,255,.88);--giro:12deg;transform:rotate(12deg) scale(3);opacity:0;pointer-events:none}.bc-timbro.lungo{--giro:6deg}",
      ".bc-timbro.balla{color:#e03131}.bc-timbro.vero{color:#2b8a3e}",
      ".bc-timbro.on{animation:bcTimbro .45s cubic-bezier(.3,1.5,.5,1) forwards}",
      "@keyframes bcTimbro{from{transform:rotate(var(--giro)) scale(3);opacity:0}to{transform:rotate(var(--giro)) scale(1);opacity:1}}",
      ".bc-gente.fitta{gap:5px}.bc-gente.fitta .bc-votante.grande{font-size:12.5px;gap:4px;padding:2px 9px 2px 2px}.bc-gente.fitta .bc-votante.grande .fac{width:24px;height:24px}",
      ".bc-gente,.bc-autori{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}",
      ".bc-votante{display:flex;align-items:center;gap:6px;font-size:17px;font-weight:800;background:rgba(255,255,255,.12);border-radius:99px;padding:3px 12px 3px 3px;animation:bcPop .35s cubic-bezier(.3,1.6,.5,1) both}",
      ".bc-votante .fac{width:34px;height:34px}",
      ".bc-votante.cascato{background:rgba(255,93,108,.28)}",
      ".bc-votante.giusto{background:rgba(55,212,126,.35)}",
      ".bc-votante.autore{background:rgba(224,34,90,.3);font-size:19px}",
      ".bc-votante.autore .fac{width:42px;height:42px}",
      "@keyframes bcPop{from{transform:scale(.3);opacity:0}to{transform:none;opacity:1}}",
      ".bc-nessuno{font-weight:800;color:var(--o-tenue)}",
      ".bc-redazione{font-size:19px;font-weight:900;background:var(--o-carta-2);border-radius:99px;padding:5px 14px}",
      // i premi della serata
      ".bc-premi{gap:12px}",
      ".bc-premio-riga{display:flex;align-items:center;gap:10px;width:100%;max-width:440px;box-sizing:border-box;background:rgba(255,255,255,.08);border-radius:16px;padding:8px 10px;text-align:left;animation:bcPop .45s cubic-bezier(.3,1.6,.5,1) both}",
      ".bc-premio-riga .ic{font-size:34px;flex:0 0 auto}",
      ".bc-premio-riga .cosa{flex:1;min-width:0;display:flex;flex-direction:column}.bc-premio-riga .cosa b{font-size:18px;color:var(--o-oro-testo)}.bc-premio-riga .cosa small{font-size:13px;font-weight:700;color:var(--o-tenue)}",
      ".bc-premio-riga .chi{display:flex;flex-direction:column;gap:4px;align-items:flex-end;flex:0 1 auto;min-width:0}.bc-premio-riga .bc-votante{font-size:15px;padding:2px 10px 2px 2px}.bc-premio-riga .bc-votante .fac{width:28px;height:28px}",
      ".bc-sotto{display:flex;flex-direction:column;align-items:center;gap:10px;width:100%}",
      ".bc-autore{display:flex;flex-direction:column;align-items:center;gap:6px;animation:bcPop .4s .1s both}",
      ".bc-autore small,.bc-intera small{font-size:13px;font-weight:900;letter-spacing:.1em;text-transform:uppercase;color:var(--o-tenue)}",
      ".bc-intera{display:flex;flex-direction:column;align-items:center;gap:8px;width:100%;animation:bcPop .45s .1s both}",
      ".bc-intera .bc-ritaglio{transform:rotate(.8deg)}",
      ".bc-premio{font-size:18px;font-weight:900;padding:6px 14px;border-radius:99px;animation:bcPop .4s .25s both}",
      ".bc-premio.si{background:var(--o-verde);color:var(--o-verde-testo)}.bc-premio.no{background:rgba(255,93,108,.3);color:#ffd0d5}",
      ".bc-ignorate{display:flex;flex-direction:column;gap:8px;width:100%;max-width:420px}",
      ".bc-ign{display:flex;align-items:center;gap:10px;background:rgba(255,255,255,.08);border-radius:12px;padding:8px 12px;text-align:left;animation:bcPop .35s both}",
      ".bc-ign .tx{flex:1;min-width:0;font-family:" + TESTO + ";font-size:18px;font-weight:800;overflow-wrap:anywhere}",
      ".bc-ign .di{flex:0 0 auto;max-width:40%;font-size:13px;font-weight:800;color:var(--o-oro-testo);text-align:right}",
      // la classifica
      ".bc-clas{flex:1;display:flex;flex-direction:column;justify-content:center;gap:8px}",
      ".bc-clas h2{margin:0 0 6px;text-align:center;font-size:24px}",
      ".bc-cl{display:flex;align-items:center;gap:10px;padding:6px 12px 6px 6px;border-radius:14px;background:rgba(255,255,255,.07);animation:bcPop .45s ease both}",
      ".bc-cl.primo{background:color-mix(in srgb,var(--n-monete) 18%,transparent);border:1px solid color-mix(in srgb,var(--n-monete) 50%,transparent)}",
      ".bc-cl .pos{width:28px;text-align:center;font-weight:900}",
      ".bc-cl .fac{width:40px;height:40px}",
      ".bc-clas.tanti{gap:4px;justify-content:flex-start;padding-bottom:6px}.bc-clas.tanti h2{font-size:19px;margin:0 0 2px}.bc-clas.tanti .bc-cl{padding:3px 10px 3px 4px}.bc-clas.tanti .bc-cl .fac{width:28px;height:28px}",
      ".bc-cl .nm{flex:1;font-weight:800;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
      ".bc-cl .pt{font-weight:900;color:var(--n-monete)}",
      ".bc-fin{display:flex;flex-direction:column;gap:8px}.bc-fin.tanti{gap:4px}.bc-fin.tanti .bc-cl{padding:3px 10px 3px 4px}.bc-fin.tanti .bc-cl .fac{width:28px;height:28px}.bc-fin .nm{line-height:1.2}",   // (in 7-8 su un 360x640 l'ultima riga finiva sotto i tasti)
      ".bc-cl .pi{font-size:12px;font-weight:800;color:var(--o-verde);margin-left:4px}",
      // la classifica finale è una schermata dell'app (Notte vivace, classe .oro): righe di vetro sollevato, il primo col filo d'oro
      // (la classifica dopo ogni round, nello studio, resta com'è: lì non c'è .oro)
      ".oro .bc-cl{border:1px solid var(--o-filo);background:linear-gradient(180deg,rgba(255,255,255,.035),rgba(255,255,255,0)),var(--o-carta);box-shadow:inset 0 1px 0 rgba(255,255,255,.06),0 10px 24px -14px rgba(0,0,0,.8)}",
      ".oro .bc-cl.primo{border-color:color-mix(in srgb,var(--n-monete) 60%,transparent)}",
      ".oro .bc-cl .fac{background:radial-gradient(circle at 50% 35%,var(--o-carta-2),var(--o-carta-piena));box-shadow:0 0 0 1px var(--o-filo-oro)}",
      ".oro .bc-cl .pt{color:var(--n-monete)}",
      // «Parliamo di te»: un foglietto giallo al posto del ritaglio di giornale; il foglio della verità
      ".bc-ritaglio.amici{background:repeating-linear-gradient(0deg,rgba(60,90,200,.10) 0 1px,transparent 1px 26px),#fff4a8;transform:rotate(1.2deg);padding:12px 14px 14px}",
      ".bc-ritaglio.amici .bc-testata{text-align:left;font:900 11px/1.3 " + TESTO + ";letter-spacing:.14em;text-transform:uppercase;color:#7048e8;border-bottom:2px solid #7048e8;padding-bottom:5px;margin-bottom:7px}",
      ".bc-ritaglio.amici .bc-notizia{font:800 19px/1.32 " + TESTO + "}.bc-ritaglio.amici.grande .bc-notizia{font-size:var(--ft,23px)}",
      ".bc-catsch{gap:12px}",
      ".bc-chi-cat{display:flex;align-items:center;justify-content:center;gap:10px;line-height:1.2}.bc-chi-cat .fac{width:46px;height:46px}",
      ".bc-perche{font-size:15px;font-weight:800;color:var(--o-tenue);margin-top:-6px}",
      ".bc-cats{display:flex;flex-direction:column;gap:10px;width:100%;max-width:380px}",
      ".bc-cat-c{display:flex;align-items:center;gap:14px;width:100%;min-height:62px;padding:10px 16px;border:2px solid #e2d8c3;border-radius:16px;background:#f5efe0;color:#1b1610;font:800 21px/1.15 " + TESTO + ";text-align:left;box-shadow:0 8px 18px rgba(0,0,0,.4);cursor:pointer;-webkit-tap-highlight-color:transparent;touch-action:manipulation;transition:transform .15s,opacity .3s,box-shadow .2s;animation:bcPop .4s cubic-bezier(.3,1.6,.5,1) both}",
      ".bc-cat-c:nth-child(2){animation-delay:.1s}.bc-cat-c:nth-child(3){animation-delay:.2s}",
      ".bc-cat-c .ic{font-size:30px;line-height:1;flex:0 0 auto}.bc-cat-c:not(:disabled):active{transform:scale(.96)}.bc-cat-c:disabled{cursor:default}",
      ".bc-cat-c.toccata,.bc-cat-c.scelta{border-color:var(--n-lampone);box-shadow:0 0 0 4px rgba(224,34,90,.45),0 8px 18px rgba(0,0,0,.4);transform:scale(1.04)}",
      ".bc-cat-c.spenta{opacity:.32;transform:scale(.96)}",
      ".bc-scrivi.vero{box-shadow:0 0 0 3px var(--o-verde),0 8px 20px rgba(0,0,0,.35)}.bc-scrivi.vero .bc-et{color:#2b8a3e}",
      // «😂 Che balla!»: il tasto delle risate sul biglietto (in basso a sinistra; il timbro è a destra) e nella lista
      ".bc-big.con-ride{margin-bottom:14px}.bc-big.con-ride .bc-timbro{font-size:24px;padding:2px 11px;border-width:4px}",
      ".bc-ride{position:absolute;left:6px;bottom:-24px;z-index:2;display:flex;align-items:center;gap:4px;min-height:44px;padding:3px 12px 3px 7px;border:3px solid var(--o-filo-oro);border-radius:99px;",
        "background:var(--o-carta-piena);color:var(--o-testo);font:900 15px system-ui,sans-serif;box-shadow:0 6px 14px rgba(0,0,0,.4);cursor:pointer;-webkit-tap-highlight-color:transparent;touch-action:manipulation;animation:bcPop .4s cubic-bezier(.3,1.6,.5,1) both;transition:transform .12s}",
      ".bc-ride:active{transform:scale(.92)}",
      ".bc-ride .em{font-size:22px;line-height:1}.bc-ride .nn{min-width:0;font-size:16px}.bc-ride .nn:not(:empty){margin-left:2px;background:var(--o-scuro);border-radius:99px;padding:0 8px;color:var(--o-scuro-testo)}",
      ".bc-ride.mio{background:var(--o-tasto);color:var(--o-tasto-testo);border-color:transparent}.bc-ride.mio .rt:after{content:' ✓'}",
      ".bc-ride.mia,.bc-ride:disabled{background:var(--o-carta-2);color:var(--o-tenue);cursor:default;box-shadow:none}",
      ".bc-ride.no{animation:bcScuoti .35s}",
      ".bc-ride.pic{position:relative;left:auto;bottom:auto;min-height:40px;padding:2px 10px 2px 6px;border-width:2px;font-size:14px;flex:0 0 auto}.bc-ride.pic .em{font-size:20px}.bc-ride.pic .nn{font-size:14px}",
      ".bc-vola{position:absolute;bottom:60%;font-size:26px;pointer-events:none;animation:bcVola 1.2s ease-out both}",
      "@keyframes bcVola{from{transform:translate(-50%,0) scale(.6);opacity:1}to{transform:translate(-50%,-90px) scale(1.3) rotate(-14deg);opacity:0}}",
      ".bc-ign{position:relative}",
      // la Balla d'oro del round
      ".bc-oro{gap:14px}",
      ".bc-coppa{font-size:56px;line-height:1;animation:bcPop .5s cubic-bezier(.3,1.6,.5,1) both}",
      ".bc-big.oro{background:linear-gradient(135deg,#fff8d6,#ffe066);box-shadow:0 0 0 4px var(--n-monete),0 14px 30px rgba(0,0,0,.45);padding:16px 16px 18px}",
      ".bc-big.oro .tx{font-size:26px}",
      ".bc-premio.oro{background:var(--n-monete);color:#3b2a00;font-family:inherit}",
      // «⏩ Avanti» sulla classifica del round
      ".bc-avanti{display:flex;align-items:center;justify-content:center;gap:10px}.bc-avanti .quanti{font-size:14px;font-weight:800;background:rgba(255,255,255,.22);border-radius:99px;padding:2px 10px}",
      "@media (prefers-reduced-motion:reduce){.bc-carta,.bc-big,.bc-votante,.bc-timbro.on,.bc-cl,.bc-ign,.bc-ride,.bc-vola,.bc-coppa{animation:none}.bc-timbro.on{transform:rotate(var(--giro));opacity:1}}",
      // 🎬 LA BALLA RIFATTA (20 nov 2026): rivelazione «A», classifica coi sorpassi, podio coi premi, voto pieno
      ".bc-sch.riv2{justify-content:flex-start;gap:12px;padding:6px 6px 8px;width:100%;box-sizing:border-box}",
      ".bc-riv-testa{width:100%;max-width:460px}.bc-riv-testa .bc-ritaglio{max-width:none;padding:7px 12px 9px}.bc-riv-testa .bc-notizia{font-size:clamp(14px,calc(var(--alt,640px) * .024),19px)}",
      ".bc-riv-testa .bc-testata,.bc-riv-testa .bc-griga{display:none}",
      ".bc-ritaglio.stampata .bc-buco.pieno{background:linear-gradient(transparent 50%,rgba(255,216,74,.9) 50%);color:#16130c;border:0;animation:bcStampa .6s ease-out both}",
      "@keyframes bcStampa{from{color:transparent;letter-spacing:.3em}to{color:#16130c;letter-spacing:normal}}",
      ".bc-riv-centro{flex:0 0 auto;min-height:0;width:100%;display:flex;align-items:center;justify-content:center}.bc-sch.riv2>.bc-giro{margin-top:clamp(8px,calc(var(--alt,640px) * .03),28px);margin-bottom:28px}.bc-sch.riv2>.bc-sotto{margin-bottom:auto}",
      ".bc-sch.riv2 .bc-big{max-width:460px;padding:clamp(24px,calc(var(--alt,640px) * .05),46px) 18px}",
      ".bc-sch.riv2 .bc-big .tx{font-size:clamp(26px,calc(var(--alt,640px) * .046),40px)}.bc-sch.riv2 .bc-big.lunga .tx{font-size:clamp(22px,calc(var(--alt,640px) * .036),32px)}.bc-sch.riv2 .bc-big.lunghissima .tx{font-size:clamp(18px,calc(var(--alt,640px) * .029),26px)}",
      ".bc-sch.riv2 .bc-big .bc-timbro{bottom:auto;top:-22px;right:6px;font-size:clamp(24px,calc(var(--alt,640px) * .04),34px)}",
      ".bc-big.vera{box-shadow:0 0 0 4px #37d47e,0 0 34px rgba(55,212,126,.5),0 14px 30px rgba(0,0,0,.45)}",
      ".bc-riv-gente{display:flex;flex-direction:column;align-items:center;gap:8px;min-height:calc(var(--alt,640px) * .1)}",
      ".bc-giro.piccolo{font-size:12px;letter-spacing:.16em;color:var(--o-tenue)}",
      ".bc-votante.grande{font-size:clamp(16px,calc(var(--alt,640px) * .026),21px);padding:4px 14px 4px 4px}.bc-votante.grande .fac{width:clamp(34px,calc(var(--alt,640px) * .056),48px);height:clamp(34px,calc(var(--alt,640px) * .056),48px)}",
      ".bc-autore{flex-direction:row;flex-wrap:wrap;justify-content:center;width:100%}",
      ".bc-autore-sch{display:flex;align-items:center;gap:12px;padding:10px 18px 10px 10px;border-radius:20px;background:linear-gradient(180deg,rgba(224,34,90,.28),rgba(224,34,90,.08));box-shadow:inset 0 0 0 1.5px rgba(224,34,90,.6);animation:bcPop .45s cubic-bezier(.3,1.6,.5,1) both}",
      ".bc-autore-sch .fac{width:clamp(46px,calc(var(--alt,640px) * .075),64px);height:clamp(46px,calc(var(--alt,640px) * .075),64px)}",
      ".bc-autore-sch .tx{display:flex;flex-direction:column;align-items:flex-start;text-align:left;line-height:1.1}.bc-autore-sch small{font-size:11px;font-weight:900;letter-spacing:.12em;text-transform:uppercase;color:var(--o-tenue)}",
      ".bc-autore-sch b{font-size:clamp(18px,calc(var(--alt,640px) * .03),24px)}.bc-autore-sch .pp{font-size:clamp(22px,calc(var(--alt,640px) * .036),30px);font-weight:900;color:#6ff0a6}",
      ".bc-volapunti{position:fixed;z-index:9999;margin:-18px 0 0 -40px;width:80px;text-align:center;font:900 26px/36px system-ui,sans-serif;color:#6ff0a6;text-shadow:0 2px 10px rgba(0,0,0,.7);pointer-events:none;transition:transform .85s cubic-bezier(.5,0,.25,1),opacity .85s ease-in}",
      ".bc-preso{animation:bcPreso .7s ease-out}@keyframes bcPreso{0%{box-shadow:0 0 0 0 rgba(111,240,166,.9)}100%{box-shadow:0 0 0 12px rgba(111,240,166,0)}}",
      ".bc-ign-sch{justify-content:flex-start;gap:12px;padding:6px 6px 8px}.bc-ign-sch>.bc-chi-sch{margin-top:clamp(8px,calc(var(--alt,640px) * .03),28px)}.bc-ign-sch>:last-child{margin-bottom:auto}.bc-ign-sch .bc-ign .tx{font-size:clamp(17px,calc(var(--alt,640px) * .028),22px)}",
      ".bc-clas2{width:100%;max-width:460px;margin:0 auto;justify-content:flex-start;gap:8px;padding:8px 4px}",
      ".bc-clas2 h2{margin:0;font-size:24px}.bc-clas2>.bc-giro{text-align:center;font-size:12px}",
      ".bc-frase{text-align:center;font-weight:900;font-size:clamp(15px,calc(var(--alt,640px) * .024),18px);padding:9px 12px;border-radius:14px;background:linear-gradient(90deg,#f0306a,#8b3dff);color:#fff;box-shadow:0 8px 22px rgba(224,34,90,.35)}",
      ".bc-clas2 .bc-cl{position:relative;overflow:hidden;padding:clamp(6px,calc(var(--alt,640px) * .012),11px) 12px clamp(6px,calc(var(--alt,640px) * .012),11px) 8px}",
      ".bc-clas2 .bc-cl>*{position:relative}.bc-clas2 .bc-cl .barra{position:absolute;left:0;top:0;bottom:0;background:linear-gradient(90deg,rgba(224,34,90,.32),rgba(224,34,90,.04))}",
      ".bc-clas2 .bc-cl .pos{width:30px;font-size:19px;color:var(--o-oro-testo)}",
      ".bc-clas2 .bc-cl .nm{display:flex;flex-direction:column;white-space:normal}.bc-clas2 .bc-cl .nm b{font-size:17px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.bc-clas2 .bc-cl .nm small{font-size:12px;font-weight:700;color:var(--o-tenue)}",
      ".bc-clas2 .bc-cl .pt{font-size:clamp(19px,calc(var(--alt,640px) * .03),24px)}",
      ".bc-clas2 .bc-cl .su{font-size:13px;font-weight:900;color:#6ff0a6}.bc-clas2 .bc-cl .giu{font-size:13px;font-weight:900;color:#ff6b8b}",
      ".bc-clas2.tanti .bc-cl .fac{width:30px;height:30px}.bc-clas2.tanti .bc-cl .nm b{font-size:15px}",
      ".bc-annuncio{display:flex;flex-direction:column;align-items:center;gap:2px;margin-top:4px;padding:9px 12px;border-radius:14px;box-shadow:inset 0 0 0 1.5px #ff8a3d;background:rgba(255,138,61,.12);text-align:center}",
      ".bc-annuncio b{font-size:17px;color:#ffb37a}.bc-annuncio small{font-size:13px;font-weight:700;color:var(--o-testo)}",
      ".bc-fine{justify-content:flex-start;gap:10px;padding:6px 4px 8px;width:100%;box-sizing:border-box}",
      ".bc-vince{margin:0;font-size:clamp(24px,calc(var(--alt,640px) * .042),32px)}",
      ".bc-podio{display:flex;align-items:flex-end;justify-content:center;gap:8px;width:100%;max-width:440px}",
      ".bc-gradino{flex:1;display:flex;flex-direction:column;align-items:center;gap:4px;min-width:0;animation:bcPop .5s cubic-bezier(.3,1.6,.5,1) both}",
      ".bc-gradino .fac{width:clamp(44px,calc(var(--alt,640px) * .075),66px);height:clamp(44px,calc(var(--alt,640px) * .075),66px)}",
      ".bc-gradino .nm{font-size:15px;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
      ".bc-gradino .blocco{width:100%;border-radius:14px 14px 0 0;display:flex;flex-direction:column;align-items:center;justify-content:center;color:#1b1406;font-weight:900}",
      ".bc-gradino .blocco .n{font-size:24px}.bc-gradino .blocco .pt{font-size:13px}",
      ".bc-gradino.p1 .blocco{height:clamp(70px,calc(var(--alt,640px) * .15),130px);background:linear-gradient(180deg,#ffc247,#a8741a)}",
      ".bc-gradino.p2 .blocco{height:clamp(52px,calc(var(--alt,640px) * .11),96px);background:linear-gradient(180deg,#e2e4ee,#7d8199)}",
      ".bc-gradino.p3 .blocco{height:clamp(40px,calc(var(--alt,640px) * .085),74px);background:linear-gradient(180deg,#e39a5c,#8a5025)}",
      ".bc-premi-lista{display:flex;flex-direction:column;gap:7px;width:100%;max-width:440px}",
      ".bc-fine .bc-premio-riga{padding:7px 10px}.bc-fine .bc-premio-riga .ic{font-size:28px}.bc-fine .bc-premio-riga .chi{flex-direction:row}.bc-fine .bc-premio-riga .chi .fac{width:34px;height:34px;margin-left:-6px;box-shadow:0 0 0 2px #151a2e}",
      ".bc-scelta{font-size:clamp(17px,calc(var(--alt,640px) * .029),22px)}.bc-carta.piccola .bc-scelte:not(.tante) .bc-scelta{font-size:var(--fs,16px)}",
      ".bc-carta.larga .bc-scelta{font-size:var(--fsg,22px);padding:calc(var(--fsg,22px) * .5) 14px;gap:12px}.bc-carta.larga .bc-scelta .n{width:calc(var(--fsg,22px) * 1.25);height:calc(var(--fsg,22px) * 1.25);font-size:calc(var(--fsg,22px) * .6)}.bc-carta.larga .bc-scelte{gap:calc(var(--fsg,22px) * .4)}",
      "@media (prefers-reduced-motion:reduce){.bc-autore-sch,.bc-gradino,.bc-ritaglio.stampata .bc-buco.pieno{animation:none}.bc-volapunti{transition:none}}",
      // 📏 IL RIPASSO (14 dic 2026): niente coperto, niente vuoti sui telefoni alti (le cose crescono con l'altezza: sui telefoni piccoli restano come prima)
      ".bc-sch.con-terzo{padding-bottom:62px}",   // l'annuncio «Parliamo di…» / «Ultimo round» in basso non copre i nomi
      ".bc-sch.tab.snello .bc-testata,.bc-sch.tab.snello .bc-griga{display:none}",
      ".bc-giro .nw{white-space:nowrap}",
      ".bc-chi-sch{font-size:clamp(22px,calc(var(--alt,640px) * .03),28px)}",
      ".bc-cats{gap:clamp(10px,calc(var(--alt,640px) * .016),18px)}.bc-cat-c{min-height:clamp(62px,calc(var(--alt,640px) * .095),96px);font-size:clamp(21px,calc(var(--alt,640px) * .03),28px)}.bc-cat-c .ic{font-size:clamp(30px,calc(var(--alt,640px) * .046),42px)}",
      ".bc-chi-cat .fac{width:clamp(46px,calc(var(--alt,640px) * .07),64px);height:clamp(46px,calc(var(--alt,640px) * .07),64px)}.bc-perche{font-size:clamp(15px,calc(var(--alt,640px) * .02),19px)}",
      ".bc-carta:not(.piccola):not(.stretta):not(.mini):not(.tastiera)>.bc-ritaglio .bc-notizia{font-size:clamp(19px,calc(var(--alt,640px) * .03),28px)}",
      ".bc-carta:not(.tastiera) .bc-scrivi:not(.doppia) .bc-penna{font-size:clamp(22px,calc(var(--alt,640px) * .032),30px)}",
      ".bc-nt{display:flex;min-width:0}.bc-nt .nt{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.bc-nt .tu{flex:0 0 auto;white-space:pre}.bc-oro-cl small{white-space:nowrap;letter-spacing:.05em!important}",
      ".bc-clas2{gap:clamp(8px,calc(var(--alt,640px) * .012),14px)}.bc-clas2 h2{font-size:clamp(24px,calc(var(--alt,640px) * .034),32px)}.bc-clas2:not(.tanti) .bc-cl .fac{width:clamp(40px,calc(var(--alt,640px) * .058),56px);height:clamp(40px,calc(var(--alt,640px) * .058),56px)}.bc-clas2:not(.tanti) .bc-cl .nm b{font-size:clamp(17px,calc(var(--alt,640px) * .024),22px)}.bc-clas2 .bc-cl .nm small{font-size:clamp(12px,calc(var(--alt,640px) * .016),15px)}",
      ".bc-fine{padding-bottom:12px}.bc-fine .bc-premio-riga .cosa b{font-size:clamp(18px,calc(var(--alt,640px) * .024),22px)}.bc-fine .bc-premio-riga .cosa small{font-size:clamp(13px,calc(var(--alt,640px) * .016),15px)}.bc-gradino .nm{font-size:clamp(15px,calc(var(--alt,640px) * .02),19px)}",
      // 🏆 la Balla d'oro del round dentro la classifica
      ".bc-oro-cl{display:flex;align-items:center;gap:10px;margin-top:4px;padding:8px 10px;border-radius:14px;background:linear-gradient(135deg,rgba(255,224,102,.2),rgba(255,194,71,.08));box-shadow:inset 0 0 0 1.5px var(--n-monete);text-align:left;animation:bcPop .45s .3s cubic-bezier(.3,1.6,.5,1) both}",
      ".bc-oro-cl .cp{font-size:30px;flex:0 0 auto}.bc-oro-cl .tx{flex:1;min-width:0;display:flex;flex-direction:column;line-height:1.2}",
      ".bc-oro-cl small{font-size:11px;font-weight:900;letter-spacing:.12em;text-transform:uppercase;color:var(--n-monete)}.bc-oro-cl b{font-size:clamp(16px,calc(var(--alt,640px) * .024),21px);overflow-wrap:anywhere}.bc-oro-cl .di{font-size:13px;font-weight:800;color:#6ff0a6}",
      ".bc-oro-cl .fc{display:flex;flex:0 0 auto}.bc-oro-cl .fc .fac{width:38px;height:38px;border-radius:50%;overflow:hidden;margin-left:-8px;box-shadow:0 0 0 2px var(--n-monete)}",
      // 🤝 due hanno scritto la stessa balla
      ".bc-stessa{font-size:clamp(15px,calc(var(--alt,640px) * .022),19px);font-weight:900;color:#ffd36b;background:rgba(255,194,71,.14);box-shadow:inset 0 0 0 1.5px rgba(255,194,71,.55);border-radius:99px;padding:6px 14px;animation:bcPop .4s .1s both}"
    ].join("") + CSS_TEL + (PC_LARGO || window.__pcLargo === true ? CSS_PC : "");
    document.head.appendChild(s);
  }

  // Playfair Display Black (lettere latine), di Claus Eggers Sørensen: licenza SIL Open Font License 1.1 (si può usare e incorporare liberamente)
  var FONT_TITOLO = "d09GMgABAAAAAFdkABAAAAAA0vwAAFcAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGoEqG/guHIwEBmA/U1RBVEQAhSwRCAqB81CBwn0LhH4AATYCJAOJYAQgBYYOB41zDAcbErcHcIcrwe+2AUTROrzVF/+EO97tINU8kQPPDtSwccCeN4SI5P//lORkDITpGU6tqr9DQSYyISitHKqBqblU8lLStiUdg2zUOWqUULDgkcEBNUutCUXKTAWDTKLymSi65uQbbr7Vz3HtheSBuSAhuy2Falmhf/594dkn7W67p9/o9/lTsnjzl0OBFIoV/NPVydZlrscQZcMX3rE63qHmfD/RhCOtdGDyptcdjnAR2LiMkZWc3+T5p7i+Ojcii1C2pF8tjuRVrUZa9WpE/Pfz/Jz+ufdJhAiECBIjmDXBkyAeTCprcStiWrcZM68ov4OWtuN3dIwaNYGpDc/PrbdBj/X/q/rbWBVs9NZsY2Nj1MhBS6QJgqJn1BlgBeodVp5nXChetJxe6t0ZZ9Qp1kXx/9ie/7nOnnfzQoIiHqMRCiNwhBAURtZUqypX4/78vE7tvdSlL6dH+gLrji05JZwOcNgkQ1xyyWl1xFqs1X+1HAWoFZgSdoFQcpbccsl7gOB68GLe+rD42mEshXjeh+pYCNGABmy9WtvimgmJIVRxO7EXz5EA/1H36bDtmZMirZk6MQbwgOAD25ZkWwTPOqmTOk1e5cv2QA4AuUAgWWU3BdIDF/TDlA7z81xgdi0s3Lz3kGwoaeoNNg6DBoJUJ9WKQtKNDY2QPQMvleGjdsPqOovnedv9dqOVcEghvIbmzM3uJxmF3YwGcuZn+zZU4AtwIXAJlzD55oAgt/0VEkDtREJxc5Y3wGYRDLp9nBAGlGjdNvj//7VXO3d2+IVOQKL8MuSxlTqAc1pWBOq5jixJJif7XUC1rOu64nyFFJ1/1VXVvfc/QotgEh42MBvxRrwp9DDMhRCqELvrvr4kS/rfIsj4bm1NMDDsQ/ixaxuyN8iBGRkDz5uBSxtiIGxgwu3jQoq5urK8Mua2vKK6srz2ePh+6Svd47pyqiaA/AcFF7AUSlb75XiuniuUS0U3fd2VWgGpAMYsGb5jlNZQqYiF58mb7y6QwPC/T1u2C5MCCWqrMKuF5JN9LI0Mg4jc+/w2rK9+SR9zpJl8GkfEqSlq3cItREREQvaa8zGWBWr2/BwjRsi2O8a0SmNz9UszDZAqfUDA1finWk55wB5QAejxj3Lt9h8QGA+AERgfEg2JtR6SpgpSrRPSpQs2agy2YgXyo2dQfvM7VCzDREQWDiJWESKijh4Rn6QhoksmAkIA+4HtwHQIL5a8lY8EQaSLftCUtHMIbv5kGgTFBgImcpAKn/x9tgPeyE9HAx4SUKUD3Ia467elgd1fxVWQ/i19DwAh0JAooNPW6QeDsROGP6U+9c7bgYfWdTMbhiZI8xCh8eM4eMoUyLJeqngGIfS8reLEhhzi2isoXmcH5NM+B5nxveyQxMnjp2gR4c+YnltIYyTOb2opQKQ6iFdoJCG5z3IJBq8wJsh/zWBCg/H3PsQgD0cbYHAhOJtT5x4/9+DSd7OV9axc+lYWF3NHB9MHiRMMBtDdR7cE7x9v7P9KdLb/BfzukV/k/O79R+A7fI0vzH3y0c8nfTGfBB/m2NwP8Z6lv4036FVn1M/Di3kG5j5ePDjS7z7Nq+DGR6/G0bmU8zmTkxmyv9h5o2/uYv/Zl4OFzGbqwuNpcemg9j/+0fgnqOSCUphA+X3Kh0iZgHQojYX+jOK6vEze1ZfXay1kVXl6B6DE4DkORyqpSEp65cs8a3IJn4kQFbFZjM9ML1IDmzq40gwbb0Io5w82MIovHdWBFKnxaOABVdrWVPn+GZPklIPl0eQq4e4Gh8nig69fDwyA1RA5zAwigOwUT/LcZKao9p7Jrv6JMGldanKf7k+orlWbe93vluN+3MhfdampT5we/rwPZ7/dax1qT9smxhtsz+zuWpteVy2r3kR9VW26t7SC8nq3CDQzl94MTdUkTTDMrEZpBEfisiai0b/5o/4sj/Z4S+y1uK93ddM7v5P7dO/HzuRZP7YD27Utaja6/nWueVN3R+7wvqR5tatY8QLzzL7smKLjc4qIwwsj4kbIAwIFh5gIw99QaSuIjQ07D61VWkf7+6y/a8kqh72QUrRXyFvtV/nVm37y0t8BFwfTrIHfdWyG40pEnAN8Aqo5nHUkaCXkyrKx2oAEjnr72ron4rxjsWbhf44Zv4BrpUbccS0h4lB6mk+Mo3Ecu0acdUadr4jagTW/akcXGptQ5Z5CoMppoNh1ZOK9hcYWD/oM+tZSHu4C73WBLxP40qMLw9bAZj5mpngBiPD1hXDUdoeycscK38Z+GBsiARbQkwgQTTdlYYi1uV2ZzldNVtTsR/X7zbNntHjBYT4LeArwMHAvcCdwM3AtcDlwIXA2cCpwPHAQ4hIaEK8c/bnDDMskcZJT3lNMfw7mSGNrnL+vyc2YcssXcyC+Len8orfAbijNmH4wFprfLwCaAAsTsewb06YZDywGxsOTzZBgyt8mz+bCGkAUqxB4bOcOmUnmyilnA3MDagsPCvy9Ltvr65GddWAhq5JsomjrQFrnxHIRV2szS/uKuP3NKcDdqVJGx2qhEYZXsLSswpOX1xoEtRA1ASXuWvDhOcsBdT8EvihlatxyUTdsr7Mqw7O1mkSPZRo9Z+xxq5xtE4CdWVJUiqVrRWRxlguZHjlSAU/pSMHM6mLEAIqgNfg192AW4UFLUfgh6NxldafNLuVrLUeuIJHMb82nrJMqqJLZsickDVCC1GKHidCjCkbUBhupeb0MVzf1qoXk2rOsYDKmGuv8ggA2R45qXv8Q7q5A8qJdmNn7XZTqDaXC4C0wmsbiVKCE6tYCOSHgxJ+kXW6OXtP75XM9RUsDhm3r2jK+IrTuOTyJbS2QEwrwazniK6EqSUYnvCW5DDb70XYJePoh6dGQy79WIZMiVsrR3xB4JsOxWUNqUD+SLzfFHSLpQqftVKFQEX3IXmQ1DZwgx9dnPFXOMMX+vs0z65668LX2omukPSv+9HpeX786U7iWR36Fv4pen19nYXnkQ5c2eN9Qg6bcZd1MOYio74ewZwf2SiKKnOz6R9R45NHdXzqztqQ088BQOWdhy3CvQhIFaVOHlU0UPal1TSJfB7QthBlIVOKDqQ8oll6/P+O7ZpWAlnui31iVulXTcB1ZK4+tLXxGpfMxoc4Mx/F6BW4etaUlLo2VBS/6ug1n1LXWqZypKKcFlyRCY81E5ZnZkN03R+1Ci5xqBWsRRI1Js3oJ6tSfVl35qkgHrE96VlvTt9a0i5trlpu0pTHHlT3e8vRO7/IVDpkroGEu9YgpIctRi3qrzN5apVIfyTjQ7a0NUD7YVPlqZlTnecaUNbIEGsqiYu1knJZQUAW3h6j9AZS86wtJhGJn/n7WgqYhGwcAfpGEOPC/xwxZaP7Fb/cWe/UWqY3zrVNL/sbsXl4Ra1sz/MSJTmutt3tE28vQptRqIhFhNX5BffiMFLLuv0lMsYg4E3DjzZEvXxpaeh5HLejtmilUtvLfRJWq5KnWpECLCRWmXdbjtiUD7ls2EkkYdsICIEwUFhYVNjbECAeBSwgRESGISSEyMlJyCogVa4gNZwQXrhA3bgju3CGrrMKlpmZCwxtTNStCmHUE9K9E/IUE7EUIFIFmkAhLCpGSxZcy2Uiq9Vg27M2QJp2lDFmMZMulnqcUVo7kKoRViq1KHBslV/1lZmo0YGjUxFSLNsbaQ+Y6xNL5ZViXCaRpMyQuuUxmNiyxL3j5AYmHyMIjiT2WhScSeyqFZ1J6LoUXuym9tMxq1NCJx4jCBSzaepAJ04PfyKPAZ7qKMM4SDGY52YY5KQaZbMgn21JQErOqM6hYY7bZCcmZiihJQqLEBDOMMEdii2IEmcNhEZxjiczJFIMoAtHZQaxErfxLiQrhrbQN0nFlSDKZ5pUn6FyCUso5lrK0dMHaosKYUxLYsJHDDSp3Uel5xdM3maffAKmQYLFiwRJhwVKxwTLFgteFBSvNLiR8J5cQMnzEMBHDRIoMKTLkME+Kj+8DKLDzL0Ms/lf8m/jZ+AI8D/cX71fcPtwIbjougNPhWLhE7CPsHew1bB+2HpuN1WDFWB6WgiVgE7HRSXeSLia9m9+7HPMAMxNTmwi7cMKF97H3jmfqOf7iEPcvHZ+nbpyFc/E1ePZ8uN3Kb/V1s13sbMfbVX3NZTdT/ot9jCSN19B8AWZii1eB98deQpPeIvKOd0kcD5mbskWXOGfpKlKYW0WvVbruJivrOP2WFW5+8kqG3/0jZ0mIC2GRA4noJ9MGBJkGaRql+59n2xK3y7bBbTdph4e9nmyXUXv12sd0yN+9i0jJbsUZHAgkCo2B2WVZZuBFiRYjVpx4CRLPJHEnRNZF3i3ypUChIsVKlKrQWbo43Xr06tNvwKAhw0aMGjNuYpEXCoIRSBQaA/PHsVzDmQ+RL5UfkhZPF9OodXqxGwZtj/632W7PLPdrOzCNg3X7ENlRpmNdEo1wY2xTxiyxvhFQLU6BGkgwRxqYEXi6UGvbYd0j2izn2z6nUC9sBBKFxsAc8vpxam0++vka5MekNUxHSYlrXef67v1CjcrUSpq6zUCLQqu21cZtGgdrHoK8kTnJeG+eJ3iPiCfeeYlZXihUbTaJW2lbehVi23LIaHuH7+3E7VrUvSb+E0vmXVnBg6tIIDI65IdqtoAyToP86FPGcwkLmw77cB7Xm5ciW1nb6ITzwv444KmjqNIC4EAgUWgMzDG7pDCB7xwAN3DAIyAiIYMCnhGjoqFjYGJ12T3c0ibHxSeApDBgCzv2HDhy4lxcmpwyVQH3mkaOL7R0Z/ybPAULjCAECxEqTLgIBlGixYgVJ16CxJLa0i5xqcu6lzehcEu7sntVIK2Hu6bcHMhXoFCRYiVKVahSo1adeg3Z0dKegS2xFdvssMsee+1zyBHHfPPluO9xi4TawsKBQKLQGJjTLB47ZZNQnCjclE01zXQzzDTL7JgzIzbPfAsstMji7pJenLwtLbPCSqtyNcoWduw5cOTEOVwYttjKh93bUj6Gaba0aMsuLViIUGHCRXQjm1QuIkq0GLHixEuQWFI70iUudVn38pZ2RUe6snsVL60Xl17yEPkKFCpSrERpljexDmUVY+MZvfuoTXXqNZRGoEl7dnSkZ7De0nSz4CiU9ZLW7nO3tC3REi24l7zC+rbN83vU4u9ObwUwUGIOgCAAAACAADARrwUAgiAIgiAIoASr+B+QprdgIUKFCRdRDBaiRIsRK068BImbJACAWaD2up6SzcqRW/Is5CtQqEixEqUqonI6XYWqptWo1aJOvYbSiGqabg60UzoCndvsArrRo1effgMGDRk2YtSYcRPXbjG3levKsYOv3wXZjdlD2quxb5iCcesw78gtjvU/9lXGN6hvcWbtgGhoHsmTF+9pH1t87dM6p4vSqNBUWiy0apveDjuKeOTGk9h56cryQnFTm3UkFFswAolCY2B2WR4xAjhEbNiyY8+BIyfO3ASUQFiQYCFChQkXUQxKUaLFiBUnXoLE7SSVZEge8hUoVBTFKFGq4kwV0qLRqejaRncC2KNXn34DBg0ZNmLUmHETZ7ZYTD8/Zxvedk07PO71ynahpSuHXHTkyXl/NWbquXE/3QF2Vtj2SUPnYSOQKDQGZpflWQfZdNtJQsnxTKIbPXr16Tdg0JBhI0aNGTex6BBhGjuHJyAiiUyh0RlMFpvD4wtFYm0dPZuCOCluy5ApK7ben9zGtr3Knx61O3OiutgOp7IZv07uPbGzCQ/z5MV72scwX9O0ZumipPXGrjmTjBPlhp11XPtlr3Xczj47nreXa19+9qOKGIRE7YOe+Tk69xLh63o6U50KaePDzbW2d6J7U5ONaX9M6ONFzNjs9jxoAWlxm7cCP7nHAwX1UHvhiX8F/mvyj2ic7pDjjqBNu2hGZr98Tr+vjZp33W2D7oS7lsp9Fz348hXzfjTuJ0W/QP0a+bt+f9yu/cu0v+kpgUkI9X35o4x2xTcC3xJaDPyOa5nb8ZFKhUHlGrRfCvxB+TvbH238NXqS0YSA+L79wA/rj3jVm0LTx7Qh+wVddbpk9K1yoEAGNRCU11GtnR2x7bBllXdsyCeNm7HZQUvMt7lAd3sVd9JdS+W+cQ/WK8eaw1Y8N/SSbVl33QUmNBH4RrJGHgp2y17/SLoijie3lmp39mMj6j2gerlq5Axr6i1V7CbAQlVp4hVQNGDMW6xUvKvId3fBMAqUKn5rz71eYGmrMzq+DFiAC0oF/hNwgTc4TmnWdDhjK9jAxnZ7IjBt3kgvqjip7W3rjYR7hJuEK4RD6HTDBR/AO/EGSnIgaCLh7uDeZg7egHuz3GK0uYSkbzEbMAUYM0aHoSX+h22wePH/Mb0YGndTWWDP79fg7HyveWv8lDH3Tgk7eN59jj31TyEhbd7XI6iLHc/lv4sL577eHuM8PlNnMkOpGwlc0JrxBAVjfj1Cfw7FMHxPvaSYwJv/3SKMguiBoQx62bql69WrQ78JnbDuA0bnNTXWNEmNY6KUiWxq2MKOPQeOnDhzKxqCB09evKd9XPPVpzWmi26AmgEVJVqMWHHiJUiUJ1+BQkWKlShVoXO3mVvFEncteer50P82zIxH9etJ47kFyGLzzSvKAEcOmTH94ksC9ALrCg0bgUShMTB3p9YZJze55ZbgM2ZCwJQwRDNiEmbMWbBspL1avOWWsKJi3SPLsizLcpNbbsY1eVm31Xo0OA/z5MV728cBX0f8ztTaoiP1NP9dBsiqKY1GmrrN5loMtGqL9v7bNmE2a11jXEfbWLPRHtbyCPPYk1f1iy8TCc5sOlZt8dMxndExvz/4uhucBbVFxq2gZIbjnkjcfPYDeK+eWsGoiwCDQKLQGJjJAtg1uODhM2ZCwJSQmIQZcxYsSVPWa5ITClhRsebClXtXLdHwPHjy4j3t44yva1r7dNHVS/wF14acczGjMMNrl/jpa7b3TOcKCYHW0HiBNQELcZ3qbk0R0UXEalX8LZdZfkKoYAMVax3AWHUjwC2VrK8m5DLPj02ZZ7DqL13yuyz6vT4xu7VkadEKWHbjRSCfhRx7zJKyCd8UwGYw5NATFN0wHcomoJ+SeLpTWrkWJxzXM2p6GEtDR9+E/4O90lfT9I2i+1bqvpNP30s1tWruoimt66yiho1AotAYmGvWMBvOqZbCw2fMhIApITEJM+YsWJKSkVOwomLNhSv3z2eVRC10Pyc9XT9DWut0a/0pz3KbjYwmlWZWi1ZtZTqAGbP12uDD39VOIm1wTQAPxfO5eFxXZ3TUYPJ74jnd5V5st8dnp0PBqiRLYbl4aavZ/65xKWH8HKB3CufViV61ripVabGfVJC0raAJrepgi3NspWYe7t87OTmoK3VD7hWbqMyLnKweCf91kUprAmV+tTHQHJjnxsFtvg5om2SMQ8SGLTv2HDhy4sxNQDGoRYkWI1aceAkSh1OYyKuRLwUKFSlWojTLAhV8mmr25MV+r9JiS6u26Nz835uAzZzr5IBbfBbqYYyjItPLqnTmfaWFKJ70zVjSM0reh41AotAYmF2WLNt9SWBCImLJJKRk5FRVc0riAACSJElNnRZskJI7V4RiJUqFlX203M66432LWqkr9ZKvQKEixUqUDiZRoSkqN2e6MC3sM6ZmTLPpZhQqsjHQpLm0WNKqLdopHUqdpSuA7uhBrz79BgwaMmzEqDHjJsq0HTNxCZfNftD88STud/Egt59a8iyA5/X9XhT4p9K5JGWUjZhmnXkmPAcf5TVQkXV+6o+2ebKJ7Il82O2T2QI/aHYa14MWTARMCg4bgUShMTDHLDOyXv5ci/mZam7rY7aTYBVOYYx7I5AoNAZml2UdW8LFw2fMhIApITEJM+YsWJKmLCCvoYAVFWsuXNfuA7tNmzZtZkGebfl5dUhPfcB/8/FJ8j+rRGMXTdZcumTdevTq02/AoCHDRowaM26iTMNmzN54TWtemIY2yn15MLXCKStWYSGQKDQGZpflIbaIi4fPmAkBU0JiEmbMWbAkTZlEDgUrKtbhAlfuX+7D8GX5KWlJugh/BEYQgoUIFSZcRDEQokSLEStOvASJ00kayZwUQUbIlFXyCPkKFCpSrERplM9UZBVv46kzuzS6pUevPv0GDBoybMSoMeMmyrQnZsxeO69nATs0xO0ad+SupXLfEw/iaV+fHypUqk+vMBpiTOZyZzVDu0bzOUxRzd8zW17fjZvTc92RGyoSrGhwM67RDTgZZDAfv00dqXlCIWubqNt49wZDXziS7sxGMmU/4sDzhCnvoHXFpZ5aCGBtsQMbgUShMTAvsLxzDAoRb+nIEm4IKIGEIMFChAoTLuItj+BMgiTPM0UnQzJlvaWx/FC5rlaZ0p9n2qWxm12QbuvRq0+/AYOGDBsxasy4iTLtyIzZ7ryp21p33LVU7jvy4NyKulLmFguqwx68qpZjphNAlRYEMc7SWts1rnERGGcWAgYEEoXGwPyiWBrswD+mvJl/SNnvMR35h5I7cw+o+6oS2UdmaVJPb/SPIQdFGkgvGZJMWSU7kCNXWZTrKmMjrwlU92aa7iFbqFpJ21DieUckSZIkSZIkSZIkKVIiqiuKVOv4Fbw9MHHaZt8wzP5t1AeeCTBP+NFvwFcnWXbgOH5ScvGxs4IvxePnxvaK6+9sqmctwR+9G9nRE1QZ/w3GZwuJwsWLVMxhjcpPgOxMfAZkJUHFzIoZkDZI8Cw/7uHLY/wrWzpw/qY6ZcDxmyt0BR/fWv3+wuRIMXnDsZEKV8GBkcqvhF1OILYwSj+dNFO7U9F4kAVFn2QEcoAwBWwQAAELDBMKEpMQ+tAaHcdqHIJGoUbE7N4sYPkivdX0F2QeO1tONQ+3H0Xn9MS+rl3o4zTWa9nlj1S4ZFvnSOWrocRHgV3E+OYlLzqNU4qNUG1Ae0O/tvCu7iAoOEqwAJKwyp90MyyrpVOOzJIq7dunaGbi2IEi8ZzwkkMB6+acB0OLAkCcFdC5OhIIUgJQv0DIRUT8VnGGIKpNvpej6yFYo/VbuOi4+/jma1evQoEMaySKFiaALw0XdpT6YJkmYBnGYWnGYOuNwtbpFVZHFkeKLkeSfjNSD0IamYbXogxDRWm6i1INFqUYcEZCkEUflecJ2QZpQ2LsQTMoOyImkcowi9Ay1GgtO1KCLT9semOFzIf3PIyDDguw2zECwm3/iCLEwwwF2D+JAxxAHXDEXJUGBiAJxSZt3o3V+Dcg5NYwdBR7WxBwX1UctEtYdmb6aq95r6yUTos73vcFjH1K2KDrj+Gy88OEhCTBuFMG2WIvsDOvI8//as2toQIXr1AJ524/orjnZa2Riabs3KlA3FDIJDOA7xCljw0zCjiOwopLtU1CgM7ooSPbyo+TqYOC7pFUZPPpr6FAe1HrgLPcE861hDPYd/gMcBtwp0faqTsC+CxY+SU6vWLA4Pn+Wg5eD2gNTwHLEZAmA8x2wOqYR/5QJwTAT171hrBFoCTZicMD0PIKyViiNwgb7HQ2lQDr6bztAk4UhIKBKdz5afex/9KQOqHOdbHFbh1EkASLsF6ewJvNY/A4PAFPzNPz0nl2ZcdKwF9tNawi/f8/mEJpFa1DPpVZraCzGwDRCeYGs3g0Husa6HhpjTvi4aB/NkOlVgNGb/kX/4v+lT44YDTX/1+aBeBHx157tPRBZ9Qvel79y/2fa0AAQ+BK98MGIG/YHntRXkXPy7zk+L/bP7jipa/9HDTiwrJvLLjud5+4bdq8Sy771z/+9VU4gLAZ4eITEhGTkJFTsKJiw4Ubd6uoafjw5UdL76YbbkXsXlwFimQQLVaSZClSpcmQKVuOPGUqVKpSrUajJs1atPs2QosB+KOrfvTKc78HDh65hGCTp0FwJyZRhew/n3AyjsHBXJwct9kzF/3Pl75Cw0hMFAYWDlPGTAhImbNgiceaA1t2nNj7k5Q3D5686LjaKFSQYOFChIkQJVGceAnWW2OtdWLkKpKvQIlCf5miQa069VqVa+OsNEboYQbx2BP3PfTIAwiqMg2QIaA9BeResOYfgG3/gcG3QD8doMF14RPBEjg2U+eRoJeVykYLI06GDgizCdjCdEcwrnBVZU++Z8RGyTUtZKsG2JKKaXhLRYX8kMliVFQg6U/HUlbJpOFMtSfnM4jBiR5WT0ovhIfSSLCoEhhuqsQsQpB7pz0vSLiF7ATxKBAK+SZQBAg8UVbc5OInzQ2nSWpC8sekMGcEyEBcQFVi1sQXVlzpjb8WL1EEkdeKeocx0VoEaehGOdHIOQ+XRWF7upoorSXX5jJHbituGyCbtgmllTlC1MymuYpWhISZ6Zu+awy3r+6AGY6nqakTsOkT27Gn3cJZMOeHsfuONX9PiDvhvmsOkZB4g03kUquTrNqE1uSlqiw3+XpNqCdtqZQX4bTQk5Sir4BlSihicnqJuzIQwfNFUa0moqNGFtNosgDQjukOMC7gHUFToiBgAhBWLltlHkEBms0DT/C9eBMXMQRwSqvo/RYZw6HSVRSLevMOEhzFAugIhO0hGhCiC8InQreHSOwJwn8ZKz8I3N/HvXBMqBQ8Ao3s+ODZM7gzH22qqwJY30MOj+EidsS/KUBSsYY65g9Q//RUPqzvNEvjCGhT0vMaThWMQ1XaPrdZwQk3fgeW7gtdi0owlKew7E6g4T0mudA+IEq/fY1j/8cz3Qf9T8jo5DoRi+anxCM+9qExFgNIQxDHn9VC/zllOaO/avyhvL9awMYreiXZTaHty8r09Y+4cQRmkuxnBV5GRyGAu4iJMk8iXFIkO6ClL0qbugDl2NUo8tqL9TFqjT6WL9BMgaqZ8XGhPjqtf46+vgtdqbM015KtxZG3i1FfLb/Nnpxfj3hjXhkZc/V2Of8swdGwERTHRd9/b+lZF6xPfD+uLA43UXbn8gH0TfIaUhcAMA6Z0Q4xuKYbzCC+LPk5oIKk1sC6sY6yHfvBfNCnnfTkILxQcKFZrRRrb6KNwgoq0HOFEVU1x1RK8EIzlR1t1AW8QJu/ukG3D0D16qjsu00Pv50prDjjDlOKUrFJJsnARuUu+E0tHiRnjEK8tl8Cik8/R5vvuM1yYVuR+ekVdRQ8ZRq6Xkufoon2MyfRJuu68Ddek0W97IxaXI1fd/whj+GqLAoGLifhwVS/9xx2r0SHHWw7vd8P5GdQg4OvtAKaAISkgemWnGrJKJOcestF8jJKfNOKqdPI3dC7vqrOEanfyUjIVb5eOFzIFMCL6RguP2jEPrL0VsQWqUjRVOiujhyRWIsxoXLhRarI6Nbs5GSOjMmww2HLGE2Fc3sRmLPkA52PwOyx9tLP8Z3BPQsSGaNc2PGVO8wsnutZl+WMB3ZawoDNzJ/HBmdPRIa7CLF2PesOHDOQv/Mf4mjxQCtwHANPXdLdGj58uAmFD9Yl2BXgz0xqAnaJAGj+oDBQXE0X0n0ZWDNKdP2HRzUN7FpF8PNuhAla2FaU8xTy2HugUAXy6aZq1nZMTp1paYrera026+D/5vYSwHn308RLO16gxYBu59ftBh7owiUw2lSG82TwA7nkjMqh6nhy4euc0n3nPWjK+AeGGuSyW3yepImB0Cx4mtmwOf64FFfP88jihl9sFEDS0qdL1wRH6HkK2FvbgRPtaWJQlXoo5MijhnOpzpEwWcSacpz640A1qoRR8BnlafPq+kdZrRS0vCcanBR3jszLOwmtXQN8Jsa/slVtoWUmWuAU2eqmTKfJY1jzVFl3nhw+Efgmtq0TYeAQDfkzoJRBr2QvDYsjbVwZLNEsUTG5FQSfzKIZsZ2HJ8QfYGqXDFfn+JEVAzeo1HLxB19IfgZzZCol7zjnDVVPHZd1zZygzHxrbOdxTJBHnwUWcp2z5cXVWpANpK+ScEE1uo5FkLPpwtY2xV8A1+2rcuoKAGguKZnqfrq4mtYU5crQ8Z3csA0K7mywrCo2RSbEIzDOaVNWMAHK1FM7u5M6sdU3P70TfznSh6qoCpw0uxEQw87Z6oVE31epqBSyShCEO+xfjQ5QZ13uqz/Irc0j8XYMmh1ooAl2iiZwzi4MQ4LGS0yxT1hCrotLwQrK+fzxH0elr5Q0hWxdimKymLsyTD0V5/6djJOJGqRcM3N92sdcBpsayA3pwymHXlo7+TFJdcQXMVVSfj7w3tDcKzURfu6zRsbH0GS8aQu0F2wd7Sp9aeBDprKVA4BH7qU1AXwEstZdfEFZMJH0II21M9UHNcV1ATbJ7RZsZg/UEnp66TXnNsRN19AQAi3PPM1ksdjoz+o1DPIoF87gK04eq7/ktS55ReesKCl5sZVkBN6iiyRqzO0O23Y33Z87a8AmXN32ibTqThBHoAOSDJx9imEziyAn9VaU0gQxvC0CcwUXMOouUr1OHqFWXkS8Kx/U0oOTGqlirjVQkwtSDvdXGHnM+/MHiio+66kfPsF8fJJy/sZVSNEdSaAnHTONFp8a1YQ5irTUN+65ins6vkCw0mxrGbx4QLe5On7zw7lE88hqjqQfnvsoxyPP+K7B1xzi/TZSiPDXjX0xYxamnJlvFBctYgfsKXYNaABGsQ4EpXTn3Gt5Dq1AVbLzoPeWXRwBNR4/yBxBBrwoyDdGEZAskwxXZfQMAbu6/Bu0O9dImtXfUtW9uULLEm0EaQOUGog4uQiQrYspa4PxVtBBstWaqt2d+Oh3L0tV6ipW2ZckcX9xu5DHlooJ5z3v77j4Xs+oP/FuHgyqD1oujWogYrwkn5N/Io2/ZOr7UnPFvq61EGCBKbjFJwinwbEk06d6YWsxUuy2noFLdgWHov9ASL9kqSXFWrDUfwRIe/Wy2Y8jfErWt7SGJTcPSr//cNUeBQTL5TEFKDdoqQZSrZ6S8DAr4uItKQzTHpmQ4prA15YafKyvI83QwCobJc8dGuGe9vUcuux6iZwa7QPuJs3NMV3hKvhl3bsPL2xTzvvwkI9uzX6V3q3beVYvfPXqwms+UtYgEBl5rhByyA+qA8gndvYzVtOlXTlB1uRMQdzoliU90Sc+4VszHBD+OdsdpqyY8oqNtdG2OhIyHeOd3he6iwtRa+GCag/Vce+JN3SIjN+emBU988etQ9vuVxWJWAretSBhbDi1foDXDxOYb0E1bfCli89B8RuJqPpKUvqr25+Qmrz20fxHtJWfXnvR0QrrVLI/aNT5uL+LfIKon0VAaguiXUnJKonji4SC8waH785iJGde2ZZNQ9PAyO9sWbbQbxTE6YTOKmA5QNLBiCA8q9JQrh82oZnYGgtUzozEYF9O6nGr+UmWOE/VN9L4qpf4PQp6m6P98ySIDObeg6HY33oWR8G1+uMaEtVRGnCD+CHlgVGI/uiEK20QO5XLl0LwfTJ2t1+ikyiRd+cxJldOS/xd0Ck3yDlBv6Dgur7e9oorrUdoL38konOqsBw2VwF4MCLhJUf1G1ef5h5NRW31pLp0KSweDqgGAY+O1wWVXMBboFzrSvBBDmq144gvltXQxodSA6X6zvGCTGucLxhqsM+01PEe3CGoEcJivx1NIDd54ZdzFQ1asrc1G4BxM+hJ6o4mSWhmTzK322NLnGSqmDk331Gq1DOAjKb7vt4oC2rdoTXVAceMLOSzSAUkjxzPJnyB23wGPWFR5Er63Buc9zX1mxlPyYeHzE1aat6OFhe5rVAhpvtFy0+BSVP36s9F5j4iU//VcqsVSNYFstOPKxV9KFPGnjXA7CsYywUICZzsnYR6+0wKCtVf0CDNxlRjlm5AQFAdQsob8X0kHdPDEfVBsB72xU6+GKRlZ1Gc9nw1jGCOJpEnI2gYyCOt6e4qEW5QdA+H35ZcqAUkTxxjK8PwoR9DehXZvTA12s2EVPFxLr/WGXSUsSjHAoDCZIkIRGaeFAtSUilyWJrAHCLmEe40sWhu82KeM2VyeJFQRqiy6+CJfEC71gnhnz63VNw1mdYIcqG9upImvMBtqQbxYircTNCpUwOXz5NT5K9As4Cs89Wtt7h1X3hDWE/KkMQ/YBNa8LbjXusHfBTVXg1T9UHotJa9WHKfti28D47iKRWKAKVuN1HdxEfUS56o4HaHMq5yL0YMib9comgMhihXK/QofD1KjFf6q9vzG4SpSyYjqwwqKTkidlnGTT+Zm88jWQk5OEyDJa6edqWGPtIGLYmT7N6E8m0Kz412kK6CKzNCn4ur6lW4AMxLVWMvJ5ffHbC9A9avxRil15F2hxob13sKMsk6sp6jPsylOMkQy+/0bhdY2wbWHbwI3iol8TihuL5yJA3Nj8xiPLgQgUC7mn+1/6VHJaBDqIniaQ8QJIlrfGjAvZi2+pXM2NBG1hAAqH8QLf17KWzfE7NrbgUECXLsxj9i5DbrxkBW35LLloFE48DTo+IQQBjaS6JHPVI6uuP4sX+2Hy1tO+YT9l4aCpPam4Bg8u5+bUj5FyDoT2MNg72/10r3Pi070NCr/qsFVUmP+DvS1mF9L7qArnMhUUCwHC2pW8ceqohxR5c5knedZKWj5z0J1YUiF4PXcjqtVv3Y3pP/4vvSRxYDhXGBqKlcgkBE/x1y5ZOLGoJ05XkEzoqGCc0YEp1iIsu09Xxid34CwRwGhpoeflKKkI6wWtGFPCSGmvEYTX9Eq3hUVfIBBDuTZHQMj2wAweM/msoxhKp61WJu0x2443IR5VxF/nT8/AiKwWfLBtjzT8J6SBL/WUddWTh5TikyKuddwcmEtO3CUJB3AbOrKQQuhGOWzEg832mlt6q6qmOykOYwHvHb1D35AbSg1wz0N4eLlT0AQKwJF98y7u5BoDOniW7YSMICrmDftKIXrbfTLqkBz+NxxT2CGH6YAymJP3L2m8mwHIrT4NLHWQwP8Auwn1CGCawY0GKzHohULfLOZyXa/cTh7+EPYuU2eaWvepoB8dN+iySufTbXcG1bsYrEzN9CG08OYMY4zk1YZm2RVeY7op/ZFqe9uudzlsZet1ohE86p9QzvGVd4dXk3dtrJ/8iQXJlRZzxBCxMdeu+VDWc5jDsxEu79j3SenJ1fiiQ2HpZ8//6Z2g1PVwaCpVDz+okdomEeZXMCOjdvQPUVZQOE2Q+W4WETK08G77m6KuzRkwvrDJq2jVsnGjkWHXPz3u2Bp6T3wXluzWqYBRLBEpHhbDBIbc2KnY+YXUimI+QaMRXrsrWBbCwmyNojfWSNeYtaviPJvuOUeVFxUS2T6tkftmGSxpqmBOsfd5vl9wdcGOUIU/p/69iGLeJa/r44GE+PyYlrlHJalEIqZ0sPLqnr3Uqhhw6hRw7QaO7V8Uq/KKxDABVAYIV0MdyIIxoIjG0JsffSuV+N9CSxH/A0ZanJyW3MgOQYNpflfCq9d9hV1VP/yENbyGYJrdT0ndRPXuXye4+dwUQZ27BwXN7IKO0ttQrhxb9jXcPYnHClZbV8iwaeYRRVr6Smc9ld3j6XAbviUJhaYxx+fdcUHnPX0KcSIlYXOYpydZvQHdjKWHQHxpxxs3BIfv2vpL4Tf8ati44+E72W3fNxD1gxPtk58c/7Qm010OnDYBTiH9JtP6Nb0kgzJ/rT3rsEWXYg5B03oLoLAz+ld6elj0KyYcAejh7cfGgnH7oBmCTzUejpX7blh1fmZKCDFBhOoiZ4FEXDXCz7wU7RU+GuB2w+/ZS2Kj5IRUwUVNDLnwN0/I4+EIRuXB0WPhWteXQJCvShOviqqaAvBH01PAkUsANA4NwsQxyVSjVQfcY6BGLQUk/nAOb4+1Uoja4cRV6yoMSBaD0NJn8CujG6P8WYJ7W5ihZKKmkVaIuuCpzn8ZjOFWgNT5Hhs0yTrqzQlxsqcgMiKE7egvfIPVwP2DphLRQnZDvTqVRUTzU1h+hJg31P6GnubEk9frrJRIgj+TkgjX49jyNoig1Sa1EzadR0UaW7QGzp3ltUOdrTFRnbWwmax7/+9NhYe93Oc+EFBMsqqiQPA+j9KvTToArUhOqo4YXhvMoe9AvXt3eJ1xTkAs+4Fl1BN99djykwVnnEUixjwxIWjbl0A4PPz5VlNeHDdU06qsJywsxQBNSCI9fII7UgAkLMWlMbQrjvLfnhfBOGTmeaqIXeNWKI9V1yewqvzRIKMqqcYmHTX5L4v93U03I7KltVjprL+ALGJpxhEWNPArnchpPEugQRom8OI92bragndZ+xJ0recBOmLRhbT6rXPjm6CopYgAtwNAHUXAgwQ6IPIfAdIf6j32qLWfKBsaKC0Z6u2rFDleBjZca9HkFp9WHUDujSozVh9VJfnYBGw0CvjYBPUVY+QVSqugz1/quvj/NlQJ1aBbaXQMsgMHX8aYbzLCYAtLOwoZBVUYI8idkRRul0EdR1+m8F6JCCqtjwTti+thLcHCfTCtS/nroUmPJo6cXN5dDqKiCn2oAWunHj3qoXq3+4+z581JfaDm+Ltt8JkI+AiIiHCgM13p8HxyGC4pgomtlXCvMZp0wOaelKKmJioGrtcSAQc7rqoelrLgpZ60Y10D2ARPlxIXX1X0PG9KH3bInOQ3cg7VMW5dIN6M617aZ9lg5OUNKn5B4fvHPp7auQCh4xfHwc+ubxtrTpGCLaM7d4tBH0Sd6Gw488421/CWkmWdTzYOtEepzhjt6u6rF9lZ2pspwWos4dTt7a3KLc4itUD0u2NbUqN78pAsMT1FPG1GYQZqumgomM8skFO9xiFn9P7dhdVD7a01U59kZlE1FtD4u2NrfItrgLFVSNjY1LXjdwKAjtgDLL+/mGkfYSIdvvss6WRlqgiN5BKtFXyypTBFrDHWnc+VMHwJfZ+JrEErIo2QUu82xRJAIgUKx3kspTwroKCwx2YEjqIpRpoe+/JKrpEgrzkerfAzYiYmrjtWnWB69Ey76AoIMErhEZCjevnYd/tvTgjyLUbHRtzMetZlH+ZWtbtb7bG18TWfIyRGyHyzSbF4lAxfo8kkeVLyu+piTx0+olv+ZlIa8luiXnHahpagYx8ZvGz3/Lpags+arluLpS7hVGG1BOWFz0FW/diUtcIKJGJ4NyLzVV1uSxGRTblSJDXtrDL3Oz5D6jzVPSL3PbA9RzlUnYDzs6sIP2ImqUQzgrz2MWOa9yZVXm1P1PgjmafKPVUdCdDHaNp6Pb2eHRk1Jpbs1VCFGZ7pkc4k1HWbLbUQRI9XecNBMlNO/RnBZqFZUVA7PR7elPe1FT1eqpvSiwJ67v5slsQvuMTY3aYlUDuZ+GuDDVWemiNdeueyNkMFSjrkPwtdigxVvvXufavGbuVN+9IL8X3x+HWlLMnReQIztw2B1HYjq/fngJ0mSrqV/PsF4+fmawO4dTEtX4ThcUGBVAq0HOzouN63DJ5rEHbmLurGEAEcpRanUBai50nWU9tnj75/VWZimq8dphZeMAQh+w+9ftOTPDfm3DYeKGu50X/hZ4tysUNhTIvwjLDl7e5Myo48Nzq9E6bR167t0XnvXOzJAGXtWINqjL0KABZGaCopYRXPGJcejSU7MqiQtQUHXI+RaBD7Fyzcd2fgRmguppbQRPdg/EIzwlcImg/yLUkvnoeL3t/hH8dxj4phUt0U+PIsL0Yc68dfzHoTFpQXz1GXnnn0rnRg2oBnpm9J75oi0LaMYh1QYZw0P1pqSVxdrq2RiWElAiso8AC8rRU8d1kC0adWil035oSEdXaK+7UR6OdzcAe2PVx/fyZIXv2+CLFdQw4Y2rHMLHY4r/WJIBseSoiPvgxqUQTqUNkX52YCyGJHpNQvz9+lUFZqJQ/qsgyvxAno+JXXK5rXmW70OG+EuwLtaemauRF523UT4Y8x+GlbdmF57Kyof+fgHt275kg+9DluQruDirTp8xo8Fn7G/PDYaqG2eJSGtBXAERT2UVRjUaEyCMk+vD0rDGLVkxp7T+fB1YCnnq+uZ25wxNMeQIZmw//MmfOLViYE6YWH2FzDrF0zb4hPV/ELB21JzHP/gYuAZlHw9+xtEVxwIOpLARMw5HI9ISmWJSIo6OrxfjhJ/SHAn5YqfIt5WNa7pWGXPK4A/pMm1tevOMhoht5lQT4A/jdiiXcuGbXF1RTMmO62+HVz8oTjTu+/QvnEo5ra+UGPmVxHqbq00ZUaRVmFJm1ZanTq/LAPHzcSH6muKuGdnryzuzXu+2+fN6NOZuECkQdlisIZYKGWncOSPXkMhdQG4rChO7X0DQK+LcDh9hiXp6ecSNHHRgP4wMle0ZGnZhARcqrW+clUbaCxIKgmQmvzDaTgcU+HzMCaxrbtZnfYcnzcdJhgM/trC5EyIpJplNkCEXMcTwzKXrJQtbodZl2ksS+Egd2iTxoTUwd4VsbSaUmYH13Vlbl88G187aa6FiFqvri+3PDvGSnTKz8uOHLNZ6c6rqu7/YanfOhkXrQmSesMYSYXbodebCRbqqVdkRvtFpNBqdEX72sPUEuTIQqCT/66ni5DfOP606CQKz2E8o5Pt6V6piGsDfwtlnBASpKuelG1f1eNkKLqwJoJNl+WgNzMiSOeDNPhIJZYYzZT46zHObgSJ0QG5bmp8NYHKSFsUqZRhlsk6IcBaSNDuaOFX9/+MlcR6EN1cSyZNmWHH/7riQgc2/u25BNTPp8qeGpXL5UsO/7LVDL4DYZrpIiLXq86hCeWlfhHT9ryzc2iJB2w7tIOs7GNjRiCSA1sDQ+Tklp9upSWTc1I15LnX8BzrofSuKBgfAqAvBWsh8o2UxYJ4HLUx2o3mT+i+s2o/F6f9CwjIIDXSSnLlNXkG1/eVRhOOr0Bgr1LS7WAi2Q26KFzX6jIAAcCF/jyFnRkMDtenR+329+uGovYY8Mid5xsKFydM5HE7vNgPAUE6FQfcEpcgKfY6nU5+ZEER0GtxkuuB5oWA6vXDagsU6RAZIkYi09nrI1EL0spLiKtgxY2q/V5dqLNendIXGmZUj/kuoToKqSXnfK+cSdb5UZUdRkbDbbAux1IIvDVv61mNF30CtwZJzlACvx1WMVea3y8TkK84/kPDOe4c//R2nUg7MySqtS1A/ZMpxKut/TsxDS4316COw9H1tcZIdNRcMQcLB/6hKoVTxEU/wWRXp2xPBV8v4Ck23Co6UoTXKcnTEIb8OPwngwR1IYSXdFQ5CLFSBHTIwXGopnc3gZPeduvf/AVOmOsrEJiT7z9+bMYlXsiAuqjwPKhQEO4SEzb+TFd7eq3ZOsjK/SAAoelz3jJIcUY5FV4xIe5PWudyN2RZnSZfcIndAQ3L5SYnooFDyYn/y1wnIVpJH5RCE7Zub51Pi4j6KJ1HihRYeUmD2Sd1SsSquoYh32xbbFQlq5f6I2lWaPWMgC/y950gtVLudfImAufbVQ5tdZuCbQRHGbCjMg/KmpxRDACG+Ua4HJRfsj0EQHwuLJWDhqm5t98HTtycxcE8R2sC1R03ApAtf6juN48Y3KbbYktkT8KXuSBJpEuSxMHxxu6aUm5FZntf+iq638fR3+GgYBYuNk7NZ3o2DXeyR1YFV/Ss+UG6A7AnFZ5/Bl84fYQMaPaAb26MXLx99ljBUHD7C3YflN8034UARWo5Y0GI+YDDAwYS4vG4BpHn6voByfQLa8uaK0R1Q+P6K1tkYK3h15cyfOui6F8WgTALUJ2Z2r27qE2LMxGW2SG27jc9/rp6jHlOvecy9/UQ6c7Htx08Oilg3PkaQsEIaLaI8ZHRpYnmUjwVt4N3EX/7GiT381IJoN5SPihAn6lA6Qzua+K40JMrl6wpiSgKoauKNu1Wb0oYGebdNpdon7t2PpeqTGcWzoFlr4xUG3j1SVaAjsPAn2Von5DQkl/s+LGbUJNenR7fqFi7bQz2SsJ4ubc0wbZLwrm2siyXz7lyd1hDjTSvPDKFs0dBJ2U9COFCIVsiz0WtwRly+Vj5bCM8tRau1pXK9g8yWRebP7+O52OZ80d+XrB1iY0pWbp4WL8MyP7eWCTLqCMfFvGGEKU2NBimOxbtJSfB6BeUQ1zeEPGkkO1LLUPOd0RLqxXTRV4LG/1LQQjj9n6POCadpFjhty9cRvk9yuy/ntLx66rSZHCA6rtPNQRzv87MxsypSJ2ZfMM51IM/H3XdH/+j2sAuSCjpuk+Pzg1Tbc5rHRZ1Q5w0LhNCKO14XuSrZoDubGau1bw5wgtudPIjpQbsfRJ5MOVYSzlHVsKi7DrQ4vQqegaUHpNwa9SZthCD5iXPfnTZrx/2ma/+1Pe7N08B7Z6McRip61xhAu3A2K6cCfplyTCGQHkwlIgJSQr+FpZjccw3Wcm5jAqJHhDpEKBAiyKfDN81AdV9jY68yHxlmJqtWbGIXivmvlIkV5uADpJnu+n2T5OcUz9t77lok16Kio4HrbNT0sjBdBQLM/bYhNgyeAv+c2BDIsB1IbIrHTj9UbYFk8j/gxWaYp1wrldoUefBHCjJJeYWFsS9YN53E5/OQXWxG9JLPrQnG4eQb7zz5AIbiMKTT4MlEVoVEn5+ZoQ/w4qzsSklxRqY+P+w8CfaWlJBGOj7UQDFUPM/imR4IeOcscpcXzrd4ZwTyPYOLPUGiKnNJXxm3Q8tRZywtJ7GdD5TEk+3gr5lXmseVfEoVqh8GYihUbc0SL7PovHKndN1NaTCVmocq5A5NXpK74X0Bh784pSFd/65S8Wy7UY/VVMMDaCi1iIkWiVKsU7T+xGB0P9/uMqhSfOWZ02VDsAU+Ws0uMOlDxoxUT9SdjbiENxKxYVw8atU5npmv+EsmtiG1dM3iYgFYB6V5V7e7+P6asaO8rJodq9OpefDuuzuX/9u/G+wU5qLyOd3nV7HOkDYPl9AzXeUyea4iPa98jnkzP5+kKePkpslCqdkplhTuuOavZOvoedxHlHYCuP61vtwtsKRrK5nLG6qpnfkkUgK5Ii+XVHQbwup/rF9SNv87YXqFwVht87lb+1JzZywaWVxmWlbZ2OuYIQFQogEeaCssSa/PmJ682Af4lATemEb1mVYtq3ZU+8s8wSEk2VhPs0AxYY0Iq6Vav93NHRgaUuOzFVYx+yRbovS6XPm5Lq8yoEq1h6ZrfLYescNnUintfh16IBsbFGvI+b/JVI0ipcLrsPttDqcioM2wuKfwAQLJ9bSRnzq7orwre6pQpL9WLHcWSJd3RqgdOWTSn1BFnotU/JKMQx6GlniGvxOmVRqMEavf0zIrFRRNhBcUuXf0dnnHFlaWDKeN9kxYQDToT+47nH7AkKL7dwxI+6Kb9eXnNOD8RWJsRR+BkdVyyXGE94MUbse8xgOYCXurJMufkWIoryif3mDJQVGdWdRELo6K9qRkWIOoGogSLvHUpLSwenOcPGcCnUzfkBbNli0TSs4LBIOV54NUQJpoGvTYVZmeNoMT50MPKD2FmTq9rzSlg5mh8uK+OjKLgvynkJWL+Ps+6h6BDQ4dUmJymyKG9XnYuA8SMMn4mLkxr4v9GU5Drozw65iCxJIuF0rOCwWZW7fmE8HuCe5SiilycRoZPpbSLJy/eTU0VAg0IhcYWo3/t8WOBR+Bj19imRALyakkn8kpY6TmtaSYaiy57imD6QFBCEuNvMcWQwrRPan4eNZ3EhrtZxkUtKbTSwUS+JKAL6zW079EYC8YnEi6PLBy+zmmuEAh/03Iq/H8UYzn71QU0kd6K/CzmA4WiRKmVgWaJWWCpIcPVwROlmusTqbIVKvJrPEE3C19KXmvL92za3bBifW1AB6HDU53p7KaXhHfBMywARJs12lf46cibdnt+VNKGg7+bBGonFS1jox2ppjLUGWC8DQUSJ1wNAjnSLUhu587cP58Pj5ba5ULYtgSjdfrKsr1ejUBVaoz1K8JOGaIc30mlcZeoNMNbCMGxRo4P1sp2CClK9Vet73Q5naqA9oMu7uDD7ImhlbvHZtZeHy4NoJ4MEXtj5mSoEKaJKPbW+KdBO5qZZCxvKUJP4/hwhBpsyjVwUZNJ3/8ZEHxyRir0uviqvTVmqzaclfnThlMAbefphWLNQ6NRustk2caS8RapxzXE5bPF8q8Dq/azP33r4W8J+Dq01fsW0KY5wBisQPwYKSOPaSA1LAdFGPBW890VkRM//Dp6MMltKcRdEMLZoiXGA1ZZpnTEeqnLPprsXdVDg048FzvEiKIQ/OgxwL3cUQphYIGEkJsyhe+LWbvXb07PgGfhBkmvMPEUx+z6ae/uYu3q0Hcs/bH/3eCdV1mWBxffsOkwlTKaCiQFQCEXRj0tDLWEAGzO7HBkmOmSq3XEREtlFxPRYjxXsHbEvZhPqXr01fQJzepfbRJIB9v5n33r5NX4UrLvk+gFWZlqOnYq0uLO3J5BJbwh2a1ElfA04fKSgsyDVXF9gYJgO8P8RJjKZ9slFiZPhxBHE9VMFkrmTJd0OPzuObs+0Drp+8ykDS/Pj0klQqePN+ztJskWMWgX6Wz3SzvRLoH0TZmBZRu+Cxf6c78Vjr1J67w/yzYJeDEa893iPksZVgHPnoWKisJ6XUFoYwa5AXvg708Tn5mWs49Ai2UrWbJJmeHi/9LFLk/RaXChnhOWTJx83Op9776kIdNCuFwrQIs36pOl8vT1RqZXC4DC7cy5h09OMHV6UtLhzZvaV5Wtk0t+UeanA0ShnFSsy1dxWhAetiDUQ5AinKwB5EeRoMqPcOm7GT0XticlcZuR+oYhfyMc0r1u2k8RgipZ3ekJXyL+dGOP47zT5WZAyaTvaQ/M0hYA22mYQiO5OqskJa9dNHfCQJEoxC9zxV5D23Nh1hCTIt9eRzLv3phlsdplovf44EVgRTfNNYvhd6e328M4uYnXCLvCi4aQlptyKAnxFGPhwV6w30EShZsq129U7pthT92LylDbQt2ziyIG9iWPrqmRr+rFJZKgkHgYXOMECWZw+a5ilFEX9UA2WbVi1YozX60IsNgcIEd9jax+LmuqFbOy1oR+DgceQFFXjT49S/1d/3DZdqHkZcIyJ/A/8LH/wLYE2yqfEA6Ln6Y2mq8s/J1463UzofzCpf+tm8f7QTQevEJ8fCHxs7UW6+vdCL3lABchyOb37kfE3LZxGGzMcT56CNCCcmHoM0TU/TgHEwub5doGiqqkhr/vkGRYm78ldRUVaqpb5cC8BGuok2qqS+1HU2JE2+DE5ikxqoKTUObpIIMn3sQU+QZd2qumND9d8yAdDyaLB2Wkn86DdDD0Yz8dOcdE9hmrptSB0yFy6KWgZTJomXSZaAtqvpz7pkfLD9aZ2y9kbV8JlXSk3Ccl2OPX+CiXO5g+Ph5iCUqCjHzfQxv52WHa3hhSRpUkj68kM29HOKWCYOvXgqD3LLQ5c/m9no1kFc7txewKbggHaSh+W653Mnw8n1C8/PnQgs/j+Hr+AQhAFqg6frZ5TpOmTD48hUhPqA6zvsGpI3/4QHo+AH5UcSqZnBwSbIAS/QQoE/8QfkDPvsO5Z32fadJJt19fXb7gm10+ra1DrtEFFF6n649Zp/qbLYF29/lL7AhVMIwKeNBaUU748BcNnvlAQZjy0p+MHO3APmb43sxwSVp9KZazJV8fKen2ObXXcvNlvm/nqCHafymGYOmElvAbfEEqEbjWw0U/PKSImteyriqRROMQKZ9Dn0+SBcCxib0nqRLbSdo24e/4nA/jl+maKyF/C3tY/bjAer4+IP/KKJoqSKM0N7sW1OYyK5bVeQb7SnULC6tm2ooHDm+Crpct+sTCKz9Rfo57aCSJ5qUSJMQHuHByAkyZ0o4IeLqUTFyn6SbX5nTKwSIfFmFkKOhsXI+yHkxGilRi21+JEsdhLwM1+oFONZe+SdwYlwShhS4uKfOZTiZTW/JCjYrq3ZC7VBb3bwNkKuDjkJH6vb36Jf7svebovLRPc69h8KH9zn3HwF9N+clB1iTDx06cKDowP5j2IGDB4sOHrhdLjAlUPFUKqBSAJWKh7k3AB7ideKpJCbRO/qLZZ8HQ447N8/CqA3vGgDlcJUo7e4Dl0fkLpZN7GRJhGv+IuUqCx1K6WNTDpZUOC/x7ncqgan7C+HhCQ747I+8qiKfTuHNk2rzqr23K5+08QsWy+t283JZbIY318PJHf3CKxS/t3ZbYASN/soNOcP1XgGxXFZdTQoxIcUHKcJoDCspai0vLeLix3nY8UCzTo4QRkAdDTHHLmL5zrL8qL6NG/tQftZZH2tRrEt2ieFqA0RiQDt5d1m4S2COWxhk+lD9gTn9KB9zCgvjlkzf19R8FmRcIAq89WEndCKGBD+ehaLSk28VlQS8sVcQWXl19ZLiEcLIma96YEDdP2ZkUayPddbP6kNt3ISaxfKfZfliF8lciJkMaIkkbT737rJroVmwMA5hTT8IOPqYvqnELWwdaW4629QMjrqJXn64AXKeiCGBxrMiKC0qby0p8gZimN2ip0TxkhHCyIUzRBcBargsP2rWpr2zbDXdjLyUf/2FVFlsNksV8qjLF6qzzU372ltENegLFvYBH7ZZrVlgyx1B24U5oqjkrZNFpb3B9zaYAzEkSJ2dEMXfP2U6jxFGCP5jVIuAi2a3W3sWau9GVN+tma/lE7WBGmZfYATQzzru9ZkLbkOU6ahi4O8/xnkEQNlcttpYNLO20LgoXN2s04rDG7uaMiSi/Biqt17P/Sz+vxCTKYi0WisLOhfrgt5l+ulV4UHt2mBTYHBZWji1kZbU5m7n2SLDOYULWoKaDeHX+upHTKh3hPUnnG9nCLEE8lahn1JjULAJbKktX0O067xf8PlLmVq9sN1SVZwBwp8mfyuOFvUyBG6xkChkdfw+TBBSfDYX+Yg0uhdDwmMTMRjC8/UtWne62elfIqzV1JFD0mw5zt3/VfJyQ3l2XnXnWGZb9Rp+g9lQnp6myXfpXazCHwfVAvE8K9uLfTc2r9zryLEE+lRFSXMFJPRQE6lFJqUJ69gxc+dGPwhTRNOkigSEP8VB0qg9nP1Ks71gQFuIuXHi4o0ibItUyYhBmHGXAg/uu0Hh/SNFmGdOgbcuhtdGu6LIo138t4XDDycgfhfI+PXVp4HVR+8hhtn7jFPq1YsCjZGtb5XuNcRQ8uBBlLd4WUIBJiqqALMsvhjlgwcp7hhgaRua12YD8DhObyPQDv4p5j0t449T9vUlAtFuguhUKlWCdyhtb4bMcpvSmF9aK1kSKhCwPvekORR2RZEr2S5LtfqmSzOFSwoKEOYX3jT7swmcyQ5ZitU/Teobe8ZfolJPlvLFJ/CckeJiV4bGQjnANBlg2nChlVltbVkrQwVZqziSCMiqeyWrCkJZKxGeQWu/wkZK3w5V5ckW3CPG3eh2PCZUhQpEZWvKNWn9vnw0ZblnyFRTb5yfl0eII9mX5144gObj0utlOSirT08nxLl6WYLzQywGCM7fHJ2/1Etw0otjYm1lCz+BkMaUJJfgAlWc9cTaYs3ptNtyugAdXVqt2V02e3YnPNvq3c6ZYvzUfy58CAgghfk1n1cAJ/bh7lGXTeBxZoiyKgk/sYx6lbb8Ev6IlMx6Cg49FyEUUQiERBRUYwZs/lwitPqGMHFeGWFFRZJwckho5RJ5o3hPeRobCqFMPC29VvADSURhjxpAphjHQ6iJLjGFJmdtujcBjbqAWJYLaqAb329iyWkUcaKLSsPgceLMoz1ArugCgGUzaHNzTKZcs1ZDPH4DLOcp5aMvBMgXH1CoJ39CBD+dAkmhMvZMNvjQkTAzYQb5x5k/Ahye0d5ze8CS2M+rftLIKxu40t4jB/yNcSnay+D1TvEOIu+K3tweFqvH/YLGyCibYZX6IZ903JATE/38ZbDk7p6PYc9z8rM9gEXMD2p7Fgyc6eKp3yvn/TUwtbbnb1DV89WOFDU5UtUqXj4UrnCXJEsWcXmLJMlLQHwdhz8ermPAzZhvCcUOr5R/2dNbYdJjz+kF9R/RI3SwssQ4T8YRrebi37Cu/4LKUDGYT+n07fcy0rn2oCpZXqVzYFSg5l3JuBD5UC49zr7SgnoMtZEi1tDZC5xEFfPbmGBkGI8/xcPSWfGkOvYUMNYLjUBg0cStK4Mv9j0oGVCcWaYof+0WyJhzK8gj4ondW31CcqGifu0tQL61x0TpP5vrKYe8fyld8Ufral9SSWs/b+zaFpBwa3/Zgc/HeP2tJXlJo63xLCnAjp9T9VZYuH574mv8TnwHf6nfzOmpyAfM4Q1n3s+0RRR2O2090/b+mQsd4pKSQwzi9UctdzclRO2T9H7ynMf8o/xbcjDgVEvmf3oHVrzVgk7AIOfRj9DBrlfGmj0w/zGPNF0/fcv3FwGByknqodHfcFIXqkBDNMlsfIsun0tnx4SIRk4qHOx6TqKsP4LFbaLEk+q4HSCu9+PPnuypefT95Q/8cnnN2Leed4Hx6m8bYfL+pY2Z655g/Xp8aC3gtRAwLh6Jh+3gAGPj9Vj0AJ764WrV9l2txv6h3m7IFPiMMEZF2rgZrtOuXnz8h+EXefiO8pk+z6O+kI7pYfmgF8iRrEW2DYwky+OpuBzP/16OekaBZiZVCDinU7UOonq6xMdmwNhcrUe8V+tp5mrV7q6qsSSsmsMqijLvsRqGxmqYHayGeZvVMO9oWm4VJmuyNs92sI5sq+P2/1MW6dLEBC6S+yBwgLFRnOxfjuVZWbLHWVerNFxgdZgaokW2Dmmx4syJ3Fh6LkTYLiF6ZMWKGWsI8FhYvTCrs+Rn+5ej+KHX8hecuZ5XIJvDpBdL9wLQMkvocPWLJ0czPOqTp5KZys2zXeZPs7xWgn2MOM1+VJSD581Qw1zOrbFdu06zvEUCs01r4TFvMC3FlicCwNVkbf5tYJ30PNQhWUTT2Ho/i2kMOAVGz6rscfYEe5I9zZ5hz7Ln2PM5F+4psDeVdcBaxycDjHMiVZHcIjhtHacjZcann5zNRIVP46QBDZkcz5+ZzN+hEbDTAcmIuWdtU7tzEBZj72KPjuBYmIHzQU1moDMw7CzDWHZBZgV/1I2Pv9F+bwDWrsk7RBIcAAvXD1lqqtd2CLrFYHIEumyXQ1XBAqXJrMBx/37/++t/JNf+cY08rY8EPrcT6MW4/cdD/gEI+KyOH/77LWifOJ9e2F3syb7eoLAfTHWSzbW3qf9jgj4WT5GCdt1UWthztj2xxdd+4hcuz+Eu53KMu5Cf9wF2QR6aA9r1QI6KkMr/7FBTdNlz9j2AB1l84T5crr0S2JOVb6Dd7YD2FE1VsdK7vUJ8/yyJMKxsEEuyUazVaHLya9/1RBQ07qdjABOk3tkKIZ72IpADHbc6cu+vysjU5V4FecRNyRGijct9eO2LNQWgLUkoCtx6OJKN8XsuWDMbDd3glK8FQmgDjWCFuLBmNnqH7vvo2sMSBgcJoqqmFA9NN9n9fWPTswBZlkyi+9/8y2Z6x+aVHFS9dZXLJsyHvibFzO6fG9hxzHrvQpZCfF+ta4eZ3D2rXza7+0mnjy/Hu7WPBe3h4tje95l/GszrTvdXKE48TA7fAa5m/ZSZgl5qtnue453uOwdYbN8u9n/kW7p35buynhYpQZvXqqi2poYuUsI1lfi351Lq2icDLlXtzAlqKd6Xh4TqRj28fkqcxm9r/N75qFa4dUcOAdn1L9ufP97N5Gf+PT6KeAr4xpK3WAC+f/zOP/79U6U+zH4FGAsDBAwOVgwYs3bAja4eDtlfgbOz6eg7cdlr3LPpqs6S9gWby5wjJ73xzDZMCiPqixnIqtnqKeG4eM2/HEA37PTfuh+l9gB6N3c+IO/ajXQy2HAvQk1v7uBiNeOEEy+PBurOknQSd1nB1edZTfbD/avXbndpqWZ7qBJ3GJkY8Oamwxj5DadbNRTlUGbfXLwm7YxLB+1ugnmILvn3V+1qqKewWkbxr4coVTbBcrmSt3BGiOq+lswU3OHVV0+g7W2+raPYDaJ9z77zBKu6/9TBCJfE/O8vh1MvQ+r/ZtSjC79dYNGilOa7jF8JAon5HQKHufN+/sNSxSd8Aejc+czXGA1uAu/eFXvCbj9TtovDFrNJqoc+gPmJ4TwjLJ/T7hGVxzYnSfu5bAtpqUTlkKWBm7KONcg1LEiKsM1P3djvItmkLNZEND/T9aMSRrgVzObCTB/xVjKhWmkCL5XlqYb+42n7mV2XOPZK8hicRuE4He9peB0Pp+m4L5ljLLJoLMfjWhQY+oFLNVTroLBTPj/ZBsLVMHKkinc67hvepaHdw/usbShfUBr1H7o/Ybt7LJZQAbquRmKW5bsh4s3jslFyd6LoLvBsxMOsdVC0lboI93aTd5aiM8xKoaxX4G5yrVOQX1exUPktMwra99hemmYKm68o9xt9BwTP3tUaouYAux7qZyans4/VoVA0nfI0s2sV9SuPflKWI4mLImGSwG3NVD6iyoXXNfvfqM75D6AKzoZj4DQ4Bo55+KwCpoD6284RZqY7GXLT0KyCZo9oArAzBC7WVYpPLRSon/+WdaG7+PXf3yjjbes6cxIgIEM70cpRPZAOQndpqncR0IAFkNXJ9DdCXEbYCOMFb0QIMGUnaRtRLExuRHPSuRGPp9iNjCm5bGiCTdUOAUwmhp2OQS7LhrxlgQtVKpetQpRavs0yxXKtle8vVKTDEJhtlEp8mk0KZDvMakphaUGNqhhmqLWKqeXOHc1c1YpXZ60abkiqZfxlW6laIXcJIsTKJrrbXRWE1shXLRRZqYKSOh1RYxUPT9XBcZXKQCcNk41CdaGBVedpV7LNUJWq9Kpqu6hSi1PNhxKpML+XopGJqlUqQZor4w9Wx40ilTkvUnIwV6t5GIWKSf46OUhzy2i4yxU16tRkpRVa1rf7c26u7R25UGqQpUpTsIyjWr2ap9II27E+NT7R8twGpnqoquTF9ptUbyH0fJ8hsNpMMHwpxztyvWsTW3by2HvGQb5pl1zmyIkzl0XBrCuuusaVG/dFwypqBTS+MqfQdZu9530elnny4s2Hr6/NK3KDHy0dvRf8F4No1WppH1uiQrlDwvNtifSc4eXSXH8YNooSLUasb9Sq11Ac1BUPcSVAvIQSIVGSRsmatGjV7LA2H0ixItVqawxZa512nbp0eMV6G6R56bj0h4BRNd2I3N6ISCJTqDQ6gxkTtiELkGmSgFfr91lsjvjiAl8g33jPJ1IZJldoamnr6OrpC0m2jE1M5ST/Ml5aWdvY2tnPIobKz156hYhPRu4tpKNUjrhgABdNIJARjgxZAgQxntWHPhJiyv987BOf+sybJp12BoWNSOjsc+h1CiMR+uzA853vvU3JisJW2Y7512Gu3MjYxNTM3MIyrLEM6jdi2KgemZ4KbmVtY2tn7+Do5Ozi6ubu4enlHWPuWDAu1KLbvu3j6wfBCIrhBEnRSvu2kIfC4xmdPbpTdNd8XQc9J822zq9czHr5pa2wC61m0xSzLHe3mYbZm3A3a+n0xui2yLlT8nh53YzgC8fI+2R7Tib1T1MwVUl/xe/L0DKcEZVJP6B4YPZj6PdYCbYwF/+/1CpRUIZXJiOTxN9OiGprjOsbvTucX6dJA6L5+rmZUBbtc6cX5LQzoKA6K8ZQ57y1jGWlkoz460zSVxisNHGlyIKChoD9xvoOoYwwbOArgAKBBSBwKrAAYNGNj8aa9nnoLn32X+80w06DBSBwKrAAYClui/1zaKIy/EXbVnRecL/E+7N0/8oLa4M2zZjoRKzEpNs0UwJWWS1tctOw8upL5aZi4609cVXcnrhh2OIg9Vltn4x1Nb3GpBsT+g3vNtQn1WOxRfLWdJ8nYklwUv4uuzZgm48u3h89ckP2dxw12ZZjmM5I6Z1qBaNIR7Zkrjb2U13r/ULOCfdMFavMtm60bH7xH2mryh9EOyHHMiT/abpLuVTGQvOlSRiRMdjL5YoPMk1ntNUzlaa04Db3Eon++Ojov+oDLwUAAA==";

  // per le prove (e per l'online, più avanti): le regole senza grafica
  window.__balla = { pulisciR: pulisciR, eLaVeritaR: eLaVeritaR, vis: vis, pezziN: pezziN, moltiplica: moltiplica, chiSceglie: chiSceglie, treCategorie: treCategorie,
    CATEGORIE: CATEGORIE, finali: finali, scegliFinale: scegliFinale, notizieDi: notizieDi,
    norm: norm, eLaVerita: eLaVerita, preparaScelte: preparaScelte, calcola: calcola, calcolaOro: calcolaOro, pianoRivela: pianoRivela, pianoAiuti: pianoAiuti, casaSenza: casaSenza, pianoRound: pianoRound, riempi: riempi, pezzi: pezzi, pulisci: pulisci };
})();

