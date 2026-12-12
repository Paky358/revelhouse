// La smorfia napoletana tradizionale (folclore): per ogni numero [napoletano, italiano]. I doppi sensi della tradizione restano come nelle fonti.
// Fonti: https://www.napolike.it/il-significato-dei-numeri-della-smorfia-napoletana-dall1-al-50
//        https://www.napolike.it/il-significato-di-tutti-i-numeri-della-smorfia-napoletana-dal-51-al-90
//        https://it.wikipedia.org/wiki/Smorfia_napoletana  (voci e numeri)
//        https://en.cronachedellacampania.it/2025/12/tombola-napoletana-e-smorfia-i-numeri-piu-famosi-e-la-loro-storia/ (8, 32, 90)
// Le forme in napoletano sono quelle piu' diffuse sulle tombole tradizionali; le fonti web danno spesso solo l'italiano.
window.SG_TOMBOLA_SMORFIE = (window.SG_TOMBOLA_SMORFIE || []).concat([{
  id: "napoletana", nome: "Napoletana", icona: "🌋", vera: true,
  nota: "La smorfia della tombola napoletana, in napoletano con l'italiano sotto",
  n: [null,
    ["L'Italia", "L'Italia"],   // 1
    ["'A piccerella", "La bambina"],   // 2
    ["'A jatta", "La gatta"],   // 3
    ["'O puorco", "Il maiale"],   // 4
    ["'A mano", "La mano"],   // 5
    ["Chella che guarda 'nterra", "Quella che guarda per terra"],   // 6
    ["'O vasetto", "Il vasetto di creta"],   // 7
    ["'A Maronna", "La Madonna"],   // 8
    ["'A figliata", "La figliolanza"],   // 9
    ["'E fasule", "I fagioli"],   // 10
    ["'E suricille", "I topolini"],   // 11
    ["'O surdato", "Il soldato"],   // 12
    ["Sant'Antonio", "Sant'Antonio"],   // 13
    ["'O mbriaco", "L'ubriaco"],   // 14
    ["'O guaglione", "Il ragazzo"],   // 15
    ["'O culo", "Il sedere"],   // 16
    ["'A disgrazia", "La disgrazia"],   // 17
    ["'O sanghe", "Il sangue"],   // 18
    ["'A resata", "La risata"],   // 19
    ["'A festa", "La festa"],   // 20
    ["'A femmena annura", "La donna nuda"],   // 21
    ["'O pazzo", "Il pazzo"],   // 22
    ["'O scemo", "Lo scemo"],   // 23
    ["'E gguardie", "Le guardie"],   // 24
    ["Natale", "Il Natale"],   // 25
    ["Nanninella", "La piccola Anna"],   // 26
    ["'O cantero", "Il pitale"],   // 27
    ["'E zzizze", "Il seno"],   // 28
    ["'O pate d''e criature", "Il padre dei bambini"],   // 29
    ["'E palle d''o tenente", "Le palle del tenente"],   // 30
    ["'O padrone 'e casa", "Il padrone di casa"],   // 31
    ["'O capitone", "Il capitone"],   // 32
    ["Ll'anne 'e Cristo", "Gli anni di Cristo"],   // 33
    ["'A capa", "La testa"],   // 34
    ["L'aucelluzzo", "L'uccellino"],   // 35
    ["'E castagnelle", "Le nacchere"],   // 36
    ["'O monaco", "Il monaco"],   // 37
    ["'E mmazzate", "Le botte"],   // 38
    ["'A funa 'nganna", "La corda al collo"],   // 39
    ["'A paposcia", "L'ernia"],   // 40
    ["'O curtiello", "Il coltello"],   // 41
    ["'O ccafè", "Il caffè"],   // 42
    ["'A femmena 'ncopp''o balcone", "La donna sul balcone"],   // 43
    ["'E ccancelle", "Le cancellate (la prigione)"],   // 44
    ["'O vino buono", "Il vino buono"],   // 45
    ["'E denare", "I soldi"],   // 46
    ["'O muorto", "Il morto"],   // 47
    ["'O muorto che parla", "Il morto che parla"],   // 48
    ["'O piezzo 'e carne", "Il pezzo di carne"],   // 49
    ["'O ppane", "Il pane"],   // 50
    ["'O ciardino", "Il giardino"],   // 51
    ["'A mamma", "La mamma"],   // 52
    ["'O viecchio", "Il vecchio"],   // 53
    ["'O cappiello", "Il cappello"],   // 54
    ["'A museca", "La musica"],   // 55
    ["'A caruta", "La caduta"],   // 56
    ["'O scartellato", "Il gobbo"],   // 57
    ["'O paccotto", "Il pacco"],   // 58
    ["'E pile", "I peli"],   // 59
    ["Se lamenta", "Si lamenta"],   // 60
    ["'O cacciatore", "Il cacciatore"],   // 61
    ["'O muorto acciso", "Il morto ammazzato"],   // 62
    ["'A sposa", "La sposa"],   // 63
    ["'A sciammeria", "La marsina"],   // 64
    ["'O chianto", "Il pianto"],   // 65
    ["'E ddoje zetelle", "Le due zitelle"],   // 66
    ["'O totano int''a chitarra", "Il totano nella chitarra"],   // 67
    ["'A zuppa cotta", "La zuppa cotta"],   // 68
    ["Sott'e'ncoppa", "Sottosopra"],   // 69
    ["'O palazzo", "Il palazzo"],   // 70
    ["L'ommo 'e merda", "L'uomo di merda"],   // 71
    ["'A maraviglia", "La meraviglia"],   // 72
    ["'O spitale", "L'ospedale"],   // 73
    ["'A rotta", "La grotta"],   // 74
    ["Pullecenella", "Pulcinella"],   // 75
    ["'A funtana", "La fontana"],   // 76
    ["'E riavulille", "I diavoletti"],   // 77
    ["'A bella figliola", "La bella ragazza"],   // 78
    ["'O mariuolo", "Il ladro"],   // 79
    ["'A vocca", "La bocca"],   // 80
    ["'E sciure", "I fiori"],   // 81
    ["'A tavula 'mbandita", "La tavola imbandita"],   // 82
    ["'O maletiempo", "Il maltempo"],   // 83
    ["'A cchiesa", "La chiesa"],   // 84
    ["L'aneme 'o priatorio", "Le anime del purgatorio"],   // 85
    ["'A puteca", "La bottega"],   // 86
    ["'E perucchie", "I pidocchi"],   // 87
    ["'E casecavalle", "I caciocavalli"],   // 88
    ["'A vecchia", "La vecchia"],   // 89
    ["'A paura", "La paura"]   // 90
  ]
}]);

// Smorfia nostra «Per i bambini» per la Tombola (scritta da noi, senza doppi sensi): per ogni numero [significato, frase].
window.SG_TOMBOLA_SMORFIE = (window.SG_TOMBOLA_SMORFIE || []).concat([{
  id: "bambini", nome: "Per i bambini", icona: "🎄", vera: false,
  nota: "Scritta da noi: la smorfia senza doppi sensi, con le frasi di Natale",
  n: [null,
    ["L'Italia","Uno! Il numero perfetto per brindare con tutta la famiglia"],   // 1
    ["La bambina","Due! La più piccola di casa ha già il cartellone pieno"],   // 2
    ["La gatta","Miao! Chi ha lasciato il gatto sul panettone?"],   // 3
    ["Il maiale","Quattro, il maialino: oggi si mangia senza contare"],   // 4
    ["La mano","Cinque! Dammi il cinque, nonno, che ho quasi la cinquina"],   // 5
    ["Quella che guarda in terra","Sei: chi guarda giù cerca i fagioli sotto il tavolo"],   // 6
    ["Il vaso","Sette: il vaso di Natale è pieno di caramelle"],   // 7
    ["La Madonna","Otto! Una carezza buona per tutta la tavolata"],   // 8
    ["La figliolanza","Nove: figli, nipoti e cuginetti, che bella confusione!"],   // 9
    ["I fagioli","Dieci fagioli sul cartellone, e nemmeno uno da mangiare"],   // 10
    ["I topi","Squit! Undici topolini hanno rubato il torrone"],   // 11
    ["I soldati","Dodici soldatini in fila per il cenone: attenti!"],   // 12
    ["Sant'Antonio","Tredici: Sant'Antonio, trovami il numero che manca!"],   // 13
    ["L'allegro brindisi","Quattordici! Tin tin: aranciata per i piccoli e allegria"],   // 14
    ["Il ragazzo","Quindici, il ragazzo: ha già finito il suo pandoro"],   // 15
    ["Il didietro","Sedici! Restate seduti: la tombola è ancora lunga"],   // 16
    ["La sfortuna","Diciassette, che sfortuna… ma a tombola si ride lo stesso"],   // 17
    ["Il sangue","Diciotto: sangue freddo, siamo vicini alla cinquina!"],   // 18
    ["La risata","Diciannove! Ridete forte, che fa bene al panettone"],   // 19
    ["La festa","Venti: la festa è cominciata, suonate le campanelle!"],   // 20
    ["La bella donna","Ventuno: la nonna con il vestito delle feste"],   // 21
    ["Il pazzo","Ventidue: pazzi di gioia per il numero appena uscito"],   // 22
    ["Lo scemo","Ventitré, lo scemo: chi ha dimenticato la matita?"],   // 23
    ["Le guardie","Ventiquattro: alt! Tutti fermi, qualcuno ha la cinquina!"],   // 24
    ["Natale","Venticinque: auguri a tutti, buon Natale in famiglia!"],   // 25
    ["Nanninella","Ventisei: la zia canta la ninna nanna al nipotino"],   // 26
    ["Il vaso da notte","Ventisette: chi ha bevuto troppa aranciata?"],   // 27
    ["Il biberon","Ventotto: il più piccolo vuole il suo biberon di latte"],   // 28
    ["Il padre dei bambini","Ventinove: papà, adesso tocca a te fare le voci!"],   // 29
    ["Il tenente","Trenta! Il tenente ordina: tutti a controllare i cartelloni"],   // 30
    ["Il padrone di casa","Trentuno: il padrone di casa offre un altro giro di dolci"],   // 31
    ["Il capitone","Trentadue: il capitone è nel piatto, a Natale non scappa"],   // 32
    ["Gli anni di Cristo","Trentatré: un bel numero per chi sa aspettare"],   // 33
    ["La testa","Trentaquattro: testa alta, il prossimo numero è il tuo!"],   // 34
    ["L'uccellino","Cip cip! Trentacinque ha portato la cinquina?"],   // 35
    ["Le nacchere","Trentasei: tac tac, balliamo con le nacchere"],   // 36
    ["Il monaco","Trentasette: il monaco ha fatto il bis di pandoro"],   // 37
    ["Le botte","Trentotto: botti e scintille, ma solo di allegria!"],   // 38
    ["La corda","Trentanove: tira la corda e arrivano i regali"],   // 39
    ["La paranza","Quaranta: la barca dei pescatori porta il pesce del cenone"],   // 40
    ["Il coltello","Quarantuno: serve un coltello per il panettone"],   // 41
    ["Il caffè","Quarantadue: un caffè per i nonni, latte per i nipotini"],   // 42
    ["La donna al balcone","Quarantatré: la nonna saluta dal balcone gli ospiti"],   // 43
    ["Le carceri","Quarantaquattro: chi ha finito i dolci è in castigo!"],   // 44
    ["Il vino buono","Quarantacinque: brindisi dei grandi, aranciata dei piccoli!"],   // 45
    ["I denari","Quarantasei: i soldini del salvadanaio sono tutti vostri"],   // 46
    ["Il fantasma","Uuuh! Quarantasette: è il fantasma del cenone!"],   // 47
    ["Il morto che parla","Quarantotto: il fantasma parla… e chiede la cinquina!"],   // 48
    ["Il pezzo di carne","Quarantanove: un bel pezzo di arrosto per il nonno"],   // 49
    ["Il pane","Cinquanta: e il pane? Dategli un'altra fetta di salame"],   // 50
    ["Il giardino","Cinquantuno: l'abete in giardino è pieno di lucine"],   // 51
    ["La mamma","Cinquantadue: mamma ha cucinato tutto, applauso per lei!"],   // 52
    ["Il vecchio","Cinquantatré: il nonno barbuto, bianco come Babbo Natale"],   // 53
    ["Il cappello","Cinquantaquattro: il cappello di Babbo Natale è sul tavolo"],   // 54
    ["La musica","Cinquantacinque: cantiamo una canzone di Natale insieme!"],   // 55
    ["La caduta","Cinquantasei: oops, è caduto il pandoro! Lo mangiamo?"],   // 56
    ["Il portafortuna","Cinquantasette: il portafortuna di famiglia, tocchiamolo!"],   // 57
    ["Il pacco","Cinquantotto: un pacco con il fiocco rosso per voi"],   // 58
    ["I capelli","Cinquantanove: che capelli ha Nonno col cappello da elfo!"],   // 59
    ["Il lamento","Sessanta: uffa, non esce mai il mio numero!"],   // 60
    ["Il cacciatore","Sessantuno: il cacciatore va a caccia dell'ultimo torrone"],   // 61
    ["Il colpo di scena","Sessantadue: colpo di scena, qualcuno ha fatto ambo!"],   // 62
    ["La sposa","Sessantatré: la sposa con il velo di panna sul dolce"],   // 63
    ["La marsina","Sessantaquattro: lo zio con il frac, elegantissimo!"],   // 64
    ["Il pianto","Sessantacinque: piange di gioia chi ha vinto la cinquina"],   // 65
    ["Le due signorine","Sessantasei: le due cuginette fanno la danza delle renne"],   // 66
    ["Il totano","Sessantasette: il totano nuota nel piatto, che buono!"],   // 67
    ["La zuppa","Sessantotto: una bella zuppa calda contro il freddo"],   // 68
    ["Sottosopra","Sessantanove: tutta la casa sottosopra dopo i regali!"],   // 69
    ["Il palazzo","Settanta: il palazzo è illuminato a festa per Natale"],   // 70
    ["L'uomo di poco conto","Settantuno: nessuno è piccolo, a tombola vincono tutti"],   // 71
    ["La meraviglia","Settantadue: che meraviglia, il presepe è tutto acceso!"],   // 72
    ["L'ospedale","Settantatré: la tombola cura la noia meglio di un dottore"],   // 73
    ["La grotta","Settantaquattro: la grotta del presepe con Gesù Bambino"],   // 74
    ["Pulcinella","Settantacinque: Pulcinella ti fa ridere, che carnevale!"],   // 75
    ["La fontana","Settantasei: la fontana del presepe fa glu glu glu"],   // 76
    ["Le gambe","Settantasette: gambe sotto il tavolo, tutti a sedere!"],   // 77
    ["La bella ragazza","Settantotto: la bella ragazza porta il dolce in tavola"],   // 78
    ["Il ladro","Settantanove: chi ha rubato l'ultimo pezzo di torrone?"],   // 79
    ["La bocca","Ottanta: bocca aperta, che arriva un cucchiaino di crema!"],   // 80
    ["I fiori","Ottantuno: una bella stella di Natale per la nonna"],   // 81
    ["La tavola imbandita","Ottantadue: la tavola imbandita, che profumo di festa!"],   // 82
    ["Il maltempo","Ottantatré: fuori nevica, dentro si gioca al caldo"],   // 83
    ["La chiesa","Ottantaquattro: le campane suonano per la messa di Natale"],   // 84
    ["Le anime del purgatorio","Ottantacinque: una preghiera e poi una fetta di pandoro"],   // 85
    ["La bottega","Ottantasei: la bottega ha finito le candeline, che peccato!"],   // 86
    ["I pidocchi","Ottantasette: che prurito, speriamo non arrivi all'ambo!"],   // 87
    ["I caciocavalli","Ottantotto: due caciocavalli appesi per il cenone"],   // 88
    ["La vecchia","Ottantanove: la nonna ha ancora l'occhio da lince"],   // 89
    ["La paura","Novanta, la paura… di non fare tombola!"]   // 90
  ]
}]);

// Smorfia nostra «Calcio» per la Tombola (scritta da noi, niente persone vere né marchi): per ogni numero [significato, frase].
window.SG_TOMBOLA_SMORFIE = (window.SG_TOMBOLA_SMORFIE || []).concat([{
  id: "calcio", nome: "Calcio", icona: "⚽", vera: false,
  nota: "Scritta da noi: i ruoli e le cose del calcio",
  n: [null,
    ["Il portiere", "Uno: l'ultimo a toccarla, il primo a prenderle!"],   // 1
    ["Il terzino destro", "Due: sulla fascia corre come se avesse perso il bus!"],   // 2
    ["Il terzino sinistro", "Tre: a sinistra, dove nessuno vuole passare la palla!"],   // 3
    ["Il mediano", "Quattro: lavora per tutti, applausi per nessuno."],   // 4
    ["Lo stopper", "Cinque: di qui non si passa, nemmeno a Natale!"],   // 5
    ["Il libero", "Sei: libero da tutto, tranne che dal fiatone."],   // 6
    ["L'ala destra", "Sette: salta l'uomo e poi dimentica il cross."],   // 7
    ["La mezzala", "Otto: corre dappertutto, ma dov'è finito il pallone?"],   // 8
    ["Il centravanti", "Nove: se la butta dentro, il cenone lo offre lui!"],   // 9
    ["Il fantasista", "Dieci: un colpo di tacco e il divano applaude."],   // 10
    ["L'ala sinistra", "Undici: scatta a sinistra, rientra a fatica."],   // 11
    ["Il dodicesimo uomo", "Dodici: i tifosi cantano, il vicino bussa al muro."],   // 12
    ["Fare 13: la schedina perfetta", "Tredici: tutto giusto! Poi ti svegli..."],   // 13
    ["Il riscaldamento a bordo campo", "Quattordici: tocca a te, ma dove sono i parastinchi?"],   // 14
    ["I 15 minuti negli spogliatoi", "Quindici: tè caldo e discorso del mister. Quale?"],   // 15
    ["L'area di rigore", "Sedici: qui dentro ogni sgambetto è un dramma."],   // 16
    ["Il palo all'ultimo secondo", "Diciassette: che sfortuna, il palo ha detto no!"],   // 17
    ["L'esordio del ragazzino", "Diciotto: emozionato lui, in lacrime la nonna."],   // 18
    ["Il girone d'andata", "Diciannove: giornate di speranze, poi arriva gennaio."],   // 19
    ["Le squadre del campionato", "Venti: a settembre sono tutte campioni."],   // 20
    ["Il fischio d'inizio", "Ventuno: l'arbitro soffia, il panettone aspetta."],   // 21
    ["I giocatori in campo", "Ventidue in campo, mille allenatori sul divano."],   // 22
    ["Il cartellino giallo", "Ventitré: ammonito, e pure un po' offeso."],   // 23
    ["Il cartellino rosso", "Ventiquattro: doccia anticipata, senza discutere!"],   // 24
    ["La panchina", "Venticinque: si scalda, sogna, e poi resta lì."],   // 25
    ["Il calcio d'angolo", "Ventisei: tutti in area, nessuno sa chi marca chi."],   // 26
    ["La punizione dal limite", "Ventisette: la barriera chiude gli occhi e spera."],   // 27
    ["Il fuorigioco", "Ventotto: era in linea, anzi no, anzi forse."],   // 28
    ["Il rigore", "Ventinove: dal dischetto trema il cuore e pure il cenone."],   // 29
    ["La rovesciata", "Trenta: acrobazia da applauso, atterraggio da barella."],   // 30
    ["Il contropiede", "Trentuno: tutti avanti, poi tutti indietro di corsa!"],   // 31
    ["Il cross in area", "Trentadue: la palla vola, la testa non arriva."],   // 32
    ["Il dribbling", "Trentatré: dribbla tutti, anche i compagni."],   // 33
    ["Il passaggio filtrante", "Trentaquattro: un filo di palla, e il difensore dorme."],   // 34
    ["Il tiro da fuori", "Trentacinque: ci prova da lontano, palla in tribuna."],   // 35
    ["Il colpo di testa", "Trentasei: stacca altissimo e si becca il mal di testa."],   // 36
    ["Il tuffo del portiere", "Trentasette: vola come un angelo, atterra come un sacco."],   // 37
    ["Le giornate del campionato", "Trentotto: una dopo l'altra, senza mai riposare."],   // 38
    ["Il gol annullato", "Trentanove: urla di gioia e poi... tutto da rifare."],   // 39
    ["La moviola", "Quaranta: si riguarda tutto al rallentatore, pure la lite."],   // 40
    ["Il tunnel", "Quarantuno: palla tra le gambe, e l'altro cerca scuse."],   // 41
    ["Il pallone nuovo", "Quarantadue: lucido e bianco, durerà dieci minuti."],   // 42
    ["Il guanto del portiere", "Quarantatré: grande per le parate, non per i regali."],   // 43
    ["Il fischietto", "Quarantaquattro: un soffio e cambia la serata."],   // 44
    ["L'intervallo", "Quarantacinque: panino, bibita e analisi da esperti."],   // 45
    ["Il recupero", "Quarantasei: l'arbitro aggiunge minuti, i nervi li perdono."],   // 46
    ["La barriera", "Quarantasette: cinque uomini fermi che pregano."],   // 47
    ["Il fallo laterale", "Quarantotto: due mani, la testa e un po' di fantasia."],   // 48
    ["Il calcetto tra amici", "Quarantanove: calcetto leggero, il giorno dopo non cammini."],   // 49
    ["La partita dopo il cenone", "Cinquanta: pancia piena, gambe pesanti, morale alto."],   // 50
    ["Il campetto sotto casa", "Cinquantuno: porte fatte con due zaini, liti vere."],   // 51
    ["Le figurine", "Cinquantadue: ce l'ho, ce l'ho, mi manca!"],   // 52
    ["La sciarpa", "Cinquantatré: a dicembre fa pure comodo."],   // 53
    ["Lo stadio", "Cinquantaquattro: tanta gente, un solo grido."],   // 54
    ["Il coro della curva", "Cinquantacinque: stonati ma felicissimi."],   // 55
    ["La trasferta", "Cinquantasei: viaggio lungo, panino in tasca, voce persa."],   // 56
    ["Il derby", "Cinquantasette: in città nessuno si parla fino a lunedì."],   // 57
    ["Il capitano", "Cinquantotto: porta la fascia e le colpe di tutti."],   // 58
    ["L'allenatore", "Cinquantanove: in piedi per novanta minuti, urlando."],   // 59
    ["La formazione", "Sessanta: la scrive il mister, la corregge ogni cugino."],   // 60
    ["Il tabellino", "Sessantuno: chi ha segnato? Lo sa solo il nonno."],   // 61
    ["Il bar dello sport", "Sessantadue: lì le partite si vincono a parole."],   // 62
    ["La radiolina", "Sessantatré: all'orecchio dello zio durante il pranzo."],   // 63
    ["La radiocronaca", "Sessantaquattro: urla più forte del gol stesso."],   // 64
    ["La partita in TV", "Sessantacinque: il telecomando è sacro, nessuno lo tocca."],   // 65
    ["Il dopopartita", "Sessantasei: tutti allenatori, a partita finita."],   // 66
    ["L'autogol", "Sessantasette: gol bellissimo, peccato per la porta."],   // 67
    ["Il portiere in uscita", "Sessantotto: esce a farfalle e torna a mani vuote."],   // 68
    ["La doppietta", "Sessantanove: due gol, il primo fortuna, il secondo talento."],   // 69
    ["La tripletta", "Settanta: tre gol, e il pallone se lo porta a casa."],   // 70
    ["La rimonta", "Settantuno: sotto di due, poi il miracolo!"],   // 71
    ["I tempi supplementari", "Settantadue: non bastavano novanta minuti d'ansia."],   // 72
    ["I rigori finali", "Settantatré: lotteria crudele, cuore a mille."],   // 73
    ["La coppa", "Settantaquattro: brilla tanto, ma pesa ancora di più."],   // 74
    ["La premiazione", "Settantacinque: medaglie al collo e spumante in testa."],   // 75
    ["Il giro di campo", "Settantasei: applausi a tutti, anche al magazziniere."],   // 76
    ["Il calciomercato", "Settantasette: sogni d'estate e promesse mai mantenute."],   // 77
    ["Il contratto", "Settantotto: tanti zeri, poche parole."],   // 78
    ["Il ritiro", "Settantanove: pasta in bianco e tanta noia."],   // 79
    ["La maglia", "Ottanta: sudata, stropicciata, mai lavata prima di vincere."],   // 80
    ["Gli scarpini", "Ottantuno: coi tacchetti, ma in salotto no!"],   // 81
    ["I parastinchi", "Ottantadue: piccoli scudi contro i calci cattivi."],   // 82
    ["La borsa dello sport", "Ottantatré: dentro c'è di tutto, tranne il calzino."],   // 83
    ["L'allenamento", "Ottantaquattro: corri, scatta, e poi giro al bar."],   // 84
    ["Il massaggiatore", "Ottantacinque: spruzza il ghiaccio e guarisce tutto, quasi."],   // 85
    ["La barella", "Ottantasei: entra di corsa, esce con calma teatrale."],   // 86
    ["La simulazione", "Ottantasette: cade da solo e chiede il rigore."],   // 87
    ["Il doppio fischio", "Ottantotto: due fischi, e tutti a casa a tavola."],   // 88
    ["La notte prima della partita", "Ottantanove: non dorme nessuno, nemmeno il pallone."],   // 89
    ["Il novantesimo", "Novanta: fischio finale, chi ha fatto tombola?"]   // 90
  ]
}]);

