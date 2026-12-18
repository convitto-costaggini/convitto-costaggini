/* ════════════════════════════════════════════════════════
   SALA STUDIO — lezione di esempio (aula/studio/lezione.html?c=DEMO)
   Stessa forma delle lezioni create dalle foto del libro.
   ════════════════════════════════════════════════════════ */
window.STUDIO_DEMO = {
  titolo: 'I principi nutritivi',
  sottotitolo: 'Che cosa c\'è davvero dentro quello che mangiamo, e a che cosa serve',
  materia: 'Scienza e cultura dell\'alimentazione',
  icona: '🥗',
  gancio: {
    domanda: 'Il tuo corpo è fatto per più della metà di una sostanza che non ha nemmeno una caloria. Quale?',
    risposta: 'L\'acqua! È circa il 60% del peso di un adulto. Non dà energia, eppure senza acqua si resiste solo pochi giorni.'
  },
  concetti: [
    { emoji: '🍽️', titolo: 'Che cosa sono i principi nutritivi', spiegazione: 'I principi nutritivi sono le sostanze contenute negli alimenti che servono al nostro corpo. Sono sei: carboidrati, proteine, lipidi, vitamine, sali minerali e acqua.', parola_chiave: 'principi nutritivi', esempio: 'Un piatto di pasta al pomodoro contiene carboidrati (la pasta), un po\' di proteine, lipidi (l\'olio), vitamine e sali (il pomodoro) e acqua.' },
    { emoji: '⚡', titolo: 'Funzione energetica', spiegazione: 'Alcuni nutrienti ci danno l\'energia per muoverci, pensare e tenere caldo il corpo. Sono soprattutto i carboidrati e i lipidi.', parola_chiave: 'energia', esempio: 'Prima di una partita gli atleti mangiano pasta o riso: sono ricchi di carboidrati, il carburante più rapido.' },
    { emoji: '🧱', titolo: 'Funzione plastica (costruttiva)', spiegazione: 'Altri nutrienti servono a costruire e riparare il corpo: muscoli, pelle, ossa. Sono soprattutto le proteine e alcuni sali minerali, come il calcio.', parola_chiave: 'costruire', esempio: 'Quando ti fai un taglio, le proteine servono a ricostruire la pelle. Il calcio del latte rinforza ossa e denti.' },
    { emoji: '🛡️', titolo: 'Funzione regolatrice e protettiva', spiegazione: 'Vitamine, sali minerali e acqua non danno energia ma fanno funzionare bene tutto il corpo. Regolano le reazioni chimiche e ci difendono dalle malattie.', parola_chiave: 'regolano', esempio: 'La vitamina C della frutta aiuta le difese dell\'organismo.' },
    { emoji: '🔥', titolo: 'Quanta energia danno', spiegazione: 'L\'energia degli alimenti si misura in chilocalorie (kcal). Un grammo di carboidrati dà circa 4 kcal, un grammo di proteine circa 4 kcal, un grammo di lipidi circa 9 kcal.', parola_chiave: 'chilocalorie', esempio: 'Un cucchiaio di olio (10 g) dà circa 90 kcal: più di due volte un cucchiaio di zucchero (10 g, circa 40 kcal).' },
    { emoji: '💊', titolo: 'Vitamine idrosolubili e liposolubili', spiegazione: 'Le vitamine si dividono in due gruppi. Le idrosolubili (C e gruppo B) si sciolgono in acqua. Le liposolubili (A, D, E, K) si sciolgono nei grassi.', parola_chiave: 'liposolubili', esempio: 'Bollendo a lungo le verdure, parte della vitamina C finisce nell\'acqua di cottura.' },
    { emoji: '💧', titolo: 'L\'acqua', spiegazione: 'L\'acqua è circa il 60% del peso del corpo. Trasporta le sostanze, regola la temperatura con il sudore e aiuta a eliminare le scorie. Non dà energia.', parola_chiave: 'acqua', esempio: 'In una giornata calda in cucina si suda molto: bisogna bere spesso, anche senza sete.' }
  ],
  parole: [
    { termine: 'Nutriente', definizione: 'Sostanza contenuta negli alimenti che serve al corpo.' },
    { termine: 'Chilocaloria (kcal)', definizione: 'Unità di misura dell\'energia fornita dagli alimenti.' },
    { termine: 'Funzione plastica', definizione: 'Costruire e riparare i tessuti del corpo.' },
    { termine: 'Idrosolubile', definizione: 'Che si scioglie in acqua.' },
    { termine: 'Liposolubile', definizione: 'Che si scioglie nei grassi.' },
    { termine: 'Lipidi', definizione: 'I grassi: olio, burro, strutto. Danno molta energia.' }
  ],
  mnemonica: {
    acronimo: {
      parola: 'CPL-VSA',
      frase: 'Con Pane, Latte, Verdure, Sale e Acqua',
      lettere: [
        { lettera: 'C', significato: 'Carboidrati' },
        { lettera: 'P', significato: 'Proteine' },
        { lettera: 'L', significato: 'Lipidi' },
        { lettera: 'V', significato: 'Vitamine' },
        { lettera: 'S', significato: 'Sali minerali' },
        { lettera: 'A', significato: 'Acqua' }
      ]
    },
    storia: {
      titolo: 'Un giro nel Convitto, dall\'ingresso alla camerata',
      tappe: [
        { luogo: 'Ingresso', immagine: 'Al posto del portone c\'è una gigantesca fetta di pane che si apre come una porta scorrevole.', concetto: 'Carboidrati: energia rapida' },
        { luogo: 'Corridoio', immagine: 'Un culturista fatto di uova e bistecche sta riparando con i mattoni un muro crepato.', concetto: 'Proteine: costruiscono e riparano' },
        { luogo: 'Cucina', immagine: 'Una bottiglia d\'olio con nove braccia solleva nove pesi: è la più forte di tutti.', concetto: 'Lipidi: 9 kcal per grammo' },
        { luogo: 'Refettorio', immagine: 'Arance e kiwi vestiti da vigili urbani dirigono il traffico tra i tavoli.', concetto: 'Vitamine: regolano e proteggono' },
        { luogo: 'Cortile', immagine: 'Un enorme scheletro beve un bicchiere di latte e diventa d\'acciaio.', concetto: 'Sali minerali: il calcio per le ossa' },
        { luogo: 'Camerata', immagine: 'Il letto è un materasso ad acqua che riempie per più di metà la stanza.', concetto: 'Acqua: circa il 60% del corpo' }
      ]
    },
    filastrocca: 'Carboidrati e grassi: la benzina per i passi,\nle proteine fan muratore, riparano a tutte le ore.\nVitamine e sali, vigili speciali,\ne l\'acqua, che non ingrassa, è più di metà della massa.\nQuattro, quattro e poi nove: i grassi battono ogni prova!',
    immagini: [
      { concetto: 'Lipidi = 9 kcal', immagine: 'Un 9 gigante fatto d\'olio che scivola giù da uno scivolo.', emoji: '🫒' },
      { concetto: 'Vitamine A, D, E, K', immagine: 'ADE, il re degli inferi, sguazza in una piscina di burro: le vitamine «ADEK» stanno nei grassi.', emoji: '🧈' },
      { concetto: 'Vitamina C e gruppo B', immagine: 'Una C e una B fanno il bagno in piscina: si sciolgono in acqua.', emoji: '🏊' },
      { concetto: 'Proteine', immagine: 'Un muratore con il casco a forma di uovo.', emoji: '🥚' }
    ],
    trucchi: [
      '4 – 4 – 9: carboidrati 4, proteine 4, lipidi 9. Si dice come un numero di telefono: «quattro-quattro-nove».',
      'LIPOsolubile = si scioglie nei LIPIdi (grassi). IDROsolubile = si scioglie nell\'IDRO, l\'acqua (come idrante, idraulico).',
      'Le vitamine liposolubili sono A, D, E, K: «ADE-K», come Ade, il dio degli inferi, che scende nel grasso.'
    ]
  },
  sequenza: { titolo: 'Ordina i nutrienti dal più energetico al meno energetico (per grammo)', passi: ['Lipidi (circa 9 kcal)', 'Carboidrati e proteine (circa 4 kcal)', 'Vitamine, sali minerali e acqua (0 kcal)'] },
  quiz: [
    { domanda: 'Quanti sono i principi nutritivi?', opzioni: ['Sei', 'Tre', 'Dieci', 'Quattro'], corretta: 0, spiegazione: 'Carboidrati, proteine, lipidi, vitamine, sali minerali e acqua: sei.' },
    { domanda: 'Quale nutriente dà più energia per grammo?', opzioni: ['I lipidi', 'Le proteine', 'Le vitamine', 'I sali minerali'], corretta: 0, spiegazione: 'I lipidi danno circa 9 kcal per grammo, più del doppio degli altri.' },
    { domanda: 'A che cosa servono soprattutto le proteine?', opzioni: ['A costruire e riparare il corpo', 'A sciogliere le vitamine', 'A raffreddare il corpo', 'A dare il colore ai cibi'], corretta: 0, spiegazione: 'Hanno funzione plastica: costruiscono muscoli, pelle e tessuti.' },
    { domanda: 'Quale di questi gruppi NON dà energia?', opzioni: ['Vitamine, sali minerali e acqua', 'Carboidrati e lipidi', 'Proteine e carboidrati', 'Lipidi e proteine'], corretta: 0, spiegazione: 'Hanno funzione regolatrice e protettiva, ma 0 kcal.' },
    { domanda: 'Quali vitamine sono liposolubili?', opzioni: ['A, D, E, K', 'C e gruppo B', 'Solo la C', 'Solo la B12'], corretta: 0, spiegazione: 'A, D, E, K si sciolgono nei grassi: «ADEK».' },
    { domanda: 'Quanta parte del corpo è fatta di acqua?', opzioni: ['Circa il 60%', 'Circa il 10%', 'Circa il 95%', 'Circa il 30%'], corretta: 0, spiegazione: 'In un adulto l\'acqua è circa il 60% del peso.' },
    { domanda: 'In che unità si misura l\'energia degli alimenti?', opzioni: ['Chilocalorie (kcal)', 'Chilogrammi (kg)', 'Litri (l)', 'Gradi (°C)'], corretta: 0, spiegazione: 'L\'energia si misura in chilocalorie.' },
    { domanda: 'Quale sale minerale rinforza ossa e denti?', opzioni: ['Il calcio', 'La vitamina C', 'Lo zucchero', 'Il glucosio'], corretta: 0, spiegazione: 'Il calcio ha funzione plastica: costruisce ossa e denti.' }
  ],
  vero_falso: [
    { affermazione: 'L\'acqua fornisce molta energia.', vero: false, spiegazione: 'L\'acqua non dà energia: 0 kcal. Però è indispensabile.' },
    { affermazione: 'I carboidrati hanno soprattutto funzione energetica.', vero: true, spiegazione: 'Sono il carburante più rapido del corpo.' },
    { affermazione: 'Un grammo di proteine dà circa 4 kcal.', vero: true, spiegazione: 'Come i carboidrati: circa 4 kcal per grammo.' },
    { affermazione: 'La vitamina C si scioglie nei grassi.', vero: false, spiegazione: 'La vitamina C è idrosolubile: si scioglie in acqua.' },
    { affermazione: 'Le vitamine aiutano a regolare il funzionamento del corpo.', vero: true, spiegazione: 'Hanno funzione regolatrice e protettiva.' },
    { affermazione: 'Con il sudore l\'acqua aiuta a regolare la temperatura del corpo.', vero: true, spiegazione: 'Il sudore che evapora raffredda la pelle.' }
  ],
  completa: [
    { frase: 'Un grammo di lipidi fornisce circa ___ kcal.', risposta: '9', distrattori: ['4', '0'] },
    { frase: 'Le proteine hanno soprattutto funzione ___.', risposta: 'plastica', distrattori: ['energetica', 'liquida'] },
    { frase: 'Le vitamine che si sciolgono in acqua si chiamano ___.', risposta: 'idrosolubili', distrattori: ['liposolubili', 'proteiche'] },
    { frase: 'L\'acqua è circa il ___ del peso del corpo.', risposta: '60%', distrattori: ['10%', '90%'] },
    { frase: 'I carboidrati e i lipidi hanno soprattutto funzione ___.', risposta: 'energetica', distrattori: ['plastica', 'protettiva'] }
  ],
  abbina: [
    { sinistra: 'Carboidrati', destra: 'Energia rapida' },
    { sinistra: 'Proteine', destra: 'Costruiscono e riparano' },
    { sinistra: 'Lipidi', destra: '9 kcal per grammo' },
    { sinistra: 'Vitamina C', destra: 'Idrosolubile' },
    { sinistra: 'Calcio', destra: 'Ossa e denti' },
    { sinistra: 'Acqua', destra: 'Circa il 60% del corpo' }
  ],
  flashcard: [
    { fronte: 'Quali sono i 6 principi nutritivi?', retro: 'Carboidrati, proteine, lipidi, vitamine, sali minerali, acqua. «Con Pane, Latte, Verdure, Sale e Acqua»' },
    { fronte: 'Kcal per grammo di carboidrati?', retro: 'Circa 4' },
    { fronte: 'Kcal per grammo di proteine?', retro: 'Circa 4' },
    { fronte: 'Kcal per grammo di lipidi?', retro: 'Circa 9' },
    { fronte: 'Che cos\'è la funzione plastica?', retro: 'Costruire e riparare i tessuti del corpo' },
    { fronte: 'Vitamine liposolubili?', retro: 'A, D, E, K (ADEK)' },
    { fronte: 'Vitamine idrosolubili?', retro: 'C e gruppo B' },
    { fronte: 'Quanta acqua c\'è nel corpo?', retro: 'Circa il 60% del peso' },
    { fronte: 'Quali nutrienti non danno energia?', retro: 'Vitamine, sali minerali e acqua' }
  ],
  intervista: {
    personaggio: 'La signora Proteina',
    chi: 'Una proteina dell\'uovo: muscolosa, instancabile, sempre in cantiere dentro di te.',
    emoji: '💪',
    domande: [
      { domanda: 'Signora Proteina, lei che lavoro fa?', risposta: 'Faccio la muratrice: costruisco e riparo il corpo, dai muscoli alla pelle. Si chiama funzione plastica.', sbagliate: ['Faccio la centrale elettrica: do quasi tutta l\'energia del corpo.', 'Faccio la guardia: proteggo il corpo dalle vitamine.'] },
      { domanda: 'Quanta energia ci regala, per ogni grammo?', risposta: 'Circa 4 chilocalorie, come i carboidrati. Ma io preferisco costruire, non bruciare.', sbagliate: ['Circa 9 chilocalorie, più di tutti.', 'Nessuna: io non do energia, come l\'acqua.'] },
      { domanda: 'Chi è la sua collega più energetica?', risposta: 'I lipidi, cioè i grassi: circa 9 chilocalorie per grammo. Più del doppio di me!', sbagliate: ['L\'acqua: è lei che dà più energia.', 'La vitamina C: un vero carburante.'] },
      { domanda: 'E chi invece non dà energia per niente?', risposta: 'Vitamine, sali minerali e acqua: non danno energia, ma fanno funzionare bene tutto il corpo.', sbagliate: ['I carboidrati: sono solo decorazione.', 'Nessuno: tutti i nutrienti danno la stessa energia.'] },
      { domanda: 'Dove la troviamo, a tavola?', risposta: 'Nella carne, nel pesce, nelle uova, nel latte e nei legumi. In cucina mi vedete tutti i giorni!', sbagliate: ['Solo nello zucchero e nei dolci.', 'Solo nell\'acqua del rubinetto.'] }
    ]
  },
  da_ricordare: [
    'I principi nutritivi sono sei: carboidrati, proteine, lipidi, vitamine, sali minerali e acqua.',
    'Carboidrati e lipidi danno energia; proteine e alcuni sali minerali costruiscono il corpo; vitamine, sali e acqua lo regolano e lo proteggono.',
    'Energia per grammo: carboidrati 4 kcal, proteine 4 kcal, lipidi 9 kcal.',
    'Vitamine liposolubili: A, D, E, K. Idrosolubili: C e gruppo B.',
    'L\'acqua è circa il 60% del corpo e non dà energia.'
  ],
  /* l'Area di approfondimento: contenuti ed esercizi suoi, con un percorso suo (aula/studio/approfondimento.js) */
  approfondita: {
    versione: 2,
    sottotitolo: 'Dalle calorie al metabolismo: come lavora il corpo, per cucinare e servire da professionisti',
    obiettivi: [
      'spiegare perché lipidi, carboidrati e proteine danno quantità diverse di energia',
      'calcolare le kcal di un piatto e capire da dove viene la sua energia',
      'scegliere cotture e abbinamenti che conservano i nutrienti, e motivare la scelta a un cliente'
    ],
    dossier: [
      { emoji: '🔬', titolo: 'Macronutrienti e micronutrienti', domanda: 'Perché il corpo ha bisogno di nutrienti in quantità così diverse?',
        testo: 'I principi nutritivi non servono tutti nella stessa quantità. Carboidrati, proteine e lipidi si chiamano macronutrienti: ne servono decine o centinaia di grammi al giorno, perché sono il materiale con cui il corpo ricava energia e costruisce i tessuti.\n\nVitamine e sali minerali sono invece micronutrienti: ne bastano milligrammi, a volte microgrammi. Non danno energia, ma senza di loro le reazioni chimiche del corpo non funzionano. Molte vitamine, per esempio, aiutano gli enzimi che liberano l\'energia dai macronutrienti.\n\nPer questo una dieta può avere tutte le calorie necessarie e far ammalare lo stesso. Nei lunghi viaggi per mare, i marinai che mangiavano gallette e carne salata, senza frutta né verdura fresca, si ammalavano di scorbuto: mancava la vitamina C.',
        termini: [
          { termine: 'Macronutriente', spiegazione: 'Nutriente che serve in grammi e dà energia o materiale da costruzione: carboidrati, proteine, lipidi.' },
          { termine: 'Micronutriente', spiegazione: 'Nutriente che serve in quantità minime e non dà energia: vitamine e sali minerali.' },
          { termine: 'Enzima', spiegazione: 'Proteina che fa avvenire più in fretta una reazione chimica del corpo.' }
        ] },
      { emoji: '⚙️', titolo: 'Il metabolismo: scomporre e costruire', domanda: 'Che differenza c\'è tra catabolismo e anabolismo, e che cosa c\'entra il metabolismo basale?',
        testo: 'Il metabolismo è l\'insieme di tutte le reazioni chimiche che avvengono nel corpo. Ha due versanti. Il catabolismo scompone le molecole grandi in molecole più piccole e libera energia: succede quando il corpo «brucia» zuccheri e grassi. L\'anabolismo fa il contrario: usa energia per costruire molecole nuove, come le proteine dei muscoli dopo un allenamento.\n\nAnche a riposo il corpo consuma energia: per respirare, far battere il cuore, mantenere la temperatura. Questa spesa minima si chiama metabolismo basale ed è la parte più grande del consumo di una giornata. A questa si aggiunge l\'energia per il lavoro e il movimento.\n\nPer questo il fabbisogno cambia da persona a persona. Un cuoco che passa otto ore in piedi, tra fornelli e celle frigorifere, consuma molta più energia di chi lavora seduto alla scrivania.',
        termini: [
          { termine: 'Catabolismo', spiegazione: 'Reazioni che scompongono le molecole e liberano energia.' },
          { termine: 'Anabolismo', spiegazione: 'Reazioni che costruiscono molecole nuove usando energia.' },
          { termine: 'Metabolismo basale', spiegazione: 'Energia minima che il corpo consuma a riposo, in 24 ore, per restare in vita.' }
        ] },
      { emoji: '🧮', titolo: 'Dal piatto alle kcal', domanda: 'Perché un grammo di grassi dà più del doppio dell\'energia di un grammo di zuccheri?',
        testo: 'L\'energia di un alimento si stima così: si moltiplicano i grammi di carboidrati e di proteine per 4, i grammi di lipidi per 9, e si sommano i risultati. L\'alcol etilico, che non è un nutriente ma dà energia, vale circa 7 kcal per grammo.\n\nI lipidi valgono di più perché le loro molecole contengono molti legami tra carbonio e idrogeno e poco ossigeno: quando il corpo le ossida, ne ricava più energia. Per lo stesso motivo il corpo conserva le riserve di energia soprattutto sotto forma di grasso: in poco peso ce n\'è tanta.\n\nIn cucina questo calcolo ha conseguenze pratiche. Un cucchiaio d\'olio in più (10 g) aggiunge circa 90 kcal a un piatto, quanto circa 25 g di pasta secca. Per questo, nei menu leggeri, la scelta della cottura conta quanto la scelta degli ingredienti.',
        termini: [
          { termine: 'Chilocaloria (kcal)', spiegazione: 'Unità con cui si misura l\'energia che danno gli alimenti.' },
          { termine: 'Ossidazione', spiegazione: 'Reazione con l\'ossigeno: nel corpo è il modo in cui si ricava energia dai nutrienti.' }
        ] },
      { emoji: '💧', titolo: 'Vitamine, sali e acqua: che cosa succede in cucina', domanda: 'Come si scelgono cottura e condimento per non perdere i micronutrienti?',
        testo: 'Le vitamine idrosolubili (la C e quelle del gruppo B) si sciolgono in acqua, e la vitamina C si rovina anche con il calore e l\'aria. Una bollitura lunga in tanta acqua ne fa finire una parte nell\'acqua di cottura, che poi si butta. Il vapore, le cotture brevi e il taglio poco prima di cuocere ne conservano di più.\n\nLe vitamine liposolubili (A, D, E, K) si sciolgono nei grassi: si assorbono meglio se nel pasto c\'è un po\' di grasso. Le carote crude condite con un filo d\'olio sono un esempio: il betacarotene, da cui il corpo ricava la vitamina A, passa meglio nell\'organismo.\n\nTra i sali minerali, alcuni servono in quantità maggiori (calcio, fosforo, sodio, potassio), altri solo in tracce (ferro, iodio, zinco). L\'acqua, infine, si perde ogni giorno per circa 2-2,5 litri, e di più con caldo e fatica: la sete arriva quando una lieve disidratazione è già cominciata.',
        termini: [
          { termine: 'Idrosolubile', spiegazione: 'Che si scioglie in acqua.' },
          { termine: 'Liposolubile', spiegazione: 'Che si scioglie nei grassi.' },
          { termine: 'Oligoelemento', spiegazione: 'Sale minerale di cui bastano tracce, come il ferro o lo iodio.' }
        ] }
    ],
    trappole: [
      { idea: 'I grassi fanno male: il meglio è eliminarli del tutto.', verita: 'I grassi servono: portano le vitamine liposolubili, danno acidi grassi essenziali ed energia. Conta la quantità, e quali grassi si scelgono.', perche: 'Si confonde l\'eccesso di grassi, che fa male, con la loro presenza nella dieta, che è necessaria.' },
      { idea: 'Le vitamine danno energia: per questo si prendono quando si è stanchi.', verita: 'Le vitamine non danno energia: aiutano il corpo a ricavarla dai macronutrienti.', perche: 'La pubblicità di integratori e bevande parla spesso di «energia», e le due cose si mescolano.' },
      { idea: 'Un prodotto «light» non fa ingrassare: se ne può mangiare quanto si vuole.', verita: '«Light» vuol dire che ha meno di qualcosa (calorie, grassi o zuccheri) rispetto a un prodotto simile: le calorie restano.', perche: 'La parola fa pensare a qualcosa di «leggerissimo», e si finisce per mangiarne di più.' },
      { idea: 'Si beve solo quando si ha sete: è il corpo a dirlo.', verita: 'Con caldo e fatica conviene bere spesso, anche senza sete.', perche: 'La sete compare quando una lieve disidratazione è già cominciata, e attenzione e prestazioni sono già un po\' calate.' }
    ],
    casi: [
      { titolo: 'Il pranzo della squadra', emoji: '⚽',
        scena: 'Sono le 12. Alle 12:30 arriva una squadra di calcio giovanile: la partita è alle 15:30. L\'allenatore chiede un pranzo che dia energia senza appesantire. In dispensa hai pasta, riso, lasagne già pronte con besciamella, petti di pollo, pesce da friggere, verdure, frutta, acqua e bibite.',
        passi: [
          { domanda: 'Che primo proponi?', scelte: [
            { testo: 'Pasta al pomodoro con poco olio e un po\' di parmigiano', giusta: true, conseguenza: 'Giusto: tanti carboidrati, la fonte di energia più pronta, e pochi grassi, che rallenterebbero la digestione.' },
            { testo: 'Le lasagne con besciamella: sono più sostanziose', giusta: false, conseguenza: 'Besciamella e ragù portano molti grassi: la digestione dura a lungo e i ragazzi arrivano in campo appesantiti.' },
            { testo: 'Solo un\'insalata mista, per stare leggeri', giusta: false, conseguenza: 'Leggera, sì, ma con pochissima energia: a metà partita la squadra resterebbe senza benzina.' }
          ] },
          { domanda: 'Per secondo, un ragazzo chiede una doppia porzione di pesce fritto. Che cosa fai?', scelte: [
            { testo: 'Proponi pollo ai ferri con verdure, spiegando perché è meglio oggi', giusta: true, conseguenza: 'Ottimo: proteine senza i grassi della frittura, e una spiegazione che il cliente capisce.' },
            { testo: 'Lo accontenti: il cliente ha sempre ragione', giusta: false, conseguenza: 'La frittura aggiunge molti grassi: ogni 10 g d\'olio assorbito sono circa 90 kcal che si digeriscono lentamente.' },
            { testo: 'Gli dici che il secondo non è previsto', giusta: false, conseguenza: 'Un rifiuto senza alternativa scontenta il cliente, e una porzione leggera di proteine va bene anche prima di una partita.' }
          ] },
          { domanda: 'Da bere, che cosa servi?', scelte: [
            { testo: 'Acqua fresca ma non gelata, durante il pasto', giusta: true, conseguenza: 'Esatto: arrivano idratati alla partita, senza zuccheri in eccesso e senza gas.' },
            { testo: 'Bibite gassate e zuccherate, che danno energia', giusta: false, conseguenza: 'Molti zuccheri semplici e il gas gonfiano lo stomaco: non è la scelta giusta prima di uno sforzo.' },
            { testo: 'Poco da bere, così non si appesantiscono', giusta: false, conseguenza: 'Arriverebbero in campo già un po\' disidratati, con meno attenzione e meno resistenza.' }
          ] }
        ],
        esperto: 'Un professionista parte dall\'obiettivo del cliente (energia pronta, digestione veloce) e lo traduce in scelte concrete: carboidrati, pochi grassi, proteine leggere e acqua. E spiega le scelte con gentilezza, così il cliente si sente consigliato e non contraddetto.' }
    ],
    asserzioni: [
      { asserzione: 'Un grammo di olio dà più energia di un grammo di zucchero.', ragione: 'I lipidi danno circa 9 kcal per grammo, i carboidrati circa 4.', a: true, r: true, nesso: true, spiegazione: 'Sono vere tutte e due, e R è proprio il motivo di A.' },
      { asserzione: 'Le verdure bollite a lungo perdono parte della vitamina C.', ragione: 'La vitamina C si scioglie in acqua e si rovina con il calore.', a: true, r: true, nesso: true, spiegazione: 'R spiega A: acqua e calore sono le due cause della perdita.' },
      { asserzione: 'Le proteine servono a costruire e riparare i tessuti.', ragione: 'Il ferro trasporta l\'ossigeno nel sangue.', a: true, r: true, nesso: false, spiegazione: 'Sono vere tutte e due, ma parlano di cose diverse: il ferro non spiega la funzione delle proteine.' },
      { asserzione: 'L\'acqua è indispensabile alla vita.', ragione: 'L\'acqua fornisce molte calorie.', a: true, r: false, nesso: false, spiegazione: 'A è vera, ma R è falsa: l\'acqua non dà energia. È indispensabile per altri motivi (trasporto, temperatura, eliminazione delle scorie).' },
      { asserzione: 'Le vitamine liposolubili si assorbono meglio in un pasto senza grassi.', ragione: 'Le vitamine liposolubili si sciolgono nei grassi.', a: false, r: true, nesso: false, spiegazione: 'R è vera, ed è proprio il motivo per cui A è falsa: un po\' di grasso nel pasto le aiuta a essere assorbite.' }
    ],
    errori: [
      { titolo: 'Il calcolo di Giulia', frasi: [
          'Il piatto contiene 70 g di carboidrati, 20 g di proteine e 12 g di lipidi.',
          'Carboidrati: 70 × 4 = 280 kcal.',
          'Proteine: 20 × 4 = 80 kcal.',
          'Lipidi: 12 × 4 = 48 kcal.',
          'Totale: 280 + 80 + 48 = 408 kcal.'
        ], sbagliata: 3, correzione: 'Lipidi: 12 × 9 = 108 kcal (e il totale diventa 468 kcal).', alternative: ['Lipidi: 12 × 7 = 84 kcal.', 'Lipidi: 12 × 2 = 24 kcal.'],
        spiegazione: 'I lipidi valgono 9 kcal per grammo, non 4: è l\'errore più comune, e sbaglia anche il totale.' },
      { titolo: 'Il consiglio di Marco', frasi: [
          'Per conservare la vitamina C delle verdure bisogna limitare l\'acqua e il tempo di cottura.',
          'Per questo la cottura a vapore è una buona scelta.',
          'La vitamina A, invece, si scioglie in acqua come la C.',
          'Per assorbirla meglio conviene condire le carote con un filo d\'olio.'
        ], sbagliata: 2, correzione: 'La vitamina A, invece, è liposolubile: si scioglie nei grassi.', alternative: ['La vitamina A non si scioglie né in acqua né nei grassi.', 'La vitamina A si rovina soltanto con il freddo.'],
        spiegazione: 'La vitamina A è liposolubile: è proprio per questo che il filo d\'olio aiuta.' },
      { titolo: 'Il ragionamento di Sara', frasi: [
          'In una giornata normale un adulto perde circa 2-2,5 litri di acqua.',
          'In cucina, con il caldo, si suda di più.',
          'Quindi il fabbisogno di acqua aumenta.',
          'Basta bere quando arriva la sete, perché la sete compare prima della disidratazione.'
        ], sbagliata: 3, correzione: 'Bisogna bere spesso anche senza sete: la sete compare quando si è già un po\' disidratati.', alternative: ['Basta bere tutta l\'acqua insieme a fine turno.', 'Conviene sostituire l\'acqua con bibite zuccherate.'],
        spiegazione: 'La sete è un segnale in ritardo: chi lavora al caldo deve bere a intervalli regolari.' }
    ],
    aperte: [
      { domanda: 'Un cliente ti chiede perché nel «menu leggero» c\'è il pesce al vapore e non la frittura di pesce, anche se il pesce è lo stesso. Spiegaglielo da professionista.',
        modello: 'Il pesce è lo stesso, ma la cottura cambia molto il piatto. Nella frittura il pesce assorbe olio, cioè lipidi, e i lipidi danno circa 9 kcal per grammo, più del doppio di proteine e carboidrati: bastano pochi grammi d\'olio assorbito per aggiungere molte calorie.\n\nLa cottura al vapore non aggiunge grassi e conserva meglio anche alcune vitamine, perché il pesce non sta immerso nell\'acqua o nell\'olio bollente. Per questo è adatta a un menu leggero. Se le piace il gusto più deciso, possiamo aggiungere a crudo un filo d\'olio extravergine.',
        criteri: [
          { criterio: 'Dice che la frittura aggiunge grassi (lipidi) al piatto', parole: ['grassi', 'lipidi', 'olio'] },
          { criterio: 'Usa i numeri: i lipidi danno 9 kcal per grammo, più del doppio degli altri', parole: ['9', 'kcal', 'calorie'] },
          { criterio: 'Spiega che il vapore non aggiunge grassi e conserva i nutrienti', parole: ['vapore'] },
          { criterio: 'Parla al cliente in modo chiaro e cortese, magari con una proposta', parole: [] }
        ] },
      { domanda: 'Confronta macronutrienti e micronutrienti: in che cosa sono diversi, e perché il corpo ha bisogno di entrambi?',
        modello: 'I macronutrienti (carboidrati, proteine, lipidi) servono in grammi e danno energia; le proteine servono anche a costruire i tessuti. I micronutrienti (vitamine e sali minerali) servono in milligrammi o meno e non danno energia.\n\nIl corpo ha bisogno di entrambi perché i micronutrienti fanno funzionare le reazioni chimiche con cui si usano i macronutrienti. Una dieta può avere tutte le calorie necessarie e far ammalare lo stesso: senza vitamina C, per esempio, viene lo scorbuto.',
        criteri: [
          { criterio: 'Dice la differenza di quantità (grammi contro milligrammi)', parole: ['grammi', 'milligrammi', 'quantità'] },
          { criterio: 'Dice che solo i macronutrienti danno energia', parole: ['energia', 'kcal', 'calorie'] },
          { criterio: 'Spiega che i micronutrienti fanno funzionare il corpo e l\'uso dei macronutrienti', parole: ['funzionare', 'regolano', 'reazioni'] },
          { criterio: 'Porta un esempio di carenza', parole: ['scorbuto', 'carenza'] }
        ] }
    ],
    sfida: [
      { domanda: 'Una porzione contiene 50 g di carboidrati, 10 g di proteine e 20 g di lipidi. Quante kcal fornisce, circa?', opzioni: ['420 kcal', '320 kcal', '720 kcal', '600 kcal'], corretta: 0, spiegazione: '50×4 + 10×4 + 20×9 = 200 + 40 + 180 = 420. Chi scrive 320 ha moltiplicato anche i lipidi per 4.' },
      { domanda: 'Un piatto da 600 kcal contiene 30 g di lipidi. Circa quanta parte della sua energia viene dai lipidi?', opzioni: ['Circa il 45%', 'Circa il 5%', 'Circa il 20%', 'Circa il 90%'], corretta: 0, spiegazione: '30 × 9 = 270 kcal; 270 su 600 è il 45%. Chi risponde 5% ha confrontato i grammi con le kcal senza moltiplicare.' },
      { domanda: 'Perché le carote crude condite con un filo d\'olio sono una buona scelta?', opzioni: ['L\'olio aiuta ad assorbire il betacarotene, da cui il corpo ricava la vitamina A, che è liposolubile', 'L\'olio aggiunge vitamina C alle carote', 'L\'olio impedisce alla vitamina A di sciogliersi in acqua', 'L\'olio toglie calorie alle carote'], corretta: 0, spiegazione: 'La vitamina A è liposolubile: un po\' di grasso nel pasto ne migliora l\'assorbimento.' },
      { domanda: 'Durante un servizio estivo un cameriere ha mal di testa e fatica a concentrarsi. Dall\'inizio del turno ha bevuto solo un caffè. Qual è l\'ipotesi più probabile?', opzioni: ['Una lieve disidratazione', 'Una carenza di vitamina D', 'Troppe proteine a colazione', 'Il metabolismo basale troppo basso'], corretta: 0, spiegazione: 'Caldo e lavoro fanno perdere molta acqua: è la causa più semplice e più probabile, e la sete arriva in ritardo.' },
      { domanda: 'Quale modo di cuocere i broccoli conserva più vitamina C?', opzioni: ['Al vapore per pochi minuti', 'Bolliti a lungo in molta acqua', 'Tagliati la sera prima e bolliti il giorno dopo', 'Bolliti con il coperchio per un\'ora'], corretta: 0, spiegazione: 'Meno acqua, meno tempo e meno attesa dopo il taglio: la vitamina C si scioglie in acqua e si rovina con calore e aria.' },
      { domanda: 'Il metabolismo basale di una persona è 1600 kcal. Che cosa significa?', opzioni: ['A riposo, in 24 ore, consuma circa 1600 kcal solo per restare in vita', 'Deve mangiare esattamente 1600 kcal al giorno', 'Consuma 1600 kcal soltanto quando fa sport', 'Brucia 1600 kcal di grassi ogni giorno'], corretta: 0, spiegazione: 'È la spesa minima a riposo; il fabbisogno totale è più alto, perché si aggiungono lavoro e movimento.' },
      { domanda: 'Dopo l\'allenamento i muscoli si riparano e crescono. Quale processo è, e che cosa gli serve?', opzioni: ['Anabolismo: gli servono energia e proteine', 'Catabolismo: gli servono solo vitamine', 'Anabolismo: libera energia senza bisogno di nutrienti', 'Catabolismo: costruisce molecole nuove'], corretta: 0, spiegazione: 'Costruire molecole nuove è anabolismo, e costruire costa energia; il materiale per i muscoli viene dalle proteine.' },
      { domanda: 'Due porzioni pesano entrambe 100 g. La A è quasi tutta grasso, la B quasi tutta carboidrati. Che cosa puoi dire?', opzioni: ['La A dà più del doppio dell\'energia della B', 'Danno la stessa energia, perché pesano uguale', 'La B dà più energia, perché i carboidrati sono il carburante più rapido', 'Non si può dire nulla senza le vitamine'], corretta: 0, spiegazione: 'A parità di peso conta il tipo di nutriente: 9 kcal per grammo contro 4. «Più rapido» non vuol dire «di più».' }
    ],
    da_ricordare: [
      'Macronutrienti in grammi e con energia; micronutrienti in milligrammi, senza energia ma indispensabili.',
      'Kcal di un piatto: carboidrati e proteine × 4, lipidi × 9, alcol × 7, poi si somma.',
      'Metabolismo = catabolismo (scompone e libera energia) + anabolismo (costruisce usando energia); il basale è la spesa a riposo.',
      'Vitamine idrosolubili: poca acqua e cotture brevi. Liposolubili: con un po\' di grasso.',
      'La sete arriva in ritardo: al caldo e al lavoro si beve spesso, anche senza sete.'
    ]
  }
};
