const ui = {
  home: "Ana sayfa",
  services: "Hizmetler",
  language: "Dil",
  menu: "Menü",
  primaryNav: "Ana menü",
  cta: "Kampanya talep edin",
  breadcrumb: "Konum",
  footerBlurb: "TikTok, Instagram Reels ve YouTube Shorts için toplu paylaşım, charting ve klip kampanyaları. Dünya çapında.",
  company: "Şirket",
  legal: "Yasal",
  privacy: "Gizlilik politikası",
  terms: "Hizmet koşulları",
  rights: "Tüm hakları saklıdır.",
  legalNote: "Gizlilik politikası ve koşullar İngilizce yayımlanır.",
  name: "Ad",
  email: "E-posta",
  service: "Hizmet",
  serviceEmpty: "Bir hizmet seçin",
  message: "Neyi bilmeliyiz?",
  messageHint: "Çıkış veya video bağlantısı, platformlar, hacim veya bütçe ve zamanlama.",
  submit: "Talebi gönderin",
  formNote: "Form [info@masspost.store](mailto:info@masspost.store) adresine iletilir. Doğrudan yazabilir veya [Telegram](https://t.me/sennaook) üzerinden mesaj gönderebilirsiniz.",
  packageLabel: "Paket (isteğe bağlı)",
  packageEmpty: "Henüz paket yok — öneri istiyorum",
  tiktokGroup: "TikTok videoları",
  instagramGroup: "Instagram Reels",
  emailLabel: "E-posta",
  qrAlt: "@sennaook için Telegram QR kodu",
  servicesList: [
    { value: "tiktok_mass_posting", label: "TikTok toplu paylaşım" },
    { value: "instagram_mass_posting", label: "Instagram toplu paylaşım" },
    { value: "charting", label: "Charting kampanyası" },
    { value: "music_promotion", label: "Müzik tanıtımı" },
    { value: "clipping", label: "Klip kampanyası" },
    { value: "other", label: "Başka bir konu" },
  ],
  features: {
    dist: "Toplu dağıtım",
    accounts: "TikTok ağ hesapları",
    igAccounts: "Instagram ağ hesapları",
    always: "7/24 paylaşım",
    analytics: "Temel analiz",
    priority: "Öncelikli destek",
    hashtags: "Özel hashtagler",
    manager: "Atanmış yönetici",
    vip: "VIP destek",
    captions: "Özel açıklamalar",
    schedule: "Öncelikli planlama",
    unique: "Benzersiz video garantisi",
  },
  popular: "Popüler",
  best: "En avantajlı",
  perUnit: "reel",
  requestPackage: "Bunu talep edin",
  videos: "video",
  reels: "reel",
  tiktokHeading: "TikTok toplu paylaşım",
  tiktokNote: "Fiyatlar, yayımlandığı gibi ABD dolarıdır. Rakam yayımlanan video sayısıdır; izlenme sayısı değildir.",
  igHeading: "Instagram Reels",
  igNote: "Fiyatlar, yayımlandığı gibi avrodur. 125,000 reelin üzerinde yayımlanan birim fiyat reel başına €0.026'dır.",
  quoteBandTitle: "Charting ve klipler teklifle",
  quoteBandBody: "Charting ve klip kampanyaları için herkese açık bir fiyat listesi yoktur. Kapsam; çıkışa, kesitlere, platformlara ve tarihe bağlıdır. Kısa bir talep gönderin, teklifle yanıt verelim.",
  faqTitle: "Sorular",
  related: "İlgili",
  processTitle: "Bir kampanya nasıl başlar",
  processIntro: "Aynı dört adım toplu paylaşım, charting ve klip kampanyaları için geçerlidir. Kapsam netleşmeden hiçbir şey başlamaz.",
  steps: [
    { title: "Talebi gönderin", text: "Formu, e-postayı veya Telegram'ı kullanın. Dosyayı veya bağlantıyı, platformları ve bir paketi ekleyin; ya da teklif istediğinizi yazın." },
    { title: "Kapsamı netleştirin", text: "Neyin, nerede ve hangi hacimde yayımlanacağını doğrularız. Kendi hesaplarınızın giriş bilgisini istemeyiz." },
    { title: "Yayına alın", text: "Çoğu kampanya, video geldikten ve kapsam netleştikten sonra 24–72 saat içinde tamamen yayındadır." },
    { title: "Kararlaştırılanı bildirin", text: "Talepte, hangi rakamların size dönmesini istediğinizi söyleyin. Liste sırası veya izlenme toplamı sözü vermeyiz." },
  ],
  inquiryTitle: "Talep başlatın",
  inquiryLead: "Kısa bir talep yeter. Ad, e-posta, hizmet ve yayımlanmasını istediğiniz şey.",
  contactAsideTitle: "MediaMass ile konuşun",
  contactAside: "Talepler formdan, e-postadan ve Telegram'dan okunur. Hangi hizmeti istediğinizi ve biliyorsanız hangi paketi yazın.",
  homeBandTitle: "Yayımlanmış fiyat ya da teklif",
  homeBandBody: "TikTok ve Instagram toplu paylaşımın herkese açık bir fiyat listesi vardır. Charting ve klip kampanyaları çıkışa göre kapsamlanır.",
  proofTitle: "Seçilen işler",
  backHome: "Ana sayfaya dönün",
  skip: "İçeriğe geçin",
  notFoundTitle: "Bu sayfa bu sitede yok",
  notFoundBody: "Adres değişmiş olabilir. Kendi dilinizdeki ana sayfayı kullanın ya da doğrudan iletişime geçin.",
};