// Smorfia nostra «Film e TV» per la Tombola (scritta da noi, niente persone vere né marchi): per ogni numero [significato, frase].
window.SG_TOMBOLA_SMORFIE = (window.SG_TOMBOLA_SMORFIE || []).concat([{
  id: "film", nome: "Film e TV", icona: "🎬", vera: false,
  nota: "Scritta da noi: le cose del cinema e della televisione",
  n: [null,
    ["Il ciak", "Uno: azione! E il gatto entra in scena."],   // 1
    ["I popcorn", "Due: tutti li vogliono, nessuno li ha comprati."],   // 2
    ["La trilogia", "Tre: il primo è bello, il secondo si discute."],   // 3
    ["Il telecomando", "Quattro: chi lo tiene comanda la serata."],   // 4
    ["La pubblicità", "Cinque: si interrompe proprio sul più bello."],   // 5
    ["Il cinepanettone", "Sei: il genere che a Natale nessuno ammette di guardare."],   // 6
    ["Il sequel", "Sette: se il primo funziona, ne arrivano altri sette."],   // 7
    ["Il finale a sorpresa", "Otto: l'assassino era... il maggiordomo? Mai!"],   // 8
    ["I titoli di coda", "Nove: tutti se ne vanno, lui legge pure i nomi."],   // 9
    ["La maratona di Natale", "Dieci: pigiama, plaid e nessuna voglia di alzarsi."],   // 10
    ["Il cartone animato", "Undici: lo guardano i bambini, ridono i nonni."],   // 11
    ["Il telegiornale", "Dodici: notizie e brontolii del nonno."],   // 12
    ["La sigla", "Tredici: la canticchi anche se non vuoi."],   // 13
    ["Il divano", "Quattordici: il posto migliore ha già un padrone."],   // 14
    ["La replica", "Quindici: l'hai già visto, ma lo guardi lo stesso."],   // 15
    ["Il bianco e nero", "Sedici: più elegante, meno colori."],   // 16
    ["Il doppiaggio", "Diciassette: la voce non c'entra niente con la faccia."],   // 17
    ["I sottotitoli", "Diciotto: leggi veloce, o ti perdi il bacio."],   // 18
    ["Il trailer", "Diciannove: ti fa vedere tutto, e poi ci vai lo stesso."],   // 19
    ["Il cinema sotto casa", "Venti: poltrone rosse e mille ricordi."],   // 20
    ["Il bacio finale", "Ventuno: musica a palla e lacrime del cugino."],   // 21
    ["Il lieto fine", "Ventidue: tutti felici, anche il cane."],   // 22
    ["Il cattivo", "Ventitré: ride forte, sempre da solo."],   // 23
    ["I fotogrammi al secondo", "Ventiquattro: un attimo e passano, come le feste."],   // 24
    ["Il film di Natale", "Venticinque: il 25 c'è sempre qualcosa da guardare!"],   // 25
    ["La colonna sonora", "Ventisei: la musica che fa piangere al momento giusto."],   // 26
    ["La scena d'azione", "Ventisette: esplode tutto, lui non si spettina."],   // 27
    ["L'inseguimento in auto", "Ventotto: sgommate, salti e zero multe."],   // 28
    ["La commedia", "Ventinove: ridi da solo, poi ridi con gli altri."],   // 29
    ["Il film d'animazione", "Trenta: disegnato a mano, amato da tutti."],   // 30
    ["La sala buia", "Trentuno: silenzio, ma il vicino scarta una caramella."],   // 31
    ["Il biglietto", "Trentadue: strappato all'ingresso, conservato per sempre."],   // 32
    ["La serie a puntate", "Trentatré: «Ancora una puntata» e sono le tre."],   // 33
    ["La stagione finale", "Trentaquattro: dicono che sia l'ultima, mai fidarsi."],   // 34
    ["Il colpo di scena", "Trentacinque: nessuno l'aveva capito, tranne la zia."],   // 35
    ["La scena tagliata", "Trentasei: girata con cura e finita nel cestino."],   // 36
    ["Gli errori sul set", "Trentasette: la scena più bella è quella sbagliata."],   // 37
    ["La sceneggiatura", "Trentotto: tante pagine, una sola battuta ricordata."],   // 38
    ["La comparsa", "Trentanove: passa sullo sfondo, famosa in famiglia."],   // 39
    ["La regia", "Quaranta: urla «Stop!», e nessuno ascolta."],   // 40
    ["Il set", "Quarantuno: dietro la porta del castello c'è un muro."],   // 41
    ["Gli effetti speciali", "Quarantadue: nel mostro c'è un omino in tuta."],   // 42
    ["La scena sotto la pioggia", "Quarantatré: bagnato lui, capelli sempre perfetti."],   // 43
    ["Il film d'amore", "Quarantaquattro: lui parte, lei corre in aeroporto."],   // 44
    ["Il film di paura", "Quarantacinque: non andare in cantina! Ci va sempre."],   // 45
    ["Il film giallo", "Quarantasei: tutti sospetti, tranne chi lo è davvero."],   // 46
    ["Il western", "Quarantasette: cappelli, polvere e sguardi lunghi."],   // 47
    ["Il film di fantascienza", "Quarantotto: astronavi che fanno rumore nel vuoto."],   // 48
    ["Il documentario sugli animali", "Quarantanove: «Il leone osserva» e il nonno dorme."],   // 49
    ["Il quiz serale", "Cinquanta: la risposta la sa l'intero divano."],   // 50
    ["Il talent show", "Cinquantuno: urla, lacrime e un giudice commosso."],   // 51
    ["Il varietà del sabato", "Cinquantadue: ospiti, balletti e applausi a comando."],   // 52
    ["Il conduttore", "Cinquantatré: sorride sempre, anche con la febbre."],   // 53
    ["La soap opera", "Cinquantaquattro: tradimenti ogni giorno, mai una pausa."],   // 54
    ["La telenovela", "Cinquantacinque: «Sei mio fratello!» e lei sviene."],   // 55
    ["Le previsioni del tempo", "Cinquantasei: «Domani nevica» e il sole splende."],   // 56
    ["Il canale per bambini", "Cinquantasette: la mattina presto è tutto loro."],   // 57
    ["Lo spot natalizio", "Cinquantotto: ti fa piangere per vendere un panettone."],   // 58
    ["Lo schermo gigante", "Cinquantanove: più grande della parete, meno della pancia."],   // 59
    ["La puntata da un'ora", "Sessanta: un'ora, ma con la pausa per mangiare."],   // 60
    ["La pausa", "Sessantuno: stop al film, avanti il torrone."],   // 61
    ["Il pisolino davanti al film", "Sessantadue: parte la trama, parte il russare."],   // 62
    ["Il cartone del sabato mattina", "Sessantatré: pigiama, cereali e nessun pensiero."],   // 63
    ["Il supereroe", "Sessantaquattro: salva il mondo ma arriva tardi a cena."],   // 64
    ["La principessa", "Sessantacinque: aspetta il principe, ma fa da sola."],   // 65
    ["Il drago", "Sessantasei: sputa fuoco e si scotta il naso."],   // 66
    ["Il pirata", "Sessantasette: la benda è finta, il tesoro anche."],   // 67
    ["Il robot", "Sessantotto: batte tutti a scacchi, ma non sa ridere."],   // 68
    ["L'alieno", "Sessantanove: arriva dallo spazio e chiede dov'è il bagno."],   // 69
    ["Il mostro sotto il letto", "Settanta: ha più paura lui di te."],   // 70
    ["Il fantasma", "Settantuno: fa «Buu!» ma inciampa nel lenzuolo."],   // 71
    ["La mappa del tesoro", "Settantadue: la X c'è, ma la mappa è al contrario."],   // 72
    ["L'investigatore", "Settantatré: cappotto, lente e un caso a ogni cena."],   // 73
    ["Il ladro gentiluomo", "Settantaquattro: ruba con stile e lascia il biglietto."],   // 74
    ["Il duello", "Settantacinque: dieci passi, voltarsi... tombola!"],   // 75
    ["Il viaggio nel tempo", "Settantasei: torna indietro, ma dimentica le chiavi."],   // 76
    ["L'isola deserta", "Settantasette: una palma, un telefono, zero campo."],   // 77
    ["Il ballo", "Settantotto: abito lungo e un piede pestato."],   // 78
    ["Il musical", "Settantanove: parlano, poi d'improvviso cantano tutti."],   // 79
    ["Il karaoke", "Ottanta: stonati e fieri, il microfono non si molla."],   // 80
    ["La foto di gruppo", "Ottantuno: qualcuno ha sempre gli occhi chiusi."],   // 81
    ["La videocassetta", "Ottantadue: riavvolgi prima di restituirla!"],   // 82
    ["Il vecchio proiettore", "Ottantatré: un lenzuolo bianco e la famiglia incantata."],   // 83
    ["I film di una volta", "Ottantaquattro: «Ai miei tempi si piangeva di più»."],   // 84
    ["Il video del matrimonio", "Ottantacinque: tre ore, e lo zio balla in primo piano."],   // 85
    ["Il telefonino in sala", "Ottantasei: squilla nel momento più silenzioso."],   // 86
    ["Lo spoiler", "Ottantasette: te lo dice il cugino col sorriso."],   // 87
    ["La fila alla cassa", "Ottantotto: due code, e scegli sempre la più lenta."],   // 88
    ["Il finale aperto", "Ottantanove: finisce lì, e si litiga fino a mezzanotte."],   // 89
    ["Il film di novanta minuti", "Novanta: un'ora e mezza, giusto il tempo del dolce."]   // 90
  ]
}]);

// 🎙️ La voce del nonno per il cartellone della Tombola: la scrive D:/SG-tombola-prove/voce/importa.mjs dal file che manda lo strumento «🎙️ Voce della Tombola».
// Finché è null il cartellone usa la voce del telefono, come prima.
window.SG_TOMBOLA_NONNO = null;

/* =========================================================
   🎙️ LA VOCE DELLA TOMBOLA (5 dic 2026, il proprietario tramite il Cervello: «preparami la scheda di ogni numero, visto in grande,
   sennò nonno si lamenta, e sotto abbastanza in grande e comodo da leggere che smorfia è quel numero, e sotto i tasti registra, rifai…»).
   Solo IL PAPPONE (dal profilo, come le facce dei calciatori, o dal cartellone). Una scheda per numero (1-90) più i 6 premi:
   - il numero enorme, sotto il modo di dire in napoletano grande e l'italiano più piccolo;
   - 🔴 Registra → il nonno dice il numero → «➡️ Ora il modo di dire» → lo dice → «⏹ Fatto». Numero e modo di dire si salvano
     SEPARATI (n12, d12): con le altre smorfie, o «Niente», il cartellone fa sentire solo il numero. I premi (p-ambo…) un pezzo solo;
   - a ogni salvataggio: via i silenzi all'inizio e alla fine, volume uguale per tutti (−19 dB), 22.050 Hz mono; si risente subito;
     «↻ Rifai» butta quella e ricomincia;
   - le voci restano SUL TELEFONO (IndexedDB «sg-tombola-voce»): il cartellone di questo telefono le usa subito;
     «📤 Manda al computer» fa UN file .wav con tutte (e l'elenco dentro, nel pezzo «sgvt»): su WhatsApp a sé stessi o su Drive.
     Sul PC D:/SG-tombola-prove/voce/importa.mjs lo trasforma nei file del sito (suoni/tombola/nonno/*.mp3 + data/tombola-nonno.js).
   Il microfono resta aperto finché lo strumento è aperto (su iPhone chiederlo a ogni numero lo farebbe richiedere ogni volta),
   si chiude uscendo o dopo 2 minuti senza registrare. Niente Firebase: niente da cambiare nelle regole.
   ========================================================= */
