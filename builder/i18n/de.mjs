const ui = {
  home: "Start",
  services: "Leistungen",
  language: "Sprache",
  menu: "Menü",
  primaryNav: "Hauptnavigation",
  cta: "Kampagne anfragen",
  breadcrumb: "Brotkrumen",
  footerBlurb: "Mass Posting, Charting und Clipping-Kampagnen für TikTok, Instagram Reels und YouTube Shorts. Weltweit.",
  company: "Unternehmen",
  legal: "Rechtliches",
  privacy: "Datenschutzerklärung",
  terms: "Nutzungsbedingungen",
  rights: "Alle Rechte vorbehalten.",
  legalNote: "Datenschutzerklärung und Nutzungsbedingungen sind auf Englisch veröffentlicht.",
  name: "Name",
  email: "E-Mail",
  service: "Leistung",
  serviceEmpty: "Leistung auswählen",
  message: "Was sollen wir wissen?",
  messageHint: "Link zu Release oder Video, Plattformen, Umfang oder Budget und der Zeitpunkt.",
  submit: "Anfrage senden",
  formNote: "Das Formular geht an [info@masspost.store](mailto:info@masspost.store). Sie können auch direkt schreiben oder uns über [Telegram](https://t.me/sennaook) erreichen.",
  packageLabel: "Paket (optional)",
  packageEmpty: "Noch kein Paket — ich möchte eine Empfehlung",
  tiktokGroup: "TikTok-Videos",
  instagramGroup: "Instagram Reels",
  emailLabel: "E-Mail",
  qrAlt: "Telegram-QR-Code für @sennaook",
  servicesList: [
    { value: "tiktok_mass_posting", label: "TikTok Mass Posting" },
    { value: "instagram_mass_posting", label: "Instagram Mass Posting" },
    { value: "charting", label: "Charting-Kampagne" },
    { value: "music_promotion", label: "Musikpromotion" },
    { value: "clipping", label: "Clipping-Kampagne" },
    { value: "other", label: "Etwas anderes" },
  ],
  features: {
    dist: "Massenverteilung",
    accounts: "TikTok-Netzwerk-Accounts",
    igAccounts: "Instagram-Netzwerk-Accounts",
    always: "Posten rund um die Uhr",
    analytics: "Basisauswertung",
    priority: "Priorisierter Support",
    hashtags: "Eigene Hashtags",
    manager: "Feste Ansprechperson",
    vip: "VIP-Support",
    captions: "Eigene Begleittexte",
    schedule: "Priorisierte Einplanung",
    unique: "Garantie eines individuellen Videos",
  },
  popular: "Beliebt",
  best: "Bester Wert",
  perUnit: "Reel",
  requestPackage: "Dieses Paket anfragen",
  videos: "Videos",
  reels: "Reels",
  tiktokHeading: "TikTok Mass Posting",
  tiktokNote: "Preise in US-Dollar, wie veröffentlicht. Die Zahl ist die Menge der geposteten Videos, keine Aufrufzahl.",
  igHeading: "Instagram Reels",
  igNote: "Preise in Euro, wie veröffentlicht. Ab 125,000 Reels gilt der ausgewiesene Satz von €0.026 pro Reel.",
  quoteBandTitle: "Charting und Clipping werden kalkuliert",
  quoteBandBody: "Für Charting und Clipping-Kampagnen gibt es keine öffentliche Preisliste. Der Umfang hängt von Release, Schnitten, Plattformen und Zeitpunkt ab. Schicken Sie ein Briefing, wir antworten mit einem Angebot.",
  faqTitle: "Fragen",
  related: "Passend dazu",
  processTitle: "So startet eine Kampagne",
  processIntro: "Dieselben vier Schritte gelten für Mass Posting, Charting und Clipping-Kampagnen. Es beginnt nichts, bevor der Umfang feststeht.",
  steps: [
    { title: "Briefing schicken", text: "Nutzen Sie das Formular, E-Mail oder Telegram. Legen Sie Datei oder Link bei, die Plattformen und entweder ein Paket oder den Hinweis, dass Sie ein Angebot möchten." },
    { title: "Umfang festlegen", text: "Wir bestätigen, was wo und in welchem Umfang veröffentlicht wird. Den Zugang zu Ihren eigenen Accounts fragen wir nicht ab." },
    { title: "Ausspielen", text: "Die meisten Kampagnen sind 24–72 Stunden nach vorliegendem Video und vereinbartem Umfang vollständig ausgespielt." },
    { title: "Melden, was vereinbart wurde", text: "Schreiben Sie ins Briefing, welche Zahlen Sie zurückhaben möchten. Eine Chartposition oder eine Aufrufsumme sagen wir nicht zu." },
  ],
  inquiryTitle: "Anfrage starten",
  inquiryLead: "Ein kurzes Briefing genügt. Name, E-Mail, die Leistung und was veröffentlicht werden soll.",
  contactAsideTitle: "MediaMass erreichen",
  contactAside: "Anfragen lesen wir aus dem Formular, per E-Mail und über Telegram. Nennen Sie die Leistung und, wenn Sie sie schon kennen, das Paket.",
  homeBandTitle: "Veröffentlichte Preise oder ein Angebot",
  homeBandBody: "Mass Posting auf TikTok und Instagram hat eine öffentliche Preisliste. Charting und Clipping-Kampagnen werden je Release kalkuliert.",
  proofTitle: "Ausgewählte Arbeiten",
  backHome: "Zur Startseite",
  skip: "Zum Inhalt springen",
  notFoundTitle: "Diese Seite gibt es hier nicht",
  notFoundBody: "Die Adresse kann sich geändert haben. Öffnen Sie die Startseite in Ihrer Sprache oder gehen Sie direkt zum Kontakt.",
};

