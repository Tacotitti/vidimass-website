const ui = {
  home: "Home",
  services: "Servizi",
  language: "Lingua",
  menu: "Menu",
  primaryNav: "Principale",
  cta: "Richieda una campagna",
  breadcrumb: "Percorso",
  footerBlurb: "Pubblicazione di massa, charting e campagne di clip per TikTok, Instagram Reels e YouTube Shorts. In tutto il mondo.",
  company: "Società",
  legal: "Note legali",
  privacy: "Informativa sulla privacy",
  terms: "Termini di servizio",
  rights: "Tutti i diritti riservati.",
  legalNote: "L'informativa sulla privacy e i termini sono pubblicati in inglese.",
  name: "Nome",
  email: "E-mail",
  service: "Servizio",
  serviceEmpty: "Selezioni un servizio",
  message: "Che cosa dobbiamo sapere?",
  messageHint: "Link dell'uscita o del video, piattaforme, volume o budget e tempi.",
  submit: "Invii la richiesta",
  formNote: "Il modulo arriva a [info@masspost.store](mailto:info@masspost.store). Può anche scrivere direttamente o mandare un messaggio su [Telegram](https://t.me/sennaook).",
  packageLabel: "Pacchetto (facoltativo)",
  packageEmpty: "Nessun pacchetto per ora — vorrei un consiglio",
  tiktokGroup: "Video su TikTok",
  instagramGroup: "Reels su Instagram",
  emailLabel: "E-mail",
  qrAlt: "Codice QR di Telegram per @sennaook",
  servicesList: [
    { value: "tiktok_mass_posting", label: "Pubblicazione di massa su TikTok" },
    { value: "instagram_mass_posting", label: "Pubblicazione di massa su Instagram" },
    { value: "charting", label: "Campagna di charting" },
    { value: "music_promotion", label: "Promozione musicale" },
    { value: "clipping", label: "Campagna di clip" },
    { value: "other", label: "Altro" },
  ],
  features: {
    dist: "Distribuzione di massa",
    accounts: "Account della rete TikTok",
    igAccounts: "Account della rete Instagram",
    always: "Pubblicazione 24/7",
    analytics: "Analisi di base",
    priority: "Supporto prioritario",
    hashtags: "Hashtag personalizzati",
    manager: "Manager dedicato",
    vip: "Supporto VIP",
    captions: "Didascalie personalizzate",
    schedule: "Programmazione prioritaria",
    unique: "Garanzia di video unico",
  },
  popular: "Popolare",
  best: "Più conveniente",
  perUnit: "reel",
  requestPackage: "Richieda questo",
  videos: "video",
  reels: "reel",
  tiktokHeading: "Pubblicazione di massa su TikTok",
  tiktokNote: "Prezzi in dollari USA, come pubblicati. La cifra è il numero di video pubblicati, non un conteggio di visualizzazioni.",
  igHeading: "Instagram Reels",
  igNote: "Prezzi in euro, come pubblicati. Oltre 125,000 reel la tariffa pubblicata è €0.026 a reel.",
  quoteBandTitle: "Charting e clip su preventivo",
  quoteBandBody: "Non c'è un listino pubblico per il charting né per le campagne di clip. L'ambito dipende dall'uscita, dai tagli, dalle piattaforme e dai tempi. Invii un brief e rispondiamo con un preventivo.",
  faqTitle: "Domande",
  related: "Correlati",
  processTitle: "Come si avvia una campagna",
  processIntro: "Gli stessi quattro passi valgono per la pubblicazione di massa, il charting e le campagne di clip. Non si inizia finché l'ambito non è concordato.",
  steps: [
    { title: "Invii il brief", text: "Usi il modulo, l'e-mail o Telegram. Includa il file o il link, le piattaforme e un pacchetto, oppure una nota in cui chiede un preventivo." },
    { title: "Concordi l'ambito", text: "Confermiamo che cosa sarà pubblicato, dove e con quale volume. Non Le chiediamo l'accesso ai Suoi account." },
    { title: "Pubblicare", text: "La maggior parte delle campagne è tutta online entro 24–72 ore da quando il video è arrivato e l'ambito è concordato." },
    { title: "Riferire il concordato", text: "Nel brief indichi quali cifre vuole ricevere. Non promettiamo una posizione in classifica né un totale di visualizzazioni." },
  ],
  inquiryTitle: "Aprire una richiesta",
  inquiryLead: "Basta un brief breve. Nome, e-mail, il servizio e che cosa vuole far pubblicare.",
  contactAsideTitle: "Parli con MediaMass",
  contactAside: "Le richieste si leggono dal modulo, dall'e-mail e da Telegram. Indichi il servizio e, se lo sa già, il pacchetto.",
  homeBandTitle: "Prezzi pubblicati, oppure un preventivo",
  homeBandBody: "La pubblicazione di massa su TikTok e Instagram ha un listino pubblico. Charting e campagne di clip si definiscono per uscita.",
  proofTitle: "Lavori selezionati",
  backHome: "Torni alla homepage",
  skip: "Vada al contenuto",
  notFoundTitle: "Questa pagina non è su questo sito",
  notFoundBody: "L'indirizzo può essere cambiato. Usi la homepage nella Sua lingua, oppure vada direttamente al contatto.",
};