(function () {
  "use strict";

  var SR = 22050;                 // le voci si salvano a 22.050 Hz, mono, 16 bit
  var PROVA = window.__TV_PROVA || {};   // (solo per le prove: db = un cassetto suo, sempre = anche senza IL PAPPONE, scarica, ultima)
  var DBN = PROVA.db || "sg-tombola-voce", ST = "clip";
  var K_MANDATO = "sg-tombola-voce-mandato";
  var PRE = 0.35;                 // secondi tenuti da prima del tocco su «Registra» (se il nonno parte un attimo prima)
  var MAX_REC = 20;               // dopo 20 s la registrazione si chiude da sola
  var CHIUDI_MIC = 120000;        // il microfono si chiude dopo 2 minuti senza registrare
  var LIV = -19;                  // il volume di tutte le voci (dB, sulla parte parlata)
  var PREMI = [["ambo", "Ambo!"], ["terno", "Terno!"], ["quaterna", "Quaterna!"], ["cinquina", "Cinquina!"], ["tombola", "Tombola!"], ["tombolino", "Tombolino!"]];

  function puo() { try { return !!(window.SGCuore && SGCuore.eProprietario && SGCuore.eProprietario()) || !!PROVA.sempre; } catch (e) { return false; } }
  function dueC(n) { return n < 10 ? "0" + n : String(n); }
  function leggiL(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } }
  function scriviL(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function vibra(p) { try { if (navigator.vibrate) navigator.vibrate(p || 25); } catch (e) {} }
  function nd(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
  function sec(x) { return (Math.round(x * 10) / 10).toFixed(1).replace(".", ",") + " s"; }

  // ---------------------------------------------------------
  //  LE SCHEDE: 1-90 e i premi. k = "n12" (il numero), "d12" (il modo di dire), "p-ambo"
  // ---------------------------------------------------------
  function napoletana() { var l = window.SG_TOMBOLA_SMORFIE || []; for (var i = 0; i < l.length; i++) if (l[i] && l[i].id === "napoletana") return l[i]; return null; }
  var SCHEDE = (function () { var l = []; for (var n = 1; n <= 90; n++) l.push({ n: n }); PREMI.forEach(function (p) { l.push({ p: p[0], t: p[1] }); }); return l; })();
  function chiaviDi(s) { return s.p ? ["p-" + s.p] : ["n" + dueC(s.n), "d" + dueC(s.n)]; }
  function detto(n) { var c = napoletana(), e = c && c.n[n]; return e ? { nap: e[0], ita: e[1] } : { nap: "", ita: "" }; }

  // ---------------------------------------------------------
  //  IL CASSETTO SUL TELEFONO (IndexedDB): { pcm: ArrayBuffer Int16, sr, t, ms }
  // ---------------------------------------------------------
  var dbP = null, INDICE = null, indiceP = null, ROTTO = false;   // ROTTO: qui il cassetto non si apre (navigazione privata…)
  function db() {
    if (dbP) return dbP;
    var mio = dbP = new Promise(function (ok, ko) {
      if (!window.indexedDB) return ko(new Error("noidb"));
      var r = indexedDB.open(DBN, 1);
      r.onupgradeneeded = function () { if (!r.result.objectStoreNames.contains(ST)) r.result.createObjectStore(ST); };
      r.onsuccess = function () { var d = r.result; d.onclose = d.onversionchange = function () { try { d.close(); } catch (e) {} if (dbP === mio) dbP = null; }; ok(d); };
      r.onerror = function () { dbP = null; ko(r.error); };
      r.onblocked = function () { dbP = null; ko(new Error("bloccato")); };
    });
    return dbP;
  }
  function tx(modo, fn, ancora) {   // (se la connessione si è chiusa da sola, iPhone dopo il secondo piano: si riapre e si riprova una volta)
    return db().then(function (d) {
      return new Promise(function (ok, ko) {
        var t = d.transaction(ST, modo), r = fn(t.objectStore(ST));
        t.oncomplete = function () { ok(r ? r.result : undefined); };
        t.onerror = t.onabort = function () { ko(t.error || new Error("idb")); };
      });
    }).catch(function (e) {
      if (ancora || (e && e.name === "QuotaExceededError")) throw e;
      dbP = null; return tx(modo, fn, true);
    });
  }
  function leggiClip(k) { return tx("readonly", function (s) { return s.get(k); }); }
  var K_VER = "sg-tombola-voce-ver";
  function versione() { return +(leggiL(K_VER) || 0); }
  function scriviClip(k, v) { return tx("readwrite", function (s) { return s.put(v, k); }).then(function () { if (INDICE) INDICE[k] = 1; scriviL(K_VER, versione() + 1); cambiato(); }); }
  function togliClip(k) { return tx("readwrite", function (s) { return s.delete(k); }).then(function () { if (INDICE && INDICE[k]) { delete INDICE[k]; scriviL(K_VER, versione() + 1); } cambiato(); }); }
  // l'elenco delle voci che ci sono: { k: ora } (una volta, poi si tiene aggiornato)
  function indice() {
    if (INDICE) return Promise.resolve(INDICE);
    if (indiceP) return indiceP;
    indiceP = tx("readonly", function (s) { return s.getAllKeys(); }).then(function (l) {
      INDICE = {}; (l || []).forEach(function (k) { INDICE[k] = 1; }); indiceP = null; ROTTO = false; return INDICE;
    }).catch(function () { indiceP = null; ROTTO = true; INDICE = {}; return INDICE; });
    return indiceP;
  }
  var ascoltatori = [];
  function cambiato() { ascoltatori.forEach(function (f) { try { f(); } catch (e) {} }); }
  function fatta(s) { return !!INDICE && !!INDICE[chiaviDi(s)[0]]; }   // (fatta = c'è il numero; il modo di dire può mancare: si dice)
  function quanteFatte() {
    var n = 0, p = 0; SCHEDE.forEach(function (s) { if (fatta(s)) { if (s.p) p++; else n++; } }); return { n: n, p: p };
  }
  // la voce come AudioBuffer (la usa anche il cartellone di questo telefono)
  function bufferDi(c, k) {
    return leggiClip(k).then(function (v) {
      if (!v || !v.pcm) return null;
      var i16 = new Int16Array(v.pcm), b = c.createBuffer(1, Math.max(1, i16.length), v.sr || SR), d = b.getChannelData(0);
      for (var i = 0; i < i16.length; i++) d[i] = i16[i] / 32768;
      return b;
    }).catch(function () { return null; });
  }

  // ---------------------------------------------------------
  //  IL MICROFONO: un contesto audio suo, AudioWorklet (se no ScriptProcessor), pezzi da 2.048 campioni
  // ---------------------------------------------------------
  var MIC = null;   // { ctx, stream, src, nodo, zero, pronto (promessa), sr, pre: [Float32Array], preN, su: fn(chunk) }
  var WORKLET = "class C extends AudioWorkletProcessor{constructor(){super();this.b=new Float32Array(2048);this.n=0;}" +
    "process(i){var x=i[0]&&i[0][0];if(x){for(var k=0;k<x.length;k++){this.b[this.n++]=x[k];if(this.n===2048){this.port.postMessage(this.b,[this.b.buffer]);this.b=new Float32Array(2048);this.n=0;}}}return true;}}" +
    "registerProcessor('sg-cattura',C);";
  function ctxNuovo() {
    var AC = window.AudioContext || window.webkitAudioContext; if (!AC) return null;
    try { return new AC(); } catch (e) { return null; }
  }
  // va chiamata DENTRO il tocco (iPhone: il contesto si sveglia solo lì)
  function apriMic() {
    if (MIC && MIC.stream && MIC.stream.getTracks().some(function (t) { return t.readyState === "ended"; })) chiudiMic();   // (una telefonata, le cuffie…: si riapre)
    if (MIC && MIC.pronto) { try { if (MIC.ctx.state !== "running") MIC.ctx.resume(); } catch (e) {} return MIC.pronto; }
    var ctx = ctxNuovo();
    if (!ctx) return Promise.reject(new Error("noaudio"));
    try { ctx.resume(); } catch (e) {}
    var M = MIC = { ctx: ctx, sr: ctx.sampleRate, pre: [], preN: 0, su: null };
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) { M.pronto = Promise.reject(new Error("nomic")); chiudiMic(); return Promise.reject(new Error("nomic")); }
    M.pronto = navigator.mediaDevices.getUserMedia({ audio: { channelCount: 1, echoCancellation: false, noiseSuppression: true, autoGainControl: false } }).then(function (stream) {
      if (MIC !== M) { stream.getTracks().forEach(function (t) { t.stop(); }); throw new Error("chiuso"); }
      M.stream = stream;
      try { if (ctx.state !== "running") ctx.resume(); } catch (e) {}   // (iPhone: dopo la finestra del permesso il contesto può essere fermo)
      function arriva(x) {
        M.pre.push(x); M.preN += x.length;
        while (M.pre.length > 1 && M.preN - M.pre[0].length >= PRE * M.sr) M.preN -= M.pre.shift().length;
        if (M.su) M.su(x);
      }
      // (solo per le prove: il computer delle prove non ha l'audio acceso, i pezzi li manda la prova)
      if (PROVA.cattura) { M.fermaProva = PROVA.cattura(M.sr, arriva); return M; }
      M.src = ctx.createMediaStreamSource(stream);
      M.zero = ctx.createGain(); M.zero.gain.value = 0; M.zero.connect(ctx.destination);
      function conProcessor() {
        var p = ctx.createScriptProcessor(2048, 1, 1);
        p.onaudioprocess = function (e) { arriva(new Float32Array(e.inputBuffer.getChannelData(0))); };
        M.src.connect(p); p.connect(M.zero); M.nodo = p;
      }
      if (ctx.audioWorklet && window.AudioWorkletNode && !PROVA.senzaWorklet) {
        var url = URL.createObjectURL(new Blob([WORKLET], { type: "application/javascript" }));
        return ctx.audioWorklet.addModule(url).then(function () {
          var w = new AudioWorkletNode(ctx, "sg-cattura", { numberOfInputs: 1, numberOfOutputs: 1, outputChannelCount: [1] });
          w.port.onmessage = function (e) { arriva(e.data); };
          M.src.connect(w); w.connect(M.zero); M.nodo = w;
        }).catch(function () { conProcessor(); }).then(function () { try { URL.revokeObjectURL(url); } catch (e) {} return M; });
      }
      conProcessor(); return M;
    });
    M.pronto.catch(function () { if (MIC === M) chiudiMic(); });
    return M.pronto;
  }
  function chiudiMic() {
    var M = MIC; MIC = null; if (!M) return;
    try { if (M.fermaProva) M.fermaProva(); } catch (e) {}
    try { if (M.nodo) { if (M.nodo.port) M.nodo.port.onmessage = null; M.nodo.disconnect(); } } catch (e) {}
    try { if (M.src) M.src.disconnect(); } catch (e) {}
    try { if (M.stream) M.stream.getTracks().forEach(function (t) { t.stop(); }); } catch (e) {}
    try { M.ctx.close(); } catch (e) {}
    // iPhone: dopo il microfono il suono torna «normale» (se il telefono lo sa fare)
    try { if (navigator.audioSession) navigator.audioSession.type = "auto"; } catch (e) {}
  }

  // ---------------------------------------------------------
  //  LA PULIZIA: 22.050 Hz, via i rimbombi, via i silenzi, volume uguale
  // ---------------------------------------------------------
  function ricampiona(x, da) {   // filtro «sinc» con finestra di Blackman (taglia sopra i 9.900 Hz)
    if (Math.abs(da - SR) < 1) return Float32Array.from(x);
    var r = da / SR, n = Math.floor(x.length / r), y = new Float32Array(n);
    var fc = Math.min(1, SR / da) * 0.9, H = Math.ceil(16 / fc);
    for (var j = 0; j < n; j++) {
      var t = j * r, i0 = Math.floor(t), s = 0, w = 0;
      for (var i = i0 - H + 1; i <= i0 + H; i++) {
        if (i < 0 || i >= x.length) continue;
        var u = t - i, a = Math.PI * fc * u, h = u === 0 ? 1 : Math.sin(a) / a;
        var z = (u / H + 1) / 2; if (z <= 0 || z >= 1) continue;
        h *= 0.42 - 0.5 * Math.cos(2 * Math.PI * z) + 0.08 * Math.cos(4 * Math.PI * z);
        s += x[i] * h; w += h;
      }
      y[j] = w ? s / w : 0;
    }
    return y;
  }
  function passaAlto(y) {   // 70 Hz (i colpi sul tavolo, il ronzio)
    var f = 70 / SR, w0 = 2 * Math.PI * f, al = Math.sin(w0) / (2 * Math.SQRT1_2), cw = Math.cos(w0);
    var b0 = (1 + cw) / 2, b1 = -(1 + cw), b2 = (1 + cw) / 2, a0 = 1 + al, a1 = -2 * cw, a2 = 1 - al;
    b0 /= a0; b1 /= a0; b2 /= a0; a1 /= a0; a2 /= a0;
    var x1 = 0, x2 = 0, y1 = 0, y2 = 0;
    for (var i = 0; i < y.length; i++) { var x0 = y[i], o = b0 * x0 + b1 * x1 + b2 * x2 - a1 * y1 - a2 * y2; x2 = x1; x1 = x0; y2 = y1; y1 = o; y[i] = o; }
    return y;
  }
  // il ricampionamento del telefono (veloce, fatto dal browser); se non c'è, quello qui sopra
  function ricampionaNativo(x, da) {
    if (Math.abs(da - SR) < 1) return Promise.resolve(Float32Array.from(x));
    try {
      var OAC = window.OfflineAudioContext || window.webkitOfflineAudioContext;
      var oc = new OAC(1, Math.max(1, Math.ceil(x.length * SR / da)), SR), b = oc.createBuffer(1, x.length, da);
      b.getChannelData(0).set(x);
      var s = oc.createBufferSource(); s.buffer = b; s.connect(oc.destination); s.start(0);
      return new Promise(function (ok) {
        oc.oncomplete = function (e) { ok(e.renderedBuffer.getChannelData(0).slice(0)); };
        var p = oc.startRendering(); if (p && p.catch) p.catch(function () { ok(ricampiona(x, da)); });
      });
    } catch (e) { return Promise.resolve(ricampiona(x, da)); }
  }
  var FR = 220;   // un «quadretto» = 10 ms a 22.050 Hz
  function energie(y) { var n = Math.floor(y.length / FR), e = new Float32Array(n); for (var k = 0; k < n; k++) { var s = 0; for (var i = k * FR; i < (k + 1) * FR; i++) s += y[i] * y[i]; e[k] = 10 * Math.log10(s / FR + 1e-12); } return e; }
  // thr: la voce; basso: le consonanti deboli (s, f) attaccate alla voce
  function soglia(e) {
    var l = Array.prototype.slice.call(e).sort(function (a, b) { return a - b; });
    var fondo = l.length ? l[Math.floor(l.length * 0.1)] : -90, alto = l.length ? l[Math.floor(l.length * 0.97)] : -90;
    return { fondo: fondo, alto: alto, thr: Math.max(fondo + 10, Math.min(alto - 22, fondo + 18), alto - 30, -58), basso: Math.max(fondo + 7, alto - 40) };
  }
  // le «isole» di voce tra a e b (quadretti sopra la soglia; un buco sotto 0,12 s non le divide)
  function isole(e, thr, a, b) {
    var l = [], k = a;
    while (k < b) {
      if (e[k] > thr) {
        var j = k, pk = e[k]; while (j < b && e[j] > thr) { if (e[j] > pk) pk = e[j]; j++; }
        var u = l[l.length - 1];
        if (u && k - u.b < 12) { u.b = j; if (pk > u.pk) u.pk = pk; } else l.push({ a: k, b: j, pk: pk });
        k = j;
      } else k++;
    }
    return l.filter(function (i) { return i.b - i.a >= 4; });   // (almeno 40 ms)
  }
  // il parlato tra a e b: via le isole staccate ai bordi che non sono voce (il tocco sullo schermo: corto; un respiro, un colpo
  // lontano: debole), poi si allarga finché resta sopra la soglia bassa (le s e le f deboli), al massimo 0,2 s per parte
  function bordi(e, so, a, b) {
    var l = isole(e, so.thr, a, b); if (!l.length) return null;
    var pk = -200; l.forEach(function (i) { if (i.pk > pk) pk = i.pk; });
    function via(i, buco) { return (i.b - i.a < 10 && buco >= 25) || (i.pk < pk - 18 && buco >= 15); }
    while (l.length > 1 && via(l[0], l[1].a - l[0].b)) l.shift();
    while (l.length > 1 && via(l[l.length - 1], l[l.length - 1].a - l[l.length - 2].b)) l.pop();
    var ini = l[0].a, fin = l[l.length - 1].b - 1, n;
    for (n = 0; n < 20 && ini - 1 >= a && e[ini - 1] > so.basso; n++) ini--;
    for (n = 0; n < 20 && fin + 1 < b && e[fin + 1] > so.basso; n++) fin++;
    return { ini: ini, fin: fin };
  }
  // il punto dove tagliare tra numero e modo di dire: la pausa più lunga vicino al tocco (il tocco arriva un po' dopo),
  // cercata solo dopo l'inizio della voce (da): il silenzio prima del numero non conta
  function taglioVicino(e, thr, t, da, a) {
    var lo = Math.max(da, t - 110), hi = Math.min(a, t + 25), best = null, k = lo;
    while (k < hi) {
      if (e[k] <= thr) { var j = k; while (j < hi && e[j] <= thr) j++; var len = j - k, m = Math.round((k + j) / 2); if (!best || len > best.len || (len === best.len && Math.abs(m - t) < Math.abs(best.m - t))) best = { len: len, m: m }; k = j; }
      else k++;
    }
    if (best && best.len >= 6) return best.m;
    var mi = Math.max(da, Math.min(a - 1, t)), lo2 = Math.max(da, t - 15), hi2 = Math.min(a - 1, t + 15);
    for (k = lo2; k <= hi2; k++) if (e[k] < e[mi]) mi = k;
    return mi;
  }
  // senza il tocco in mezzo: la pausa più lunga dentro il parlato (almeno 0,2 s)
  function taglioDaSolo(e, thr, b) {
    var best = null, k = b.ini;
    while (k <= b.fin) {
      if (e[k] <= thr) { var j = k; while (j <= b.fin && e[j] <= thr) j++; if (j - k >= 20 && (!best || j - k > best.len)) best = { len: j - k, m: Math.round((k + j) / 2) }; k = j; }
      else k++;
    }
    return best ? best.m : -1;
  }
  function pezzo(y, e, so, a, b) {   // [a, b) in quadretti → il pezzo pulito (Int16) o null se non c'è voce
    var bb = bordi(e, so, a, b); if (!bb) return null;
    var s0 = Math.max(a * FR, bb.ini * FR - Math.round(0.08 * SR)), s1 = Math.min(b * FR, (bb.fin + 1) * FR + Math.round(0.15 * SR));
    var x = y.slice(s0, s1);
    // il volume: la parte parlata a LIV dB (al massimo +30 dB), poi un limitatore morbido sopra 0,7
    var s = 0, n = 0;
    for (var k = bb.ini; k <= bb.fin; k++) if (e[k] > so.thr) { for (var i = k * FR; i < (k + 1) * FR && i < y.length; i++) { s += y[i] * y[i]; n++; } }
    var rms = 10 * Math.log10(s / Math.max(1, n) + 1e-12), g = Math.pow(10, Math.max(-20, Math.min(30, LIV - rms)) / 20);
    var fi = Math.round(0.012 * SR), fo = Math.round(0.05 * SR), out = new Int16Array(x.length);
    for (var j = 0; j < x.length; j++) {
      var v = x[j] * g, av = Math.abs(v);
      if (av > 0.7) v = (v < 0 ? -1 : 1) * (0.7 + 0.29 * Math.tanh((av - 0.7) / 0.29));
      if (j < fi) v *= j / fi; if (j > x.length - fo) v *= Math.max(0, (x.length - j) / fo);
      out[j] = Math.max(-32767, Math.min(32767, Math.round(v * 32767)));
    }
    return { pcm: out, ms: Math.round(out.length / SR * 1000), rms: rms, piano: rms < -48 };
  }
  // tutto insieme: dalla registrazione (al ritmo del microfono) ai pezzi da salvare. segno = il tocco su «Ora il modo di dire»
  // (in campioni del microfono). Torna una promessa
  function pulisci(raw, da, segno, conDetto) {
    return ricampionaNativo(raw, da).then(function (y) { return pulisci22(passaAlto(y), segno != null && segno >= 0 ? segno * SR / da : null, conDetto); });
  }
  function pulisci22(y, segno, conDetto) {
    var avvisi = [];
    var coda = Math.round(0.03 * SR); if (y.length > SR) y = y.slice(0, y.length - coda);
    var e = energie(y), so = soglia(e), N = e.length;
    if (so.alto - so.fondo < 12) return { vuota: true, avvisi: ["🤫 Non ho sentito la voce: riprova più vicino al telefono"] };
    if (!conDetto) {
      var p = pezzo(y, e, so, 0, N);
      if (!p) return { vuota: true, avvisi: ["🤫 Non ho sentito la voce: riprova"] };
      if (p.piano) avvisi.push("🔈 Molto piano: avvicina il telefono alla bocca");
      return { pezzi: [p], avvisi: avvisi };
    }
    var tutto = bordi(e, so, 0, N), m;
    if (!tutto) return { vuota: true, avvisi: ["🤫 Non ho sentito la voce: riprova"] };
    if (segno != null) m = taglioVicino(e, so.thr, Math.round(segno / FR), tutto.ini, N);
    else { m = taglioDaSolo(e, so.thr, tutto); if (m >= 0) avvisi.push("✂️ Tagliato da solo tra numero e modo di dire: ascolta se va bene"); }
    if (m >= 0) m = Math.max(1, Math.min(N - 1, m));
    var A = m > 0 ? pezzo(y, e, so, 0, m) : pezzo(y, e, so, 0, N), B = m > 0 ? pezzo(y, e, so, m, N) : null;
    if (!A && B) { A = B; B = null; }
    if (!A) return { vuota: true, avvisi: ["🤫 Non ho sentito la voce: riprova"] };
    // (un avviso solo: se la voce è lunga, dentro c'è probabilmente anche il modo di dire senza la pausa)
    if (!B) avvisi.push(A.ms > 1800 ? "✂️ Non ho trovato la pausa tra numero e modo di dire: tocca «Rifai» e, detto il numero, «Ora il modo di dire»" : "🤔 Ho sentito solo il numero, senza il modo di dire: se c'era, tocca «Rifai»");
    if ((A && A.piano) || (B && B.piano)) avvisi.push("🔈 Molto piano: avvicina il telefono alla bocca");
    if (B && A.ms > 2600) avvisi.push("⏱ Il numero dura " + sec(A.ms / 1000) + ": ascolta se dentro c'è anche il modo di dire");
    return { pezzi: [A, B], avvisi: avvisi };
  }

  // ---------------------------------------------------------
  //  ASCOLTARE (col contesto dell'app; il microfono ha il suo)
  // ---------------------------------------------------------
  var SUONA = { src: [], gen: 0, fino: 0 };   // fino: quando finisce l'ultimo ascolto (ms): il microfono aperto lo sente
  function zittisci() { if (SUONA.fino > Date.now()) SUONA.fino = Date.now(); SUONA.gen++; SUONA.src.forEach(function (s) { try { s.stop(); } catch (e) {} }); SUONA.src = []; }
  function suona(chiavi, fine) {
    zittisci();
    var c = window.SG && SG.audioCtx && SG.audioCtx(), g = SUONA.gen; if (!c) return;
    Promise.all(chiavi.map(function (k) { return bufferDi(c, k); })).then(function (bufs) {
      if (g !== SUONA.gen) return;
      bufs = bufs.filter(Boolean); if (!bufs.length) { if (fine) fine(); return; }
      var t = c.currentTime + 0.05;
      bufs.forEach(function (b, i) {
        var s = c.createBufferSource(); s.buffer = b; s.connect(c.destination);
        try { s.start(t); } catch (e) {}
        SUONA.src.push(s); t += b.duration + (i < bufs.length - 1 ? 0.35 : 0);
        SUONA.fino = Date.now() + Math.round((t - c.currentTime) * 1000);
        if (i === bufs.length - 1 && fine) s.onended = function () { if (g === SUONA.gen) fine(); };
      });
    });
  }

  // ---------------------------------------------------------
  //  📤 MANDARE AL COMPUTER: un .wav con tutte le voci in fila (un attimo di silenzio vero tra l'una e l'altra)
  //  e in fondo il pezzo «sgvt» con l'elenco: [[chiave, inizio, campioni], …]
  // ---------------------------------------------------------
  var VUOTO = Math.round(0.05 * SR);
  function ordineChiavi() { var l = []; SCHEDE.forEach(function (s) { chiaviDi(s).forEach(function (k) { l.push(k); }); }); return l; }
  function faiWav() {
    return indice().then(function (ix) {
      var ks = ordineChiavi().filter(function (k) { return ix[k]; });
      return Promise.all(ks.map(function (k) { return leggiClip(k).then(function (v) { return v && v.pcm ? { k: k, pcm: new Int16Array(v.pcm) } : null; }); }));
    }).then(function (l) {
      l = l.filter(Boolean);
      var tot = 0, el = [];
      l.forEach(function (c, i) { if (i) tot += VUOTO; el.push([c.k, tot, c.pcm.length]); tot += c.pcm.length; });
      var dati = new Int16Array(tot);
      l.forEach(function (c, i) { dati.set(c.pcm, el[i][1]); });
      var js = JSON.stringify({ v: 1, sr: SR, vuoto: VUOTO, t: new Date().toISOString(), clip: el });
      var jb = new TextEncoder().encode(js), jl = jb.length + (jb.length % 2);
      var buf = new ArrayBuffer(44 + dati.byteLength + 8 + jl), dv = new DataView(buf), u8 = new Uint8Array(buf);
      function str(o, s) { for (var i = 0; i < s.length; i++) dv.setUint8(o + i, s.charCodeAt(i)); }
      str(0, "RIFF"); dv.setUint32(4, buf.byteLength - 8, true); str(8, "WAVE");
      str(12, "fmt "); dv.setUint32(16, 16, true); dv.setUint16(20, 1, true); dv.setUint16(22, 1, true);
      dv.setUint32(24, SR, true); dv.setUint32(28, SR * 2, true); dv.setUint16(32, 2, true); dv.setUint16(34, 16, true);
      str(36, "data"); dv.setUint32(40, dati.byteLength, true);
      u8.set(new Uint8Array(dati.buffer), 44);
      var o = 44 + dati.byteLength; str(o, "sgvt"); dv.setUint32(o + 4, jb.length, true); u8.set(jb, o + 8);
      var q = quanteFatte();
      return { blob: new Blob([buf], { type: "audio/wav" }), nome: "voce-tombola-" + q.n + "-su-90" + (q.p ? "-premi-" + q.p : "") + ".wav", quante: l.length, firma: firma() };
    });
  }
  function firma() { return INDICE ? versione() + "|" + Object.keys(INDICE).sort().join(",") : ""; }
  function daMandare() { var m = leggiL(K_MANDATO); return !!INDICE && Object.keys(INDICE).length > 0 && (!m || m.f !== firma()); }
  function manda(dopo) {
    return faiWav().then(function (w) {
      if (!w.quante) { dopo("🤷 Non c'è ancora nessuna voce da mandare"); return; }
      var file = null; try { file = new File([w.blob], w.nome, { type: "audio/wav" }); } catch (e) {}
      function segna() { scriviL(K_MANDATO, { f: w.firma, t: Date.now(), n: w.quante }); }
      function scarica() {
        var a = document.createElement("a"), u = URL.createObjectURL(w.blob);
        a.href = u; a.download = w.nome; document.body.appendChild(a); a.click();
        setTimeout(function () { try { URL.revokeObjectURL(u); a.parentNode.removeChild(a); } catch (e) {} }, 60000);
        segna(); dopo("⬇️ Ho scaricato «" + w.nome + "»: lo trovi nei Download del telefono");
      }
      if (PROVA.scarica) return PROVA.scarica(w, function () { segna(); dopo("✅ Mandato (prova)"); });
      if (file && navigator.canShare && navigator.share && navigator.canShare({ files: [file] })) {
        navigator.share({ files: [file], title: "Voce della Tombola", text: "Le voci della Tombola (" + w.quante + " pezzi)" })
          .then(function () { segna(); dopo("✅ Mandato! Sul computer dillo a Claude: le mette nel gioco"); })
          .catch(function (e) { if (e && e.name === "AbortError") dopo("Non mandato: tocca di nuovo quando vuoi"); else scarica(); });
      } else scarica();
    }).catch(function () { dopo("😕 Non sono riuscito a fare il file: riprova"); });
  }

  // ---------------------------------------------------------
  //  LO SCHERMO
  // ---------------------------------------------------------
  var cssFatto = false;
  function stile() {
    if (cssFatto) return; cssFatto = true;
    var st = document.createElement("style"); st.id = "tv-stile";
    st.textContent = [
      ".tv{position:fixed;inset:0;z-index:2000;background:#0d1020;color:#f4f5fb;display:flex;flex-direction:column;font-family:inherit;",
      "padding:max(8px,env(safe-area-inset-top)) 12px max(10px,env(safe-area-inset-bottom));box-sizing:border-box;overflow:hidden;user-select:none;-webkit-user-select:none;}",
      ".tv button{font-family:inherit;-webkit-tap-highlight-color:transparent;}",
      ".tv-testa{display:flex;align-items:center;gap:8px;flex:0 0 auto;min-height:40px;}",
      ".tv-x{background:none;border:0;color:#fff;font-size:1.5rem;padding:4px 10px 4px 2px;line-height:1;}",
      ".tv-tit{flex:1 1 auto;font-weight:700;font-size:1rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}",
      ".tv-conto{flex:0 0 auto;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.18);color:#fff;border-radius:999px;padding:7px 13px;font-size:.95rem;font-weight:700;}",
      ".tv-conto.manda{border-color:#ffc247;color:#ffc247;}",
      ".tv-carta{flex:1 1 auto;min-height:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;position:relative;}",
      ".tv-num{flex:1 1 auto;min-height:0;width:100%;display:flex;align-items:center;justify-content:center;overflow:hidden;}",
      ".tv-num b{display:block;font-weight:800;line-height:.86;letter-spacing:-.03em;font-variant-numeric:tabular-nums;color:#fff;white-space:nowrap;",
      "text-shadow:0 0 34px rgba(224,34,90,.55);}",
      ".tv-num b.premio{letter-spacing:0;color:#ffc247;text-shadow:0 0 30px rgba(255,194,71,.45);}",
      ".tv-fatta{position:absolute;top:2px;right:0;background:#123d2c;color:#5ef0b0;border:1px solid #2e8f66;border-radius:999px;padding:4px 11px;font-size:.85rem;font-weight:700;}",
      ".tv-nap{flex:0 0 auto;font-weight:800;color:#fff;line-height:1.12;margin:4px 4px 0;max-width:100%;overflow-wrap:break-word;}",
      ".tv-ita{flex:0 0 auto;color:#a6acc8;font-size:1.05rem;line-height:1.2;margin:6px 4px 0;}",
      ".tv-stato{flex:0 0 auto;min-height:54px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px;margin:8px 0 6px;text-align:center;}",
      ".tv-stato p{margin:0;font-size:1.05rem;font-weight:700;line-height:1.25;}",
      ".tv-stato p.av{font-size:.92rem;font-weight:600;color:#ffc247;}",
      ".tv-livello{width:70%;height:10px;border-radius:6px;background:rgba(255,255,255,.1);overflow:hidden;}",
      ".tv-livello i{display:block;height:100%;width:0;background:linear-gradient(90deg,#3ee0a8,#ffd24a 70%,#ff5a5a);border-radius:6px;transform-origin:left center;}",
      ".tv-rec{display:inline-block;width:.75em;height:.75em;border-radius:50%;background:#ff3b4f;margin-right:.35em;vertical-align:-.05em;animation:tvRec 1s steps(2) infinite;}",
      "@keyframes tvRec{50%{opacity:.25}}",
      ".tv-tasti{flex:0 0 auto;display:flex;flex-direction:column;gap:9px;}",
      ".tv-fila{display:flex;gap:9px;}",
      ".tv-fila>*{flex:1 1 0;min-width:0;}",
      ".tv-b{border:0;border-radius:16px;min-height:64px;font-size:1.25rem;font-weight:800;color:#fff;background:#e0225a;box-shadow:0 6px 18px rgba(224,34,90,.35);padding:8px 10px;}",
      ".tv-b.vetro{background:rgba(255,255,255,.09);border:1px solid rgba(255,255,255,.2);box-shadow:none;font-weight:700;}",
      ".tv-b.basso{min-height:52px;font-size:1.1rem;}",
      ".tv-b.rec{background:#c8102e;}",
      ".tv-b:disabled{opacity:.35;}",
      ".tv-b:active:not(:disabled){transform:scale(.97);}",
      ".tv-nav{display:flex;gap:9px;}",
      ".tv-nav .tv-b{min-height:50px;font-size:1.05rem;}",
      ".tv-elenco{position:absolute;inset:0;background:#0d1020;z-index:3;display:flex;flex-direction:column;padding:max(8px,env(safe-area-inset-top)) 12px max(10px,env(safe-area-inset-bottom));box-sizing:border-box;}",
      ".tv-elenco[hidden]{display:none;}",
      ".tv-el-testa{display:flex;align-items:center;gap:8px;min-height:44px;}",
      ".tv-el-testa b{flex:1 1 auto;font-size:1.05rem;}",
      ".tv-el-g{flex:1 1 auto;min-height:0;overflow-y:auto;display:grid;grid-template-columns:repeat(auto-fill,minmax(54px,1fr));gap:7px;align-content:start;padding:4px 0 10px;}",
      ".tv-el-g button{min-height:50px;border-radius:12px;border:1px solid rgba(255,255,255,.16);background:rgba(255,255,255,.06);color:#fff;font-size:1.2rem;font-weight:800;font-variant-numeric:tabular-nums;}",
      ".tv-el-g button.ok{background:#123d2c;border-color:#2e8f66;color:#5ef0b0;}",
      ".tv-el-g button.qui{outline:3px solid #e0225a;outline-offset:1px;}",
      ".tv-el-g button.pr{grid-column:span 2;font-size:1rem;}",
      ".tv-el-g .tv-el-sep{grid-column:1/-1;color:#a6acc8;font-size:.9rem;font-weight:700;margin-top:6px;}",
      ".tv-el-piede{flex:0 0 auto;display:flex;flex-direction:column;gap:8px;}",
      ".tv-el-nota{color:#a6acc8;font-size:.88rem;text-align:center;margin:0;line-height:1.3;}",
      ".tv-avviso{position:absolute;left:12px;right:12px;bottom:max(12px,env(safe-area-inset-bottom));z-index:5;background:#151a2e;border:1px solid rgba(255,255,255,.2);border-radius:14px;padding:12px 14px;font-size:1rem;font-weight:600;text-align:center;box-shadow:0 10px 30px rgba(0,0,0,.5);}"
    ].join("\n");
    document.head.appendChild(st);
  }

  var APERTO = null;
  function apri(indietro) {
    if (!puo()) return;
    stile();
    if (APERTO) APERTO.chiudi(true);
    try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist(); } catch (e) {}
    var root = nd("div", "tv"), stato = "fermo", attuale = 0, rec = null, tMic = null, tAtt = null, wake = null, viva = true, avvisi = [];
    var fermoDa = 0, inSospeso = null, xArmato = 0;   // fermoDa: quando sono cambiati i tasti (un doppio tocco non vale); inSospeso: una voce non salvata
    var conto = nd("button", "tv-conto", "…");
    var testa = nd("div", "tv-testa"), bx = nd("button", "tv-x", "✕"); bx.setAttribute("aria-label", "Chiudi");
    testa.appendChild(bx); testa.appendChild(nd("div", "tv-tit", "🎙️ Voce della Tombola")); testa.appendChild(conto);
    var carta = nd("div", "tv-carta"), numBox = nd("div", "tv-num"), numB = nd("b"), fattaB = nd("div", "tv-fatta", "✅ Registrato");
    numBox.appendChild(numB); var nap = nd("div", "tv-nap"), ita = nd("div", "tv-ita");
    carta.appendChild(numBox); carta.appendChild(nap); carta.appendChild(ita); carta.appendChild(fattaB);
    var statoBox = nd("div", "tv-stato"), statoP = nd("p"), livello = nd("div", "tv-livello"), livI = nd("i"); livello.appendChild(livI);
    var avvBox = nd("div"); avvBox.style.display = "contents";
    statoBox.appendChild(statoP); statoBox.appendChild(livello); statoBox.appendChild(avvBox);
    var tasti = nd("div", "tv-tasti"), nav = nd("div", "tv-nav");
    var bPrima = nd("button", "tv-b vetro"), bElenco = nd("button", "tv-b vetro", "🔢 Numeri"), bDopo = nd("button", "tv-b vetro");
    nav.appendChild(bPrima); nav.appendChild(bElenco); nav.appendChild(bDopo);
    var elenco = nd("div", "tv-elenco"); elenco.hidden = true;
    root.appendChild(testa); root.appendChild(carta); root.appendChild(statoBox); root.appendChild(tasti); root.appendChild(nav); root.appendChild(elenco);
    document.body.appendChild(root);
    function schermoAcceso() { try { if (navigator.wakeLock && navigator.wakeLock.request) navigator.wakeLock.request("screen").then(function (w) { if (wake) try { wake.release(); } catch (e) {} wake = w; if (!viva) w.release(); }).catch(function () {}); } catch (e) {} }
    schermoAcceso();

    function S() { return SCHEDE[attuale]; }
    // (un tocco nei primi 0,45 s dopo che i tasti sono cambiati non vale: il secondo tocco di un doppio tocco cadrebbe sul tasto nuovo)
    function tasto(txt, cls, fn) { var b = nd("button", "tv-b" + (cls ? " " + cls : ""), txt); b.onclick = function () { if (!viva || Date.now() - fermoDa < 450) return; vibra(15); fn(); }; return b; }
    function avviso(t) {
      if (PROVA.avvisi) PROVA.avvisi.push(t);   // (solo per le prove)
      var v = root.querySelector(".tv-avviso"); if (v) v.parentNode.removeChild(v);
      v = nd("div", "tv-avviso", t); root.appendChild(v); setTimeout(function () { if (v.parentNode) v.parentNode.removeChild(v); }, 4200);
    }
    // il numero più grande che ci sta (metà schermo), il modo di dire grande ma su al massimo 3 righe
    function adatta() {
      if (!viva) return;
      var w = numBox.clientWidth, h = numBox.clientHeight; if (!w || !h) return;
      var f = Math.min(h / 0.86, w * 1.5), i = 0;
      numB.style.fontSize = f + "px";
      while (i++ < 40 && (numB.scrollWidth > w * 0.96 || numB.offsetHeight > h)) { f *= 0.94; numB.style.fontSize = f + "px"; }
      var fn = Math.min(40, Math.max(24, w / 11)), j = 0;
      nap.style.fontSize = fn + "px";
      while (j++ < 20 && fn > 18 && nap.offsetHeight > fn * 1.12 * 3 + 2) { fn *= 0.93; nap.style.fontSize = fn + "px"; }
    }
    function disegnaConto() {
      var q = quanteFatte();
      conto.textContent = q.n + " su 90" + (q.p ? " · 🏆 " + q.p : "");
      conto.classList.toggle("manda", daMandare());
    }
    function disegna() {
      if (!viva) return;
      var s = S(), fat = fatta(s), sc = chiaviDi(s);
      if (s.p) { numB.textContent = s.t.replace("!", "").toUpperCase(); numB.className = "premio"; nap.textContent = s.t; ita.textContent = "Il premio, gridato come in sala"; }
      else { var d = detto(s.n); numB.textContent = String(s.n); numB.className = ""; nap.textContent = d.nap; ita.textContent = d.nap === d.ita ? "" : d.ita; }
      fattaB.style.display = fat && stato === "fermo" ? "" : "none";
      disegnaConto();
      // lo stato e i tasti
      livello.style.display = stato === "rec1" || stato === "rec2" ? "" : "none";
      while (avvBox.firstChild) avvBox.removeChild(avvBox.firstChild);
      while (tasti.firstChild) tasti.removeChild(tasti.firstChild);
      fermoDa = Date.now(); requestAnimationFrame(adatta);
      var occ = stato !== "fermo" || !INDICE;
      bPrima.disabled = occ || attuale === 0; bDopo.disabled = occ || attuale === SCHEDE.length - 1; bElenco.disabled = occ;
      bPrima.textContent = attuale === 0 ? "◀" : "◀ " + nome(SCHEDE[attuale - 1]);
      bDopo.textContent = attuale === SCHEDE.length - 1 ? "▶" : nome(SCHEDE[attuale + 1]) + " ▶";
      if (!INDICE) { statoP.textContent = "…"; return; }
      if (ROTTO) { statoP.textContent = "😕 Su questo telefono (o in questa finestra) non posso salvare le voci: apri l'app normale, non in una finestra privata"; return; }
      if (inSospeso && stato === "fermo") {
        statoP.textContent = "😕 Non sono riuscito a salvare la registrazione";
        tasti.appendChild(tasto("💾 Riprova a salvare", "", function () { salva(inSospeso.r, inSospeso.ris); }));
        tasti.appendChild(tasto("🗑 Lascia stare", "vetro basso", function () { inSospeso = null; disegna(); }));
        bPrima.disabled = bDopo.disabled = bElenco.disabled = true;
        return;
      }
      if (stato === "mic") { statoP.textContent = "🎤 Apro il microfono…"; return; }
      if (stato === "pulisco") { statoP.textContent = "⏳ Un attimo…"; return; }
      if (stato === "rec1" || stato === "rec2") {
        statoP.innerHTML = ""; var r = nd("span", "tv-rec"); statoP.appendChild(r);
        statoP.appendChild(document.createTextNode(s.p ? "Registro: grida «" + s.t + "»" : stato === "rec1" ? "Registro: di' il numero " + s.n : "Registro: ora il modo di dire"));
        if (!s.p && stato === "rec1") {
          tasti.appendChild(tasto("➡️ Ora il modo di dire", "", function () { segnoQui(); }));
          tasti.appendChild(tasto("⏹ Stop", "vetro basso", function () { ferma(); }));
        } else tasti.appendChild(tasto("⏹ Fatto", "rec", function () { ferma(); }));
        return;
      }
      if (fat) {
        statoP.textContent = s.p ? "✅ Fatto: tocca «Ascolta» per sentirlo" : "✅ Fatto" + (INDICE["d" + dueC(s.n)] ? "" : " (solo il numero)") + ": tocca «Ascolta» per sentirlo";
        avvisi.forEach(function (a) { avvBox.appendChild(nd("p", "av", a)); });
        var f = nd("div", "tv-fila");
        f.appendChild(tasto("▶ Ascolta", "vetro", function () { ascolta(); }));
        f.appendChild(tasto("↻ Rifai", "vetro", function () { rifai(); }));
        tasti.appendChild(f);
        var pross = primoDaFare(attuale);
        if (pross >= 0) tasti.appendChild(tasto("Avanti: " + nome(SCHEDE[pross]) + " ▶", "", function () { vai(pross); }));
        else tasti.appendChild(tasto("📤 Manda al computer", "", function () { mandaOra(); }));
      } else {
        statoP.textContent = s.p ? "Tocca «Registra» e grida «" + s.t + "»" : "Tocca «Registra», di' il numero, poi «Ora il modo di dire»";
        avvisi.forEach(function (a) { avvBox.appendChild(nd("p", "av", a)); });
        tasti.appendChild(tasto("🔴 Registra", "", function () { registra(); }));
      }
    }
    function nome(s) { return s.p ? s.t.replace("!", "") : String(s.n); }
    function primoDaFare(da) { for (var i = 1; i <= SCHEDE.length; i++) { var j = (da + i) % SCHEDE.length; if (!fatta(SCHEDE[j])) return j; } return -1; }
    function vai(i) { if (stato !== "fermo") return; zittisci(); attuale = Math.max(0, Math.min(SCHEDE.length - 1, i)); avvisi = []; disegna(); requestAnimationFrame(adatta); }

    // 🔴 registra (dentro il tocco: il contesto del microfono si sveglia qui)
    function registra() {
      if (stato !== "fermo") return;
      zittisci(); avvisi = [];
      var gia = MIC && MIC.stream && MIC.stream.getTracks().every(function (t) { return t.readyState !== "ended"; }), mio = {};
      stato = gia ? "rec1" : "mic"; disegna();
      clearTimeout(tAtt); tAtt = setTimeout(function () {   // il permesso o il microfono non rispondono
        // (la finestra del permesso può essere ancora aperta: non si chiude niente, si spiega soltanto)
        if (stato === "mic" && viva) statoP.textContent = "🎤 Tocca «Consenti» per usare il microfono (se non compare niente, chiudi con ✕ e riapri)";
      }, 12000);
      var tocco = Date.now();
      apriMic().then(function (M) {
        if (!viva || (stato !== "mic" && stato !== "rec1")) return;
        clearTimeout(tMic); clearTimeout(tAtt);
        // il pezzo di prima del tocco, ma non se c'era l'ascolto di una voce (il microfono la sente dall'altoparlante)
        var pre = SUONA.fino > tocco - 600 ? [] : M.pre.slice(), preN = 0; pre.forEach(function (p) { preN += p.length; });
        rec = mio = { M: M, parti: pre, n: preN, n0: preN, segno: -1, t0: Date.now(), liv: 0, s: S(), arrivati: 0 };
        // se in 2 s non arriva niente dal microfono (iPhone col contesto fermo, il microfono preso da un'altra app): si dice
        tAtt = setTimeout(function () {
          if (rec !== mio || mio.arrivati) return;
          rec = null; M.su = null; chiudiMic(); stato = "fermo"; disegna(); avviso("🎤 Il microfono non manda niente: riprova (se non va, chiudi e riapri lo strumento)");
        }, 2000);
        M.su = function (x) {
          if (!rec) return;
          rec.parti.push(x); rec.n += x.length; rec.arrivati++;
          var q = 0; for (var i = 0; i < x.length; i += 4) q += x[i] * x[i];
          var db = 10 * Math.log10(q / (x.length / 4) + 1e-12), w = Math.max(0, Math.min(1, (db + 60) / 55));
          rec.liv = Math.max(w, rec.liv * 0.85); livI.style.width = Math.round(rec.liv * 100) + "%";
          if (rec.n > MAX_REC * M.sr) ferma();
        };
        stato = "rec1"; disegna();
      }).catch(function (e) {
        clearTimeout(tAtt); if (!viva || stato !== "mic") return;
        stato = "fermo"; disegna();
        var nome = e && e.name;
        avviso(nome === "NotAllowedError" || nome === "SecurityError" ? "🎤 Il microfono non è permesso: consentilo nelle impostazioni del sito (il lucchetto accanto all'indirizzo) e riprova"
          : nome === "NotFoundError" ? "🎤 Non trovo il microfono del telefono" : "🎤 Il microfono non si apre: chiudi e riapri lo strumento (o ricarica la pagina)");
      });
    }
    function segnoQui() { if (stato !== "rec1" || !rec || rec.n - rec.n0 < 0.5 * rec.M.sr) return; rec.segno = rec.n; stato = "rec2"; disegna(); }
    function ferma() {
      if ((stato !== "rec1" && stato !== "rec2") || !rec) return;
      var r = rec; rec = null; clearTimeout(tAtt);
      stato = "pulisco"; disegna();
      tMic = setTimeout(function () { chiudiMic(); }, CHIUDI_MIC);
      setTimeout(function () {   // (un attimo dopo: il «⏳» si vede, e arriva l'ultimo pezzo)
        if (r.M) r.M.su = null;
        var n = 0, raw = new Float32Array(r.n);
        r.parti.forEach(function (p) { raw.set(p, n); n += p.length; });
        var p0;
        try { p0 = pulisci(raw, r.M.sr, r.segno >= 0 ? r.segno : null, !r.s.p); } catch (e) { p0 = Promise.reject(e); }
        p0.catch(function () { return { vuota: true, avvisi: ["😕 Qualcosa è andato storto: riprova"] }; }).then(function (ris) {
          if (PROVA.ultima) PROVA.ultima(ris, r);
          if (!viva) return;
          if (ris.vuota) { stato = "fermo"; avvisi = ris.avvisi; disegna(); return; }
          salva(r, ris);
        });
      }, 120);
    }
    // si salva sopra la voce di prima (che resta finché la nuova non c'è); se il cassetto non risponde, la voce resta qui da risalvare
    function salva(r, ris) {
      stato = "pulisco"; inSospeso = null; disegna();
      var ks = chiaviDi(r.s), now = Date.now(), lavori = [];
      ks.forEach(function (k, i) {
        var p = ris.pezzi[i];
        if (p) lavori.push(scriviClip(k, { pcm: p.pcm.buffer.slice(0), sr: SR, t: now, ms: p.ms }));
        else lavori.push(togliClip(k));
      });
      Promise.all(lavori).then(function () {
        stato = "fermo"; avvisi = ris.avvisi; if (!viva) return;
        if (SCHEDE[attuale] === r.s) { disegna(); vibra([20, 40, 20]); ascolta(); } else disegna();
      }).catch(function (e) {
        stato = "fermo"; inSospeso = { r: r, ris: ris }; if (!viva) return; disegna();
        avviso(e && e.name === "QuotaExceededError" ? "😕 Il telefono è pieno: libera un po' di spazio e tocca «Riprova a salvare»" : "😕 Non sono riuscito a salvare: tocca «Riprova a salvare»");
      });
    }
    function ascolta() { var s = S(); suona(chiaviDi(s).filter(function (k) { return INDICE && INDICE[k]; })); }
    function rifai() {
      if (stato !== "fermo") return;
      // (la voce vecchia resta finché la nuova non è salvata: se il microfono non si apre, o non ha sentito niente, non si perde)
      zittisci(); registra();
    }
    function mandaOra() { avviso("📤 Preparo il file…"); manda(function (t) { if (viva) { avviso(t); disegnaConto(); disegnaElenco(); } }); }

    // 🔢 l'elenco: tutti i numeri, quelli fatti in verde
    function disegnaElenco() {
      if (elenco.hidden) return;
      while (elenco.firstChild) elenco.removeChild(elenco.firstChild);
      var q = quanteFatte(), t = nd("div", "tv-el-testa");
      var x = nd("button", "tv-x", "✕"); x.onclick = function () { elenco.hidden = true; };
      t.appendChild(x); t.appendChild(nd("b", "", q.n + " su 90 numeri · premi " + q.p + " su 6")); elenco.appendChild(t);
      var g = nd("div", "tv-el-g");
      SCHEDE.forEach(function (s, i) {
        if (s.p && s.p === "ambo") g.appendChild(nd("div", "tv-el-sep", "🏆 I premi"));
        var b = nd("button", (fatta(s) ? "ok" : "") + (i === attuale ? " qui" : "") + (s.p ? " pr" : ""), s.p ? s.t.replace("!", "") : String(s.n));
        b.onclick = function () { elenco.hidden = true; vai(i); }; g.appendChild(b);
      });
      elenco.appendChild(g);
      var p = nd("div", "tv-el-piede"), pr = primoDaFare(-1);
      if (pr >= 0) p.appendChild(tasto("⏭ Il primo da fare: " + nome(SCHEDE[pr]), "vetro basso", function () { elenco.hidden = true; vai(pr); }));
      var m = leggiL(K_MANDATO);
      p.appendChild(tasto("📤 Manda al computer", daMandare() ? "" : "vetro", function () { mandaOra(); }));
      p.appendChild(nd("p", "tv-el-nota", daMandare() ? "Le voci sono solo su questo telefono: mandale al computer (WhatsApp a te stesso o Drive) e di' a Claude di metterle nel gioco"
        : m ? "✅ Mandate al computer (" + m.n + " pezzi). Le voci restano anche qui" : "Le voci restano su questo telefono finché non le mandi al computer"));
      elenco.appendChild(p);
    }
    function apriElenco() { if (stato !== "fermo") return; elenco.hidden = false; disegnaElenco(); var q = elenco.querySelector(".qui"); if (q && q.scrollIntoView) q.scrollIntoView({ block: "center" }); }

    var giaChiuso = false;
    function chiudi(subito) {
      if (giaChiuso) return; giaChiuso = true;
      viva = false; rec = null; zittisci(); clearTimeout(tMic); clearTimeout(tAtt); chiudiMic();
      try { if (wake) wake.release(); } catch (e) {}
      window.removeEventListener("resize", suResize);
      var i = ascoltatori.indexOf(disegnaConto); if (i >= 0) ascoltatori.splice(i, 1);
      if (root.parentNode) root.parentNode.removeChild(root);
      APERTO = null;
      if (!subito && indietro) try { indietro(); } catch (e) {}
    }
    bx.onclick = function () {
      if (stato === "rec1" || stato === "rec2" || stato === "pulisco") {
        if (Date.now() - xArmato > 3000) { xArmato = Date.now(); avviso(stato === "pulisco" ? "Sto salvando: tocca ✕ di nuovo per uscire senza salvare" : "Stai registrando: tocca ✕ di nuovo per buttare la registrazione e uscire"); return; }
        rec = null;
      }
      chiudi(false);
    };
    conto.onclick = apriElenco; bElenco.onclick = apriElenco;
    bPrima.onclick = function () { vai(attuale - 1); }; bDopo.onclick = function () { vai(attuale + 1); };
    function suResize() { requestAnimationFrame(adatta); }
    window.addEventListener("resize", suResize);
    ascoltatori.push(disegnaConto);
    // se lo schermo si spegne o si cambia app mentre si registra: si butta (il microfono si ferma) e si richiude
    document.addEventListener("visibilitychange", function vis() {
      if (!viva) { document.removeEventListener("visibilitychange", vis); return; }
      if (document.hidden) { if (stato === "rec1" || stato === "rec2" || stato === "mic") { rec = null; clearTimeout(tAtt); stato = "fermo"; avvisi = ["📵 Registrazione interrotta: rifalla"]; disegna(); } clearTimeout(tMic); chiudiMic(); }
      else schermoAcceso();
    });
    APERTO = { chiudi: chiudi, vai: vai, stato: function () { return stato; }, attuale: function () { return attuale; } };
    disegna();
    if (ROTTO) INDICE = null;   // (riaprendo lo strumento si riprova a leggere il cassetto)
    indice().then(function () { if (!viva) return; if (stato === "fermo") { var p = primoDaFare(-1); attuale = p >= 0 ? p : 0; } disegna(); });
    requestAnimationFrame(adatta);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { requestAnimationFrame(adatta); });
  }

  window.SGTombolaVoce = {
    puo: puo,
    apri: apri,
    indice: indice,                 // Promise → { k: ora } delle voci registrate su questo telefono
    buffer: bufferDi,               // (contesto, k) → Promise AudioBuffer (o null)
    // per le prove e per il programma del PC
    _pulisci: pulisci, _faiWav: faiWav, _aperto: function () { return APERTO; }, _schede: SCHEDE,
    _scrivi: scriviClip, _togli: togliClip, _rileggi: function () { INDICE = null; return indice(); }
  };
})();

