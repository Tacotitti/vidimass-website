const ui = {
  home: "Accueil",
  services: "Services",
  language: "Langue",
  menu: "Menu",
  primaryNav: "Principal",
  cta: "Demander une campagne",
  breadcrumb: "Fil d'Ariane",
  footerBlurb: "Publication massive, charting et campagnes de clips pour TikTok, Instagram Reels et YouTube Shorts. Dans le monde entier.",
  company: "Entreprise",
  legal: "Mentions",
  privacy: "Politique de confidentialité",
  terms: "Conditions d'utilisation",
  rights: "Tous droits réservés.",
  legalNote: "La politique de confidentialité et les conditions sont publiées en anglais.",
  name: "Nom",
  email: "E-mail",
  service: "Service",
  serviceEmpty: "Choisissez un service",
  message: "Que devons-nous savoir ?",
  messageHint: "Lien de la sortie ou de la vidéo, plateformes, volume ou budget, et le calendrier.",
  submit: "Envoyer la demande",
  formNote: "Le formulaire est remis à [info@masspost.store](mailto:info@masspost.store). Vous pouvez aussi écrire directement ou envoyer un message sur [Telegram](https://t.me/sennaook).",
  packageLabel: "Forfait (facultatif)",
  packageEmpty: "Pas encore de forfait — je veux une recommandation",
  tiktokGroup: "Vidéos TikTok",
  instagramGroup: "Instagram Reels",
  emailLabel: "E-mail",
  qrAlt: "Code QR Telegram pour @sennaook",
  servicesList: [
    { value: "tiktok_mass_posting", label: "Publication massive TikTok" },
    { value: "instagram_mass_posting", label: "Publication massive Instagram" },
    { value: "charting", label: "Campagne de charting" },
    { value: "music_promotion", label: "Promotion musicale" },
    { value: "clipping", label: "Campagne de clips" },
    { value: "other", label: "Autre chose" },
  ],
  features: {
    dist: "Distribution massive",
    accounts: "Comptes du réseau TikTok",
    igAccounts: "Comptes du réseau Instagram",
    always: "Publication 24 h/24",
    analytics: "Statistiques de base",
    priority: "Assistance prioritaire",
    hashtags: "Hashtags personnalisés",
    manager: "Responsable dédié",
    vip: "Assistance VIP",
    captions: "Légendes personnalisées",
    schedule: "Planification prioritaire",
    unique: "Garantie de vidéo unique",
  },
  popular: "Populaire",
  best: "Meilleur rapport",
  perUnit: "reel",
  requestPackage: "Demander celui-ci",
  videos: "vidéos",
  reels: "reels",
  tiktokHeading: "Publication massive TikTok",
  tiktokNote: "Prix en dollars des États-Unis, tels que publiés. Le chiffre est le nombre de vidéos publiées, pas un nombre de vues.",
  igHeading: "Instagram Reels",
  igNote: "Prix en euros, tels que publiés. À partir de 125,000 reels, le tarif affiché est de €0.026 par reel.",
  quoteBandTitle: "Le charting et les clips sont chiffrés",
  quoteBandBody: "Il n'y a pas de grille publique pour le charting ni pour les campagnes de clips. Le périmètre dépend de la sortie, des découpes, des plateformes et du calendrier. Envoyez un brief, nous répondons par un devis.",
  faqTitle: "Questions",
  related: "Dans le même esprit",
  processTitle: "Comment une campagne démarre",
  processIntro: "Les mêmes quatre étapes valent pour la publication massive, le charting et les campagnes de clips. Rien ne commence tant que le périmètre n'est pas convenu.",
  steps: [
    { title: "Envoyez le brief", text: "Utilisez le formulaire, l'e-mail ou Telegram. Joignez le fichier ou le lien, les plateformes, et soit un forfait, soit la mention que vous voulez un devis." },
    { title: "Convenez du périmètre", text: "Nous confirmons ce qui sera publié, où, et à quel volume. Nous ne demandons pas l'accès à vos propres comptes." },
    { title: "Mettre en ligne", text: "La plupart des campagnes sont entièrement en ligne sous 24–72 heures après réception de la vidéo et accord sur le périmètre." },
    { title: "Rendre compte de ce qui a été convenu", text: "Indiquez, dans le brief, les chiffres que vous voulez en retour. Nous ne promettons ni une place dans un classement ni un total de vues." },
  ],
  inquiryTitle: "Ouvrir une demande",
  inquiryLead: "Un brief court suffit. Nom, e-mail, le service, et ce que vous voulez faire publier.",
  contactAsideTitle: "Parler à MediaMass",
  contactAside: "Nous lisons les demandes du formulaire, de l'e-mail et de Telegram. Dites quel service vous voulez et, si vous le savez déjà, quel forfait.",
  homeBandTitle: "Des prix publiés, ou un devis",
  homeBandBody: "La publication massive sur TikTok et Instagram a une liste de prix publique. Le charting et les campagnes de clips se définissent par sortie.",
  proofTitle: "Travaux choisis",
  backHome: "Retour à l'accueil",
  skip: "Aller au contenu",
  notFoundTitle: "Cette page n'est pas sur ce site",
  notFoundBody: "L'adresse a pu changer. Ouvrez l'accueil dans votre langue, ou allez directement au contact.",
};