const pages = {
  home: {
    kind: "home",
    short: "Home",
    title: "Pubblicazione di massa, charting e clip | MediaMass",
    description: "Pubblicazione di massa, charting e campagne di clip su TikTok, Reels e Shorts. Prezzi pubblicati oppure un preventivo. MediaMass.",
    kicker: "MediaMass · Nel mondo",
    h1: "Pubblicazione di massa, charting e clip per lavori che devono arrivare più lontano.",
    lead: "MediaMass pubblica video brevi su un'ampia rete di account su TikTok e Instagram. È la pubblicazione di massa (mass posting). Definisce anche campagne di charting intorno a un'uscita musicale e gestisce campagne di clip (clipping) su TikTok, Reels e Shorts.",
    facts: [
      { value: "250,000", label: "video al giorno, al tetto della fascia pubblicata" },
      { value: "24–72 h", label: "tempo tipico dopo che video e ambito sono concordati" },
      { value: "2 listini", label: "prezzi pubblici: TikTok in dollari, Reels in euro" },
      { value: "Nel mondo", label: "richieste accolte in qualsiasi lingua" },
    ],
    sections: [
      {
        type: "cards",
        h2: "Tre servizi, un brief",
        intro: "Scelga il lavoro che corrisponde al materiale che ha già. Se non è sicuro, lo dica nella richiesta e ne indicheremo uno.",
        cards: [
          { title: "Pubblicazione di massa", text: "Il Suo video, pubblicato molte volte sulla rete TikTok o Instagram. Si acquista un numero di pubblicazioni. I pacchetti partono da 1,000 e arrivano a 1,000,000 su TikTok.", href: "massPosting", label: "Pubblicazione di massa" },
          { title: "Charting", text: "Una campagna guidata dall'uscita. La distribuzione si pianifica intorno al suono e alla settimana in cui vuole attenzione. La posizione in classifica non è una voce del brief.", href: "charting", label: "Charting" },
          { title: "Clip", text: "Spezzoni brevi di un pezzo più lungo, pubblicati su TikTok, Reels e Shorts. Creator e montatori di clip fanno la distribuzione. Il prezzo è un preventivo.", href: "clipping", label: "Campagne di clip" },
        ],
      },
      {
        type: "prose",
        h2: "Che cosa compra davvero il prezzo",
        paragraphs: [
          "Un pacchetto di pubblicazione di massa indica un numero di pubblicazioni. Quel numero è ciò che si consegna: quante volte il video viene pubblicato. Non è una promessa di visualizzazioni, follower, stream o un posto in classifica.",
          "I termini dicono la stessa cosa in linguaggio giuridico: MediaMass non garantisce una copertura né un tasso di interazione specifici. Le piattaforme possono cambiare le regole, limitare la pubblicazione o rimuovere i post. Se un brief non si può eseguire, Glielo diciamo.",
          "Non prendiamo nemmeno l'accesso ai Suoi account personali o di etichetta. Le campagne girano sulla rete MediaMass. I profili restano Suoi.",
        ],
      },
      {
        type: "prose",
        h2: "Chi invia il lavoro",
        paragraphs: [
          "Artisti, etichette, manager, marchi e creator che hanno già un video, un suono o un pezzo più lungo da tagliare in clip. Le servono i diritti su tutto ciò che pubblichiamo, musica compresa. Se i diritti non sono chiari, lo dica prima che si inizi.",
          "Il pubblico può essere ovunque. Questo sito esce in 16 lingue, così il brief si può leggere nella lingua in cui lavora. Le didascalie vanno nella lingua delle persone che vuole raggiungere. Se quel pubblico è italiano, le didascalie vanno in italiano. Invii quel testo con il file. Se non lo invia, ci dica quale lingua usare.",
        ],
        bullets: [
          "Un video che vuole ripetuto: parta dalla [pubblicazione di massa](page:massPosting).",
          "Un brano e una settimana che contano: parta dal [charting](page:charting) o dalla [promozione musicale](page:music).",
          "Un materiale lungo che deve diventare molti clip brevi: parta dalle [campagne di clip](page:clipping).",
        ],
      },
    ],
    faqs: [
      { q: "Che cos'è la pubblicazione di massa?", a: "Pubblicazione di massa significa che lo stesso video esce su molti account, non una volta sul Suo. MediaMass lo vende come un numero di pubblicazioni su TikTok o Instagram. Il listino parte da 1,000 pubblicazioni." },
      { q: "La posizione in classifica è garantita?", a: "No. Una campagna di charting è costruita per mettere un'uscita davanti alle persone in una finestra che sceglie Lei. Stream, visualizzazioni e posti in classifica dipendono dalla musica, dal montaggio e dalle piattaforme. Garantiamo la distribuzione concordata, non una posizione." },
      { q: "Quanto in fretta parte una campagna?", a: "La maggior parte delle campagne è tutta online entro 24–72 ore da quando abbiamo il video e l'ambito è concordato." },
      { q: "Posso scrivere in una lingua diversa dall'inglese?", a: "Sì. Usi il modulo in qualsiasi lingua, oppure cambi lingua al sito. La richiesta arriva alla stessa casella: info@masspost.store." },
    ],
  },
  massPosting: {
    kind: "service",
    short: "Pubblicazione di massa",
    title: "Pubblicazione di massa (2026) | MediaMass",
    description: "Pubblicazione di massa su TikTok e Instagram. Il Suo video, a un volume indicato, di solito entro 24–72 ore. Veda i prezzi.",
    kicker: "Servizio · Pubblicazione di massa",
    h1: "Pubblicazione di massa su TikTok e Instagram.",
    lead: "La pubblicazione di massa è distribuzione a un volume indicato. Lei invia un video. MediaMass lo pubblica sulla rete di account per il numero di volte del pacchetto che sceglie.",
    sections: [
      {
        type: "prose",
        h2: "Che cosa sta comprando",
        paragraphs: [
          "Il numero del pacchetto è un conteggio di pubblicazioni. Un pacchetto TikTok da 30,000 significa 30,000 pubblicazioni del Suo video, non 30,000 visualizzazioni garantite. Le pubblicazioni si distribuiscono nella finestra di consegna, invece di uscire tutte nello stesso secondo. La finestra abituale, una volta concordati file e ambito, è di 24–72 ore.",
          "I pacchetti TikTok vanno da 1,000 video a $79 fino a 1,000,000 video a $11,999. I Reels di Instagram vanno da 1,000 reel a €139 fino a 250,000 reel a €6,500. Il listino completo, con ciò che aggiunge ogni fascia, è nella pagina dei [prezzi](page:pricing).",
          "Da 30,000 pubblicazioni in su sono inclusi hashtag personalizzati e un manager dedicato. Da 125,000 su TikTok sono incluse didascalie personalizzate. In qualsiasi fascia può comunque inviare la Sua didascalia. Se il pubblico è italiano, invii la didascalia in italiano.",
        ],
      },
      {
        type: "prose",
        h2: "TikTok e Instagram sono lavori diversi",
        paragraphs: [
          "La [pubblicazione di massa su TikTok](page:tiktok) è prezzata in dollari USA ed è la scala di volume più ampia, fino a un milione di pubblicazioni. I [Reels di Instagram](page:instagram) sono prezzati in euro, fino a 250,000 reel, con una tariffa pubblicata di €0.026 a reel da 125,000 in su.",
          "Usi TikTok quando il punto sono il suono e il feed dei consigli. Usi Instagram quando il video deve vivere anche come Reel. Molte uscite fanno entrambe le cose. Lo dica nel brief e mettiamo i due pacchetti nello stesso preventivo.",
        ],
      },
      {
        type: "prose",
        h2: "Che cosa non è la pubblicazione di massa",
        paragraphs: [
          "Non è una campagna di clip. I clip tagliano un materiale più lungo in molti brevi diversi e li pubblicano su TikTok, Reels e Shorts. La pubblicazione di massa ripete un video che Lei ha fornito. Se Le servono entrambi, legga le [campagne di clip](page:clipping) e ci dica quale materiale è quale.",
          "Non è nemmeno la promessa che un suono diventi di tendenza o che un brano entri in classifica. Quegli esiti si discutono nel [charting](page:charting). La fattura della pubblicazione di massa copre le pubblicazioni.",
        ],
        bullets: [
          "Deve possedere o controllare i diritti su video e audio.",
          "Non ci serve la password del Suo TikTok o del Suo Instagram.",
          "Le piattaforme possono rimuovere pubblicazioni o limitare la consegna. Quel limite è nei nostri termini.",
          "I contenuti illegali, abusivi o che violano diritti vengono rifiutati.",
        ],
      },
      {
        type: "prose",
        h2: "Come scegliere un volume",
        paragraphs: [
          "Parta più in basso se non ha mai fatto questo tipo di distribuzione e vuole vedere come viaggia il montaggio. 1,000 e 5,000 sono le misure di prova. Salga quando il montaggio è quello che vuole ripetere.",
          "30,000 è segnato Popolare su entrambe le scale perché è la prima fascia che aggiunge un manager dedicato e hashtag personalizzati. 250,000 su TikTok e 125,000 su Instagram sono segnati Più conveniente nel listino pubblicato. Più grande non è automaticamente meglio se i primi tre secondi del video sono deboli. Sistemi il montaggio prima di comprare l'ultimo gradino.",
        ],
      },
    ],
    faqs: [
      { q: "Il video esce sul mio account?", a: "No. Le pubblicazioni escono sulla rete MediaMass. I Suoi account restano Suoi. Non ne chiediamo le password." },
      { q: "Si può pubblicare nella mia lingua?", a: "Sì. Invii didascalia, hashtag e qualsiasi testo a schermo. Usiamo ciò che invia. Se il pubblico è italiano, la didascalia va in italiano. Se ha bisogno che la didascalia sia scritta, lo dica: le didascalie personalizzate sono incluse dalla fascia 125,000 di TikTok e dalla fascia 125,000 di Instagram." },
      { q: "Tutte le pubblicazioni escono insieme?", a: "No. La consegna si distribuisce nella finestra della campagna, di solito 24–72 ore dopo che abbiamo il file e un ambito concordato." },
      { q: "Che cosa devo inviare?", a: "Il file video o un link, la didascalia, gli hashtag, il pacchetto che vuole e la data che conta. Un link privato basta per la prima risposta." },
    ],
  },
  tiktok: {
    kind: "service",
    short: "Pubblicazione su TikTok",
    title: "Pubblicazione di massa su TikTok | MediaMass",
    description: "Pubblicazione di massa su TikTok, da 1,000 a 1,000,000 post. Prezzi in dollari, cosa include ogni fascia e come impostare la richiesta.",
    kicker: "Servizio · TikTok",
    h1: "Pubblicazione di massa su TikTok, da 1,000 a 1,000,000 pubblicazioni.",
    lead: "Una campagna di pubblicazione di massa su TikTok pubblica il Suo video sulla rete TikTok di MediaMass. Lei sceglie il numero di pubblicazioni. Il listino pubblicato va da $79 a $11,999.",
    sections: [
      {
        type: "prose",
        h2: "La scala pubblicata",
        paragraphs: [
          "1,000 pubblicazioni costano $79 e includono distribuzione di massa, account della rete TikTok, pubblicazione 24/7 e analisi di base. 5,000 costano $199 e 15,000 costano $399; entrambe aggiungono il supporto prioritario. 30,000 costano $749, segnati Popolare, e aggiungono hashtag personalizzati e un manager dedicato. 60,000 costano $1,299, con le stesse inclusioni.",
          "125,000 costano $2,199 e aggiungono supporto VIP e didascalie personalizzate. 250,000 costano $3,999, segnati Più conveniente, e aggiungono programmazione prioritaria e garanzia di video unico. 500,000 costano $6,999. 1,000,000 costa $11,999. Le stesse inclusioni di 250,000 valgono per queste due fasce alte. Le veda nel contesto nella pagina dei [prezzi](page:pricing).",
        ],
      },
      {
        type: "prose",
        h2: "Che cosa preparare per TikTok",
        paragraphs: [
          "Invii un video verticale. I primi secondi devono avere senso senza didascalia, perché molte persone guardano in muto e poi con l'audio. Se la campagna è per un brano, dica se va usato il suono ufficiale e invii il link del suono. Se il link del suono ancora non c'è, lo dica.",
          "Scriva la didascalia nella lingua del pubblico, non in quella dello studio. Un brano rap in tedesco rivolto alla Germania non dovrebbe uscire con una didascalia solo in inglese, salvo scelta esplicita. Se il pubblico è italiano, la didascalia va in italiano. Metta gli hashtag nel brief. Da 30,000 pubblicazioni, gli hashtag personalizzati fanno parte del pacchetto; sotto quella soglia, li invii Lei.",
          "Ci dica il giorno in cui le pubblicazioni devono essere in circolazione. La maggior parte delle campagne è tutta online entro 24–72 ore da un ambito concordato. Se la data di caricamento sulle piattaforme di streaming è fissa, conti all'indietro da quella data e ci contatti prima della settimana, non la mattina dell'uscita.",
        ],
      },
      {
        type: "prose",
        h2: "Come sta accanto a charting e clip",
        paragraphs: [
          "La pubblicazione di massa su TikTok è il prodotto di volume. Il [charting](page:charting) è il prodotto di uscita: lo stesso tipo di distribuzione, pianificato intorno a un suono e a una settimana, e quotato invece che scelto su un solo gradino. Le [campagne di clip](page:clipping) sono un'altra forma di lavoro: molti tagli brevi, YouTube Shorts compresi, invece di un file ripetuto.",
          "Se ha un solo video TikTok finito, compri un gradino di questa scala. Se ha un brano e un mucchio di girato grezzo, chieda i clip o un brief combinato. Non sostituiamo l'uno con l'altro in silenzio.",
        ],
      },
    ],
    faqs: [
      { q: "I prezzi sono in dollari?", a: "Sì. I pacchetti TikTok sono in dollari USA, da $79 per 1,000 pubblicazioni a $11,999 per 1,000,000. Instagram è un listino a parte, in euro." },
      { q: "250,000 pubblicazioni significano 250,000 visualizzazioni?", a: "No. Significano 250,000 pubblicazioni. Le visualizzazioni dipendono dal video e da TikTok. Su questa scala non vendiamo un conteggio di visualizzazioni." },
      { q: "Quale fascia include un manager?", a: "Un manager dedicato è incluso da 30,000 pubblicazioni in su. Il supporto VIP parte da 125,000." },
      { q: "Si può pubblicare anche il Reel?", a: "Sì, come [pacchetto Instagram](page:instagram) separato. Nomini entrambi nella stessa richiesta, così i tempi coincidono." },
    ],
  },
  instagram: {
    kind: "service",
    short: "Reels su Instagram",
    title: "Pubblicazione di Reels su Instagram | MediaMass",
    description: "Pubblicazione di Reels su Instagram, da 1,000 a 250,000 reel. Prezzi in euro, inclusioni e come richiedere una campagna.",
    kicker: "Servizio · Instagram",
    h1: "Pubblicazione di massa di Reels su Instagram, con prezzi in euro.",
    lead: "La scala Instagram pubblica il Suo video come Reels sulla rete Instagram di MediaMass. I volumi vanno da 1,000 a 250,000 reel. I prezzi vanno da €139 a €6,500.",
    sections: [
      {
        type: "prose",
        h2: "La scala pubblicata",
        paragraphs: [
          "1,000 reel costano €139, con distribuzione di massa, account della rete Instagram, pubblicazione 24/7 e analisi di base. 5,000 costano €399 e 15,000 costano €749, entrambi con supporto prioritario. 30,000 costano €1,199, segnati Popolare, e aggiungono hashtag personalizzati e un manager dedicato. 60,000 costano €1,999, con le stesse inclusioni.",
          "125,000 costano €3,250, segnati Più conveniente, alla tariffa pubblicata di €0.026 a reel. Aggiungono supporto VIP, didascalie personalizzate, programmazione prioritaria e garanzia di video unico. 250,000 costano €6,500, alla stessa tariffa a reel e con le stesse inclusioni. Oltre 125,000, volumi su misura si possono discutere a partire da quella tariffa di €0.026. La tabella è nella pagina dei [prezzi](page:pricing).",
        ],
      },
      {
        type: "prose",
        h2: "Che cosa rende diverso un brief per i Reels",
        paragraphs: [
          "Invii lo stesso file verticale che pubblicherebbe Lei, oppure ci chieda di usare il file TikTok se già va bene. Dica se il fotogramma di copertina conta. Scriva didascalia e hashtag nella lingua del pubblico. Se quel pubblico è italiano, usi l'italiano. Anche il testo a schermo, se c'è, deve seguire quella lingua.",
          "Instagram e TikTok non si comportano come un'unica rete. Un conteggio di pubblicazioni sull'uno non è un conteggio sull'altro. Se li vuole entrambi, li ordini entrambi e dica se devono correre nella stessa finestra di 24–72 ore.",
          "La pubblicazione di massa dei Reels resta la ripetizione di un video. Non è una serie di tagli fatti dai creator. Per quello usi una [campagna di clip](page:clipping), che copre anche YouTube Shorts.",
        ],
      },
      {
        type: "prose",
        h2: "Diritti e account",
        paragraphs: [
          "Le servono i diritti sull'immagine e sull'audio. Una fuga, un sample non liberato o un pezzo di live copiato sono un motivo per fermarci. I termini mettono quella responsabilità sul cliente, e chiediamo se qualcosa non è chiaro.",
          "Non ci serve mai l'accesso all'account Instagram del marchio o dell'artista. La campagna gira sulla nostra rete. Se l'obiettivo è anche far crescere quell'account ufficiale, lo dica: la distribuzione può indicarlo con una didascalia e un tag, ma non entra al Suo posto.",
        ],
      },
    ],
    faqs: [
      { q: "Perché i prezzi Instagram sono in euro e quelli TikTok in dollari?", a: "È così che il listino è pubblicato. Sul sito non convertiamo una valuta nell'altra. La richiesta può includere entrambi." },
      { q: "Che cosa significa €0.026 a reel?", a: "Da 125,000 reel in su, la tariffa pubblicata è €0.026 a reel. 125,000 reel costano €3,250. 250,000 reel costano €6,500." },
      { q: "Il manager è incluso?", a: "Da 30,000 reel in su, sì. Supporto VIP, didascalie personalizzate, programmazione prioritaria e garanzia di video unico partono da 125,000." },
      { q: "La didascalia può essere in un'altra lingua?", a: "Sì. La invii. Se il pubblico è italiano, la didascalia va in italiano. La scrittura di didascalie personalizzate è inclusa solo dalla fascia 125,000; sotto quella soglia, fornisca il testo." },
    ],
  },
  charting: {
    kind: "service",
    short: "Charting",
    title: "Campagne di charting musicale (2026) | MediaMass",
    description: "Campagne di charting per uscite musicali. Distribuzione in formato breve nella finestra che sceglie Lei. Nessuna posizione promessa.",
    kicker: "Servizio · Charting",
    h1: "Campagne di charting per un'uscita, non per una posizione garantita.",
    lead: "Una campagna di charting usa la distribuzione in formato breve per mettere una registrazione davanti alle persone durante una settimana definita. MediaMass concorderà la distribuzione. MediaMass non concorderà una posizione in classifica.",
    sections: [
      {
        type: "prose",
        h2: "Che cosa si intende per charting",
        paragraphs: [
          "Etichette e manager usano la parola per liste diverse: classifiche Spotify, classifiche Apple Music, pagine suono di TikTok e classifiche di genere o di paese su altri servizi di streaming. Non sono la stessa lista e non le controlla un'agenzia.",
          "Ciò che un'agenzia può controllare è più stretto. Possiamo pubblicare un video, o far pubblicare dei clip, con il Suo suono, in una finestra che sceglie Lei, a un volume che approva. Ascoltatori, salvataggi, ingressi in playlist e posti in classifica sono ciò che accade dopo, se accade. I termini dicono già che non garantiamo una copertura né un tasso di interazione specifici. Lo legga prima di incaricarci.",
        ],
      },
      {
        type: "prose",
        h2: "Che cosa ci serve in un brief di charting",
        paragraphs: [
          "La registrazione, i link di streaming e il link del suono TikTok, se esiste. I territori e le lingue che contano. La data in cui il brano è disponibile. Un video verticale, oppure girato di cui possiamo parlare come lavoro di [clip](page:clippingMusic). Qualsiasi frase che non vuole vedere a schermo.",
          "Ci dica di quale classifica parla. «Fallo entrare in classifica» non è un brief. «Spotify in Messico, uscita venerdì, didascalie in spagnolo, solo l'audio ufficiale» è un brief. Quotiamo da lì, insieme a qualsiasi volume di [pubblicazione di massa](page:massPosting) che voglia anche. Se il pubblico è italiano, le didascalie vanno in italiano.",
        ],
      },
      {
        type: "prose",
        h2: "Come si prezza il lavoro",
        paragraphs: [
          "Nel listino pubblico non c'è una voce di charting. La pubblicazione di massa su TikTok e Instagram ha gradini fissi. Una campagna di charting si quota perché il mix cambia: una piattaforma o tre, un video o un insieme di clip, un paese o diversi, una settimana o una corsa più lunga.",
          "Se sa già di volere 30,000 pubblicazioni su TikTok e nient'altro, non Le serve un preventivo su misura. Ordini il [pacchetto TikTok](page:tiktok). Lo chiami charting solo quando il lavoro è l'uscita, non un singolo gradino.",
        ],
        bullets: [
          "Audio ufficiale, usato nelle pubblicazioni, così gli ascolti si raccolgono su una pagina suono.",
          "Didascalie nella lingua di ogni territorio che ha nominato.",
          "Una data di avvio legata all'uscita in streaming, non al giorno in cui il file capita di arrivare.",
          "Una nota scritta di ciò che verrà riferito, concordata prima che si pubblichi qualcosa.",
        ],
      },
      {
        type: "prose",
        h2: "Un modo utile per giudicare qualsiasi offerta di charting",
        paragraphs: [
          "Chieda che cosa viene venduto: pubblicazioni, clip o una posizione. Chieda che cosa succede se la piattaforma rimuove una parte delle pubblicazioni. Chieda se i Suoi account vengono toccati. Chieda quale classifica, in quale paese. Se la risposta sulla posizione è una promessa, la confronti con i nostri termini. Noi quella promessa non la facciamo.",
          "La guida pratica è in [come funzionano le campagne di charting](page:guideCharting). La pianificazione specifica per la musica è nella [promozione musicale](page:music).",
        ],
      },
    ],
    faqs: [
      { q: "Si può collocare un brano nella classifica Spotify?", a: "Possiamo fare la distribuzione intorno all'uscita. Non possiamo collocare il brano in classifica. La posizione la decide la piattaforma a partire da un comportamento di ascolto che non controlliamo." },
      { q: "Il lavoro copre i suoni TikTok e le classifiche di streaming?", a: "Il brief può nominare TikTok, Spotify, Apple Music o un altro servizio che Le interessa. Il lavoro che consegniamo resta la distribuzione breve concordata, non una modifica dentro la classifica di quel servizio." },
      { q: "Esiste un prezzo fisso per il charting?", a: "No. La pubblicazione di massa ha un listino. Il charting si quota dal brief. Invii il brano, la data e i territori." },
      { q: "Con quanto anticipo conviene parlarne?", a: "Prima della settimana di uscita. La pubblicazione in sé di solito richiede 24–72 ore una volta concordati video e ambito, ma il montaggio e il link del suono chiedono più tempo per essere giusti." },
    ],
  },
  music: {
    kind: "service",
    short: "Promozione musicale",
    title: "Promozione musicale (2026) | MediaMass",
    description: "Promozione musicale per artisti ed etichette: TikTok, Instagram, charting e clip intorno a un'uscita. Chieda un preventivo.",
    kicker: "Servizio · Musica",
    h1: "Promozione musicale costruita sulla distribuzione, non su uno slogan.",
    lead: "Per una registrazione, promozione in MediaMass significa un piano concreto: pubblicazione di massa, un brief di charting, una campagna di clip o un mix. Il brano deve essere uno di cui ha i diritti di uscita.",
    sections: [
      {
        type: "prose",
        h2: "Che cosa inviare per un'uscita",
        paragraphs: [
          "Invii il link del master o uno stream privato, la copertina, il nome dell'artista come va scritto e la data in cui il brano è online sui servizi di streaming. Se un suono TikTok esiste già, invii quell'URL. Se non esiste, dica chi lo creerà e quando.",
          "Aggiunga il pubblico in parole semplici: lingua, paesi e se il brano punta a una scena (club, rap, cantautore, colonna sonora) o a un feed ampio. Lo usiamo per scegliere le didascalie e per decidere se un video ripetuto basta o se il lavoro sono i [clip musicali](page:clippingMusic).",
        ],
      },
      {
        type: "prose",
        h2: "Tre modi in cui di solito si tratta un brano",
        paragraphs: [
          "Un solo video verticale finito, pubblicato molte volte, è [pubblicazione di massa su TikTok](page:tiktok), [Reels di Instagram](page:instagram) o entrambi. Il gradino lo può scegliere Lei dal listino.",
          "Una settimana di uscita, con un suono che vuole usato e un territorio che conta, è una [campagna di charting](page:charting). Si quota.",
          "Interviste, prese dal vivo, girato di studio o un video musicale lungo che deve diventare molti clip diversi sono clip. I montatori pubblicano quei tagli su TikTok, Reels e Shorts. Anche questo si quota, ed è descritto nella pagina dei [clip musicali](page:clippingMusic).",
        ],
      },
      {
        type: "prose",
        h2: "Lingua, territorio e tempi",
        paragraphs: [
          "Una campagna può rivolgersi a un pubblico ovunque. La didascalia deve corrispondere a quel pubblico. Se il pubblico è italiano, la didascalia va in italiano. Un attacco in portoghese del Brasile e uno in portoghese europeo non sono sempre intercambiabili: se ha una preferenza, la metta per iscritto. Lo stesso vale per lo spagnolo di Spagna e per quello dell'America Latina, e per il cinese semplificato se è quello il pubblico che intende.",
          "Non prenoti il volume più alto per la mattina dell'uscita se il video è ancora in export. Concordi prima file, suono e ambito. Il conto delle 24–72 ore parte allora, non quando arriva la prima e-mail.",
        ],
      },
    ],
    faqs: [
      { q: "Si promuovono brani che non sono su Spotify?", a: "Sì, se c'è un luogo lecito dove vuole che le persone vadano e un video che possiamo pubblicare. Ci dica il link di destinazione. Il discorso sul charting ha senso solo dove esiste una classifica per quell'uscita." },
      { q: "Un manager può fare il brief per più artisti?", a: "Sì. Una richiesta può descrivere più di un'uscita. Tenga i diritti chiari per ciascuna." },
      { q: "Le didascalie vengono scritte?", a: "Le invii se le ha. Se il pubblico è italiano, le didascalie vanno in italiano. Le didascalie personalizzate sono incluse nelle fasce alte della pubblicazione di massa. In un lavoro di charting o di clip a preventivo, la lingua della didascalia fa parte dell'ambito." },
      { q: "MediaMass trattiene una quota del master?", a: "I prezzi pubblicati della pubblicazione di massa sono compensi per le pubblicazioni, non punti su un master. Anche una campagna a preventivo è un compenso, salvo diverso accordo scritto. Non presumiamo la proprietà della Sua registrazione." },
    ],
  },
  clipping: {
    kind: "service",
    short: "Campagne di clip",
    title: "Campagne di clip per video brevi | MediaMass",
    description: "Campagne di clip che pubblicano spezzoni su TikTok, Reels e YouTube Shorts. Come funziona il brief e come chiedere un preventivo.",
    kicker: "Servizio · Clip",
    h1: "Campagne di clip su TikTok, Reels e Shorts.",
    lead: "Una campagna di clip trasforma un materiale più lungo in molti clip brevi e fa pubblicare quei clip su TikTok, Instagram Reels e YouTube Shorts. Creator e montatori di clip fanno la pubblicazione. Il prezzo è un preventivo.",
    sections: [
      {
        type: "prose",
        h2: "In che cosa i clip differiscono dalla pubblicazione di massa",
        paragraphs: [
          "La [pubblicazione di massa](page:massPosting) ripete un video che ha già finito. I clip partono da qualcosa di più lungo — un brano, un video musicale, un podcast, una live, un'intervista, una demo di prodotto — e lo tagliano in pezzi brevi che possono stare da soli.",
          "Quei pezzi escono su TikTok, Reels e Shorts. Il punto è la ripetizione con varietà: più di un attacco, più di una durata, più di un tipo di account. Un solo file ripetuto mille volte è l'altro servizio. Dica quale vuole, o li chieda entrambi.",
        ],
      },
      {
        type: "prose",
        h2: "Che cosa può inviare",
        paragraphs: [
          "Invii il materiale lungo e, se li conosce, i momenti che secondo Lei sono i clip. Un attacco, una frase, un'immagine, un drop. Se non lo sa, lo dica: Le diremo che cosa taglieremmo prima che si pubblichi qualcosa.",
          "Invii anche la destinazione. Per la musica, di solito, sono il suono ufficiale e il link di streaming. Per un prodotto o un programma, è l'account o la pagina che la didascalia deve nominare. Per un podcast, è l'URL della puntata. Clip senza destinazione sono solo clip.",
        ],
        bullets: [
          "Musica: usi il brief dei [clip musicali](page:clippingMusic), con il suono ufficiale.",
          "Parlato e interviste: nomini le battute che non vanno usate fuori contesto.",
          "Prodotti e marchi: nomini ciò che non può comparire accanto al prodotto.",
          "Girato dal vivo: confermi di avere il diritto di ripubblicarlo.",
        ],
      },
      {
        type: "prose",
        h2: "Ambito, preventivo e ciò che non inventeremo",
        paragraphs: [
          "I clip non sono nel listino pubblico, perché un clip prodotto di 20 secondi e una campagna musicale di tre settimane non sono lo stesso lavoro. Ci dica le piattaforme, le lingue, il numero approssimativo di clip che ha in mente e le date. Rispondiamo con un ambito e un prezzo.",
          "Non inventeremo un conteggio di creator, una garanzia di visualizzazioni o un caso di studio per questa pagina. Se Le serve un numero nel preventivo — clip da pubblicare, piattaforme, lingue, inizio e fine — lo chieda per iscritto. Il resoconto deve corrispondere a quella lista, non a un modello che non abbiamo concordato.",
        ],
      },
      {
        type: "prose",
        h2: "Lingue e feed",
        paragraphs: [
          "Un clip che dipende dalla parola deve essere nella lingua del feed, oppure sottotitolato in quella lingua. Invii i sottotitoli se li ha. Un clip visivo, senza parola, può viaggiare più lontano, ma la didascalia ha comunque bisogno di una lingua. Nomini i pubblici. «Globale» va bene solo se accetta anche le didascalie in inglese come default. Se il pubblico è italiano, le didascalie vanno in italiano.",
          "Shorts, Reels e TikTok sono tre caricamenti, non una pubblicazione incrociata che si comporta sempre allo stesso modo. Il preventivo deve dire quali dei tre sono nell'ambito. Lasciarne fuori uno è una decisione, non un incidente.",
        ],
      },
    ],
    faqs: [
      { q: "Che cos'è una campagna di clip?", a: "È una serie di clip brevi, tagliati da un materiale più lungo e pubblicati su TikTok, Instagram Reels e YouTube Shorts da creator e montatori di clip. Non è lo stesso prodotto di un pacchetto di pubblicazione di massa, che ripete un video finito." },
      { q: "Quanto costano i clip?", a: "Si quotano. Non c'è un gradino clip accanto ai listini TikTok e Instagram. Invii il materiale, le piattaforme e le date." },
      { q: "Le visualizzazioni sono garantite?", a: "No. Concordiamo che cosa sarà prodotto e pubblicato. Le visualizzazioni non sono un numero contrattuale, salvo che un preventivo scritto dica altrimenti, e i nostri termini standard non promettono una cifra di copertura." },
      { q: "I clip possono includere musica e un marchio nello stesso brief?", a: "Solo se ha i diritti su entrambi e il brief li tiene abbastanza separati da poterli approvare. Nel dubbio, invii due richieste." },
    ],
  },
  clippingMusic: {
    kind: "service",
    short: "Clip musicali",
    title: "Campagne di clip musicali (2026) | MediaMass",
    description: "Clip musicali: spezzoni di un'uscita su TikTok, Reels e Shorts, con l'audio ufficiale. Chieda un preventivo a MediaMass.",
    kicker: "Servizio · Clip musicali",
    h1: "Campagne di clip musicali, tagliate intorno all'attacco.",
    lead: "I clip musicali prendono un'uscita — il brano, il video, la presa dal vivo, il girato di studio — e trasformano i momenti più forti in clip brevi su TikTok, Reels e Shorts.",
    sections: [
      {
        type: "prose",
        h2: "Perché la musica si taglia invece di essere solo ripetuta",
        paragraphs: [
          "Un video verticale finito si può pubblicare in massa così com'è. È lo strumento giusto quando il montaggio Le piace già. I clip sono lo strumento giusto quando ha più materiale di un solo montaggio, o quando il brano ha diversi momenti che potrebbero funzionare e non sa ancora quale il feed prenderà.",
          "Ogni clip dovrebbe usare il suono ufficiale quando l'obiettivo è una pagina suono. Un audio copiato, una versione non ufficiale accelerata o un clip in muto non alimentano quella pagina. Dica se le versioni non ufficiali sono vietate. Le tratteremo come vietate, salvo che dica altrimenti.",
        ],
      },
      {
        type: "prose",
        h2: "Che cosa mettere nel brief",
        paragraphs: [
          "I link di streaming, l'URL del suono, la data di uscita e le lingue. Il girato: video musicale, lyric video, live, studio, intervista, oppure «solo audio, i visual vanno costruiti». Se il visual va creato perché non ne ha, lo dica all'inizio. Cambia il preventivo.",
          "Segni i timestamp in cui crede già. Un drop a 0:42, una frase nella seconda strofa, un'inquadratura del pubblico. I montatori lavorano più in fretta e in modo più costante da un file segnato che da un «a occhio». Approva comunque il brief prima che la pubblicazione inizi.",
          "Se vuole anche un volume netto di un montaggio principale, aggiunga un pacchetto [TikTok](page:tiktok) o [Instagram](page:instagram) alla stessa richiesta. I clip non sostituiscono quella scala. Il [charting](page:charting) è il nome del piano della settimana di uscita che può includere entrambi.",
        ],
      },
      {
        type: "prose",
        h2: "Territori e lingua",
        paragraphs: [
          "Un rap francese e un pop in spagnolo non dovrebbero condividere la didascalia. Nomini i paesi solo perché lingua e riferimenti siano giusti, non perché fingiamo di avere un ufficio in ciascuno. Lavoriamo in tutto il mondo da un'unica operazione. Il sito è tradotto perché il brief sia leggibile. I clip hanno comunque bisogno di una decisione umana sulla lingua. Se il pubblico è italiano, le didascalie vanno in italiano.",
          "I tempi dell'uscita contano più di un numero tondo di clip. Una campagna che parte quando il brano è fuori da un mese è un lavoro diverso da una campagna che parte il giorno dell'uscita. Ci dica quale delle due sta comprando.",
        ],
      },
    ],
    faqs: [
      { q: "I clip usano il suono ufficiale?", a: "Sì, quando lo richiede. Invii il link del suono. Non inventiamo un remix non ufficiale, salvo che lo chieda esplicitamente, e anche allora solo se i diritti sono Suoi." },
      { q: "Si può tagliare un brano che non ha ancora un video?", a: "A volte. Se il visual va creato, il preventivo include quel lavoro. L'audio da solo, senza un piano per l'immagine, non è una campagna di clip." },
      { q: "I clip musicali sono la stessa cosa della promozione su Spotify?", a: "No. Spotify è una destinazione. I clip sono la distribuzione breve che può indicare lì. Non vendiamo l'inserimento in playlist come prodotto." },
      { q: "Come chiedo un prezzo?", a: "Usi il modulo di [contatto](page:contact) e scelga i clip. Includa la data di uscita, i link e se TikTok, Reels e Shorts sono tutti nell'ambito." },
    ],
  },
  pricing: {
    kind: "pricing",
    short: "Prezzi",
    title: "Prezzi della pubblicazione e preventivi | MediaMass",
    description: "Prezzi della pubblicazione di massa su TikTok in dollari e dei Reels su Instagram in euro. Charting e clip su preventivo.",
    kicker: "Prezzi",
    h1: "Prezzi per la pubblicazione di massa. Preventivi per il resto.",
    lead: "I volumi di TikTok e Instagram sono pubblicati sotto, nella valuta già presente nel listino. Charting e campagne di clip si definiscono per uscita e si rispondono con un preventivo.",
    sections: [
      {
        type: "prose",
        h2: "Come leggere i listini",
        paragraphs: [
          "Il numero accanto a un prezzo è un conteggio di pubblicazioni. $749 comprano 30,000 pubblicazioni su TikTok, non 30,000 visualizzazioni. €1,199 comprano 30,000 Reels. I termini dicono che i prezzi sono al netto dell'IVA di legge e che una copertura o un tasso di interazione specifici non sono garantiti.",
          "Popolare e Più conveniente sono etichette del listino esistente, non l'affermazione che quelle fasce rendano di più per ogni video. Scelga il volume che può sostenere con un attacco forte, poi salga. Volumi Instagram su misura oltre 125,000 si possono discutere a €0.026 a reel, la tariffa pubblicata.",
        ],
      },
    ],
    faqs: [
      { q: "I prezzi sono trattabili?", a: "I gradini pubblicati sono i gradini pubblicati. Il preventivo si usa quando il lavoro è charting, campagne di clip o un mix che non è un singolo gradino." },
      { q: "I prezzi compaiono nella mia valuta locale?", a: "No. TikTok resta in dollari USA e Instagram resta in euro, così la cifra che vede è la cifra del listino. Non pubblichiamo prezzi convertiti." },
      { q: "Che cosa significa la garanzia di video unico?", a: "È un'inclusione delle fasce alte del listino pubblicato: 250,000 pubblicazioni TikTok e oltre, e 125,000 reel Instagram e oltre. Non è una garanzia di visualizzazioni." },
      { q: "Come si paga?", a: "Invii prima la richiesta. Il pagamento si organizza una volta concordato l'ambito. I termini descrivono fatturazione, IVA e annullamento in modo più dettagliato." },
    ],
  },
  contact: {
    kind: "contact",
    short: "Contatto",
    title: "Contatto MediaMass – chieda una campagna | MediaMass",
    description: "Richieda una campagna di pubblicazione di massa, charting o clip. E-mail info@masspost.store, il modulo o Telegram @sennaook.",
    kicker: "Contatto",
    h1: "Ci dica che cosa vuole far pubblicare.",
    lead: "Il modulo, l'indirizzo e-mail e Telegram arrivano allo stesso posto. Includa il materiale, il servizio e i tempi. La scelta del pacchetto è facoltativa.",
    faqs: [
      { q: "Dove arriva il modulo?", a: "A info@masspost.store, lo stesso indirizzo a cui può scrivere direttamente. Telegram è @sennaook." },
      { q: "Posso scrivere nella mia lingua?", a: "Sì. Il sito è disponibile in 16 lingue. La richiesta può essere in una qualsiasi di esse, o in una lingua in cui il sito non è tradotto." },
      { q: "Servono le password dei miei social?", a: "No. Non invii password nel modulo." },
    ],
  },
  faq: {
    kind: "faq",
    short: "FAQ",
    title: "FAQ su pubblicazione e charting | MediaMass",
    description: "Risposte dirette su pubblicazione di massa, charting, clip, prezzi, tempi, account e ciò che MediaMass non garantisce.",
    kicker: "FAQ",
    h1: "Domande che ci fanno prima di una campagna.",
    lead: "Risposte brevi, coerenti con i termini. Se la Sua domanda è in realtà un brief, usi il modulo e metta lì il dettaglio.",
    sections: [
      {
        type: "prose",
        h2: "Parta da qui se sta confrontando agenzie",
        paragraphs: [
          "Faccia a ogni fornitore le stesse quattro domande. Quale numero è in fattura: pubblicazioni, clip o una posizione? Di chi sono gli account usati? Che cosa succede quando una piattaforma rimuove le pubblicazioni? In quali lingue possono essere le didascalie? Le nostre risposte sono in questa pagina e nei [termini](https://masspost.store/nutzungsbedingungen).",
        ],
      },
    ],
    faqs: [
      { q: "Che cosa vende MediaMass?", a: "Pubblicazione di massa su TikTok e Instagram a volumi pubblicati, più campagne di charting a preventivo e campagne di clip a preventivo su TikTok, Reels e Shorts." },
      { q: "Qual è il pacchetto TikTok più grande?", a: "1,000,000 pubblicazioni a $11,999. Il tetto della fascia descritta nei termini è fino a 250,000 video al giorno, a seconda del pacchetto. Un pacchetto da un milione di pubblicazioni non è la stessa cosa di una consegna in un giorno." },
      { q: "Qual è il pacchetto Instagram più grande?", a: "250,000 reel a €6,500, che è la tariffa pubblicata di €0.026 a reel. Volumi su misura oltre 125,000 si possono chiedere a partire da quella tariffa." },
      { q: "Quanto dura la messa online?", a: "La maggior parte delle campagne è tutta online entro 24–72 ore da quando il video è ricevuto e l'ambito è concordato." },
      { q: "Viralità o un posto in classifica sono garantiti?", a: "No. Concordiamo una distribuzione. Posizione, visualizzazioni e stream non sono garantiti. I termini lo dicono in modo esplicito." },
      { q: "Serve l'accesso ai miei account?", a: "No. Le campagne girano sulla rete MediaMass. Non invii mai una password." },
      { q: "Che cosa sono le campagne di clip?", a: "Clip brevi tagliati da un materiale più lungo e pubblicati su TikTok, Reels e Shorts da creator e montatori di clip. Si quotano, non sono elencati come pacchetto fisso." },
      { q: "Chi può diventare cliente?", a: "Artisti, etichette, manager, marchi e creator che detengono i diritti sui contenuti. Lavoriamo in tutto il mondo. Rifiutiamo contenuti illegali o di cui non ha il diritto di pubblicazione." },
      { q: "In quali lingue lavora MediaMass?", a: "Il sito è in inglese, tedesco, spagnolo, francese, portoghese, italiano, turco, arabo, russo, polacco, olandese, giapponese, coreano, cinese, hindi e indonesiano. Le richieste in altre lingue vengono comunque lette." },
      { q: "Come si inizia?", a: "Usi il [contatto](page:contact), scriva a info@masspost.store o mandi un messaggio a Telegram @sennaook. Nomini il servizio, il materiale e la data." },
    ],
  },
  about: {
    kind: "about",
    short: "Chi siamo",
    title: "MediaMass – campagne in tutto il mondo | MediaMass",
    description: "MediaMass gestisce pubblicazione di massa, charting e campagne di clip in tutto il mondo. Cosa dichiara di fare e come iniziare.",
    kicker: "Chi siamo",
    h1: "Una società di distribuzione internazionale per il formato breve.",
    lead: "MediaMass pubblica video a volumi indicati su TikTok e Instagram, definisce il charting intorno alle uscite musicali e gestisce campagne di clip su TikTok, Reels e Shorts. I clienti non sono limitati a un paese.",
    sections: [
      {
        type: "prose",
        h2: "A che cosa è destinata la società",
        paragraphs: [
          "MediaMass è nata da un'osservazione pratica: una registrazione può viaggiare più lontano sul video breve, in pochi giorni, di quanto faccia in un lungo ciclo di stampa tradizionale. La società fa distribuzione su una rete che descrive come più di 250,000 account TikTok, più la distribuzione di Instagram Reels, e ora prende anche brief di clip.",
          "I fatti pubblici sono quelli di questo sito. Fino a 250,000 video al giorno, a seconda del pacchetto. Messa online, per la maggior parte delle campagne, entro 24–72 ore da un ambito concordato. L'assistenza è offerta a qualsiasi ora. I prezzi della pubblicazione di massa sono pubblicati. Charting e clip si quotano. I termini sono regolati dalle leggi della Repubblica Federale di Germania. Un indirizzo civico non è pubblicato qui, e questa pagina non ne inventerà uno.",
        ],
      },
      {
        type: "prose",
        h2: "Come viene svolto il lavoro",
        paragraphs: [
          "Le pubblicazioni si distribuiscono nella finestra della campagna, con variazione di orario, invece di essere scaricate in un istante. Il contenuto viene rivisto prima che una campagna vada online. Gli account del cliente non sono necessari e non vanno consegnati.",
          "La rete è mantenuta come un'operazione continua: gli account vengono rinnovati e aggiunti perché la rete resti utilizzabile. È una descrizione del servizio, non una statistica di performance. Non pubblichiamo nomi di clienti, loghi o risultati su questo sito, salvo che siano aggiunti, con permesso, al file di prove che per ora resta spento.",
        ],
      },
      {
        type: "prose",
        h2: "Nel mondo, nelle lingue che i clienti usano",
        paragraphs: [
          "C'è un'unica operazione, non una pagina-vetrina per paese. Il sito è scritto in 16 lingue perché un artista a San Paolo, un'etichetta a Seul e un manager a Berlino possano leggere la stessa offerta nella propria lingua. L'offerta non cambia per città. La didascalia del video sì. Se il pubblico è italiano, la didascalia va in italiano.",
          "Se sta confrontando questa pagina con una versione precedente del sito: gli URL di paese ora reindirizzano alla lingua che corrisponde. Il vecchio URL inglese dell'Argentina è oggi il sito in arabo, perché quel percorso è la cartella della lingua araba. Lo spagnolo, Argentina compresa, è sul sito in spagnolo.",
        ],
      },
    ],
    faqs: [
      { q: "MediaMass è un'etichetta?", a: "No. Non prendiamo il Suo master come parte di un pacchetto standard. Distribuiamo e, quando il brief lo chiede, tagliamo clip e pianifichiamo una campagna di uscita." },
      { q: "Dove ha sede MediaMass?", a: "I termini indicano il diritto tedesco e la sede legale della società come foro per i clienti commerciali. Un indirizzo civico pubblico non è stampato su questo sito." },
      { q: "Come si raggiunge MediaMass?", a: "info@masspost.store, Telegram @sennaook o il [modulo di contatto](page:contact)." },
    ],
  },
  guides: {
    kind: "article",
    short: "Guide",
    title: "Guide: pubblicazione di massa e clip | MediaMass",
    description: "Guide pratiche: che cos'è la pubblicazione di massa, come si imposta un brief di charting e come si quota una campagna di clip.",
    kicker: "Guide",
    h1: "Lo legga prima di comprare un volume.",
    lead: "Tre guide. Spiegano il vocabolario, il brief e la differenza tra un conteggio di pubblicazioni e un risultato. Non sono una classifica di altre società.",
    sections: [
      {
        type: "cards",
        h2: "Le tre guide",
        cards: [
          { title: "Che cos'è la pubblicazione di massa", text: "Una definizione utile quando una proposta è vaga: pubblicazioni contro visualizzazioni, il Suo account contro una rete, e che cosa inviare.", href: "guideMass", label: "Legga la guida" },
          { title: "Come funziona un brief di charting", text: "Quale classifica intende, a che cosa serve una pagina suono e perché una posizione non può essere una voce di listino.", href: "guideCharting", label: "Legga la guida" },
          { title: "Come funzionano le campagne di clip", text: "Molti tagli brevi su TikTok, Reels e Shorts, e le domande a cui un preventivo deve rispondere.", href: "guideClipping", label: "Legga la guida" },
        ],
      },
      {
        type: "prose",
        h2: "Perché queste pagine esistono",
        paragraphs: [
          "Gran parte della confusione in questo mercato nasce da uno scambio: il compratore crede di aver acquistato un esito, e il venditore ha consegnato una quantità di pubblicazioni. Queste guide tengono separate le due idee. Quando è pronto a comprare la quantità, o a chiedere un preventivo, le pagine dei servizi e il [listino](page:pricing) sono il passo successivo.",
        ],
      },
    ],
    faqs: [
      { q: "Le guide sono recensioni indipendenti?", a: "No. Sono scritte da MediaMass, sui servizi che MediaMass vende, perché possa incaricarci senza indovinare." },
    ],
  },
  guideMass: {
    kind: "article",
    short: "Che cos'è la pubblicazione di massa?",
    title: "Che cos'è la pubblicazione di massa? | MediaMass",
    description: "Una guida chiara alla pubblicazione di massa: cos'è, cosa conta un pacchetto, cosa preparare e cosa nessun fornitore serio garantisce.",
    kicker: "Guida",
    h1: "Che cos'è la pubblicazione di massa, in parole chiare.",
    lead: "Pubblicazione di massa significa che un video viene pubblicato su molti account. Ciò che può comprare è il numero di pubblicazioni. Tutto il resto è una conseguenza, non una voce di listino.",
    sections: [
      {
        type: "prose",
        h2: "Una definizione che regge a una chiamata commerciale",
        paragraphs: [
          "Se pubblica un video da sé, esiste una volta, sul Suo account. La pubblicazione di massa pubblica quel video molte volte, su una rete di account gestita a questo scopo. MediaMass vende le ripetizioni come pacchetti: da 1,000 fino a 1,000,000 su TikTok, da 1,000 fino a 250,000 su Instagram.",
          "Si confonde con comprare visualizzazioni, comprare follower o «diventare virali». Sono frasi diverse. Una visualizzazione è una riproduzione. Un follower è l'iscrizione a un account. Un momento virale è uno schema che altre persone creano dopo aver visto qualcosa. Una pubblicazione è una pubblicazione. Quando legge una proposta, sottolinei il sostantivo.",
        ],
      },
      {
        type: "prose",
        h2: "Che cosa succede dopo che invia un file",
        paragraphs: [
          "Invii il video, la didascalia, gli hashtag e il pacchetto. MediaMass conferma l'ambito. Non entriamo al Suo posto. Le pubblicazioni escono poi sulla rete in una finestra che, per la maggior parte delle campagne, è di 24–72 ore dopo quella conferma. Sono scaglionate. Una raffica unica nello stesso secondo non è il disegno.",
          "Le fasce più alte aggiungono aiuto operativo: un manager dedicato da 30,000 pubblicazioni, didascalie personalizzate da 125,000 e, sui gradini alti, garanzia di video unico e programmazione prioritaria. Queste espressioni sono inclusioni del [listino](page:pricing). Non sono soprannomi di un conteggio di visualizzazioni.",
        ],
      },
      {
        type: "prose",
        h2: "Perché la musica parla così spesso di pubblicazione di massa",
        paragraphs: [
          "Un brano su TikTok è anche un suono. Quando molti video usano un suono, la pagina di quel suono diventa un luogo in cui nuovi ascoltatori possono iniziare. Alcune di quelle persone aprono un servizio di streaming. Altre no. I servizi di streaming hanno le proprie classifiche e non consegnano la posizione alla società che ha pubblicato i video.",
          "Quella catena — pubblicazioni, poi una pagina suono, poi forse stream — è il motivo per cui le etichette comprano distribuzione in una settimana di uscita. È anche il motivo per cui una società onesta non vende l'ultimo passo come se fosse il primo. Se la conversazione riguarda davvero la settimana di uscita, usi il brief di [charting](page:charting). Se vuole semplicemente il video ripetuto, usi la [pubblicazione di massa](page:massPosting).",
        ],
      },
      {
        type: "prose",
        h2: "Che cosa preparare",
        paragraphs: [
          "Un video verticale che abbia senso nei primi secondi, con e senza audio. Una didascalia nella lingua del pubblico. Se quel pubblico è italiano, la didascalia va in italiano. Hashtag che vuole davvero. La data. Una prova, se richiesta, che controlla musica e immagine. Una decisione su TikTok, Instagram o entrambi.",
          "Non invii la password del Suo account. Non invii un file trovato sulla pagina di qualcun altro. Non si aspetti che la prova da 1,000 pubblicazioni si comporti come il gradino da 250,000. La prova serve perché guardi il montaggio prima di ripeterlo più ampiamente.",
        ],
      },
      {
        type: "prose",
        h2: "Domande che vale la pena fare a chiunque",
        paragraphs: [
          "Il numero è di pubblicazioni o di visualizzazioni? Quali piattaforme? I miei account vengono toccati? Che cosa succede se la piattaforma rimuove una quota delle pubblicazioni? La didascalia può essere nella mia lingua? Una posizione è inclusa? Deve poter ottenere un sì, un no o un numero. «Vedremo» non è un impegno.",
          "Le risposte di MediaMass sono: pubblicazioni; TikTok e Instagram su questa scala; no, non tocchiamo i Suoi account; le rimozioni sono un rischio della piattaforma, nominato nei termini; sì, invii la didascalia; no, una posizione non è inclusa.",
        ],
      },
    ],
    faqs: [
      { q: "La pubblicazione di massa è consentita dalle piattaforme?", a: "Le piattaforme cambiano le regole e le applicano in modo diseguale. I nostri termini dicono che operiamo entro le API e le linee guida delle piattaforme, e che gli account possono essere limitati o rimossi senza preavviso. Legga quella parte prima di prenotare." },
      { q: "È la stessa cosa dei clip?", a: "No. I clip fanno molti video brevi diversi. La pubblicazione di massa ne ripete uno. Entrambi possono stare in una campagna. Hanno prezzi diversi." },
      { q: "Dov'è la spiegazione tedesca del vecchio articolo?", a: "Gli articoli tedeschi più vecchi ora reindirizzano alla versione tedesca di questa guida: [Was ist Mass Posting?](https://masspost.store/de/ratgeber/was-ist-mass-posting/)." },
    ],
  },
  guideCharting: {
    kind: "article",
    short: "Come funziona il charting",
    title: "Come funzionano le campagne di charting musicale | MediaMass",
    description: "Come si usa la distribuzione breve intorno a un'uscita, quale classifica nominare e perché una posizione non è in vendita.",
    kicker: "Guida",
    h1: "Come funziona davvero una campagna di charting musicale.",
    lead: "Charting, in questo mercato, significa pianificare la distribuzione breve intorno a un'uscita. Non significa che un fornitore digiti il Suo brano in una classifica.",
    sections: [
      {
        type: "prose",
        h2: "Nomini la classifica prima di nominare il budget",
        paragraphs: [
          "«Classifica» può essere una classifica paese di Spotify, una lista virale di Spotify, una classifica Apple Music, una tendenza di un suono su TikTok, una classifica di genere in un negozio dance o una classifica radio. Gli input sono diversi. Una proposta che dice «charting» e non nomina la lista è un'atmosfera, non un piano.",
          "Scriva la lista. Poi scriva il paese. Poi scriva la data in cui la registrazione è disponibile lì. Una campagna rivolta a un pubblico ispanofono, con didascalie in inglese e senza data di uscita, non è pronta per un preventivo. Se il pubblico è italiano, le didascalie vanno in italiano.",
        ],
      },
      {
        type: "prose",
        h2: "Dove entra il formato breve",
        paragraphs: [
          "Su TikTok una registrazione può essere agganciata ai video come suono. Più video usano quel suono, più il suono è facile da trovare e da riutilizzare per altre persone. Instagram Reels ha il proprio aggancio audio. YouTube Shorts è una terza superficie. Nessuna di queste è Spotify. Sono il luogo in cui molte persone sentono un brano prima di cercarlo.",
          "Le classifiche di streaming rispondono all'ascolto: riproduzioni, salvataggi, ripetizioni e gli altri segnali che il servizio usa. Un'agenzia può cercare di mettere il brano davanti a più persone. Il servizio decide se quell'ascolto diventa una riga di classifica. MediaMass pianificherà e pubblicherà. MediaMass non fingerà di gestire la classifica.",
        ],
      },
      {
        type: "prose",
        h2: "Un brief che si può quotare",
        paragraphs: [
          "Includa artista e titolo, gli URL di streaming, l'URL del suono se esiste, i materiali verticali che ha, le lingue, i paesi che contano e la settimana. Dica se vuole un video principale pubblicato in massa, un insieme di [clip](page:clippingMusic) o entrambi.",
          "Concordi che cosa verrà riferito. Voci sensate: pubblicazioni uscite, piattaforme, inizio e fine, e la lingua della didascalia. Un resoconto può anche includere cifre pubbliche visibili a entrambi, come una pagina suono, ma quelle cifre sono osservazioni, non un obiettivo che Le dobbiamo, salvo che il preventivo lo dica. I nostri termini standard non fissano un obiettivo di copertura.",
        ],
      },
      {
        type: "prose",
        h2: "Tempi",
        paragraphs: [
          "La finestra di messa online di 24–72 ore è reale, ed è anche troppo corta per inventare una strategia. Il suono deve esistere. Il montaggio deve essere approvato. La didascalia deve essere nella lingua giusta: in italiano, se è quello il pubblico. Faccia questo lavoro nei giorni prima dell'uscita. Usi le 24–72 ore per pubblicare, non per scoprire che il mix è il file sbagliato.",
          "Se il brano è già fuori e sta cercando di riaccendere l'attenzione, lo dica. Una campagna tardiva è onesta. Una campagna tardiva descritta come un lancio non lo è.",
        ],
      },
      {
        type: "prose",
        h2: "Segnali d'allarme",
        paragraphs: [
          "Una posizione in classifica garantita. Un conteggio di stream garantito. Una richiesta della password Spotify o dell'accesso all'account artista. Un rifiuto di dire se il numero nel preventivo è di pubblicazioni o di visualizzazioni. Un prezzo unico che pretende di includere «tutte le piattaforme, tutti i paesi, tutte le classifiche».",
          "Può confrontare quella lista con ciò che pubblichiamo. I prezzi fissi sono solo le scale della pubblicazione di massa. Il charting si quota. Le password non si chiedono. Le posizioni non sono in vendita. La pagina del servizio è il [charting](page:charting).",
        ],
      },
    ],
    faqs: [
      { q: "Spotify presta attenzione a TikTok?", a: "Gli ascoltatori passano da un'app all'altra, e i servizi di streaming parlano in pubblico della cultura del video breve. Non è lo stesso di un interruttore che un'agenzia possa azionare. Tratti qualsiasi affermazione più forte come una frase di vendita e chieda che cosa, sotto quella frase, viene davvero consegnato." },
      { q: "Una campagna può puntare a un solo paese?", a: "Sì. Lo nomini perché lingua e riferimenti siano giusti. Le pubblicazioni restano distribuzione breve, non l'acquisto della classifica di quel paese." },
      { q: "Devo comprare anche la pubblicazione di massa?", a: "Quando ha un montaggio principale che vuole ripetere, sì. Quando ha solo girato grezzo, parta dai clip e aggiunga un gradino di pubblicazione di massa dopo che il montaggio principale esiste." },
    ],
  },
  guideClipping: {
    kind: "article",
    short: "Come funzionano i clip",
    title: "Come funzionano le campagne di clip | MediaMass",
    description: "Come le campagne di clip usano spezzoni su TikTok, Reels e Shorts, in che cosa differiscono dalla pubblicazione di massa e come chiedere.",
    kicker: "Guida",
    h1: "Come funziona una campagna di clip.",
    lead: "I clip sono molti video brevi, tagliati da qualcosa di più lungo, pubblicati su TikTok, Reels e YouTube Shorts. A pubblicarli sono creator e montatori di clip. Chi compra paga quella serie di clip.",
    sections: [
      {
        type: "prose",
        h2: "La forma del lavoro",
        paragraphs: [
          "Si parte da una fonte. Un brano con un video. Un podcast. Un set dal vivo. Un filmato di prodotto. Un'intervista. Qualcuno taglia i momenti che possono tenere chi guarda per qualche secondo. Quei tagli escono come video brevi nativi, non come un file identico ripetuto.",
          "Quest'ultimo punto è la linea tra i clip e la [pubblicazione di massa](page:guideMass). La pubblicazione di massa è il file identico, molte volte, su una rete, venduto a numero di pubblicazioni. I clip sono un insieme di tagli diversi. MediaMass vende entrambi. Non vanno confusi in una proposta, compresa la nostra.",
        ],
      },
      {
        type: "prose",
        h2: "Dove vanno i clip",
        paragraphs: [
          "TikTok, Instagram Reels e YouTube Shorts sono le tre superfici che intendiamo quando parliamo di clip. Un preventivo deve nominare quali sono incluse. Aggiungere una piattaforma dopo il preventivo è un cambio di ambito, non un extra gratuito.",
          "Per la musica, il suono ufficiale è il punto di collegamento tra i clip. Lo richieda. Invii il link. Una didascalia può nominare artista e titolo nella lingua del pubblico: in italiano, se è quello il pubblico. Un clip che usa l'audio sbagliato può essere guardabile e fallire comunque l'unica ragione per cui ha prenotato la campagna.",
        ],
      },
      {
        type: "prose",
        h2: "Che cosa decidere prima di chiedere un prezzo",
        paragraphs: [
          "Quanti clip, anche come intervallo. Quali piattaforme. Quali lingue. Se approverà un brief prima della pubblicazione. Che cosa non va detto o mostrato. Se MediaMass taglia anche il girato o distribuisce solo tagli che fornisce Lei. Le date.",
          "Se non sa rispondere alla domanda sul taglio, dica «abbiamo un file lungo e ancora nessun taglio». È un brief normale. È un prezzo diverso da «ecco 40 clip finiti, pubblicateli».",
        ],
      },
      {
        type: "prose",
        h2: "Che cosa include un preventivo serio",
        paragraphs: [
          "Il materiale di origine. Le piattaforme. La lingua o le lingue. Il numero approssimativo di clip. Inizio e fine. Che cosa riceverà dopo: almeno un elenco di ciò che è stato pubblicato. Il prezzo. Che cosa non è incluso.",
          "Un preventivo che apre con un totale di visualizzazioni e non nomina mai il numero di clip sta vendendo l'esito e nascondendo il lavoro. Può chiedere che gli esiti siano discussi. Deve comunque conoscere il lavoro. MediaMass non mette una garanzia di visualizzazioni in un preventivo standard. Se una cifra specifica di resoconto viene negoziata, sarà scritta in quel preventivo, non presunta da questa pagina.",
        ],
      },
      {
        type: "prose",
        h2: "Diritti",
        paragraphs: [
          "I clip si muovono in fretta, e muovono volti, voci e brani di altre persone. Le serve il diritto di tagliare e ripubblicare girato e audio. Un ospite in un podcast, un sample non liberato, un'inquadratura di un festival che non controlla: lo segnali. Preferiamo ritardare una campagna piuttosto che pubblicare un clip che non può difendere.",
          "Quando il brief è pronto, lo invii tramite il [contatto](page:contact). La versione di questo servizio specifica per la musica sono i [clip musicali](page:clippingMusic). La versione generale sono le [campagne di clip](page:clipping).",
        ],
      },
    ],
    faqs: [
      { q: "Un montatore di clip è la stessa cosa di un bot?", a: "Nel modo in cui questo servizio è venduto, montatori di clip e creator pubblicano clip brevi su TikTok, Reels e Shorts. È un prodotto diverso dalla rete di pubblicazione di massa, che ripete un video fornito. Nessuno dei due è una garanzia di visualizzazioni." },
      { q: "Posso fornire i miei montaggi?", a: "Sì. Lo dica. Il preventivo copre allora la distribuzione dei Suoi montaggi, invece del taglio." },
      { q: "Pubblicate i prezzi dei clip?", a: "No. Gli unici prezzi pubblici sono le scale di pubblicazione di massa di TikTok e Instagram. I clip si quotano dal brief." },
    ],
  },
  thanks: {
    kind: "thanks",
    short: "Inviato",
    title: "Richiesta inviata | MediaMass",
    description: "La Sua richiesta è stata inviata a MediaMass. Rispondiamo via e-mail.",
    kicker: "Inviato",
    h1: "La richiesta è arrivata.",
    lead: "Grazie. È stata inviata a info@masspost.store. Se il brief era breve, può rispondere alla conferma con il link del file, la data e la lingua della didascalia. Se il pubblico è italiano, le didascalie vanno in italiano.",
    faqs: [],
  },
};

export default { ui, pages };