const pages = {
  home: {
    kind: "home",
    short: "Start",
    title: "Mass Posting, Charting und Clipping-Kampagnen | MediaMass",
    description: "Weltweites Mass Posting, musikbezogenes Charting und Clipping-Kampagnen für TikTok, Reels und Shorts. Preise oder Angebot.",
    kicker: "MediaMass · Weltweit",
    h1: "Mass Posting, Charting und Clipping-Kampagnen für Arbeit, die Reichweite braucht.",
    lead: "MediaMass veröffentlicht Kurzvideos in großem Umfang auf TikTok und Instagram (Mass Posting), plant Chart-Kampagnen um ein Musikrelease (Charting) und setzt Clipping-Kampagnen auf TikTok, Reels und YouTube Shorts um.",
    facts: [
      { value: "250,000", label: "Videos am Tag an der Obergrenze der veröffentlichten Spanne" },
      { value: "24–72 h", label: "übliche Ausspielung, sobald Video und Umfang feststehen" },
      { value: "2 Listen", label: "öffentliche Preise: TikTok in Dollar, Reels in Euro" },
      { value: "Weltweit", label: "Anfragen werden in jeder Sprache gelesen" },
    ],
    sections: [
      {
        type: "cards",
        h2: "Drei Leistungen, ein Briefing",
        intro: "Wählen Sie die Aufgabe, die zu dem Material passt, das Sie schon haben. Wenn Sie unsicher sind, schreiben Sie das in die Anfrage. Wir empfehlen dann eine Richtung.",
        cards: [
          { title: "Mass Posting", text: "Ihr Video, viele Male über das TikTok- oder Instagram-Netz veröffentlicht. Sie kaufen eine Anzahl von Posts. Die Pakete beginnen bei 1,000 und reichen auf TikTok bis 1,000,000.", href: "massPosting", label: "Mass Posting" },
          { title: "Charting", text: "Eine Kampagne um ein Release. Die Verteilung wird um den Sound und die Woche geplant, in der Sie Aufmerksamkeit wollen. Eine Chartposition ist kein Posten auf der Rechnung.", href: "charting", label: "Charting" },
          { title: "Clipping-Kampagnen", text: "Kurze Clips aus einem längeren Stück, veröffentlicht auf TikTok, Reels und Shorts. Creator und Clipper übernehmen die Verteilung. Der Preis folgt dem Briefing.", href: "clipping", label: "Clipping-Kampagnen" },
        ],
      },
      {
        type: "prose",
        h2: "Was der Preis tatsächlich kauft",
        paragraphs: [
          "Ein Mass-Posting-Paket nennt eine Anzahl von Posts. Diese Zahl ist die Leistung: wie oft das Video veröffentlicht wird. Sie ist kein Versprechen von Aufrufen, Followern, Streams oder einem Chartplatz.",
          "Dieselben Grenzen stehen in den Nutzungsbedingungen in juristischer Sprache: MediaMass garantiert keine bestimmte Reichweite und keine Engagement-Rate. Plattformen können Regeln ändern, das Posten begrenzen oder Beiträge entfernen. Wenn sich ein Briefing nicht umsetzen lässt, sagen wir das.",
          "Wir nehmen auch nicht den Zugang zu Ihren persönlichen Accounts oder zu Label-Accounts entgegen. Die Kampagnen laufen über das Netzwerk von MediaMass. Ihre eigenen Profile bleiben bei Ihnen.",
        ],
      },
      {
        type: "prose",
        h2: "Wer Arbeit schickt",
        paragraphs: [
          "Künstler, Labels, Manager, Marken und Creator, die bereits ein Video, einen Sound oder ein längeres Stück haben, das sich in Clips schneiden lässt. Sie brauchen die Rechte an allem, was wir veröffentlichen, einschließlich der Musik. Wenn die Rechte unklar sind, sagen Sie das, bevor wir beginnen.",
          "Das Publikum kann überall sein. Diese Website erscheint in 16 Sprachen, damit sich das Briefing in der Sprache lesen lässt, in der Sie arbeiten. Spricht das Publikum Deutsch, schreiben Sie Begleittexte auf Deutsch und schicken Sie den Text mit der Datei. Fehlt er, nennen Sie uns die Sprache, die wir verwenden sollen.",
        ],
        bullets: [
          "Ein Video, das wiederholt werden soll: beginnen Sie mit [Mass Posting](page:massPosting).",
          "Ein Song und eine Woche, auf die es ankommt: beginnen Sie mit [Charting](page:charting) oder [Musikpromotion](page:music).",
          "Ein langes Material, das viele kurze Clips werden soll: beginnen Sie mit [Clipping-Kampagnen](page:clipping).",
        ],
      },
    ],
    faqs: [
      { q: "Was ist Mass Posting?", a: "Mass Posting heißt: dasselbe Video wird über viele Accounts veröffentlicht, nicht einmal auf Ihrem. MediaMass verkauft das als Anzahl von Posts auf TikTok oder Instagram. Die Liste beginnt bei 1,000 Posts." },
      { q: "Garantieren Sie eine Chartposition?", a: "Nein. Eine Charting-Kampagne soll ein Release in einem von Ihnen gewählten Zeitfenster vor Menschen bringen. Streams, Aufrufe und Chartplätze hängen von der Musik, vom Schnitt und von den Plattformen ab. Wir garantieren die vereinbarte Verteilung, nicht einen Rang." },
      { q: "Wie schnell startet eine Kampagne?", a: "Die meisten Kampagnen sind 24–72 Stunden, nachdem das Video da ist und der Umfang feststeht, vollständig ausgespielt." },
      { q: "Kann ich in einer anderen Sprache als Deutsch schreiben?", a: "Ja. Nutzen Sie das Formular in jeder Sprache oder wechseln Sie die Website. Die Anfrage landet im selben Postfach: info@masspost.store." },
    ],
  },
  massPosting: {
    kind: "service",
    short: "Mass Posting",
    title: "Mass Posting auf TikTok und Instagram | MediaMass",
    description: "Mass Posting auf TikTok und Instagram. Ihr Video in einem genannten Umfang, meist innerhalb von 24–72 Stunden. Preise ansehen.",
    kicker: "Leistung · Mass Posting",
    h1: "Mass Posting auf TikTok und Instagram.",
    lead: "Mass Posting, also massenhaftes Veröffentlichen, ist Verteilung in einem genannten Umfang. Sie schicken ein Video. MediaMass veröffentlicht es im Kontonetz so oft, wie es das gewählte Paket vorsieht.",
    sections: [
      {
        type: "prose",
        h2: "Was Sie kaufen",
        paragraphs: [
          "Die Paketzahl ist eine Anzahl von Posts. Ein TikTok-Paket über 30,000 bedeutet 30,000 Veröffentlichungen Ihres Videos, keine 30,000 garantierten Aufrufe. Die Posts werden über das Ausspielungsfenster verteilt und nicht in derselben Sekunde abgesetzt. Sobald Datei und Umfang feststehen, liegt dieses Fenster in der Regel bei 24–72 Stunden.",
          "TikTok-Pakete reichen von 1,000 Videos zu $79 bis 1,000,000 Videos zu $11,999. Instagram Reels reichen von 1,000 Reels zu €139 bis 250,000 Reels zu €6,500. Die vollständige Liste, einschließlich dessen, was jede Stufe zusätzlich enthält, steht auf der Seite [Preise](page:pricing).",
          "Ab 30,000 Posts sind eigene Hashtags und eine feste Ansprechperson enthalten. Ab 125,000 auf TikTok sind eigene Begleittexte enthalten. Einen eigenen Text können Sie auf jeder Stufe schicken. Spricht das Publikum Deutsch, schicken Sie den Begleittext auf Deutsch.",
        ],
      },
      {
        type: "prose",
        h2: "TikTok und Instagram sind verschiedene Aufgaben",
        paragraphs: [
          "[TikTok Mass Posting](page:tiktok) ist in US-Dollar ausgezeichnet und die längere Stufenleiter, bis zu einer Million Posts. [Instagram Reels](page:instagram) ist in Euro ausgezeichnet, bis 250,000 Reels, mit einem veröffentlichten Satz von €0.026 pro Reel ab 125,000.",
          "Nehmen Sie TikTok, wenn Sound und Für-dich-Seite der Punkt sind. Nehmen Sie Instagram, wenn das Video auch als Reel leben soll. Viele Releases machen beides. Schreiben Sie das ins Briefing, dann kalkulieren wir die beiden Pakete zusammen.",
        ],
      },
      {
        type: "prose",
        h2: "Was Mass Posting nicht ist",
        paragraphs: [
          "Es ist keine Clipping-Kampagne. Clipping schneidet ein längeres Material in viele verschiedene kurze Clips und veröffentlicht diese auf TikTok, Reels und Shorts. Mass Posting wiederholt ein geliefertes Video. Wenn Sie beides brauchen, lesen Sie [Clipping-Kampagnen](page:clipping) und sagen Sie uns, welches Material welches ist.",
          "Es ist auch kein Versprechen, dass ein Sound trendet oder ein Song in die Charts kommt. Solche Ziele besprechen wir unter [Charting](page:charting). Die Rechnung für Mass Posting deckt Posts ab.",
        ],
        bullets: [
          "Sie müssen die Rechte an Video und Ton besitzen oder kontrollieren.",
          "Das Passwort zu Ihrem eigenen TikTok oder Instagram brauchen wir nicht.",
          "Plattformen können Posts entfernen oder die Auslieferung begrenzen. Diese Grenze steht in unseren Bedingungen.",
          "Illegale, missbräuchliche oder rechteverletzende Inhalte werden abgelehnt.",
        ],
      },
      {
        type: "prose",
        h2: "Wie Sie einen Umfang wählen",
        paragraphs: [
          "Beginnen Sie kleiner, wenn Sie diese Art der Verteilung noch nicht genutzt haben und sehen wollen, wie der Schnitt ankommt. 1,000 und 5,000 sind die Testgrößen. Gehen Sie nach oben, wenn der Schnitt der ist, den Sie wiederholen wollen.",
          "30,000 ist auf beiden Leitern als Beliebt markiert, weil es die erste Stufe mit fester Ansprechperson und eigenen Hashtags ist. 250,000 auf TikTok und 125,000 auf Instagram sind auf der veröffentlichten Liste als Bester Wert markiert. Größer ist nicht von selbst besser, wenn die ersten drei Sekunden des Videos schwach sind. Korrigieren Sie den Schnitt, bevor Sie die oberste Stufe kaufen.",
        ],
      },
    ],
    faqs: [
      { q: "Wird das Video auf meinem Account gepostet?", a: "Nein. Die Posts gehen über das Netzwerk von MediaMass. Ihre eigenen Accounts bleiben Ihre. Nach den Passwörtern fragen wir nicht." },
      { q: "Können Sie auf Deutsch posten?", a: "Ja. Schicken Sie Begleittext, Hashtags und jeden Text, der im Bild steht. Wir verwenden, was Sie schicken. Wenn das Publikum Deutsch spricht, formulieren Sie den Begleittext auf Deutsch. Soll der Text geschrieben werden, sagen Sie das. Eigene Begleittexte sind ab der Stufe 125,000 auf TikTok und ab 125,000 auf Instagram enthalten." },
      { q: "Gehen alle Posts gleichzeitig online?", a: "Nein. Die Auslieferung verteilt sich über das Kampagnenfenster, in der Regel 24–72 Stunden, nachdem die Datei da ist und der Umfang feststeht." },
      { q: "Was soll ich schicken?", a: "Die Videodatei oder einen Link, den Begleittext, die Hashtags, das gewünschte Paket und das Datum, auf das es ankommt. Für die erste Antwort genügt ein nicht öffentlicher Link." },
    ],
  },
  tiktok: {
    kind: "service",
    short: "TikTok Mass Posting",
    title: "TikTok Mass Posting (2026) | MediaMass",
    description: "TikTok Mass Posting von 1,000 bis 1,000,000 Posts. Preise in Dollar, was jede Stufe enthält, und wie Sie eine Kampagne briefen.",
    kicker: "Leistung · TikTok",
    h1: "TikTok Mass Posting, von 1,000 bis 1,000,000 Posts.",
    lead: "Eine TikTok-Kampagne für Mass Posting veröffentlicht Ihr Video über das TikTok-Netz von MediaMass. Sie wählen die Anzahl der Posts. Die veröffentlichte Liste reicht von $79 bis $11,999.",
    sections: [
      {
        type: "prose",
        h2: "Die veröffentlichte Stufenleiter",
        paragraphs: [
          "1,000 Posts kosten $79 und enthalten Massenverteilung, TikTok-Netzwerk-Accounts, Posten rund um die Uhr und eine Basisauswertung. 5,000 kosten $199 und 15,000 kosten $399; beide Stufen ergänzen priorisierten Support. 30,000 kosten $749, sind als Beliebt markiert und ergänzen eigene Hashtags sowie eine feste Ansprechperson. 60,000 kosten $1,299 mit denselben Leistungen.",
          "125,000 kosten $2,199 und ergänzen VIP-Support sowie eigene Begleittexte. 250,000 kosten $3,999, sind als Bester Wert markiert und ergänzen priorisierte Einplanung sowie die Garantie eines individuellen Videos. 500,000 kosten $6,999. 1,000,000 kostet $11,999. Für diese beiden obersten Stufen gelten dieselben Leistungen wie bei 250,000. Im Zusammenhang sehen Sie sie unter [Preise](page:pricing).",
        ],
      },
      {
        type: "prose",
        h2: "Was Sie für TikTok vorbereiten",
        paragraphs: [
          "Schicken Sie ein Hochformat-Video. Die ersten Sekunden müssen ohne Begleittext verständlich sein, weil viele Leute zuerst stumm und dann mit Ton schauen. Geht es um einen Song, sagen Sie, ob der offizielle Sound verwendet werden muss, und schicken Sie den Sound-Link. Wenn Sie noch keinen Sound-Link haben, sagen Sie auch das.",
          "Schreiben Sie den Begleittext in der Sprache des Publikums, nicht in der Sprache des Studios. Spricht das Publikum Deutsch, gehört der Text auf Deutsch. Ein deutschsprachiger Rap-Titel für Hörer in Deutschland sollte keinen rein englischen Begleittext tragen, es sei denn, das ist eine bewusste Entscheidung. Setzen Sie die Hashtags ins Briefing. Ab 30,000 Posts gehören eigene Hashtags zum Paket; darunter schicken Sie sie selbst.",
          "Nennen Sie den Tag, an dem die Posts im Markt sein sollen. Die meisten Kampagnen sind 24–72 Stunden nach vereinbartem Umfang vollständig ausgespielt. Steht das Upload-Datum bei den Streaming-Diensten fest, rechnen Sie von diesem Datum zurück und melden Sie sich vor der Woche, nicht am Morgen des Releases.",
        ],
      },
      {
        type: "prose",
        h2: "Wie das neben Charting und Clipping steht",
        paragraphs: [
          "TikTok Mass Posting ist das Volumenprodukt. [Charting](page:charting) ist das Release-Produkt: dieselbe Art der Verteilung, geplant um einen Sound und eine Woche, und kalkuliert statt von einer einzelnen Stufe genommen. [Clipping-Kampagnen](page:clipping) sind eine andere Arbeitsform: viele kurze Schnitte, einschließlich YouTube Shorts, statt einer wiederholt eingestellten Datei.",
          "Wenn Sie nur ein fertiges TikTok-Video haben, kaufen Sie eine Stufe auf dieser Leiter. Wenn Sie einen Song und einen Stapel Rohmaterial haben, fragen Sie Clipping oder ein kombiniertes Briefing an. Wir tauschen das eine nicht stillschweigend gegen das andere.",
        ],
      },
    ],
    faqs: [
      { q: "Sind die Preise in Dollar?", a: "Ja. TikTok-Pakete stehen in US-Dollar, von $79 für 1,000 Posts bis $11,999 für 1,000,000. Instagram ist eine eigene Liste in Euro." },
      { q: "Bedeuten 250,000 Posts auch 250,000 Aufrufe?", a: "Nein. Es bedeutet 250,000 Posts. Aufrufe hängen vom Video und von TikTok ab. Eine Aufrufzahl verkaufen wir auf dieser Leiter nicht." },
      { q: "Welche Stufe enthält eine Ansprechperson?", a: "Eine feste Ansprechperson ist ab 30,000 Posts enthalten. VIP-Support beginnt bei 125,000." },
      { q: "Können Sie das Reel zusätzlich posten?", a: "Ja, als eigenes [Instagram-Paket](page:instagram). Nennen Sie beides in derselben Anfrage, damit der Zeitpunkt zusammenpasst." },
    ],
  },
  instagram: {
    kind: "service",
    short: "Instagram Reels",
    title: "Instagram Reels Mass Posting | MediaMass",
    description: "Instagram Reels Mass Posting von 1,000 bis 250,000 Reels. Preise in Euro, Leistungen je Stufe und wie Sie eine Kampagne anfragen.",
    kicker: "Leistung · Instagram",
    h1: "Mass Posting für Instagram Reels, in Euro ausgezeichnet.",
    lead: "Die Instagram-Leiter veröffentlicht Ihr Video als Reels über das Instagram-Netz von MediaMass. Die Umfänge reichen von 1,000 bis 250,000 Reels. Die Preise reichen von €139 bis €6,500.",
    sections: [
      {
        type: "prose",
        h2: "Die veröffentlichte Stufenleiter",
        paragraphs: [
          "1,000 Reels kosten €139, mit Massenverteilung, Instagram-Netzwerk-Accounts, Posten rund um die Uhr und einer Basisauswertung. 5,000 kosten €399 und 15,000 kosten €749, beide mit priorisiertem Support. 30,000 kosten €1,199, sind als Beliebt markiert und ergänzen eigene Hashtags sowie eine feste Ansprechperson. 60,000 kosten €1,999 mit denselben Leistungen.",
          "125,000 kosten €3,250, sind als Bester Wert markiert und liegen beim veröffentlichten Satz von €0.026 pro Reel. Diese Stufe ergänzt VIP-Support, eigene Begleittexte, priorisierte Einplanung und die Garantie eines individuellen Videos. 250,000 kosten €6,500 zum selben Satz pro Reel und mit denselben Leistungen. Oberhalb von 125,000 lassen sich eigene Umfänge ab diesem Satz von €0.026 besprechen. Die Tabelle steht unter [Preise](page:pricing).",
        ],
      },
      {
        type: "prose",
        h2: "Was ein Reel-Briefing anders macht",
        paragraphs: [
          "Schicken Sie dieselbe Hochformat-Datei, die Sie selbst posten würden, oder bitten Sie uns, die TikTok-Datei zu nutzen, wenn sie bereits passt. Sagen Sie, ob das Titelbild eine Rolle spielt. Schreiben Sie Begleittext und Hashtags in der Sprache des Publikums. Spricht es Deutsch, schreiben Sie beides auf Deutsch. Text im Bild sollte derselben Sprache folgen.",
          "Instagram und TikTok verhalten sich nicht wie ein einziges Netz. Eine Post-Zahl auf der einen Plattform ist keine Post-Zahl auf der anderen. Wenn Sie beides wollen, bestellen Sie beides und sagen Sie, ob es im selben Fenster von 24–72 Stunden laufen soll.",
          "Mass Posting für Reels bleibt die Wiederholung eines Videos. Es ist keine Reihe von Schnitten, die Creator herstellen. Dafür nutzen Sie eine [Clipping-Kampagne](page:clipping), die auch YouTube Shorts umfasst.",
        ],
      },
      {
        type: "prose",
        h2: "Rechte und Accounts",
        paragraphs: [
          "Sie brauchen die Rechte an Bild und Ton. Ein Leak, ein nicht geklärtes Sample oder ein abgefilmter Live-Mitschnitt sind ein Grund für uns, aufzuhören. Die Bedingungen legen diese Verantwortung auf den Auftraggeber, und wir fragen nach, wenn etwas unklar wirkt.",
          "Zugang zum Instagram-Account der Marke oder des Künstlers brauchen wir nie. Die Kampagne läuft über unser Netz. Wenn das Ziel auch ist, diesen einen offiziellen Account wachsen zu lassen, sagen Sie das: Die Verteilung kann mit Begleittext und Markierung darauf zeigen. Sie meldet sich nicht als Sie an.",
        ],
      },
    ],
    faqs: [
      { q: "Warum stehen Instagram-Preise in Euro und TikTok-Preise in Dollar?", a: "So ist die Preisliste veröffentlicht. Wir rechnen auf der Website das eine nicht ins andere um. Die Anfrage kann beides enthalten." },
      { q: "Was bedeutet €0.026 pro Reel?", a: "Ab 125,000 Reels aufwärts liegt der veröffentlichte Satz bei €0.026 pro Reel. 125,000 Reels kosten €3,250. 250,000 Reels kosten €6,500." },
      { q: "Ist eine Ansprechperson enthalten?", a: "Ab 30,000 Reels ja. VIP-Support, eigene Begleittexte, priorisierte Einplanung und die Garantie eines individuellen Videos beginnen bei 125,000." },
      { q: "Kann der Begleittext auf Deutsch sein?", a: "Ja. Schicken Sie ihn. Wenn das Publikum Deutsch spricht, schreiben Sie ihn auf Deutsch. Das Formulieren eigener Begleittexte ist erst ab der Stufe 125,000 enthalten; darunter liefern Sie den Text." },
    ],
  },
  charting: {
    kind: "service",
    short: "Charting",
    title: "Charting-Kampagnen für Releases | MediaMass",
    description: "Charting-Kampagnen für Musikreleases. Kurzvideo-Verteilung für ein Fenster, das Sie wählen. Kein Rang wird zugesagt. Angebot anfragen.",
    kicker: "Leistung · Charting",
    h1: "Charting-Kampagnen für ein Release, kein garantierter Rang.",
    lead: "Eine Charting-Kampagne nutzt die Verteilung von Kurzvideos, um eine Aufnahme in einer bestimmten Woche vor Menschen zu bringen. MediaMass vereinbart die Verteilung. Eine Chartposition vereinbart MediaMass nicht.",
    sections: [
      {
        type: "prose",
        h2: "Was Leute mit Charting meinen",
        paragraphs: [
          "Labels und Manager verwenden das Wort für mehrere verschiedene Listen: Spotify-Charts, Apple-Music-Charts, TikTok-Sound-Seiten sowie Genre- oder Ländercharts anderer Streaming-Dienste. Das ist nicht dieselbe Liste, und eine Agentur steuert sie nicht.",
          "Was eine Agentur steuern kann, ist enger gefasst. Wir können ein Video posten oder Clips posten lassen, mit Ihrem Sound, in einem Fenster, das Sie wählen, in einem Umfang, den Sie freigeben. Hörer, Speicherungen, Playlist-Aufnahmen und Chartplätze sind das, was danach geschieht, wenn es geschieht. In den Bedingungen steht bereits, dass wir keine bestimmte Reichweite und keine Engagement-Rate garantieren. Lesen Sie das, bevor Sie uns briefen.",
        ],
      },
      {
        type: "prose",
        h2: "Was wir in einem Charting-Briefing brauchen",
        paragraphs: [
          "Die Aufnahme, die Streaming-Links und den TikTok-Sound-Link, falls es ihn gibt. Die Gebiete und Sprachen, auf die es Ihnen ankommt. Das Datum, an dem die Aufnahme verfügbar ist. Ein Hochformat-Video oder Material, das wir als Auftrag für [Musik-Clipping](page:clippingMusic) besprechen können. Jede Zeile, die nicht im Bild stehen darf.",
          "Sagen Sie uns, welches Chart Sie meinen. „Soll in die Charts“ ist kein Briefing. „Spotify in Deutschland, Release am Freitag, Begleittexte auf Deutsch, nur der offizielle Sound“ ist ein Briefing. Daraus kalkulieren wir, zusammen mit jedem Umfang für [Mass Posting](page:massPosting), den Sie zusätzlich wollen.",
        ],
      },
      {
        type: "prose",
        h2: "Wie die Arbeit bepreist wird",
        paragraphs: [
          "Auf der öffentlichen Preisliste gibt es keine Charting-Artikelnummer. Mass Posting auf TikTok und Instagram hat feste Stufen. Eine Charting-Kampagne wird kalkuliert, weil die Mischung wechselt: eine Plattform oder drei, ein Video oder eine Reihe von Clips, ein Land oder mehrere, eine Woche oder ein längerer Lauf.",
          "Wenn Sie bereits wissen, dass Sie 30,000 TikTok-Posts wollen und sonst nichts, brauchen Sie kein individuelles Angebot. Bestellen Sie das [TikTok-Paket](page:tiktok). Nennen Sie es nur dann Charting, wenn die Aufgabe das Release ist und nicht eine einzelne Stufe.",
        ],
        bullets: [
          "Offizieller Sound, auf den Posts verwendet, damit die Wiedergaben auf einer Sound-Seite zusammenlaufen.",
          "Begleittexte in der Sprache jedes Gebiets, das Sie genannt haben. Für ein deutschsprachiges Publikum auf Deutsch.",
          "Ein Startdatum, das am Streaming-Release hängt und nicht daran, wann die Datei zufällig ankommt.",
          "Eine schriftliche Notiz, was zurückgemeldet wird, vereinbart bevor irgendetwas gepostet wird.",
        ],
      },
      {
        type: "prose",
        h2: "Eine brauchbare Art, jedes Charting-Angebot zu prüfen",
        paragraphs: [
          "Fragen Sie, was verkauft wird: Posts, Clips oder ein Rang. Fragen Sie, was geschieht, wenn die Plattform einen Teil der Posts entfernt. Fragen Sie, ob Ihre eigenen Accounts angefasst werden. Fragen Sie, welches Chart in welchem Land. Wenn die Antwort auf die Rangfrage ein Versprechen ist, legen Sie sie neben unsere Bedingungen. Dieses Versprechen geben wir nicht.",
          "Der praktische Ratgeber steht unter [So funktionieren Charting-Kampagnen](page:guideCharting). Die musikbezogene Planung steht unter [Musikpromotion](page:music).",
        ],
      },
    ],
    faqs: [
      { q: "Können Sie einen Song in die Spotify-Charts setzen?", a: "Wir können die Verteilung um das Release herum fahren. Wir können den Song nicht in die Charts setzen. Die Position entscheidet die Plattform aus Hörverhalten, das wir nicht steuern." },
      { q: "Decken Sie TikTok-Sounds und Streaming-Charts ab?", a: "Das Briefing kann TikTok, Spotify, Apple Music oder einen anderen Dienst nennen, auf den es Ihnen ankommt. Was wir liefern, bleibt die vereinbarte Kurzvideo-Verteilung, kein Eingriff in das Chart dieses Dienstes." },
      { q: "Gibt es einen festen Charting-Preis?", a: "Nein. Mass Posting hat eine Preisliste. Charting wird aus dem Briefing kalkuliert. Schicken Sie die Aufnahme, das Datum und die Gebiete." },
      { q: "Wie früh sollen wir sprechen?", a: "Vor der Release-Woche. Die Ausspielung selbst dauert meist 24–72 Stunden, sobald Video und Umfang feststehen. Schnitt und Sound-Link brauchen länger, bis sie stimmen." },
    ],
  },
  music: {
    kind: "service",
    short: "Musikpromotion",
    title: "Musikpromotion für Releases | MediaMass",
    description: "Musikpromotion für Künstler und Labels: Verteilung auf TikTok und Instagram, Charting und Clipping um ein Release. Angebot anfragen.",
    kicker: "Leistung · Musik",
    h1: "Musikpromotion, gebaut aus Verteilung und nicht aus einem Slogan.",
    lead: "Bei einer Aufnahme bedeutet Promotion bei MediaMass einen konkreten Plan: Mass Posting, ein Charting-Briefing, eine Clipping-Kampagne oder eine Mischung. Der Song muss einer sein, den Sie veröffentlichen dürfen.",
    sections: [
      {
        type: "prose",
        h2: "Was Sie zu einem Release schicken",
        paragraphs: [
          "Schicken Sie den Master-Link oder einen nicht öffentlichen Stream, das Cover, den Künstlernamen so, wie er geschrieben werden soll, und das Datum, an dem der Track auf den Streaming-Diensten live ist. Wenn ein TikTok-Sound schon existiert, schicken Sie diese URL. Wenn nicht, sagen Sie, wer ihn anlegt und wann.",
          "Ergänzen Sie das Publikum in einfachen Worten: Sprache, Länder und ob die Aufnahme auf eine Szene zielt (Club, Rap, Songwriter, Soundtrack) oder auf einen breiten Feed. Daraus wählen wir die Begleittexte und entscheiden, ob ein wiederholtes Video reicht oder ob die Aufgabe [Musik-Clipping](page:clippingMusic) ist. Spricht das Publikum Deutsch, schreiben Sie die Texte auf Deutsch.",
        ],
      },
      {
        type: "prose",
        h2: "Drei Wege, wie eine Aufnahme meist behandelt wird",
        paragraphs: [
          "Ein einzelnes fertiges Hochformat-Video, viele Male gepostet, ist [TikTok Mass Posting](page:tiktok), [Instagram Reels](page:instagram) oder beides. Die Stufe können Sie selbst von der Preisliste wählen.",
          "Eine Release-Woche, mit einem Sound, der verwendet werden soll, und einem Gebiet, auf das es ankommt, ist eine [Charting-Kampagne](page:charting). Sie wird kalkuliert.",
          "Interviews, Live-Aufnahmen, Studio-Material oder ein langes Musikvideo, das viele verschiedene Clips werden soll, ist Clipping. Clipper posten diese Schnitte auf TikTok, Reels und Shorts. Auch das wird kalkuliert und auf der Seite [Musik-Clipping](page:clippingMusic) beschrieben.",
        ],
      },
      {
        type: "prose",
        h2: "Sprache, Gebiet und Zeitpunkt",
        paragraphs: [
          "Eine Kampagne kann für ein Publikum überall laufen. Der Begleittext sollte zum Publikum passen. Ein Hook auf brasilianischem Portugiesisch und ein Hook auf europäischem Portugiesisch sind nicht immer austauschbar; wenn Sie eine Präferenz haben, schreiben Sie sie auf. Dasselbe gilt für Spanisch in Spanien und in Lateinamerika und für vereinfachtes Chinesisch, wenn das das gemeinte Publikum ist. Für Hörer auf Deutsch gilt Deutsch.",
          "Buchen Sie nicht den größten Umfang für den Morgen des Releases, wenn das Video noch exportiert wird. Vereinbaren Sie zuerst Datei, Sound und Umfang. Die Uhr von 24–72 Stunden für die Ausspielung startet dann, nicht wenn die erste E-Mail ankommt.",
        ],
      },
    ],
    faqs: [
      { q: "Promoten Sie Songs, die nicht auf Spotify sind?", a: "Ja, wenn es einen legalen Ort gibt, zu dem die Leute gehen sollen, und ein Video, das wir posten können. Nennen Sie den Ziellink. Von Charts zu sprechen ist nur dort sinnvoll, wo es für dieses Release ein Chart gibt." },
      { q: "Kann ein Manager Sie für mehrere Künstler briefen?", a: "Ja. Eine Anfrage kann mehr als ein Release beschreiben. Halten Sie die Rechte für jedes klar." },
      { q: "Schreiben Sie die Begleittexte?", a: "Schicken Sie sie, wenn Sie sie haben. Eigene Begleittexte sind auf den oberen Stufen von Mass Posting enthalten. Bei einer kalkulierten Charting- oder Clipping-Aufgabe gehört die Sprache der Texte zum Umfang. Für ein deutschsprachiges Publikum soll der Text auf Deutsch sein." },
      { q: "Nehmen Sie einen Anteil am Master?", a: "Die veröffentlichten Preise für Mass Posting sind Honorare für Posts, keine Punkte am Master. Eine kalkulierte Kampagne ist ebenfalls ein Honorar, sofern nicht ein anderer Deal schriftlich festgehalten wird. Wir nehmen nicht an, dass uns Ihre Aufnahme gehört." },
    ],
  },
  clipping: {
    kind: "service",
    short: "Clipping-Kampagnen",
    title: "Clipping-Kampagnen für Kurzvideos | MediaMass",
    description: "Clipping-Kampagnen, die kurze Clips auf TikTok, Reels und YouTube Shorts platzieren. Wie ein Clip-Briefing funktioniert und wie Sie ein Angebot anfragen.",
    kicker: "Leistung · Clipping",
    h1: "Clipping-Kampagnen auf TikTok, Reels und Shorts.",
    lead: "Eine Clipping-Kampagne macht aus einem längeren Material viele kurze Clips und lässt diese auf TikTok, Instagram Reels und YouTube Shorts veröffentlichen. Creator und Clipper posten. Der Preis ist ein Angebot.",
    sections: [
      {
        type: "prose",
        h2: "Wie sich Clipping von Mass Posting unterscheidet",
        paragraphs: [
          "[Mass Posting](page:massPosting) wiederholt ein Video, das Sie bereits fertig haben. Clipping startet bei etwas Längerem — einem Song, einem Musikvideo, einem Podcast, einem Stream, einem Interview, einer Produktvorführung — und schneidet es in kurze Stücke, die für sich stehen können.",
          "Diese Stücke werden auf TikTok, Reels und Shorts gepostet. Der Punkt ist Wiederholung mit Abwechslung: mehr als ein Anfang, mehr als eine Länge, mehr als ein Account-Typ. Eine einzige Datei, tausendmal wiederholt, ist die andere Leistung. Sagen Sie, welche Sie wollen, oder fragen Sie beide an.",
        ],
      },
      {
        type: "prose",
        h2: "Was Sie schicken können",
        paragraphs: [
          "Schicken Sie das lange Material und, wenn Sie sie kennen, die Momente, die aus Ihrer Sicht die Clips sind. Ein Hook, ein Satz, ein Bild, ein Drop. Wenn Sie es nicht wissen, sagen Sie das. Wir sagen Ihnen, was wir schneiden würden, bevor irgendetwas gepostet wird.",
          "Schicken Sie auch das Ziel. Bei Musik sind das meist der offizielle Sound und der Streaming-Link. Bei einem Produkt oder einer Sendung ist es der Account oder die Seite, die der Begleittext nennen soll. Bei einem Podcast ist es die URL der Folge. Clips ohne Ziel sind nur Clips. Spricht das Publikum Deutsch, formulieren Sie Begleittext und Untertitel auf Deutsch.",
        ],
        bullets: [
          "Musik: nutzen Sie das Briefing für [Musik-Clipping](page:clippingMusic), mit dem offiziellen Sound.",
          "Gespräche und Interviews: nennen Sie die Sätze, die nicht aus dem Zusammenhang gerissen werden dürfen.",
          "Produkte und Marken: nennen Sie, was nicht neben dem Produkt erscheinen darf.",
          "Live-Material: bestätigen Sie, dass Sie das Recht haben, es erneut zu veröffentlichen.",
        ],
      },
      {
        type: "prose",
        h2: "Umfang, Angebot und was wir nicht erfinden",
        paragraphs: [
          "Clipping steht nicht auf der öffentlichen Preisliste, weil ein 20-Sekunden-Produktclip und eine dreiwöchige Musikkampagne nicht dieselbe Aufgabe sind. Nennen Sie die Plattformen, die Sprachen, die ungefähre Zahl der Clips, die Sie im Kopf haben, und die Daten. Wir antworten mit einem Umfang und einem Preis.",
          "Eine Creator-Zahl, eine Aufrufgarantie oder eine Fallstudie erfinden wir für diese Seite nicht. Wenn Sie eine Zahl im Angebot brauchen — zu postende Clips, Plattformen, Sprachen, Start und Ende — bitten Sie schriftlich darum. Die Rückmeldung soll zu dieser Liste passen und nicht zu einer Vorlage, die wir nicht vereinbart haben.",
        ],
      },
      {
        type: "prose",
        h2: "Sprachen und Feeds",
        paragraphs: [
          "Ein Clip, der auf Sprache beruht, muss in der Sprache des Feeds sein oder in dieser Sprache untertitelt. Schicken Sie Untertitel, wenn Sie sie haben. Ein bildlicher Clip ohne Sprache kommt weiter, aber der Begleittext braucht trotzdem eine Sprache. Nennen Sie die Publika. „Weltweit“ ist nur dann in Ordnung, wenn Sie englische Begleittexte als Standard mit akzeptieren. Für ein deutschsprachiges Publikum gilt Deutsch, im gesprochenen Clip oder in der Untertitelung und im Begleittext.",
          "Shorts, Reels und TikTok sind drei Uploads und nicht ein Crosspost, der sich immer gleich verhält. Das Angebot soll sagen, welche der drei im Umfang sind. Eine auszulassen ist eine Entscheidung und kein Versehen.",
        ],
      },
    ],
    faqs: [
      { q: "Was ist eine Clipping-Kampagne?", a: "Ein Lauf kurzer Clips, geschnitten aus einem längeren Material und auf TikTok, Instagram Reels und YouTube Shorts von Creatorn und Clippern gepostet. Das ist nicht dasselbe Produkt wie ein Mass-Posting-Paket, das ein fertiges Video wiederholt." },
      { q: "Was kostet Clipping?", a: "Es wird kalkuliert. Neben den Preislisten für TikTok und Instagram gibt es keine Clipping-Stufe. Schicken Sie das Material, die Plattformen und die Daten." },
      { q: "Garantieren Sie Aufrufe?", a: "Nein. Wir vereinbaren, was produziert und gepostet wird. Aufrufe sind keine Vertragszahl, sofern ein schriftliches Angebot nicht etwas anderes sagt. Unsere Standardbedingungen versprechen keine Reichweitenzahl." },
      { q: "Können Musik und eine Marke in einem Briefing stecken?", a: "Nur wenn Sie die Rechte an beidem haben und das Briefing beide klar genug trennt, um sie freizugeben. Im Zweifel schicken Sie zwei Anfragen." },
    ],
  },
  clippingMusic: {
    kind: "service",
    short: "Musik-Clipping",
    title: "Clipping-Kampagnen für Musik | MediaMass",
    description: "Musik-Clipping: kurze Clips eines Releases auf TikTok, Reels und Shorts, mit dem offiziellen Sound. Angebot von MediaMass anfragen.",
    kicker: "Leistung · Musik-Clipping",
    h1: "Clipping-Kampagnen für Musik, geschnitten um den Hook.",
    lead: "Musik-Clipping nimmt ein Release — den Song, das Video, die Live-Aufnahme, das Studiomaterial — und macht aus den stärksten Momenten kurze Clips auf TikTok, Reels und Shorts.",
    sections: [
      {
        type: "prose",
        h2: "Warum Musik geschnitten und nicht nur wiederholt wird",
        paragraphs: [
          "Ein fertiges Hochformat-Video kann so, wie es ist, per Mass Posting verteilt werden. Das ist das richtige Werkzeug, wenn Ihnen der Schnitt bereits gefällt. Clipping ist das richtige Werkzeug, wenn Sie mehr Material haben als einen Schnitt oder wenn der Song mehrere Momente hat, die funktionieren könnten, und Sie noch nicht wissen, welchen ein Feed aufgreift.",
          "Jeder Clip soll den offiziellen Sound nutzen, wenn das Ziel eine Sound-Seite ist. Ein gerippter Ton, eine beschleunigte inoffizielle Fassung oder ein stummgeschalteter Clip zahlt nicht auf diese Seite ein. Sagen Sie, wenn inoffizielle Fassungen verboten sind. Wir behandeln sie als verboten, sofern Sie nicht etwas anderes sagen.",
        ],
      },
      {
        type: "prose",
        h2: "Was ins Briefing gehört",
        paragraphs: [
          "Die Streaming-Links, die Sound-URL, das Release-Datum und die Sprachen. Material: Musikvideo, Lyric-Video, Live-Show, Studio, Interview oder „nur Audio, Sie müssen die Bilder bauen“. Wenn Bilder hergestellt werden müssen, weil Sie keine haben, sagen Sie das am Anfang. Es verändert das Angebot. Für ein deutschsprachiges Publikum gehören Begleittexte auf Deutsch ins Briefing.",
          "Markieren Sie die Zeitstempel, an die Sie bereits glauben. Ein Drop bei 0:42, eine Zeile in der zweiten Strophe, eine Einstellung mit Publikum. Clipper arbeiten schneller und gleichmäßiger von einer markierten Datei aus als von „sehen Sie selbst, was Sie davon halten“. Das Briefing geben Sie trotzdem frei, bevor das Posten beginnt.",
          "Wenn Sie zusätzlich ein schlichtes Volumen eines Hero-Schnitts wollen, nehmen Sie ein Paket für [TikTok](page:tiktok) oder [Instagram](page:instagram) in dieselbe Anfrage. Clipping ersetzt diese Leiter nicht. [Charting](page:charting) ist der Name für den Plan der Release-Woche, der beides enthalten kann.",
        ],
      },
      {
        type: "prose",
        h2: "Gebiete und Sprache",
        paragraphs: [
          "Ein französischer Rap-Titel und eine Pop-Aufnahme auf Spanisch sollten sich keinen Begleittext teilen. Nennen Sie Länder nur, damit Sprache und Bezüge stimmen, und nicht weil wir so tun, als hätten wir in jedem ein Büro. Wir arbeiten weltweit aus einem Betrieb. Die Website ist übersetzt, damit das Briefing lesbar ist. Die Clips brauchen trotzdem eine menschliche Entscheidung über die Sprache. Spricht das Publikum Deutsch, ist die Entscheidung Deutsch.",
          "Der Zeitpunkt des Releases wiegt schwerer als eine runde Clip-Zahl. Eine Kampagne, die startet, nachdem die Aufnahme schon einen Monat draußen ist, ist eine andere Aufgabe als eine Kampagne, die am Release-Tag startet. Sagen Sie uns, welche Sie kaufen.",
        ],
      },
    ],
    faqs: [
      { q: "Nutzen die Clips den offiziellen Sound?", a: "Ja, wenn Sie das verlangen. Schicken Sie den Sound-Link. Einen inoffiziellen Remix erfinden wir nicht, sofern Sie nicht ausdrücklich darum bitten, und auch dann nur, wenn Ihnen die Rechte gehören." },
      { q: "Können Sie einen Song schneiden, zu dem es noch kein Video gibt?", a: "Manchmal. Wenn Bilder hergestellt werden müssen, enthält das Angebot diese Arbeit. Audio allein, ohne Plan für das Bild, ist keine Clipping-Kampagne." },
      { q: "Ist Musik-Clipping dasselbe wie Spotify-Promotion?", a: "Nein. Spotify ist ein Ziel. Clipping ist die Kurzvideo-Verteilung, die dorthin zeigen kann. Platzierung auf Playlists verkaufen wir nicht als Produkt." },
      { q: "Wie frage ich einen Preis an?", a: "Nutzen Sie das Formular unter [Kontakt](page:contact) und wählen Sie Clipping. Nennen Sie das Release-Datum, die Links und ob TikTok, Reels und Shorts alle im Umfang sind." },
    ],
  },
  pricing: {
    kind: "pricing",
    short: "Preise",
    title: "Mass-Posting-Preise und Angebote | MediaMass",
    description: "TikTok-Mass-Posting-Preise in Dollar und Instagram-Reels-Preise in Euro. Charting und Clipping-Kampagnen werden je Briefing kalkuliert.",
    kicker: "Preise",
    h1: "Preise für Mass Posting. Angebote für den Rest.",
    lead: "Die Umfänge für TikTok und Instagram stehen unten, in der Währung, die bereits auf der Preisliste steht. Charting und Clipping-Kampagnen werden je Release gefasst und mit einem Angebot beantwortet.",
    sections: [
      {
        type: "prose",
        h2: "Wie Sie die Listen lesen",
        paragraphs: [
          "Die Zahl neben einem Preis ist eine Anzahl von Posts. $749 kauft 30,000 TikTok-Posts, nicht 30,000 Aufrufe. €1,199 kauft 30,000 Reels. In den Bedingungen steht, dass die Preise zuzüglich der gesetzlichen Mehrwertsteuer gelten und dass eine bestimmte Reichweite oder Engagement-Rate nicht garantiert wird.",
          "Beliebt und Bester Wert sind Kennzeichnungen aus der bestehenden Preisliste und keine Behauptung, dass diese Stufen bei jedem Video besser abschneiden. Wählen Sie den Umfang, den Sie mit einem starken Anfang tragen können, und gehen Sie dann nach oben. Eigene Instagram-Umfänge oberhalb von 125,000 lassen sich zum veröffentlichten Satz von €0.026 pro Reel besprechen.",
        ],
      },
    ],
    faqs: [
      { q: "Sind die Preise verhandelbar?", a: "Die veröffentlichten Stufen sind die veröffentlichten Stufen. Ein Angebot wird genutzt, wenn die Aufgabe Charting, Clipping oder eine Mischung ist, die keine einzelne Stufe ist." },
      { q: "Zeigen Sie Preise in meiner Landeswährung?", a: "Nein. TikTok bleibt in US-Dollar und Instagram bleibt in Euro, damit die Zahl, die Sie sehen, die Zahl auf der Preisliste ist. Umrechnungen veröffentlichen wir nicht." },
      { q: "Was bedeutet die Garantie eines individuellen Videos?", a: "Sie ist eine Leistung auf den oberen Stufen der veröffentlichten Liste: 250,000 TikTok-Posts und darüber sowie 125,000 Instagram-Reels und darüber. Sie ist keine Aufrufgarantie." },
      { q: "Wie zahle ich?", a: "Schicken Sie zuerst die Anfrage. Die Zahlung wird vereinbart, sobald der Umfang feststeht. Die Bedingungen beschreiben Abrechnung, Mehrwertsteuer und Stornierung genauer. Die Mehrwertsteuer kommt hinzu." },
    ],
  },
  contact: {
    kind: "contact",
    short: "Kontakt",
    title: "Kampagne anfragen | MediaMass",
    description: "Fragen Sie Mass Posting, Charting oder eine Clipping-Kampagne an. E-Mail info@masspost.store, das Formular oder Telegram @sennaook.",
    kicker: "Kontakt",
    h1: "Sagen Sie uns, was gepostet werden soll.",
    lead: "Formular, E-Mail-Adresse und Telegram erreichen denselben Ort. Nennen Sie das Material, die Leistung und den Zeitpunkt. Die Wahl eines Pakets ist optional.",
    faqs: [
      { q: "Wohin geht das Formular?", a: "An info@masspost.store, dieselbe Adresse, die Sie direkt anschreiben können. Telegram ist @sennaook." },
      { q: "Kann ich in meiner eigenen Sprache schreiben?", a: "Ja. Die Website gibt es in 16 Sprachen. Die Anfrage kann in jeder davon stehen oder in einer Sprache, in die die Website nicht übersetzt ist. Begleittexte für ein deutschsprachiges Publikum schreiben Sie auf Deutsch." },
      { q: "Brauchen Sie meine Passwörter für soziale Netzwerke?", a: "Nein. Schicken Sie im Formular keine Passwörter." },
    ],
  },
  faq: {
    kind: "faq",
    short: "FAQ",
    title: "FAQ zu Mass Posting und Charting | MediaMass",
    description: "Klare Antworten zu Mass Posting, Charting, Clipping-Kampagnen, Preisen, Timing, Accounts und dem, was MediaMass nicht garantiert.",
    kicker: "FAQ",
    h1: "Fragen, die wir vor einer Kampagne hören.",
    lead: "Kurze Antworten, im Einklang mit den Bedingungen. Wenn Ihre Frage in Wahrheit ein Briefing ist, nutzen Sie das Formular und hängen Sie die Einzelheiten dort an.",
    sections: [
      {
        type: "prose",
        h2: "Beginnen Sie hier, wenn Sie Agenturen vergleichen",
        paragraphs: [
          "Stellen Sie jedem Anbieter dieselben vier Fragen. Welche Zahl steht auf der Rechnung: Posts, Clips oder ein Rang? Wessen Accounts werden genutzt? Was geschieht, wenn eine Plattform Posts entfernt? In welchen Sprachen können die Begleittexte sein? Unsere Antworten stehen auf dieser Seite und in den [Nutzungsbedingungen](https://masspost.store/nutzungsbedingungen).",
        ],
      },
    ],
    faqs: [
      { q: "Was verkauft MediaMass?", a: "Mass Posting auf TikTok und Instagram in veröffentlichten Umfängen, dazu kalkulierte Charting-Kampagnen und kalkulierte Clipping-Kampagnen auf TikTok, Reels und Shorts." },
      { q: "Was ist das größte TikTok-Paket?", a: "1,000,000 Posts zu $11,999. Die Obergrenze in den Bedingungen liegt bei bis zu 250,000 Videos am Tag, abhängig vom Paket. Ein Paket über eine Million Posts ist nicht dasselbe wie eine Lieferung an einem Tag." },
      { q: "Was ist das größte Instagram-Paket?", a: "250,000 Reels zu €6,500, das ist der veröffentlichte Satz von €0.026 pro Reel. Eigene Umfänge oberhalb von 125,000 können ab diesem Satz angefragt werden." },
      { q: "Wie lange dauert die Ausspielung?", a: "Die meisten Kampagnen sind 24–72 Stunden, nachdem das Video eingegangen ist und der Umfang feststeht, vollständig ausgespielt." },
      { q: "Garantieren Sie Viralität oder einen Chartplatz?", a: "Nein. Wir vereinbaren eine Verteilung. Rang, Aufrufe und Streams werden nicht garantiert. Die Bedingungen sagen das ausdrücklich." },
      { q: "Brauchen Sie Zugang zu meinen Accounts?", a: "Nein. Kampagnen laufen über das Netzwerk von MediaMass. Schicken Sie nie ein Passwort." },
      { q: "Was sind Clipping-Kampagnen?", a: "Kurze Clips, geschnitten aus einem längeren Material und auf TikTok, Reels und Shorts von Creatorn und Clippern gepostet. Sie werden kalkuliert und nicht als festes Paket gelistet." },
      { q: "Wer kann Auftraggeber werden?", a: "Künstler, Labels, Manager, Marken und Creator, denen die Rechte am Inhalt gehören. Wir arbeiten weltweit. Inhalte, die illegal sind oder die Sie nicht veröffentlichen dürfen, lehnen wir ab." },
      { q: "In welchen Sprachen arbeiten Sie?", a: "Die Website gibt es auf Englisch, Deutsch, Spanisch, Französisch, Portugiesisch, Italienisch, Türkisch, Arabisch, Russisch, Polnisch, Niederländisch, Japanisch, Koreanisch, Chinesisch, Hindi und Indonesisch. Anfragen in anderen Sprachen werden trotzdem gelesen. Begleittexte für ein deutschsprachiges Publikum sollen auf Deutsch sein." },
      { q: "Wie fange ich an?", a: "Nutzen Sie [Kontakt](page:contact), schreiben Sie an info@masspost.store oder schreiben Sie auf Telegram an @sennaook. Nennen Sie die Leistung, das Material und das Datum." },
    ],
  },
  about: {
    kind: "about",
    short: "Über uns",
    title: "Über MediaMass, weltweit | MediaMass",
    description: "MediaMass führt weltweit Mass Posting, Charting und Clipping-Kampagnen. Was das Unternehmen angibt zu tun, und wie Sie starten.",
    kicker: "Über uns",
    h1: "Ein internationales Vertriebsunternehmen für Kurzvideo-Arbeit.",
    lead: "MediaMass veröffentlicht Video in genannten Umfängen auf TikTok und Instagram, plant Charting um Musikreleases und führt Clipping-Kampagnen auf TikTok, Reels und Shorts. Auftraggeber sind nicht auf ein Land beschränkt.",
    sections: [
      {
        type: "prose",
        h2: "Wofür das Unternehmen gebaut ist",
        paragraphs: [
          "MediaMass ist aus einer praktischen Beobachtung entstanden: Eine Aufnahme kann auf Kurzvideo in wenigen Tagen weiter reisen als durch einen langen klassischen Pressezyklus. Das Unternehmen verteilt über ein Netz, das es mit mehr als 250,000 TikTok-Accounts beschreibt, dazu die Verteilung von Instagram Reels, und es nimmt inzwischen auch Briefings für Clipping-Kampagnen an.",
          "Die öffentlichen Tatsachen sind die auf dieser Website. Bis zu 250,000 Videos am Tag, abhängig vom Paket. Die Ausspielung der meisten Kampagnen innerhalb von 24–72 Stunden nach vereinbartem Umfang. Support wird rund um die Uhr angeboten. Preise für Mass Posting sind veröffentlicht. Charting und Clipping-Kampagnen werden kalkuliert. Die Bedingungen unterliegen dem Recht der Bundesrepublik Deutschland. Die Preise verstehen sich zuzüglich der gesetzlichen Mehrwertsteuer. Eine Straßenadresse wird hier nicht veröffentlicht, und diese Seite erfindet keine.",
        ],
      },
      {
        type: "prose",
        h2: "Wie die Arbeit läuft",
        paragraphs: [
          "Posts werden über das Kampagnenfenster verteilt, mit Variation im Timing, und nicht in einem Augenblick abgeladen. Inhalte werden geprüft, bevor eine Kampagne ausgespielt wird. Die eigenen Accounts des Auftraggebers sind nicht erforderlich und sollen nicht übergeben werden.",
          "Das Netz wird als laufender Betrieb gepflegt: Accounts werden erneuert und ergänzt, damit das Netz nutzbar bleibt. Das ist eine Beschreibung der Leistung und keine Erfolgsstatistik. Kundennamen, Logos oder Ergebnisse veröffentlichen wir auf dieser Website nicht, sofern sie nicht mit Erlaubnis in die Nachweisdatei kommen, die derzeit nicht eingeblendet ist.",
        ],
      },
      {
        type: "prose",
        h2: "Weltweit, in den Sprachen der Auftraggeber",
        paragraphs: [
          "Es gibt einen Betrieb und keine Türöffner-Seite pro Land. Die Website ist in 16 Sprachen geschrieben, damit ein Künstler in São Paulo, ein Label in Seoul und ein Manager in Berlin dasselbe Angebot in der eigenen Sprache lesen können. Das Angebot ändert sich nicht nach Stadt. Der Begleittext auf dem Video sollte sich ändern. Spricht das Publikum Deutsch, schreiben Sie ihn auf Deutsch.",
          "Wenn Sie diese Seite mit einer älteren Fassung der Website vergleichen: Länder-URLs leiten inzwischen auf die passende Sprache um. Die frühere englische Adresse für Argentinien ist jetzt die arabische Fassung, weil dieser Pfad der arabische Sprachordner ist. Spanisch, auch für Argentinien, liegt auf der spanischen Website.",
        ],
      },
    ],
    faqs: [
      { q: "Sind Sie ein Label?", a: "Nein. Wir nehmen Ihren Master nicht als Teil eines Standardpakets. Wir verteilen und, wenn wir dazu beauftragt werden, schneiden und planen eine Release-Kampagne." },
      { q: "Wo haben Sie Ihren Sitz?", a: "Die Bedingungen nennen deutsches Recht und den Sitz der Gesellschaft als Gerichtsstand für Unternehmer. Eine öffentliche Straßenadresse ist auf dieser Website nicht abgedruckt." },
      { q: "Wie erreichen wir Sie?", a: "info@masspost.store, Telegram @sennaook oder das [Kontaktformular](page:contact)." },
    ],
  },
  guides: {
    kind: "article",
    short: "Ratgeber",
    title: "Ratgeber zu Mass Posting und Clips | MediaMass",
    description: "Praktische Ratgeber: was Mass Posting ist, wie Charting-Briefings funktionieren und wie Clipping-Kampagnen gefasst werden. Von MediaMass.",
    kicker: "Ratgeber",
    h1: "Lesen Sie das, bevor Sie einen Umfang kaufen.",
    lead: "Drei Ratgeber. Sie erklären das Vokabular, das Briefing und den Unterschied zwischen einer Post-Zahl und einem Ergebnis. Sie sind kein Ranking anderer Unternehmen.",
    sections: [
      {
        type: "cards",
        h2: "Die drei Ratgeber",
        cards: [
          { title: "Was Mass Posting ist", text: "Eine Definition, die Sie nutzen können, wenn ein Pitch vage bleibt: Posts gegen Aufrufe, Ihr Account gegen ein Netz, und was Sie schicken.", href: "guideMass", label: "Ratgeber lesen" },
          { title: "Wie Charting-Briefings funktionieren", text: "Welches Chart Sie meinen, wozu eine Sound-Seite da ist, und warum ein Rang kein Rechnungsposten sein kann.", href: "guideCharting", label: "Ratgeber lesen" },
          { title: "Wie Clipping-Kampagnen funktionieren", text: "Viele kurze Schnitte auf TikTok, Reels und Shorts, und die Fragen, die ein Angebot beantworten soll.", href: "guideClipping", label: "Ratgeber lesen" },
        ],
      },
      {
        type: "prose",
        h2: "Warum es diese Seiten gibt",
        paragraphs: [
          "Die meiste Verwirrung in diesem Markt kommt von einem Tausch: Ein Käufer meint, ein Ergebnis gekauft zu haben, und der Verkäufer hat eine Menge Posts geliefert. Diese Ratgeber halten die beiden Ideen auseinander. Wenn Sie die Menge kaufen oder ein Angebot einholen wollen, sind die Leistungsseiten und die [Preisliste](page:pricing) der nächste Schritt.",
        ],
      },
    ],
    faqs: [
      { q: "Sind die Ratgeber unabhängige Tests?", a: "Nein. Sie sind von MediaMass geschrieben, über die Leistungen, die MediaMass verkauft, damit Sie uns briefen können, ohne zu raten." },
    ],
  },
  guideMass: {
    kind: "article",
    short: "Was ist Mass Posting?",
    title: "Was ist Mass Posting? (2026) | MediaMass",
    description: "Was Mass Posting ist, was ein Paket zählt, was Sie vorbereiten und was kein seriöser Anbieter zusagt. Auch zu TikTok, ohne Fallstudien.",
    kicker: "Ratgeber",
    h1: "Was Mass Posting ist, in klaren Worten.",
    lead: "Mass Posting bedeutet: ein Video wird über viele Accounts veröffentlicht. Kaufbar ist die Anzahl der Posts. Alles andere ist eine Folge und kein Artikel. Dieser Ratgeber ersetzt die älteren Beiträge dazu und zum TikTok-Algorithmus. Fallstudien stehen hier nicht.",
    sections: [
      {
        type: "prose",
        h2: "Eine Definition, die ein Verkaufsgespräch übersteht",
        paragraphs: [
          "Wenn Sie ein Video selbst posten, existiert es einmal, auf Ihrem Account. Mass Posting, das massenhafte Veröffentlichen, stellt dieses Video viele Male ein, auf einem Netz von Accounts, das zu diesem Zweck betrieben wird. MediaMass verkauft die Wiederholungen als Pakete: 1,000 bis 1,000,000 auf TikTok, 1,000 bis 250,000 auf Instagram.",
          "Leute verwechseln das mit dem Kauf von Aufrufen, dem Kauf von Followern oder „viral gehen“. Das sind andere Sätze. Ein Aufruf ist ein Abspielen. Ein Follower ist ein Abonnement eines Accounts. Ein viraler Moment ist ein Muster, das andere Leute erzeugen, nachdem sie etwas gesehen haben. Eine Veröffentlichung ist eine Veröffentlichung. Wenn Sie ein Angebot lesen, unterstreichen Sie das Hauptwort.",
        ],
      },
      {
        type: "prose",
        h2: "Was geschieht, nachdem Sie eine Datei schicken",
        paragraphs: [
          "Sie schicken das Video, den Begleittext, die Hashtags und das Paket. MediaMass bestätigt den Umfang. Wir melden uns nicht als Sie an. Die Posts werden dann über das Netz in einem Fenster veröffentlicht, das bei den meisten Kampagnen 24–72 Stunden nach dieser Bestätigung liegt. Sie sind zeitlich versetzt. Ein einzelner Schlag in derselben Sekunde ist nicht die Bauart. Spricht das Publikum Deutsch, schicken Sie den Begleittext auf Deutsch.",
          "Höhere Stufen ergänzen operative Hilfe: eine feste Ansprechperson ab 30,000 Posts, eigene Begleittexte ab 125,000 und auf den obersten Stufen die Garantie eines individuellen Videos sowie priorisierte Einplanung. Diese Formulierungen sind Leistungen auf der [Preisliste](page:pricing). Sie sind keine Spitznamen für eine Aufrufzahl.",
        ],
      },
      {
        type: "prose",
        h2: "Warum in der Musik so oft von Mass Posting die Rede ist",
        paragraphs: [
          "Ein Song auf TikTok ist auch ein Sound. Wenn viele Videos einen Sound nutzen, wird die Seite dieses Sounds ein Ort, an dem neue Hörer anfangen können. Manche dieser Leute öffnen einen Streaming-Dienst. Manche nicht. Streaming-Dienste haben eigene Charts, und sie übergeben die Platzierung nicht an das Unternehmen, das die Videos gepostet hat.",
          "Diese Kette — Posts, dann eine Sound-Seite, dann vielleicht Streams — ist der Grund, warum Labels in einer Release-Woche Verteilung kaufen. Sie ist auch der Grund, warum ein ehrliches Unternehmen den letzten Schritt nicht verkauft, als wäre er der erste. Der ältere Text zum TikTok-Algorithmus beschrieb die Für-dich-Seite, als ließe sich dort ein Schalter umlegen. Was sich belegen lässt: TikTok entscheidet, was jede Person sieht. Wir liefern die vereinbarte Zahl an Posts, zeitlich verteilt, bis zu 250,000 Videos am Tag je nach Paket. Wir liefern keine geheime Formel, keine Aufrufsumme und keine Chartposition. Geht es eigentlich um die Release-Woche, nutzen Sie das Briefing für [Charting](page:charting). Wollen Sie einfach, dass das Video wiederholt wird, nutzen Sie [Mass Posting](page:massPosting).",
        ],
      },
      {
        type: "prose",
        h2: "Was Sie vorbereiten",
        paragraphs: [
          "Ein Hochformat-Video, das in den ersten Sekunden Sinn ergibt, mit und ohne Ton. Einen Begleittext in der Sprache des Publikums, auf Deutsch, wenn das Publikum Deutsch spricht. Hashtags, die Sie wirklich wollen. Das Datum. Einen Nachweis, den Sie vorzeigen können, wenn danach gefragt wird, dass Sie Musik und Bild kontrollieren. Eine Entscheidung für TikTok, Instagram oder beides.",
          "Schicken Sie nicht das Passwort Ihres Accounts. Schicken Sie keine Datei, die Sie auf der Seite von jemand anderem gefunden haben. Erwarten Sie nicht, dass der Test über 1,000 Posts sich wie die Stufe über 250,000 Posts verhält. Der Test ist dazu da, dass Sie den Schnitt ansehen können, bevor Sie ihn breiter wiederholen.",
        ],
      },
      {
        type: "prose",
        h2: "Fragen, die sich bei jedem lohnen",
        paragraphs: [
          "Ist die Zahl Posts oder Aufrufe? Welche Plattformen? Fassen Sie meine Accounts an? Was tun Sie, wenn die Plattform einen Teil der Posts entfernt? Kann der Begleittext auf Deutsch sein? Ist ein Rang enthalten? Sie sollten ein Ja, ein Nein oder eine Zahl bekommen. „Wir werden sehen“ ist keine Leistung.",
          "Die Antworten von MediaMass lauten: Posts; TikTok und Instagram auf dieser Leiter; nein, wir fassen Ihre Accounts nicht an; Entfernungen sind ein Plattformrisiko, das in den Bedingungen steht; ja, schicken Sie den Begleittext, auf Deutsch, wenn das Publikum Deutsch spricht; nein, ein Rang ist nicht enthalten.",
        ],
      },
    ],
    faqs: [
      { q: "Erlauben die Plattformen Mass Posting?", a: "Plattformen ändern ihre Regeln und setzen sie ungleich durch. In unseren Bedingungen steht, dass wir innerhalb der Schnittstellen und Richtlinien der Plattformen arbeiten und dass Accounts ohne Ankündigung begrenzt oder entfernt werden können. Lesen Sie diesen Abschnitt, bevor Sie buchen." },
      { q: "Ist das dasselbe wie Clipping?", a: "Nein. Clipping stellt viele verschiedene kurze Videos her. Mass Posting wiederholt eines. Beides kann in einer Kampagne stecken. Der Preis ist verschieden." },
      { q: "Wo ist der alte Blog zu Mass Posting und TikTok?", a: "Die älteren deutschen Beiträge „Was ist Mass Posting?“ und „TikTok-Algorithmus erklärt“ leiten auf diesen Ratgeber um: [Was ist Mass Posting?](https://masspost.store/de/ratgeber/was-ist-mass-posting/). Hier steht die aktuelle Erklärung. Fallstudien und Erfolgsquoten erfinden wir nicht." },
    ],
  },
  guideCharting: {
    kind: "article",
    short: "Wie Charting funktioniert",
    title: "So funktioniert eine Charting-Kampagne | MediaMass",
    description: "Wie Kurzvideo-Verteilung um ein Musikrelease genutzt wird, welches Chart Sie nennen sollten und warum ein Rang nicht käuflich ist.",
    kicker: "Ratgeber",
    h1: "Wie eine Charting-Kampagne für Musik tatsächlich funktioniert.",
    lead: "Charting meint in diesem Markt, die Verteilung von Kurzvideos um ein Release zu planen. Es meint nicht, dass ein Auftragnehmer Ihren Song in ein Chart tippt.",
    sections: [
      {
        type: "prose",
        h2: "Nennen Sie das Chart, bevor Sie das Budget nennen",
        paragraphs: [
          "„Chart“ kann ein Spotify-Länderchart sein, eine Spotify-Viral-Liste, ein Apple-Music-Chart, ein TikTok-Sound-Trend, ein Genre-Chart in einem Dance-Shop oder ein Radio-Chart. Die Eingaben sind verschieden. Ein Angebot, das „Charting“ sagt und die Liste nicht nennt, ist eine Stimmung und kein Plan.",
          "Schreiben Sie die Liste auf. Dann das Land. Dann das Datum, an dem die Aufnahme dort verfügbar ist. Eine Kampagne für ein deutschsprachiges Publikum mit nur englischen Begleittexten und ohne Release-Datum ist nicht reif für ein Angebot. Der Text gehört auf Deutsch, wenn die Hörer Deutsch sprechen.",
        ],
      },
      {
        type: "prose",
        h2: "Wo Kurzvideo hineinpasst",
        paragraphs: [
          "Auf TikTok kann eine Aufnahme als Sound an Videos gehängt werden. Mehr Videos mit diesem Sound machen den Sound leichter auffindbar und leichter für andere Leute wiederverwendbar. Instagram Reels hat eine eigene Audio-Anbindung. YouTube Shorts ist eine dritte Fläche. Keines davon ist Spotify. Es sind Orte, an denen viele Leute einen Song hören, bevor sie ihn suchen.",
          "Streaming-Charts reagieren auf Hören: Wiedergaben, Speicherungen, Wiederholungen und die anderen Signale, die der Dienst nutzt. Eine Agentur kann versuchen, den Song vor mehr Menschen zu bringen. Der Dienst entscheidet, ob dieses Hören zu einer Chartzeile wird. MediaMass plant und postet. MediaMass tut nicht so, als betreibe es das Chart.",
        ],
      },
      {
        type: "prose",
        h2: "Ein Briefing, das sich kalkulieren lässt",
        paragraphs: [
          "Nennen Sie Künstler und Titel, die Streaming-URLs, die Sound-URL falls vorhanden, die Hochformat-Materialien, die Sie haben, die Sprachen, die Länder, auf die es ankommt, und die Woche. Sagen Sie, ob Sie ein Hero-Video per Mass Posting wollen, eine Reihe für [Musik-Clipping](page:clippingMusic) oder beides. Für Hörer auf Deutsch gehören die Begleittexte auf Deutsch ins Briefing.",
          "Vereinbaren Sie, was zurückgemeldet wird. Sinnvolle Punkte: veröffentlichte Posts, Plattformen, Start und Ende sowie die Sprache der Begleittexte. Ein Bericht kann auch öffentliche Zahlen enthalten, die Sie beide sehen können, etwa eine Sound-Seite. Diese Zahlen sind Beobachtungen und kein Ziel, das wir schulden, sofern das Angebot das nicht sagt. Unsere Standardbedingungen setzen kein Reichweitenziel.",
        ],
      },
      {
        type: "prose",
        h2: "Zeitpunkt",
        paragraphs: [
          "Das Ausspielungsfenster von 24–72 Stunden ist real, und es ist auch zu kurz, um eine Strategie zu erfinden. Der Sound muss existieren. Der Schnitt muss freigegeben sein. Der Begleittext muss in der richtigen Sprache sein, auf Deutsch, wenn das Publikum Deutsch spricht. Diese Arbeit machen Sie in den Tagen vor dem Release. Nutzen Sie die 24–72 Stunden zum Posten und nicht dazu, zu entdecken, dass der Mix die falsche Datei ist.",
          "Wenn die Aufnahme schon draußen ist und Sie Aufmerksamkeit neu anstoßen wollen, sagen Sie das. Eine späte Kampagne ist ehrlich. Eine späte Kampagne, beschrieben als Launch, ist es nicht.",
        ],
      },
      {
        type: "prose",
        h2: "Warnzeichen",
        paragraphs: [
          "Ein garantierter Chartplatz. Eine garantierte Stream-Zahl. Eine Bitte um Ihr Spotify-Passwort oder den Login des Künstler-Accounts. Eine Weigerung zu sagen, ob die Zahl im Angebot Posts oder Aufrufe sind. Ein einziger Preis, der behauptet, „alle Plattformen, alle Länder, alle Charts“ zu enthalten.",
          "Diese Liste können Sie mit dem vergleichen, was wir veröffentlichen. Feste Preise sind nur die Leitern für Mass Posting. Charting wird kalkuliert. Passwörter werden nicht abgefragt. Ränge sind nicht käuflich. Die Leistungsseite ist [Charting](page:charting).",
        ],
      },
    ],
    faqs: [
      { q: "Achtet Spotify auf TikTok?", a: "Hörer wechseln zwischen Apps, und Streaming-Dienste sprechen öffentlich über die Kultur auf Kurzvideo. Das ist nicht dasselbe wie ein Schalter, den eine Agentur umlegen kann. Behandeln Sie jede stärkere Behauptung als Verkaufssatz und fragen Sie nach der Leistung darunter." },
      { q: "Kann eine Kampagne auf ein Land zielen?", a: "Ja. Nennen Sie es, damit Sprache und Bezüge stimmen. Für ein deutschsprachiges Publikum gehören die Begleittexte auf Deutsch. Die Posts bleiben Kurzvideo-Verteilung und kein Kauf des Charts dieses Landes." },
      { q: "Soll ich zusätzlich Mass Posting kaufen?", a: "Wenn Sie einen Hero-Schnitt haben, den Sie wiederholen wollen, ja. Wenn Sie nur Rohmaterial haben, beginnen Sie mit Clipping und ergänzen Sie eine Mass-Posting-Stufe, nachdem ein Hero-Schnitt existiert." },
    ],
  },
  guideClipping: {
    kind: "article",
    short: "Wie Clipping funktioniert",
    title: "So funktionieren Clipping-Kampagnen | MediaMass",
    description: "Wie Clipping-Kampagnen kurze Clips auf TikTok, Reels und Shorts nutzen, wie sie sich von Mass Posting unterscheiden und wie Sie MediaMass briefen.",
    kicker: "Ratgeber",
    h1: "Wie eine Clipping-Kampagne funktioniert.",
    lead: "Clipping meint viele kurze Videos, geschnitten aus etwas Längerem, gepostet auf TikTok, Reels und YouTube Shorts. Die Leute, die sie posten, sind Creator und Clipper. Der Käufer bezahlt diesen Lauf von Clips.",
    sections: [
      {
        type: "prose",
        h2: "Die Form der Arbeit",
        paragraphs: [
          "Sie beginnen mit einer Quelle. Ein Song mit Video. Ein Podcast. Ein Live-Set. Ein Produktfilm. Ein Interview. Jemand schneidet die Momente, die einen Zuschauer ein paar Sekunden halten können. Diese Schnitte werden als eigene Kurzvideos gepostet und nicht als eine identische Datei, die wiederholt wird.",
          "Dieser letzte Punkt ist die Linie zwischen Clipping und [Mass Posting](page:guideMass). Mass Posting ist die identische Datei, viele Male, auf einem Netz, verkauft nach Post-Zahl. Clipping ist eine Reihe verschiedener Schnitte. MediaMass verkauft beides. In einem Angebot, auch in unserem, sollen sie nicht ineinander verschwimmen.",
        ],
      },
      {
        type: "prose",
        h2: "Wohin die Clips gehen",
        paragraphs: [
          "TikTok, Instagram Reels und YouTube Shorts sind die drei Flächen, die wir meinen, wenn wir von Clipping-Kampagnen sprechen. Ein Angebot soll nennen, welche davon enthalten sind. Eine Plattform nach dem Angebot zu ergänzen ist eine Änderung des Umfangs und kein kostenloses Extra.",
          "Bei Musik ist der offizielle Sound die Verbindung zwischen den Clips. Verlangen Sie ihn. Schicken Sie den Link. Ein Begleittext kann Künstler und Titel in der Sprache des Publikums nennen, auf Deutsch, wenn das Publikum Deutsch spricht. Ein Clip mit dem falschen Audio kann ansehbar sein und trotzdem den einzigen Grund verfehlen, aus dem Sie die Kampagne gebucht haben.",
        ],
      },
      {
        type: "prose",
        h2: "Was Sie entscheiden, bevor Sie einen Preis fragen",
        paragraphs: [
          "Wie viele Clips, auch als Spanne. Welche Plattformen. Welche Sprachen. Ob Sie ein Briefing freigeben, bevor gepostet wird. Was nicht gesagt oder gezeigt werden darf. Ob MediaMass das Material auch schneidet oder nur Schnitte verteilt, die Sie liefern. Die Daten. Für ein deutschsprachiges Publikum entscheiden Sie Deutsch für Sprache oder Untertitel und für den Begleittext.",
          "Wenn Sie die Frage nach dem Schnitt nicht beantworten können, sagen Sie „wir haben eine lange Datei und noch keine Schnitte“. Das ist ein normales Briefing. Es ist ein anderer Preis als „hier sind 40 fertige Clips, posten Sie sie“.",
        ],
      },
      {
        type: "prose",
        h2: "Was ein ernstes Angebot enthält",
        paragraphs: [
          "Das Ausgangsmaterial. Die Plattformen. Die Sprache oder Sprachen. Die ungefähre Zahl der Clips. Start und Ende. Was Sie danach bekommen: mindestens eine Liste dessen, was gepostet wurde. Den Preis. Was nicht enthalten ist.",
          "Ein Angebot, das mit einer Aufrufsumme beginnt und die Zahl der Clips nie nennt, verkauft das Ergebnis und versteckt die Arbeit. Sie können bitten, Ergebnisse zu besprechen. Die Arbeit sollten Sie trotzdem kennen. MediaMass setzt in ein Standardangebot keine Aufrufgarantie. Wenn eine bestimmte Berichtszahl verhandelt wird, steht sie in diesem Angebot und wird nicht von dieser Seite angenommen.",
        ],
      },
      {
        type: "prose",
        h2: "Rechte",
        paragraphs: [
          "Clipping geht schnell, und es bewegt Gesichter, Stimmen und Songs anderer Leute. Sie brauchen das Recht, Material und Ton zu schneiden und erneut zu veröffentlichen. Ein Gast in einem Podcast, ein nicht geklärtes Sample, eine Festival-Einstellung, die Sie nicht kontrollieren: markieren Sie das. Lieber verschieben wir eine Kampagne, als einen Clip zu posten, den Sie nicht verteidigen können.",
          "Wenn das Briefing fertig ist, schicken Sie es über [Kontakt](page:contact). Die musikbezogene Fassung dieser Leistung ist [Musik-Clipping](page:clippingMusic). Die allgemeine Fassung sind [Clipping-Kampagnen](page:clipping).",
        ],
      },
    ],
    faqs: [
      { q: "Ist ein Clipper dasselbe wie ein Bot?", a: "So, wie diese Leistung verkauft wird, posten Clipper und Creator kurze Clips auf TikTok, Reels und Shorts. Das ist ein anderes Produkt als das Mass-Posting-Netz, das ein geliefertes Video wiederholt. Keines der beiden Produkte ist eine Garantie von Aufrufen." },
      { q: "Kann ich eigene Schnitte liefern?", a: "Ja. Sagen Sie das. Das Angebot deckt dann die Verteilung Ihrer Schnitte und nicht den Schnitt." },
      { q: "Veröffentlichen Sie Preise für Clipping?", a: "Nein. Die einzigen öffentlichen Preise sind die Leitern für Mass Posting auf TikTok und Instagram. Clipping wird aus dem Briefing kalkuliert." },
    ],
  },
  thanks: {
    kind: "thanks",
    short: "Gesendet",
    title: "Anfrage gesendet | MediaMass",
    description: "Ihre Anfrage wurde an MediaMass gesendet. Wir antworten per E-Mail.",
    kicker: "Gesendet",
    h1: "Die Anfrage ist eingegangen.",
    lead: "Danke. Sie ging an info@masspost.store. Wenn das Briefing kurz war, können Sie auf die Bestätigung mit dem Dateilink, dem Datum und der Sprache des Begleittexts antworten. Für ein deutschsprachiges Publikum ist das Deutsch.",
    faqs: [],
  },
};

export default { ui, pages };