/* =========================================================
   🧺 TOMBOLA — la tombola di Natale, fatta dal modello dei giochi online (4 dic 2026, lavoro della notte).
   La tombola vera, migliorata:
   - 90 numeri nel panariello; cartelle da 15 numeri (3 righe × 9 colonne, 5 per riga, ogni colonna la sua decina),
     fatte a «serie» come quelle di carta: 6 cartelle usano tutti i 90 numeri una volta sola.
   - Premi: ambo, terno, quaterna, cinquina (sulla stessa riga di una cartella), tombola (tutti e 15) e, se acceso,
     il tombolino (la seconda tombola). Ogni premio va al PRIMO che lo fa; a pari merito sullo stesso numero si divide.
   - La posta: niente soldi né Speed Coins. Ognuno compra da 1 a 6 cartelle con i «castagne» (10 a cartella, come i
     soldini della tombola in famiglia): tutto va nel piatto, il piatto si divide tra i premi come nella tombola vera.
     Vince chi chiude con più castagne (vinti − spesi).
   - Online (la priorità): ognuno sul suo telefono con le sue cartelle; chi tiene la partita estrae col tasto o da solo
     col ritmo scelto nel ⚙️; i numeri si segnano col dito o da soli; i premi li controlla il gioco e li vedono tutti.
   - «📺 Il cartellone» (sullo stesso telefono, sul tablet o sulla TV): fa da estrattore e da tabellone per chi gioca
     con le cartelle di carta: numero grande, la frase della smorfia, la voce, il tabellone 1-90, i premi da segnare a mano.
   - La smorfia: a ogni numero una frase nostra, adatta alle famiglie (data/tombola-smorfia.js), si spegne nel ⚙️.
   - Il panariello: il suono del sacchetto che si scuote prima di ogni numero, poi «È uscito… il 47!».
   ========================================================= */
