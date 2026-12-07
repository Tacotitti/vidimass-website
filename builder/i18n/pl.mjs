const ui = {
  home: "Strona główna",
  services: "Usługi",
  language: "Język",
  menu: "Menu",
  primaryNav: "Nawigacja główna",
  cta: "Zapytanie o kampanię",
  breadcrumb: "Ścieżka",
  footerBlurb: "Masowe postowanie, charting i clipping na TikToku, w Instagram Reels i YouTube Shorts. Na całym świecie.",
  company: "Firma",
  legal: "Informacje prawne",
  privacy: "Polityka prywatności",
  terms: "Regulamin",
  rights: "Wszelkie prawa zastrzeżone.",
  legalNote: "Polityka prywatności i regulamin są opublikowane po angielsku.",
  name: "Imię i nazwisko",
  email: "E-mail",
  service: "Usługa",
  serviceEmpty: "Proszę wybrać usługę",
  message: "Co powinniśmy wiedzieć?",
  messageHint: "Link do premiery albo wideo, platformy, wolumen lub budżet oraz termin.",
  submit: "Wyślij zapytanie",
  formNote: "Formularz trafia na [info@masspost.store](mailto:info@masspost.store). Można też napisać bezpośrednio albo wysłać wiadomość na [Telegramie](https://t.me/sennaook).",
  packageLabel: "Pakiet (opcjonalnie)",
  packageEmpty: "Jeszcze bez pakietu — proszę o rekomendację",
  tiktokGroup: "Wideo TikTok",
  instagramGroup: "Instagram Reels",
  emailLabel: "E-mail",
  qrAlt: "Kod QR Telegramu dla @sennaook",
  servicesList: [
    { value: "tiktok_mass_posting", label: "Masowe postowanie na TikToku" },
    { value: "instagram_mass_posting", label: "Masowe postowanie na Instagramie" },
    { value: "charting", label: "Kampania charting" },
    { value: "music_promotion", label: "Promocja muzyki" },
    { value: "clipping", label: "Kampania clipping" },
    { value: "other", label: "Coś innego" },
  ],
  features: {
    dist: "Masowa dystrybucja",
    accounts: "Konta sieci TikTok",
    igAccounts: "Konta sieci Instagram",
    always: "Publikacja 24/7",
    analytics: "Podstawowa analityka",
    priority: "Priorytetowe wsparcie",
    hashtags: "Własne hashtagi",
    manager: "Dedykowany opiekun",
    vip: "Wsparcie VIP",
    captions: "Własne podpisy",
    schedule: "Priorytetowy harmonogram",
    unique: "Gwarancja unikalnego wideo",
  },
  popular: "Popularny",
  best: "Najlepsza wartość",
  perUnit: "Reels",
  requestPackage: "Poproś o ten",
  videos: "wideo",
  reels: "Reels",
  tiktokHeading: "Masowe postowanie na TikToku",
  tiktokNote: "Ceny w dolarach amerykańskich, jak w cenniku. Liczba oznacza opublikowane wideo, nie wyświetlenia.",
  igHeading: "Instagram Reels",
  igNote: "Ceny w euro, jak w cenniku. Powyżej 125 000 Reels opublikowana stawka to €0,026 za Reels.",
  quoteBandTitle: "Charting i clipping wyceniamy osobno",
  quoteBandBody: "Nie ma publicznego cennika chartingu ani clippingu. Zakres zależy od wydania, wycinków, platform i terminu. Prosimy o brief — odezwiemy się z wyceną.",
  faqTitle: "Pytania",
  related: "Powiązane",
  processTitle: "Jak startuje kampania",
  processIntro: "Te same cztery kroki dotyczą masowego postowania, chartingu i clippingu. Nic nie rusza, dopóki zakres nie jest uzgodniony.",
  steps: [
    { title: "Prosimy o brief", text: "Przez formularz, e-mail albo Telegram. Prosimy o plik lub link, platformy oraz pakiet albo informację, że potrzebna jest wycena." },
    { title: "Uzgodnienie zakresu", text: "Potwierdzamy, co zostanie opublikowane, gdzie i w jakiej liczbie. Nie prosimy o login do własnych kont." },
    { title: "Publikacja", text: "Większość kampanii jest w pełni opublikowana w ciągu 24–72 godzin od otrzymania wideo i uzgodnienia zakresu." },
    { title: "Raport z uzgodnień", text: "W briefie prosimy napisać, jakie liczby mają wrócić. Nie obiecujemy miejsca na liście ani sumy wyświetleń." },
  ],
  inquiryTitle: "Złóż zapytanie",
  inquiryLead: "Wystarczy krótki brief: imię, e-mail, usługa i materiał do publikacji.",
  contactAsideTitle: "Kontakt z MediaMass",
  contactAside: "Zapytania czytamy z formularza, z e-maila i z Telegramu. Prosimy podać usługę i, jeśli jest już wybrany, pakiet.",
  homeBandTitle: "Opublikowane ceny albo wycena",
  homeBandBody: "Masowe postowanie na TikToku i Instagramie ma publiczny cennik. Charting i clipping wyceniamy przy każdym wydaniu.",
  proofTitle: "Wybrane realizacje",
  backHome: "Wróć na stronę główną",
  skip: "Przejdź do treści",
  notFoundTitle: "Tej strony nie ma w serwisie",
  notFoundBody: "Adres mógł się zmienić. Prosimy otworzyć stronę główną w swoim języku albo przejść od razu do kontaktu.",
};