const pages = {
  home: {
    kind: "home",
    short: "Ana sayfa",
    title: "Toplu paylaşım, charting ve klipler | MediaMass",
    description: "TikTok, Reels ve Shorts için dünya çapında toplu paylaşım, charting ve klip kampanyaları. Yayımlanmış fiyat veya teklif. MediaMass.",
    kicker: "MediaMass · Dünya çapında",
    h1: "Daha geniş kitleye ulaşması gereken işler için toplu paylaşım, charting ve klipler.",
    lead: "MediaMass, kısa videoyu TikTok ve Instagram'daki geniş bir hesap ağında yayımlar. Buna toplu paylaşım denir (İngilizcede mass posting). Bir müzik çıkışının etrafında charting kampanyaları kurar ve TikTok, Reels ile Shorts'ta klip kampanyaları (clipping) yürütür.",
    facts: [
      { value: "250,000", label: "yayımlanan aralığın tepesinde, günde video" },
      { value: "24–72 h", label: "video ve kapsam netleştikten sonraki tipik süre" },
      { value: "2 liste", label: "açık fiyat: TikTok dolar, Reels avro" },
      { value: "Dünya çapında", label: "her dilde talep kabul edilir" },
    ],
    sections: [
      {
        type: "cards",
        h2: "Üç hizmet, tek talep",
        intro: "Elinizdeki malzemeye uyan işi seçin. Emin değilseniz talepte söyleyin, birini önerelim.",
        cards: [
          { title: "Toplu paylaşım", text: "Videonuz, TikTok veya Instagram ağında birçok kez yayımlanır. Bir gönderi sayısı satın alırsınız. Paketler 1,000'den başlar ve TikTok'ta 1,000,000'e kadar çıkar.", href: "massPosting", label: "Toplu paylaşım" },
          { title: "Charting", text: "Çıkışın yönlendirdiği bir kampanya. Dağıtım, ses ve dikkat istediğiniz hafta etrafında planlanır. Liste sırası talebin bir kalemi değildir.", href: "charting", label: "Charting" },
          { title: "Klipler", text: "Daha uzun bir işin kısa kesitleri; TikTok, Reels ve Shorts'ta yayımlanır. Dağıtımı içerik üreticileri ve klip hazırlayanlar yapar. Fiyat tekliftir.", href: "clipping", label: "Klip kampanyaları" },
        ],
      },
      {
        type: "prose",
        h2: "Fiyatın gerçekte satın aldığı şey",
        paragraphs: [
          "Bir toplu paylaşım paketi bir gönderi sayısı yazar. Bu sayı teslimattır: videonun kaç kez yayımlandığı. İzlenme, takipçi, dinlenme veya bir listedeki yer sözü değildir.",
          "Koşullar aynı şeyi hukuki dille söyler: MediaMass belirli bir erişim veya etkileşim oranı garanti etmez. Platformlar kuralları değiştirebilir, paylaşımı sınırlayabilir veya gönderileri kaldırabilir. Bir talep yürütülemiyorsa size söyleriz.",
          "Kişisel veya plak şirketi hesaplarınızın girişini de almayız. Kampanyalar MediaMass ağında yürür. Profiller sizde kalır.",
        ],
      },
      {
        type: "prose",
        h2: "İşi kim gönderir",
        paragraphs: [
          "Elinde video, ses veya kliplere bölünebilecek daha uzun bir iş olan sanatçılar, plak şirketleri, menajerler, markalar ve içerik üreticileri. Yayımladığımız her şeyin, müzik dahil, hakları sizde olmalıdır. Haklar net değilse başlamadan söyleyin.",
          "Kitle herhangi bir yerde olabilir. Bu site 16 dilde yayımlanır; talep, çalıştığınız dilde okunabilsin diye. Açıklama metinleri ulaşmak istediğiniz kişilerin dilinde olmalıdır. Kitle Türkçe konuşuyorsa açıklama Türkçe yazılmalıdır. Bu metni dosyayla birlikte gönderin. Göndermezseniz hangi dili kullanacağımızı söyleyin.",
        ],
        bullets: [
          "Tekrarlanmasını istediğiniz bir video: [toplu paylaşım](page:massPosting) ile başlayın.",
          "Önemsediğiniz bir parça ve bir hafta: [charting](page:charting) veya [müzik tanıtımı](page:music) ile başlayın.",
          "Birçok kısa klibe dönüşmesi gereken uzun bir malzeme: [klip kampanyaları](page:clipping) ile başlayın.",
        ],
      },
    ],
    faqs: [
      { q: "Toplu paylaşım nedir?", a: "Toplu paylaşım, aynı videonun sizin hesabınızda bir kez değil, birçok hesapta yayımlanmasıdır. MediaMass bunu TikTok veya Instagram'da bir gönderi sayısı olarak satar. Liste 1,000 gönderiden başlar." },
      { q: "Liste sırası garanti ediyor musunuz?", a: "Hayır. Bir charting kampanyası, bir çıkışı sizin seçtiğiniz aralıkta insanların önüne koymak için kurulur. Dinlenme, izlenme ve liste yeri müziğe, kurgunun kendisine ve platformlara bağlıdır. Kararlaştırılan dağıtımı garanti ederiz, sırayı değil." },
      { q: "Bir kampanya ne kadar çabuk başlar?", a: "Çoğu kampanya, video elimize geçtikten ve kapsam netleştikten sonra 24–72 saat içinde tamamen yayındadır." },
      { q: "İngilizce dışında bir dilde yazabilir miyim?", a: "Evet. Formu herhangi bir dilde kullanın veya sitenin dilini değiştirin. Talep aynı kutuya ulaşır: info@masspost.store." },
    ],
  },
  massPosting: {
    kind: "service",
    short: "Toplu paylaşım",
    title: "Toplu paylaşım hizmeti (2026) | MediaMass",
    description: "TikTok ve Instagram'da toplu paylaşım. Videonuz, belirtilen hacimde, genellikle 24–72 saat içinde. Fiyatlara bakın.",
    kicker: "Hizmet · Toplu paylaşım",
    h1: "TikTok ve Instagram'da toplu paylaşım.",
    lead: "Toplu paylaşım, belirtilen hacimde dağıtımdır. Bir video gönderirsiniz. MediaMass bu videoyu, seçtiğiniz paketteki sayı kadar hesap ağında yayımlar.",
    sections: [
      {
        type: "prose",
        h2: "Ne satın alıyorsunuz",
        paragraphs: [
          "Paket numarası bir gönderi sayısıdır. 30,000'lik bir TikTok paketi, videonuzun 30,000 kez yayımlanması demektir; 30,000 garantili izlenme değil. Gönderiler tek bir saniyede değil, teslimat aralığına yayılır. Dosya ve kapsam netleştikten sonraki alışılmış aralık 24–72 saattir.",
          "TikTok paketleri 1,000 videoda $79'dan 1,000,000 videoda $11,999'a kadar gider. Instagram Reels, 1,000 reelde €139'dan 250,000 reelde €6,500'e kadar gider. Her basamağın ne eklediği dahil tam liste [fiyatlar](page:pricing) sayfasındadır.",
          "30,000 gönderiden itibaren özel hashtagler ve atanmış bir yönetici dahildir. TikTok'ta 125,000'den itibaren özel açıklamalar dahildir. Her basamakta kendi açıklamanızı yine gönderebilirsiniz. Kitle Türkçe konuşuyorsa açıklamayı Türkçe gönderin.",
        ],
      },
      {
        type: "prose",
        h2: "TikTok ve Instagram farklı işlerdir",
        paragraphs: [
          "[TikTok toplu paylaşım](page:tiktok) ABD doları ile fiyatlanır ve bir milyona kadar çıkan daha geniş hacim merdivenidir. [Instagram Reels](page:instagram) avro ile fiyatlanır, 250,000 reele kadar çıkar ve 125,000'den itibaren yayımlanan birim fiyat reel başına €0.026'dır.",
          "Ses ve öneri akışı asıl nokta ise TikTok'u kullanın. Video bir Reel olarak da duracaksa Instagram'ı kullanın. Birçok çıkış ikisini birden yapar. Talepte söyleyin, iki paketi birlikte teklifleyelim.",
        ],
      },
      {
        type: "prose",
        h2: "Toplu paylaşım ne değildir",
        paragraphs: [
          "Bir klip kampanyası değildir. Klipler daha uzun bir malzemeyi birçok farklı kısa kesite böler ve bu kesitleri TikTok, Reels ve Shorts'ta yayımlar. Toplu paylaşım, teslim ettiğiniz bir videoyu tekrarlar. İkisine birden ihtiyacınız varsa [klip kampanyalarını](page:clipping) okuyun ve hangi malzemenin hangisi olduğunu söyleyin.",
          "Bir sesin trend olacağı veya bir parçanın listeye gireceği sözü de değildir. Bu sonuçlar [charting](page:charting) altında konuşulur. Toplu paylaşım faturası gönderileri kapsar.",
        ],
        bullets: [
          "Video ve sesin haklarına sahip olmalı veya bu hakları kontrol etmelisiniz.",
          "Kendi TikTok veya Instagram şifrenize ihtiyacımız yoktur.",
          "Platformlar gönderi kaldırabilir veya teslimatı sınırlayabilir. Bu sınır koşullarımızdadır.",
          "Yasa dışı, kötüye kullanan veya hak ihlali içeren içerik reddedilir.",
        ],
      },
      {
        type: "prose",
        h2: "Hacim nasıl seçilir",
        paragraphs: [
          "Bu tür bir dağıtımı hiç çalıştırmadıysanız ve kurgunun nasıl gezdiğini görmek istiyorsanız daha küçük başlayın. 1,000 ve 5,000 deneme boyutlarıdır. Tekrarlanmasını istediğiniz kurgu netleşince yukarı çıkın.",
          "30,000 her iki merdivende Popüler olarak işaretlidir, çünkü atanmış yönetici ve özel hashtag ekleyen ilk basamaktır. TikTok'ta 250,000 ve Instagram'da 125,000, yayımlanan listede En avantajlı olarak işaretlidir. Videonun ilk üç saniyesi zayıfsa daha büyük hacim kendiliğinden daha iyi değildir. En üst basamağı almadan önce kurgusunu düzeltin.",
        ],
      },
    ],
    faqs: [
      { q: "Video benim hesabımda mı yayımlanır?", a: "Hayır. Gönderiler MediaMass ağında çıkar. Kendi hesaplarınız sizde kalır. Şifrelerini istemeyiz." },
      { q: "Kendi dilimde yayımlayabilir misiniz?", a: "Evet. Açıklamayı, hashtagleri ve ekrandaki metni gönderin. Gönderdiğinizi kullanırız. Kitle Türkçe ise açıklama Türkçe olmalıdır. Açıklamanın yazılmasını istiyorsanız söyleyin: özel açıklamalar TikTok 125,000 basamağından ve Instagram 125,000 basamağından itibaren dahildir." },
      { q: "Tüm gönderiler aynı anda mı çıkar?", a: "Hayır. Teslimat kampanya aralığına yayılır; genellikle dosya elimizde olduktan ve kapsam netleştikten sonra 24–72 saat." },
      { q: "Ne göndermeliyim?", a: "Video dosyası veya bir bağlantı, açıklama, hashtagler, istediğiniz paket ve önemsediğiniz tarih. İlk yanıt için özel bir bağlantı yeter." },
    ],
  },
  tiktok: {
    kind: "service",
    short: "TikTok toplu paylaşım",
    title: "TikTok toplu paylaşım (2026) | MediaMass",
    description: "TikTok'ta 1,000 ile 1,000,000 paylaşım arasında toplu paylaşım. Dolar fiyatları, her basamağın içeriği ve talep nasıl yazılır.",
    kicker: "Hizmet · TikTok",
    h1: "TikTok toplu paylaşım, 1,000'den 1,000,000 gönderiye.",
    lead: "Bir TikTok toplu paylaşım kampanyası videonuzu MediaMass TikTok ağında yayımlar. Gönderi sayısını siz seçersiniz. Yayımlanan liste $79 ile $11,999 arasındadır.",
    sections: [
      {
        type: "prose",
        h2: "Yayımlanan merdiven",
        paragraphs: [
          "1,000 gönderi $79'dır ve toplu dağıtım, TikTok ağ hesapları, 7/24 paylaşım ve temel analiz içerir. 5,000 $199, 15,000 $399'dır; ikisi de öncelikli destek ekler. 30,000 $749'dır, Popüler olarak işaretlidir ve özel hashtagler ile atanmış bir yönetici ekler. 60,000 $1,299'dır, aynı içeriklerle.",
          "125,000 $2,199'dır ve VIP destek ile özel açıklamalar ekler. 250,000 $3,999'dır, En avantajlı olarak işaretlidir ve öncelikli planlama ile benzersiz video garantisi ekler. 500,000 $6,999'dır. 1,000,000 $11,999'dır. 250,000 ile aynı içerikler bu iki üst basamak için de geçerlidir. Birlikte görün: [fiyatlar](page:pricing).",
        ],
      },
      {
        type: "prose",
        h2: "TikTok için ne hazırlanmalı",
        paragraphs: [
          "Dikey bir video gönderin. İlk saniyeler açıklama olmadan anlaşılmalıdır, çünkü birçok kişi önce sessiz, sonra sesle izler. Kampanya bir parça içinse resmi sesin kullanılması gerekip gerekmediğini söyleyin ve ses bağlantısını gönderin. Ses bağlantısı henüz yoksa bunu da söyleyin.",
          "Açıklamayı stüdyonun dilinde değil, kitlenin dilinde yazın. Almanya'ya yönelik Almanca bir rap parça, bu bilinçli bir tercih değilse yalnızca İngilizce açıklamayla çıkmamalıdır. Kitle Türkçe ise açıklama Türkçe olmalıdır. Hashtagleri talebe koyun. 30,000 gönderiden itibaren özel hashtagler paketin parçasıdır; altında hashtagleri siz gönderin.",
          "Gönderilerin hangi gün dolaşımda olması gerektiğini söyleyin. Çoğu kampanya, kapsam netleştikten sonra 24–72 saat içinde tamamen yayındadır. Streaming platformlarındaki yükleme tarihi sabitse o tarihten geriye sayın ve çıkış sabahında değil, haftadan önce bize yazın.",
        ],
      },
      {
        type: "prose",
        h2: "Charting ve kliplerin yanında durduğu yer",
        paragraphs: [
          "TikTok toplu paylaşım hacim ürünüdür. [Charting](page:charting) çıkış ürünüdür: aynı tür dağıtım, bir ses ve bir hafta etrafında planlanır ve tek bir basamaktan seçilmek yerine tekliflenir. [Klip kampanyaları](page:clipping) başka bir iş biçimidir: bir dosyanın tekrarı değil, YouTube Shorts dahil birçok kısa kesit.",
          "Elinizde yalnızca bitmiş bir TikTok videosu varsa bu merdivenden bir basamak alın. Bir parçanız ve bir yığın ham görüntünüz varsa klip veya birleşik bir talep isteyin. Birini diğerinin yerine sessizce koymayız.",
        ],
      },
    ],
    faqs: [
      { q: "Fiyatlar dolar cinsinden mi?", a: "Evet. TikTok paketleri ABD doları ile listelenir; 1,000 gönderi $79, 1,000,000 gönderi $11,999. Instagram ayrı, avro cinsinden bir listedir." },
      { q: "250,000 gönderi, 250,000 izlenme demek midir?", a: "Hayır. 250,000 gönderi demektir. İzlenme videoya ve TikTok'a bağlıdır. Bu merdivende izlenme sayısı satmayız." },
      { q: "Hangi basamak yönetici içerir?", a: "Atanmış yönetici 30,000 gönderiden itibaren dahildir. VIP destek 125,000'de başlar." },
      { q: "Reel de yayımlanabilir mi?", a: "Evet, ayrı bir [Instagram paketi](page:instagram) olarak. Zamanlar örtüşsün diye ikisini aynı talepte belirtin." },
    ],
  },
  instagram: {
    kind: "service",
    short: "Instagram Reels",
    title: "Instagram Reels toplu paylaşım | MediaMass",
    description: "Instagram Reels'te 1,000 ile 250,000 reel arasında toplu paylaşım. Avro fiyatları, dahil olanlar ve kampanya talebi.",
    kicker: "Hizmet · Instagram",
    h1: "Instagram Reels toplu paylaşım, fiyatlar avro cinsinden.",
    lead: "Instagram merdiveni videonuzu MediaMass Instagram ağında Reels olarak yayımlar. Hacimler 1,000 ile 250,000 reel arasındadır. Fiyatlar €139 ile €6,500 arasındadır.",
    sections: [
      {
        type: "prose",
        h2: "Yayımlanan merdiven",
        paragraphs: [
          "1,000 reel €139'dır; toplu dağıtım, Instagram ağ hesapları, 7/24 paylaşım ve temel analiz vardır. 5,000 €399, 15,000 €749'dır; ikisinde de öncelikli destek vardır. 30,000 €1,199'dır, Popüler olarak işaretlidir ve özel hashtagler ile atanmış bir yönetici ekler. 60,000 €1,999'dır, aynı içeriklerle.",
          "125,000 €3,250'dır, En avantajlı olarak işaretlidir ve yayımlanan birim fiyat reel başına €0.026'dır. VIP destek, özel açıklamalar, öncelikli planlama ve benzersiz video garantisi ekler. 250,000 €6,500'dır; aynı birim fiyat ve aynı içerikler geçerlidir. 125,000'in üzerinde özel hacimler bu €0.026 fiyatından konuşulabilir. Tablo [fiyatlar](page:pricing) sayfasındadır.",
        ],
      },
      {
        type: "prose",
        h2: "Bir Reel talebini farklı kılan şey",
        paragraphs: [
          "Kendinizin yükleyeceği dikey dosyayı gönderin ya da TikTok dosyası uygunsa onu kullanmamızı isteyin. Kapak karesi önemliyse söyleyin. Açıklamayı ve hashtagleri kitlenin dilinde yazın. Kitle Türkçe ise Türkçe kullanın. Ekrandaki metin varsa o da aynı dilde olmalıdır.",
          "Instagram ve TikTok tek bir ağ gibi davranmaz. Birindeki gönderi sayısı diğerindeki gönderi sayısı değildir. İkisini istiyorsanız ikisini sipariş edin ve aynı 24–72 saat aralığında yürüyüp yürümeyeceğini söyleyin.",
          "Reels toplu paylaşım hâlâ bir videonun tekrarıdır. İçerik üreticilerinin yaptığı kesitler dizisi değildir. Onun için, YouTube Shorts'u da kapsayan bir [klip kampanyası](page:clipping) kullanın.",
        ],
      },
      {
        type: "prose",
        h2: "Haklar ve hesaplar",
        paragraphs: [
          "Görüntünün ve sesin hakları sizde olmalıdır. Bir sızıntı, izni olmayan bir sample veya kopyalanmış bir canlı kayıt bizim durmamız için nedendir. Koşullar bu sorumluluğu müşteriye bırakır; bir şey net görünmüyorsa sorarız.",
          "Markanın veya sanatçının Instagram hesabına hiç erişmemiz gerekmez. Kampanya bizim ağımızda yürür. Amaç o resmî hesabı da büyütmekse söyleyin: dağıtım bir açıklama ve bir etiketle oraya işaret edebilir, ama sizin yerinize giriş yapmaz.",
        ],
      },
    ],
    faqs: [
      { q: "Instagram fiyatları neden avro, TikTok fiyatları neden dolar?", a: "Fiyat listesi böyle yayımlanıyor. Sitede birini diğerine çevirmeyiz. Talep ikisini birden içerebilir." },
      { q: "Reel başına €0.026 ne demek?", a: "125,000 reelden itibaren yayımlanan fiyat reel başına €0.026'dır. 125,000 reel €3,250'dir. 250,000 reel €6,500'dür." },
      { q: "Yönetici dahil mi?", a: "30,000 reelden itibaren evet. VIP destek, özel açıklamalar, öncelikli planlama ve benzersiz video garantisi 125,000'de başlar." },
      { q: "Açıklama başka bir dilde olabilir mi?", a: "Evet. Metni gönderin. Kitle Türkçe ise açıklama Türkçe olmalıdır. Özel açıklama yazımı yalnızca 125,000 basamağından itibaren dahildir; altında metni siz verin." },
    ],
  },
  charting: {
    kind: "service",
    short: "Charting",
    title: "Müzik charting kampanyaları (2026) | MediaMass",
    description: "Müzik çıkışları için charting kampanyaları. Kısa video dağıtımı, sizin seçtiğiniz aralıkta. Sıra garantisi yoktur.",
    kicker: "Hizmet · Charting",
    h1: "Bir çıkış için charting kampanyaları, garantili bir sıra için değil.",
    lead: "Bir charting kampanyası, bir kaydı tanımlanmış bir hafta boyunca insanların önüne koymak için kısa video dağıtımı kullanır. MediaMass dağıtımı kararlaştırır. MediaMass bir liste sırasını kararlaştırmaz.",
    sections: [
      {
        type: "prose",
        h2: "Charting derken ne kastedilir",
        paragraphs: [
          "Plak şirketleri ve menajerler bu sözcüğü farklı listeler için kullanır: Spotify listeleri, Apple Music listeleri, TikTok ses sayfaları ve başka streaming hizmetlerindeki tür veya ülke listeleri. Aynı liste değildirler ve bir ajansın kontrolünde değildirler.",
          "Bir ajansın kontrol edebildiği alan daha dardır. Videonuzu yayımlayabilir veya kliplerin, seçtiğiniz aralıkta ve onayladığınız hacimde, sizin sesinizle yayımlanmasını sağlayabiliriz. Dinleyenler, kaydetmeler, çalma listesine eklemeler ve liste yerleri bundan sonra olan şeylerdir, olursa. Koşullar belirli bir erişim veya etkileşim oranı garanti etmediğimizi zaten söyler. Bize brief vermeden önce onu okuyun.",
        ],
      },
      {
        type: "prose",
        h2: "Bir charting talebinde ne gerekir",
        paragraphs: [
          "Kayıt, streaming bağlantıları ve varsa TikTok ses bağlantısı. Önemsediğiniz bölgeler ve diller. Parçanın erişilebilir olduğu tarih. Dikey bir video ya da [müzik klibi](page:clippingMusic) işi olarak konuşabileceğimiz görüntü. Ekranda görmeyi reddettiğiniz herhangi bir cümle.",
          "Hangi listeden söz ettiğinizi söyleyin. «Listeye sokun» bir talep değildir. «Meksika'da Spotify, cuma çıkışı, İspanyolca açıklamalar, yalnızca resmi ses» bir taleptir. Teklifi buradan çıkarırız; ayrıca istediğiniz [toplu paylaşım](page:massPosting) hacmiyle birlikte. Kitle Türkçe ise açıklamalar Türkçe olmalıdır.",
        ],
      },
      {
        type: "prose",
        h2: "İş nasıl fiyatlanır",
        paragraphs: [
          "Herkese açık fiyat listesinde bir charting kalemi yoktur. TikTok ve Instagram toplu paylaşımın sabit basamakları vardır. Bir charting kampanyası tekliflenir, çünkü karışım değişir: bir platform veya üç, bir video veya bir klip dizisi, bir ülke veya birkaç, bir hafta veya daha uzun bir koşu.",
          "Yalnızca 30,000 TikTok gönderisi istediğinizi ve başka bir şey istemediğinizi biliyorsanız özel teklife gerek yoktur. [TikTok paketini](page:tiktok) sipariş edin. Buna charting deyin, ancak iş tek bir basamak değil de çıkışın kendisiyse.",
        ],
        bullets: [
          "Gönderilerde kullanılan resmi ses, böylece dinlenmeler tek bir ses sayfasında toplanır.",
          "Adını verdiğiniz her bölgenin dilinde açıklamalar.",
          "Streaming çıkışına bağlı bir başlangıç tarihi, dosyanın rastgele geldiği güne değil.",
          "Neyin geri bildirileceğinin yazılı notu, bir şey yayımlanmadan önce kararlaştırılmış olarak.",
        ],
      },
      {
        type: "prose",
        h2: "Herhangi bir charting teklifini değerlendirmenin yararlı yolu",
        paragraphs: [
          "Neyin satıldığını sorun: gönderiler, klipler veya bir sıra. Platform gönderilerin bir kısmını kaldırırsa ne olacağını sorun. Kendi hesaplarınıza dokunulup dokunulmadığını sorun. Hangi liste, hangi ülkede. Sıra sorusunun yanıtı bir sözse, bunu bizim koşullarımızla karşılaştırın. Biz bu sözü vermeyiz.",
          "Pratik rehber [charting kampanyaları nasıl işler](page:guideCharting) sayfasındadır. Müziğe özel plan [müzik tanıtımı](page:music) sayfasındadır.",
        ],
      },
    ],
    faqs: [
      { q: "Bir parçayı Spotify listesine koyabilir misiniz?", a: "Çıkışın etrafında dağıtımı yürütebiliriz. Parçayı listeye yerleştiremeyiz. Sırayı, kontrol etmediğimiz dinleme davranışından platform belirler." },
      { q: "TikTok seslerini ve streaming listelerini kapsıyor musunuz?", a: "Talep TikTok, Spotify, Apple Music veya önemsediğiniz başka bir hizmeti adlandırabilir. Teslim ettiğimiz iş yine kararlaştırılan kısa video dağıtımıdır, o hizmetin listesinin içinde bir düzenleme değil." },
      { q: "Sabit bir charting fiyatı var mı?", a: "Hayır. Toplu paylaşımın fiyat listesi vardır. Charting talepten tekliflenir. Parçayı, tarihi ve bölgeleri gönderin." },
      { q: "Ne kadar erken konuşmalıyız?", a: "Çıkış haftasından önce. Yayımlamanın kendisi, video ve kapsam netleşince genellikle 24–72 saat sürer; ama kurgu ve ses bağlantısının doğru hâle gelmesi bundan uzun sürer." },
    ],
  },
  music: {
    kind: "service",
    short: "Müzik tanıtımı",
    title: "Müzik tanıtım kampanyaları (2026) | MediaMass",
    description: "Sanatçı ve şirketler için müzik tanıtımı: çıkış etrafında TikTok, Instagram, charting ve klipler. Teklif isteyin.",
    kicker: "Hizmet · Müzik",
    h1: "Bir slogandan değil, dağıtımdan kurulan müzik tanıtımı.",
    lead: "Bir kayıt için MediaMass'ta tanıtım somut bir plandır: toplu paylaşım, bir charting talebi, bir klip kampanyası veya bir karışım. Parça, yayımlama hakkına sahip olduğunuz bir parça olmalıdır.",
    sections: [
      {
        type: "prose",
        h2: "Bir çıkış için ne gönderilmeli",
        paragraphs: [
          "Master bağlantısını veya özel bir dinleme linkini, kapağı, sanatçı adının yazılması gerektiği gibi yazımını ve parçanın streaming hizmetlerinde yayına girdiği tarihi gönderin. Bir TikTok sesi zaten varsa o URL'yi gönderin. Yoksa onu kimin, ne zaman oluşturacağını söyleyin.",
          "Kitleyi sade sözlerle ekleyin: dil, ülkeler ve kaydın bir sahneye mi (kulüp, rap, şarkı yazarı, film müziği) yoksa geniş bir akışa mı yöneldiği. Bunu açıklamaları seçmek ve tekrarlanan tek videonun yetip yetmediğine ya da işin [müzik klipleri](page:clippingMusic) olup olmadığına karar vermek için kullanırız.",
        ],
      },
      {
        type: "prose",
        h2: "Bir parçanın genellikle ele alındığı üç yol",
        paragraphs: [
          "Birçok kez yayımlanan, bitmiş tek bir dikey video [TikTok toplu paylaşım](page:tiktok), [Instagram Reels](page:instagram) veya ikisidir. Basamağı fiyat listesinden kendiniz seçebilirsiniz.",
          "Kullanılmasını istediğiniz bir ses ve önemsediğiniz bir bölgeyle bir çıkış haftası, bir [charting kampanyası](page:charting) olur. Tekliflenir.",
          "Röportajlar, canlı kayıtlar, stüdyo görüntüleri veya birçok farklı klibe dönüşmesi gereken uzun bir müzik videosu klip işidir. Klip hazırlayanlar bu kesitleri TikTok, Reels ve Shorts'ta yayımlar. Bu da tekliflenir ve [müzik klipleri](page:clippingMusic) sayfasında anlatılır.",
        ],
      },
      {
        type: "prose",
        h2: "Dil, bölge ve zaman",
        paragraphs: [
          "Bir kampanya herhangi bir yerdeki kitleye yönelebilir. Açıklama o kitleye uymalıdır. Kitle Türkçe konuşuyorsa açıklama Türkçe olmalıdır. Brezilya Portekizcesi ile Avrupa Portekizcesi her zaman birbirinin yerine geçmez; bir tercihiniz varsa yazın. Aynı şey İspanya İspanyolcası ile Latin Amerika İspanyolcası için ve kastettiğiniz kitle basitleştirilmiş Çince ise o dil için de geçerlidir.",
          "Video hâlâ dışa aktarılıyorsa çıkış sabahı için en yüksek hacmi ayırmayın. Önce dosyayı, sesi ve kapsamı netleştirin. 24–72 saatlik süre, ilk e-posta geldiğinde değil, o anda işlemeye başlar.",
        ],
      },
    ],
    faqs: [
      { q: "Spotify'da olmayan parçaları da tanıtıyor musunuz?", a: "Evet, insanların gitmesini istediğiniz yasal bir yer ve yayımlayabileceğimiz bir video varsa. Hedef bağlantıyı söyleyin. Charting konuşması yalnızca o çıkış için bir listenin olduğu yerde anlamlıdır." },
      { q: "Bir menajer birkaç sanatçı için brief verebilir mi?", a: "Evet. Bir talep birden fazla çıkışı anlatabilir. Her biri için hakları net tutun." },
      { q: "Açıklamaları siz mi yazarsınız?", a: "Varsa siz gönderin. Kitle Türkçe ise açıklamalar Türkçe olmalıdır. Özel açıklamalar üst toplu paylaşım basamaklarında dahildir. Teklifli bir charting veya klip işinde açıklama dili kapsamın parçasıdır." },
      { q: "MediaMass master kayıttan pay alır mı?", a: "Yayımlanmış toplu paylaşım fiyatları gönderi ücretidir, master üzerinde puan değildir. Teklifli bir kampanya da, yazılı olarak başka bir anlaşma yoksa, bir ücrettir. Kaydınızın mülkiyetini varsaymayız." },
    ],
  },
  clipping: {
    kind: "service",
    short: "Klip kampanyaları",
    title: "Kısa video için klip kampanyaları | MediaMass",
    description: "Kısa klipleri TikTok, Reels ve YouTube Shorts'a yerleştiren klip kampanyaları. Brief nasıl işler, teklif nasıl istenir.",
    kicker: "Hizmet · Klipler",
    h1: "TikTok, Reels ve Shorts boyunca klip kampanyaları.",
    lead: "Bir klip kampanyası daha uzun bir malzemeyi birçok kısa klibe çevirir ve bu kliplerin TikTok, Instagram Reels ve YouTube Shorts'ta yayımlanmasını sağlar. Paylaşımı içerik üreticileri ve klip hazırlayanlar yapar. Fiyat bir tekliftir.",
    sections: [
      {
        type: "prose",
        h2: "Klipler toplu paylaşımdan nasıl ayrılır",
        paragraphs: [
          "[Toplu paylaşım](page:massPosting) bitirdiğiniz bir videoyu tekrarlar. Klipler daha uzun bir şeyden başlar — bir parça, bir müzik videosu, bir podcast, bir yayın, bir röportaj, bir ürün demosu — ve bunu kendi başına durabilen kısa parçalara böler.",
          "Bu parçalar TikTok, Reels ve Shorts'ta yayımlanır. Mesele çeşitlilikle tekrardır: birden fazla açılış, birden fazla süre, birden fazla hesap türü. Bin kez tekrarlanan tek bir dosya diğer hizmettir. Hangisini istediğinizi söyleyin ya da ikisini birden isteyin.",
        ],
      },
      {
        type: "prose",
        h2: "Ne gönderebilirsiniz",
        paragraphs: [
          "Uzun malzemeyi ve biliyorsanız klip olduğunu düşündüğünüz anları gönderin. Bir kanca, bir cümle, bir görüntü, bir drop. Bilmiyorsanız söyleyin; bir şey yayımlanmadan önce ne keseceğimizi söyleriz.",
          "Hedefi de gönderin. Müzikte bu genellikle resmi ses ve streaming bağlantısıdır. Bir ürün veya program için, açıklamanın adını anması gereken hesap veya sayfadır. Bir podcast için bölüm URL'sidir. Hedefi olmayan klipler yalnızca kliptir.",
        ],
        bullets: [
          "Müzik: resmi sesle [müzik klipleri](page:clippingMusic) talebini kullanın.",
          "Konuşma ve röportajlar: bağlam dışında kullanılamayacak cümleleri adlandırın.",
          "Ürünler ve markalar: ürünün yanında görünmemesi gerekeni adlandırın.",
          "Canlı görüntü: yeniden yayımlama hakkınız olduğunu doğrulayın.",
        ],
      },
      {
        type: "prose",
        h2: "Kapsam, teklif ve uydurmayacağımız şeyler",
        paragraphs: [
          "Klipler herkese açık fiyat listesinde yoktur, çünkü 20 saniyelik bir ürün klibi ile üç haftalık bir müzik kampanyası aynı iş değildir. Platformları, dilleri, aklınızdaki yaklaşık klip sayısını ve tarihleri söyleyin. Kapsam ve fiyatla yanıt veririz.",
          "Bu sayfa için bir içerik üreticisi sayısı, bir izlenme garantisi veya bir vaka çalışması uydurmayız. Teklifte bir sayı istiyorsanız — yayımlanacak klipler, platformlar, diller, başlangıç ve bitiş — yazılı isteyin. Rapor o listeyle örtüşmelidir, kararlaştırmadığımız bir şablonla değil.",
        ],
      },
      {
        type: "prose",
        h2: "Diller ve akışlar",
        paragraphs: [
          "Konuşmaya dayanan bir klip, akışın dilinde olmalı veya o dilde altyazılı olmalıdır. Altyazınız varsa gönderin. Konuşmasız görsel bir klip daha uzağa gidebilir, ama açıklamanın yine bir dile ihtiyacı vardır. Kitleleri adlandırın. «Global» yalnızca varsayılan olarak İngilizce açıklamayı da kabul ediyorsanız uygundur. Kitle Türkçe ise açıklamalar Türkçe olmalıdır.",
          "Shorts, Reels ve TikTok üç ayrı yüklemedir; her zaman aynı davranan tek bir çapraz paylaşım değildir. Teklif hangilerinin kapsamda olduğunu söylemelidir. Birini dışarıda bırakmak bir kazara değil, bir karardır.",
        ],
      },
    ],
    faqs: [
      { q: "Klip kampanyası nedir?", a: "Daha uzun bir malzemeden kesilen ve içerik üreticileri ile klip hazırlayanlar tarafından TikTok, Instagram Reels ve YouTube Shorts'ta yayımlanan kısa klipler dizisidir. Bitmiş bir videoyu tekrarlayan toplu paylaşım paketiyle aynı ürün değildir." },
      { q: "Klipler ne kadar tutar?", a: "Tekliflenir. TikTok ve Instagram fiyat listelerinin yanında bir klip basamağı yoktur. Malzemeyi, platformları ve tarihleri gönderin." },
      { q: "İzlenme garantisi veriyor musunuz?", a: "Hayır. Neyin üretileceğini ve yayımlanacağını kararlaştırırız. Yazılı bir teklif aksini söylemedikçe izlenme sözleşmesel bir sayı değildir ve standart koşullarımız bir erişim rakamı vaat etmez." },
      { q: "Klip kampanyası tek talepte müzik ve markayı birlikte kapsayabilir mi?", a: "Yalnızca ikisinin de hakları sizdeyse ve talep onları onaylanabilecek kadar ayrı tutuyorsa. Kuşku varsa iki talep gönderin." },
    ],
  },
  clippingMusic: {
    kind: "service",
    short: "Müzik klipleri",
    title: "Müzik klip kampanyaları (2026) | MediaMass",
    description: "Müzik klipleri: bir çıkışın kısa kesitleri TikTok, Reels ve Shorts'ta, resmi sesle. MediaMass'tan teklif isteyin.",
    kicker: "Hizmet · Müzik klipleri",
    h1: "Kanca etrafında kesilen müzik klip kampanyaları.",
    lead: "Müzik klipleri bir çıkışı — parçayı, videoyu, canlı kaydı, stüdyo görüntüsünü — alır ve en güçlü anları TikTok, Reels ve Shorts'ta kısa kliplere çevirir.",
    sections: [
      {
        type: "prose",
        h2: "Müzik neden yalnızca tekrarlanmak yerine kesilir",
        paragraphs: [
          "Bitmiş bir dikey video olduğu gibi toplu paylaşılabilir. Kurguyu zaten beğeniyorsanız doğru araç budur. Elinizde tek bir kurgudan fazla malzeme varsa veya parçanın işe yarayabilecek birkaç anı varsa ve akışın hangisini seçeceğini henüz bilmiyorsanız doğru araç kliptir.",
          "Hedef bir ses sayfasıysa her klip resmi sesi kullanmalıdır. Kopyalanmış bir ses, hızlandırılmış resmi olmayan bir sürüm veya sessiz bir klip o sayfaya eklemez. Resmi olmayan sürümler yasaksa söyleyin. Siz aksini söylemedikçe yasak sayarız.",
        ],
      },
      {
        type: "prose",
        h2: "Talebe ne konmalı",
        paragraphs: [
          "Streaming bağlantıları, ses URL'si, çıkış tarihi ve diller. Görüntü: müzik videosu, söz videosu, canlı gösteri, stüdyo, röportaj veya «yalnızca ses, görseli sizin kurmanız gerekir». Görsel oluşturulmak zorundaysa çünkü elinizde yok, bunu baştan söyleyin. Teklifi değiştirir.",
          "Zaten inandığınız zaman damgalarını işaretleyin. 0:42'de bir drop, ikinci kıtalık bir dize, bir kalabalık planı. Klip hazırlayanlar işaretli bir dosyadan, «siz bakın» demekten daha hızlı ve daha tutarlı çalışır. Yayımlama başlamadan talebi yine siz onaylarsınız.",
          "Bir ana kurgunun yüksek adetli tekrarını da istiyorsanız aynı talebe bir [TikTok](page:tiktok) veya [Instagram](page:instagram) paketi ekleyin. Klipler o merdivenin yerine geçmez. [Charting](page:charting), ikisini de içerebilen çıkış haftası planının adıdır.",
        ],
      },
      {
        type: "prose",
        h2: "Bölgeler ve dil",
        paragraphs: [
          "Fransızca bir rap kaydı ile İspanyolca bir pop kaydı aynı açıklamayı paylaşmamalıdır. Ülkeleri, her birinde ofisimiz varmış gibi değil, dil ve göndermeler doğru olsun diye adlandırın. Tek bir operasyondan dünya çapında çalışırız. Site, talep okunabilsin diye çevrilidir. Kliplerin yine dil hakkında insan kararına ihtiyacı vardır. Kitle Türkçe ise açıklamalar Türkçe olmalıdır.",
          "Çıkışın zamanı, yuvarlak bir klip sayısından daha önemlidir. Parça bir aydır dışarıdayken başlayan bir kampanya, çıkış günü başlayan bir kampanyadan farklı bir iştir. Hangisini satın aldığınızı söyleyin.",
        ],
      },
    ],
    faqs: [
      { q: "Klipler resmi sesi kullanır mı?", a: "Siz şart koştuğunuzda evet. Ses bağlantısını gönderin. Açıkça istemedikçe resmi olmayan bir remix uydurmayız; o zaman da ancak haklar sizdeyse." },
      { q: "Henüz videosu olmayan bir parça kesilebilir mi?", a: "Bazen. Görsel oluşturulacaksa teklif bu işi içerir. Görüntü için bir planı olmayan salt ses, bir klip kampanyası değildir." },
      { q: "Müzik klipleri Spotify tanıtımı ile aynı şey midir?", a: "Hayır. Spotify bir hedeftir. Klipler oraya işaret edebilen kısa video dağıtımıdır. Çalma listesine yerleştirme diye bir ürün satmayız." },
      { q: "Fiyatı nasıl isterim?", a: "[İletişim](page:contact) formunu kullanın ve klipleri seçin. Çıkış tarihini, bağlantıları ve TikTok, Reels ve Shorts'un hepsinin kapsamda olup olmadığını ekleyin." },
    ],
  },
  pricing: {
    kind: "pricing",
    short: "Fiyatlar",
    title: "Toplu paylaşım fiyatları (2026) | MediaMass",
    description: "TikTok toplu paylaşım fiyatları dolar, Instagram Reels fiyatları avro. Charting ve klipler briefe göre tekliflenir.",
    kicker: "Fiyatlar",
    h1: "Toplu paylaşım için fiyat. Gerisi için teklif.",
    lead: "TikTok ve Instagram hacimleri aşağıda, fiyat listesinde zaten olan para birimiyle yayımlanır. Charting ve klip kampanyaları çıkışa göre kapsamlanır ve bir teklifle yanıtlanır.",
    sections: [
      {
        type: "prose",
        h2: "Listeler nasıl okunur",
        paragraphs: [
          "Bir fiyatın yanındaki sayı bir gönderi sayısıdır. $749, 30,000 izlenme değil, 30,000 TikTok gönderisi satın alır. €1,199, 30,000 Reels satın alır. Koşullar, fiyatların yasal KDV hariç olduğunu ve belirli bir erişim veya etkileşim oranının garanti edilmediğini söyler.",
          "Popüler ve En avantajlı, mevcut fiyat listesindeki etiketlerdir; bu basamakların her video için daha iyi sonuç verdiği iddiası değildir. Güçlü bir açılışla taşıyabileceğiniz hacmi seçin, sonra yukarı çıkın. 125,000 üzerindeki özel Instagram hacimleri, yayımlanan reel başına €0.026 fiyatından konuşulabilir.",
        ],
      },
    ],
    faqs: [
      { q: "Fiyatlar pazarlığa açık mı?", a: "Yayımlanan basamaklar yayımlanan basamaklardır. Teklif, iş charting, klip kampanyası veya tek bir basamağa sığmayan bir karışım olduğunda kullanılır." },
      { q: "Fiyatları yerel paramda gösteriyor musunuz?", a: "Hayır. TikTok ABD dolarında, Instagram avroda kalır; gördüğünüz rakam fiyat listesindeki rakamdır. Çevrilmiş fiyat yayımlamayız." },
      { q: "Benzersiz video garantisi ne demek?", a: "Yayımlanan listenin üst basamaklarındaki bir içeriktir: 250,000 TikTok gönderisi ve üzeri ile 125,000 Instagram reeli ve üzeri. Bir izlenme garantisi değildir." },
      { q: "Nasıl ödenir?", a: "Önce talebi gönderin. Ödeme, kapsam netleştikten sonra ayarlanır. Koşullar faturalama, KDV ve iptali daha ayrıntılı anlatır." },
    ],
  },
  contact: {
    kind: "contact",
    short: "İletişim",
    title: "İletişim – kampanya talep edin | MediaMass",
    description: "Toplu paylaşım, charting veya klip kampanyası isteyin. E-posta info@masspost.store, form veya Telegram @sennaook.",
    kicker: "İletişim",
    h1: "Neyi yayımlamamızı istediğinizi söyleyin.",
    lead: "Form, e-posta adresi ve Telegram aynı yere ulaşır. Malzemeyi, hizmeti ve zamanı ekleyin. Paket seçmek isteğe bağlıdır.",
    faqs: [
      { q: "Form nereye gider?", a: "Doğrudan yazabileceğiniz aynı adres olan info@masspost.store adresine. Telegram @sennaook." },
      { q: "Kendi dilimde yazabilir miyim?", a: "Evet. Site 16 dilde kullanılabilir. Talep bunlardan herhangi birinde ya da sitenin çevrilmediği bir dilde olabilir." },
      { q: "Sosyal medya şifrelerime ihtiyacınız var mı?", a: "Hayır. Forma şifre yazmayın." },
    ],
  },
  faq: {
    kind: "faq",
    short: "SSS",
    title: "Toplu paylaşım ve charting SSS | MediaMass",
    description: "Toplu paylaşım, charting, klipler, fiyat, süre, hesaplar ve MediaMass'ın garanti etmediği konular hakkında düz yanıtlar.",
    kicker: "SSS",
    h1: "Bir kampanyadan önce sorulan sorular.",
    lead: "Koşullarla tutarlı kısa yanıtlar. Sorunuz aslında bir talepse formu kullanın ve ayrıntıyı oraya koyun.",
    sections: [
      {
        type: "prose",
        h2: "Ajansları karşılaştırıyorsanız buradan başlayın",
        paragraphs: [
          "Her sağlayıcıya aynı dört soruyu sorun. Faturadaki sayı nedir: gönderiler, klipler veya bir sıra? Kullanılan hesaplar kime ait? Bir platform gönderileri kaldırınca ne olur? Açıklamalar hangi dillerde olabilir? Yanıtlarımız bu sayfada ve [koşullarda](https://masspost.store/nutzungsbedingungen).",
        ],
      },
    ],
    faqs: [
      { q: "MediaMass ne satar?", a: "Yayımlanmış hacimlerde TikTok ve Instagram toplu paylaşım, ayrıca TikTok, Reels ve Shorts'ta teklifli charting kampanyaları ve teklifli klip kampanyaları." },
      { q: "En büyük TikTok paketi nedir?", a: "1,000,000 gönderi, $11,999. Koşullarda anlatılan aralığın tepesi, pakete bağlı olarak günde 250,000 videoya kadardır. Bir milyon gönderilik paket, bir günde teslimatla aynı şey değildir." },
      { q: "En büyük Instagram paketi nedir?", a: "250,000 reel, €6,500; bu, yayımlanan reel başına €0.026 fiyatıdır. 125,000 üzerindeki özel hacimler bu fiyattan istenebilir." },
      { q: "Yayına alma ne kadar sürer?", a: "Çoğu kampanya, video alındıktan ve kapsam netleştikten sonra 24–72 saat içinde tamamen yayındadır." },
      { q: "Viral olma veya liste yeri garanti ediyor musunuz?", a: "Hayır. Bir dağıtım kararlaştırırız. Sıra, izlenme ve dinlenme garanti edilmez. Koşullar bunu açıkça söyler." },
      { q: "Hesaplarıma erişmeniz gerekir mi?", a: "Hayır. Kampanyalar MediaMass ağında yürür. Asla şifre göndermeyin." },
      { q: "Klip kampanyaları nedir?", a: "Daha uzun bir malzemeden kesilen ve içerik üreticileri ile klip hazırlayanlar tarafından TikTok, Reels ve Shorts'ta yayımlanan kısa klipler. Sabit paket olarak listelenmez, tekliflenir." },
      { q: "Kim müşteri olabilir?", a: "İçeriğin haklarını elinde tutan sanatçılar, plak şirketleri, menajerler, markalar ve içerik üreticileri. Dünya çapında çalışırız. Yasa dışı olan veya yayımlama hakkınızın olmadığı içeriği reddederiz." },
      { q: "Hangi dillerde çalışıyorsunuz?", a: "Site İngilizce, Almanca, İspanyolca, Fransızca, Portekizce, İtalyanca, Türkçe, Arapça, Rusça, Lehçe, Felemenkçe, Japonca, Korece, Çince, Hintçe ve Endonezce dillerindedir. Başka dillerdeki talepler de okunur." },
      { q: "Nasıl başlarım?", a: "[İletişim](page:contact) formunu kullanın, info@masspost.store adresine yazın veya Telegram @sennaook hesabına mesaj gönderin. Hizmeti, malzemeyi ve tarihi adlandırın." },
    ],
  },
  about: {
    kind: "about",
    short: "Hakkımızda",
    title: "MediaMass hakkında – dünya çapında | MediaMass",
    description: "MediaMass dünya çapında toplu paylaşım, charting ve klip kampanyaları yürütür. Şirketin ne yaptığını belirttiği ve nasıl başlanır.",
    kicker: "Hakkımızda",
    h1: "Kısa format iş için uluslararası bir dağıtım şirketi.",
    lead: "MediaMass, TikTok ve Instagram'da belirtilen hacimlerde video yayımlar, müzik çıkışları etrafında charting kapsamı çizer ve TikTok, Reels ile Shorts'ta klip kampanyaları yürütür. Müşteriler tek bir ülkeyle sınırlı değildir.",
    sections: [
      {
        type: "prose",
        h2: "Şirketin kurulu olduğu iş",
        paragraphs: [
          "MediaMass pratik bir gözlemden çıktı: bir kayıt, kısa videoda birkaç günde, uzun bir geleneksel basın döngüsünde gittiğinden daha uzağa gidebilir. Şirket, 250,000'den fazla TikTok hesabı olarak tarif ettiği bir ağda dağıtım yapar, buna Instagram Reels dağıtımı eklenir ve artık klip talepleri de alır.",
          "Kamuya açık olgular bu sitedekilerdir. Pakete bağlı olarak günde 250,000 videoya kadar. Çoğu kampanya için, netleşmiş bir kapsamdan sonra 24–72 saat içinde yayına alma. Destek günün her saati sunulur. Toplu paylaşım fiyatları yayımlanır. Charting ve klipler tekliflenir. Koşullar Almanya Federal Cumhuriyeti hukukuna tabidir. Burada bir sokak adresi yayımlanmaz ve bu sayfa bir adres uydurmaz.",
        ],
      },
      {
        type: "prose",
        h2: "İş nasıl yürütülür",
        paragraphs: [
          "Gönderiler tek bir anda boşaltılmak yerine, zamanı değişerek kampanya aralığına yayılır. İçerik, kampanya yayına alınmadan önce gözden geçirilir. Müşterinin kendi hesapları gerekmez ve teslim edilmemelidir.",
          "Ağ süregelen bir operasyon olarak tutulur: ağ kullanılabilir kalsın diye hesaplar yenilenir ve eklenir. Bu, hizmetin tarifidir, bir performans istatistiği değil. İzinle, şu anda kapalı duran kanıt dosyasına eklenmedikçe bu sitede müşteri adı, logo veya sonuç yayımlamayız.",
        ],
      },
      {
        type: "prose",
        h2: "Müşterilerin kullandığı dillerde, dünya çapında",
        paragraphs: [
          "Ülke başına bir kapı sayfası değil, tek bir operasyon vardır. Site 16 dilde yazılır; São Paulo'daki bir sanatçı, Seul'deki bir plak şirketi ve Berlin'deki bir menajer aynı teklifi kendi dilinde okuyabilsin diye. Teklif şehre göre değişmez. Videodaki açıklama değişmelidir. Kitle Türkçe ise açıklama Türkçe olmalıdır.",
          "Bu sayfayı sitenin eski bir sürümüyle karşılaştırıyorsanız: ülke URL'leri artık kendilerine uyan dile yönlenir. Arjantin'in eski İngilizce URL'si bugün Arapça sitedir, çünkü o yol Arapça dil klasörüdür. Arjantin dahil İspanyolca, İspanyolca sitededir.",
        ],
      },
    ],
    faqs: [
      { q: "Bir plak şirketi misiniz?", a: "Hayır. Standart bir paketin parçası olarak masterınızı almayız. Dağıtırız ve talep edildiğinde klip keser, bir çıkış kampanyası planlarız." },
      { q: "Neredesiniz?", a: "Koşullar, ticari müşteriler için Alman hukukunu ve şirketin kayıtlı merkezini yetkili yer olarak belirtir. Bu web sitesinde açık bir sokak adresi basılmaz." },
      { q: "Size nasıl ulaşırız?", a: "info@masspost.store, Telegram @sennaook veya [iletişim formu](page:contact)." },
    ],
  },
  guides: {
    kind: "article",
    short: "Rehber",
    title: "Toplu paylaşım ve klip rehberleri | MediaMass",
    description: "Pratik rehberler: toplu paylaşım nedir, charting briefi nasıl kurulur, klip kampanyasının kapsamı nasıl çizilir. MediaMass yazar.",
    kicker: "Rehber",
    h1: "Bir hacim satın almadan önce bunu okuyun.",
    lead: "Üç rehber. Sözlüğü, talebi ve bir gönderi sayısı ile bir sonuç arasındaki farkı anlatır. Başka şirketlerin sıralaması değildir.",
    sections: [
      {
        type: "cards",
        h2: "Üç rehber",
        cards: [
          { title: "Toplu paylaşım nedir", text: "Bir sunum belirsizken kullanabileceğiniz bir tanım: gönderiye karşı izlenme, sizin hesabınıza karşı bir ağ ve ne gönderileceği.", href: "guideMass", label: "Rehberi okuyun" },
          { title: "Charting talebi nasıl işler", text: "Hangi listeyi kastettiğiniz, bir ses sayfasının ne işe yaradığı ve bir sıranın neden liste kalemi olamayacağı.", href: "guideCharting", label: "Rehberi okuyun" },
          { title: "Klip kampanyaları nasıl işler", text: "TikTok, Reels ve Shorts'ta birçok kısa kesit ve bir teklifin yanıtlaması gereken sorular.", href: "guideClipping", label: "Rehberi okuyun" },
        ],
      },
      {
        type: "prose",
        h2: "Bu sayfalar neden var",
        paragraphs: [
          "Bu pazardaki karışıklığın çoğu tek bir değiş tokuştan gelir: alıcı bir sonuç satın aldığını sanır, satıcı bir gönderi miktarı teslim eder. Bu rehberler iki fikri ayrı tutar. Miktarı almaya veya teklif istemeye hazır olduğunuzda sonraki adım hizmet sayfaları ve [fiyat listesi](page:pricing) olur.",
        ],
      },
    ],
    faqs: [
      { q: "Rehberler bağımsız incelemeler midir?", a: "Hayır. MediaMass tarafından, MediaMass'ın sattığı hizmetler hakkında yazılır; böylece tahmin etmeden bize brief verebilirsiniz." },
    ],
  },
  guideMass: {
    kind: "article",
    short: "Toplu paylaşım nedir?",
    title: "Toplu paylaşım nedir? Rehber (2026) | MediaMass",
    description: "Toplu paylaşımın sade rehberi: nedir, paket neyi sayar, ne hazırlanır ve ciddi bir sağlayıcının garanti etmediği şeyler.",
    kicker: "Rehber",
    h1: "Toplu paylaşım, sade bir dille.",
    lead: "Toplu paylaşım, bir videonun birçok hesapta yayımlanması demektir. Satın alabileceğiniz şey gönderi sayısıdır. Geri kalan bir sonuçtur, bir fiyat kalemi değil.",
    sections: [
      {
        type: "prose",
        h2: "Bir satış görüşmesine dayanan tanım",
        paragraphs: [
          "Bir videoyu kendiniz yayımlarsanız o video bir kez, sizin hesabınızda vardır. Toplu paylaşım o videoyu, bu iş için işletilen bir hesap ağında birçok kez yayımlar. MediaMass tekrarları paket olarak satar: TikTok'ta 1,000'den 1,000,000'e, Instagram'da 1,000'den 250,000'e.",
          "İnsanlar bunu izlenme satın almak, takipçi satın almak veya «viral olmak» ile karıştırır. Bunlar başka cümlelerdir. İzlenme bir oynatmadır. Takipçi bir hesaba aboneliktir. Viral bir an, insanlar bir şeyi gördükten sonra oluşturdukları bir örüntüdür. Bir gönderi bir gönderidir. Bir teklif okurken adı altını çizin.",
        ],
      },
      {
        type: "prose",
        h2: "Bir dosya gönderdikten sonra ne olur",
        paragraphs: [
          "Videoyu, açıklamayı, hashtagleri ve paketi gönderirsiniz. MediaMass kapsamı doğrular. Sizin yerinize giriş yapmayız. Gönderiler sonra ağ boyunca, çoğu kampanya için o doğrulamadan sonraki 24–72 saatlik bir aralıkta yayımlanır. Aralıklarla çıkarlar. Aynı saniyede tek bir boşaltma tasarım değildir.",
          "Üst basamaklar operasyonel yardım ekler: 30,000 gönderiden itibaren atanmış yönetici, 125,000'den itibaren özel açıklamalar ve en üst basamaklarda benzersiz video garantisi ile öncelikli planlama. Bu ifadeler [fiyat listesi](page:pricing) üzerindeki içeriklerdir. Bir izlenme sayısının takma adı değildir.",
        ],
      },
      {
        type: "prose",
        h2: "Müzik neden toplu paylaşımdan bu kadar sık söz eder",
        paragraphs: [
          "TikTok'taki bir parça aynı zamanda bir sestir. Birçok video bir sesi kullandığında o sesin sayfası, yeni dinleyicilerin başlayabileceği bir yer olur. Bu insanların bir kısmı bir streaming hizmeti açar. Bir kısmı açmaz. Streaming hizmetlerinin kendi listeleri vardır ve sırayı, videoları yayımlayan şirkete teslim etmezler.",
          "Bu zincir — gönderiler, sonra bir ses sayfası, sonra belki dinlenmeler — plak şirketlerinin bir çıkış haftasında dağıtım satın alma nedenidir. Dürüst bir şirketin son adımı ilk adım gibi satmamasının nedeni de budur. Konuşma gerçekten çıkış haftasındaysa [charting](page:charting) talebini kullanın. Yalnızca videonun tekrarlanmasını istiyorsanız [toplu paylaşım](page:massPosting) kullanın.",
        ],
      },
      {
        type: "prose",
        h2: "Ne hazırlanmalı",
        paragraphs: [
          "İlk saniyelerde, sesli ve sessiz, anlamı olan dikey bir video. Kitlenin dilinde bir açıklama. Kitle Türkçe ise açıklama Türkçe olmalıdır. Gerçekten istediğiniz hashtagler. Tarih. İstenirse müziği ve görüntüyü kontrol ettiğinizi gösterecek bir kanıt. TikTok, Instagram veya ikisi hakkında bir karar.",
          "Hesap şifrenizi göndermeyin. Başkasının sayfasında bulduğunuz bir dosyayı göndermeyin. 1,000 gönderilik denemenin 250,000 gönderilik basamak gibi davranmasını beklemeyin. Deneme, kurgunun daha geniş tekrarından önce ona bakmanız içindir.",
        ],
      },
      {
        type: "prose",
        h2: "Herkese sormaya değer sorular",
        paragraphs: [
          "Sayı gönderi mi, izlenme mi? Hangi platformlar? Hesaplarıma dokunacak mısınız? Platform gönderilerin bir payını kaldırırsa ne yaparsınız? Açıklama benim dilimde olabilir mi? Bir sıra dahil mi? Bir evet, bir hayır veya bir sayı alabilmelisiniz. «Bakarız» bir teslimat değildir.",
          "MediaMass'ın yanıtları şunlardır: gönderiler; bu merdivende TikTok ve Instagram; hayır, hesaplarınıza dokunmayız; kaldırmalar koşullarda adı geçen bir platform riskidir; evet, açıklamayı gönderin; hayır, bir sıra dahil değildir.",
        ],
      },
    ],
    faqs: [
      { q: "Toplu paylaşıma platformlar izin veriyor mu?", a: "Platformlar kurallarını değiştirir ve bunları eşit uygulamayabilir. Koşullarımız, platform API'leri ve yönergeleri içinde çalıştığımızı ve hesapların haber verilmeksizin sınırlanabileceğini veya kaldırılabileceğini söyler. Sipariş vermeden önce o bölümü okuyun." },
      { q: "Bu, kliplerle aynı şey midir?", a: "Hayır. Klipler birçok farklı kısa video üretir. Toplu paylaşım birini tekrarlar. İkisi de bir kampanyada olabilir. Fiyatları farklıdır." },
      { q: "Eski blog yazısının Almanca açıklaması nerede?", a: "Daha eski Almanca yazılar artık bu rehberin Almanca sürümüne yönlenir: [Was ist Mass Posting?](https://masspost.store/de/ratgeber/was-ist-mass-posting/)." },
    ],
  },
  guideCharting: {
    kind: "article",
    short: "Charting nasıl işler",
    title: "Müzik charting kampanyaları nasıl işler | MediaMass",
    description: "Kısa video dağıtımı bir müzik çıkışının etrafında nasıl kullanılır, hangi listeyi adlandırmalısınız ve sıra neden satılmaz.",
    kicker: "Rehber",
    h1: "Bir müzik charting kampanyası gerçekte nasıl işler.",
    lead: "Bu pazarda charting, bir çıkışın etrafında kısa video dağıtımı planlamak demektir. Bir yüklenicinin parçanızı bir listeye yazması demek değildir.",
    sections: [
      {
        type: "prose",
        h2: "Bütçeyi adlandırmadan önce listeyi adlandırın",
        paragraphs: [
          "«Liste» bir Spotify ülke listesi, bir Spotify viral listesi, bir Apple Music listesi, bir TikTok ses trendi, bir dans mağazasındaki tür listesi veya bir radyo listesi olabilir. Girdiler farklıdır. «Charting» deyip listeyi adlandırmayan bir teklif bir havadır, plan değil.",
          "Listeyi yazın. Sonra ülkeyi yazın. Sonra kaydın orada erişilebilir olduğu tarihi yazın. İspanyolca konuşan bir kitleye yönelik, İngilizce açıklamalı ve çıkış tarihi olmayan bir kampanya teklife hazır değildir. Kitle Türkçe ise açıklamalar Türkçe olmalıdır.",
        ],
      },
      {
        type: "prose",
        h2: "Kısa format nereye oturur",
        paragraphs: [
          "TikTok'ta bir kayıt videolara ses olarak eklenebilir. O sesi kullanan daha fazla video, sesi bulmayı ve başkalarının yeniden kullanmasını kolaylaştırır. Instagram Reels'in kendi ses ekleme yolu vardır. YouTube Shorts üçüncü yüzeydir. Bunların hiçbiri Spotify değildir. Birçok insanın bir parçayı aramadan önce duyduğu yerdir.",
          "Streaming listeleri dinlemeye yanıt verir: oynatmalar, kaydetmeler, tekrarlar ve o hizmetin kullandığı diğer işaretler. Bir ajans parçayı daha fazla insanın önüne koymaya çalışabilir. O dinlemenin bir liste satırı edip etmediğine hizmet karar verir. MediaMass planlar ve yayımlar. MediaMass listeyi işlettiğini iddia etmez.",
        ],
      },
      {
        type: "prose",
        h2: "Tekliflenebilecek bir talep",
        paragraphs: [
          "Sanatçı ve başlığı, streaming URL'lerini, varsa ses URL'sini, elinizdeki dikey malzemeleri, dilleri, önemsediğiniz ülkeleri ve haftayı ekleyin. Toplu paylaşılan bir ana video mu, bir [klip](page:clippingMusic) dizisi mi yoksa ikisini birden mi istediğinizi söyleyin.",
          "Neyin bildirileceğini kararlaştırın. Mantıklı kalemler: yayımlanan gönderiler, platformlar, başlangıç ve bitiş ve açıklama dili. Bir rapor, ses sayfası gibi ikinizin de görebildiği kamuya açık rakamları da içerebilir; ama bu rakamlar gözlemdir, teklif söylemedikçe size borçlu olduğumuz bir hedef değildir. Standart koşullarımız bir erişim hedefi koymaz.",
        ],
      },
      {
        type: "prose",
        h2: "Zamanlama",
        paragraphs: [
          "24–72 saatlik yayına alma aralığı gerçektir ve bir strateji uydurmak için de fazla kısadır. Ses var olmalıdır. Kurgu onaylanmış olmalıdır. Açıklama doğru dilde olmalıdır: kitle Türkçe ise Türkçe. Bu işi çıkıştan önceki günlerde yapın. 24–72 saati, miksin yanlış dosya olduğunu keşfetmek için değil, yayımlamak için kullanın.",
          "Parça zaten dışarıdaysa ve dikkati yeniden açmaya çalışıyorsanız bunu söyleyin. Geç bir kampanya dürüsttür. Lansman diye anlatılan geç bir kampanya değildir.",
        ],
      },
      {
        type: "prose",
        h2: "Uyarı işaretleri",
        paragraphs: [
          "Garantili bir liste yeri. Garantili bir dinlenme sayısı. Spotify şifreniz veya sanatçı hesabı girişiniz için bir istek. Teklifteki sayının gönderi mi izlenme mi olduğunu söylememe. «Tüm platformlar, tüm ülkeler, tüm listeler»i kapsadığını iddia eden tek bir fiyat.",
          "Bu listeyi yayımladıklarımızla karşılaştırabilirsiniz. Sabit fiyatlar yalnızca toplu paylaşım merdivenleridir. Charting tekliflenir. Şifre istenmez. Sıra satılık değildir. Hizmet sayfası [charting](page:charting) sayfasıdır.",
        ],
      },
    ],
    faqs: [
      { q: "Spotify, TikTok'a dikkat ediyor mu?", a: "Dinleyiciler uygulamalar arasında geçer ve streaming hizmetleri kısa video kültürü hakkında kamuya konuşur. Bu, bir ajansın çevirebileceği bir anahtar değildir. Daha güçlü her iddiayı bir satış cümlesi olarak görün ve altındaki teslimatı sorun." },
      { q: "Bir kampanya tek bir ülkeyi hedefleyebilir mi?", a: "Evet. Dil ve göndermeler doğru olsun diye adlandırın. Gönderiler yine kısa video dağıtımıdır, o ülkenin listesinin satın alınması değil." },
      { q: "Toplu paylaşımı da almalı mıyım?", a: "Tekrarlanmasını istediğiniz bir ana kurgunuz varsa evet. Elinizde yalnızca ham görüntü varsa kliplerle başlayın ve ana kurgu ortaya çıktıktan sonra bir toplu paylaşım basamağı ekleyin." },
    ],
  },
  guideClipping: {
    kind: "article",
    short: "Klipler nasıl işler",
    title: "Klip kampanyaları nasıl işler | MediaMass",
    description: "Klip kampanyaları TikTok, Reels ve Shorts'ta kısa klipleri nasıl kullanır, toplu paylaşımdan farkı ve MediaMass'a nasıl brief verilir.",
    kicker: "Rehber",
    h1: "Bir klip kampanyası nasıl işler.",
    lead: "Klip, daha uzun bir şeyden kesilen, TikTok, Reels ve YouTube Shorts'ta yayımlanan birçok kısa video demektir. Bunları yayımlayanlar içerik üreticileri ve klip hazırlayanlardır. Alıcı o klip dizisinin bedelini öder.",
    sections: [
      {
        type: "prose",
        h2: "İşin biçimi",
        paragraphs: [
          "Bir kaynakla başlarsınız. Videolu bir parça. Bir podcast. Canlı bir set. Bir ürün filmi. Bir röportaj. Birisi, izleyeni birkaç saniye tutabilecek anları keser. Bu kesitler, aynı dosyanın tekrarı olarak değil, yerli kısa videolar olarak yayımlanır.",
          "Bu son nokta, klipler ile [toplu paylaşım](page:guideMass) arasındaki çizgidir. Toplu paylaşım, bir ağda birçok kez yayımlanan ve gönderi sayısıyla satılan aynı dosyadır. Klipler farklı kesitler dizisidir. MediaMass ikisini de satar. Bizimki dahil bir teklifte bulanıklaştırılmamalıdırlar.",
        ],
      },
      {
        type: "prose",
        h2: "Klipler nereye gider",
        paragraphs: [
          "Klip dediğimizde kastettiğimiz üç yüzey TikTok, Instagram Reels ve YouTube Shorts'tur. Bir teklif hangilerinin dahil olduğunu adlandırmalıdır. Tekliften sonra bir platform eklemek bedava bir ekstra değil, kapsam değişikliğidir.",
          "Müzikte resmi ses, klipler arasındaki bağlantı noktasıdır. Şart koşun. Bağlantıyı gönderin. Bir açıklama, sanatçıyı ve başlığı kitlenin dilinde adlandırabilir: kitle Türkçe ise Türkçe. Yanlış sesi kullanan bir klip izlenebilir ve yine de kampanyayı aldığınız tek nedeni tutturamayabilir.",
        ],
      },
      {
        type: "prose",
        h2: "Fiyat istemeden önce neye karar vermeli",
        paragraphs: [
          "Kaç klip, bir aralık olarak bile. Hangi platformlar. Hangi diller. Yayımlamadan önce bir talebi onaylayıp onaylamayacağınız. Ne söylenmemeli veya gösterilmemeli. MediaMass görüntüyü de mi kesecek, yoksa yalnızca sizin verdiğiniz kesitleri mi dağıtacak. Tarihler.",
          "Kesme sorusunu yanıtlayamıyorsanız «uzun bir dosyamız var, henüz kesit yok» deyin. Bu normal bir taleptir. «İşte 40 bitmiş klip, yayımlayın»dan farklı bir fiyattır.",
        ],
      },
      {
        type: "prose",
        h2: "Ciddi bir teklif ne içerir",
        paragraphs: [
          "Kaynak malzeme. Platformlar. Dil veya diller. Yaklaşık klip sayısı. Başlangıç ve bitiş. Sonrasında ne alacağınız: en azından neyin yayımlandığının listesi. Fiyat. Neyin dahil olmadığı.",
          "Bir izlenme toplamıyla açılan ve klip sayısını hiç anmayan bir teklif, sonucu satar ve işi gizler. Sonuçların konuşulmasını isteyebilirsiniz. İşi yine de bilmelisiniz. MediaMass standart bir teklife izlenme garantisi koymaz. Belirli bir rapor rakamı pazarlık edilirse o teklifte yazılır, bu sayfadan varsayılmaz.",
        ],
      },
      {
        type: "prose",
        h2: "Haklar",
        paragraphs: [
          "Klipler hızlı hareket eder ve başkalarının yüzlerini, seslerini ve parçalarını da hareket ettirir. Görüntüyü ve sesi kesip yeniden yayımlama hakkınız olmalıdır. Bir podcast konuğu, izni olmayan bir sample, kontrol etmediğiniz bir festival planı: işaretleyin. Savunamayacağınız bir klibi yayımlamaktansa kampanyayı ertelemeyi yeğleriz.",
          "Talep hazır olunca [iletişim](page:contact) üzerinden gönderin. Bu hizmetin müziğe özel sürümü [müzik klipleri](page:clippingMusic) sayfasıdır. Genel sürüm [klip kampanyaları](page:clipping) sayfasıdır.",
        ],
      },
    ],
    faqs: [
      { q: "Klip hazırlayan bir bot ile aynı şey midir?", a: "Bu hizmetin satıldığı biçimde, klip hazırlayanlar ve içerik üreticileri TikTok, Reels ve Shorts'ta kısa klipler yayımlar. Bu, teslim edilen bir videoyu tekrarlayan toplu paylaşım ağından farklı bir üründür. İkisi de izlenme garantisi değildir." },
      { q: "Kendi kurgularımı verebilir miyim?", a: "Evet. Söyleyin. Teklif o zaman kesmeyi değil, kurgularınızın dağıtımını kapsar." },
      { q: "Klip fiyatlarını yayımlıyor musunuz?", a: "Hayır. Tek herkese açık fiyatlar TikTok ve Instagram toplu paylaşım merdivenleridir. Klipler talepten tekliflenir." },
    ],
  },
  thanks: {
    kind: "thanks",
    short: "İletildi",
    title: "Talep iletildi | MediaMass",
    description: "Talebiniz MediaMass'a iletildi. E-posta ile yanıt veririz.",
    kicker: "İletildi",
    h1: "Talep ulaştı.",
    lead: "Teşekkürler. info@masspost.store adresine gönderildi. Talep kısaysa onay yazısına dosya bağlantısı, tarih ve açıklamanın diliyle yanıt verebilirsiniz. Kitle Türkçe ise açıklamalar Türkçe olmalıdır.",
    faqs: [],
  },
};

export default { ui, pages };