(function () {
  "use strict";

  var ID = "tombola";
  var MIN = 2, MAX = 12;
  var RESPIRO = 5;                    // i secondi di respiro quando la partita riprende
  var RITARDATARI = "partita";        // chi arriva a partita cominciata guarda ed entra alla prossima (le cartelle si comprano all'inizio)
  var PROVA = window.__TB_PROVA || {};   // (solo per le prove: { ms: ritmo in ms, mano: secondi del tasto, scuoti: ms })
  var COSTO = 10;                     // castagne per cartella
  var SCUOTI = PROVA.scuoti != null ? PROVA.scuoti : 1100;   // ms del panariello prima che si veda il numero
  var RITMI = { mano: 0, lento: 9000, normale: 6000, veloce: 4000 };
  var T_CHIAMA = PROVA.chiama != null ? PROVA.chiama : 5000;   // chi chiama ha al massimo 5 s per dirlo a voce (poi il numero esce per tutti)
  var AUTOSEGNA = PROVA.autosegna || 8000;   // se ti dimentichi di segnare un tuo numero, dopo 8 s si segna da solo
  var T_MANO = PROVA.mano || 20;      // a mano: se chi estrae si distrae, dopo 20 s il numero esce da solo (nessuna schermata ferma)
  var PAUSA_PREMIO = 2600;            // dopo un premio un attimo in più, per la festa
  var PREMI = ["ambo", "terno", "quaterna", "cinquina", "tombola", "tombolino"];
  var NOME_PREMIO = { ambo: "Ambo", terno: "Terno", quaterna: "Quaterna", cinquina: "Cinquina", tombola: "Tombola", tombolino: "Tombolino" };
  var QUANTI = { ambo: 2, terno: 3, quaterna: 4, cinquina: 5, tombola: 15, tombolino: 15 };
  // come si divide il piatto (in percentuale), con e senza tombolino
  var QUOTE = { ambo: 10, terno: 15, quaterna: 20, cinquina: 25, tombola: 30 };
  var QUOTE_TB = { ambo: 10, terno: 15, quaterna: 15, cinquina: 20, tombola: 25, tombolino: 15 };

  function fmtN(n) { var s = String(Math.round(Math.abs(n || 0))).replace(/\B(?=(\d{3})+(?!\d))/g, "."); return (n < 0 ? "−" : "") + s; }
  function segno(n) { return (n > 0 ? "+" : "") + fmtN(n); }
  function avatarValido(o) { return o && typeof o === "object" && JSON.stringify(o).length < 3000 ? o : null; }
  function piccolo(o) { return o && typeof o === "object" && JSON.stringify(o).length <= 400 ? o : null; }
  function leggi(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } }
  function scrivi(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function rnd(n) { return Math.floor(Math.random() * n); }
  function mescola(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = rnd(i + 1), x = a[i]; a[i] = a[j]; a[j] = x; } return a; }
  function vibra(p) { try { if (navigator.vibrate) navigator.vibrate(p || 25); } catch (e) {} }
  function setTx(n, s) { if (n && n.textContent !== s) n.textContent = s; }
  // «il 47», ma «l'89», «l'8», «l'11», «l'1»
  function art(x) { return x === 1 || x === 8 || x === 11 || (x >= 80 && x <= 89) ? "l'" + x : "il " + x; }
  function elenco(l) { return l.length < 2 ? l.join("") : l.slice(0, -1).join(", ") + " e " + l[l.length - 1]; }
  // le smorfie (data/tombola-smorfia-*.js): [{ id, nome, icona, vera, nota, n: [null, [testo, sotto], …] }]. La napoletana vera
  // di partenza; poi le altre tradizioni vere (se ci sono) e quelle scritte da noi. "no" = niente smorfia
  function smorfie() {
    var l = (window.SG_TOMBOLA_SMORFIE || []).filter(function (x) { return x && x.id && x.n && x.n.length >= 91; });
    return l.sort(function (a, b) { return (a.id === "napoletana" ? 0 : a.vera ? 1 : 2) - (b.id === "napoletana" ? 0 : b.vera ? 1 : 2); });
  }
  function catSmorfia(id) { if (id === "no" || id === false) return null; var l = smorfie(); for (var i = 0; i < l.length; i++) if (l[i].id === id) return l[i]; return l[0] || null; }
  function smorfia(cat, n) { var c = catSmorfia(cat); var e = c && c.n[n]; return e ? { t: e[0], s: e[1], vera: !!c.vera } : null; }
  function idSmorfia(v) { if (v === false || v === "no") return "no"; if (v === true || !v) return "napoletana"; return String(v); }

  // =========================================================
  //  I SUONI: il panariello (il sacchetto che si scuote), il numero, i premi. Tutti fatti al momento.
  // =========================================================
  function nota(f, dur, dopo, tipo, vol) {
    var c = SG.audioCtx && SG.audioCtx(); if (!c) return;
    try {
      var o = c.createOscillator(), g = c.createGain(), n = c.currentTime + (dopo || 0);
      o.type = tipo || "triangle"; o.frequency.setValueAtTime(f, n);
      g.gain.setValueAtTime(0.0001, n); g.gain.exponentialRampToValueAtTime(vol || 0.1, n + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, n + dur);
      o.connect(g); g.connect(c.destination); o.start(n); o.stop(n + dur + 0.02);
    } catch (e) {}
  }
  var RUMORE = null;
  function colpo(c, quando, vol, freq) {
    try {
      if (!RUMORE) {
        RUMORE = c.createBuffer(1, Math.floor(c.sampleRate * 0.06), c.sampleRate);
        var d = RUMORE.getChannelData(0);
        for (var i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, 3);
      }
      var s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
      s.buffer = RUMORE; f.type = "bandpass"; f.frequency.value = freq; f.Q.value = 1.4;
      g.gain.setValueAtTime(vol, quando);
      s.connect(f); f.connect(g); g.connect(c.destination); s.start(quando);
    } catch (e) {}
  }
  var FX = {
    // il panariello: i numeri di legno che sbattono nel cesto
    panariello: function (ms) {
      var c = SG.audioCtx && SG.audioCtx(); if (!c) return;
      var t0 = c.currentTime, dur = (ms || SCUOTI) / 1000, n = Math.max(6, Math.round(dur * 16));
      for (var i = 0; i < n; i++) colpo(c, t0 + (i / n) * dur * 0.92 + Math.random() * 0.03, 0.10 + Math.random() * 0.12, 1700 + Math.random() * 2600);
    },
    esce: function () { nota(784, 0.12, 0, "triangle", 0.09); nota(1175, 0.16, 0.08, "sine", 0.07); },
    premio: function () { [523, 659, 784].forEach(function (f, i) { nota(f, 0.16, i * 0.1, "triangle", 0.09); }); },
    tombola: function () { [523, 659, 784, 1046, 784, 1046, 1318].forEach(function (f, i) { nota(f, 0.2, i * 0.12, "triangle", 0.1); }); },
    tocco: function () { nota(660, 0.05, 0, "sine", 0.05); }
  };
  // la voce (il cartellone): «Quarantasette… il morto che parla». Solo dove c'è
  function parla(testo) {
    try {
      if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) return;
      speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(testo); u.lang = "it-IT"; u.rate = 0.95;
      var v = (speechSynthesis.getVoices() || []).filter(function (x) { return /^it/i.test(x.lang); })[0];
      if (v) u.voice = v;
      speechSynthesis.speak(u);
    } catch (e) {}
  }
  function zitto() { try { if (window.speechSynthesis) speechSynthesis.cancel(); } catch (e) {} zittoNonno(); }

  // 🗣️ LA VOCE DEL NONNO (5 dic 2026): i 90 numeri e i modi di dire della smorfia napoletana registrati da una persona vera,
  // al posto della voce del telefono. L'elenco è data/tombola-nonno.js (lo scrive il programma del taglio,
  // D:/SG-tombola-prove/voce/taglia.mjs): n/d dicono se c'è il file del numero (suoni/tombola/nonno/nNN.mp3) e del modo di dire
  // (dNN.mp3), p i premi (p-ambo.mp3…). Finché non c'è (null) tutto resta come prima.
  // MP3 mono: suona su Android, iPhone e computer. I file si scaricano SOLO nel cartellone con la voce del nonno accesa
  // (i numeri sempre, i modi di dire solo con la smorfia napoletana): si tengono compressi (circa 1 MB) e si aprono uno alla volta.
  // 🎙️ Sul telefono di IL PAPPONE ci sono anche le voci registrate con lo strumento «Voce della Tombola» (js/games/tombola-voce.js,
  // NN.loc = { k: 1 }): il cartellone le usa subito, prima ancora che diventino file del sito, e al posto di quelle del sito.
  var NN = { raw: {}, prom: {}, src: [], fine: 0, coda: [], vivi: 0, gen: 0, pg: 0, loc: null };   // gen: cambia a ogni «zitto»; pg: a ogni uscita (ferma lo scaricare)
  function nonno() { var x = window.SG_TOMBOLA_NONNO; return x && x.dir && typeof x.n === "string" && x.n.indexOf("1") >= 0 ? x : null; }
  function locale(k) { return !!(NN.loc && NN.loc[k] && window.SGTombolaVoce); }
  function voceNonno() { return !!nonno() || (!!NN.loc && !!window.SGTombolaVoce && Object.keys(NN.loc).some(function (k) { return k.charAt(0) === "n"; })); }
  function haNonno(k) {   // k = "n12", "d12", "p-ambo"
    if (locale(k)) return true;
    var x = nonno(); if (!x) return false;
    if (k.charAt(0) === "p") return !!(x.p && x.p[k.slice(2)]);
    var n = +k.slice(1); return n >= 1 && n <= 90 && (k.charAt(0) === "n" ? x.n : x.d).charAt(n - 1) === "1";
  }
  function dueC(n) { return n < 10 ? "0" + n : String(n); }
  function prendiNonno(k) {   // scarica un file (una volta sola): la promessa dà l'ArrayBuffer o null
    if (NN.raw[k]) return Promise.resolve(NN.raw[k]);
    if (NN.prom[k]) return NN.prom[k];
    var x = nonno(); if (!x || !haNonno(k) || !window.fetch) return Promise.resolve(null);
    NN.prom[k] = fetch(x.dir + k + ".mp3?v=" + x.v).then(function (r) { if (!r.ok) throw new Error("manca"); return r.arrayBuffer(); })
      .then(function (b) { NN.raw[k] = b; return b; })
      .catch(function () { delete NN.prom[k]; return null; });
    return NN.prom[k];
  }
  // scarica in sottofondo, 3 alla volta, prima quelli che usciranno presto (l'ordine del panariello)
  function precaricaNonno(lista) {
    var g = ++NN.pg;
    NN.coda = lista.filter(function (k) { return haNonno(k) && !locale(k) && !NN.raw[k]; });
    NN.avanti = function () {
      if (g !== NN.pg) return;
      while (NN.vivi < 3 && NN.coda.length) {
        var k = NN.coda.shift(); if (NN.raw[k]) continue;
        NN.vivi++;
        prendiNonno(k).then(function () { NN.vivi--; if (NN.avanti) NN.avanti(); });
      }
    };
    NN.avanti();
  }
  function fermaScarico() { NN.pg++; NN.avanti = null; NN.coda = []; }
  function apriNonno(c, k) {   // ArrayBuffer → AudioBuffer (una copia: decodeAudioData si «mangia» il buffer)
    if (locale(k)) return SGTombolaVoce.buffer(c, k);
    return prendiNonno(k).then(function (b) {
      if (!b) return null;
      return new Promise(function (ok) { try { c.decodeAudioData(b.slice(0), ok, function () { ok(null); }); } catch (e) { ok(null); } });
    });
  }
  function zittoNonno() {
    NN.gen++;
    NN.src.forEach(function (s) { try { s.stop(); } catch (e) {} });
    NN.src = []; NN.fine = 0;
  }
  // dice in fila i pezzi (es. ["n47", "d47"]), con una piccola pausa tra numero e modo di dire. Se il primo pezzo non arriva
  // entro 1,5 s (rete lenta), dice tutto la voce del telefono (riserva). Torna quando finirà (ms da adesso), nella promessa.
  function diciNonno(pezzi, riserva) {
    zitto();
    var c = SG.audioCtx && SG.audioCtx(), g = NN.gen;
    if (!c) { if (riserva) parla(riserva); return; }
    var scaduto = false, tR = setTimeout(function () { scaduto = true; if (g === NN.gen && riserva) parla(riserva); }, 1500);
    NN.fine = Date.now() + 1500;   // finché non parte, conta come «sta parlando»
    // (il primo pezzo è il numero: se manca quello, meglio la voce del telefono intera che il solo modo di dire)
    Promise.all(pezzi.map(function (k) { return haNonno(k) ? apriNonno(c, k) : null; })).then(function (bufs) {
      clearTimeout(tR);
      if (g !== NN.gen || scaduto) return;
      if (!bufs[0]) { if (riserva) parla(riserva); NN.fine = 0; return; }
      bufs = bufs.filter(Boolean);
      var t = c.currentTime + 0.2;   // dopo il «din» del numero che esce
      bufs.forEach(function (b, i) {
        var s = c.createBufferSource(); s.buffer = b; s.connect(c.destination);
        try { s.start(t); } catch (e) {}
        NN.src.push(s);
        t += b.duration + (i < bufs.length - 1 ? 0.35 : 0);
      });
      NN.fine = Date.now() + Math.round((t - c.currentTime) * 1000);
    });
  }
  function parlaNonno() { return NN.fine > Date.now() ? NN.fine - Date.now() : 0; }   // ms che mancano alla fine della voce

  // =========================================================
  //  LE REGOLE (senza grafica): le cartelle a serie, i premi, il piatto
  // =========================================================
  // i numeri di una colonna: 1-9, 10-19, …, 70-79, 80-90
  function colonna(c) { var a = c === 0 ? 1 : c * 10, b = c === 8 ? 90 : c * 10 + 9, l = []; for (var x = a; x <= b; x++) l.push(x); return l; }
  // una SERIE di 6 cartelle come quelle di carta: ogni numero da 1 a 90 una volta sola, ogni cartella 15 numeri
  // (5 per riga), in ogni colonna da 1 a 3 numeri, dall'alto in basso in ordine. Cartella = 27 caselle (0 = vuota), riga per riga
  function serie() {
    for (var prova = 0; prova < 200; prova++) {
      var s = serieProva(); if (s) return s;
    }
    throw new Error("serie");
  }
  function serieProva() {
    var cont = [], c, i;   // cont[cartella][colonna] = quanti numeri
    for (i = 0; i < 6; i++) { cont.push([]); for (c = 0; c < 9; c++) cont[i].push(1); }
    // i numeri in più di ogni colonna (oltre all'uno per cartella): 3, 4×7, 5 = 36, sei per cartella
    var extra = []; for (c = 0; c < 9; c++) for (i = 0; i < colonna(c).length - 6; i++) extra.push(c);
    extra = mescola(extra);
    var resto = [6, 6, 6, 6, 6, 6];
    for (var e = 0; e < extra.length; e++) {
      c = extra[e];
      var ok = [];
      for (i = 0; i < 6; i++) if (resto[i] > 0 && cont[i][c] < 3) ok.push(i);
      if (!ok.length) return null;
      // prima le cartelle con più posto (così non si resta bloccati in fondo)
      var max = Math.max.apply(null, ok.map(function (x) { return resto[x]; }));
      ok = ok.filter(function (x) { return resto[x] === max; });
      i = ok[rnd(ok.length)]; cont[i][c]++; resto[i]--;
    }
    var cartelle = [];
    var numCol = []; for (c = 0; c < 9; c++) numCol.push(mescola(colonna(c)));
    for (i = 0; i < 6; i++) {
      var righe = righeDi(cont[i]); if (!righe) return null;
      var cella = []; for (var k = 0; k < 27; k++) cella.push(0);
      for (c = 0; c < 9; c++) {
        var miei = numCol[c].splice(0, cont[i][c]).sort(function (a, b) { return a - b; });
        righe[c].forEach(function (r, j) { cella[r * 9 + c] = miei[j]; });
      }
      cartelle.push(cella);
    }
    return mescola(cartelle);
  }
  // in quali righe vanno i numeri di ogni colonna, perché ogni riga ne abbia 5
  function righeDi(cnt) {
    for (var prova = 0; prova < 300; prova++) {
      var per = [0, 0, 0], out = [], ok = true;
      var ordine = mescola([0, 1, 2, 3, 4, 5, 6, 7, 8]).sort(function (a, b) { return cnt[b] - cnt[a]; });
      var tmp = {};
      for (var j = 0; j < 9 && ok; j++) {
        var c = ordine[j], n = cnt[c];
        var libere = [0, 1, 2].filter(function (r) { return per[r] < 5; });
        if (libere.length < n) { ok = false; break; }
        // le righe con meno numeri prima, un po' a caso
        libere = mescola(libere).sort(function (a, b) { return per[a] - per[b]; });
        var scelte = libere.slice(0, n).sort();
        scelte.forEach(function (r) { per[r]++; });
        tmp[c] = scelte;
      }
      if (!ok || per[0] !== 5 || per[1] !== 5 || per[2] !== 5) continue;
      for (var c2 = 0; c2 < 9; c2++) out.push(tmp[c2]);
      return out;
    }
    return null;
  }
  // n cartelle per una persona (da una serie: tutte diverse, nessun numero ripetuto tra le sue cartelle)
  function cartellePer(n) { return serie().slice(0, Math.max(1, Math.min(6, n))); }
  // il piatto e le quote dei premi in palio
  function premiIniziali(piatto, conTombolino) {
    var q = conTombolino ? QUOTE_TB : QUOTE, l = [], dato = 0;
    PREMI.forEach(function (t) { if (q[t]) { var v = Math.floor(piatto * q[t] / 100); l.push({ t: t, q: v, w: null, n: 0 }); dato += v; } });
    // gli spiccioli che avanzano vanno alla tombola
    l.forEach(function (p) { if (p.t === "tombola") p.q += piatto - dato; });
    return l;
  }
  // dopo il numero x (estratti = tutti, x compreso): chi vince il prossimo premio. carte = { id: [cartella, …] }.
  // Torna i premi vinti con questo numero (di solito nessuno, a volte uno). w = [{ id, c, r }] (r = riga, −1 = tutta)
  function controllaPremi(premi, carte, estratti, x) {
    var usciti = {}; estratti.forEach(function (n) { usciti[n] = 1; });
    var vinti = [];
    for (var guard = 0; guard < 6; guard++) {
      var p = null; premi.forEach(function (q) { if (!p && !q.w) p = q; });
      if (!p) break;
      var w = [], k = QUANTI[p.t];
      Object.keys(carte).forEach(function (id) {
        (carte[id] || []).forEach(function (cell, ci) {
          if (cell.indexOf(x) < 0) return;
          if (k <= 5) {
            for (var r = 0; r < 3; r++) {
              var riga = cell.slice(r * 9, r * 9 + 9);
              if (riga.indexOf(x) < 0) continue;
              var tot = riga.filter(function (v) { return v && usciti[v]; }).length;
              if (tot >= k) w.push({ id: id, c: ci, r: r });
            }
          } else {
            var tutti = cell.every(function (v) { return !v || usciti[v]; });
            if (!tutti) return;
            // il tombolino non va alla stessa cartella che ha fatto tombola
            if (p.t === "tombolino" && premi.some(function (q) { return q.t === "tombola" && q.w && q.w.some(function (y) { return y.id === id && y.c === ci; }); })) return;
            w.push({ id: id, c: ci, r: -1 });
          }
        });
      });
      if (!w.length) break;
      p.w = w; p.n = estratti.length; vinti.push(p);
      // con lo stesso numero si può fare solo un premio di riga (le righe crescono di uno alla volta); tombola e
      // tombolino invece si controllano di nuovo (due cartelle piene insieme: tombola divisa, il tombolino aspetta)
      if (k <= 5) break;
      if (p.t === "tombola") continue;
      break;
    }
    return vinti;
  }
  // quanto prende ognuno di un premio: diviso in parti uguali tra le vincite (due cartelle vincenti = due parti)
  function parti(p) {
    var out = {}, n = (p.w || []).length; if (!n) return out;
    var base = Math.floor(p.q / n), resto = p.q - base * n;
    p.w.forEach(function (w, i) { out[w.id] = (out[w.id] || 0) + base + (i < resto ? 1 : 0); });
    return out;
  }
  function finito(premi) { return premi.every(function (p) { return !!p.w; }); }

  // =========================================================
  //  CHI TIENE LA PARTITA (online): estrae, controlla i premi, tiene i conti e manda la «foto»
  // =========================================================
  function host(t) {
    if (!(window.SGNet && SGNet.disponibile())) return senzaRete(t);
    var imp = t.impostazioni || {};
    var nomeHost = t.nomeProfilo() || "Host";
    var IO = t.mioId || "host";
    var PROVA_PROP = String(nomeHost).trim().toUpperCase() === "IL PAPPONE";
    var MINIMO = PROVA_PROP ? 1 : MIN, VIVI = 1;
    function regole(im) { im = im || {}; return { ritmo: RITMI.hasOwnProperty(im.ritmo) ? im.ritmo : "normale", segna: im.segna === "solo" ? "solo" : "dito", tombolino: im.tombolino !== false, smorfia: idSmorfia(im.smorfia), chiama: im.chiama === "no" || im.chiama === "host" ? im.chiama : "turno" }; }
    var H = { fase: "lobby", codice: "…", pronta: false, partita: 0, rip: 0, imp: regole(imp), mazzo: [], estr: [], premi: [], piatto: 0,
      pausa: false, prossimo: 0, classifica: null, fineAlle: 0, chiama: null, detto: 0, giro: [], vintiOra: 0,
      players: [{ id: IO, nome: nomeHost, omino: t.mioOmino(nomeHost), nc: 2, saldo: 0 }], guarda: [] };
    var carte = {};   // id → [cartelle]: il vice le ha nella copia (non sono segrete, ma vanno solo a chi le gioca)
    var to = null;
    var R = t.ripresa, riprendo = !!(R && R.stato && R.stato.fase && R.stato.fase !== "lobby" && R.stato.players), attesi = [];
    if (riprendo) {
      H = R.stato; H.pronta = false; H.rip = (H.rip || 0) + 1; H.guarda = H.guarda || []; H.giro = H.giro || [];
      if (H.estr && H.detto < H.estr.length) H.detto = H.estr.length;   // (il numero che si stava chiamando: dopo la ripresa lo vedono tutti)
      carte = H.carte || {}; delete H.carte;
      H.players.forEach(function (p) {
        if (p.id !== IO && !p.via && p.id !== (R.daRiserva && R.vecchioHost)) attesi.push(p.id);
        p.forse = false; p.via = p.id !== IO; if (p.id === IO) p.omino = t.mioOmino(p.nome);
      });
    }
    function pById(id) { for (var i = 0; i < H.players.length; i++) if (H.players[i].id === id) return H.players[i]; return null; }
    function presenti() { return H.players.filter(function (p) { return !p.via; }); }
    function ferma() { if (to) { clearTimeout(to); to = null; } }

    t.onRegole = function (im) { if (H.fase !== "lobby") return; H.imp = regole(im); bd(); };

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
        if (H.guarda.some(function (x) { return x.id === id; })) { H.guarda = H.guarda.filter(function (x) { return x.id !== id; }); bd(); return; }
        var p = pById(id); if (!p) return;
        p.forse = false;
        if (H.fase === "lobby") { H.players = H.players.filter(function (x) { return x.id !== id; }); bd(); return; }
        // in partita chi esce resta nei conti (le sue cartelle sono pagate e possono ancora vincere): solo «via»
        p.via = true; bd();
      },
      onMsg: function (id, m) {
        if (!m || !m.t) return;
        if (m.t === "join") {
          var p = pById(id), nome = String(m.nome || "Amico").slice(0, 16);
          if (!p && !t.puoSedersi(id, nome)) {
            if (!H.guarda.some(function (x) { return x.id === id; })) H.guarda.push({ id: id, nome: nome });
            bd(); return;
          }
          // a partita cominciata le cartelle sono già comprate: chi arriva riceve le foto e guarda; alla «Nuova tombola» il
          // suo join (che il collegamento ripete) lo porta in saletta (come nel modello, RITARDATARI «partita»)
          if (!p && H.fase !== "lobby") return;
          if (!p && H.fase === "lobby" && H.players.length < MAX) {
            H.guarda = H.guarda.filter(function (x) { return x.id !== id; });
            H.players.push({ id: id, nome: nome, omino: avatarValido(m.omino), nc: 2, saldo: 0 });
          }
          if (p) { p.forse = false; if (p.via && H.fase !== "lobby") p.via = false; if (!p.omino) p.omino = avatarValido(m.omino); }
          bd();
          if (p && H.fase !== "lobby" && carte[id]) privato(id, { t: "cart", k: H.partita, c: carte[id] });
          return;
        }
        var q = pById(id);
        if (!q) return;
        if (m.t === "nc" && H.fase === "lobby") { q.nc = Math.max(1, Math.min(6, +m.n || 1)); bd(); }
        else if (m.t === "detto" && H.chiama && H.chiama.id === id) dichiara(+m.n);
      }
    }, { ripresa: riprendo });
    if (!rete) return senzaRete(t);
    if (riprendo && rete.codice) H.codice = rete.codice;

    function vm() {
      var adesso = Date.now();
      return { fase: H.fase, codice: H.codice, pronta: H.pronta, partita: H.partita, tiene: IO, rip: H.rip, imp: H.imp,
        estr: H.estr, premi: H.premi, piatto: H.piatto, pausa: !!H.pausa, classifica: H.classifica, respiro: H.respiro || 0,
        // i secondi che mancano (non l'ora): il prossimo numero, a mano
        resta: H.fase === "gioco" && H.prossimo ? Math.max(0, Math.ceil((H.prossimo - adesso) / 1000)) : 0,
        players: H.players.map(function (p) { return { id: p.id, nome: p.nome, nc: p.nc, saldo: p.saldo, via: !!p.via, forse: !!p.forse, omino: H.fase === "lobby" ? (p.omino || null) : piccolo(p.omino) }; }),
        // chi chiama a voce il numero appena uscito (gli altri lo vedono quando l'ha detto: detto = quanti numeri vedono tutti)
        chiama: H.fase === "gioco" ? H.chiama : null, detto: H.fase === "lobby" ? 0 : H.detto,
        // le cartelle di tutti (non sono segrete: alla tombola vera si vedono sul tavolo), per «🔥 Chi è vicino» e per sbirciare
        carte: H.fase === "lobby" ? null : corte(),
        guarda: H.guarda };
    }
    function corte() { var o = {}; Object.keys(carte).forEach(function (id) { o[id] = carte[id].map(function (c) { return c.join(","); }); }); return o; }
    function privato(id, m) {
      if (id === IO) { cbHost.cart = { k: m.k, c: m.c }; return; }
      m.to = id; rete.inviaVeloce(m);
    }
    function ricorda() {
      if (H.fase === "lobby") return t.ricorda(null);
      var s = {};
      Object.keys(H).forEach(function (x) { s[x] = H[x]; });
      s.players = H.players.map(function (p) { return { id: p.id, nome: p.nome, nc: p.nc, saldo: p.saldo, via: !!p.via, omino: piccolo(p.omino) }; });
      s.carte = carte;
      t.ricorda(s);
    }
    function bd() { var v = vm(); rete.invia({ t: "vm", vm: v }); ricorda(); disegna(t, v, cbHost); }

    // ----- la partita -----
    function comincia() {
      if (H.fase !== "lobby" || presenti().length < MINIMO) return;
      H.players = presenti();
      H.fase = "gioco"; H.partita++; H.classifica = null; H.estr = []; H.pausa = false; H.respiro = 0; H.chiama = null; H.detto = 0; H.giro = [];
      H.mazzo = mescola(colonna(0).concat(colonna(1), colonna(2), colonna(3), colonna(4), colonna(5), colonna(6), colonna(7), colonna(8)));
      carte = {}; H.piatto = 0;
      H.players.forEach(function (p) { p.nc = Math.max(1, Math.min(6, p.nc || 1)); carte[p.id] = cartellePer(p.nc); p.saldo = -p.nc * COSTO; H.piatto += p.nc * COSTO; });
      H.premi = premiIniziali(H.piatto, H.imp.tombolino);
      H.players.forEach(function (p) { privato(p.id, { t: "cart", k: H.partita, c: carte[p.id] }); });
      if (t.aCheSiamo) t.aCheSiamo("Si estrae: 0 su 90");
      programma(2500);
      bd();
    }
    // il prossimo numero: da solo col ritmo, oppure a mano (con un tempo massimo: nessuna schermata ferma)
    function programma(ms) {
      ferma();
      if (H.fase !== "gioco") return;
      var r = PROVA.ms || RITMI[H.imp.ritmo];
      if (H.pausa) { H.prossimo = 0; return; }
      if (!r) { H.prossimo = Date.now() + (ms || 0) + T_MANO * 1000; to = setTimeout(estrai, (ms || 0) + T_MANO * 1000 + 600); return; }
      H.prossimo = 0;
      to = setTimeout(estrai, ms != null ? ms : r);
    }
    // chi chiama il prossimo numero: sempre chi tiene la partita, oppure a turno (mai la stessa persona finché non hanno
    // chiamato tutti, poi il giro ricomincia mescolato; chi è uscito salta il turno)
    function chiChiama() {
      var m = H.imp.chiama;
      if (m === "host") return IO;
      if (m !== "turno") return null;
      var vivi = presenti().filter(function (p) { return !p.forse; }).map(function (p) { return p.id; });
      if (!vivi.length) return null;
      for (var g = 0; g < 2; g++) {
        while (H.giro.length) { var id = H.giro.shift(); if (vivi.indexOf(id) >= 0) return id; }
        var ultimo = H.chiama && H.chiama.id;
        H.giro = mescola(vivi);
        // (il primo del giro nuovo non è chi ha chiamato per ultimo)
        if (H.giro.length > 1 && H.giro[0] === ultimo) { H.giro.push(H.giro.shift()); }
      }
      return null;
    }
    function estrai() {
      ferma();
      if (H.fase !== "gioco" || !H.mazzo.length) return;
      if (H.chiama && H.detto < H.estr.length) return;   // (si sta ancora chiamando il numero di prima)
      var x = H.mazzo.shift();
      H.estr.push(x);
      var vinti = controllaPremi(H.premi, carte, H.estr, x);
      vinti.forEach(function (p) { var pt = parti(p); Object.keys(pt).forEach(function (id) { var q = pById(id); if (q) q.saldo += pt[id]; }); });
      H.vintiOra = vinti.length;
      if (t.aCheSiamo) t.aCheSiamo("Estratti " + H.estr.length + " su 90");
      var chi = chiChiama();
      H.chiama = chi ? { id: chi, n: H.estr.length } : null;
      if (chi) {
        // il numero esce PRIMA sul telefono di chi chiama: lo dice a voce, tocca «Detto!» (o passa il tempo) e lo vedono tutti
        H.detto = H.estr.length - 1;
        bd();
        to = setTimeout(function () { dichiara(H.estr.length); }, SCUOTI + T_CHIAMA);
        return;
      }
      H.detto = H.estr.length;
      dopoUscita(false);
    }
    function dichiara(n) {
      if (H.fase !== "gioco" || !H.chiama || n !== H.estr.length || H.detto >= n) return;
      ferma(); H.detto = n;
      dopoUscita(true);
    }
    // il numero lo vedono tutti: la festa, poi il prossimo (o la classifica)
    function dopoUscita(chiamato) {
      var vinti = H.vintiOra;
      var scuoti = chiamato ? 0 : SCUOTI;
      if (finito(H.premi) || !H.mazzo.length) {
        // l'ultimo premio: si vede la festa, poi la classifica
        H.fineAlle = Date.now() + scuoti + 4200;
        bd();
        to = setTimeout(fine, scuoti + 4200);
        return;
      }
      var r = PROVA.ms || RITMI[H.imp.ritmo];
      bd();
      programma((r || 0) + scuoti + (vinti ? PAUSA_PREMIO : 0) - (r ? 0 : scuoti));
      if (!r) { H.prossimo = Date.now() + scuoti + (vinti ? PAUSA_PREMIO : 0) + T_MANO * 1000; bd(); }
    }
    // a mano: il tasto di chi estrae (non prima che il numero di prima si sia visto)
    var ultimoTocco = 0;
    function estraiAMano() {
      if (H.fase !== "gioco" || H.pausa || (H.chiama && H.detto < H.estr.length)) return;
      if (Date.now() - ultimoTocco < SCUOTI + 300) return;
      ultimoTocco = Date.now(); estrai();
    }
    function pausa() {
      if (H.fase !== "gioco") return;
      H.pausa = !H.pausa;
      if (H.pausa) { ferma(); H.prossimo = 0; } else programma(1200);
      bd();
    }
    function fine() {
      ferma();
      var ord = H.players.slice().sort(function (a, b) { return b.saldo - a.saldo; });
      H.classifica = ord.map(function (p) { return { id: p.id, nome: p.nome, punti: p.saldo, pos: 1 + ord.filter(function (q) { return q.saldo > p.saldo; }).length }; });
      H.fase = "fine";
      bd();
      if (t.risultato) t.risultato(H.classifica.map(function (r) { return { nome: r.nome, pos: r.pos }; }));
    }
    function nuova() {
      if (H.fase !== "fine") return;
      ferma(); H.fase = "lobby"; H.classifica = null; H.estr = []; H.premi = []; H.piatto = 0;
      H.players = presenti(); H.players.forEach(function (p) { p.saldo = 0; });
      bd();
    }
    t.onRivincita = nuova;

    // ----- la ripresa: qualche secondo di respiro, poi si continua da dove si era (i numeri usciti restano) -----
    var nRespiri = 0;
    function riprendi() {
      if (H.fase === "fine") return bd();
      H.respiro = Date.now() + RESPIRO * 1000; H.pausa = false;
      bd();
      to = setTimeout(dopoRespiro, RESPIRO * 1000);
    }
    function dopoRespiro() {
      to = null;
      var tutti = attesi.every(function (id) { var p = pById(id); return !p || !p.via; });
      if (!tutti && ++nRespiri < 3) { H.respiro = Date.now() + RESPIRO * 1000; bd(); to = setTimeout(dopoRespiro, RESPIRO * 1000); return; }
      H.respiro = 0;
      if (finito(H.premi) || !H.mazzo.length) return fine();
      bd(); programma(1500);
    }

    var cbHost = { sonoHost: true, myId: IO, cart: null, minimo: MINIMO, onComincia: comincia, onNuova: nuova, onEstrai: estraiAMano, onPausa: pausa,
      onDetto: function (n) { if (H.chiama && H.chiama.id === IO) dichiara(n); },
      onCartelle: function (n) { var p = pById(IO); if (p && H.fase === "lobby") { p.nc = Math.max(1, Math.min(6, n)); bd(); } },
      onEsci: function () {
        function via() { ferma(); t.ricorda(null); rete.chiudi(); t.esci(); }
        if (H.fase === "gioco") return t.conferma("Chiudere la tombola per tutti?", "Gli amici tornano alla home.", "Chiudi", via);
        via();
      } };
    if (riprendo && carte[IO]) cbHost.cart = { k: H.partita, c: carte[IO] };
    if (riprendo) riprendi(); else bd();
  }

  // =========================================================
  //  OSPITE: disegna le foto, riceve le sue cartelle e manda solo le sue scelte
  // =========================================================
  function ospite(t, codice) {
    if (!(window.SGNet && SGNet.disponibile())) return senzaRete(t);
    var S = { rete: null, myId: null, nome: "", vm: null };
    function manda(m) { if (S.rete) S.rete.invia(m); }
    var cb = { sonoHost: false, myId: null, cart: null,
      onCartelle: function (n) { manda({ t: "nc", n: n }); },
      onDetto: function (n) { manda({ t: "detto", n: n }); },
      onEsci: function () {
        function via() { if (S.rete) S.rete.chiudi(); t.esci(); }
        if (t.guarda) return t.conferma("Smetti di guardare?", null, "Esci", via);
        if (S.vm && S.vm.fase === "gioco") return t.conferma("Uscire dalla tombola?", "Le tue cartelle restano in gioco.", "Esci", via);
        via();
      } };
    if (t.nomeProfilo()) { S.nome = t.nomeProfilo(); collega(); } else chiediNome();
    function chiediNome() {
      var s = t.schermata({ icona: "🧺", titolo: "Entra nella tombola", sotto: "Stanza " + String(codice).toUpperCase(), indietro: t.esci });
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
          else if (m.t === "cart") { if (!cb.cart || cb.cart.k !== m.k || JSON.stringify(cb.cart.c) !== JSON.stringify(m.c)) { cb.cart = { k: m.k, c: m.c }; if (S.vm) disegna(t, S.vm, cb); } }
        },
        onChiuso: function (perche) { errore(t, perche && perche.sparito ? "L'host non è tornato: la stanza è chiusa." : "L'host ha chiuso la tombola."); },
        onErrore: function () { if (S.rete) S.rete.chiudi(); erroreRete(t, "Non riesco a entrare nella stanza.", collega); }
      });
      if (!S.rete) senzaRete(t);
    }
    function attesa() {
      var s = t.schermata({ icona: "🧺", titolo: "Entro nella tombola…", sotto: "Stanza " + String(codice).toUpperCase(), indietro: t.esci });
      s._contenuto.appendChild(t.el("p", { class: "modulo-nota", style: "text-align:center;margin-top:24px", text: "Collegamento in corso…" }));
      t.mostra(s);
    }
  }

  // =========================================================
  //  DISEGNO ONLINE (uguale per tutti): saletta, gioco, fine
  // =========================================================
  var UI = null, FIN = null;
  function lasciaUI() { if (UI) fermaTimer(UI); UI = null; zitto(); }
  function disegna(t, vm, cb) {
    cb.vm = vm;
    if (vm.fase === "lobby") { lasciaUI(); FIN = null; return lobby(t, vm, cb); }
    if (vm.fase === "fine") {
      lasciaUI();
      var kf = "fine|" + vm.partita;
      if (FIN && FIN.k === kf && FIN.t === t && document.body.contains(FIN.s)) return;
      FIN = { k: kf, t: t, s: finale(t, vm, cb) };
      return;
    }
    FIN = null;
    if (!UI || UI.t !== t || !document.body.contains(UI.s)) { lasciaUI(); UI = creaSchermo(t, cb); }
    aggiorna(UI, vm, cb);
  }
  function lobby(t, vm, cb) {
    stile();
    var io = null; vm.players.forEach(function (p) { if (p.id === cb.myId) io = p; });
    var guardano = vm.guarda || [], guardo = guardano.some(function (p) { return p.id === cb.myId; });
    var extra = [], el = t.el;
    var piatto = vm.players.reduce(function (s, p) { return s + (p.nc || 1) * COSTO; }, 0);
    if (io && !t.guarda) {
      // le mie cartelle: da 1 a 6 (si comprano coi castagne, 10 l'una)
      var box = el("div", { class: "tb-compra" }, [el("div", { class: "tb-compra-t", text: "🎟️ Quante cartelle vuoi?" })]);
      var riga = el("div", { class: "tb-compra-r" });
      for (var n = 1; n <= 6; n++) (function (n) {
        riga.appendChild(el("button", { class: "tb-nc" + (io.nc === n ? " attiva" : ""), text: String(n), onclick: function () { FX.tocco(); cb.onCartelle(n); } }));
      })(n);
      box.appendChild(riga);
      box.appendChild(el("div", { class: "tb-compra-s", text: "🌰 " + COSTO + " castagne a cartella · tu ne spendi " + fmtN((io.nc || 1) * COSTO) }));
      extra.push(box);
    }
    var im = vm.imp || {};
    extra.push(el("p", { class: "modulo-nota", style: "text-align:center", text: "🌰 Nel piatto: " + fmtN(piatto) + " castagne · " + (im.tombolino ? "ambo, terno, quaterna, cinquina, tombola e tombolino" : "ambo, terno, quaterna, cinquina e tombola") }));
    if (guardano.length) extra.push(el("p", { class: "modulo-nota", text: "👀 Guardano: " + guardano.map(function (p) { return p.id === cb.myId ? "tu" : p.nome; }).join(", ") }));
    t.lobby({ host: cb.sonoHost, codice: vm.codice, pronta: vm.pronta, min: cb.minimo || MIN,
      vuoti: Math.max(0, (cb.minimo || MIN) - vm.players.length),
      giocatori: vm.players.map(function (p, i) { return { id: p.id, nome: p.nome + " · " + (p.nc || 1) + "🎟️", omino: p.omino || null, host: vm.tiene ? p.id === vm.tiene : i === 0, tu: p.id === cb.myId }; }),
      extra: extra,
      spettatore: t.guarda ? "👀 Guardi soltanto" : guardo ? "👀 Questa volta guardi" : !cb.sonoHost && !io && vm.players.length >= MAX ? "👀 La stanza è piena: guardi la tombola" : false,
      attesa: "Aspetta che l'host cominci!", onComincia: cb.onComincia, onEsci: cb.onEsci });
  }
  function svuota(n) { while (n.firstChild) n.removeChild(n.firstChild); }
  function fermaTimer(ui) { (ui.timer || []).forEach(function (x) { clearTimeout(x); clearInterval(x); }); ui.timer = []; }
  function nomeDi(vm, id, cb) { var p = null; (vm.players || []).forEach(function (x) { if (x.id === id) p = x; }); return !p ? "Qualcuno" : id === cb.myId ? "Tu" : p.nome; }

  // quanti numeri vede questo telefono: chi chiama vede subito l'ultimo, gli altri quando l'ha detto (vm.detto)
  function visibili(vm, cb) {
    var n = (vm.estr || []).length;
    if (vm.chiama && vm.chiama.n === n && (vm.detto || 0) < n && cb.myId !== vm.chiama.id) return n - 1;
    return n;
  }
  function staChiamando(vm, cb) { var n = (vm.estr || []).length; return !!(vm.chiama && vm.chiama.n === n && (vm.detto || 0) < n && cb.myId === vm.chiama.id); }
  // le cartelle dalla foto (stringhe «3,0,21,…») o dal messaggio privato
  function leggiCarte(l) { return (l || []).map(function (s) { return String(s).split(",").map(function (x) { return +x || 0; }); }); }
  function mieCarte(vm, cb) { if (cb.cart && cb.cart.c && cb.cart.k === vm.partita) return cb.cart.c; return vm.carte && vm.carte[cb.myId] ? leggiCarte(vm.carte[cb.myId]) : null; }

  // ---- i pezzi comuni (online e cartellone): la pallina col numero e la smorfia, il tabellone 1-90, una cartella ----
  function pallina(el) {
    var num = el("b", { class: "tb-num" }), sm = el("div", { class: "tb-sm" }), smt = el("div", { class: "tb-smt" }), sms = el("div", { class: "tb-sms" });
    var box = el("div", { class: "tb-palco" }, [el("div", { class: "tb-ball" }, [el("span", { class: "tb-ball-luce" }), num]), el("div", { class: "tb-palco-tx" }, [sm, smt, sms])]);
    return { box: box, num: num, sm: sm, smt: smt, sms: sms, n: null,
      // il panariello che si scuote (testo: «🗣️ Luca chiama il numero…» mentre un altro lo sta dicendo)
      scuoti: function (testo) { box.classList.remove("esce"); box.classList.add("scuote"); setTx(num, ""); setTx(sm, testo || "🧺 Si scuote il panariello…"); setTx(smt, ""); setTx(sms, ""); },
      mostra: function (x, cat, festa, chiamo) {
        box.classList.remove("scuote"); box.classList.remove("esce"); void box.offsetWidth; if (festa !== false) box.classList.add("esce");
        box.classList.toggle("chiamo", !!chiamo);
        setTx(num, x ? String(x) : "");
        var f = x ? smorfia(cat, x) : null;
        setTx(sm, x ? (chiamo ? "🗣️ Dillo a voce: " + art(x) + "!" : "È uscito… " + art(x) + "!") : "Si comincia!");
        setTx(smt, f ? (f.vera ? "«" + f.t + "»" : f.t) : "");
        setTx(sms, f ? f.s : "");
        box.classList.toggle("con-smorfia", !!f);
      } };
  }
  function tabellone(el) {
    var g = el("div", { class: "tb-tab" }), celle = [];
    for (var r = 0; r < 9; r++) for (var c = 0; c < 10; c++) {
      var n = r * 10 + c + 1, d = el("div", { class: "tb-tc" + (c === 4 ? " sx" : "") + (r === 2 || r === 5 ? " sotto" : ""), text: String(n) });
      celle[n] = d; g.appendChild(d);
    }
    var usciti = {};
    return { box: g, agg: function (estr) {
      var ora = {}; estr.forEach(function (x) { ora[x] = 1; });
      for (var n = 1; n <= 90; n++) { var u = !!ora[n]; if (!!usciti[n] !== u) celle[n].classList.toggle("on", u); }
      usciti = ora;
      g.querySelectorAll(".ult").forEach(function (x) { x.classList.remove("ult"); });
      var l = estr[estr.length - 1]; if (l) celle[l].classList.add("ult");
    } };
  }
  // una cartella: 27 caselle (0 = vuota); onTocca null = solo da guardare (le cartelle degli amici)
  function cartella(el, cell, ci, onTocca) {
    var g = el("div", { class: "tb-cart" + (onTocca ? "" : " sola") }), celle = [];
    cell.forEach(function (n, i) {
      var d = el("div", { class: "tb-cc" + (n ? "" : " vuota"), text: n ? String(n) : "" });
      if (n && onTocca) d.onclick = function () { onTocca(n, ci, d); };
      celle.push(d); g.appendChild(d);
    });
    return { box: g, celle: celle, cell: cell };
  }

  function creaSchermo(t, cb) {
    stile();
    var el = t.el, s = t.schermata({}); s.classList.add("tb-piena");
    var ui = { t: t, s: s, cb: cb, timer: [], k: null, kCart: null, nVisti: -1, premiVisti: {}, segni: {}, quando: {}, chiaveSegni: null, tabAperto: false, spio: null };
    var esci = el("button", { class: "tb-esci", "aria-label": "Esci", text: "‹", onclick: cb.onEsci });
    ui.info = el("div", { class: "tb-info" });
    ui.btTab = el("button", { class: "tb-mini", text: "🔢 Tabellone", onclick: function () { ui.tabAperto = !ui.tabAperto; ui.wrap.classList.toggle("tab-su", ui.tabAperto); setTx(ui.btTab, ui.tabAperto ? "🎟️ Cartelle" : "🔢 Tabellone"); adatta(ui); } });
    ui.btPausa = el("button", { class: "tb-mini", text: "⏸", onclick: function () { if (cb.onPausa) cb.onPausa(); } });
    ui.pal = pallina(el);
    ui.ultimi = el("div", { class: "tb-ultimi" });
    ui.premi = el("div", { class: "tb-premi" });
    // «🔥 Chi è vicino»: chi sta per fare il prossimo premio; si tocca per sbirciare le cartelle degli amici
    ui.vicino = el("button", { class: "tb-vicino", onclick: function () { apriSpia(ui, null); } });
    ui.cartBox = el("div", { class: "tb-carte" });
    ui.tab = tabellone(el);
    ui.tabBox = el("div", { class: "tb-tabbox" }, [ui.tab.box]);
    ui.mezzo = el("div", { class: "tb-mezzo" }, [ui.cartBox, ui.tabBox]);
    ui.piede = el("div", { class: "tb-piede" });
    ui.festa = el("div", { class: "tb-festa" });
    ui.spia = el("div", { class: "tb-spia" });
    ui.targa = !!t.guarda && !t.eliminazione;
    ui.wrap = el("div", { class: "tb-scena" + (ui.targa ? " tb-con-targa" : "") }, [
      el("div", { class: "tb-barra" }, [esci, ui.info, ui.btTab, ui.btPausa]),
      el("div", { class: "tb-alto" }, [ui.pal.box, ui.ultimi]),
      ui.premi, ui.vicino, ui.mezzo, ui.piede, ui.festa, ui.spia ]);
    s._contenuto.appendChild(ui.wrap);
    t.mostra(s);
    var ro = function () { if (!document.body.contains(s)) { window.removeEventListener("resize", ro); return; } adatta(ui); stringiPremi(ui.premi); if (ui.spio) { ui.spia.__k = null; disegnaSpia(ui); } };
    window.addEventListener("resize", ro);
    return ui;
  }
  // i segni sulle cartelle: su questo telefono (si ricordano se si ricarica)
  function chiaveSegni(vm) { return "sg-tombola-segni|" + vm.codice + "|" + vm.partita; }
  function aggiorna(ui, vm, cb) {
    var el = ui.t.el, im = vm.imp || {}, io = null;
    vm.players.forEach(function (p) { if (p.id === cb.myId) io = p; });
    ui.guardo = !io;
    ui.vm = vm;
    var tot = (vm.estr || []).length, n = visibili(vm, cb), ult = vm.estr[n - 1];
    var chiamo = staChiamando(vm, cb), aspetto = tot > n;
    setTx(ui.info, (ui.guardo ? "👀 Guardi · " : "") + n + "/90 · 🌰 " + fmtN(vm.piatto));
    ui.btPausa.style.display = cb.sonoHost ? "" : "none";
    setTx(ui.btPausa, vm.pausa ? "▶" : "⏸");
    // le mie cartelle (quando arrivano o cambia la partita)
    var mie = ui.guardo ? null : mieCarte(vm, cb);
    var kc = vm.partita + "|" + (mie ? JSON.stringify(mie) : "-");
    if (kc !== ui.kCart) {
      ui.kCart = kc; svuota(ui.cartBox); ui.carte = [];
      var ks = chiaveSegni(vm);
      if (ui.chiaveSegni !== ks) { ui.chiaveSegni = ks; ui.segni = leggi(ks) || {}; ui.quando = {}; }
      if (mie) {
        ui.wrap.classList.remove("solo-tab"); ui.btTab.style.display = "";
        mie.forEach(function (cell, ci) {
          var c = cartella(el, cell, ci, function (num, ci2, d) {
            if (im.segna === "solo") return;
            if ((ui.vm.estr || []).slice(0, ui.mostrati || 0).indexOf(num) < 0 && !ui.segni[num]) { d.classList.remove("no"); void d.offsetWidth; d.classList.add("no"); return; }   // non è ancora uscito
            ui.segni[num] = !ui.segni[num]; scrivi(ui.chiaveSegni, ui.segni); FX.tocco(); vibra(15); segna(ui, ui.vm);
          });
          ui.carte.push(c); ui.cartBox.appendChild(c.box);
        });
      } else {
        // chi guarda: al posto delle cartelle il tabellone
        ui.wrap.classList.add("tab-su"); ui.wrap.classList.add("solo-tab"); ui.tabAperto = true; ui.btTab.style.display = "none";
      }
      ui.cartBox.setAttribute("data-n", String(ui.carte.length));
      ui.nVisti = -1;
      adatta(ui);
    }
    // un altro sta chiamando il numero: il panariello si scuote finché non l'ha detto
    var ka = aspetto ? vm.partita + "|" + tot : null;
    if (ka && ui.kAspetto !== ka) {
      ui.kAspetto = ka;
      if (ui.tUscita) { clearTimeout(ui.tUscita); ui.tUscita = null; }
      ui.pal.scuoti("🗣️ " + nomeDi(vm, vm.chiama.id, cb) + " chiama il numero…"); FX.panariello(SCUOTI);
    }
    // il numero nuovo: il panariello, poi il numero (chi arriva o ricarica lo vede subito, senza scuotere)
    if (n !== ui.nVisti) {
      var primo = ui.nVisti < 0, dopoAttesa = ui.kAspetto === vm.partita + "|" + n;
      ui.nVisti = n;
      if (ui.tUscita) { clearTimeout(ui.tUscita); ui.tUscita = null; }
      if (!n) { if (!aspetto) ui.pal.mostra(null, null, false); }
      else if (primo) { if (!aspetto) ui.pal.mostra(ult, im.smorfia, false, chiamo); mostraUscito(ui, vm, true, n); }
      else if (dopoAttesa) { ui.kAspetto = null; ui.pal.mostra(ult, im.smorfia, true, false); FX.esce(); mostraUscito(ui, vm, false, n); }
      else {
        ui.pal.scuoti(); FX.panariello(SCUOTI);
        ui.tUscita = setTimeout(function () {
          ui.tUscita = null; if (!document.body.contains(ui.s)) return;
          ui.pal.mostra(ult, im.smorfia, true, staChiamando(ui.vm, ui.cb)); FX.esce();
          if (staChiamando(ui.vm, ui.cb)) vibra([30, 40, 30]);
          mostraUscito(ui, ui.vm, false, n);
        }, SCUOTI);
        ui.timer.push(ui.tUscita);
      }
    } else if (!ui.tUscita && !aspetto) { ui.pal.box.classList.toggle("chiamo", chiamo); mostraUscito(ui, vm, true, n); }
    premi(ui, vm, cb);
    vicino(ui, vm, cb);
    piede(ui, vm, cb);
    if (ui.spio) disegnaSpia(ui);
  }
  function t_guardo(ui, vm, cb) { return ui.t.guarda ? "👀 Guardi la tombola" : "👀 Questa tombola la guardi: giochi dalla prossima"; }
  // dopo che il numero si è visto: tabellone, ultimi numeri, segni, premi nuovi (con la festa)
  function mostraUscito(ui, vm, silenzio, n) {
    var estr = (vm.estr || []).slice(0, n);
    ui.tab.agg(estr);
    var u = estr.slice(-6, -1).reverse();
    var ku = u.join(",");
    if (ui.kUlt !== ku) { ui.kUlt = ku; svuota(ui.ultimi); u.forEach(function (x) { ui.ultimi.appendChild(ui.t.el("span", { class: "tb-u", text: String(x) })); }); }
    ui.mostrati = n;
    segna(ui, vm);
    premi(ui, vm, ui.cb);
    vicino(ui, vm, ui.cb);
    if (ui.spio) disegnaSpia(ui);
    // la festa: i premi vinti con l'ultimo numero (una volta sola, mai a chi arriva dopo)
    (vm.premi || []).forEach(function (p) {
      var k = vm.partita + "|" + p.t;
      if (!p.w || p.n > n || ui.premiVisti[k]) return;
      ui.premiVisti[k] = 1;
      if (silenzio || p.n !== n) return;
      festa(ui, vm, p);
    });
  }
  // i segni: col dito (il numero uscito sulla mia cartella luccica; se mi dimentico, dopo qualche secondo si segna da solo)
  // o tutti da soli (⚙️)
  function segna(ui, vm) {
    if (!ui.carte) return;
    var usciti = {}; (vm.estr || []).slice(0, ui.mostrati == null ? 0 : ui.mostrati).forEach(function (x) { usciti[x] = 1; });
    var solo = (vm.imp || {}).segna === "solo", ult = vm.estr[(ui.mostrati || 0) - 1], ora = Date.now(), aspetta = 0, cambiato = false;
    ui.carte.forEach(function (c) {
      c.cell.forEach(function (n, i) {
        if (!n) return;
        if (!solo && usciti[n] && !ui.segni[n]) {
          if (!ui.quando[n]) ui.quando[n] = ora;
          if (ora - ui.quando[n] >= AUTOSEGNA) { ui.segni[n] = "auto"; cambiato = true; }
          else aspetta = Math.max(aspetta, AUTOSEGNA - (ora - ui.quando[n]));
        }
        var d = c.celle[i], fatto = solo ? !!usciti[n] : !!ui.segni[n] && !!usciti[n];
        d.classList.toggle("segnato", fatto);
        d.classList.toggle("auto", fatto && ui.segni[n] === "auto");
        d.classList.toggle("da", !solo && !!usciti[n] && !ui.segni[n]);   // uscito ma non ancora segnato: luccica
        d.classList.toggle("ult", n === ult);
      });
    });
    if (cambiato) scrivi(ui.chiaveSegni, ui.segni);
    if (aspetta && !ui.tAuto) { ui.tAuto = setTimeout(function () { ui.tAuto = null; if (document.body.contains(ui.s)) segna(ui, ui.vm); }, aspetta + 80); ui.timer.push(ui.tAuto); }
  }
  // la striscia dei premi: in palio la quota, vinti i nomi
  function premi(ui, vm, cb) {
    var el = ui.t.el, l = vm.premi || [], m = ui.mostrati || 0, k = JSON.stringify(l.map(function (p) { return [p.t, p.q, p.w && p.n <= m ? p.w.map(function (w) { return w.id; }) : 0]; }));
    if (ui.kPremi === k) return; ui.kPremi = k;
    svuota(ui.premi);
    var prossimo = null;
    l.forEach(function (p) {
      var visto = p.w && p.n <= m;
      if (!visto && !prossimo) prossimo = p.t;
      var nomi = visto ? uniche(p.w.map(function (w) { return nomeDi(vm, w.id, cb); })) : null;
      var mio = visto && p.w.some(function (w) { return w.id === cb.myId; });
      ui.premi.appendChild(el("div", { class: "tb-pr" + (visto ? " vinto" : "") + (p.t === prossimo ? " palio" : "") + (mio ? " mio" : "") }, [
        el("b", { text: NOME_PREMIO[p.t] }),
        el("span", { text: visto ? elenco(nomi) : "🌰 " + fmtN(p.q) }) ]));
    });
    stringiPremi(ui.premi);
  }
  // mai «…»: prima si rimpicciolisce la scritta (fino a 8 px), poi i premi vanno su due righe, i nomi vanno a capo
  function stringiPremi(box) {
    if (!box || !box.offsetParent) { if (box) requestAnimationFrame(function () { if (box.offsetParent) stringiPremi(box); }); return; }
    box.classList.remove("due");
    for (var giro = 0; giro < 2; giro++) {
      var largo = true;
      [].forEach.call(box.children, function (pr) {
        [].forEach.call(pr.children, function (x) {
          var f = x.tagName === "B" ? 11.2 : 11;
          x.style.fontSize = f + "px";
          while (f > 8 && (x.scrollWidth > pr.clientWidth - 4 || (x.tagName === "SPAN" && x.scrollHeight > f * 2.6))) { f -= 0.5; x.style.fontSize = f + "px"; }
          if (x.scrollWidth > pr.clientWidth - 4) largo = false;   // (anche un nome lungo che non ci sta: due righe di premi)
        });
      });
      if (largo || giro) break;
      box.classList.add("due");
    }
  }
  function uniche(l) { var o = []; l.forEach(function (x) { if (o.indexOf(x) < 0) o.push(x); }); return o; }
  // chi è più vicino al prossimo premio, coi soli numeri che si vedono (mai quello che si sta ancora chiamando)
  function vicinanza(vm, n) {
    var usc = {}; (vm.estr || []).slice(0, n).forEach(function (x) { usc[x] = 1; });
    var p = null; (vm.premi || []).forEach(function (q) { if (!p && !(q.w && q.n <= n)) p = q; });
    if (!p || !vm.carte) return null;
    var k = QUANTI[p.t], tomb = null; (vm.premi || []).forEach(function (q) { if (q.t === "tombola" && q.w && q.n <= n) tomb = q; });
    var out = [];
    Object.keys(vm.carte).forEach(function (id) {
      var best = 99;
      leggiCarte(vm.carte[id]).forEach(function (cell, ci) {
        if (p.t === "tombolino" && tomb && tomb.w.some(function (w) { return w.id === id && w.c === ci; })) return;
        if (k <= 5) for (var r = 0; r < 3; r++) { var c = cell.slice(r * 9, r * 9 + 9).filter(function (v) { return v && usc[v]; }).length; best = Math.min(best, Math.max(1, k - c)); }
        else best = Math.min(best, Math.max(1, cell.filter(function (v) { return v && !usc[v]; }).length));
      });
      if (best < 99) out.push({ id: id, manca: best });
    });
    out.sort(function (a, b) { return a.manca - b.manca; });
    return { premio: p.t, l: out };
  }
  function vicino(ui, vm, cb) {
    var v = vicinanza(vm, ui.mostrati == null ? visibili(vm, cb) : ui.mostrati), tx = "👀 Le cartelle degli amici";
    if (v && v.l.length) {
      var min = v.l[0].manca, chi = v.l.filter(function (x) { return x.manca === min; });
      if (min <= 2) {
        var nomi = chi.slice(0, 3).map(function (x) { return nomeDi(vm, x.id, cb); }), solo = chi.length === 1;
        var io = solo && chi[0].id === cb.myId;
        tx = "🔥 " + elenco(nomi) + (chi.length > 3 ? " e altri" : "") + ": " + (io ? "ti manca " : solo ? "gli manca " : "manca ") + min + " per " + (v.premio === "ambo" ? "l'ambo" : v.premio === "terno" ? "il terno" : "la " + NOME_PREMIO[v.premio].toLowerCase()).replace("la tombolino", "il tombolino").replace("la tombola", "la tombola") + " · 👀";
      }
    }
    setTx(ui.vicino, tx);
    ui.vicino.style.display = vm.carte && Object.keys(vm.carte).length ? "" : "none";
  }
  // sbirciare le cartelle degli amici (senza toccarle): un nome alla volta, coi numeri usciti segnati
  function apriSpia(ui, id) {
    var vm = ui.vm; if (!vm || !vm.carte) return;
    var v = vicinanza(vm, ui.mostrati || 0), ord = v ? v.l.map(function (x) { return x.id; }) : Object.keys(vm.carte);
    var primo = ord.filter(function (x) { return x !== ui.cb.myId; })[0] || ord[0];
    ui.spio = id || primo; FX.tocco();
    disegnaSpia(ui);
  }
  function disegnaSpia(ui) {
    var el = ui.t.el, vm = ui.vm, cb = ui.cb, box = ui.spia;
    if (!ui.spio || !vm || !vm.carte || !vm.carte[ui.spio]) { ui.spio = null; box.classList.remove("su"); svuota(box); return; }
    var usc = {}; (vm.estr || []).slice(0, ui.mostrati || 0).forEach(function (x) { usc[x] = 1; });
    var v = vicinanza(vm, ui.mostrati || 0), manca = {}; if (v) v.l.forEach(function (x) { manca[x.id] = x.manca; });
    var ord = v ? v.l.map(function (x) { return x.id; }) : Object.keys(vm.carte);
    var k = ui.spio + "|" + (ui.mostrati || 0) + "|" + vm.partita;
    if (box.__k === k) return; box.__k = k;
    svuota(box); box.classList.add("su");
    var nomi = el("div", { class: "tb-spia-nomi" });
    ord.forEach(function (id) {
      nomi.appendChild(el("button", { class: "tb-chip" + (id === ui.spio ? " attiva" : ""), text: nomeDi(vm, id, cb) + (manca[id] ? " · " + manca[id] : ""), onclick: function () { ui.spio = id; box.__k = null; disegnaSpia(ui); } }));
    });
    var carte = el("div", { class: "tb-spia-carte" });
    var W = (ui.wrap.clientWidth || 360) - 20, cw = Math.max(14, Math.min(46, Math.floor((W - 6 - 16) / 9)));
    carte.style.setProperty("--tb-cw", cw + "px"); carte.style.setProperty("--tb-ch", Math.round(cw * 1.05) + "px"); carte.style.setProperty("--tb-cf", Math.round(cw * 0.6) + "px");
    leggiCarte(vm.carte[ui.spio]).forEach(function (cell, ci) {
      var c = cartella(el, cell, ci, null);
      c.cell.forEach(function (n, i) { if (n && usc[n]) c.celle[i].classList.add("segnato"); });
      carte.appendChild(c.box);
    });
    box.appendChild(el("div", { class: "tb-spia-in" }, [
      el("div", { class: "tb-spia-testa" }, [el("b", { text: "👀 Le cartelle di " + nomeDi(vm, ui.spio, cb).replace(/^Tu$/, "te") }), el("button", { class: "tb-esci", "aria-label": "Chiudi", text: "✕", onclick: function () { ui.spio = null; box.__k = null; disegnaSpia(ui); } })]),
      nomi, carte ]));
  }
  function festa(ui, vm, p) {
    var el = ui.t.el, cb = ui.cb;
    var mio = p.w.some(function (w) { return w.id === cb.myId; });
    var nomi = uniche(p.w.map(function (w) { return nomeDi(vm, w.id, cb); }));
    var quota = parti(p)[cb.myId] || 0;
    svuota(ui.festa);
    ui.festa.appendChild(el("div", { class: "tb-festa-in" + (mio ? " mia" : "") }, [
      el("div", { class: "tb-festa-t", text: (p.t === "tombola" || p.t === "tombolino" ? "🎉 " : "✨ ") + NOME_PREMIO[p.t].toUpperCase() + "!" }),
      el("div", { class: "tb-festa-n", text: elenco(nomi) + (p.w.length > 1 && nomi.length > 1 ? " (si divide)" : "") }),
      el("div", { class: "tb-festa-q", text: mio ? "🌰 +" + fmtN(quota) + " castagne per te!" : "🌰 " + fmtN(p.q) + " castagne" }) ]));
    ui.festa.classList.remove("su"); void ui.festa.offsetWidth; ui.festa.classList.add("su");
    if (p.t === "tombola" || p.t === "tombolino") FX.tombola(); else FX.premio();
    if (mio) vibra(p.t === "tombola" ? [60, 50, 60, 50, 120] : [40, 40, 60]);
    // le righe vincenti si accendono sulla mia cartella
    if (mio && ui.carte) p.w.forEach(function (w) {
      if (w.id !== cb.myId || !ui.carte[w.c]) return;
      ui.carte[w.c].celle.forEach(function (d, i) { if (w.r < 0 || Math.floor(i / 9) === w.r) { d.classList.remove("vince"); void d.offsetWidth; d.classList.add("vince"); } });
    });
    var tt = setTimeout(function () { ui.festa.classList.remove("su"); }, PAUSA_PREMIO + 600); ui.timer.push(tt);
  }
  function piede(ui, vm, cb) {
    var el = ui.t.el, im = vm.imp || {}, tot = (vm.estr || []).length, chiamo = staChiamando(vm, cb);
    var k = [ui.guardo ? "g" : "", vm.partita, vm.rip, vm.pausa, im.ritmo, vm.respiro ? 1 : 0, cb.sonoHost, chiamo ? "c" + tot : "", vm.fase === "gioco" && !RITMI[im.ritmo] && !PROVA.ms ? tot + "|" + (vm.detto || 0) : ""].join("|");
    if (ui.kPiede === k) return; ui.kPiede = k;
    svuota(ui.piede);
    if (vm.respiro) {
      var c = el("p", { class: "tb-aspetta" }); ui.piede.appendChild(c);
      ui.t.contoAvanti(c, RESPIRO, null, "tbr|" + vm.partita + "|" + vm.rip, "🔁 Si riprende tra ");
      return;
    }
    // tocca a me chiamare: lo dico a voce, poi «Detto!» (se non lo tocco, dopo qualche secondo il numero esce per tutti)
    if (chiamo) {
      ui.piede.appendChild(el("button", { class: "btn btn-primario tb-estrai tb-detto", text: "✅ Detto!", onclick: function () { if (cb.onDetto) cb.onDetto(tot); } }));
      return;
    }
    if (vm.pausa) { ui.piede.appendChild(el("p", { class: "tb-aspetta", text: cb.sonoHost ? "⏸ In pausa: tocca ▶ per ripartire" : "⏸ L'host ha messo in pausa" })); return; }
    var aMano = !RITMI[im.ritmo] && !PROVA.ms;
    if (aMano && cb.sonoHost) {
      var b = el("button", { class: "btn btn-primario tb-estrai", text: "🧺 Estrai", onclick: function () { if (cb.onEstrai) cb.onEstrai(); } });
      ui.piede.appendChild(b);
      ui.t.contoAvanti(b, Math.max(3, vm.resta || T_MANO), null, "tbm|" + vm.partita + "|" + tot + "|" + vm.rip);
      return;
    }
    if (ui.guardo) { ui.piede.appendChild(el("p", { class: "tb-aspetta", text: t_guardo(ui, vm, cb) })); return; }
    var host = null; vm.players.forEach(function (p) { if (p.id === vm.tiene) host = p; });
    var voce = im.chiama === "turno" ? " · 🗣️ si chiama a turno" : im.chiama === "host" ? " · 🗣️ chiama " + (host ? host.nome : "l'host") : "";
    ui.piede.appendChild(el("p", { class: "tb-aspetta", text: (aMano ? "🧺 " + (host ? host.nome : "L'host") + " estrae" : "🧺 I numeri escono da soli") + voce }));
  }
  // le cartelle grandi quanto c'è posto: 1-2 in colonna, da 3 in su due per riga
  function adatta(ui) {
    if (!ui.carte || !ui.carte.length) return;
    var box = ui.cartBox, W = box.clientWidth, Hh = box.clientHeight;
    if (!W || !Hh) { requestAnimationFrame(function () { if (document.body.contains(box)) adatta(ui); }); return; }
    var n = ui.carte.length, best = null;
    [1, 2, 3].forEach(function (cols) {
      if (cols > n) return;
      var rows = Math.ceil(n / cols), gap = 6;
      // (ogni cartella: 3 px di bordo per lato e 2 px tra le caselle). Le caselle possono essere più alte che larghe:
      // il numero è grande quanto permette la più stretta delle due misure
      var cw = Math.floor(((W - gap * (cols - 1)) / cols - 6 - 16) / 9), ch = Math.floor(((Hh - gap * (rows - 1)) / rows - 6 - 4) / 3);
      cw = Math.min(cw, 48); ch = Math.min(ch, Math.round(cw * 1.35), 52);
      var f = Math.min(cw * 0.66, ch * 0.56);
      if (!best || f > best.f) best = { f: f, cols: cols, cw: cw, ch: ch };
    });
    box.style.gridTemplateColumns = "repeat(" + best.cols + ",max-content)";
    box.style.setProperty("--tb-cw", Math.max(12, best.cw) + "px");
    box.style.setProperty("--tb-ch", Math.max(14, best.ch) + "px");
    box.style.setProperty("--tb-cf", Math.max(9, Math.round(best.f)) + "px");
  }

  // la classifica: chi chiude con più castagne (vinti − spesi), poi i premi della partita
  function medaglia(pos) { return ["🥇", "🥈", "🥉"][pos - 1] || pos + "°"; }
  function finale(t, vm, cb) {
    stile();
    var cl = vm.classifica || [], primi = cl.filter(function (r) { return r.pos === 1; });
    var tomb = null; (vm.premi || []).forEach(function (p) { if (p.t === "tombola" && p.w) tomb = p; });
    var sotto = tomb ? "🎉 Tombola di " + elenco(uniche(tomb.w.map(function (w) { return nomeDi(vm, w.id, cb); }))) + "!" : "🏁 Tombola finita";
    var s = t.schermata({ icona: "🧺", titolo: "Classifica delle castagne", sotto: sotto });
    var targa = !!t.guarda && !t.eliminazione, fac = targa ? null : t.faccine();
    if (targa) s.classList.add("tb-fine-targa");
    var fitta = cl.length > 6 || cl.length * 71 + 380 + (fac ? 56 : 0) > (window.innerHeight || 640);
    var ol = t.el("ol", { class: "classifica" + (fitta ? " fitta" : "") });
    cl.forEach(function (r) {
      ol.appendChild(t.el("li", { class: r.pos === 1 ? "vincitore" : "" }, [
        t.el("span", { class: "pos", text: medaglia(r.pos) }),
        t.el("span", { class: "nome", text: r.id === cb.myId ? r.nome + " (tu)" : r.nome }),
        t.el("span", { class: "punti", text: "🌰 " + segno(r.punti) }) ]));
    });
    s._contenuto.appendChild(ol);
    var pr = t.el("div", { class: "tb-fine-premi" });
    (vm.premi || []).forEach(function (p) {
      pr.appendChild(t.el("span", {}, [t.el("b", { text: NOME_PREMIO[p.t] + " " }), document.createTextNode(p.w ? elenco(uniche(p.w.map(function (w) { return nomeDi(vm, w.id, cb); }))) : "—")]));
    });
    s._contenuto.appendChild(pr);
    if (fac) { fac.classList.add("fine-faccine"); s._contenuto.appendChild(fac); }
    if (!cl.some(function (r) { return r.id === cb.myId; })) s._contenuto.appendChild(t.el("p", { class: "modulo-nota", style: "text-align:center;margin-top:10px", text: "Questa tombola l'hai guardata." }));
    else if (primi.some(function (r) { return r.id === cb.myId; })) { FX.tombola(); vibra([40, 60, 40, 60, 80]); }
    if (!t.tastiFine(s._piede, { host: cb.sonoHost, nuova: cb.sonoHost ? cb.onNuova : null, esci: cb.onEsci })) {
      if (cb.sonoHost) s._piede.appendChild(t.el("button", { class: "btn btn-primario", text: "↻ Nuova tombola (stessi amici)", onclick: cb.onNuova }));
      else s._contenuto.appendChild(t.el("p", { class: "modulo-nota", style: "text-align:center;margin-top:10px", text: targa ? "👀 Se l'host fa un'altra tombola, entri anche tu nella saletta." : "Se l'host fa un'altra tombola, torni da solo nella saletta." }));
      if (!targa) s._piede.appendChild(t.el("button", { class: "btn btn-fantasma", text: "🏠 Esci", onclick: cb.onEsci }));
    }
    t.mostra(s);
    return s;
  }
  function errore(t, testo) {
    lasciaUI();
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
    s._contenuto.appendChild(t.el("p", { style: "font-size:1.05rem;line-height:1.5", text: "Online questo gioco funziona quando l'app è aperta dal sito pubblicato." }));
    s._piede.appendChild(t.el("button", { class: "btn btn-primario", text: "Ok", onclick: t.esci }));
    t.mostra(s);
  }

  // =========================================================
  //  📺 IL CARTELLONE: un telefono, un tablet o la TV estrae per chi gioca con le cartelle di carta
  // =========================================================
  var CHIAVE_CART = "sg-tombola-cartellone";
  function cartellone(t) {
    stile(); zitto();
    var el = t.el, s = t.schermata({}); s.classList.add("tb-piena");
    var salvato = leggi(CHIAVE_CART);
    var C = salvato && Array.isArray(salvato.mazzo) && Array.isArray(salvato.estr) && salvato.estr.length < 90 ? salvato : null;
    if (!C) C = nuovoC();
    if (!C.cat) C.cat = C.smorfia === false ? "no" : "napoletana";
    function nuovoC(vecchio) {
      var v = vecchio || C || {};
      return { mazzo: mescola(colonna(0).concat(colonna(1), colonna(2), colonna(3), colonna(4), colonna(5), colonna(6), colonna(7), colonna(8))),
        estr: [], premi: {}, ritmo: v.ritmo || "mano", cat: v.cat || "napoletana", voce: v.voce !== false, chi: v.chi || "", tombolino: v.tombolino !== false };
    }
    function salva() { scrivi(CHIAVE_CART, C); }
    // 🗣️ chi parla: la voce del nonno (di partenza quando c'è) o quella del telefono
    function colNonno() { return C.voce && voceNonno() && C.chi !== "telefono"; }
    function scaricaNonno() {   // solo con la voce del nonno accesa: prima i numeri che usciranno presto, poi i premi
      if (!colNonno()) { fermaScarico(); return; }
      var l = [];
      C.mazzo.forEach(function (x) { l.push("n" + dueC(x)); if (C.cat === "napoletana") l.push("d" + dueC(x)); });
      PREMI.forEach(function (p) { if (p !== "tombolino" || C.tombolino) l.push("p-" + p); });
      precaricaNonno(l);
    }
    var to = null, viva = true, occupato = false;
    function vociLocali() {   // le voci registrate su questo telefono (solo chi ha lo strumento)
      if (!(window.SGTombolaVoce && SGTombolaVoce.puo())) return;
      SGTombolaVoce.indice().then(function (ix) { NN.loc = ix; if (viva) { disegnaOpz(); scaricaNonno(); } });
    }
    function ferma() { if (to) { clearTimeout(to); to = null; } }

    var pal = pallina(el), tab = tabellone(el);
    var ultimi = el("div", { class: "tb-ultimi" });
    var info = el("div", { class: "tb-info" });
    var esci = el("button", { class: "tb-esci", "aria-label": "Esci", text: "‹", onclick: function () {
      if (!C.estr.length) return via();
      t.conferma("Uscire dal cartellone?", "La tombola resta qui: se rientri, riprende da dove era.", "Esci", via);
    } });
    function via() { viva = false; ferma(); zitto(); fermaScarico(); window.removeEventListener("resize", forma); document.documentElement.classList.remove("tb-tv"); t.esci(); }
    var premiBox = el("div", { class: "tb-premi tb-premi-mano" });
    var btEstrai = el("button", { class: "btn btn-primario tb-estrai", text: "🧺 Estrai", onclick: function () { estrai(); } });
    var ritmoBox = el("div", { class: "tb-ritmi" });
    var opzBox = el("div", { class: "tb-opz" });
    var festaBox = el("div", { class: "tb-festa" });
    var wrap = el("div", { class: "tb-scena tb-cartellone" }, [
      el("div", { class: "tb-barra" }, [esci, info]),
      el("div", { class: "tb-cart-sx" }, [el("div", { class: "tb-alto" }, [pal.box, ultimi]), premiBox]),
      el("div", { class: "tb-cart-dx" }, [el("div", { class: "tb-tabbox tb-tab-grande" }, [tab.box])]),
      el("div", { class: "tb-comandi" }, [btEstrai, ritmoBox, opzBox]),
      festaBox ]);
    s._contenuto.appendChild(wrap);
    t.mostra(s);
    document.documentElement.classList.add("tb-tv");
    function forma() {
      if (!document.body.contains(wrap)) { document.documentElement.classList.remove("tb-tv"); window.removeEventListener("resize", forma); return; }
      wrap.classList.toggle("largo", (window.innerWidth || 0) > (window.innerHeight || 0) * 1.1);
      requestAnimationFrame(misuraTab);
    }
    // il tabellone grande quanto c'è posto (9 righe e 10 colonne, coi margini dei riquadri)
    function misuraTab() {
      var dx = wrap.querySelector(".tb-cart-dx"); if (!dx) return;
      var w = Math.floor(Math.min(dx.clientWidth, (dx.clientHeight - 12) * 10 / 9.3));
      if (w > 0) { tab.box.style.width = w + "px"; tab.box.style.setProperty("--tb-tf", Math.max(10, Math.round(w / 10 * 0.42)) + "px"); }
    }
    window.addEventListener("resize", forma); forma();

    function disegnaRitmi() {
      svuota(ritmoBox);
      [["mano", "✋ A mano"], ["lento", "🐢 Lento"], ["normale", "▶ Normale"], ["veloce", "⚡ Veloce"]].forEach(function (r) {
        ritmoBox.appendChild(el("button", { class: "tb-chip" + (C.ritmo === r[0] ? " attiva" : ""), text: r[1], onclick: function () { C.ritmo = r[0]; salva(); disegnaRitmi(); programma(); } }));
      });
    }
    function disegnaOpz() {
      svuota(opzBox);
      // la smorfia: si passa da una all'altra (napoletana, le altre, niente)
      var cats = smorfie().map(function (x) { return x.id; }).concat(["no"]), cc = catSmorfia(C.cat);
      opzBox.appendChild(el("button", { class: "tb-chip" + (cc ? " attiva" : ""), text: cc ? (cc.icona || "📜") + " Smorfia: " + cc.nome : "📜 Niente smorfia", onclick: function () {
        var i = cats.indexOf(cc ? cc.id : "no"); C.cat = cats[(i + 1) % cats.length]; salva(); disegnaOpz(); pal.mostra(C.estr[C.estr.length - 1] || null, C.cat, false); scaricaNonno();
      } }));
      if (voceNonno()) {   // con la voce del nonno: nonno → telefono → senza voce → nonno
        var stato = !C.voce ? "no" : C.chi === "telefono" ? "telefono" : "nonno";
        opzBox.appendChild(el("button", { class: "tb-chip tb-voce" + (C.voce ? " attiva" : ""), text: stato === "nonno" ? "🗣️ Voce del nonno" : stato === "telefono" ? "🔊 Voce del telefono" : "🔇 Senza voce", onclick: function () {
          if (stato === "nonno") { C.voce = true; C.chi = "telefono"; } else if (stato === "telefono") { C.voce = false; } else { C.voce = true; C.chi = "nonno"; }
          salva(); zitto(); disegnaOpz(); scaricaNonno();
        } }));
      } else opzBox.appendChild(el("button", { class: "tb-chip" + (C.voce ? " attiva" : ""), text: "🔊 Voce", onclick: function () { C.voce = !C.voce; salva(); if (!C.voce) zitto(); disegnaOpz(); } }));
      // 🎙️ solo IL PAPPONE: lo strumento per registrare la voce (si apre sopra il cartellone; uscendo, le voci nuove si usano subito)
      if (window.SGTombolaVoce && SGTombolaVoce.puo()) opzBox.appendChild(el("button", { class: "tb-chip tb-registra", text: "🎙️ Registra la voce", onclick: function () {
        ferma(); zitto();
        SGTombolaVoce.apri(function () { if (!viva) return; vociLocali(); programma(); });
      } }));
      opzBox.appendChild(el("button", { class: "tb-chip", text: "↺ Nuova", onclick: function () {
        t.conferma("Ricominciare la tombola?", "Il tabellone si svuota e i numeri tornano nel panariello.", "Ricomincia", function () { ferma(); zitto(); C = nuovoC(C); salva(); tutto(); programma(); scaricaNonno(); });
      } }));
    }
    // i premi da segnare a mano (le cartelle sono di carta): tocca quando qualcuno grida «Ambo!»
    function disegnaPremi() {
      svuota(premiBox);
      var lista = PREMI.filter(function (p) { return p !== "tombolino" || C.tombolino; }), prossimo = null;
      lista.forEach(function (p) { if (!C.premi[p] && !prossimo) prossimo = p; });
      lista.forEach(function (p) {
        var fatto = !!C.premi[p];
        premiBox.appendChild(el("button", { class: "tb-pr" + (fatto ? " vinto" : "") + (p === prossimo ? " palio" : ""), onclick: function () {
          if (fatto) { delete C.premi[p]; salva(); disegnaPremi(); return; }
          C.premi[p] = C.estr.length; salva(); disegnaPremi();
          festaC(p);
        } }, [el("b", { text: NOME_PREMIO[p] }), el("span", { text: fatto ? "✓ al " + C.premi[p] + "° numero" : p === prossimo ? "in palio" : "" })]));
      });
    }
    function festaC(p) {
      svuota(festaBox);
      festaBox.appendChild(el("div", { class: "tb-festa-in mia" }, [el("div", { class: "tb-festa-t", text: (p === "tombola" || p === "tombolino" ? "🎉 " : "✨ ") + NOME_PREMIO[p].toUpperCase() + "!" })]));
      festaBox.classList.remove("su"); void festaBox.offsetWidth; festaBox.classList.add("su");
      if (p === "tombola" || p === "tombolino") FX.tombola(); else FX.premio();
      if (colNonno() && haNonno("p-" + p)) diciNonno(["p-" + p], NOME_PREMIO[p] + "!"); else if (C.voce) parla(NOME_PREMIO[p] + "!");
      setTimeout(function () { festaBox.classList.remove("su"); }, 2400);
    }
    function infoTx() { setTx(info, C.estr.length + "/90 numeri usciti" + (C.mazzo.length ? "" : " · finiti!")); }
    function tutto() {
      var u = C.estr[C.estr.length - 1] || null;
      pal.mostra(u, C.cat, false); tab.agg(C.estr); ultimiTx(); infoTx(); disegnaRitmi(); disegnaOpz(); disegnaPremi();
      btEstrai.disabled = !C.mazzo.length;
    }
    function ultimiTx() { svuota(ultimi); C.estr.slice(-6, -1).reverse().forEach(function (x) { ultimi.appendChild(el("span", { class: "tb-u", text: String(x) })); }); }
    function estrai() {
      if (!viva || occupato || !C.mazzo.length) return;
      ferma(); occupato = true;
      var x = C.mazzo.shift(); C.estr.push(x); salva();
      pal.scuoti(); FX.panariello(SCUOTI); btEstrai.disabled = true;
      setTimeout(function () {
        if (!viva) return;
        occupato = false;
        pal.mostra(x, C.cat); FX.esce(); tab.agg(C.estr); ultimiTx(); infoTx(); disegnaPremi();
        btEstrai.disabled = !C.mazzo.length;
        if (C.voce) {
          var f = smorfia(C.cat, x), riserva = x + (f ? ". " + f.t : "");
          // il nonno: il numero, poi il modo di dire solo con la smorfia napoletana (con le altre, o senza, solo il numero)
          if (colNonno() && haNonno("n" + dueC(x))) diciNonno(["n" + dueC(x)].concat(C.cat === "napoletana" ? ["d" + dueC(x)] : []), riserva); else parla(riserva);
        }
        programma();
      }, SCUOTI);
    }
    function programma() {
      ferma();
      var r = PROVA.ms || RITMI[C.ritmo];
      if (!viva || !r || !C.mazzo.length) return;
      to = setTimeout(function giro() {
        if (!document.body.contains(wrap)) return via();
        var ancora = parlaNonno(); if (ancora > 0) { to = setTimeout(giro, ancora + 700); return; }   // il nonno sta ancora parlando: si aspetta
        estrai();
      }, r + (C.voce ? 1200 : 0));
    }
    tutto();
    programma();
    scaricaNonno();
    vociLocali();
  }

  var cssFatto = false;
  function stile() {
    if (cssFatto) return; cssFatto = true;
    var st = document.createElement("style");
    st.textContent = [
      ".schermata.tb-piena{padding:0!important;min-height:0;height:var(--alt,100dvh);overflow:hidden;background:var(--o-fondo,#0d1020)}",
      ".schermata.tb-piena>.testa,.schermata.tb-piena>.piede{display:none}",
      ".schermata.tb-piena>.contenuto{height:100%;margin:0;padding:0}",
      // la scena: notte vivace col tocco di Natale (lucine d'oro e rosso). Lo sfondo vero (immagine ferma) lo farà Gemini: carte/tombola/sfondo.jpg
      ".tb-scena{position:relative;height:var(--alt,100dvh);box-sizing:border-box;display:flex;flex-direction:column;gap:7px;padding:calc(8px + env(safe-area-inset-top)) 10px calc(10px + env(safe-area-inset-bottom));overflow:hidden;color:var(--o-testo,#f4f5fb);user-select:none;-webkit-user-select:none;background:radial-gradient(110% 55% at 50% -5%,rgba(255,194,71,.16),transparent 60%),radial-gradient(80% 45% at 0% 100%,rgba(224,34,90,.16),transparent 70%),radial-gradient(70% 40% at 100% 90%,rgba(62,224,168,.08),transparent 70%),var(--o-fondo,#0d1020)}",
      ".tb-scena:before{content:'';position:absolute;left:0;right:0;top:0;height:6px;background:repeating-linear-gradient(90deg,#ffc247 0 6px,transparent 6px 22px,#e0225a 22px 28px,transparent 28px 44px,#3ee0a8 44px 50px,transparent 50px 66px);opacity:.75;animation:tbLuci 2.4s steps(3) infinite;pointer-events:none}",
      "@keyframes tbLuci{0%{background-position:0 0}100%{background-position:66px 0}}",
      ".tb-scena.tb-con-targa{padding-bottom:calc(62px + env(safe-area-inset-bottom))}",
      ".schermata.tb-fine-targa{padding-bottom:calc(58px + env(safe-area-inset-bottom))}",
      ".tb-barra{display:flex;align-items:center;gap:8px;flex:none}",
      ".tb-esci{width:36px;height:36px;flex:none;border-radius:50%;border:1px solid var(--o-filo,rgba(255,255,255,.09));background:var(--o-carta,rgba(30,36,62,.58));color:inherit;font:inherit;font-size:1.3rem;font-weight:900;cursor:pointer}",
      ".tb-info{flex:1;min-width:0;font-weight:800;font-size:.86rem;color:var(--o-testo-2,#a6acc8);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
      ".tb-mini{flex:none;height:34px;padding:0 10px;border-radius:99px;border:1px solid var(--o-filo,rgba(255,255,255,.12));background:var(--o-carta,rgba(30,36,62,.58));color:inherit;font:inherit;font-size:.8rem;font-weight:800;cursor:pointer}",
      // il numero grande e la smorfia
      ".tb-alto{display:flex;align-items:stretch;gap:8px;flex:none}",
      ".tb-palco{flex:1;min-width:0;display:flex;align-items:center;gap:12px;padding:8px 12px;border-radius:20px;background:linear-gradient(160deg,rgba(64,30,40,.72),rgba(21,26,46,.92));border:1px solid rgba(255,194,71,.35);box-shadow:0 18px 40px -18px rgba(0,0,0,.85)}",
      ".tb-ball{position:relative;flex:none;width:var(--tb-ball,78px);height:var(--tb-ball,78px);border-radius:50%;display:flex;align-items:center;justify-content:center;background:radial-gradient(circle at 35% 30%,#fff7e6 0%,#f3dcb0 45%,#c99a55 100%);box-shadow:inset -6px -8px 14px rgba(120,70,20,.45),0 6px 16px rgba(0,0,0,.5);color:#5a1626}",
      ".tb-ball-luce{position:absolute;left:18%;top:12%;width:28%;height:20%;border-radius:50%;background:rgba(255,255,255,.7);filter:blur(2px)}",
      ".tb-num{position:relative;font-weight:900;font-size:calc(var(--tb-ball,78px) * .5);letter-spacing:-.03em;line-height:1}",
      ".tb-palco.scuote .tb-ball{animation:tbScuoti .22s ease-in-out infinite}",
      ".tb-palco.esce .tb-ball{animation:tbEsce .55s cubic-bezier(.2,1.5,.4,1)}",
      "@keyframes tbScuoti{0%{transform:rotate(-9deg) translateX(-3px)}50%{transform:rotate(9deg) translateX(3px)}100%{transform:rotate(-9deg) translateX(-3px)}}",
      "@keyframes tbEsce{0%{transform:scale(.3)}70%{transform:scale(1.12)}100%{transform:scale(1)}}",
      ".tb-palco-tx{min-width:0;display:flex;flex-direction:column;gap:3px}",
      ".tb-sm{font-weight:900;font-size:1.08rem;line-height:1.15;color:#ffd27a}",
      ".tb-sms{font-size:.84rem;font-weight:700;line-height:1.25;color:var(--o-testo,#f4f5fb);opacity:.92;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}",
      ".tb-smt{font-weight:900;font-size:1rem;line-height:1.15;color:#fff;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}",
      ".tb-smt:empty,.tb-sms:empty{display:none}",
      ".tb-palco.chiamo{border-color:#ffc247;box-shadow:0 0 0 2px rgba(255,194,71,.6),0 0 30px rgba(255,194,71,.3)}",
      ".tb-palco.chiamo .tb-smt{font-size:1.2rem;color:#ffd27a}",
      ".tb-detto{background:linear-gradient(160deg,#3ee0a8,#1c9b72)!important;color:#08251b!important}",
      ".tb-vicino{flex:none;min-height:30px;border:0;border-radius:16px;padding:5px 12px;line-height:1.2;background:rgba(255,194,71,.1);color:#ffd27a;font:inherit;font-size:.82rem;font-weight:800;white-space:normal;cursor:pointer}",
      ".tb-cc.auto{background:#b31a48}",
      ".tb-cart.sola .tb-cc{cursor:default}",
      ".tb-spia{position:absolute;inset:0;z-index:7;display:none;background:rgba(8,10,20,.96);padding:calc(10px + env(safe-area-inset-top)) 10px 10px}",
      ".tb-spia.su{display:flex}",
      ".tb-spia-in{flex:1;min-height:0;display:flex;flex-direction:column;gap:8px}",
      ".tb-spia-testa{display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:1.05rem}",
      ".tb-spia-nomi{display:flex;flex-wrap:wrap;gap:5px;flex:none}",".tb-spia-nomi .tb-chip{height:auto;min-height:32px;white-space:normal}",
      ".tb-spia-carte{flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;display:flex;flex-direction:column;align-items:center;gap:8px;padding-bottom:10px}",
      ".tb-spia-carte .tb-cart{flex:none}",
      ".tb-cartellone .tb-smt{font-size:clamp(1.1rem,3vh,2.2rem)}",
      ".tb-ultimi{flex:none;width:44px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px}",
      ".tb-ultimi:empty{display:none}",
      ".tb-u{width:34px;height:34px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:.9rem;color:#5a1626;background:radial-gradient(circle at 35% 30%,#fff7e6,#e6c690);opacity:.9}",
      ".tb-u:nth-child(n+4){display:none}",
      // i premi
      ".tb-premi{flex:none;display:grid;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr);gap:4px}",".tb-premi.due{grid-auto-flow:row;grid-template-columns:repeat(3,minmax(0,1fr))}",
      ".tb-pr{min-width:0;display:flex;flex-direction:column;align-items:center;gap:1px;padding:4px 3px;border-radius:12px;background:var(--o-carta,rgba(30,36,62,.58));border:1px solid var(--o-filo,rgba(255,255,255,.09));color:inherit;font:inherit;text-align:center}",
      ".tb-pr b{font-size:.7rem;font-weight:900;max-width:100%;white-space:nowrap;letter-spacing:-.01em}.tb-pr span{font-size:.68rem;font-weight:700;color:var(--o-testo-2,#a6acc8);max-width:100%;white-space:normal;line-height:1.15;overflow-wrap:normal;word-break:normal;hyphens:none}",
      ".tb-pr.palio{border-color:#ffc247;box-shadow:0 0 0 1px rgba(255,194,71,.5),0 0 14px rgba(255,194,71,.25)}",
      ".tb-pr.vinto{background:rgba(62,224,168,.12);border-color:rgba(62,224,168,.45)}.tb-pr.vinto span{color:#9ff3d4}",
      ".tb-pr.mio{background:rgba(255,194,71,.18);border-color:#ffc247}.tb-pr.mio span{color:#ffd27a}",
      // le cartelle
      ".tb-mezzo{flex:1 1 auto;min-height:0;position:relative}",
      ".tb-carte{position:absolute;inset:0;display:grid;gap:6px;justify-content:center;align-content:center}",
      ".tb-cart{display:grid;grid-template-columns:repeat(9,var(--tb-cw,30px));grid-auto-rows:var(--tb-ch,32px);gap:2px;padding:3px;border-radius:10px;background:#f6ecd6;box-shadow:0 8px 18px -10px rgba(0,0,0,.8),inset 0 0 0 2px #c9a56a}",
      ".tb-cc{display:flex;align-items:center;justify-content:center;border-radius:5px;background:#fffaf0;color:#3a1520;font-weight:900;font-size:var(--tb-cf,16px);letter-spacing:-.02em;cursor:pointer;position:relative}",
      ".tb-cc.vuota{background:repeating-linear-gradient(45deg,#e9d6b0 0 4px,#f1e2c4 4px 8px);cursor:default}",
      ".tb-cc.segnato{background:#e0225a;color:#fff;box-shadow:inset 0 0 0 2px rgba(255,255,255,.35)}",
      ".tb-cc.da{animation:tbDa 1.1s ease-in-out infinite;box-shadow:inset 0 0 0 2px #e0225a}",
      "@keyframes tbDa{0%,100%{background:#fffaf0}50%{background:#ffd6e1}}",
      ".tb-cc.ult{outline:2px solid #ffc247;outline-offset:-1px}",
      ".tb-cc.no{animation:tbNo .3s}",
      "@keyframes tbNo{0%,100%{transform:none}25%{transform:translateX(-3px)}75%{transform:translateX(3px)}}",
      ".tb-cc.vince{animation:tbVince 1.6s ease-out}",
      "@keyframes tbVince{0%,60%{box-shadow:0 0 0 3px #ffc247,0 0 16px #ffc247}100%{box-shadow:none}}",
      ".tb-guardo{margin:0;text-align:center;font-weight:800;color:var(--o-testo-2,#a6acc8);align-self:start}",
      // il tabellone 1-90 (6 riquadri come quello vero: righe e colonne divise ogni 3 righe e 5 numeri)
      ".tb-tabbox{position:absolute;inset:0;display:none;align-items:center;justify-content:center}",
      ".tb-scena.tab-su .tb-tabbox{display:flex}.tb-scena.tab-su .tb-carte{display:none}",
      ".tb-tab{display:grid;grid-template-columns:repeat(10,1fr);gap:2px;width:min(100%,calc((var(--alt,100dvh) - 330px) * 1.1));padding:6px;border-radius:12px;background:rgba(10,12,24,.75);border:1px solid rgba(255,194,71,.3)}",
      ".tb-tc{aspect-ratio:1/1;display:flex;align-items:center;justify-content:center;border-radius:4px;font-weight:800;font-size:clamp(.62rem,2.6vw,1rem);color:rgba(244,245,251,.32);background:rgba(255,255,255,.04)}",
      ".tb-tc.sx{margin-right:4px}.tb-tc.sotto{margin-bottom:4px}",
      ".tb-tc.on{color:#3a1520;background:#ffd27a;box-shadow:0 0 8px rgba(255,194,71,.45)}",
      ".tb-tc.ult{background:#e0225a;color:#fff;animation:tbEsce .55s cubic-bezier(.2,1.5,.4,1)}",
      // la festa dei premi
      ".tb-festa{position:absolute;left:0;right:0;top:34%;display:flex;justify-content:center;pointer-events:none;opacity:0;transform:scale(.7);transition:opacity .25s,transform .35s cubic-bezier(.2,1.4,.4,1);z-index:5}",
      ".tb-festa.su{opacity:1;transform:none}",
      ".tb-festa-in{max-width:88%;padding:14px 22px;border-radius:22px;text-align:center;background:linear-gradient(160deg,rgba(64,30,40,.96),rgba(21,26,46,.97));border:2px solid #ffc247;box-shadow:0 0 40px rgba(255,194,71,.35),0 24px 50px -20px #000}",
      ".tb-festa-in.mia{background:linear-gradient(160deg,#e0225a,#8f1238)}",
      ".tb-festa-t{font-weight:900;font-size:clamp(1.7rem,8vw,2.6rem);letter-spacing:.02em;color:#ffd27a}",
      ".tb-festa-in.mia .tb-festa-t{color:#fff}",
      ".tb-festa-n{font-weight:800;font-size:1.05rem;margin-top:2px}.tb-festa-q{font-weight:700;font-size:.9rem;opacity:.9;margin-top:2px}",
      // il piede
      ".tb-piede{flex:none;min-height:48px;display:flex;align-items:center;justify-content:center}",
      ".tb-estrai{width:auto!important;min-width:64%;margin:0!important;font-size:1.15rem}",
      ".tb-aspetta{margin:0;text-align:center;font-weight:700;color:var(--o-testo-2,#a6acc8)}",
      // la saletta: le cartelle da comprare
      ".tb-compra{padding:10px 12px;border-radius:16px;background:var(--o-carta,rgba(30,36,62,.58));border:1px solid rgba(255,194,71,.3);text-align:center}",
      ".tb-compra-t{font-weight:900;margin-bottom:6px}.tb-compra-s{font-size:.82rem;font-weight:700;color:var(--o-testo-2,#a6acc8);margin-top:6px}",
      ".tb-compra-r{display:grid;grid-template-columns:repeat(6,1fr);gap:6px}",
      ".tb-nc{height:42px;border-radius:12px;border:1px solid var(--o-filo,rgba(255,255,255,.12));background:rgba(255,255,255,.06);color:inherit;font:inherit;font-weight:900;font-size:1.1rem;cursor:pointer}",
      ".tb-nc.attiva{background:#e0225a;border-color:#e0225a;color:#fff}",
      // la fine
      ".tb-fine-premi{display:flex;flex-wrap:wrap;justify-content:center;gap:4px 12px;margin-top:10px;font-size:.84rem;color:var(--o-testo-2,#a6acc8)}.tb-fine-premi b{color:var(--o-testo,#f4f5fb)}",
      // 📺 il cartellone: verticale (telefono) o largo (tablet, TV): a sinistra numero e premi, a destra il tabellone
      ".tb-cartellone{display:grid;grid-template-columns:1fr;grid-template-rows:auto auto 1fr auto;gap:8px}",
      ".tb-cartellone .tb-barra{grid-column:1/-1}",
      ".tb-cart-sx{display:flex;flex-direction:column;gap:7px;min-height:0}",
      ".tb-cart-dx{position:relative;min-height:0}",
      ".tb-cartellone .tb-tabbox{display:flex}",
      ".tb-cartellone .tb-tab{width:auto}.tb-cartellone .tb-tc{font-size:var(--tb-tf,14px)}","html.tb-tv #app{max-width:none}",
      ".tb-cartellone .tb-premi-mano .tb-pr{cursor:pointer}",
      ".tb-comandi{display:flex;flex-direction:column;gap:6px;align-items:stretch}",
      ".tb-comandi .tb-estrai{width:100%!important;min-height:52px}",
      ".tb-ritmi,.tb-opz{display:flex;gap:5px;justify-content:center;flex-wrap:wrap}",
      ".tb-chip{height:32px;padding:0 10px;border-radius:99px;border:1px solid var(--o-filo,rgba(255,255,255,.12));background:rgba(255,255,255,.06);color:inherit;font:inherit;font-size:.8rem;font-weight:800;cursor:pointer}",
      ".tb-chip.attiva{background:rgba(255,194,71,.2);border-color:#ffc247;color:#ffd27a}",
      ".tb-cartellone{--tb-ball:96px}",
      ".tb-cartellone.largo{grid-template-columns:minmax(0,1fr) minmax(0,1.3fr);grid-template-rows:auto 1fr auto;--tb-ball:min(24vh,13vw,210px);column-gap:18px}",
      ".tb-cartellone.largo .tb-cart-sx{grid-column:1;grid-row:2}.tb-cartellone.largo .tb-cart-dx{grid-column:2;grid-row:2/4}.tb-cartellone.largo .tb-comandi{grid-column:1;grid-row:3}",
      
      
      ".tb-cartellone.largo .tb-sm{font-size:clamp(1.1rem,3.2vh,2rem)}.tb-cartellone.largo .tb-sms{font-size:clamp(.9rem,2.4vh,1.4rem)}",
      ".tb-cartellone.largo .tb-ultimi{width:auto;flex-direction:column}"
    ].join("");
    document.head.appendChild(st);
  }

  SG.registra({
    id: ID, nome: "Tombola", icona: "🧺", tema: "oro",
    descrizione: "La tombola di Natale: ognuno con le sue cartelle sul telefono, oppure il cartellone che estrae per le cartelle di carta. Con la smorfia!",
    giocatoriMin: 1, giocatoriMax: MAX, difficolta: 1,
    modi: [{ modo: "cartellone", icona: "📺", nome: "Il cartellone", sotto: "Questo telefono (o la TV) estrae i numeri: giocate con le cartelle di carta", diretto: true, min: 1 }],
    postiOnline: MAX,
    ritardatari: RITARDATARI,
    riprende: true,
    riserva: true,
    riassunto: function (imp) {
      var r = { mano: "estrae l'host", lento: "numeri lenti", normale: "numeri a ritmo normale", veloce: "numeri veloci" }[imp.ritmo] || "numeri a ritmo normale";
      var c = catSmorfia(idSmorfia(imp.smorfia)), v = { no: "", host: " · 🗣️ chiama l'host", turno: " · 🗣️ si chiama a turno" }[imp.chiama || "turno"];
      return r + v + " · smorfia " + (c ? c.nome.toLowerCase() : "spenta") + (imp.tombolino === false ? "" : " · tombolino");
    },
    regole: [
      "Dal panariello escono i numeri da <b>1 a 90</b>. Ognuno ha da <b>1 a 6 cartelle</b>: si segnano i numeri usciti.",
      "<b>Ambo</b>, <b>terno</b>, <b>quaterna</b> e <b>cinquina</b>: 2, 3, 4 o 5 numeri sulla <b>stessa riga</b> di una cartella. <b>Tombola</b>: tutti e 15. Il <b>tombolino</b> è la seconda tombola.",
      "Ogni cartella costa <b>10 castagne</b>: vanno nel piatto, che si divide tra i premi. A pari merito sullo stesso numero il premio <b>si divide</b>.",
      "I premi li controlla il gioco: vince chi finisce con <b>più castagne</b>. Il numero esce prima sul telefono di <b>chi chiama</b>, che lo dice a voce con la sua <b>smorfia</b>.",
      "Col <b>📺 cartellone</b> giocate con le cartelle di carta: il telefono (o la TV) estrae, legge il numero e accende il tabellone."
    ],
    impostazioni: function (box, dove, aiuti) {
      var el = aiuti.el;
      dove.ritmo = "normale"; dove.segna = "dito"; dove.tombolino = true; dove.smorfia = "napoletana"; dove.chiama = "turno";
      function gruppo(titolo, chiave, scelte) {
        box.appendChild(el("div", { class: "etichetta", text: titolo }));
        var g = el("div", { class: "modo-griglia", style: "grid-template-columns:repeat(" + Math.min(scelte.length, 4) + ",1fr)" });
        scelte.forEach(function (x) {
          var b = el("button", { class: "modo-chip" + (dove[chiave] === x[0] ? " attiva" : ""), style: "justify-content:center;flex-direction:column", onclick: function () {
            dove[chiave] = x[0]; [].forEach.call(g.children, function (c) { c.className = "modo-chip"; }); b.className = "modo-chip attiva";
          } }, [el("div", { class: "mt", text: x[1] }), x[2] ? el("div", { class: "ms", text: x[2] }) : null].filter(Boolean));
          g.appendChild(b);
        });
        box.appendChild(g);
      }
      gruppo("🧺 Come escono i numeri", "ritmo", [["mano", "✋ A mano", "estrae l'host"], ["lento", "🐢 Lento", "ogni 9 s"], ["normale", "▶ Normale", "ogni 6 s"], ["veloce", "⚡ Veloce", "ogni 4 s"]]);
      gruppo("✍️ Come si segnano", "segna", [["dito", "👆 Col dito", "tocchi tu i numeri"], ["solo", "✨ Da soli", "si segnano da soli"]]);
      gruppo("🗣️ Chiama a voce", "chiama", [["turno", "🔄 A turno", "ognuno a sua volta"], ["host", "👑 Sempre lo stesso", "chi tiene la partita"], ["no", "🔇 Nessuno", "escono e basta"]]);
      gruppo("🎉 Il tombolino", "tombolino", [[true, "Sì", "la seconda tombola"], [false, "No", "finisce alla tombola"]]);
      gruppo("📜 La smorfia", "smorfia", smorfie().map(function (c) { return [c.id, (c.icona || "📜") + " " + c.nome, c.vera ? "quella vera" : "scritta da noi"]; }).concat([["no", "🚫 Niente", "solo i numeri"]]));
    },
    avvia: function (t) {
      if (t.linkParams && t.linkParams.stanza) return ospite(t, t.linkParams.stanza);
      if ((t.impostazioni || {}).modo === "online") return host(t);
      return cartellone(t);
    }
  });
  // per le prove: le regole senza grafica
  window.SG_TOMBOLA_PROVA = { serie: serie, cartellePer: cartellePer, controllaPremi: controllaPremi, premiIniziali: premiIniziali, parti: parti, finito: finito, colonna: colonna };
})();