const pages = {
  home: {
    kind: "home",
    short: "Accueil",
    title: "Publication massive, charting et clips | MediaMass",
    description: "Publication massive, charting musical et campagnes de clips pour TikTok, Reels et Shorts, dans le monde entier. Prix publics ou devis.",
    kicker: "MediaMass · Monde entier",
    h1: "Publication massive, charting et campagnes de clips pour les œuvres qui ont besoin de portée.",
    lead: "MediaMass publie des vidéos courtes à grande échelle sur TikTok et Instagram (publication massive, mass posting), prépare des campagnes autour d'une sortie musicale (charting) et mène des campagnes de clips sur TikTok, Reels et YouTube Shorts.",
    facts: [
      { value: "250,000", label: "vidéos par jour au sommet de la fourchette publiée" },
      { value: "24–72 h", label: "mise en ligne habituelle une fois la vidéo et le périmètre convenus" },
      { value: "2 listes", label: "prix publics : TikTok en dollars, Reels en euros" },
      { value: "Monde", label: "demandes acceptées dans toutes les langues" },
    ],
    sections: [
      {
        type: "cards",
        h2: "Trois services, un brief",
        intro: "Choisissez le travail qui correspond au fichier que vous avez déjà. Si vous hésitez, dites-le dans la demande : nous en recommanderons un.",
        cards: [
          { title: "Publication massive", text: "Votre vidéo, publiée de nombreuses fois sur le réseau TikTok ou Instagram. Vous achetez un nombre de publications. Les forfaits commencent à 1,000 et vont jusqu'à 1,000,000 sur TikTok.", href: "massPosting", label: "Publication massive" },
          { title: "Charting", text: "Une campagne menée depuis la sortie. La distribution se planifie autour du son et de la semaine où vous voulez de l'attention. Une place au classement n'est pas une ligne de facture.", href: "charting", label: "Charting" },
          { title: "Campagnes de clips", text: "Des clips courts tirés d'une pièce plus longue, publiés sur TikTok, Reels et Shorts. Des créateurs et des clippers assurent la distribution. Le prix suit le brief.", href: "clipping", label: "Campagnes de clips" },
        ],
      },
      {
        type: "prose",
        h2: "Ce que le prix achète vraiment",
        paragraphs: [
          "Un forfait de publication massive indique un nombre de publications. Ce nombre est la livraison : combien de fois la vidéo est publiée. Ce n'est pas une promesse de vues, d'abonnés, d'écoutes ou d'une place dans un classement.",
          "Nos conditions disent la même chose en langage juridique : MediaMass ne garantit pas une portée précise ni un taux d'engagement. Les plateformes peuvent changer les règles, limiter la publication ou retirer des publications. Si un brief ne peut pas être mené, nous vous le dirons.",
          "Nous ne prenons pas non plus l'accès à vos comptes personnels ou à ceux du label. Les campagnes tournent sur le réseau MediaMass. Vous gardez vos propres profils.",
        ],
      },
      {
        type: "prose",
        h2: "Qui envoie le travail",
        paragraphs: [
          "Des artistes, des labels, des managers, des marques et des créateurs qui ont déjà une vidéo, un son, ou une pièce plus longue que l'on peut découper en clips. Il vous faut les droits sur tout ce que nous publions, musique comprise. Si les droits ne sont pas clairs, dites-le avant que nous commencions.",
          "Le public peut être n'importe où. Ce site est publié en 16 langues afin que le brief se lise dans la langue de votre travail. Si le public parle français, les légendes doivent être rédigées en français. Envoyez ce texte avec le fichier. Si vous ne l'avez pas, dites-nous quelle langue utiliser.",
        ],
        bullets: [
          "Une vidéo que vous voulez répéter : commencez par la [publication massive](page:massPosting).",
          "Un titre et une semaine qui comptent : commencez par le [charting](page:charting) ou la [promotion musicale](page:music).",
          "Un fichier long qui doit devenir de nombreux clips courts : commencez par les [campagnes de clips](page:clipping).",
        ],
      },
    ],
    faqs: [
      { q: "Qu'est-ce que la publication massive ?", a: "La publication massive, ou mass posting, signifie que la même vidéo est publiée sur de nombreux comptes, et non une seule fois sur le vôtre. MediaMass vend cela comme un nombre de publications sur TikTok ou Instagram. La liste commence à 1,000 publications." },
      { q: "Garantissez-vous une place dans un classement ?", a: "Non. Une campagne de charting sert à placer une sortie devant des gens pendant une fenêtre que vous choisissez. Les écoutes, les vues et les places dépendent de la musique, du montage et des plateformes. Nous garantissons la distribution convenue, pas un rang." },
      { q: "En combien de temps une campagne démarre-t-elle ?", a: "La plupart des campagnes sont entièrement en ligne sous 24–72 heures après réception de la vidéo et accord sur le périmètre." },
      { q: "Puis-je écrire dans une autre langue que le français ?", a: "Oui. Utilisez le formulaire dans n'importe quelle langue, ou changez la langue du site. La demande arrive dans la même boîte : info@masspost.store." },
    ],
  },
  massPosting: {
    kind: "service",
    short: "Publication massive",
    title: "Publication massive TikTok et Instagram | MediaMass",
    description: "Publication massive sur TikTok et Instagram. Votre vidéo, à un volume indiqué, en général sous 24–72 heures. Voir les prix.",
    kicker: "Service · Publication massive",
    h1: "Publication massive sur TikTok et Instagram.",
    lead: "La publication massive (mass posting) est une distribution à un volume indiqué. Vous envoyez une vidéo. MediaMass la publie sur le réseau de comptes autant de fois que le forfait choisi le prévoit.",
    sections: [
      {
        type: "prose",
        h2: "Ce que vous achetez",
        paragraphs: [
          "Le nombre du forfait est un nombre de publications. Un forfait TikTok de 30,000 signifie 30,000 publications de votre vidéo, pas 30,000 vues garanties. Les publications sont réparties sur la fenêtre, et non déclenchées à la même seconde. Une fois le fichier et le périmètre convenus, la fenêtre habituelle est de 24–72 heures.",
          "Les forfaits TikTok vont de 1,000 vidéos à $79 jusqu'à 1,000,000 de vidéos à $11,999. Les Reels Instagram vont de 1,000 reels à €139 jusqu'à 250,000 reels à €6,500. La liste complète, avec ce que chaque palier ajoute, est sur la page [tarifs](page:pricing).",
          "À partir de 30,000 publications, les hashtags personnalisés et un responsable dédié sont inclus. À partir de 125,000 sur TikTok, les légendes personnalisées sont incluses. Vous pouvez tout de même envoyer votre propre texte à chaque palier. Si le public parle français, envoyez la légende en français.",
        ],
      },
      {
        type: "prose",
        h2: "TikTok et Instagram sont deux travaux différents",
        paragraphs: [
          "La [publication massive TikTok](page:tiktok) est tarifée en dollars des États-Unis et constitue l'échelle la plus longue, jusqu'à un million de publications. Les [Reels Instagram](page:instagram) sont tarifés en euros, jusqu'à 250,000 reels, avec un tarif publié de €0.026 par reel à partir de 125,000.",
          "Choisissez TikTok quand le son et le fil Pour toi sont le sujet. Choisissez Instagram quand la vidéo doit aussi vivre en Reel. Beaucoup de sorties font les deux. Dites-le dans le brief et nous chiffrerons les deux forfaits ensemble.",
        ],
      },
      {
        type: "prose",
        h2: "Ce que la publication massive n'est pas",
        paragraphs: [
          "Ce n'est pas une campagne de clips. Une campagne de clips découpe un fichier plus long en de nombreux extraits courts différents et les publie sur TikTok, Reels et Shorts. La publication massive répète une vidéo fournie. S'il vous faut les deux, lisez les [campagnes de clips](page:clipping) et dites-nous quel fichier est lequel.",
          "Ce n'est pas non plus la promesse qu'un son va devenir une tendance ou qu'un titre entrera dans un classement. Ces issues se discutent sous [charting](page:charting). La facture de publication massive couvre des publications.",
        ],
        bullets: [
          "Vous devez détenir ou contrôler les droits sur la vidéo et sur l'audio.",
          "Nous n'avons pas besoin du mot de passe de votre TikTok ou de votre Instagram.",
          "Les plateformes peuvent retirer des publications ou limiter la diffusion. Cette limite figure dans nos conditions.",
          "Les contenus illégaux, abusifs ou qui portent atteinte à des droits sont refusés.",
        ],
      },
      {
        type: "prose",
        h2: "Comment choisir un volume",
        paragraphs: [
          "Commencez plus bas si vous n'avez jamais mené ce type de distribution et que vous voulez voir comment le montage circule. 1,000 et 5,000 sont les tailles d'essai. Montez quand le montage est celui que vous voulez répéter.",
          "30,000 est marqué Populaire sur les deux échelles, parce que c'est le premier palier qui ajoute un responsable dédié et des hashtags personnalisés. 250,000 sur TikTok et 125,000 sur Instagram sont marqués Meilleur rapport sur la liste publiée. Plus grand n'est pas automatiquement mieux si les trois premières secondes de la vidéo sont faibles. Corrigez le montage avant d'acheter le palier du haut.",
        ],
      },
    ],
    faqs: [
      { q: "La vidéo est-elle publiée sur mon compte ?", a: "Non. Les publications partent sur le réseau MediaMass. Vos comptes restent les vôtres. Nous ne demandons pas leurs mots de passe." },
      { q: "Pouvez-vous publier dans ma langue ?", a: "Oui. Envoyez la légende, les hashtags et tout texte à l'écran. Nous utilisons ce que vous envoyez. Si le public parle français, rédigez la légende en français. S'il faut que la légende soit écrite, dites-le : les légendes personnalisées sont incluses à partir du palier 125,000 sur TikTok et du palier 125,000 sur Instagram." },
      { q: "Toutes les publications sortent-elles en même temps ?", a: "Non. La livraison est étalée sur la fenêtre de campagne, en général 24–72 heures après réception du fichier et accord sur le périmètre." },
      { q: "Que dois-je envoyer ?", a: "Le fichier vidéo ou un lien, la légende, les hashtags, le forfait voulu et la date qui compte. Un lien privé suffit pour la première réponse." },
    ],
  },
  tiktok: {
    kind: "service",
    short: "Publication massive TikTok",
    title: "Publication massive sur TikTok (2026) | MediaMass",
    description: "Publication massive TikTok de 1,000 à 1,000,000 de publications. Prix en dollars, ce que chaque palier inclut, et comment briefer une campagne.",
    kicker: "Service · TikTok",
    h1: "Publication massive TikTok, de 1,000 à 1,000,000 de publications.",
    lead: "Une campagne de publication massive sur TikTok (mass posting) publie votre vidéo sur le réseau TikTok de MediaMass. Vous choisissez le nombre de publications. La liste publiée va de $79 à $11,999.",
    sections: [
      {
        type: "prose",
        h2: "L'échelle publiée",
        paragraphs: [
          "1,000 publications coûtent $79 et comprennent la distribution massive, les comptes du réseau TikTok, la publication 24 h/24 et des statistiques de base. 5,000 coûtent $199 et 15,000 coûtent $399 ; les deux ajoutent l'assistance prioritaire. 30,000 coûtent $749, marqués Populaire, et ajoutent des hashtags personnalisés ainsi qu'un responsable dédié. 60,000 coûtent $1,299 avec les mêmes inclusions.",
          "125,000 coûtent $2,199 et ajoutent l'assistance VIP ainsi que des légendes personnalisées. 250,000 coûtent $3,999, marqués Meilleur rapport, et ajoutent la planification prioritaire ainsi qu'une garantie de vidéo unique. 500,000 coûtent $6,999. 1,000,000 coûte $11,999. Les mêmes inclusions que pour 250,000 s'appliquent à ces deux paliers hauts. Voyez-les dans leur contexte sur [tarifs](page:pricing).",
        ],
      },
      {
        type: "prose",
        h2: "Quoi préparer pour TikTok",
        paragraphs: [
          "Envoyez une vidéo verticale. Les premières secondes doivent se comprendre sans légende, parce que beaucoup de gens regardent d'abord sans le son, puis avec. Si la campagne porte sur un titre, dites si le son officiel doit être utilisé et envoyez le lien de ce son. Si vous n'avez pas encore de lien, dites-le aussi.",
          "Écrivez la légende dans la langue du public, pas dans celle du studio. Si le public parle français, la légende va en français. Un titre de rap en allemand destiné à l'Allemagne ne devrait pas partir avec une légende uniquement en anglais, sauf si c'est un choix délibéré. Mettez les hashtags dans le brief. À partir de 30,000 publications, les hashtags personnalisés font partie du forfait ; en dessous, envoyez-les vous-même.",
          "Dites-nous le jour où les publications doivent être sur le marché. La plupart des campagnes sont entièrement en ligne sous 24–72 heures après un périmètre convenu. Si la date de mise en ligne sur les services de streaming est fixe, comptez à rebours depuis cette date et écrivez-nous avant la semaine, pas le matin de la sortie.",
        ],
      },
      {
        type: "prose",
        h2: "Comment cela se place à côté du charting et des clips",
        paragraphs: [
          "La publication massive TikTok est le produit de volume. Le [charting](page:charting) est le produit de sortie : le même type de distribution, planifié autour d'un son et d'une semaine, et chiffré plutôt que choisi sur un seul palier. Les [campagnes de clips](page:clipping) sont une autre forme de travail : de nombreuses découpes courtes, y compris YouTube Shorts, plutôt qu'un fichier répété.",
          "Si vous n'avez qu'une vidéo TikTok terminée, achetez un palier de cette échelle. Si vous avez un titre et une pile de rushes, demandez des clips ou un brief combiné. Nous ne remplacerons pas l'un par l'autre sans le dire.",
        ],
      },
    ],
    faqs: [
      { q: "Les prix sont-ils en dollars ?", a: "Oui. Les forfaits TikTok sont indiqués en dollars des États-Unis, de $79 pour 1,000 publications à $11,999 pour 1,000,000. Instagram est une liste séparée, en euros." },
      { q: "250,000 publications veulent-elles dire 250,000 vues ?", a: "Non. Cela veut dire 250,000 publications. Les vues dépendent de la vidéo et de TikTok. Nous ne vendons pas un nombre de vues sur cette échelle." },
      { q: "Quel palier comprend un responsable ?", a: "Un responsable dédié est inclus à partir de 30,000 publications. L'assistance VIP commence à 125,000." },
      { q: "Pouvez-vous aussi publier le Reel ?", a: "Oui, comme un [forfait Instagram](page:instagram) séparé. Mentionnez les deux dans la même demande afin que le calendrier coïncide." },
    ],
  },
  instagram: {
    kind: "service",
    short: "Instagram Reels",
    title: "Publication massive de Reels Instagram | MediaMass",
    description: "Publication massive de Reels Instagram, de 1,000 à 250,000 reels. Prix en euros, inclusions, et comment demander une campagne.",
    kicker: "Service · Instagram",
    h1: "Publication massive de Reels Instagram, tarifée en euros.",
    lead: "La publication massive sur Instagram (mass posting) publie votre vidéo en Reels sur le réseau Instagram de MediaMass. Les volumes vont de 1,000 à 250,000 reels. Les prix vont de €139 à €6,500.",
    sections: [
      {
        type: "prose",
        h2: "L'échelle publiée",
        paragraphs: [
          "1,000 reels coûtent €139, avec distribution massive, comptes du réseau Instagram, publication 24 h/24 et statistiques de base. 5,000 coûtent €399 et 15,000 coûtent €749, tous deux avec assistance prioritaire. 30,000 coûtent €1,199, marqués Populaire, et ajoutent des hashtags personnalisés ainsi qu'un responsable dédié. 60,000 coûtent €1,999 avec ces mêmes inclusions.",
          "125,000 coûtent €3,250, marqués Meilleur rapport, au tarif publié de €0.026 par reel. Ce palier ajoute l'assistance VIP, les légendes personnalisées, la planification prioritaire et une garantie de vidéo unique. 250,000 coûtent €6,500 au même tarif par reel et avec les mêmes inclusions. Au-dessus de 125,000, des volumes sur mesure peuvent se discuter à partir de ce tarif de €0.026. Le tableau est sur [tarifs](page:pricing).",
        ],
      },
      {
        type: "prose",
        h2: "Ce qui distingue un brief de Reel",
        paragraphs: [
          "Envoyez le même fichier vertical que vous publieriez vous-même, ou demandez-nous d'utiliser le fichier TikTok s'il convient déjà. Dites si l'image de couverture compte. Écrivez la légende et les hashtags dans la langue du public. S'il parle français, écrivez-les en français. Le texte à l'écran, s'il y en a, doit suivre cette langue.",
          "Instagram et TikTok ne se comportent pas comme un seul réseau. Un nombre de publications sur l'un n'est pas un nombre sur l'autre. Si vous voulez les deux, commandez les deux, et dites s'ils doivent courir dans la même fenêtre de 24–72 heures.",
          "La publication massive de Reels reste la répétition d'une vidéo. Ce n'est pas une série de découpes faites par des créateurs. Pour cela, utilisez une [campagne de clips](page:clipping), qui couvre aussi YouTube Shorts.",
        ],
      },
      {
        type: "prose",
        h2: "Droits et comptes",
        paragraphs: [
          "Il vous faut les droits sur l'image et sur l'audio. Une fuite, un sample non autorisé ou un extrait de concert repris sont une raison pour nous d'arrêter. Nos conditions mettent cette responsabilité sur le client, et nous demanderons si quelque chose paraît peu clair.",
          "Nous n'avons jamais besoin d'accéder au compte Instagram de la marque ou de l'artiste. La campagne tourne sur notre réseau. Si le but est aussi de faire grandir ce compte officiel, dites-le : la distribution peut le désigner par une légende et une mention, mais elle ne se connecte pas à votre place.",
        ],
      },
    ],
    faqs: [
      { q: "Pourquoi les prix Instagram sont-ils en euros et les prix TikTok en dollars ?", a: "C'est ainsi que la liste de prix est publiée. Nous ne convertissons pas l'une dans l'autre sur le site. La demande peut inclure les deux." },
      { q: "Que signifie €0.026 par reel ?", a: "À partir de 125,000 reels, le tarif publié est de €0.026 par reel. 125,000 reels coûtent €3,250. 250,000 reels coûtent €6,500." },
      { q: "Un responsable est-il inclus ?", a: "À partir de 30,000 reels, oui. L'assistance VIP, les légendes personnalisées, la planification prioritaire et la garantie de vidéo unique commencent à 125,000." },
      { q: "La légende peut-elle être dans une autre langue ?", a: "Oui. Envoyez-la. Si le public parle français, rédigez-la en français. La rédaction de légendes personnalisées n'est incluse qu'à partir du palier 125,000 ; en dessous, fournissez le texte." },
    ],
  },
  charting: {
    kind: "service",
    short: "Charting",
    title: "Campagnes de charting musical (2026) | MediaMass",
    description: "Campagnes de charting pour une sortie musicale. Vidéo courte sur la fenêtre que vous choisissez. Aucun rang promis. Demandez un devis.",
    kicker: "Service · Charting",
    h1: "Des campagnes de charting pour une sortie, pas un rang garanti.",
    lead: "Une campagne de charting utilise la distribution de vidéo courte pour placer un enregistrement devant des gens pendant une semaine définie. MediaMass conviendra de la distribution. MediaMass ne conviendra pas d'une place dans un classement.",
    sections: [
      {
        type: "prose",
        h2: "Ce que les gens entendent par charting",
        paragraphs: [
          "Labels et managers utilisent le mot pour plusieurs listes différentes : classements Spotify, classements Apple Music, pages de son TikTok, et classements de genre ou de pays sur d'autres services de streaming. Ce n'est pas la même liste, et une agence ne la contrôle pas.",
          "Ce qu'une agence peut contrôler est plus étroit. Nous pouvons publier une vidéo, ou faire publier des clips, avec votre son, dans une fenêtre que vous choisissez, à un volume que vous validez. Les auditeurs, les sauvegardes, les ajouts en playlist et les places sont ce qui arrive ensuite, si cela arrive. Nos conditions disent déjà que nous ne garantissons pas une portée précise ni un taux d'engagement. Lisez cela avant de nous briefer.",
        ],
      },
      {
        type: "prose",
        h2: "Ce qu'il nous faut dans un brief de charting",
        paragraphs: [
          "L'enregistrement, les liens de streaming et le lien du son TikTok s'il existe. Les territoires et les langues qui comptent pour vous. La date à laquelle l'enregistrement est disponible. Une vidéo verticale, ou des images dont nous pouvons parler comme d'un travail de [clips musicaux](page:clippingMusic). Toute phrase que vous refusez à l'écran.",
          "Dites-nous de quel classement vous parlez. « Faites-le entrer au classement » n'est pas un brief. « Spotify en France, sortie vendredi, légendes en français, uniquement le son officiel » en est un. Nous chiffrons à partir de cela, avec tout volume de [publication massive](page:massPosting) que vous voulez aussi.",
        ],
      },
      {
        type: "prose",
        h2: "Comment le travail est tarifé",
        paragraphs: [
          "Il n'y a pas de référence charting sur la liste de prix publique. La publication massive TikTok et Instagram a des paliers fixes. Une campagne de charting est chiffrée parce que le mélange change : une plateforme ou trois, une vidéo ou un ensemble de clips, un pays ou plusieurs, une semaine ou une durée plus longue.",
          "Si vous savez déjà que vous voulez 30,000 publications TikTok et rien d'autre, vous n'avez pas besoin d'un devis sur mesure. Commandez le [forfait TikTok](page:tiktok). Appelez cela du charting seulement quand le travail est la sortie, pas un seul palier.",
        ],
        bullets: [
          "Son officiel, utilisé sur les publications, pour que les écoutes se rassemblent sur une seule page de son.",
          "Légendes dans la langue de chaque territoire que vous avez nommé. Si le public parle français, en français.",
          "Une date de départ liée à la sortie en streaming, pas au moment où le fichier arrive à se présenter.",
          "Une note écrite de ce qui sera rapporté, convenue avant que quoi que ce soit soit publié.",
        ],
      },
      {
        type: "prose",
        h2: "Une façon utile de juger toute offre de charting",
        paragraphs: [
          "Demandez ce qui est vendu : des publications, des clips, ou un rang. Demandez ce qui se passe si la plateforme retire une partie des publications. Demandez si vos propres comptes sont touchés. Demandez quel classement, dans quel pays. Si la réponse sur le rang est une promesse, comparez-la à nos conditions. Nous ne ferons pas cette promesse.",
          "Le guide pratique est sur [comment fonctionnent les campagnes de charting](page:guideCharting). La planification propre à la musique est sur [promotion musicale](page:music).",
        ],
      },
    ],
    faqs: [
      { q: "Pouvez-vous placer un titre dans le classement Spotify ?", a: "Nous pouvons mener la distribution autour de la sortie. Nous ne pouvons pas placer le titre dans le classement. La place est décidée par la plateforme à partir d'une écoute que nous ne contrôlons pas." },
      { q: "Couvrez-vous les sons TikTok et les classements de streaming ?", a: "Le brief peut nommer TikTok, Spotify, Apple Music ou un autre service qui compte pour vous. Le travail que nous livrons reste la distribution de vidéo courte convenue, pas une modification à l'intérieur du classement de ce service." },
      { q: "Y a-t-il un prix fixe de charting ?", a: "Non. La publication massive a une liste de prix. Le charting se chiffre à partir du brief. Envoyez l'enregistrement, la date et les territoires." },
      { q: "À quel moment faut-il en parler ?", a: "Avant la semaine de sortie. La mise en ligne elle-même prend en général 24–72 heures une fois la vidéo et le périmètre convenus, mais le montage et le lien du son prennent plus longtemps à être justes." },
    ],
  },
  music: {
    kind: "service",
    short: "Promotion musicale",
    title: "Promotion musicale pour artistes | MediaMass",
    description: "Promotion musicale pour artistes et labels : distribution TikTok et Instagram, charting et clips autour d'une sortie. Demandez un devis.",
    kicker: "Service · Musique",
    h1: "Une promotion musicale bâtie sur la distribution, pas sur un slogan.",
    lead: "Pour un enregistrement, la promotion chez MediaMass veut dire un plan concret : publication massive, un brief de charting, une campagne de clips, ou un mélange. Le titre doit être un titre que vous avez le droit de sortir.",
    sections: [
      {
        type: "prose",
        h2: "Quoi envoyer pour une sortie",
        paragraphs: [
          "Envoyez le lien du master ou une écoute privée, la pochette, le nom de l'artiste tel qu'il doit être écrit, et la date à laquelle le morceau est en ligne sur les services de streaming. Si un son TikTok existe déjà, envoyez cette URL. S'il n'existe pas, dites qui le créera et quand.",
          "Ajoutez le public en mots simples : langue, pays, et si l'enregistrement vise une scène (club, rap, auteur-compositeur, bande originale) ou un fil large. Nous nous en servons pour choisir les légendes et pour décider si une vidéo répétée suffit ou si le travail relève des [clips musicaux](page:clippingMusic). Si le public parle français, les légendes vont en français.",
        ],
      },
      {
        type: "prose",
        h2: "Trois façons dont un titre est en général traité",
        paragraphs: [
          "Une seule vidéo verticale terminée, publiée de nombreuses fois, c'est la [publication massive TikTok](page:tiktok), les [Reels Instagram](page:instagram), ou les deux. Vous pouvez choisir le palier vous-même sur la liste de prix.",
          "Une semaine de sortie, avec un son que vous voulez voir utilisé et un territoire qui compte, c'est une [campagne de charting](page:charting). Elle est chiffrée.",
          "Interviews, prises live, images de studio ou un clip long qui doit devenir de nombreux extraits différents : c'est une campagne de clips. Des clippers publient ces découpes sur TikTok, Reels et Shorts. Cela aussi est chiffré, et décrit sur la page [clips musicaux](page:clippingMusic).",
        ],
      },
      {
        type: "prose",
        h2: "Langue, territoire et calendrier",
        paragraphs: [
          "Une campagne peut viser un public n'importe où. La légende doit correspondre à ce public. Un hook en portugais du Brésil et un hook en portugais européen ne sont pas toujours interchangeables ; si vous avez une préférence, écrivez-la. Il en va de même pour l'espagnol en Espagne et en Amérique latine, et pour le chinois simplifié si c'est le public que vous visez. Si le public parle français, rédigez la légende en français.",
          "Ne réservez pas le plus gros volume pour le matin de la sortie si la vidéo est encore en export. Convenez d'abord du fichier, du son et du périmètre. L'horloge de 24–72 heures pour la mise en ligne part alors, pas quand le premier e-mail arrive.",
        ],
      },
    ],
    faqs: [
      { q: "Promouvez-vous des titres qui ne sont pas sur Spotify ?", a: "Oui, s'il existe un endroit légal où vous voulez que les gens aillent et une vidéo que nous pouvons publier. Donnez-nous le lien de destination. Parler de classements n'a de sens que là où un classement existe pour cette sortie." },
      { q: "Un manager peut-il vous briefer pour plusieurs artistes ?", a: "Oui. Une demande peut décrire plus d'une sortie. Gardez les droits clairs pour chacune." },
      { q: "Écrirez-vous les légendes ?", a: "Envoyez-les si vous les avez. Les légendes personnalisées sont incluses sur les paliers hauts de publication massive. Sur un travail chiffré de charting ou de clips, la langue des légendes fait partie du périmètre. Si le public parle français, le texte va en français." },
      { q: "Prenez-vous une part du master ?", a: "Les prix publiés de publication massive sont des honoraires pour des publications, pas des points sur un master. Une campagne chiffrée est aussi un honoraire, sauf si un autre accord est écrit. Nous ne supposons pas être propriétaires de votre enregistrement." },
    ],
  },
  clipping: {
    kind: "service",
    short: "Campagnes de clips",
    title: "Campagnes de clips pour la vidéo courte | MediaMass",
    description: "Campagnes de clips qui placent des extraits courts sur TikTok, Reels et YouTube Shorts. Comment un brief de clips fonctionne, et comment demander un devis.",
    kicker: "Service · Clips",
    h1: "Campagnes de clips sur TikTok, Reels et Shorts.",
    lead: "Une campagne de clips transforme un fichier plus long en de nombreux clips courts et fait publier ces clips sur TikTok, Instagram Reels et YouTube Shorts. Des créateurs et des clippers publient. Le prix est un devis.",
    sections: [
      {
        type: "prose",
        h2: "En quoi les clips diffèrent de la publication massive",
        paragraphs: [
          "La [publication massive](page:massPosting) répète une vidéo que vous avez déjà terminée. Une campagne de clips part de quelque chose de plus long — un titre, un clip, un podcast, un direct, une interview, une démonstration de produit — et le découpe en pièces courtes qui peuvent vivre seules.",
          "Ces pièces sont publiées sur TikTok, Reels et Shorts. Le but est la répétition avec de la variété : plus d'un début, plus d'une durée, plus d'un type de compte. Un seul fichier répété mille fois, c'est l'autre service. Dites lequel vous voulez, ou demandez les deux.",
        ],
      },
      {
        type: "prose",
        h2: "Ce que vous pouvez envoyer",
        paragraphs: [
          "Envoyez le fichier long et, si vous les connaissez, les moments qui sont selon vous les clips. Un hook, une phrase, une image, un drop. Si vous ne le savez pas, dites-le et nous vous dirons ce que nous couperions avant que quoi que ce soit soit publié.",
          "Envoyez aussi la destination. Pour la musique, c'est en général le son officiel et le lien de streaming. Pour un produit ou une émission, c'est le compte ou la page que la légende doit nommer. Pour un podcast, c'est l'URL de l'épisode. Des clips sans destination ne sont que des clips. Si le public parle français, la légende et les sous-titres vont en français.",
        ],
        bullets: [
          "Musique : utilisez le brief de [clips musicaux](page:clippingMusic), avec le son officiel.",
          "Parole et interviews : nommez les phrases qui ne doivent pas être sorties de leur contexte.",
          "Produits et marques : nommez ce qui ne peut pas apparaître à côté du produit.",
          "Images live : confirmez que vous avez le droit de les republier.",
        ],
      },
      {
        type: "prose",
        h2: "Périmètre, devis, et ce que nous n'inventerons pas",
        paragraphs: [
          "Les campagnes de clips ne sont pas sur la liste de prix publique, parce qu'un clip produit de 20 secondes et une campagne musicale de trois semaines ne sont pas le même travail. Dites-nous les plateformes, les langues, le nombre approximatif de clips que vous avez en tête, et les dates. Nous répondons par un périmètre et un prix.",
          "Nous n'inventerons pas, pour cette page, un nombre de créateurs, une garantie de vues ou une étude de cas. S'il vous faut un chiffre dans le devis — clips à publier, plateformes, langues, début et fin — demandez-le par écrit. Le compte rendu doit coller à cette liste, pas à un modèle que nous n'avons pas convenu.",
        ],
      },
      {
        type: "prose",
        h2: "Langues et fils",
        paragraphs: [
          "Un clip qui repose sur la parole doit être dans la langue du fil, ou sous-titré dans cette langue. Envoyez les sous-titres si vous les avez. Un clip visuel sans parole peut voyager plus loin, mais la légende a quand même besoin d'une langue. Nommez les publics. « Mondial » n'est acceptable que si vous acceptez aussi des légendes en anglais par défaut. Si le public parle français, le clip parlé ou les sous-titres, et la légende, vont en français.",
          "Shorts, Reels et TikTok sont trois mises en ligne, pas une publication croisée qui se comporte toujours de la même façon. Le devis doit dire lesquelles des trois sont dans le périmètre. En laisser une de côté est une décision, pas un oubli.",
        ],
      },
    ],
    faqs: [
      { q: "Qu'est-ce qu'une campagne de clips ?", a: "C'est une série de clips courts, découpés dans un fichier plus long et publiés sur TikTok, Instagram Reels et YouTube Shorts par des créateurs et des clippers. Ce n'est pas le même produit qu'un forfait de publication massive, qui répète une vidéo terminée." },
      { q: "Combien coûte une campagne de clips ?", a: "Elle est chiffrée. Il n'y a pas de palier clips à côté des listes TikTok et Instagram. Envoyez le fichier, les plateformes et les dates." },
      { q: "Garantissez-vous des vues ?", a: "Non. Nous convenons de ce qui sera produit et publié. Les vues ne sont pas un chiffre contractuel, sauf si un devis écrit dit autre chose, et nos conditions standard ne promettent pas un chiffre de portée." },
      { q: "Une campagne de clips peut-elle mêler musique et marque dans un seul brief ?", a: "Seulement si vous avez les droits sur les deux et si le brief les sépare assez pour qu'on puisse les valider. Dans le doute, envoyez deux demandes." },
    ],
  },
  clippingMusic: {
    kind: "service",
    short: "Clips musicaux",
    title: "Campagnes de clips musicaux (2026) | MediaMass",
    description: "Clips musicaux : extraits courts d'une sortie sur TikTok, Reels et Shorts, avec le son officiel. Demandez un devis à MediaMass.",
    kicker: "Service · Clips musicaux",
    h1: "Campagnes de clips musicaux, découpées autour du hook.",
    lead: "Une campagne de clips musicaux prend une sortie — le titre, la vidéo, la prise live, les images de studio — et transforme les moments les plus forts en clips courts sur TikTok, Reels et Shorts.",
    sections: [
      {
        type: "prose",
        h2: "Pourquoi la musique se découpe au lieu d'être seulement répétée",
        paragraphs: [
          "Une vidéo verticale terminée peut être publiée telle quelle, de nombreuses fois. C'est le bon outil quand le montage vous convient déjà. Les clips sont le bon outil quand vous avez plus de matière qu'un seul montage, ou quand le titre a plusieurs moments qui pourraient fonctionner et que vous ne savez pas encore lequel un fil va retenir.",
          "Chaque clip doit utiliser le son officiel quand le but est une page de son. Un audio extrait, une version non officielle accélérée ou un clip muet n'alimente pas cette page. Dites si les versions non officielles sont interdites. Nous les traiterons comme interdites, sauf si vous dites autre chose.",
        ],
      },
      {
        type: "prose",
        h2: "Quoi mettre dans le brief",
        paragraphs: [
          "Les liens de streaming, l'URL du son, la date de sortie et les langues. Images : clip, lyric video, concert, studio, interview, ou « audio seul, il faut construire les images ». Si des images doivent être faites parce que vous n'en avez pas, dites-le au début. Cela change le devis. Si le public parle français, les légendes vont en français.",
          "Marquez les timecodes auxquels vous croyez déjà. Un drop à 0:42, une phrase au deuxième couplet, un plan de foule. Les clippers travaillent plus vite et de façon plus régulière à partir d'un fichier marqué que de « voyez ce que vous en pensez ». Vous validez quand même le brief avant que la publication commence.",
          "Si vous voulez aussi un volume simple d'un montage principal, ajoutez un forfait [TikTok](page:tiktok) ou [Instagram](page:instagram) à la même demande. Les clips ne remplacent pas cette échelle. Le [charting](page:charting) est le nom du plan de la semaine de sortie, qui peut inclure les deux.",
        ],
      },
      {
        type: "prose",
        h2: "Territoires et langue",
        paragraphs: [
          "Un titre de rap en français et un titre pop en espagnol ne devraient pas partager une légende. Nommez les pays seulement pour que la langue et les références soient justes, pas parce que nous ferions semblant d'avoir un bureau dans chacun. Nous travaillons dans le monde entier depuis une seule opération. Le site est traduit pour que le brief soit lisible. Les clips ont quand même besoin d'une décision humaine sur la langue. Si le public parle français, cette décision est le français.",
          "Le moment de la sortie pèse plus qu'un nombre rond de clips. Une campagne qui commence alors que le titre est sorti depuis un mois est un travail différent d'une campagne qui commence le jour de la sortie. Dites-nous laquelle vous achetez.",
        ],
      },
    ],
    faqs: [
      { q: "Les clips utilisent-ils le son officiel ?", a: "Oui, quand vous l'exigez. Envoyez le lien du son. Nous n'inventerons pas un remix non officiel, sauf si vous le demandez explicitement, et encore seulement si vous détenez les droits." },
      { q: "Pouvez-vous découper un titre qui n'a pas encore de vidéo ?", a: "Parfois. Si des images doivent être créées, le devis inclut ce travail. L'audio seul, sans plan pour l'image, n'est pas une campagne de clips." },
      { q: "Les clips musicaux sont-ils la même chose que la promotion Spotify ?", a: "Non. Spotify est une destination. Les clips sont la distribution en vidéo courte qui peut pointer vers elle. Nous ne vendons pas le placement en playlist comme un produit." },
      { q: "Comment demander un prix ?", a: "Utilisez le formulaire de [contact](page:contact) et choisissez les clips. Indiquez la date de sortie, les liens, et si TikTok, Reels et Shorts sont tous dans le périmètre." },
    ],
  },
  pricing: {
    kind: "pricing",
    short: "Tarifs",
    title: "Prix de la publication massive (2026) | MediaMass",
    description: "Prix de publication massive TikTok en dollars et prix des Reels Instagram en euros. Le charting et les clips sont chiffrés par brief.",
    kicker: "Tarifs",
    h1: "Des prix pour la publication massive. Des devis pour le reste.",
    lead: "Les volumes TikTok et Instagram sont publiés ci-dessous, dans la monnaie déjà présente sur la liste de prix. Le charting et les campagnes de clips se définissent par sortie et reçoivent un devis.",
    sections: [
      {
        type: "prose",
        h2: "Comment lire les listes",
        paragraphs: [
          "Le nombre à côté d'un prix est un nombre de publications. $749 achète 30,000 publications TikTok, pas 30,000 vues. €1,199 achète 30,000 Reels. Les conditions indiquent que les prix s'entendent hors TVA légale, et qu'une portée précise ou un taux d'engagement n'est pas garanti.",
          "Populaire et Meilleur rapport sont des libellés de la liste de prix existante, pas l'affirmation que ces paliers performent mieux pour chaque vidéo. Choisissez le volume que vous pouvez porter avec une ouverture forte, puis montez. Les volumes Instagram sur mesure au-dessus de 125,000 peuvent se discuter au tarif publié de €0.026 par reel.",
        ],
      },
    ],
    faqs: [
      { q: "Les prix se négocient-ils ?", a: "Les paliers publiés sont les paliers publiés. Un devis sert quand le travail est du charting, des clips, ou un mélange qui n'est pas un seul palier." },
      { q: "Affichez-vous les prix dans ma monnaie locale ?", a: "Non. TikTok reste en dollars des États-Unis et Instagram reste en euros, afin que le chiffre que vous voyez soit celui de la liste. Nous ne publions pas de prix convertis." },
      { q: "Que signifie la garantie de vidéo unique ?", a: "C'est une inclusion des paliers hauts de la liste publiée : 250,000 publications TikTok et au-dessus, et 125,000 reels Instagram et au-dessus. Ce n'est pas une garantie de vues." },
      { q: "Comment paie-t-on ?", a: "Envoyez d'abord la demande. Le paiement s'organise une fois le périmètre convenu. Les conditions décrivent la facturation, la TVA et l'annulation plus en détail. La TVA s'ajoute." },
    ],
  },
  contact: {
    kind: "contact",
    short: "Contact",
    title: "Demander une campagne | MediaMass",
    description: "Demandez une campagne de publication massive, de charting ou de clips. E-mail info@masspost.store, le formulaire, ou Telegram @sennaook.",
    kicker: "Contact",
    h1: "Dites-nous ce que vous voulez faire publier.",
    lead: "Le formulaire, l'adresse e-mail et Telegram arrivent au même endroit. Indiquez le fichier, le service et le calendrier. Le choix d'un forfait est facultatif.",
    faqs: [
      { q: "Où va le formulaire ?", a: "À info@masspost.store, la même adresse que vous pouvez écrire directement. Telegram, c'est @sennaook." },
      { q: "Puis-je écrire dans ma propre langue ?", a: "Oui. Le site est disponible en 16 langues. La demande peut être dans l'une d'elles, ou dans une langue vers laquelle le site n'est pas traduit. Si le public parle français, les légendes vont en français." },
      { q: "Avez-vous besoin des mots de passe de mes réseaux ?", a: "Non. N'envoyez pas de mots de passe dans le formulaire." },
    ],
  },
  faq: {
    kind: "faq",
    short: "FAQ",
    title: "FAQ publication massive et charting | MediaMass",
    description: "Réponses directes sur la publication massive, le charting, les campagnes de clips, les prix, les délais, les comptes et ce que MediaMass ne garantit pas.",
    kicker: "FAQ",
    h1: "Les questions qu'on nous pose avant une campagne.",
    lead: "Des réponses courtes, cohérentes avec les conditions. Si votre question est en réalité un brief, utilisez le formulaire et joignez-y le détail.",
    sections: [
      {
        type: "prose",
        h2: "Commencez ici si vous comparez des agences",
        paragraphs: [
          "Posez à chaque prestataire les mêmes quatre questions. Quel nombre est sur la facture : des publications, des clips, ou un rang ? À qui sont les comptes ? Que se passe-t-il quand une plateforme retire des publications ? Dans quelles langues les légendes peuvent-elles être ? Nos réponses sont sur cette page et dans les [conditions](https://masspost.store/nutzungsbedingungen).",
        ],
      },
    ],
    faqs: [
      { q: "Que vend MediaMass ?", a: "De la publication massive sur TikTok et Instagram à des volumes publiés, plus des campagnes de charting chiffrées et des campagnes de clips chiffrées sur TikTok, Reels et Shorts." },
      { q: "Quel est le plus grand forfait TikTok ?", a: "1,000,000 de publications à $11,999. Le haut de la fourchette décrite dans les conditions est jusqu'à 250,000 vidéos par jour, selon le forfait. Un forfait d'un million de publications n'est pas la même chose qu'une livraison en un jour." },
      { q: "Quel est le plus grand forfait Instagram ?", a: "250,000 reels à €6,500, ce qui est le tarif publié de €0.026 par reel. Des volumes sur mesure au-dessus de 125,000 peuvent être demandés à partir de ce tarif." },
      { q: "Combien de temps prend la mise en ligne ?", a: "La plupart des campagnes sont entièrement en ligne sous 24–72 heures après réception de la vidéo et accord sur le périmètre." },
      { q: "Garantissez-vous la viralité ou une place au classement ?", a: "Non. Nous convenons d'une distribution. Le rang, les vues et les écoutes ne sont pas garantis. Les conditions le disent explicitement." },
      { q: "Avez-vous besoin d'accéder à mes comptes ?", a: "Non. Les campagnes tournent sur le réseau MediaMass. N'envoyez jamais un mot de passe." },
      { q: "Que sont les campagnes de clips ?", a: "Des clips courts découpés dans un fichier plus long et publiés sur TikTok, Reels et Shorts par des créateurs et des clippers. Ils sont chiffrés, et non listés comme un forfait fixe." },
      { q: "Qui peut devenir client ?", a: "Des artistes, des labels, des managers, des marques et des créateurs qui détiennent les droits sur le contenu. Nous travaillons dans le monde entier. Nous refusons un contenu illégal ou que vous n'avez pas le droit de publier." },
      { q: "Dans quelles langues travaillez-vous ?", a: "Le site est en anglais, allemand, espagnol, français, portugais, italien, turc, arabe, russe, polonais, néerlandais, japonais, coréen, chinois, hindi et indonésien. Les demandes dans d'autres langues sont tout de même lues. Si le public parle français, les légendes doivent être en français." },
      { q: "Comment commencer ?", a: "Utilisez le [contact](page:contact), écrivez à info@masspost.store, ou envoyez un message à Telegram @sennaook. Nommez le service, le fichier et la date." },
    ],
  },
  about: {
    kind: "about",
    short: "À propos",
    title: "À propos de MediaMass, dans le monde | MediaMass",
    description: "MediaMass mène des campagnes de publication massive, de charting et de clips dans le monde entier. Ce que l'entreprise dit faire, et comment commencer.",
    kicker: "À propos",
    h1: "Une entreprise de distribution internationale pour le travail en vidéo courte.",
    lead: "MediaMass publie de la vidéo à des volumes indiqués sur TikTok et Instagram, prépare du charting autour de sorties musicales et mène des campagnes de clips sur TikTok, Reels et Shorts. Les clients ne sont pas limités à un pays.",
    sections: [
      {
        type: "prose",
        h2: "À quoi l'entreprise est faite",
        paragraphs: [
          "MediaMass est né d'une observation pratique : un enregistrement peut voyager plus loin en vidéo courte en quelques jours que dans un long cycle de presse classique. L'entreprise distribue sur un réseau qu'elle décrit comme plus de 250,000 comptes TikTok, plus la distribution de Reels Instagram, et elle prend désormais aussi des briefs de campagnes de clips.",
          "Les faits publics sont ceux de ce site. Jusqu'à 250,000 vidéos par jour, selon le forfait. Mise en ligne, pour la plupart des campagnes, sous 24–72 heures après un périmètre convenu. L'assistance est proposée à toute heure. Les prix de la publication massive sont publiés. Le charting et les clips sont chiffrés. Les conditions sont régies par le droit de la République fédérale d'Allemagne. Les prix s'entendent hors TVA légale. Une adresse postale n'est pas publiée ici, et cette page n'en inventera pas.",
        ],
      },
      {
        type: "prose",
        h2: "Comment le travail est mené",
        paragraphs: [
          "Les publications sont réparties sur la fenêtre de campagne, avec une variation d'horaire, plutôt que déversées en un instant. Le contenu est relu avant qu'une campagne soit mise en ligne. Les comptes propres du client ne sont pas requis, et ne doivent pas être remis.",
          "Le réseau est entretenu comme une opération continue : des comptes sont renouvelés et ajoutés pour que le réseau reste utilisable. C'est une description du service, pas une statistique de performance. Nous ne publions pas de noms de clients, de logos ou de résultats sur ce site, sauf s'ils sont ajoutés, avec permission, au fichier de preuves qui reste pour l'instant hors ligne.",
        ],
      },
      {
        type: "prose",
        h2: "Dans le monde entier, dans les langues des clients",
        paragraphs: [
          "Il y a une seule opération, pas une page d'entrée par pays. Le site est écrit en 16 langues afin qu'un artiste à São Paulo, un label à Séoul et un manager à Berlin lisent la même offre dans leur langue. L'offre ne change pas selon la ville. La légende de la vidéo, elle, devrait changer. Si le public parle français, écrivez-la en français.",
          "Si vous comparez cette page à une version plus ancienne du site : les URL de pays redirigent désormais vers la langue qui leur correspond. L'ancienne URL anglaise de l'Argentine est maintenant le site en arabe, parce que ce chemin est le dossier de la langue arabe. L'espagnol, y compris pour l'Argentine, est sur le site espagnol.",
        ],
      },
    ],
    faqs: [
      { q: "Êtes-vous un label ?", a: "Non. Nous ne prenons pas votre master dans un forfait standard. Nous distribuons et, quand on nous le demande, nous découpons et planifions une campagne de sortie." },
      { q: "Où êtes-vous établis ?", a: "Les conditions indiquent le droit allemand et le siège de la société comme lieu de juridiction pour les clients commerciaux. Une adresse postale publique n'est pas imprimée sur ce site." },
      { q: "Comment vous joindre ?", a: "info@masspost.store, Telegram @sennaook, ou le [formulaire de contact](page:contact)." },
    ],
  },
  guides: {
    kind: "article",
    short: "Guides",
    title: "Guides publication massive et clips | MediaMass",
    description: "Guides pratiques : publication massive, briefs de charting et campagnes de clips. Écrits par MediaMass.",
    kicker: "Guides",
    h1: "Lisez ceci avant d'acheter un volume.",
    lead: "Trois guides. Ils expliquent le vocabulaire, le brief, et la différence entre un nombre de publications et un résultat. Ils ne sont pas un classement d'autres entreprises.",
    sections: [
      {
        type: "cards",
        h2: "Les trois guides",
        cards: [
          { title: "Ce qu'est la publication massive", text: "Une définition utilisable quand une proposition reste vague : publications contre vues, votre compte contre un réseau, et quoi envoyer.", href: "guideMass", label: "Lire le guide" },
          { title: "Comment fonctionnent les briefs de charting", text: "Quel classement vous voulez dire, à quoi sert une page de son, et pourquoi un rang ne peut pas être une ligne de facture.", href: "guideCharting", label: "Lire le guide" },
          { title: "Comment fonctionnent les campagnes de clips", text: "De nombreuses découpes courtes sur TikTok, Reels et Shorts, et les questions qu'un devis devrait trancher.", href: "guideClipping", label: "Lire le guide" },
        ],
      },
      {
        type: "prose",
        h2: "Pourquoi ces pages existent",
        paragraphs: [
          "L'essentiel de la confusion sur ce marché vient d'un échange : un acheteur croit avoir acheté un résultat, et le vendeur a livré une quantité de publications. Ces guides tiennent les deux idées à part. Quand vous êtes prêt à acheter la quantité, ou à demander un devis, les pages de service et la [liste de prix](page:pricing) sont l'étape suivante.",
        ],
      },
    ],
    faqs: [
      { q: "Les guides sont-ils des avis indépendants ?", a: "Non. Ils sont écrits par MediaMass, sur les services que MediaMass vend, afin que vous puissiez nous briefer sans deviner." },
    ],
  },
  guideMass: {
    kind: "article",
    short: "Qu'est-ce que la publication massive ?",
    title: "Qu'est-ce que la publication massive ? | MediaMass",
    description: "Un guide clair de la publication massive : ce que c'est, ce qu'un forfait compte, quoi préparer, et ce qu'aucun prestataire sérieux ne garantit.",
    kicker: "Guide",
    h1: "Ce qu'est la publication massive, en langage clair.",
    lead: "Publication massive veut dire qu'une vidéo est publiée sur de nombreux comptes. Ce que l'on peut acheter, c'est le nombre de publications. Tout le reste est une conséquence, pas une référence.",
    sections: [
      {
        type: "prose",
        h2: "Une définition qui tient dans un appel commercial",
        paragraphs: [
          "Si vous publiez une vidéo vous-même, elle existe une fois, sur votre compte. La publication massive (mass posting) publie cette vidéo de nombreuses fois, sur un réseau de comptes exploité dans ce but. MediaMass vend les répétitions comme des forfaits : de 1,000 à 1,000,000 sur TikTok, de 1,000 à 250,000 sur Instagram.",
          "On confond cela avec l'achat de vues, l'achat d'abonnés, ou « devenir viral ». Ce sont d'autres phrases. Une vue est une lecture. Un abonné est un abonnement à un compte. Un moment viral est un schéma que d'autres personnes créent après avoir vu quelque chose. Une publication est une publication. Quand vous lisez une proposition, soulignez le substantif.",
        ],
      },
      {
        type: "prose",
        h2: "Ce qui se passe après l'envoi d'un fichier",
        paragraphs: [
          "Vous envoyez la vidéo, la légende, les hashtags et le forfait. MediaMass confirme le périmètre. Nous ne nous connectons pas à votre place. Les publications sortent ensuite sur le réseau pendant une fenêtre qui, pour la plupart des campagnes, est de 24–72 heures après cette confirmation. Elles sont décalées. Une seule salve à la même seconde n'est pas le dessin. Si le public parle français, envoyez la légende en français.",
          "Les paliers hauts ajoutent une aide opérationnelle : un responsable dédié à partir de 30,000 publications, des légendes personnalisées à partir de 125,000, et sur les paliers du haut une garantie de vidéo unique ainsi qu'une planification prioritaire. Ces formules sont des inclusions de la [liste de prix](page:pricing). Ce ne sont pas des surnoms pour un nombre de vues.",
        ],
      },
      {
        type: "prose",
        h2: "Pourquoi la musique parle si souvent de publication massive",
        paragraphs: [
          "Un titre sur TikTok est aussi un son. Quand beaucoup de vidéos utilisent un son, la page de ce son devient un endroit où de nouveaux auditeurs peuvent commencer. Certains ouvrent un service de streaming. D'autres non. Les services de streaming ont leurs propres classements, et ils ne remettent pas le rang à l'entreprise qui a publié les vidéos.",
          "Cette chaîne — des publications, puis une page de son, puis peut-être des écoutes — est la raison pour laquelle les labels achètent de la distribution pendant une semaine de sortie. C'est aussi la raison pour laquelle une entreprise honnête ne vend pas la dernière étape comme si elle était la première. Si la conversation porte vraiment sur la semaine de sortie, utilisez le brief de [charting](page:charting). Si vous voulez simplement que la vidéo soit répétée, utilisez la [publication massive](page:massPosting).",
        ],
      },
      {
        type: "prose",
        h2: "Quoi préparer",
        paragraphs: [
          "Une vidéo verticale qui a du sens dans les premières secondes, avec le son et sans. Une légende dans la langue du public : en français, si le public parle français. Des hashtags que vous voulez vraiment. La date. Une preuve que vous pouvez montrer, si on vous la demande, que vous contrôlez la musique et l'image. Une décision sur TikTok, Instagram, ou les deux.",
          "N'envoyez pas le mot de passe de votre compte. N'envoyez pas un fichier trouvé sur la page de quelqu'un d'autre. N'attendez pas que l'essai de 1,000 publications se comporte comme le palier de 250,000. L'essai est là pour que vous regardiez le montage avant de le répéter plus largement.",
        ],
      },
      {
        type: "prose",
        h2: "Des questions qui valent la peine, à poser à n'importe qui",
        paragraphs: [
          "Le nombre, ce sont des publications ou des vues ? Quelles plateformes ? Allez-vous toucher à mes comptes ? Que faites-vous si la plateforme retire une part des publications ? La légende peut-elle être en français ? Un rang est-il inclus ? Vous devriez obtenir un oui, un non, ou un nombre. « On verra » n'est pas une livraison.",
          "Les réponses de MediaMass sont : des publications ; TikTok et Instagram sur cette échelle ; non, nous ne touchons pas à vos comptes ; les retraits sont un risque de plateforme nommé dans les conditions ; oui, envoyez la légende, en français si le public parle français ; non, un rang n'est pas inclus.",
        ],
      },
    ],
    faqs: [
      { q: "Les plateformes autorisent-elles la publication massive ?", a: "Les plateformes changent leurs règles et les appliquent de façon inégale. Nos conditions disent que nous opérons dans les API et les règles des plateformes, et que des comptes peuvent être limités ou retirés sans préavis. Lisez cette section avant de réserver." },
      { q: "Est-ce la même chose que les clips ?", a: "Non. Les clips fabriquent de nombreuses vidéos courtes différentes. La publication massive en répète une. Les deux peuvent être dans une campagne. Ils ne sont pas tarifés de la même façon." },
      { q: "Où est l'explication en allemand des anciens articles ?", a: "Les anciens articles allemands redirigent désormais vers la version allemande de ce guide : [Was ist Mass Posting?](https://masspost.store/de/ratgeber/was-ist-mass-posting/)." },
    ],
  },
  guideCharting: {
    kind: "article",
    short: "Comment le charting fonctionne",
    title: "Comment fonctionne une campagne de charting | MediaMass",
    description: "Comment la distribution en vidéo courte s'utilise autour d'une sortie, quel classement nommer, et pourquoi un rang n'est pas à vendre.",
    kicker: "Guide",
    h1: "Comment une campagne de charting musical fonctionne vraiment.",
    lead: "Le charting, sur ce marché, veut dire planifier la distribution de vidéo courte autour d'une sortie. Cela ne veut pas dire qu'un prestataire tape votre titre dans un classement.",
    sections: [
      {
        type: "prose",
        h2: "Nommez le classement avant de nommer le budget",
        paragraphs: [
          "« Classement » peut être un classement Spotify par pays, une liste virale Spotify, un classement Apple Music, une tendance de son TikTok, un classement de genre sur une boutique dance, ou un classement radio. Les entrées diffèrent. Une proposition qui dit « charting » et ne nomme pas la liste est une ambiance, pas un plan.",
          "Écrivez la liste. Puis le pays. Puis la date à laquelle l'enregistrement y est disponible. Une campagne visant un public francophone, avec des légendes seulement en anglais et sans date de sortie, n'est pas prête à être chiffrée. Si le public parle français, les légendes vont en français.",
        ],
      },
      {
        type: "prose",
        h2: "Où la vidéo courte s'insère",
        paragraphs: [
          "Sur TikTok, un enregistrement peut être attaché aux vidéos comme son. Plus de vidéos utilisant ce son rendent le son plus facile à trouver et plus facile à réutiliser par d'autres. Instagram Reels a son propre attachement audio. YouTube Shorts est une troisième surface. Aucune des trois n'est Spotify. Ce sont des endroits où beaucoup de gens entendent un titre avant de le chercher.",
          "Les classements de streaming répondent à l'écoute : lectures, sauvegardes, répétitions, et les autres signaux que ce service utilise. Une agence peut essayer de mettre le titre devant davantage de gens. Le service décide si cette écoute fait une ligne de classement. MediaMass planifiera et publiera. MediaMass ne fera pas semblant d'opérer le classement.",
        ],
      },
      {
        type: "prose",
        h2: "Un brief que l'on peut chiffrer",
        paragraphs: [
          "Indiquez l'artiste et le titre, les URL de streaming, l'URL du son si elle existe, les fichiers verticaux que vous avez, les langues, les pays qui comptent, et la semaine. Dites si vous voulez une vidéo principale publiée en masse, un ensemble de [clips musicaux](page:clippingMusic), ou les deux. Si le public parle français, les légendes vont en français.",
          "Convenez de ce qui sera rapporté. Des éléments sensés : publications mises en ligne, plateformes, début et fin, et la langue de la légende. Un compte rendu peut aussi inclure des chiffres publics que vous pouvez voir tous les deux, comme une page de son, mais ces chiffres sont des observations, pas un objectif que nous vous devons, sauf si le devis le dit. Nos conditions standard ne fixent pas d'objectif de portée.",
        ],
      },
      {
        type: "prose",
        h2: "Le calendrier",
        paragraphs: [
          "La fenêtre de mise en ligne de 24–72 heures est réelle, et elle est aussi trop courte pour inventer une stratégie. Le son doit exister. Le montage doit être validé. La légende doit être dans la bonne langue : en français, si le public parle français. Faites ce travail dans les jours avant la sortie. Utilisez les 24–72 heures pour publier, pas pour découvrir que le mix est le mauvais fichier.",
          "Si le titre est déjà sorti et que vous essayez de relancer l'attention, dites-le. Une campagne tardive est honnête. Une campagne tardive décrite comme un lancement ne l'est pas.",
        ],
      },
      {
        type: "prose",
        h2: "Signaux d'alerte",
        paragraphs: [
          "Une place garantie au classement. Un nombre d'écoutes garanti. Une demande de votre mot de passe Spotify ou de l'accès au compte artiste. Un refus de dire si le nombre du devis est des publications ou des vues. Un prix unique qui prétend inclure « toutes les plateformes, tous les pays, tous les classements ».",
          "Vous pouvez comparer cette liste à ce que nous publions. Les prix fixes sont seulement les échelles de publication massive. Le charting est chiffré. Les mots de passe ne sont pas demandés. Les rangs ne sont pas à vendre. La page du service est le [charting](page:charting).",
        ],
      },
    ],
    faqs: [
      { q: "Spotify fait-il attention à TikTok ?", a: "Les auditeurs passent d'une application à l'autre, et les services de streaming parlent publiquement de la culture de la vidéo courte. Ce n'est pas la même chose qu'un interrupteur qu'une agence pourrait actionner. Traitez toute affirmation plus forte comme une phrase commerciale et demandez la livraison qui est en dessous." },
      { q: "Une campagne peut-elle viser un seul pays ?", a: "Oui. Nommez-le pour que la langue et les références soient justes. Si le public parle français, les légendes vont en français. Les publications restent de la distribution en vidéo courte, pas un achat du classement de ce pays." },
      { q: "Dois-je aussi acheter de la publication massive ?", a: "Quand vous avez un montage principal que vous voulez répéter, oui. Quand vous n'avez que des rushes, commencez par les clips et ajoutez un palier de publication massive une fois qu'un montage principal existe." },
    ],
  },
  guideClipping: {
    kind: "article",
    short: "Comment les clips fonctionnent",
    title: "Comment fonctionnent les campagnes de clips | MediaMass",
    description: "Campagnes de clips sur TikTok, Reels et Shorts : ce qui les distingue de la publication massive, et comment briefer MediaMass.",
    kicker: "Guide",
    h1: "Comment une campagne de clips fonctionne.",
    lead: "Campagne de clips veut dire de nombreuses vidéos courtes, découpées dans quelque chose de plus long, publiées sur TikTok, Reels et YouTube Shorts. Les personnes qui les publient sont des créateurs et des clippers. L'acheteur paie cette série de clips.",
    sections: [
      {
        type: "prose",
        h2: "La forme du travail",
        paragraphs: [
          "Vous partez d'une source. Un titre avec une vidéo. Un podcast. Un set live. Un film produit. Une interview. Quelqu'un découpe les moments qui peuvent retenir un spectateur quelques secondes. Ces découpes sont publiées comme des vidéos courtes natives, pas comme un fichier identique répété.",
          "Ce dernier point est la ligne entre les campagnes de clips et la [publication massive](page:guideMass). La publication massive, c'est le fichier identique, de nombreuses fois, sur un réseau, vendu au nombre de publications. Les clips, c'est un ensemble de découpes différentes. MediaMass vend les deux. Ils ne devraient pas se brouiller dans une proposition, y compris la nôtre.",
        ],
      },
      {
        type: "prose",
        h2: "Où vont les clips",
        paragraphs: [
          "TikTok, Instagram Reels et YouTube Shorts sont les trois surfaces que nous visons quand nous parlons de campagnes de clips. Un devis doit nommer lesquelles sont incluses. Ajouter une plateforme après le devis est un changement de périmètre, pas un extra gratuit.",
          "Pour la musique, le son officiel est le point de liaison entre les clips. Exigez-le. Envoyez le lien. Une légende peut nommer l'artiste et le titre dans la langue du public. Si le public parle français, cette légende va en français. Un clip qui utilise le mauvais audio peut être regardable et rater quand même la seule raison pour laquelle vous avez réservé la campagne.",
        ],
      },
      {
        type: "prose",
        h2: "Quoi décider avant de demander un prix",
        paragraphs: [
          "Combien de clips, même en fourchette. Quelles plateformes. Quelles langues. Si vous validerez un brief avant la publication. Ce qui ne doit pas être dit ou montré. Si MediaMass découpe aussi les images ou se contente de distribuer des découpes que vous fournissez. Les dates. Si le public parle français, décidez le français pour la voix ou les sous-titres, et pour la légende.",
          "Si vous ne pouvez pas répondre à la question du découpage, dites « nous avons un long fichier et pas encore de découpes ». C'est un brief normal. C'est un prix différent de « voici 40 clips terminés, publiez-les ».",
        ],
      },
      {
        type: "prose",
        h2: "Ce qu'un devis sérieux contient",
        paragraphs: [
          "Le fichier source. Les plateformes. La langue ou les langues. Le nombre approximatif de clips. Le début et la fin. Ce que vous recevrez ensuite : au minimum une liste de ce qui a été publié. Le prix. Ce qui n'est pas inclus.",
          "Un devis qui ouvre sur un total de vues et ne mentionne jamais le nombre de clips vend le résultat et cache le travail. Vous pouvez demander que les résultats soient discutés. Vous devriez quand même connaître le travail. MediaMass ne mettra pas une garantie de vues dans un devis standard. Si un chiffre de compte rendu précis est négocié, il sera écrit dans ce devis, et non supposé depuis cette page.",
        ],
      },
      {
        type: "prose",
        h2: "Droits",
        paragraphs: [
          "Les campagnes de clips vont vite, et elles déplacent des visages, des voix et des titres d'autres personnes. Il vous faut le droit de découper et de republier les images et l'audio. Un invité dans un podcast, un sample non autorisé, un plan de festival que vous ne contrôlez pas : signalez-le. Nous préférons retarder une campagne plutôt que publier un clip que vous ne pouvez pas défendre.",
          "Quand le brief est prêt, envoyez-le par le [contact](page:contact). La version musicale de ce service, ce sont les [clips musicaux](page:clippingMusic). La version générale, ce sont les [campagnes de clips](page:clipping).",
        ],
      },
    ],
    faqs: [
      { q: "Un clipper est-il la même chose qu'un bot ?", a: "Dans la façon dont ce service est vendu, les clippers et les créateurs publient des clips courts sur TikTok, Reels et Shorts. C'est un produit différent du réseau de publication massive, qui répète une vidéo fournie. Aucun des deux produits n'est une garantie de vues." },
      { q: "Puis-je fournir mes propres montages ?", a: "Oui. Dites-le. Le devis couvre alors la distribution de vos montages, et non le découpage." },
      { q: "Publiez-vous des prix pour les clips ?", a: "Non. Les seuls prix publics sont les échelles de publication massive TikTok et Instagram. Les clips sont chiffrés à partir du brief." },
    ],
  },
  thanks: {
    kind: "thanks",
    short: "Envoyée",
    title: "Demande envoyée | MediaMass",
    description: "Votre demande a été envoyée à MediaMass. Nous répondons par e-mail.",
    kicker: "Envoyée",
    h1: "La demande est bien arrivée.",
    lead: "Merci. Elle a été envoyée à info@masspost.store. Si le brief était court, vous pouvez répondre à la confirmation avec le lien du fichier, la date et la langue de la légende. Si le public parle français, cette langue est le français.",
    faqs: [],
  },
};

export default { ui, pages };