const pages = {
  home: {
    kind: "home",
    short: "Strona główna",
    title: "Masowe postowanie, charting i clipping | MediaMass",
    description: "Masowe postowanie, charting i clipping na TikToku, w Reels i Shorts. Na świecie. Cennik albo wycena. MediaMass.",
    kicker: "MediaMass · na całym świecie",
    h1: "Masowe postowanie, charting i clipping tam, gdzie liczy się zasięg.",
    lead: "MediaMass publikuje krótkie wideo w dużej sieci kont na TikToku i Instagramie. To masowe postowanie (mass posting). Wokół premiery muzycznej układa kampanie charting — dystrybucję w wybranym tygodniu, bez obietnicy miejsca na liście — i prowadzi clipping, czyli krótkie wycinki na TikToku, w Reels i Shorts.",
    facts: [
      { value: "250 000", label: "wideo dziennie na górze opublikowanego zakresu, zależnie od pakietu" },
      { value: "24–72 godz.", label: "typowy czas pełnej publikacji po wideo i uzgodnionym zakresie" },
      { value: "2 cenniki", label: "ceny publiczne: TikTok w dolarach, Reels w euro" },
      { value: "Cały świat", label: "zapytania przyjmujemy w dowolnym języku" },
    ],
    sections: [
      {
        type: "cards",
        h2: "Trzy usługi, jeden brief",
        intro: "Prosimy wybrać pracę pasującą do materiału, który już jest. Jeśli wybór nie jest pewny, wystarczy napisać o tym w zapytaniu — wskażemy jedną usługę.",
        cards: [
          { title: "Masowe postowanie", text: "Wideo ukazuje się wiele razy w sieci TikToka albo Instagrama. Kupuje się liczbę publikacji. Pakiety zaczynają się od 1000 i sięgają 1 000 000 na TikToku.", href: "massPosting", label: "Masowe postowanie" },
          { title: "Charting", text: "Kampania prowadzona od premiery. Dystrybucję układamy wokół dźwięku i tygodnia, w którym ma się pojawić uwaga. Miejsce na liście nie jest pozycją faktury.", href: "charting", label: "Charting" },
          { title: "Clipping", text: "Krótkie wycinki dłuższego materiału publikowane na TikToku, w Reels i Shorts. Dystrybucję robią twórcy i clipperzy. Cena wynika z briefu.", href: "clipping", label: "Kampanie clipping" },
        ],
      },
      {
        type: "prose",
        h2: "Co naprawdę kupuje cena",
        paragraphs: [
          "Pakiet masowego postowania podaje liczbę publikacji. Ta liczba jest dostawą: ile razy wideo zostanie opublikowane. Nie jest obietnicą wyświetleń, obserwujących, odtworzeń ani miejsca na liście.",
          "Regulamin mówi to samo językiem prawnym: MediaMass nie gwarantuje konkretnego zasięgu ani wskaźnika zaangażowania. Platformy mogą zmieniać zasady, ograniczać publikację albo usuwać posty. Jeśli briefu nie da się zrealizować, powiemy o tym.",
          "Nie bierzemy też loginu do kont osobistych ani kont wytwórni. Kampanie idą w sieci MediaMass. Własne profile zostają u klienta.",
        ],
      },
      {
        type: "prose",
        h2: "Kto przysyła materiał",
        paragraphs: [
          "Artyści, wytwórnie, menedżerowie, marki i twórcy, którzy mają już wideo, dźwięk albo dłuższy materiał do pocięcia. Prawa są potrzebne do wszystkiego, co publikujemy, łącznie z muzyką. Jeśli prawa są niejasne, prosimy napisać o tym przed startem.",
          "Odbiorcy mogą być wszędzie. Serwis jest publikowany w 16 językach, żeby brief dało się czytać w języku pracy. Gdy odbiorcą jest polska publiczność, tekst na ekranie i podpis powinny być po polsku. Prosimy dołączyć ten tekst do pliku. Jeśli go nie ma, prosimy wskazać język.",
        ],
        bullets: [
          "Jedno wideo do powtórzenia: zaczynamy od [masowego postowania](page:massPosting).",
          "Utwór i tydzień, który ma znaczenie: zaczynamy od [chartingu](page:charting) albo [promocji muzyki](page:music).",
          "Długi materiał, z którego ma powstać wiele krótkich wycinków: zaczynamy od [clippingu](page:clipping).",
        ],
      },
    ],
    faqs: [
      { q: "Czym jest masowe postowanie?", a: "To samo wideo ukazuje się na wielu kontach, a nie raz na koncie zamawiającego. MediaMass sprzedaje to jako liczbę publikacji na TikToku albo Instagramie. Cennik zaczyna się od 1000 publikacji." },
      { q: "Czy miejsce na liście jest gwarantowane?", a: "Nie. Kampania charting ma postawić wydanie przed ludźmi w wybranym oknie. Odtworzenia, wyświetlenia i miejsca na listach zależą od muzyki, montażu i platform. Bierzemy na siebie uzgodnioną dystrybucję, nie pozycję." },
      { q: "Jak szybko startuje kampania?", a: "Większość kampanii jest w pełni opublikowana w ciągu 24–72 godzin od otrzymania wideo i uzgodnienia zakresu." },
      { q: "Czy można pisać w innym języku niż angielski?", a: "Tak. Formularz działa w dowolnym języku, można też przełączyć język serwisu. Zapytanie trafia do tej samej skrzynki: info@masspost.store." },
    ],
  },
  massPosting: {
    kind: "service",
    short: "Masowe postowanie",
    title: "Masowe postowanie (2026) | MediaMass",
    description: "Masowe postowanie na TikToku i Instagramie. Wideo w podanej liczbie publikacji, zwykle w 24–72 godziny. Cennik jest na stronie.",
    kicker: "Usługa · masowe postowanie",
    h1: "Masowe postowanie na TikToku i Instagramie.",
    lead: "Masowe postowanie to dystrybucja o podanym wolumenie. Przysyłane jest jedno wideo. MediaMass publikuje je w sieci kont tyle razy, ile obejmuje wybrany pakiet.",
    sections: [
      {
        type: "prose",
        h2: "Co jest kupowane",
        paragraphs: [
          "Liczba w pakiecie to liczba publikacji. Pakiet TikTok 30 000 oznacza 30 000 publikacji tego wideo, nie 30 000 gwarantowanych wyświetleń. Publikacje rozkładają się w oknie kampanii, a nie wychodzą w jednej sekundzie. Zwykłe okno, po pliku i uzgodnionym zakresie, to 24–72 godziny.",
          "Pakiety TikTok idą od 1000 wideo za $79 do 1 000 000 wideo za $11 999. Instagram Reels idą od 1000 Reels za €139 do 250 000 Reels za €6500. Pełna lista, razem z tym, co dokładają kolejne progi, jest na stronie [cennika](page:pricing).",
          "Od 30 000 publikacji w pakiecie są własne hashtagi i dedykowany opiekun. Od 125 000 na TikToku wchodzą własne podpisy. Własny podpis można przysłać na każdym progu. Gdy odbiorcą jest polska publiczność, podpis i tekst na ekranie powinny być po polsku.",
        ],
      },
      {
        type: "prose",
        h2: "TikTok i Instagram to różne zlecenia",
        paragraphs: [
          "[Masowe postowanie na TikToku](page:tiktok) jest wycenione w dolarach amerykańskich i ma wyższą skalę, do miliona publikacji. [Instagram Reels](page:instagram) jest wyceniony w euro, do 250 000 Reels, z opublikowaną stawką €0,026 za Reels od 125 000 w górę.",
          "TikTok ma sens, gdy liczą się dźwięk i karta Dla Ciebie. Instagram — gdy wideo ma żyć także jako Reels. Wiele premier robi oba. Wystarczy napisać o tym w briefie, a policzymy oba pakiety razem.",
        ],
      },
      {
        type: "prose",
        h2: "Czym masowe postowanie nie jest",
        paragraphs: [
          "To nie kampania clipping. Clipping tnie dłuższy materiał na wiele różnych krótkich wycinków i publikuje je na TikToku, w Reels i Shorts. Masowe postowanie powtarza jedno dostarczone wideo. Jeśli potrzebne są oba, prosimy przeczytać [kampanie clipping](page:clipping) i wskazać, który materiał do której pracy należy.",
          "To także nie obietnica, że dźwięk wejdzie w trend albo utwór trafi na listę. O takich skutkach piszemy przy [chartingu](page:charting). Faktura za masowe postowanie obejmuje publikacje.",
        ],
        bullets: [
          "Prawa do wideo i audio muszą być po stronie zlecającego.",
          "Hasło do własnego TikToka albo Instagrama nie jest nam potrzebne.",
          "Platformy mogą usuwać posty albo ograniczać dostarczenie. To ograniczenie jest w regulaminie.",
          "Treści nielegalne, obraźliwe albo naruszające prawa odrzucamy.",
        ],
      },
      {
        type: "prose",
        h2: "Jak dobrać wolumen",
        paragraphs: [
          "Mniejszy próg ma sens, jeśli takiej dystrybucji jeszcze nie było i trzeba zobaczyć, jak niesie się montaż. 1000 i 5000 to rozmiary próbne. Wyżej warto iść wtedy, gdy montaż jest już tym, który ma być powtarzany.",
          "Próg 30 000 ma znacznik „Popularny” na obu listach, bo jako pierwszy dokłada dedykowanego opiekuna i własne hashtagi. 250 000 na TikToku i 125 000 na Instagramie mają znacznik „Najlepsza wartość” w opublikowanym cenniku. Większy wolumen sam nie jest lepszy, jeśli pierwsze trzy sekundy są słabe. Najpierw montaż, potem najwyższy próg.",
        ],
      },
    ],
    faqs: [
      { q: "Czy wideo wychodzi na moim koncie?", a: "Nie. Publikacje idą w sieci MediaMass. Własne konta zostają u zlecającego. O ich hasła nie prosimy." },
      { q: "Czy da się publikować w moim języku?", a: "Tak. Prosimy przysłać podpis, hashtagi i tekst na ekranie. Używamy tego, co przychodzi. Gdy odbiorcą jest polska publiczność, tekst na ekranie i podpis powinny być po polsku. Pisanie podpisu wchodzi od progu 125 000 na TikToku i od progu 125 000 na Instagramie." },
      { q: "Czy wszystkie posty wychodzą naraz?", a: "Nie. Dostawa jest rozłożona na okno kampanii, zwykle 24–72 godziny po pliku i uzgodnionym zakresie." },
      { q: "Co przysłać?", a: "Plik wideo albo link, podpis, hashtagi, wybrany pakiet i datę, która ma znaczenie. Do pierwszej odpowiedzi wystarczy link prywatny." },
    ],
  },
  tiktok: {
    kind: "service",
    short: "Postowanie na TikToku",
    title: "Masowe postowanie na TikToku (2026) | MediaMass",
    description: "Masowe postowanie na TikToku od 1000 do 1 000 000 publikacji. Ceny w dolarach, skład progów i sposób briefu.",
    kicker: "Usługa · TikTok",
    h1: "Masowe postowanie na TikToku, od 1000 do 1 000 000 publikacji.",
    lead: "Kampania masowego postowania na TikToku publikuje wideo w sieci TikTok MediaMass. Wybiera się liczbę publikacji. Opublikowany cennik biegnie od $79 do $11 999.",
    sections: [
      {
        type: "prose",
        h2: "Opublikowane progi",
        paragraphs: [
          "1000 publikacji kosztuje $79 i obejmuje masową dystrybucję, konta sieci TikTok, publikację 24/7 i podstawową analitykę. 5000 kosztuje $199, a 15 000 kosztuje $399; oba progi dokładają priorytetowe wsparcie. 30 000 kosztuje $749, ze znacznikiem „Popularny”, i dokłada własne hashtagi oraz dedykowanego opiekuna. 60 000 kosztuje $1299 z tym samym składem.",
          "125 000 kosztuje $2199 i dokłada wsparcie VIP oraz własne podpisy. 250 000 kosztuje $3999, ze znacznikiem „Najlepsza wartość”, i dokłada priorytetowy harmonogram oraz gwarancję unikalnego wideo. 500 000 kosztuje $6999. 1 000 000 kosztuje $11 999. Skład progu 250 000 obowiązuje też na tych dwóch najwyższych. Całość jest na stronie [cennika](page:pricing).",
        ],
      },
      {
        type: "prose",
        h2: "Co przygotować pod TikToka",
        paragraphs: [
          "Prosimy o wideo pionowe. Pierwsze sekundy muszą być czytelne bez podpisu, bo wiele osób ogląda najpierw bez dźwięku, a potem z dźwiękiem. Jeśli kampania jest pod utwór, prosimy napisać, czy ma być użyty oficjalny dźwięk, i przysłać link. Jeśli linku jeszcze nie ma, też prosimy o tym napisać.",
          "Podpis pisze się w języku odbiorców, nie w języku studia. Gdy odbiorcą jest polska publiczność, tekst na ekranie i podpis powinny być po polsku. Niemiecki rap skierowany do Niemiec nie powinien wychodzić z samym angielskim podpisem, chyba że to świadoma decyzja. Hashtagi prosimy wpisać w brief. Od 30 000 publikacji własne hashtagi są w pakiecie; poniżej prosimy przysłać je samodzielnie.",
          "Prosimy podać dzień, w którym publikacje mają być na rynku. Większość kampanii jest w pełni opublikowana w ciągu 24–72 godzin od uzgodnionego zakresu. Jeśli data wgrania na serwisy streamingowe jest stała, liczymy wstecz od tej daty i piszemy przed tygodniem premiery, nie w jej poranek.",
        ],
      },
      {
        type: "prose",
        h2: "Jak to stoi obok chartingu i clippingu",
        paragraphs: [
          "Masowe postowanie na TikToku jest produktem wolumenu. [Charting](page:charting) jest produktem premiery: podobna dystrybucja, ułożona wokół dźwięku i tygodnia, wyceniana, a nie brana z jednego progu. [Clipping](page:clipping) ma inny kształt: wiele krótkich cięć, także YouTube Shorts, a nie jeden powtarzany plik.",
          "Jeśli gotowe jest tylko jedno wideo na TikToka, bierze się próg z tej listy. Jeśli jest utwór i sterta surowego materiału, prosimy o clipping albo o brief łączony. Jednego drugim po cichu nie podmienimy.",
        ],
      },
    ],
    faqs: [
      { q: "Czy ceny są w dolarach?", a: "Tak. Pakiety TikTok są podane w dolarach amerykańskich, od $79 za 1000 publikacji do $11 999 za 1 000 000. Instagram to osobna lista w euro." },
      { q: "Czy 250 000 publikacji oznacza 250 000 wyświetleń?", a: "Nie. Oznacza 250 000 publikacji. Wyświetlenia zależą od wideo i od TikToka. Liczby wyświetleń na tej liście nie sprzedajemy." },
      { q: "Od którego progu jest opiekun?", a: "Dedykowany opiekun wchodzi od 30 000 publikacji. Wsparcie VIP zaczyna się od 125 000." },
      { q: "Czy można też opublikować Reels?", a: "Tak, jako osobny [pakiet Instagrama](page:instagram). Prosimy wymienić oba w jednym zapytaniu, żeby terminy się zeszły." },
    ],
  },
  instagram: {
    kind: "service",
    short: "Reels na Instagramie",
    title: "Masowe postowanie Reels na Instagramie | MediaMass",
    description: "Masowe postowanie Instagram Reels od 1000 do 250 000 Reels. Ceny w euro, skład pakietów i sposób zamówienia kampanii.",
    kicker: "Usługa · Instagram",
    h1: "Masowe postowanie Instagram Reels, ceny w euro.",
    lead: "Lista Instagrama publikuje wideo jako Reels w sieci Instagram MediaMass. Wolumeny idą od 1000 do 250 000 Reels. Ceny idą od €139 do €6500.",
    sections: [
      {
        type: "prose",
        h2: "Opublikowane progi",
        paragraphs: [
          "1000 Reels kosztuje €139: masowa dystrybucja, konta sieci Instagram, publikacja 24/7 i podstawowa analityka. 5000 kosztuje €399, a 15 000 kosztuje €749, oba z priorytetowym wsparciem. 30 000 kosztuje €1199, ze znacznikiem „Popularny”, i dokłada własne hashtagi oraz dedykowanego opiekuna. 60 000 kosztuje €1999 z tym samym składem.",
          "125 000 kosztuje €3250, ze znacznikiem „Najlepsza wartość”, przy opublikowanej stawce €0,026 za Reels. Dochodzą wsparcie VIP, własne podpisy, priorytetowy harmonogram i gwarancja unikalnego wideo. 250 000 kosztuje €6500 przy tej samej stawce i z tym samym składem. Powyżej 125 000 niestandardowy wolumen można omówić od tych €0,026. Tabela jest na stronie [cennika](page:pricing).",
        ],
      },
      {
        type: "prose",
        h2: "Czym brief na Reels się różni",
        paragraphs: [
          "Prosimy o ten sam plik pionowy, który zostałby opublikowany samodzielnie, albo o zgodę na plik z TikToka, jeśli już pasuje. Warto napisać, czy klatka okładki ma znaczenie. Podpis i hashtagi pisze się w języku odbiorców. Tekst na ekranie, jeśli jest, powinien być w tym samym języku. Gdy odbiorcą jest polska publiczność, podpis i tekst na ekranie powinny być po polsku.",
          "Instagram i TikTok nie zachowują się jak jedna sieć. Liczba publikacji na jednej nie jest liczbą na drugiej. Jeśli potrzebne są obie, zamawia się obie i pisze, czy mają iść w tym samym oknie 24–72 godzin.",
          "Masowe postowanie Reels nadal jest powtórzeniem jednego wideo. To nie zestaw cięć zrobionych przez twórców. Do tego służy [kampania clipping](page:clipping), która obejmuje też YouTube Shorts.",
        ],
      },
      {
        type: "prose",
        h2: "Prawa i konta",
        paragraphs: [
          "Potrzebne są prawa do obrazu i do audio. Wyciek, sampl bez zgody albo ściągnięty zapis koncertu to powód, żeby zatrzymać pracę. Regulamin kładzie tę odpowiedzialność na zlecającego, a my dopytamy, jeśli coś wygląda niejasno.",
          "Dostępu do Instagrama marki albo artysty nigdy nie potrzebujemy. Kampania idzie w naszej sieci. Jeśli celem jest też wzrost jednego konta oficjalnego, prosimy o tym napisać: dystrybucja może wskazać je podpisem i oznaczeniem, ale nie loguje się jako właściciel konta.",
        ],
      },
    ],
    faqs: [
      { q: "Dlaczego Instagram jest w euro, a TikTok w dolarach?", a: "Tak opublikowany jest cennik. Na stronie nie przeliczamy jednej waluty na drugą. Jedno zapytanie może objąć obie platformy." },
      { q: "Co znaczy €0,026 za Reels?", a: "Od 125 000 Reels w górę opublikowana stawka to €0,026 za Reels. 125 000 Reels to €3250. 250 000 Reels to €6500." },
      { q: "Czy opiekun jest w pakiecie?", a: "Od 30 000 Reels w górę tak. Wsparcie VIP, własne podpisy, priorytetowy harmonogram i gwarancja unikalnego wideo zaczynają się od 125 000." },
      { q: "Czy podpis może być w innym języku?", a: "Tak. Prosimy go przysłać. Gdy odbiorcą jest polska publiczność, tekst na ekranie i podpis powinny być po polsku. Pisanie podpisu wchodzi dopiero od progu 125 000; poniżej tekst podaje zlecający." },
    ],
  },
  charting: {
    kind: "service",
    short: "Charting",
    title: "Kampanie charting (2026) | MediaMass",
    description: "Kampanie charting przy premierach muzycznych. Krótka dystrybucja w wybranym oknie. Miejsca na liście nie obiecujemy. Prosimy o wycenę.",
    kicker: "Usługa · charting",
    h1: "Kampanie charting pod premierę, nie pod gwarantowane miejsce.",
    lead: "Kampania charting stawia nagranie przed ludźmi w określonym tygodniu przez krótkie wideo. MediaMass uzgadnia dystrybucję. Miejsca na liście MediaMass nie uzgadnia.",
    sections: [
      {
        type: "prose",
        h2: "Co ludzie nazywają chartingiem",
        paragraphs: [
          "Wytwórnie i menedżerowie używają tego słowa wobec różnych list: list Spotify, list Apple Music, stron dźwięku na TikToku oraz list gatunkowych i krajowych w innych serwisach streamingowych. To nie jest jedna lista i nie steruje nią agencja.",
          "To, czym agencja naprawdę dysponuje, jest węższe. Możemy opublikować wideo albo wycinki z Państwa dźwiękiem, w wybranym oknie i w uzgodnionym wolumenie. Słuchacze, zapisy, dodania do playlist i miejsca na listach dzieją się potem — jeśli się dzieją. Regulamin już mówi, że konkretnego zasięgu ani wskaźnika zaangażowania nie gwarantujemy. Warto przeczytać to przed briefem.",
        ],
      },
      {
        type: "prose",
        h2: "Czego potrzebuje brief charting",
        paragraphs: [
          "Nagranie, linki streamingowe i link do dźwięku TikTok, jeśli istnieje. Terytoria i języki, które mają znaczenie. Data, od której nagranie jest dostępne. Wideo pionowe albo materiał, który można omówić jako [clipping](page:clippingMusic). Każda linia, której nie może być na ekranie.",
          "Prosimy nazwać listę. „Niech wejdzie na listę” nie jest briefem. „Spotify w Meksyku, premiera w piątek, podpisy po hiszpańsku, tylko oficjalny dźwięk” jest briefem. Wyceniamy od tego, razem z wolumenem [masowego postowania](page:massPosting), jeśli też jest potrzebny. Gdy odbiorcą jest polska publiczność, tekst na ekranie i podpis powinny być po polsku.",
        ],
      },
      {
        type: "prose",
        h2: "Jak liczymy cenę",
        paragraphs: [
          "W publicznym cenniku nie ma pozycji charting. Masowe postowanie na TikToku i Instagramie ma stałe progi. Kampanię charting wyceniamy, bo mieszanka się zmienia: jedna platforma albo trzy, jedno wideo albo zestaw wycinków, jeden kraj albo kilka, jeden tydzień albo dłuższy bieg.",
          "Jeśli wiadomo, że potrzeba 30 000 publikacji na TikToku i nic więcej, osobna wycena nie jest potrzebna. Zamawia się [pakiet TikTok](page:tiktok). Chartingiem nazywamy pracę wtedy, gdy przedmiotem jest premiera, a nie pojedynczy próg.",
        ],
        bullets: [
          "Oficjalny dźwięk na publikacjach, żeby odtworzenia zbierały się na jednej stronie dźwięku.",
          "Podpisy w języku każdego nazwanego terytorium. Dla polskiej publiczności: tekst na ekranie i podpis po polsku.",
          "Data startu związana z premierą streamingową, nie z dniem, w którym plik akurat dojdzie.",
          "Pisemna notatka, co wróci w raporcie, uzgodniona przed pierwszą publikacją.",
        ],
      },
      {
        type: "prose",
        h2: "Jak czytać dowolną ofertę charting",
        paragraphs: [
          "Warto zapytać, co jest sprzedawane: publikacje, wycinki czy pozycja. Co się dzieje, gdy platforma zdejmie część postów. Czy ruszane są własne konta. Która lista i w którym kraju. Jeśli odpowiedzią na pytanie o pozycję jest obietnica, prosimy porównać ją z naszym regulaminem. Takiej obietnicy nie złożymy.",
          "Praktyczny opis jest na stronie [jak działa charting](page:guideCharting). Planowanie pod muzykę jest w [promocji muzyki](page:music).",
        ],
      },
    ],
    faqs: [
      { q: "Czy da się wstawić utwór na listę Spotify?", a: "Możemy poprowadzić dystrybucję wokół premiery. Wstawić utworu na listę nie możemy. Pozycję ustala platforma na podstawie słuchania, którego nie kontrolujemy." },
      { q: "Czy obejmujecie dźwięki TikTok i listy streamingowe?", a: "Brief może nazwać TikToka, Spotify, Apple Music albo inny serwis, który ma znaczenie. Dostawą nadal jest uzgodniona krótka dystrybucja, nie edycja wewnątrz listy tego serwisu." },
      { q: "Czy jest stała cena chartingu?", a: "Nie. Masowe postowanie ma cennik. Charting wyceniamy z briefu. Prosimy przysłać nagranie, datę i terytoria." },
      { q: "Jak wcześnie warto pisać?", a: "Przed tygodniem premiery. Sama publikacja zwykle mieści się w 24–72 godzinach po wideo i uzgodnionym zakresie, ale montaż i link do dźwięku zajmują dłużej." },
    ],
  },
  music: {
    kind: "service",
    short: "Promocja muzyki",
    title: "Promocja muzyki (2026) | MediaMass",
    description: "Promocja muzyki dla artystów i wytwórni: TikTok, Instagram, charting i clipping wokół premiery. Prosimy o wycenę.",
    kicker: "Usługa · muzyka",
    h1: "Promocja muzyki zbudowana z dystrybucji, nie z hasła.",
    lead: "Przy nagraniu promocja w MediaMass oznacza konkretny plan: masowe postowanie, brief charting, kampanię clipping albo mieszankę. Utwór musi być taki, do którego wydania są prawa.",
    sections: [
      {
        type: "prose",
        h2: "Co przysłać przy premierze",
        paragraphs: [
          "Prosimy o link do mastera albo prywatny odsłuch, okładkę, nazwę artysty w docelowym zapisie i datę, od której utwór jest w serwisach streamingowych. Jeśli dźwięk TikTok już istnieje, prosimy o URL. Jeśli nie, prosimy napisać, kto go utworzy i kiedy.",
          "Prosimy dopisać odbiorców zwykłymi słowami: język, kraje i to, czy wydanie idzie w scenę (klub, rap, piosenka autorska, ścieżka) czy w szeroki feed. Od tego dobieramy podpisy i decydujemy, czy wystarczy jedno powtarzane wideo, czy praca to [clipping muzyczny](page:clippingMusic). Gdy odbiorcą jest polska publiczność, tekst na ekranie i podpis powinny być po polsku.",
        ],
      },
      {
        type: "prose",
        h2: "Trzy zwykłe sposoby prowadzenia wydania",
        paragraphs: [
          "Jedno gotowe wideo pionowe, publikowane wiele razy, to [masowe postowanie na TikToku](page:tiktok), [Instagram Reels](page:instagram) albo oba. Próg można wybrać samodzielnie z cennika.",
          "Tydzień premiery, dźwięk, który ma być użyty, i terytorium, które ma znaczenie, to [kampania charting](page:charting). Jest wyceniana.",
          "Wywiady, ujęcia na żywo, zdjęcia ze studia albo długi teledysk, z którego ma powstać wiele różnych wycinków, to clipping. Clipperzy publikują te cięcia na TikToku, w Reels i Shorts. To też wycena, opisana na stronie [clippingu muzycznego](page:clippingMusic).",
        ],
      },
      {
        type: "prose",
        h2: "Język, terytorium i termin",
        paragraphs: [
          "Kampania może iść do odbiorców gdziekolwiek. Podpis powinien do nich pasować. Hook po portugalsku brazylijskim i po portugalsku europejskim nie zawsze są wymienne; jeśli jest preferencja, prosimy ją zapisać. To samo dotyczy hiszpańskiego w Hiszpanii i w Ameryce Łacińskiej oraz chińskiego uproszczonego, jeśli o taką publiczność chodzi. Dla polskiej publiczności tekst na ekranie i podpis są po polsku.",
          "Nie rezerwuje się najwyższego wolumenu na poranek premiery, jeśli wideo wciąż się eksportuje. Najpierw uzgadniamy plik, dźwięk i zakres. Odliczanie 24–72 godzin startuje wtedy, nie w chwili pierwszego e-maila.",
        ],
      },
    ],
    faqs: [
      { q: "Czy promujecie utwory spoza Spotify?", a: "Tak, jeśli jest legalne miejsce, do którego mają iść słuchacze, i wideo, które można opublikować. Prosimy o link docelowy. Rozmowa o listach ma sens tylko tam, gdzie taka lista dla tego wydania istnieje." },
      { q: "Czy menedżer może pisać o kilku artystach?", a: "Tak. Jedno zapytanie może opisać więcej niż jedną premierę. Prawa prosimy trzymać jasno przy każdej." },
      { q: "Czy piszecie podpisy?", a: "Prosimy je przysłać, jeśli już są. Własne podpisy wchodzą w wyższe progi masowego postowania. W wycenianym chartingu albo clippingu język podpisu jest częścią zakresu. Dla polskiej publiczności jest to polski." },
      { q: "Czy bierzecie udział w masterze?", a: "Opublikowane ceny masowego postowania są opłatą za publikacje, nie punktami na masterze. Wyceniana kampania też jest opłatą, chyba że inny układ został spisany. Własności nagrania nie zakładamy." },
    ],
  },
  clipping: {
    kind: "service",
    short: "Clipping",
    title: "Kampanie clipping na krótkie wideo | MediaMass",
    description: "Kampanie clipping: krótkie wycinki na TikToku, w Reels i YouTube Shorts. Jak wygląda brief i jak poprosić o wycenę.",
    kicker: "Usługa · clipping",
    h1: "Kampanie clipping na TikToku, w Reels i Shorts.",
    lead: "Kampania clipping zamienia dłuższy materiał w wiele krótkich wycinków i publikuje je na TikToku, w Instagram Reels i YouTube Shorts. Publikują twórcy i clipperzy. Cena jest wyceną.",
    sections: [
      {
        type: "prose",
        h2: "Czym clipping różni się od masowego postowania",
        paragraphs: [
          "[Masowe postowanie](page:massPosting) powtarza jedno już skończone wideo. Clipping zaczyna się od czegoś dłuższego — utworu, teledysku, podcastu, transmisji, wywiadu, filmu o produkcie — i tnie to na krótkie kawałki, które mogą żyć osobno.",
          "Te kawałki wychodzą na TikToku, w Reels i Shorts. Chodzi o powtórzenie z różnorodnością: więcej niż jedno otwarcie, jedna długość i jeden typ konta. Jeden plik powtórzony tysiąc razy to druga usługa. Prosimy napisać, która jest potrzebna, albo poprosić o obie.",
        ],
      },
      {
        type: "prose",
        h2: "Co można przysłać",
        paragraphs: [
          "Prosimy o długi materiał i, jeśli są znane, momenty, które mają być wycinkami: hook, zdanie, kadr, drop. Jeśli nie są znane, wystarczy tak napisać — przed publikacją powiemy, co cięlibyśmy.",
          "Prosimy też o cel. Przy muzyce jest to zwykle oficjalny dźwięk i link streamingowy. Przy produkcie albo programie — konto albo strona, którą ma nazwać podpis. Przy podcaście — URL odcinka. Wycinki bez celu zostają tylko wycinkami. Gdy odbiorcą jest polska publiczność, tekst na ekranie i podpis powinny być po polsku.",
        ],
        bullets: [
          "Muzyka: brief [clippingu muzycznego](page:clippingMusic), z oficjalnym dźwiękiem.",
          "Rozmowa i wywiady: prosimy nazwać linijki, których nie wolno wyrywać z kontekstu.",
          "Produkty i marki: prosimy nazwać, czego nie może być obok produktu.",
          "Materiał na żywo: prosimy potwierdzić prawo do ponownej publikacji.",
        ],
      },
      {
        type: "prose",
        h2: "Zakres, wycena i czego nie wymyślimy",
        paragraphs: [
          "Clippingu nie ma w publicznym cenniku, bo 20-sekundowy klip produktu i trzytygodniowa kampania muzyczna to nie ta sama praca. Prosimy o platformy, języki, przybliżoną liczbę wycinków i daty. Odpowiadamy zakresem i ceną.",
          "Nie wymyślimy na tę stronę liczby twórców, gwarancji wyświetleń ani studium przypadku. Jeśli w wycenie ma być liczba — ile wycinków wyjdzie, platformy, języki, początek i koniec — prosimy poprosić o nią na piśmie. Raport powinien zgadzać się z tą listą, nie z szablonem, którego nie uzgodniliśmy.",
        ],
      },
      {
        type: "prose",
        h2: "Języki i feedy",
        paragraphs: [
          "Wycinek, który stoi na mowie, musi być w języku feedu albo z napisami w tym języku. Napisy prosimy przysłać, jeśli są. Gdy odbiorcą jest polska publiczność, tekst na ekranie i podpis powinny być po polsku. Kadr bez mowy może pojechać dalej, ale podpis i tak potrzebuje języka. Prosimy nazwać publiczność. „Globalnie” wystarcza tylko wtedy, gdy angielskie podpisy jako domyślne też są do przyjęcia.",
          "Shorts, Reels i TikTok to trzy wrzuty, nie jeden cross-post, który zawsze zachowuje się tak samo. Wycena powinna powiedzieć, które z trzech są w zakresie. Zostawienie jednego poza zakresem jest decyzją, nie przypadkiem.",
        ],
      },
    ],
    faqs: [
      { q: "Czym jest kampania clipping?", a: "To seria krótkich wycinków, ciętych z dłuższego materiału i publikowanych na TikToku, w Instagram Reels i YouTube Shorts przez twórców i clipperów. To nie ten sam produkt co pakiet masowego postowania, który powtarza jedno gotowe wideo." },
      { q: "Ile kosztuje clipping?", a: "Jest wyceniany. Obok cenników TikToka i Instagrama nie ma progu clippingu. Prosimy przysłać materiał, platformy i daty." },
      { q: "Czy wyświetlenia są gwarantowane?", a: "Nie. Uzgadniamy, co zostanie wyprodukowane i opublikowane. Wyświetlenia nie są liczbą umowną, chyba że pisemna wycena mówi inaczej, a standardowy regulamin liczby zasięgu nie obiecuje." },
      { q: "Czy muzyka i marka mogą iść w jednym briefie?", a: "Tylko jeśli prawa są do obu i brief rozdziela je na tyle, żeby dało się je zatwierdzić. W razie wątpliwości prosimy o dwa zapytania." },
    ],
  },
  clippingMusic: {
    kind: "service",
    short: "Clipping muzyczny",
    title: "Clipping muzyczny (2026) | MediaMass",
    description: "Clipping muzyczny: krótkie wycinki premiery na TikToku, w Reels i Shorts, na oficjalnym dźwięku. Prosimy o wycenę MediaMass.",
    kicker: "Usługa · clipping muzyczny",
    h1: "Kampanie clippingu muzycznego cięte wokół hooka.",
    lead: "Clipping muzyczny bierze premierę — utwór, teledysk, ujęcie na żywo, materiał ze studia — i zamienia najmocniejsze momenty w krótkie wycinki na TikToku, w Reels i Shorts.",
    sections: [
      {
        type: "prose",
        h2: "Dlaczego muzykę się tnie, a nie tylko powtarza",
        paragraphs: [
          "Gotowe wideo pionowe można puścić w masowym postowaniu tak, jak jest. To właściwe narzędzie, gdy montaż już się podoba. Clipping jest właściwy, gdy materiału jest więcej niż na jeden montaż albo gdy utwór ma kilka momentów i jeszcze nie wiadomo, który podchwyci feed.",
          "Każdy wycinek powinien używać oficjalnego dźwięku, gdy celem jest strona dźwięku. Zerwane audio, przyspieszona wersja nieoficjalna albo wycinek bez dźwięku tej strony nie zasilają. Prosimy napisać, jeśli wersje nieoficjalne są zakazane. Traktujemy je jako zakazane, dopóki nie padnie inaczej.",
        ],
      },
      {
        type: "prose",
        h2: "Co wpisać w brief",
        paragraphs: [
          "Linki streamingowe, URL dźwięku, datę premiery i języki. Materiał: teledysk, lyric video, koncert, studio, wywiad albo „tylko audio, obraz trzeba zbudować”. Jeśli obraz trzeba zrobić, bo go nie ma, prosimy napisać o tym na początku. Zmienia to wycenę. Gdy odbiorcą jest polska publiczność, tekst na ekranie i podpis powinny być po polsku.",
          "Prosimy oznaczyć timestampy, które już są pewne: drop na 0:42, linia w drugiej zwrotce, ujęcie publiczności. Z oznaczonego pliku clipperzy pracują szybciej i równiej niż ze zdania „zobaczcie, co myślicie”. Brief i tak jest zatwierdzany przed startem publikacji.",
          "Jeśli potrzebny jest też prosty wolumen jednego głównego montażu, do tego samego zapytania dokłada się pakiet [TikTok](page:tiktok) albo [Instagram](page:instagram). Clipping tej listy nie zastępuje. [Charting](page:charting) to nazwa planu tygodnia premiery, który może objąć oba.",
        ],
      },
      {
        type: "prose",
        h2: "Terytoria i język",
        paragraphs: [
          "Francuski rap i hiszpańskojęzyczny pop nie powinny dzielić jednego podpisu. Kraje podaje się po to, żeby język i odniesienia były trafne, nie dlatego, że udajemy biuro w każdym z nich. Pracujemy na świecie z jednej operacji. Serwis jest przetłumaczony, żeby brief dało się przeczytać. Język wycinków nadal wymaga ludzkiej decyzji. Gdy odbiorcą jest polska publiczność, tekst na ekranie i podpis powinny być po polsku.",
          "Termin premiery waży więcej niż okrągła liczba wycinków. Kampania, która startuje miesiąc po wydaniu, to inna praca niż kampania w dzień premiery. Prosimy napisać, która jest kupowana.",
        ],
      },
    ],
    faqs: [
      { q: "Czy wycinki używają oficjalnego dźwięku?", a: "Tak, gdy jest taki wymóg. Prosimy o link do dźwięku. Nieoficjalnego remixu nie wymyślimy, dopóki nie padnie o to wyraźna prośba, i tylko wtedy, gdy prawa do tego są po stronie zlecającego." },
      { q: "Czy da się ciąć utwór, który nie ma jeszcze wideo?", a: "Czasem. Jeśli obraz trzeba stworzyć, ta praca wchodzi do wyceny. Samo audio, bez planu obrazu, nie jest kampanią clipping." },
      { q: "Czy clipping muzyczny to promocja na Spotify?", a: "Nie. Spotify jest celem. Clipping jest krótką dystrybucją, która może tam prowadzić. Wstawienia na playlistę jako produktu nie sprzedajemy." },
      { q: "Jak poprosić o cenę?", a: "Formularz na stronie [kontaktu](page:contact), usługa clipping. Prosimy podać datę premiery, linki i to, czy TikTok, Reels i Shorts są wszystkie w zakresie." },
    ],
  },
  pricing: {
    kind: "pricing",
    short: "Cennik",
    title: "Cennik masowego postowania (2026) | MediaMass",
    description: "Ceny masowego postowania na TikToku w dolarach i Instagram Reels w euro. Charting i clipping wyceniamy z briefu.",
    kicker: "Cennik",
    h1: "Ceny masowego postowania. Wycena reszty.",
    lead: "Wolumeny TikToka i Instagrama są opublikowane poniżej, w walucie, która już stoi w cenniku. Charting i clipping liczymy przy premierze i zamykamy wyceną.",
    sections: [
      {
        type: "prose",
        h2: "Jak czytać listy",
        paragraphs: [
          "Liczba przy cenie to liczba publikacji. $749 kupuje 30 000 publikacji TikTok, nie 30 000 wyświetleń. €1199 kupuje 30 000 Reels. Regulamin stanowi, że ceny nie obejmują ustawowego podatku VAT oraz że konkretny zasięg albo wskaźnik zaangażowania nie jest gwarantowany.",
          "„Popularny” i „Najlepsza wartość” to znaczniki istniejącego cennika, nie twierdzenie, że te progi działają lepiej przy każdym wideo. Wybiera się wolumen, który uniesie mocne otwarcie, i dopiero potem idzie wyżej. Niestandardowe wolumeny Instagrama powyżej 125 000 można omówić przy opublikowanych €0,026 za Reels.",
        ],
      },
    ],
    faqs: [
      { q: "Czy ceny są negocjowalne?", a: "Opublikowane progi są opublikowanymi progami. Wyceny używamy, gdy praca to charting, clipping albo mieszanka, która nie jest jednym progiem." },
      { q: "Czy pokazujecie ceny w mojej walucie?", a: "Nie. TikTok zostaje w dolarach amerykańskich, Instagram w euro, więc liczba na ekranie jest liczbą z cennika. Przeliczonych cen nie publikujemy." },
      { q: "Co znaczy gwarancja unikalnego wideo?", a: "To składnik górnych progów opublikowanej listy: od 250 000 publikacji TikTok i od 125 000 Reels na Instagramie. To nie jest gwarancja wyświetleń." },
      { q: "Jak się płaci?", a: "Najpierw zapytanie. Płatność ustalamy po uzgodnieniu zakresu. Regulamin opisuje szerzej rozliczenie, VAT i anulowanie." },
    ],
  },
  contact: {
    kind: "contact",
    short: "Kontakt",
    title: "Kontakt z MediaMass – zapytanie o kampanię",
    description: "Zapytanie o masowe postowanie, charting albo clipping. E-mail info@masspost.store, formularz albo Telegram @sennaook.",
    kicker: "Kontakt",
    h1: "Prosimy napisać, co ma zostać opublikowane.",
    lead: "Formularz, adres e-mail i Telegram trafiają w to samo miejsce. Prosimy podać materiał, usługę i termin. Wybór pakietu jest opcjonalny.",
    faqs: [
      { q: "Dokąd idzie formularz?", a: "Na info@masspost.store, ten sam adres, na który można napisać bezpośrednio. Telegram to @sennaook." },
      { q: "Czy można pisać we własnym języku?", a: "Tak. Serwis jest dostępny w 16 językach. Zapytanie może być w dowolnym z nich albo w języku, na który serwis nie jest przetłumaczony." },
      { q: "Czy potrzebne są hasła do mediów społecznościowych?", a: "Nie. Haseł w formularzu prosimy nie przysyłać." },
    ],
  },
  faq: {
    kind: "faq",
    short: "Pytania",
    title: "FAQ: masowe postowanie i charting | MediaMass",
    description: "Proste odpowiedzi o masowym postowaniu, chartingu, clippingu, cenach, terminach, kontach i o tym, czego MediaMass nie gwarantuje.",
    kicker: "Pytania",
    h1: "Pytania, które padają przed kampanią.",
    lead: "Krótkie odpowiedzi, zgodne z regulaminem. Jeśli pytanie jest w istocie briefem, prosimy użyć formularza i dopisać szczegóły tam.",
    sections: [
      {
        type: "prose",
        h2: "Tu warto zacząć przy porównywaniu agencji",
        paragraphs: [
          "Każdemu wykonawcy warto zadać te same cztery pytania. Jaka liczba jest na fakturze: publikacje, wycinki czy pozycja? Czyje konta są używane? Co się dzieje, gdy platforma zdejmie posty? W jakich językach mogą być podpisy? Nasze odpowiedzi są na tej stronie i w [regulaminie](https://masspost.store/nutzungsbedingungen).",
        ],
      },
    ],
    faqs: [
      { q: "Co sprzedaje MediaMass?", a: "Masowe postowanie na TikToku i Instagramie w opublikowanych wolumenach oraz wyceniane kampanie charting i wyceniane kampanie clipping na TikToku, w Reels i Shorts." },
      { q: "Jaki jest największy pakiet TikTok?", a: "1 000 000 publikacji za $11 999. Góra zakresu opisana w regulaminie to do 250 000 wideo dziennie, zależnie od pakietu. Pakiet na milion publikacji to nie jest dostawa w jeden dzień." },
      { q: "Jaki jest największy pakiet Instagrama?", a: "250 000 Reels za €6500, czyli opublikowana stawka €0,026 za Reels. Wolumeny powyżej 125 000 można zamawiać od tej stawki." },
      { q: "Ile trwa publikacja?", a: "Większość kampanii jest w pełni opublikowana w ciągu 24–72 godzin od otrzymania wideo i uzgodnienia zakresu." },
      { q: "Czy wirusowość albo miejsce na liście są gwarantowane?", a: "Nie. Uzgadniamy dystrybucję. Pozycja, wyświetlenia i odtworzenia nie są gwarantowane. Regulamin mówi o tym wprost." },
      { q: "Czy potrzebny jest dostęp do kont zlecającego?", a: "Nie. Kampanie idą w sieci MediaMass. Hasła prosimy nie przysyłać." },
      { q: "Czym są kampanie clipping?", a: "Krótkie wycinki cięte z dłuższego materiału i publikowane na TikToku, w Reels i Shorts przez twórców i clipperów. Są wyceniane, nie stoją w cenniku jako stały pakiet." },
      { q: "Kto może zostać klientem?", a: "Artyści, wytwórnie, menedżerowie, marki i twórcy, którzy mają prawa do treści. Pracujemy na całym świecie. Odmawiamy treści nielegalnych i takich, do których publikacji nie ma praw." },
      { q: "W jakich językach pracujecie?", a: "Serwis jest po angielsku, niemiecku, hiszpańsku, francusku, portugalsku, włosku, turecku, arabsku, rosyjsku, polsku, niderlandzku, japońsku, koreańsku, chińsku, w hindi i po indonezyjsku. Zapytania w innych językach też czytamy." },
      { q: "Jak zacząć?", a: "Strona [kontaktu](page:contact), e-mail info@masspost.store albo Telegram @sennaook. Prosimy nazwać usługę, materiał i datę. Gdy odbiorcą jest polska publiczność, podpis i tekst na ekranie powinny być po polsku." },
    ],
  },
  about: {
    kind: "about",
    short: "O firmie",
    title: "O MediaMass – kampanie na świecie",
    description: "MediaMass prowadzi kampanie masowego postowania, chartingu i clippingu na świecie. Co firma podaje o swojej pracy i jak zacząć.",
    kicker: "O firmie",
    h1: "Międzynarodowa firma dystrybucji krótkiego wideo.",
    lead: "MediaMass publikuje wideo w podanych wolumenach na TikToku i Instagramie, układa charting wokół premier muzycznych i prowadzi kampanie clipping na TikToku, w Reels i Shorts. Klienci nie są ograniczeni do jednego kraju.",
    sections: [
      {
        type: "prose",
        h2: "Do czego firma jest zbudowana",
        paragraphs: [
          "MediaMass wyszła z praktycznej obserwacji: nagranie potrafi w kilka dni pojechać dalej na krótkim wideo niż przez długi, tradycyjny cykl prasowy. Firma prowadzi dystrybucję w sieci, którą opisuje jako ponad 250 000 kont TikTok, plus dystrybucję Instagram Reels, i przyjmuje też briefy clipping.",
          "Fakty publiczne są te, które stoją na tej stronie. Do 250 000 wideo dziennie, zależnie od pakietu. Publikacja większości kampanii w ciągu 24–72 godzin od uzgodnionego zakresu. Wsparcie jest oferowane przez całą dobę. Ceny masowego postowania są opublikowane. Charting i clipping są wyceniane. Regulamin podlega prawu Republiki Federalnej Niemiec. Adresu ulicy tu nie publikujemy i ta strona go nie wymyśli.",
        ],
      },
      {
        type: "prose",
        h2: "Jak prowadzona jest praca",
        paragraphs: [
          "Publikacje rozkładają się w oknie kampanii, z przesunięciem w czasie, zamiast jednego zrzutu w tej samej chwili. Treść jest oglądana przed uruchomieniem kampanii. Własne konta klienta nie są potrzebne i nie powinny być przekazywane.",
          "Sieć jest utrzymywana jako bieżąca operacja: konta są odświeżane i dokładane, żeby sieć zostawała używalna. To opis usługi, nie statystyka wyniku. Nazw klientów, logo i wyników na tej stronie nie publikujemy, dopóki — za zgodą — nie trafią do pliku potwierdzeń, który obecnie jest wyłączony.",
        ],
      },
      {
        type: "prose",
        h2: "Na świecie, w językach klientów",
        paragraphs: [
          "Jest jedna operacja, nie strona-wejście na każdy kraj. Serwis jest napisany w 16 językach, żeby artysta w São Paulo, wytwórnia w Seulu i menedżer w Berlinie czytali tę samą ofertę w swoim języku. Oferta nie zmienia się wraz z miastem. Podpis na wideo powinien. Gdy odbiorcą jest polska publiczność, tekst na ekranie i podpis powinny być po polsku.",
          "Jeśli ta strona jest porównywana ze starszą wersją serwisu: adresy krajów przekierowują teraz na pasujący język. Stary angielski adres Argentyny otwiera teraz wersję arabską, bo ta ścieżka jest folderem języka arabskiego. Hiszpański, także dla Argentyny, jest na wersji hiszpańskiej.",
        ],
      },
    ],
    faqs: [
      { q: "Czy MediaMass jest wytwórnią?", a: "Nie. Mastera nie bierzemy jako części standardowego pakietu. Dystrybuujemy i, gdy jest to w briefie, tniemy materiał oraz planujemy kampanię premiery." },
      { q: "Gdzie jest siedziba?", a: "Regulamin wskazuje prawo niemieckie i siedzibę spółki jako miejsce właściwości sądu dla klientów handlowych. Publicznego adresu ulicy na tej stronie nie drukujemy." },
      { q: "Jak się skontaktować?", a: "info@masspost.store, Telegram @sennaook albo [formularz kontaktowy](page:contact)." },
    ],
  },
  guides: {
    kind: "article",
    short: "Poradniki",
    title: "Poradniki: postowanie i clipping | MediaMass",
    description: "Poradniki praktyczne: czym jest masowe postowanie, jak układa się brief charting i jak wycenia się clipping. Tekst MediaMass.",
    kicker: "Poradniki",
    h1: "Warto to przeczytać przed kupnem wolumenu.",
    lead: "Trzy poradniki. Tłumaczą słownictwo, brief i różnicę między liczbą publikacji a wynikiem. To nie jest ranking innych firm.",
    sections: [
      {
        type: "cards",
        h2: "Trzy poradniki",
        cards: [
          { title: "Czym jest masowe postowanie", text: "Definicja przydatna, gdy oferta jest mglista: publikacje a wyświetlenia, własne konto a sieć i co przysłać.", href: "guideMass", label: "Czytaj poradnik" },
          { title: "Jak układa się brief charting", text: "Którą listę Państwo mają na myśli, do czego służy strona dźwięku i dlaczego pozycja nie może być pozycją faktury.", href: "guideCharting", label: "Czytaj poradnik" },
          { title: "Jak działa kampania clipping", text: "Wiele krótkich cięć na TikToku, w Reels i Shorts oraz pytania, na które powinna odpowiedzieć wycena.", href: "guideClipping", label: "Czytaj poradnik" },
        ],
      },
      {
        type: "prose",
        h2: "Po co są te strony",
        paragraphs: [
          "Większość zamieszania na tym rynku bierze się z jednej podmiany: kupujący sądzi, że kupił skutek, a sprzedający dostarczył liczbę publikacji. Te poradniki trzymają obie rzeczy osobno. Gdy przyjdzie czas kupić liczbę albo poprosić o wycenę, następnym krokiem są strony usług i [cennik](page:pricing).",
        ],
      },
    ],
    faqs: [
      { q: "Czy poradniki są niezależnymi recenzjami?", a: "Nie. Napisała je MediaMass o usługach, które MediaMass sprzedaje, żeby brief dało się złożyć bez zgadywania." },
    ],
  },
  guideMass: {
    kind: "article",
    short: "Czym jest postowanie",
    title: "Czym jest masowe postowanie? (2026) | MediaMass",
    description: "Prosty poradnik masowego postowania: czym jest, co liczy pakiet, co przygotować i czego poważny wykonawca nie obiecuje.",
    kicker: "Poradnik",
    h1: "Czym jest masowe postowanie, prostym językiem.",
    lead: "Masowe postowanie znaczy, że jedno wideo ukazuje się na wielu kontach. Kupić można liczbę publikacji. Cała reszta jest skutkiem, nie pozycją cennika.",
    sections: [
      {
        type: "prose",
        h2: "Definicja, która wytrzyma rozmowę sprzedażową",
        paragraphs: [
          "Jeśli wideo publikuje się samodzielnie, istnieje raz, na własnym koncie. Masowe postowanie publikuje to wideo wiele razy, w sieci kont prowadzonej do tego celu. MediaMass sprzedaje powtórzenia jako pakiety: od 1000 do 1 000 000 na TikToku i od 1000 do 250 000 na Instagramie.",
          "Ludzie mylą to z kupowaniem wyświetleń, kupowaniem obserwujących albo „viralem”. To inne zdania. Wyświetlenie to odtworzenie. Obserwujący to subskrypcja konta. Moment viralowy to wzór, który tworzą inni ludzie, gdy coś zobaczą. Publikacja to publikacja. Przy czytaniu oferty warto podkreślić rzeczownik.",
        ],
      },
      {
        type: "prose",
        h2: "Co dzieje się po pliku",
        paragraphs: [
          "Przysyłane są wideo, podpis, hashtagi i pakiet. MediaMass potwierdza zakres. Nie logujemy się jako właściciel konta. Potem publikacje wychodzą w sieci w oknie, które dla większości kampanii wynosi 24–72 godziny po tym potwierdzeniu. Są rozsunięte w czasie. Jedna salwa w tej samej sekundzie nie jest założeniem.",
          "Wyższe progi dokładają pomoc operacyjną: dedykowanego opiekuna od 30 000 publikacji, własne podpisy od 125 000, a na górnych progach gwarancję unikalnego wideo i priorytetowy harmonogram. Te sformułowania są składnikami [cennika](page:pricing). To nie przezwiska liczby wyświetleń.",
        ],
      },
      {
        type: "prose",
        h2: "Dlaczego muzyka tak często mówi o masowym postowaniu",
        paragraphs: [
          "Utwór na TikToku jest też dźwiękiem. Gdy wiele wideo używa jednego dźwięku, strona tego dźwięku staje się miejscem, z którego mogą zacząć nowi słuchacze. Część otwiera serwis streamingowy. Część nie. Serwisy streamingowe mają własne listy i nie oddają pozycji firmie, która opublikowała wideo.",
          "Ten łańcuch — publikacje, potem strona dźwięku, potem może odtworzenia — tłumaczy, dlaczego wytwórnie kupują dystrybucję w tygodniu premiery. Tłumaczy też, dlaczego uczciwa firma nie sprzedaje ostatniego kroku tak, jakby był pierwszym. Jeśli rozmowa naprawdę dotyczy tygodnia premiery, briefem jest [charting](page:charting). Jeśli wideo ma po prostu być powtórzone, briefem jest [masowe postowanie](page:massPosting).",
        ],
      },
      {
        type: "prose",
        h2: "Co przygotować",
        paragraphs: [
          "Wideo pionowe, które ma sens w pierwszych sekundach, z dźwiękiem i bez. Podpis w języku odbiorców. Gdy odbiorcą jest polska publiczność, tekst na ekranie i podpis powinny być po polsku. Hashtagi, które naprawdę mają się pojawić. Data. Dowód, jeśli padnie pytanie, że muzyka i obraz są pod kontrolą zlecającego. Decyzja: TikTok, Instagram albo oba.",
          "Hasła do konta prosimy nie przysyłać. Pliku znalezionego na czyjejś stronie też nie. Nie należy oczekiwać, że próba na 1000 publikacji zachowa się jak próg 250 000. Próba jest po to, żeby obejrzeć montaż, zanim powtórzy się go szerzej.",
        ],
      },
      {
        type: "prose",
        h2: "Pytania, które warto zadać każdemu",
        paragraphs: [
          "Czy liczba to publikacje, czy wyświetlenia? Które platformy? Czy ruszane będą własne konta? Co się dzieje, gdy platforma zdejmie część postów? Czy podpis może być w moim języku? Czy pozycja jest w zakresie? Odpowiedź powinna brzmieć tak, nie albo być liczbą. „Zobaczymy” nie jest dostawą.",
          "Odpowiedzi MediaMass są takie: publikacje; TikTok i Instagram na tej liście; nie, własnych kont nie ruszamy; zdjęcia to ryzyko platformy nazwane w regulaminie; tak, prosimy przysłać podpis, a dla polskiej publiczności po polsku, razem z tekstem na ekranie; nie, pozycja nie wchodzi.",
        ],
      },
    ],
    faqs: [
      { q: "Czy platformy pozwalają na masowe postowanie?", a: "Platformy zmieniają zasady i egzekwują je nierówno. Regulamin mówi, że działamy w ramach API i wytycznych platform oraz że konta mogą zostać ograniczone albo usunięte bez uprzedzenia. Ten fragment warto przeczytać przed zamówieniem." },
      { q: "Czy to to samo co clipping?", a: "Nie. Clipping robi wiele różnych krótkich wideo. Masowe postowanie powtarza jedno. Oba mogą być w jednej kampanii. Liczy się je inaczej." },
      { q: "Gdzie jest niemieckie omówienie starego artykułu?", a: "Starsze artykuły niemieckie przekierowują teraz na niemiecką wersję tego poradnika: [Was ist Mass Posting?](https://masspost.store/de/ratgeber/was-ist-mass-posting/)." },
    ],
  },
  guideCharting: {
    kind: "article",
    short: "Jak działa charting",
    title: "Jak działa kampania charting | MediaMass",
    description: "Jak krótką dystrybucję stawia się wokół premiery, którą listę warto nazwać i dlaczego pozycji się nie sprzedaje.",
    kicker: "Poradnik",
    h1: "Jak naprawdę działa kampania charting.",
    lead: "Charting na tym rynku znaczy planowanie krótkiej dystrybucji wokół premiery. Nie znaczy, że wykonawca wpisuje utwór na listę.",
    sections: [
      {
        type: "prose",
        h2: "Najpierw nazwa listy, potem budżet",
        paragraphs: [
          "„Lista” może oznaczać listę krajową Spotify, listę viral Spotify, listę Apple Music, trend dźwięku na TikToku, listę gatunkową w sklepie tanecznym albo listę radiową. Wejścia są inne. Oferta, która mówi „charting” i nie nazywa listy, jest nastrojem, nie planem.",
          "Prosimy zapisać listę. Potem kraj. Potem datę, od której nagranie jest tam dostępne. Kampania na publiczność hiszpańskojęzyczną z angielskimi podpisami i bez daty premiery nie jest gotowa do wyceny. Dla polskiej publiczności potrzebne są data, tekst na ekranie i podpis po polsku.",
        ],
      },
      {
        type: "prose",
        h2: "Gdzie wchodzi krótkie wideo",
        paragraphs: [
          "Na TikToku nagranie można podpiąć do wideo jako dźwięk. Im więcej wideo używa tego dźwięku, tym łatwiej go znaleźć i tym łatwiej innym ludziom użyć go ponownie. Instagram Reels ma własne podpięcie audio. YouTube Shorts to trzecia powierzchnia. Żadna z nich nie jest Spotify. To miejsca, w których wielu ludzi słyszy utwór, zanim go wyszuka.",
          "Listy streamingowe odpowiadają na słuchanie: odtworzenia, zapisy, powtórki i inne sygnały, których używa serwis. Agencja może spróbować postawić utwór przed większą liczbą ludzi. Serwis decyduje, czy to słuchanie składa się w wiersz listy. MediaMass zaplanuje i opublikuje. Udawać, że prowadzi listę, nie będzie.",
        ],
      },
      {
        type: "prose",
        h2: "Brief, który da się wycenić",
        paragraphs: [
          "Prosimy podać artystę i tytuł, adresy streamingu, adres dźwięku, jeśli istnieje, materiały pionowe, języki, kraje, które mają znaczenie, i tydzień. Prosimy napisać, czy ma iść jedno główne wideo w masowym postowaniu, zestaw [clippingu](page:clippingMusic), czy oba. Dla polskiej publiczności podpisy i tekst na ekranie są po polsku.",
          "Uzgadnia się, co wróci w raporcie. Rozsądne pozycje: opublikowane materiały, platformy, początek i koniec, język podpisu. Raport może też podać liczby publiczne, które widzą obie strony, na przykład stronę dźwięku, ale to obserwacje, nie cel, który jesteśmy winni, chyba że wycena tak mówi. Standardowy regulamin celu zasięgu nie stawia.",
        ],
      },
      {
        type: "prose",
        h2: "Termin",
        paragraphs: [
          "Okno 24–72 godzin jest prawdziwe i zarazem za krótkie, żeby wymyślać w nim strategię. Dźwięk musi istnieć. Montaż musi być zatwierdzony. Podpis musi być w dobrym języku, a dla polskiej publiczności po polsku, razem z tekstem na ekranie. Tę pracę robi się w dniach przed premierą. 24–72 godziny zostawia się na publikację, nie na odkrycie, że w pliku jest zły miks.",
          "Jeśli wydanie już wyszło i chodzi o ponowne zwrócenie uwagi, prosimy tak napisać. Późna kampania może być uczciwa. Późna kampania opisana jako start — nie.",
        ],
      },
      {
        type: "prose",
        h2: "Sygnały ostrzegawcze",
        paragraphs: [
          "Gwarantowane miejsce na liście. Gwarantowana liczba odtworzeń. Prośba o hasło do Spotify albo login do konta artysty. Odmowa powiedzenia, czy liczba w wycenie to publikacje, czy wyświetlenia. Jedna cena, która rzekomo obejmuje „wszystkie platformy, wszystkie kraje, wszystkie listy”.",
          "Tę listę można porównać z tym, co publikujemy. Ceny stałe to tylko progi masowego postowania. Charting jest wyceniany. Haseł nie prosimy. Pozycji nie sprzedajemy. Strona usługi to [charting](page:charting).",
        ],
      },
    ],
    faqs: [
      { q: "Czy Spotify zwraca uwagę na TikToka?", a: "Słuchacze przechodzą między aplikacjami, a serwisy streamingowe publicznie mówią o kulturze krótkiego wideo. To nie jest przełącznik, który agencja może przestawić. Mocniejsze twierdzenie warto traktować jako zdanie sprzedażowe i zapytać, jaka dostawa jest pod spodem." },
      { q: "Czy kampania może celować w jeden kraj?", a: "Tak. Prosimy go nazwać, żeby język i odniesienia były trafne. Publikacje nadal są krótką dystrybucją, nie zakupem listy tego kraju." },
      { q: "Czy dokupić też masowe postowanie?", a: "Gdy jest główny montaż do powtórzenia — tak. Gdy jest tylko surowy materiał, zaczyna się od clippingu i dokłada próg masowego postowania, gdy główny montaż już istnieje." },
    ],
  },
  guideClipping: {
    kind: "article",
    short: "Jak działa clipping",
    title: "Jak działa kampania clipping (2026) | MediaMass",
    description: "Jak kampanie clipping używają krótkich wycinków na TikToku, w Reels i Shorts, czym różnią się od masowego postowania i jak złożyć brief.",
    kicker: "Poradnik",
    h1: "Jak działa kampania clipping.",
    lead: "Clipping oznacza wiele krótkich wideo, ciętych z czegoś dłuższego i publikowanych na TikToku, w Reels i YouTube Shorts. Publikują je twórcy i clipperzy. Kupujący płaci za ten ciąg wycinków.",
    sections: [
      {
        type: "prose",
        h2: "Kształt pracy",
        paragraphs: [
          "Zaczyna się od źródła. Utwór z teledyskiem. Podcast. Set na żywo. Film o produkcie. Wywiad. Ktoś wycina momenty, które mogą zatrzymać widza na kilka sekund. Te cięcia wychodzą jako rodzime krótkie wideo, nie jako jeden identyczny plik powtarzany wielokrotnie.",
          "Ten ostatni punkt jest granicą między clippingiem a [masowym postowaniem](page:guideMass). Masowe postowanie to identyczny plik, wiele razy, w sieci, sprzedawany liczbą publikacji. Clipping to zestaw różnych cięć. MediaMass sprzedaje oba. W ofercie, także w naszej, nie powinny się zlewać.",
        ],
      },
      {
        type: "prose",
        h2: "Dokąd idą wycinki",
        paragraphs: [
          "TikTok, Instagram Reels i YouTube Shorts to trzy powierzchnie, które mamy na myśli przy clippingu. Wycena powinna nazwać, które wchodzą. Dodanie platformy po wycenie jest zmianą zakresu, nie darmowym dodatkiem.",
          "Przy muzyce oficjalny dźwięk łączy wycinki. Warto go wymagać. Prosimy przysłać link. Podpis może podać artystę i tytuł w języku odbiorców. Gdy odbiorcą jest polska publiczność, tekst na ekranie i podpis powinny być po polsku. Wycinek ze złym audio może być oglądalny i nadal chybić jedynego powodu, dla którego kampanię zamówiono.",
        ],
      },
      {
        type: "prose",
        h2: "Co ustalić przed prośbą o cenę",
        paragraphs: [
          "Ile wycinków, choćby widełkami. Które platformy. Które języki. Czy brief będzie zatwierdzany przed publikacją. Czego nie wolno powiedzieć ani pokazać. Czy MediaMass też tnie materiał, czy tylko dystrybuuje dostarczone cięcia. Daty. Dla polskiej publiczności język na ekranie i w podpisie jest polski.",
          "Jeśli na pytanie o cięcie nie ma odpowiedzi, wystarczy napisać: „mamy długi plik i jeszcze nie ma cięć”. To zwykły brief. Ma inną cenę niż „oto 40 gotowych wycinków, prosimy opublikować”.",
        ],
      },
      {
        type: "prose",
        h2: "Co zawiera poważna wycena",
        paragraphs: [
          "Materiał źródłowy. Platformy. Język albo języki. Przybliżoną liczbę wycinków. Początek i koniec. Co wróci potem: co najmniej lista tego, co opublikowano. Cenę. Czego nie ma w zakresie.",
          "Wycena, która zaczyna się od sumy wyświetleń i ani razu nie podaje liczby wycinków, sprzedaje skutek i chowa pracę. O skutkach można prosić, żeby porozmawiać. Pracę i tak trzeba znać. MediaMass nie wstawi gwarancji wyświetleń do standardowej wyceny. Jeśli konkretna liczba raportu zostanie uzgodniona, będzie zapisana w tej wycenie, a nie domyślana z tej strony.",
        ],
      },
      {
        type: "prose",
        h2: "Prawa",
        paragraphs: [
          "Clipping idzie szybko i rusza cudze twarze, głosy i utwory. Prawo do cięcia i ponownej publikacji obrazu oraz audio musi być po stronie zlecającego. Gość podcastu, sampl bez zgody, kadr festiwalu, którego się nie kontroluje: prosimy to oznaczyć. Wolimy przesunąć kampanię, niż opublikować wycinek, którego nie da się obronić.",
          "Gdy brief jest gotowy, prosimy wysłać go przez [kontakt](page:contact). Wersja muzyczna tej usługi to [clipping muzyczny](page:clippingMusic). Wersja ogólna to [kampanie clipping](page:clipping).",
        ],
      },
    ],
    faqs: [
      { q: "Czy clipper to bot?", a: "W sposobie, w jaki sprzedawana jest ta usługa, clipperzy i twórcy publikują krótkie wycinki na TikToku, w Reels i Shorts. To inny produkt niż sieć masowego postowania, która powtarza jedno dostarczone wideo. Żaden z tych produktów nie jest gwarancją wyświetleń." },
      { q: "Czy można dostarczyć własne montaże?", a: "Tak. Prosimy o tym napisać. Wycena obejmuje wtedy dystrybucję tych montaży, nie cięcie." },
      { q: "Czy ceny clippingu są publikowane?", a: "Nie. Jedyne ceny publiczne to progi masowego postowania na TikToku i Instagramie. Clipping wyceniamy z briefu." },
    ],
  },
  thanks: {
    kind: "thanks",
    short: "Wysłano",
    title: "Zapytanie wysłane | MediaMass",
    description: "Zapytanie zostało wysłane do MediaMass. Odpowiadamy e-mailem.",
    kicker: "Wysłano",
    h1: "Zapytanie doszło.",
    lead: "Dziękujemy. Trafiło na info@masspost.store. Jeśli brief był krótki, na potwierdzenie można odpisać linkiem do pliku, datą i językiem podpisu. Gdy odbiorcą jest polska publiczność, tekst na ekranie i podpis powinny być po polsku.",
    faqs: [],
  },
};

export default { ui, pages };
