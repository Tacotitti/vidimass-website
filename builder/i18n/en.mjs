const ui = {
  home: "Home",
  services: "Services",
  language: "Language",
  menu: "Menu",
  primaryNav: "Primary",
  cta: "Request a campaign",
  breadcrumb: "Breadcrumb",
  footerBlurb: "Mass posting, music charting and clipping campaigns for TikTok, Instagram Reels and YouTube Shorts. Worldwide.",
  company: "Company",
  legal: "Legal",
  privacy: "Privacy policy",
  terms: "Terms of service",
  rights: "All rights reserved.",
  legalNote: "The privacy policy and terms are published in English.",
  name: "Name",
  email: "Email",
  service: "Service",
  serviceEmpty: "Select a service",
  message: "What should we know?",
  messageHint: "Release or video link, platforms, volume or budget, and timing.",
  submit: "Send inquiry",
  formNote: "The form is delivered to [info@masspost.store](mailto:info@masspost.store). You can also write directly or message [Telegram](https://t.me/sennaook).",
  packageLabel: "Package (optional)",
  packageEmpty: "No package yet — I want a recommendation",
  tiktokGroup: "TikTok videos",
  instagramGroup: "Instagram Reels",
  emailLabel: "Email",
  qrAlt: "Telegram QR code for @sennaook",
  servicesList: [
    { value: "tiktok_mass_posting", label: "TikTok mass posting" },
    { value: "instagram_mass_posting", label: "Instagram mass posting" },
    { value: "charting", label: "Charting campaign" },
    { value: "music_promotion", label: "Music promotion" },
    { value: "clipping", label: "Clipping campaign" },
    { value: "other", label: "Something else" },
  ],
  features: {
    dist: "Mass distribution",
    accounts: "TikTok network accounts",
    igAccounts: "Instagram network accounts",
    always: "24/7 posting",
    analytics: "Basic analytics",
    priority: "Priority support",
    hashtags: "Custom hashtags",
    manager: "Dedicated manager",
    vip: "VIP support",
    captions: "Custom captions",
    schedule: "Priority scheduling",
    unique: "Unique video guarantee",
  },
  popular: "Popular",
  best: "Best value",
  perUnit: "reel",
  requestPackage: "Request this",
  videos: "videos",
  reels: "reels",
  tiktokHeading: "TikTok mass posting",
  tiktokNote: "Prices in US dollars, as published. The figure is the number of videos posted, not a view count.",
  igHeading: "Instagram Reels",
  igNote: "Prices in euros, as published. Above 125,000 reels the listed rate is €0.026 per reel.",
  quoteBandTitle: "Charting and clipping are quoted",
  quoteBandBody: "There is no public rate card for charting or clipping. Scope depends on the release, the cutdowns, the platforms and the timing. Send a brief and we reply with a quote.",
  faqTitle: "Questions",
  related: "Related",
  processTitle: "How a campaign is started",
  processIntro: "The same four steps apply to mass posting, charting and clipping. Nothing starts until the scope is agreed.",
  steps: [
    { title: "Send the brief", text: "Use the form, email or Telegram. Include the file or link, the platforms, and either a package or a note that you want a quote." },
    { title: "Agree the scope", text: "We confirm what will be posted, where, and at what volume. We do not ask for the login to your own accounts." },
    { title: "Deploy", text: "Most campaigns are fully deployed within 24–72 hours after the video is in and the scope is agreed." },
    { title: "Report what was agreed", text: "Ask, in the brief, which figures you want back. We do not promise a chart position or a view total." },
  ],
  inquiryTitle: "Start an inquiry",
  inquiryLead: "A short brief is enough. Name, email, the service, and what you want posted.",
  contactAsideTitle: "Talk to MediaMass",
  contactAside: "Inquiries are read from the form, from email and from Telegram. Say which service you want and, if you already know it, which package.",
  homeBandTitle: "Published prices, or a quote",
  homeBandBody: "TikTok and Instagram mass posting have a public price list. Charting and clipping are scoped per release.",
  proofTitle: "Selected work",
  backHome: "Back to the homepage",
  skip: "Skip to content",
  notFoundTitle: "That page is not on this site",
  notFoundBody: "The address may have changed. Use the homepage in your language, or go straight to contact.",
};

