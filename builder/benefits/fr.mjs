const page = {
  kind: "restored",
  short: "Atouts du mass posting",
  title: "Comment le mass posting mène au succès viral | MediaMass",
  description: "Campagnes complètes de charting via le mass posting sur TikTok et Instagram. Place garantie dans les classements Spotify pour les professionnels et labels.",
  kicker: "Charting sur les réseaux sociaux",
  h1: "Comment le mass posting mène au succès viral",
  lead: "La science derrière l'algorithme de TikTok et pourquoi la vitesse de création est le levier de croissance ultime pour les artistes musicaux",
  blocks: [
    {
      type: "prose",
      h2: "🎵 Pourquoi les créations vidéo sont tout",
      paragraphs: [
        "Les créations vidéo (contenu généré par les utilisateurs avec votre morceau) sont **le facteur de classement le plus important** pour le succès musical sur TikTok. Voici le détail technique du fonctionnement de l'algorithme de TikTok, et pourquoi le mass posting change la donne.",
      ],
    },
    {
      type: "phases",
      h2: "⚙️ L'algorithme de TikTok : 3 phases",
      phases: [
        { h3: "Phase 1 : Pool de test initial", items: ["La nouvelle vidéo de création est montrée à 300-500 utilisateurs au hasard", "Si le taux d'engagement > 8% → passage en Phase 2", "Si < 8% → la vidéo meurt"] },
        { h3: "Phase 2 : Expansion du graphe d'intérêts", items: ["La vidéo est montrée aux utilisateurs qui aiment des sons/hashtags similaires", "À chaque signal positif (J'aime, Partage, Création) → distribution plus large", "Les morceaux avec beaucoup de créations ont une plus forte chance de départ en Phase 2"] },
        { h3: "Phase 3 : Explosion virale", items: ["Lorsque des seuils critiques sont dépassés (p. ex. 10.000 créations en 24h)", "TikTok active le mécanisme « poussée virale »", "Le morceau est poussé activement dans la section « Sons tendance »"] },
      ],
    },
    {
      type: "pair",
      h2: "⚡ La vitesse de création comme facteur de classement",
      intro: "TikTok ne mesure pas seulement le total, mais le **taux de croissance** :",
      cards: [
        { title: "🐌 Montée lente", text: "100 créations/jour × 30 jours = 3.000 au total", result: "➜ Classement modéré" },
        { title: "🚀 Pic viral", text: "3.000 créations en 3 jours = 3.000 au total", result: "➜ TOP TENDANCE" },
      ],
      note: "💡 Pourquoi ? TikTok veut pousser les tendances *actuelles*, pas les anciennes.",
    },
    {
      type: "table",
      h2: "👥 Pondération par palier de créateur",
      intro: "Toutes les créations ne se valent pas :",
      headers: ["Type de créateur", "Abonnés", "Poids dans l'algorithme"],
      rows: [
        ["Méga-influenceur", ">1M", "50x"],
        ["Macro-influenceur", "100K-1M", "10x"],
        ["Micro-influenceur", "10K-100K", "3x"],
        ["Utilisateurs ordinaires", "<10K", "1x"],
      ],
      note: "💡 Une création de Charli D'Amelio = 50 créations d'utilisateurs ordinaires (algorithmiquement)",
    },
    {
      type: "list",
      h2: "Fonctions activées automatiquement",
      intro: "À un nombre élevé de créations, TikTok active automatiquement :",
      items: [
        "Le bouton « Utiliser ce son » devient plus visible",
        "Suggestions « Sons similaires »",
        "Notifications push aux utilisateurs",
        "Le badge « Sons tendance »",
        "Intégration du lien Spotify/Apple Music (à partir de 10.000+ créations)",
      ],
    },
    {
      type: "levels",
      h2: "📊 Seuils critiques",
      levels: [
        { count: "100", label: "Départ", text: "Classement normal" },
        { count: "1.000", label: "Croissance", text: "+20% de probabilité sur Pour toi" },
        { count: "10.000", label: "Populaire", text: "Éligibilité aux « Sons tendance »" },
        { count: "50.000", label: "Viral", text: "Top 100 tendance, fonctions de playlist" },
        { count: "100.000+", label: "Mégahit", text: "Attention des médias grand public, contrats de label" },
      ],
      timingTitle: "⏱️ Le timing est critique",
      timing: [
        "**0-72 heures :** Les 1.000 premières créations déterminent le potentiel viral",
        "**Semaine 1 :** 10.000+ créations = le morceau devient « imparable »",
        "**Mois 1 :** Si l'élan retombe, l'algorithme dépriorise le morceau",
      ],
    },
    {
      type: "example",
      h2: "💡 Exemple concret",
      song: "Lil Nas X - \"Old Town Road\" (2019)",
      rows: [
        { when: "Jour 1-3 :", text: "5.000 créations (défi de danse)" },
        { when: "Semaine 1 :", text: "50.000 créations → tendance TikTok #1" },
        { when: "Mois 1 :", text: "500.000 créations → classements viraux Spotify" },
        { when: "Mois 2 :", text: "2 Million créations → Billboard #1 (17 weeks)" },
      ],
      result: "🎯 Résultat : le morceau est devenu un tube mondial **entièrement grâce aux créations TikTok**, PAS par une poussée radio ou de label.",
    },
    {
      type: "compare",
      h2: "🚀 Pourquoi MediaMass change la donne",
      columns: [
        { title: "✅ Avec MediaMass", items: ["250.000 créations en 24 heures", "Franchissement immédiat du seuil de l'algorithme", "Statut tendance garanti", "Explosion sur Spotify/Apple Music", "Données prouvées pour des contrats de label"] },
        { title: "❌ Méthode traditionnelle", items: ["Espoir de viralité organique (0.001% de chances)", "Croissance lente sur des semaines/mois", "Aucun contrôle sur le timing", "L'algorithme pourrait ne jamais le remarquer", "Élan perdu = occasion perdue"] },
      ],
      soundTitle: "📊 Classements d'engagement TikTok SoundOn",
      formulaLabel: "Formule d'engagement du titre :",
      formula: "(J'aime + Partages + Commentaires + Favoris) / Vues",
      soundDesc: "Pour toutes les vidéos publiées par des créateurs qui utilisent votre titre.",
      minimum: "⚠️ Exigence minimale : vues de la vidéo > 5.000",
      ranks: [
        { label: "🏆 EXCEPTIONNEL", text: "Top 10%" },
        { label: "⭐ EXCELLENT", text: "Top 20%" },
        { label: "✓ BON", text: "Top 30%" },
        { label: "👌 OK", text: "Top 50%" },
        { label: "➖ PASSABLE", text: "Bottom 50%" },
      ],
      advantage: "**💡 Avantage MediaMass :** Avec 250.000 vidéos, nous garantissons que votre titre dépasse largement le **seuil de 5.000 vues** et est propulsé dans les classements **Top 10% (Exceptionnel)** !",
      conclusion: "N'espérez pas le succès viral — concevez-le.",
      cta: "Commencer maintenant",
    },
  ],
  research: {
    kicker: "Séparé du texte ci-dessus",
    h2: "Comment TikTok, Instagram et Spotify décrivent la distribution et les classements",
    note: "Cette section ne fait pas partie de la page restaurée. Elle n'ajoute pas un nombre de publications ni un seuil de classement. Les chiffres ci-dessus sont seulement ceux de la page d'origine. TikTok, Instagram et Spotify ne publient pas un nombre exact de publications à partir duquel une vidéo est poussée ou un morceau entre dans un classement.",
    sections: [
      {
        h3: "TikTok",
        paragraphs: [
          "Le newsroom de TikTok indique que le fil Pour toi classe les vidéos à partir des interactions des utilisateurs, y compris les vidéos que vous aimez ou partagez, les comptes que vous suivez, les commentaires que vous publiez et les contenus que vous créez, plus des informations sur la vidéo telles que les légendes, les sons et les hashtags. La langue, le pays et les réglages de l'appareil entrent avec un poids plus faible. TikTok indique que le nombre d'abonnés n'est pas un facteur direct dans ce système.",
          "La page de TikTok sur le système de recommandation indique que le système prédit si vous allez aimer, partager, commenter ou passer une vidéo, classe selon ces scores et évite de placer côte à côte deux vidéos qui utilisent le même son.",
          "Le 14 septembre 2023, TikTok et Billboard ont lancé le TikTok Billboard Top 50, un classement hebdomadaire des morceaux les plus populaires sur TikTok aux États-Unis. Le newsroom de TikTok indique que le classement repose sur une combinaison de créations, de vues de vidéos et d'engagement des utilisateurs. Aucun classement officiel nommé TikTok Viral 50 n'existe dans ces sources.",
        ],
        links: [
          { label: "TikTok Newsroom : Comment TikTok recommande les vidéos #ForYou", href: "https://newsroom.tiktok.com/how-tiktok-recommends-videos-for-you?lang=en" },
          { label: "TikTok : Introduction au système de recommandation", href: "https://www.tiktok.com/safety/en/policies-and-engagement/recommendation-system" },
          { label: "TikTok Newsroom : TikTok Billboard Top 50", href: "https://newsroom.tiktok.com/en-us/tiktok-billboard-top-50-chart" },
        ],
      },
      {
        h3: "Spotify Viral 50",
        paragraphs: [
          "La Viral 50 de Spotify était une liste distincte de son classement des morceaux les plus streamés. En 2014, l'équipe artistes de Spotify la décrivait comme un classement qui suit le partage par les utilisateurs ainsi que les streams, pour montrer quels morceaux décollent.",
          "En mai 2026, Music Ally a rapporté que Spotify avait retiré les classements viraux. Un porte-parole de Spotify a déclaré à Billboard, cité par Music Ally, que les classements avaient été retirés afin de se concentrer sur des fonctions qui reflètent la façon dont les auditeurs interagissent avec la musique aujourd'hui. La playlist Viral Hits a été signalée comme toujours disponible.",
        ],
        links: [
          { label: "Music Ally, 2014, sur la description de la Viral 50 par Spotify", href: "https://musically.com/2014/07/15/spotify-says-its-viral-50-chart-reaches-the-parts-other-charts-dont/" },
          { label: "Music Ally, mai 2026 : Spotify retire les classements viraux", href: "https://musically.com/2026/05/18/spotify-retires-viral-charts-but-viral-hits-playlist-lives-on/" },
        ],
      },
      {
        h3: "Audio tendance d'Instagram Reels",
        paragraphs: [
          "Les conseils d'Instagram aux créateurs indiquent que l'audio tendance peut affecter la distribution, parce qu'Instagram tient compte de la popularité des tendances, y compris la musique et les sons, lorsqu'il classe et recommande des Reels.",
          "L'explication d'Instagram par Adam Mosseri en 2021, mise à jour en 2023, indique qu'une prédiction importante pour les Reels est de savoir si quelqu'un ouvrira la page de l'audio, et place la piste audio parmi les signaux sur le contenu. La note de classement de Meta pour les Reels prédit aussi la probabilité que vous utilisiez cet audio dans un reel que vous créez. Aucune de ces pages ne donne un nombre de publications à partir duquel cela commence.",
        ],
        links: [
          { label: "Instagram for Creators : ce qui aide la portée", href: "https://creators.instagram.com/how-to-grow?locale=en_GB" },
          { label: "Adam Mosseri : Mieux éclairer le fonctionnement d'Instagram", href: "https://about.instagram.com/blog/announcements/shedding-more-light-on-how-instagram-works" },
          { label: "Meta : classement des Instagram Reels", href: "https://transparency.meta.com/features/explaining-ranking/ig-reels-chaining/" },
        ],
      },
    ],
  },
};

export default page;