const pages = {
  home: {
    kind: "home",
    short: "Home",
    title: "Mass Posting, Charting & Clipping | MediaMass",
    description: "Worldwide mass posting, music charting and clipping for TikTok, Reels and Shorts. Published prices, or a quote. MediaMass.",
    kicker: "MediaMass · Worldwide",
    h1: "Mass posting, charting and clipping for work that needs reach.",
    lead: "MediaMass posts short-form video across a large account network on TikTok and Instagram, scopes charting campaigns around a music release, and runs clipping campaigns on TikTok, Reels and Shorts.",
    facts: [
      { value: "250,000", label: "videos a day at the top of the published range" },
      { value: "24–72 h", label: "typical deployment after the video and scope are agreed" },
      { value: "2 lists", label: "public prices: TikTok in dollars, Reels in euros" },
      { value: "Worldwide", label: "inquiries accepted in any language" },
    ],
    sections: [
      {
        type: "cards",
        h2: "Three services, one brief",
        intro: "Pick the job that matches the asset you already have. If you are unsure, say so in the inquiry and we will recommend one.",
        cards: [
          { title: "Mass posting", text: "Your video, posted many times across the TikTok or Instagram network. You buy a number of posts. Packages start at 1,000 and run to 1,000,000 on TikTok.", href: "massPosting", label: "Mass posting" },
          { title: "Charting", text: "A release-led campaign. Distribution is planned around the sound and the week you want attention. Chart position is not a line item.", href: "charting", label: "Charting" },
          { title: "Clipping", text: "Short clips of a longer piece, posted across TikTok, Reels and Shorts. Creators and clippers do the distribution. Priced per brief.", href: "clipping", label: "Clipping campaigns" },
        ],
      },
      {
        type: "prose",
        h2: "What the price actually buys",
        paragraphs: [
          "A mass-posting package lists a number of posts. That number is the deliverable: how many times the video is published. It is not a promise of views, followers, streams or a place on a chart.",
          "Our terms say the same thing in legal language: MediaMass does not guarantee a specific reach or engagement rate. Platforms can change rules, limit posting, or remove posts. We will tell you if a brief cannot be run.",
          "We also do not take the login to your personal or label accounts. Campaigns run on the MediaMass network. You keep your own profiles.",
        ],
      },
      {
        type: "prose",
        h2: "Who sends work",
        paragraphs: [
          "Artists, labels, managers, brands and creators who already have a video, a sound, or a longer piece that can be cut into clips. You need the rights to everything we post, including the music. If the rights are unclear, say so before we start.",
          "The audience can be anywhere. This site is published in 16 languages so the brief can be read in the language you work in. Captions should be in the language of the people you want to reach. Send that text with the file. If you do not, tell us which language to use.",
        ],
        bullets: [
          "One video you want repeated: start with [mass posting](page:massPosting).",
          "A song and a week you care about: start with [charting](page:charting) or [music promotion](page:music).",
          "A long asset that should become many short clips: start with [clipping](page:clipping).",
        ],
      },
    ],
    faqs: [
      { q: "What is mass posting?", a: "Mass posting means the same video is published across many accounts, not once on yours. MediaMass sells that as a number of posts on TikTok or Instagram. The list starts at 1,000 posts." },
      { q: "Do you guarantee a chart position?", a: "No. A charting campaign is built to put a release in front of people during a window you choose. Streams, views and chart places depend on the music, the edit and the platforms. We guarantee the agreed distribution, not a rank." },
      { q: "How fast does a campaign start?", a: "Most campaigns are fully deployed within 24–72 hours after we have the video and the scope is agreed." },
      { q: "Can I write in a language other than English?", a: "Yes. Use the form in any language, or switch the site. The inquiry reaches the same inbox: info@masspost.store." },
    ],
  },
  massPosting: {
    kind: "service",
    short: "Mass posting",
    title: "Mass Posting Service (2026) | MediaMass",
    description: "Mass posting on TikTok and Instagram. Your video, posted at a stated volume, usually within 24–72 hours. See prices.",
    kicker: "Service · Mass posting",
    h1: "Mass posting on TikTok and Instagram.",
    lead: "Mass posting is distribution at a stated volume. You send one video. MediaMass publishes it across the account network the number of times in the package you choose.",
    sections: [
      {
        type: "prose",
        h2: "What you are buying",
        paragraphs: [
          "The package number is a post count. A 30,000 TikTok package means 30,000 posts of your video, not 30,000 guaranteed views. Posts are spread over the deployment window rather than fired in a single second. The usual window, once the file and the scope are agreed, is 24–72 hours.",
          "TikTok packages run from 1,000 videos at $79 to 1,000,000 videos at $11,999. Instagram Reels run from 1,000 reels at €139 to 250,000 reels at €6,500. The full list, including what each tier adds, is on the [pricing](page:pricing) page.",
          "From 30,000 posts upward, custom hashtags and a dedicated manager are included. From 125,000 on TikTok, custom captions are included. You can still send your own caption on any tier. If the audience is not English-speaking, send the caption in their language.",
        ],
      },
      {
        type: "prose",
        h2: "TikTok and Instagram are different jobs",
        paragraphs: [
          "[TikTok mass posting](page:tiktok) is priced in US dollars and is the larger volume ladder, up to one million posts. [Instagram Reels](page:instagram) is priced in euros, up to 250,000 reels, with a published per-reel rate of €0.026 from 125,000 upward.",
          "Use TikTok when the sound and the For You feed are the point. Use Instagram when the video should also live as a Reel. Many releases do both. Say so in the brief and we will quote the two packages together.",
        ],
      },
      {
        type: "prose",
        h2: "What mass posting is not",
        paragraphs: [
          "It is not a clipping campaign. Clipping cuts a longer asset into many different short clips and posts those across TikTok, Reels and Shorts. Mass posting repeats one supplied video. If you need both, read [clipping campaigns](page:clipping) and tell us which asset is which.",
          "It is also not a promise that a sound will trend or that a song will enter a chart. Those outcomes are discussed under [charting](page:charting). The mass-posting invoice covers posts.",
        ],
        bullets: [
          "You must own or control the rights to the video and the audio.",
          "We do not need the password to your own TikTok or Instagram.",
          "Platforms can remove posts or limit delivery. That limit is in our terms.",
          "Illegal, abusive or rights-infringing content is refused.",
        ],
      },
      {
        type: "prose",
        h2: "How to choose a volume",
        paragraphs: [
          "Start smaller if you have never run this kind of distribution and you want to see how the edit travels. 1,000 and 5,000 are the test sizes. Move up when the edit is the one you want repeated.",
          "30,000 is marked Popular on both ladders because it is the first tier that adds a dedicated manager and custom hashtags. 250,000 on TikTok and 125,000 on Instagram are marked Best value on the published list. Larger is not automatically better if the first three seconds of the video are weak. Fix the edit before you buy the top rung.",
        ],
      },
    ],
    faqs: [
      { q: "Is the video posted on my account?", a: "No. Posts go out on the MediaMass network. Your own accounts stay yours. We do not ask for their passwords." },
      { q: "Can you post in my language?", a: "Yes. Send the caption, hashtags and any on-screen text. We use what you send. If you need the caption written, say so — custom captions are included from the 125,000 TikTok tier and the 125,000 Instagram tier." },
      { q: "Do all posts go live at once?", a: "No. Delivery is spread across the campaign window, usually 24–72 hours after we have the file and an agreed scope." },
      { q: "What should I send?", a: "The video file or a link, the caption, the hashtags, the package you want, and the date you care about. A private link is enough for the first reply." },
    ],
  },
  tiktok: {
    kind: "service",
    short: "TikTok mass posting",
    title: "TikTok Mass Posting Service (2026) | MediaMass",
    description: "TikTok mass posting from 1,000 to 1,000,000 posts. Dollar prices, what each tier includes, and how to brief a campaign.",
    kicker: "Service · TikTok",
    h1: "TikTok mass posting, from 1,000 to 1,000,000 posts.",
    lead: "A TikTok mass-posting campaign publishes your video across the MediaMass TikTok network. You choose the post count. The published list runs from $79 to $11,999.",
    sections: [
      {
        type: "prose",
        h2: "The published ladder",
        paragraphs: [
          "1,000 posts is $79 and includes mass distribution, TikTok network accounts, 24/7 posting and basic analytics. 5,000 is $199 and 15,000 is $399; both add priority support. 30,000 is $749, marked Popular, and adds custom hashtags and a dedicated manager. 60,000 is $1,299 with the same inclusions.",
          "125,000 is $2,199 and adds VIP support and custom captions. 250,000 is $3,999, marked Best value, and adds priority scheduling and a unique-video guarantee. 500,000 is $6,999. 1,000,000 is $11,999. The same inclusions as 250,000 apply to those two top tiers. See them in context on [pricing](page:pricing).",
        ],
      },
      {
        type: "prose",
        h2: "What to prepare for TikTok",
        paragraphs: [
          "Send a vertical video. The first seconds have to make sense without a caption, because many people watch muted and then with sound. If the campaign is for a song, say whether the official sound must be used and send the sound link. If you do not have a sound link yet, say that too.",
          "Write the caption in the language of the audience, not the language of the studio. A German-language rap record aimed at Germany should not ship with an English-only caption unless that is a deliberate choice. Put hashtags in the brief. From 30,000 posts, custom hashtags are part of the package; below that, send them yourself.",
          "Tell us the day the posts should be in market. Most campaigns are fully deployed within 24–72 hours of an agreed scope. If the upload date on streaming platforms is fixed, work backwards from that date and contact us before the week, not the morning of release.",
        ],
      },
      {
        type: "prose",
        h2: "How this sits next to charting and clipping",
        paragraphs: [
          "TikTok mass posting is the volume product. [Charting](page:charting) is the release product: the same kind of distribution, planned around a sound and a week, and quoted rather than picked off a single rung. [Clipping](page:clipping) is a different shape of work: many short cuts, including YouTube Shorts, rather than one file repeated.",
          "If you only have one finished TikTok video, buy a rung on this ladder. If you have a song and a pile of raw footage, ask for clipping or a combined brief. We will not quietly swap one for the other.",
        ],
      },
    ],
    faqs: [
      { q: "Are the prices in dollars?", a: "Yes. TikTok packages are listed in US dollars, from $79 for 1,000 posts to $11,999 for 1,000,000. Instagram is a separate list in euros." },
      { q: "Does 250,000 posts mean 250,000 views?", a: "No. It means 250,000 posts. Views depend on the video and on TikTok. We do not sell a view count on this ladder." },
      { q: "Which tier includes a manager?", a: "A dedicated manager is included from 30,000 posts upward. VIP support starts at 125,000." },
      { q: "Can you also post the Reel?", a: "Yes, as a separate [Instagram package](page:instagram). Mention both in the same inquiry so the timing matches." },
    ],
  },
  instagram: {
    kind: "service",
    short: "Instagram Reels",
    title: "Instagram Reels Mass Posting | MediaMass",
    description: "Instagram Reels mass posting from 1,000 to 250,000 reels. Euro prices, inclusions, and how to request a campaign.",
    kicker: "Service · Instagram",
    h1: "Instagram Reels mass posting, priced in euros.",
    lead: "The Instagram ladder publishes your video as Reels across the MediaMass Instagram network. Volumes run from 1,000 to 250,000 reels. Prices run from €139 to €6,500.",
    sections: [
      {
        type: "prose",
        h2: "The published ladder",
        paragraphs: [
          "1,000 reels is €139, with mass distribution, Instagram network accounts, 24/7 posting and basic analytics. 5,000 is €399 and 15,000 is €749, both with priority support. 30,000 is €1,199, marked Popular, and adds custom hashtags and a dedicated manager. 60,000 is €1,999 with those same inclusions.",
          "125,000 is €3,250, marked Best value, at the published rate of €0.026 per reel. It adds VIP support, custom captions, priority scheduling and a unique-video guarantee. 250,000 is €6,500 at the same per-reel rate and with the same inclusions. Above 125,000, custom volumes can be discussed from that €0.026 rate. The table is on [pricing](page:pricing).",
        ],
      },
      {
        type: "prose",
        h2: "What makes a Reel brief different",
        paragraphs: [
          "Send the same vertical file you would post yourself, or ask us to use the TikTok file if it already fits. Say if the cover frame matters. Write the caption and hashtags in the audience's language. On-screen text, if any, should match that language too.",
          "Instagram and TikTok do not behave as one network. A post count on one is not a post count on the other. If you want both, order both, and say whether they should run in the same 24–72 hour window.",
          "Reels mass posting is still a repeat of one video. It is not a set of creator-made cuts. For that, use a [clipping campaign](page:clipping), which also covers YouTube Shorts.",
        ],
      },
      {
        type: "prose",
        h2: "Rights and accounts",
        paragraphs: [
          "You need the rights to the picture and the audio. A leak, an uncleared sample or a ripped live clip is a reason for us to stop. Our terms put that responsibility on the client, and we will ask if something looks unclear.",
          "We never need access to the brand or artist Instagram account. The campaign runs on our network. If the goal is also to grow that one official account, say so: distribution can point at it with a caption and a tag, but it does not log in as you.",
        ],
      },
    ],
    faqs: [
      { q: "Why are Instagram prices in euros and TikTok in dollars?", a: "That is how the price list is published. We do not convert one into the other on the site. The inquiry can include both." },
      { q: "What does €0.026 per reel mean?", a: "From 125,000 reels upward, the published rate is €0.026 per reel. 125,000 reels is €3,250. 250,000 reels is €6,500." },
      { q: "Is a manager included?", a: "From 30,000 reels upward, yes. VIP support, custom captions, priority scheduling and the unique-video guarantee start at 125,000." },
      { q: "Can the caption be in another language?", a: "Yes. Send it. Custom caption writing is included only from the 125,000 tier; below that, provide the text." },
    ],
  },
  charting: {
    kind: "service",
    short: "Charting",
    title: "Music Charting Campaigns (2026) | MediaMass",
    description: "Charting campaigns for music releases. Short-form distribution aimed at a window you choose. No rank is promised. Request a quote.",
    kicker: "Service · Charting",
    h1: "Charting campaigns for a release, not a guaranteed rank.",
    lead: "A charting campaign uses short-form distribution to put a recording in front of people during a defined week. MediaMass will agree the distribution. MediaMass will not agree a chart position.",
    sections: [
      {
        type: "prose",
        h2: "What people mean by charting",
        paragraphs: [
          "Labels and managers use the word for several different lists: Spotify charts, Apple Music charts, TikTok sound pages, and genre or country charts on other streaming services. They are not the same list, and they are not controlled by an agency.",
          "What an agency can control is narrower. We can post a video, or have clips posted, using your sound, in a window you choose, at a volume you approve. Listeners, saves, playlist adds and chart places are what happen after that, if they happen. Our terms already say we do not guarantee a specific reach or engagement rate. Read that before you brief us.",
        ],
      },
      {
        type: "prose",
        h2: "What we need in a charting brief",
        paragraphs: [
          "The recording, the streaming links, and the TikTok sound link if it exists. The territories and languages you care about. The date the record is available. A vertical video, or footage we can discuss as a [clipping](page:clippingMusic) job. Any line you refuse to have on screen.",
          "Tell us which chart you are talking about. “Make it chart” is not a brief. “Spotify in Mexico, release Friday, Spanish captions, official sound only” is a brief. We quote from that, alongside any [mass posting](page:massPosting) volume you also want.",
        ],
      },
      {
        type: "prose",
        h2: "How the work is priced",
        paragraphs: [
          "There is no charting SKU on the public price list. TikTok and Instagram mass posting have fixed rungs. A charting campaign is quoted because the mix changes: one platform or three, one video or a set of clips, one country or several, one week or a longer run.",
          "If you already know you want 30,000 TikTok posts and nothing else, you do not need a custom quote. Order the [TikTok package](page:tiktok). Call it charting only when the job is the release, not a single rung.",
        ],
        bullets: [
          "Official sound, used on the posts, so plays gather on one sound page.",
          "Captions in the language of each territory you named.",
          "A start date tied to the streaming release, not to whenever the file happens to arrive.",
          "A written note of what will be reported back, agreed before anything is posted.",
        ],
      },
      {
        type: "prose",
        h2: "A useful way to judge any charting offer",
        paragraphs: [
          "Ask what is being sold: posts, clips, or a rank. Ask what happens if the platform removes a portion of the posts. Ask whether your own accounts are touched. Ask which chart, in which country. If the answer to the rank question is a promise, compare it with our terms. We will not make that promise.",
          "The practical guide is on [how charting campaigns work](page:guideCharting). Music-specific planning is on [music promotion](page:music).",
        ],
      },
    ],
    faqs: [
      { q: "Can you put a song on the Spotify chart?", a: "We can run the distribution around the release. We cannot place the song on the chart. Chart position is decided by the platform from listening behaviour we do not control." },
      { q: "Do you cover TikTok sounds and streaming charts?", a: "The brief can name TikTok, Spotify, Apple Music or another service you care about. The work we deliver is still the agreed short-form distribution, not an edit inside that service's chart." },
      { q: "Is there a fixed charting price?", a: "No. Mass posting has a price list. Charting is quoted from the brief. Send the record, the date and the territories." },
      { q: "How early should we talk?", a: "Before release week. Deployment itself is usually 24–72 hours once the video and the scope are agreed, but the edit and the sound link take longer than that to get right." },
    ],
  },
  music: {
    kind: "service",
    short: "Music promotion",
    title: "Music Promotion Campaigns (2026) | MediaMass",
    description: "Music promotion for artists and labels: TikTok and Instagram distribution, charting and clipping around a release. Request a quote.",
    kicker: "Service · Music",
    h1: "Music promotion built from distribution, not from a slogan.",
    lead: "For a recording, promotion at MediaMass means a concrete plan: mass posting, a charting brief, a clipping campaign, or a mix. The song has to be one you have the rights to release.",
    sections: [
      {
        type: "prose",
        h2: "What to send for a release",
        paragraphs: [
          "Send the master link or a private stream, the cover, the artist name as it should be written, and the date the track is live on streaming services. If a TikTok sound already exists, send that URL. If it does not, say who will create it and when.",
          "Add the audience in plain words: language, countries, and whether the record is aimed at a scene (club, rap, singer-songwriter, soundtrack) or at a broad feed. We use that to choose captions and to decide whether one repeated video is enough or whether the job is [music clipping](page:clippingMusic).",
        ],
      },
      {
        type: "prose",
        h2: "Three ways a record is usually handled",
        paragraphs: [
          "A single finished vertical video, posted many times, is [TikTok mass posting](page:tiktok), [Instagram Reels](page:instagram), or both. You can pick the rung yourself from the price list.",
          "A release week, with a sound you want used and a territory you care about, is a [charting campaign](page:charting). It is quoted.",
          "Interviews, live takes, studio footage or a long music video that should become many different clips is clipping. Clippers post those cuts on TikTok, Reels and Shorts. That is also quoted, and it is described on the [music clipping](page:clippingMusic) page.",
        ],
      },
      {
        type: "prose",
        h2: "Language, territory and timing",
        paragraphs: [
          "A campaign can run for an audience anywhere. The caption should match the audience. A Brazilian Portuguese hook and a European Portuguese hook are not always interchangeable; if you have a preference, write it down. The same applies to Spanish in Spain and in Latin America, and to Simplified Chinese if that is the audience you mean.",
          "Do not book the top volume for the morning of release if the video is still being exported. Agree the file, the sound and the scope first. The 24–72 hour deployment clock starts then, not when the first email arrives.",
        ],
      },
    ],
    faqs: [
      { q: "Do you promote songs that are not on Spotify?", a: "Yes, if there is a legal place you want people to go and a video we can post. Tell us the destination link. Charting talk is only relevant where a chart exists for that release." },
      { q: "Can a manager brief you for several artists?", a: "Yes. One inquiry can describe more than one release. Keep the rights clear for each." },
      { q: "Will you write the captions?", a: "Send them if you have them. Custom captions are included on the upper mass-posting tiers. On a quoted charting or clipping job, caption language is part of the scope." },
      { q: "Do you take a share of the master?", a: "The published mass-posting prices are fees for posts, not points on a master. A quoted campaign is also a fee unless a different deal is written down. We do not assume ownership of your recording." },
    ],
  },
  clipping: {
    kind: "service",
    short: "Clipping campaigns",
    title: "Clipping Campaigns for Short Video | MediaMass",
    description: "Clipping campaigns that place short clips on TikTok, Reels and YouTube Shorts. How a clip brief works, and how to request a quote.",
    kicker: "Service · Clipping",
    h1: "Clipping campaigns across TikTok, Reels and Shorts.",
    lead: "A clipping campaign turns a longer asset into many short clips and has those clips posted across TikTok, Instagram Reels and YouTube Shorts. Creators and clippers do the posting. The price is a quote.",
    sections: [
      {
        type: "prose",
        h2: "How clipping differs from mass posting",
        paragraphs: [
          "[Mass posting](page:massPosting) repeats one video you already finished. Clipping starts from something longer — a song, a music video, a podcast, a stream, an interview, a product demo — and cuts it into short pieces that can live on their own.",
          "Those pieces are posted on TikTok, Reels and Shorts. The point is repetition with variety: more than one opening, more than one length, more than one account type. A single file repeated a thousand times is the other service. Say which one you want, or ask for both.",
        ],
      },
      {
        type: "prose",
        h2: "What you can send",
        paragraphs: [
          "Send the long asset and, if you know them, the moments you think are the clips. A hook, a sentence, a visual, a drop. If you do not know, say so and we will tell you what we would cut before anything is posted.",
          "Also send the destination. For music, that is usually the official sound and the streaming link. For a product or a show, it is the account or the page the caption should name. For a podcast, it is the episode URL. Clips without a destination are just clips.",
        ],
        bullets: [
          "Music: use the [music clipping](page:clippingMusic) brief, with the official sound.",
          "Talk and interviews: name the lines that must not be used out of context.",
          "Products and brands: name what may not appear beside the product.",
          "Live footage: confirm you have the right to repost it.",
        ],
      },
      {
        type: "prose",
        h2: "Scope, quote and what we will not invent",
        paragraphs: [
          "Clipping is not on the public price list, because a 20-second product clip and a three-week music campaign are not the same job. Tell us the platforms, the languages, the rough number of clips you have in mind, and the dates. We reply with a scope and a price.",
          "We will not invent a creator count, a view guarantee or a case study for this page. If you need a number in the quote — clips to be posted, platforms, languages, start and end — ask for it in writing. Reporting should match that list, not a template we have not agreed.",
        ],
      },
      {
        type: "prose",
        h2: "Languages and feeds",
        paragraphs: [
          "A clip that relies on speech has to be in the language of the feed, or subtitled in that language. Send subtitles if you have them. A visual clip with no speech can travel further, but the caption still needs a language. Name the audiences. “Global” is acceptable only if you also accept English captions as the default.",
          "Shorts, Reels and TikTok are three uploads, not one cross-post that always behaves. The quote should say which of the three are in scope. Leaving one out is a decision, not an accident.",
        ],
      },
    ],
    faqs: [
      { q: "What is a clipping campaign?", a: "It is a run of short clips, cut from a longer asset and posted across TikTok, Instagram Reels and YouTube Shorts by creators and clippers. It is not the same product as a mass-posting package, which repeats one finished video." },
      { q: "How much does clipping cost?", a: "It is quoted. There is no clipping rung next to the TikTok and Instagram price lists. Send the asset, the platforms and the dates." },
      { q: "Do you guarantee views?", a: "No. We agree what will be produced and posted. Views are not a contractual number unless a written quote says otherwise, and our standard terms do not promise a reach figure." },
      { q: "Can clipping include music and a brand in one brief?", a: "Only if you have the rights to both and the brief keeps them separate enough to approve. When in doubt, send two inquiries." },
    ],
  },
  clippingMusic: {
    kind: "service",
    short: "Music clipping",
    title: "Music Clipping Campaigns (2026) | MediaMass",
    description: "Music clipping: short clips of a release on TikTok, Reels and Shorts, using the official sound. Request a quote from MediaMass.",
    kicker: "Service · Music clipping",
    h1: "Music clipping campaigns, cut around the hook.",
    lead: "Music clipping takes a release — the song, the video, the live take, the studio footage — and turns the strongest moments into short clips on TikTok, Reels and Shorts.",
    sections: [
      {
        type: "prose",
        h2: "Why music is clipped instead of only repeated",
        paragraphs: [
          "A finished vertical video can be mass-posted as it is. That is the right tool when you already like the edit. Clipping is the right tool when you have more material than one edit, or when the song has several moments that might work and you do not yet know which one a feed will pick up.",
          "Each clip should use the official sound when the goal is a sound page. A ripped audio, a sped-up unofficial version, or a muted clip does not add to that page. Say if unofficial versions are forbidden. We will treat them as forbidden unless you say otherwise.",
        ],
      },
      {
        type: "prose",
        h2: "What to include in the brief",
        paragraphs: [
          "The streaming links, the sound URL, the release date, and the languages. Footage: music video, lyric video, live show, studio, interview, or “audio only, you need to build visuals”. If visuals have to be made because you have none, say that at the start. It changes the quote.",
          "Mark the timestamps you already believe in. A drop at 0:42, a line in the second verse, a crowd shot. Clippers work faster and more consistently from a marked file than from “see what you think”. You still approve the brief before posting starts.",
          "If you also want a blunt volume of one hero edit, add a [TikTok](page:tiktok) or [Instagram](page:instagram) package to the same inquiry. Clipping does not replace that ladder. [Charting](page:charting) is the name for the release-week plan that may include both.",
        ],
      },
      {
        type: "prose",
        h2: "Territories and language",
        paragraphs: [
          "A French rap record and a Spanish-language pop record should not share a caption. Name the countries only so the language and the references are right, not because we pretend to have an office in each one. We work worldwide from one operation. The site is translated so the brief is readable. The clips still need a human decision about language.",
          "Release timing matters more than a round number of clips. A campaign that starts after the record has been out for a month is a different job from a campaign that starts on release day. Tell us which one you are buying.",
        ],
      },
    ],
    faqs: [
      { q: "Do the clips use the official sound?", a: "Yes, when you require it. Send the sound link. We will not invent an unofficial remix unless you explicitly ask, and even then only if you own the rights." },
      { q: "Can you clip a song that has no video yet?", a: "Sometimes. If visuals must be created, the quote includes that work. Audio alone, with no plan for picture, is not a clipping campaign." },
      { q: "Is music clipping the same as Spotify promotion?", a: "No. Spotify is a destination. Clipping is the short-form distribution that can point there. We do not sell playlist placement as a product." },
      { q: "How do I request a price?", a: "Use the form on [contact](page:contact) and choose clipping. Include the release date, the links, and whether TikTok, Reels and Shorts are all in scope." },
    ],
  },
  pricing: {
    kind: "pricing",
    short: "Pricing",
    title: "Mass Posting Prices & Quotes (2026) | MediaMass",
    description: "TikTok mass posting prices in dollars and Instagram Reels prices in euros. Charting and clipping are quoted per brief.",
    kicker: "Pricing",
    h1: "Prices for mass posting. Quotes for the rest.",
    lead: "TikTok and Instagram volumes are published below, in the currency already on the price list. Charting and clipping are scoped per release and answered with a quote.",
    sections: [
      {
        type: "prose",
        h2: "How to read the lists",
        paragraphs: [
          "The number next to a price is a post count. $749 buys 30,000 TikTok posts, not 30,000 views. €1,199 buys 30,000 Reels. Terms state that prices are exclusive of statutory VAT, and that a specific reach or engagement rate is not guaranteed.",
          "Popular and Best value are labels from the existing price list, not a claim that those tiers perform better for every video. Pick the volume you can support with a strong opening, then move up. Custom Instagram volumes above 125,000 can be discussed at the published €0.026 per reel.",
        ],
      },
    ],
    faqs: [
      { q: "Are prices negotiable?", a: "The published rungs are the published rungs. A quote is used when the job is charting, clipping, or a mix that is not a single rung." },
      { q: "Do you show prices in my local currency?", a: "No. TikTok stays in US dollars and Instagram stays in euros, so the figure you see is the figure on the price list. We do not publish converted prices." },
      { q: "What does the unique-video guarantee mean?", a: "It is an inclusion on the upper tiers of the published list: 250,000 TikTok posts and above, and 125,000 Instagram reels and above. It is not a view guarantee." },
      { q: "How do I pay?", a: "Send the inquiry first. Payment is arranged once the scope is agreed. The terms describe billing, VAT and cancellation in more detail." },
    ],
  },
  contact: {
    kind: "contact",
    short: "Contact",
    title: "Contact MediaMass – Request a Campaign",
    description: "Request a mass posting, charting or clipping campaign. Email info@masspost.store, use the form, or message Telegram @sennaook.",
    kicker: "Contact",
    h1: "Tell us what you want posted.",
    lead: "The form, the email address and Telegram all reach the same place. Include the asset, the service and the timing. A package choice is optional.",
    faqs: [
      { q: "Where does the form go?", a: "To info@masspost.store, the same address you can email directly. Telegram is @sennaook." },
      { q: "Can I write in my own language?", a: "Yes. The site is available in 16 languages. The inquiry can be in any of them, or in a language the site is not translated into." },
      { q: "Do you need my social passwords?", a: "No. Do not send passwords in the form." },
    ],
  },
  faq: {
    kind: "faq",
    short: "FAQ",
    title: "Mass Posting & Charting FAQ | MediaMass",
    description: "Straight answers on mass posting, charting, clipping, prices, timing, accounts and what MediaMass does not guarantee.",
    kicker: "FAQ",
    h1: "Questions we are asked before a campaign.",
    lead: "Short answers, consistent with the terms. If your question is really a brief, use the form and attach the detail there.",
    sections: [
      {
        type: "prose",
        h2: "Start here if you are comparing agencies",
        paragraphs: [
          "Ask every provider the same four things. What number is on the invoice: posts, clips, or a rank? Whose accounts are used? What happens when a platform removes posts? Which languages can the captions be in? Our answers are on this page and in the [terms](https://masspost.store/nutzungsbedingungen).",
        ],
      },
    ],
    faqs: [
      { q: "What does MediaMass sell?", a: "Mass posting on TikTok and Instagram at published volumes, plus quoted charting campaigns and quoted clipping campaigns on TikTok, Reels and Shorts." },
      { q: "What is the largest TikTok package?", a: "1,000,000 posts at $11,999. The top of the range described in the terms is up to 250,000 videos a day, depending on package. A million-post package is not the same thing as a one-day delivery." },
      { q: "What is the largest Instagram package?", a: "250,000 reels at €6,500, which is the published €0.026 per reel rate. Custom volumes above 125,000 can be requested from that rate." },
      { q: "How long does deployment take?", a: "Most campaigns are fully deployed within 24–72 hours after the video is received and the scope is agreed." },
      { q: "Do you guarantee virality or a chart place?", a: "No. We agree a distribution. Rank, views and streams are not guaranteed. The terms say this explicitly." },
      { q: "Do you need access to my accounts?", a: "No. Campaigns run on the MediaMass network. Never send a password." },
      { q: "What are clipping campaigns?", a: "Short clips cut from a longer asset and posted across TikTok, Reels and Shorts by creators and clippers. They are quoted, not listed as a fixed package." },
      { q: "Who can become a client?", a: "Artists, labels, managers, brands and creators who hold the rights to the content. We work worldwide. We refuse content that is illegal or that you do not have the rights to post." },
      { q: "Which languages do you work in?", a: "The website is in English, German, Spanish, French, Portuguese, Italian, Turkish, Arabic, Russian, Polish, Dutch, Japanese, Korean, Chinese, Hindi and Indonesian. Inquiries in other languages are still read." },
      { q: "How do I start?", a: "Use [contact](page:contact), email info@masspost.store, or message Telegram @sennaook. Name the service, the asset and the date." },
    ],
  },
  about: {
    kind: "about",
    short: "About",
    title: "About MediaMass – Campaigns Worldwide",
    description: "MediaMass runs mass posting, charting and clipping campaigns worldwide. What the company states it does, and how to start.",
    kicker: "About",
    h1: "An international distribution company for short-form work.",
    lead: "MediaMass posts video at stated volumes on TikTok and Instagram, scopes charting around music releases, and runs clipping campaigns on TikTok, Reels and Shorts. Clients are not limited to one country.",
    sections: [
      {
        type: "prose",
        h2: "What the company is built to do",
        paragraphs: [
          "MediaMass started from a practical observation: a recording can travel further on short-form video in a few days than it does through a long traditional press cycle. The company runs distribution on a network it describes as more than 250,000 TikTok accounts, plus Instagram Reels distribution, and it now also takes clipping briefs.",
          "The public facts are the ones on this site. Up to 250,000 videos a day, depending on package. Deployment, for most campaigns, within 24–72 hours of an agreed scope. Support is offered around the clock. Prices for mass posting are published. Charting and clipping are quoted. The terms are governed by the laws of the Federal Republic of Germany. A street address is not published here, and this page will not invent one.",
        ],
      },
      {
        type: "prose",
        h2: "How the work is run",
        paragraphs: [
          "Posts are spread across the campaign window, with timing variation, rather than dumped in one instant. Content is reviewed before a campaign is deployed. The client's own accounts are not required, and should not be handed over.",
          "The network is maintained as an ongoing operation: accounts are refreshed and added so the network stays usable. That is a description of the service, not a performance statistic. We do not publish client names, logos or results on this site unless they are added, with permission, to the proof file that currently stays off.",
        ],
      },
      {
        type: "prose",
        h2: "Worldwide, in the languages clients use",
        paragraphs: [
          "There is one operation, not a doorway page per country. The site is written in 16 languages so an artist in São Paulo, a label in Seoul and a manager in Berlin can read the same offer in their own language. The offer does not change by city. The caption on the video should.",
          "If you are comparing this page with an older version of the site: country URLs now redirect to the language that matches them. Argentina's old English URL is now the Arabic site, because that path is the Arabic language folder. Spanish, including for Argentina, is at the Spanish site.",
        ],
      },
    ],
    faqs: [
      { q: "Are you a label?", a: "No. We do not take your master as part of a standard package. We distribute and, when briefed, clip and plan a release campaign." },
      { q: "Where are you based?", a: "The terms specify German law and the company's registered office as the place of jurisdiction for commercial clients. A public street address is not printed on this website." },
      { q: "How do we reach you?", a: "info@masspost.store, Telegram @sennaook, or the [contact form](page:contact)." },
    ],
  },
  guides: {
    kind: "article",
    short: "Guides",
    title: "Guides to Mass Posting & Clipping | MediaMass",
    description: "Practical guides: what mass posting is, how music charting briefs work, and how clipping campaigns are scoped. Written by MediaMass.",
    kicker: "Guides",
    h1: "Read this before you buy a volume.",
    lead: "Three guides. They explain the vocabulary, the brief, and the difference between a post count and a result. They are not a ranking of other companies.",
    sections: [
      {
        type: "cards",
        h2: "The three guides",
        cards: [
          { title: "What mass posting is", text: "A definition you can use when a pitch is vague: posts versus views, your account versus a network, and what to send.", href: "guideMass", label: "Read the guide" },
          { title: "How charting briefs work", text: "Which chart you mean, what a sound page is for, and why a rank cannot be a line item.", href: "guideCharting", label: "Read the guide" },
          { title: "How clipping campaigns work", text: "Many short cuts across TikTok, Reels and Shorts, and the questions a quote should answer.", href: "guideClipping", label: "Read the guide" },
        ],
      },
      {
        type: "prose",
        h2: "Why these pages exist",
        paragraphs: [
          "Most of the confusion in this market comes from one swap: a buyer thinks they purchased an outcome, and the seller delivered a quantity of posts. These guides keep the two ideas apart. When you are ready to buy the quantity, or to ask for a quote, the service pages and the [price list](page:pricing) are the next step.",
        ],
      },
    ],
    faqs: [
      { q: "Are the guides independent reviews?", a: "No. They are written by MediaMass, about the services MediaMass sells, so you can brief us without guessing." },
    ],
  },
  guideMass: {
    kind: "article",
    short: "What is mass posting?",
    title: "What Is Mass Posting? Guide (2026) | MediaMass",
    description: "A plain guide to mass posting: what it is, what a package counts, what to prepare, and what no serious provider guarantees.",
    kicker: "Guide",
    h1: "What mass posting is, in plain language.",
    lead: "Mass posting means one video is published across many accounts. The thing you can buy is the number of posts. Everything else is a consequence, not a SKU.",
    sections: [
      {
        type: "prose",
        h2: "A definition that survives a sales call",
        paragraphs: [
          "If you post a video yourself, it exists once, on your account. Mass posting publishes that video many times, on a network of accounts operated for this purpose. MediaMass sells the repetitions as packages: 1,000 up to 1,000,000 on TikTok, 1,000 up to 250,000 on Instagram.",
          "People confuse this with buying views, buying followers, or “going viral”. Those are different sentences. A view is a play. A follower is a subscription to an account. A viral moment is a pattern other people create after they see something. A post is a post. When you read a proposal, underline the noun.",
        ],
      },
      {
        type: "prose",
        h2: "What happens after you send a file",
        paragraphs: [
          "You send the video, the caption, the hashtags and the package. MediaMass confirms the scope. We do not log in as you. The posts are then published across the network over a window that, for most campaigns, is 24–72 hours after that confirmation. They are staggered. A single blast in the same second is not the design.",
          "Higher tiers add operational help: a dedicated manager from 30,000 posts, custom captions from 125,000, and on the top rungs a unique-video guarantee and priority scheduling. Those phrases are inclusions on the [price list](page:pricing). They are not nicknames for a view count.",
        ],
      },
      {
        type: "prose",
        h2: "Why music talks about mass posting so often",
        paragraphs: [
          "A song on TikTok is also a sound. When many videos use one sound, that sound's page becomes a place where new listeners can start. Some of those people open a streaming service. Some do not. Streaming services have their own charts, and they do not hand the ranking to the company that posted the videos.",
          "That chain — posts, then a sound page, then maybe streams — is why labels buy distribution in a release week. It is also why a honest company will not sell the last step as if it were the first. If the conversation is really about the release week, use the [charting](page:charting) brief. If you simply want the video repeated, use [mass posting](page:massPosting).",
        ],
      },
      {
        type: "prose",
        h2: "What to prepare",
        paragraphs: [
          "A vertical video that makes sense in the first seconds, with and without sound. A caption in the audience's language. Hashtags you actually want. The date. Proof you can show, if asked, that you control the music and the picture. A decision about TikTok, Instagram, or both.",
          "Do not send your account password. Do not send a file you found on someone else's page. Do not expect the 1,000-post test to behave like the 250,000-post rung. The test is there so you can look at the edit before you repeat it more widely.",
        ],
      },
      {
        type: "prose",
        h2: "Questions worth asking anyone",
        paragraphs: [
          "Is the number posts or views? Which platforms? Will you touch my accounts? What do you do if the platform removes a share of the posts? Can the caption be in my language? Is a rank included? You should be able to get a yes, a no, or a number. “We will see” is not a deliverable.",
          "MediaMass's answers are: posts; TikTok and Instagram on this ladder; no, we do not touch your accounts; removals are a platform risk named in the terms; yes, send the caption; no, a rank is not included.",
        ],
      },
    ],
    faqs: [
      { q: "Is mass posting allowed by the platforms?", a: "Platforms change their rules and enforce them unevenly. Our terms say we operate within platform APIs and guidelines, and that accounts can be limited or removed without notice. Read that section before you book." },
      { q: "Is this the same as clipping?", a: "No. Clipping makes many different short videos. Mass posting repeats one. Both can be in a campaign. They are priced differently." },
      { q: "Where is the German explanation of the old blog post?", a: "The older German articles now redirect to the German version of this guide: [Was ist Mass Posting?](https://masspost.store/de/ratgeber/was-ist-mass-posting/)." },
    ],
  },
  guideCharting: {
    kind: "article",
    short: "How charting works",
    title: "How Music Charting Campaigns Work | MediaMass",
    description: "How short-form distribution is used around a music release, which chart you should name, and why a rank is not for sale.",
    kicker: "Guide",
    h1: "How a music charting campaign actually works.",
    lead: "Charting, in this market, means planning short-form distribution around a release. It does not mean a contractor types your song into a chart.",
    sections: [
      {
        type: "prose",
        h2: "Name the chart before you name the budget",
        paragraphs: [
          "“Chart” can mean a Spotify country chart, a Spotify viral list, an Apple Music chart, a TikTok sound trend, a genre chart on a dance store, or a radio chart. The inputs are different. A proposal that says “charting” and does not name the list is a mood, not a plan.",
          "Write the list down. Then write the country. Then write the date the recording is available there. A campaign aimed at the Spanish-speaking audience with English captions and no release date is not ready to quote.",
        ],
      },
      {
        type: "prose",
        h2: "Where short-form fits",
        paragraphs: [
          "On TikTok, a recording can be attached to videos as a sound. More videos using that sound make the sound easier to find and easier for other people to reuse. Instagram Reels has its own audio attachment. YouTube Shorts is a third surface. None of these is Spotify. They are where many people hear a song before they search for it.",
          "Streaming charts respond to listening: plays, saves, repeats, and the other signals that service uses. An agency can try to put the song in front of more people. The service decides whether that listening adds up to a chart row. MediaMass will plan and post. MediaMass will not pretend to operate the chart.",
        ],
      },
      {
        type: "prose",
        h2: "A brief that can be quoted",
        paragraphs: [
          "Include the artist and title, the streaming URLs, the sound URL if it exists, the vertical assets you have, the languages, the countries you care about, and the week. Say whether you want one hero video mass-posted, a [clipping](page:clippingMusic) set, or both.",
          "Agree what will be reported. Sensible items: posts published, platforms, start and end, and the caption language. A report can also include public figures you both can see, such as a sound page, but those figures are observations, not a target we owe you unless the quote says so. Our standard terms do not set a reach target.",
        ],
      },
      {
        type: "prose",
        h2: "Timing",
        paragraphs: [
          "The deployment window of 24–72 hours is real, and it is also too short to invent a strategy. The sound has to exist. The edit has to be approved. The caption has to be in the right language. Do that work in the days before release. Use the 24–72 hours for posting, not for discovering that the mix is the wrong file.",
          "If the record is already out and you are trying to restart attention, say that. A late campaign is honest. A late campaign described as a launch is not.",
        ],
      },
      {
        type: "prose",
        h2: "Red flags",
        paragraphs: [
          "A guaranteed chart place. A guaranteed stream count. A request for your Spotify password or your artist-account login. A refusal to say whether the number in the quote is posts or views. A single price that claims to include “all platforms, all countries, all charts”.",
          "You can compare that list with what we publish. Fixed prices are only the mass-posting ladders. Charting is quoted. Passwords are not requested. Ranks are not for sale. The service page is [charting](page:charting).",
        ],
      },
    ],
    faqs: [
      { q: "Does Spotify pay attention to TikTok?", a: "Listeners move between apps, and streaming services talk publicly about culture on short-form video. That is not the same as a switch an agency can flip. Treat any stronger claim as a sales line and ask for the deliverable underneath it." },
      { q: "Can a campaign target one country?", a: "Yes. Name it so the language and the references are right. The posts are still short-form distribution, not a purchase of that country's chart." },
      { q: "Should I buy mass posting as well?", a: "When you have a hero edit you want repeated, yes. When you only have raw footage, start with clipping and add a mass-posting rung after a hero edit exists." },
    ],
  },
  guideClipping: {
    kind: "article",
    short: "How clipping works",
    title: "How Clipping Campaigns Work (2026) | MediaMass",
    description: "How clipping campaigns use short clips on TikTok, Reels and Shorts, how they differ from mass posting, and how to brief MediaMass.",
    kicker: "Guide",
    h1: "How a clipping campaign works.",
    lead: "Clipping means many short videos, cut from something longer, posted across TikTok, Reels and YouTube Shorts. The people posting them are creators and clippers. The buyer is paying for that run of clips.",
    sections: [
      {
        type: "prose",
        h2: "The shape of the work",
        paragraphs: [
          "You start with a source. A song with a video. A podcast. A live set. A product film. An interview. Someone cuts the moments that can hold a viewer for a few seconds. Those cuts are posted as native short videos, not as one identical file repeated.",
          "That last point is the line between clipping and [mass posting](page:guideMass). Mass posting is the identical file, many times, on a network, sold by post count. Clipping is a set of different cuts. MediaMass sells both. They should not be blurred in a proposal, including ours.",
        ],
      },
      {
        type: "prose",
        h2: "Where the clips go",
        paragraphs: [
          "TikTok, Instagram Reels and YouTube Shorts are the three surfaces we mean when we say clipping. A quote should name which of them are included. Adding a platform after the quote is a change of scope, not a free extra.",
          "For music, the official sound is the point of connection between the clips. Require it. Send the link. A caption can name the artist and the title in the audience's language. A clip that uses the wrong audio may be watchable and still fail the only reason you booked the campaign.",
        ],
      },
      {
        type: "prose",
        h2: "What to decide before you ask for a price",
        paragraphs: [
          "How many clips, even as a range. Which platforms. Which languages. Whether you will approve a brief before posting. What must not be said or shown. Whether MediaMass is also cutting the footage or only distributing cuts you supply. The dates.",
          "If you cannot answer the cutting question, say “we have a long file and no cuts yet”. That is a normal brief. It is a different price from “here are 40 finished clips, post them”.",
        ],
      },
      {
        type: "prose",
        h2: "What a serious quote includes",
        paragraphs: [
          "The source asset. The platforms. The language or languages. The approximate number of clips. The start and end. What you will receive afterwards: at least a list of what was posted. The price. What is not included.",
          "A quote that leads with a view total and never mentions the number of clips is selling the outcome and hiding the work. You can ask for outcomes to be discussed. You should still know the work. MediaMass will not put a view guarantee in a standard quote. If a specific reporting figure is negotiated, it will be written in that quote, not assumed from this page.",
        ],
      },
      {
        type: "prose",
        h2: "Rights",
        paragraphs: [
          "Clipping moves fast, and it moves other people's faces, voices and songs. You need the right to cut and repost the footage and the audio. A guest on a podcast, a uncleared sample, a festival shot you do not control: flag it. We would rather delay a campaign than post a clip you cannot defend.",
          "When the brief is ready, send it through [contact](page:contact). The music-specific version of this service is [music clipping](page:clippingMusic). The general version is [clipping campaigns](page:clipping).",
        ],
      },
    ],
    faqs: [
      { q: "Is a clipper the same as a bot?", a: "In the way this service is sold, clippers and creators post short clips on TikTok, Reels and Shorts. That is a different product from the mass-posting network, which repeats one supplied video. Neither product is a guarantee of views." },
      { q: "Can I supply my own edits?", a: "Yes. Say so. The quote then covers distribution of your edits rather than cutting." },
      { q: "Do you publish clipping prices?", a: "No. The only public prices are the TikTok and Instagram mass-posting ladders. Clipping is quoted from the brief." },
    ],
  },
  thanks: {
    kind: "thanks",
    short: "Sent",
    title: "Inquiry sent | MediaMass",
    description: "Your inquiry was sent to MediaMass. We reply by email.",
    kicker: "Sent",
    h1: "The inquiry is in.",
    lead: "Thank you. It was sent to info@masspost.store. If the brief was short, you can reply to the confirmation with the file link, the date and the language of the caption.",
    faqs: [],
  },
};

export default { ui, pages };
