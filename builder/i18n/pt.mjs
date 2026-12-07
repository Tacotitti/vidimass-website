const ui = {
  home: "Início",
  services: "Serviços",
  language: "Idioma",
  menu: "Menu",
  primaryNav: "Principal",
  cta: "Pedir uma campanha",
  breadcrumb: "Trilha",
  footerBlurb: "Postagem em massa, charting e campanhas de clipes para TikTok, Instagram Reels e YouTube Shorts. Em todo o mundo.",
  company: "Empresa",
  legal: "Jurídico",
  privacy: "Política de privacidade",
  terms: "Termos de serviço",
  rights: "Todos os direitos reservados.",
  legalNote: "A política de privacidade e os termos são publicados em inglês.",
  name: "Nome",
  email: "E-mail",
  service: "Serviço",
  serviceEmpty: "Selecione um serviço",
  message: "O que devemos saber?",
  messageHint: "Link do lançamento ou do vídeo, plataformas, volume ou orçamento, e o prazo.",
  submit: "Enviar pedido",
  formNote: "O formulário chega a [info@masspost.store](mailto:info@masspost.store). Você também pode escrever direto ou falar pelo [Telegram](https://t.me/sennaook).",
  packageLabel: "Pacote (opcional)",
  packageEmpty: "Ainda sem pacote — quero uma recomendação",
  tiktokGroup: "Vídeos no TikTok",
  instagramGroup: "Reels no Instagram",
  emailLabel: "E-mail",
  qrAlt: "Código QR do Telegram de @sennaook",
  servicesList: [
    { value: "tiktok_mass_posting", label: "Postagem em massa no TikTok" },
    { value: "instagram_mass_posting", label: "Postagem em massa no Instagram" },
    { value: "charting", label: "Campanha de charting" },
    { value: "music_promotion", label: "Promoção musical" },
    { value: "clipping", label: "Campanha de clipes" },
    { value: "other", label: "Outro assunto" },
  ],
  features: {
    dist: "Distribuição em massa",
    accounts: "Contas da rede TikTok",
    igAccounts: "Contas da rede Instagram",
    always: "Postagem 24/7",
    analytics: "Análises básicas",
    priority: "Suporte prioritário",
    hashtags: "Hashtags personalizadas",
    manager: "Gestor dedicado",
    vip: "Suporte VIP",
    captions: "Legendas personalizadas",
    schedule: "Agendamento prioritário",
    unique: "Garantia de vídeo único",
  },
  popular: "Popular",
  best: "Melhor custo",
  perUnit: "reel",
  requestPackage: "Pedir este",
  videos: "vídeos",
  reels: "reels",
  tiktokHeading: "Postagem em massa no TikTok",
  tiktokNote: "Preços em dólares americanos, como publicados. O número é a quantidade de vídeos publicados, não uma contagem de visualizações.",
  igHeading: "Instagram Reels",
  igNote: "Preços em euros, como publicados. Acima de 125,000 reels, a taxa publicada é €0.026 por reel.",
  quoteBandTitle: "Charting e clipes são orçados",
  quoteBandBody: "Não há tabela pública para charting nem para campanhas de clipes. O escopo depende do lançamento, dos cortes, das plataformas e do prazo. Envie um pedido e respondemos com um orçamento.",
  faqTitle: "Perguntas",
  related: "Relacionados",
  processTitle: "Como uma campanha começa",
  processIntro: "Os mesmos quatro passos valem para postagem em massa, charting e campanhas de clipes. Nada começa enquanto o escopo não estiver combinado.",
  steps: [
    { title: "Envie o pedido", text: "Use o formulário, o e-mail ou o Telegram. Inclua o arquivo ou o link, as plataformas e um pacote, ou um recado de que você quer um orçamento." },
    { title: "Combine o escopo", text: "Confirmamos o que será publicado, onde e em que volume. Não pedimos o acesso às suas próprias contas." },
    { title: "Publicar", text: "A maior parte das campanhas fica toda no ar em 24–72 horas depois de o vídeo entrar e o escopo estar combinado." },
    { title: "Informar o combinado", text: "No pedido, diga quais números você quer receber de volta. Não prometemos uma posição em parada nem um total de visualizações." },
  ],
  inquiryTitle: "Começar um pedido",
  inquiryLead: "Um pedido curto chega. Nome, e-mail, o serviço e o que você quer que seja publicado.",
  contactAsideTitle: "Fale com a MediaMass",
  contactAside: "Os pedidos são lidos no formulário, no e-mail e no Telegram. Diga qual serviço você quer e, se já souber, qual pacote.",
  homeBandTitle: "Preços publicados, ou um orçamento",
  homeBandBody: "A postagem em massa no TikTok e no Instagram tem tabela pública. Charting e campanhas de clipes são definidos por lançamento.",
  proofTitle: "Trabalhos selecionados",
  backHome: "Voltar à página inicial",
  skip: "Ir para o conteúdo",
  notFoundTitle: "Essa página não está neste site",
  notFoundBody: "O endereço pode ter mudado. Use a página inicial no seu idioma ou vá direto ao contato.",
};

const pages = {
  home: {
    kind: "home",
    short: "Início",
    title: "Postagem em massa, charting e clipes | MediaMass",
    description: "Postagem em massa, charting e campanhas de clipes no TikTok, Reels e Shorts. Preços publicados ou um orçamento. MediaMass.",
    kicker: "MediaMass · No mundo",
    h1: "Postagem em massa, charting e clipes para trabalhos que precisam de alcance.",
    lead: "A MediaMass publica vídeo curto numa rede grande de contas no TikTok e no Instagram. Isso é postagem em massa (mass posting). Também monta campanhas de charting em torno de um lançamento musical e conduz campanhas de clipes (clipping) no TikTok, nos Reels e nos Shorts.",
    facts: [
      { value: "250,000", label: "vídeos por dia no topo da faixa publicada" },
      { value: "24–72 h", label: "prazo habitual depois de o vídeo e o escopo estarem combinados" },
      { value: "2 listas", label: "preços públicos: TikTok em dólares, Reels em euros" },
      { value: "No mundo", label: "pedidos aceitos em qualquer idioma" },
    ],
    sections: [
      {
        type: "cards",
        h2: "Três serviços, um pedido",
        intro: "Escolha o trabalho que combina com o material que você já tem. Se não tiver certeza, diga isso no pedido e nós recomendamos um.",
        cards: [
          { title: "Postagem em massa", text: "O seu vídeo, publicado muitas vezes na rede do TikTok ou do Instagram. Você compra um número de publicações. Os pacotes começam em 1,000 e vão até 1,000,000 no TikTok.", href: "massPosting", label: "Postagem em massa" },
          { title: "Charting", text: "Uma campanha puxada pelo lançamento. A distribuição é planejada em torno do som e da semana em que você quer atenção. Posição em parada não é um item do pedido.", href: "charting", label: "Charting" },
          { title: "Clipes", text: "Cortes curtos de uma peça mais longa, publicados no TikTok, nos Reels e nos Shorts. Criadores e editores de clipes fazem a distribuição. O preço sai de um orçamento.", href: "clipping", label: "Campanhas de clipes" },
        ],
      },
      {
        type: "prose",
        h2: "O que o preço compra de fato",
        paragraphs: [
          "Um pacote de postagem em massa indica um número de publicações. Esse número é o que se entrega: quantas vezes o vídeo é publicado. Não é promessa de visualizações, seguidores, streams nem um lugar numa parada.",
          "Os termos dizem o mesmo em linguagem jurídica: a MediaMass não garante um alcance nem uma taxa de interação específicos. As plataformas podem mudar as regras, limitar ou remover publicações. Se um pedido não puder ser executado, nós avisamos.",
          "Também não pegamos o acesso às suas contas pessoais ou de gravadora. As campanhas rodam na rede da MediaMass. Você fica com os seus perfis.",
        ],
      },
      {
        type: "prose",
        h2: "Quem envia trabalho",
        paragraphs: [
          "Artistas, gravadoras, managers, marcas e criadores que já têm um vídeo, um som ou uma peça mais longa que pode virar clipes. Você precisa dos direitos de tudo o que publicamos, inclusive a música. Se os direitos não estiverem claros, diga isso antes de começarmos.",
          "O público pode estar em qualquer lugar. Este site sai em 16 idiomas para o pedido poder ser lido no idioma em que você trabalha. As legendas devem estar no idioma das pessoas que você quer alcançar. Se esse público fala português, a legenda vai em português. O Brasil e Portugal podem querer redações diferentes: se você tiver preferência, deixe isso escrito. Envie esse texto com o arquivo. Se não enviar, diga qual idioma usar.",
        ],
        bullets: [
          "Um vídeo que você quer repetido: comece pela [postagem em massa](page:massPosting).",
          "Uma música e uma semana que importam: comece pelo [charting](page:charting) ou pela [promoção musical](page:music).",
          "Um material longo que deve virar vários clipes curtos: comece pelas [campanhas de clipes](page:clipping).",
        ],
      },
    ],
    faqs: [
      { q: "O que é postagem em massa?", a: "Postagem em massa significa que o mesmo vídeo é publicado em muitas contas, não uma vez na sua. A MediaMass vende isso como um número de publicações no TikTok ou no Instagram. A lista começa em 1,000 publicações." },
      { q: "Vocês garantem uma posição em parada?", a: "Não. Uma campanha de charting é feita para colocar um lançamento diante de pessoas numa janela que você escolhe. Streams, visualizações e lugares em parada dependem da música, do corte e das plataformas. Garantimos a distribuição combinada, não uma posição." },
      { q: "Em quanto tempo uma campanha começa?", a: "A maior parte das campanhas fica toda no ar em 24–72 horas depois de termos o vídeo e de o escopo estar combinado." },
      { q: "Posso escrever num idioma que não seja o inglês?", a: "Sim. Use o formulário em qualquer idioma, ou mude o idioma do site. O pedido chega à mesma caixa: info@masspost.store." },
    ],
  },
  massPosting: {
    kind: "service",
    short: "Postagem em massa",
    title: "Postagem em massa (2026) | MediaMass",
    description: "Postagem em massa no TikTok e no Instagram. O seu vídeo, num volume indicado, em geral em 24–72 horas. Veja os preços.",
    kicker: "Serviço · Postagem em massa",
    h1: "Postagem em massa no TikTok e no Instagram.",
    lead: "Postagem em massa é distribuição num volume indicado. Você envia um vídeo. A MediaMass publica esse vídeo na rede de contas o número de vezes do pacote que você escolher.",
    sections: [
      {
        type: "prose",
        h2: "O que você está comprando",
        paragraphs: [
          "O número do pacote é uma contagem de publicações. Um pacote de 30,000 no TikTok significa 30,000 publicações do seu vídeo, não 30,000 visualizações garantidas. As publicações se espalham pela janela de entrega, em vez de saírem todas no mesmo segundo. A janela habitual, depois de o arquivo e o escopo estarem combinados, é de 24–72 horas.",
          "Os pacotes de TikTok vão de 1,000 vídeos a $79 até 1,000,000 vídeos a $11,999. Os Reels do Instagram vão de 1,000 reels a €139 até 250,000 reels a €6,500. A lista completa, com o que cada patamar acrescenta, está na página de [preços](page:pricing).",
          "A partir de 30,000 publicações, hashtags personalizadas e um gestor dedicado estão incluídos. A partir de 125,000 no TikTok, legendas personalizadas estão incluídas. Em qualquer patamar você ainda pode enviar a sua própria legenda. Se o público fala português, envie a legenda em português. Brasil e Portugal podem querer redações diferentes: indique a preferência.",
        ],
      },
      {
        type: "prose",
        h2: "TikTok e Instagram são trabalhos diferentes",
        paragraphs: [
          "A [postagem em massa no TikTok](page:tiktok) é cobrada em dólares americanos e é a escada de volume maior, até um milhão de publicações. Os [Instagram Reels](page:instagram) são cobrados em euros, até 250,000 reels, com uma taxa publicada de €0.026 por reel a partir de 125,000.",
          "Use o TikTok quando o ponto for o som e o feed de recomendações. Use o Instagram quando o vídeo também deve viver como Reel. Muitos lançamentos fazem os dois. Diga isso no pedido e orçamos os dois pacotes juntos.",
        ],
      },
      {
        type: "prose",
        h2: "O que a postagem em massa não é",
        paragraphs: [
          "Não é uma campanha de clipes. Os clipes cortam um material mais longo em vários curtos diferentes e publicam esses cortes no TikTok, nos Reels e nos Shorts. A postagem em massa repete um vídeo que você entregou. Se precisar dos dois, leia as [campanhas de clipes](page:clipping) e diga qual material é qual.",
          "Também não é uma promessa de que um som vai entrar em tendência ou de que uma música vai entrar numa parada. Esses resultados são tratados no [charting](page:charting). A fatura da postagem em massa cobre publicações.",
        ],
        bullets: [
          "Você precisa ser dono ou controlar os direitos do vídeo e do áudio.",
          "Não precisamos da senha do seu TikTok nem do seu Instagram.",
          "As plataformas podem remover publicações ou limitar a entrega. Esse limite está nos nossos termos.",
          "Conteúdo ilegal, abusivo ou que viole direitos é recusado.",
        ],
      },
      {
        type: "prose",
        h2: "Como escolher um volume",
        paragraphs: [
          "Comece menor se você nunca fez esse tipo de distribuição e quer ver como o corte viaja. 1,000 e 5,000 são os tamanhos de teste. Suba quando o corte for aquele que você quer repetido.",
          "30,000 está marcado como Popular nas duas escadas porque é o primeiro patamar que acrescenta um gestor dedicado e hashtags personalizadas. 250,000 no TikTok e 125,000 no Instagram estão marcados como Melhor custo na lista publicada. Maior não é automaticamente melhor se os três primeiros segundos do vídeo forem fracos. Acerte o corte antes de comprar o último degrau.",
        ],
      },
    ],
    faqs: [
      { q: "O vídeo é publicado na minha conta?", a: "Não. As publicações saem na rede da MediaMass. As suas contas continuam suas. Não pedimos as senhas." },
      { q: "É possível publicar no meu idioma?", a: "Sim. Envie a legenda, as hashtags e qualquer texto sobre o vídeo. Usamos o que você enviar. Se o público fala português, a legenda deve estar em português; diga se prefere a redação do Brasil ou a de Portugal. Se precisar que a legenda seja escrita, diga — legendas personalizadas estão incluídas a partir do patamar de 125,000 no TikTok e do patamar de 125,000 no Instagram." },
      { q: "Todas as publicações saem de uma vez?", a: "Não. A entrega se espalha pela janela da campanha, em geral 24–72 horas depois de termos o arquivo e um escopo combinado." },
      { q: "O que devo enviar?", a: "O arquivo de vídeo ou um link, a legenda, as hashtags, o pacote que você quer e a data que importa. Um link privado chega para a primeira resposta." },
    ],
  },
  tiktok: {
    kind: "service",
    short: "Postagem no TikTok",
    title: "Postagem em massa no TikTok (2026) | MediaMass",
    description: "Postagem em massa no TikTok, de 1,000 a 1,000,000 publicações. Preços em dólares, o que cada patamar inclui e como pedir.",
    kicker: "Serviço · TikTok",
    h1: "Postagem em massa no TikTok, de 1,000 a 1,000,000 publicações.",
    lead: "Uma campanha de postagem em massa no TikTok publica o seu vídeo na rede de TikTok da MediaMass. Você escolhe a quantidade de publicações. A lista publicada vai de $79 a $11,999.",
    sections: [
      {
        type: "prose",
        h2: "A escada publicada",
        paragraphs: [
          "1,000 publicações custam $79 e incluem distribuição em massa, contas da rede TikTok, postagem 24/7 e análises básicas. 5,000 custam $199 e 15,000 custam $399; os dois acrescentam suporte prioritário. 30,000 custam $749, marcados como Popular, e acrescentam hashtags personalizadas e um gestor dedicado. 60,000 custam $1,299, com as mesmas inclusões.",
          "125,000 custam $2,199 e acrescentam suporte VIP e legendas personalizadas. 250,000 custam $3,999, marcados como Melhor custo, e acrescentam agendamento prioritário e garantia de vídeo único. 500,000 custam $6,999. 1,000,000 custa $11,999. As mesmas inclusões de 250,000 valem para esses dois patamares de cima. Veja o conjunto na página de [preços](page:pricing).",
        ],
      },
      {
        type: "prose",
        h2: "O que preparar para o TikTok",
        paragraphs: [
          "Envie um vídeo vertical. Os primeiros segundos têm de fazer sentido sem legenda, porque muita gente assiste no mudo e depois com som. Se a campanha for de uma música, diga se o som oficial tem de ser usado e envie o link do som. Se ainda não tiver o link do som, diga isso também.",
          "Escreva a legenda no idioma do público, não no idioma do estúdio. Um rap em alemão dirigido à Alemanha não deve sair só com legenda em inglês, a menos que isso seja uma escolha deliberada. Se o público está no Brasil ou em Portugal, a legenda deve estar em português; a redação pode mudar entre os dois, se você tiver preferência. Coloque as hashtags no pedido. A partir de 30,000 publicações, hashtags personalizadas fazem parte do pacote; abaixo disso, envie você mesmo.",
          "Diga o dia em que as publicações devem estar no ar. A maior parte das campanhas fica toda no ar em 24–72 horas depois de um escopo combinado. Se a data de subida nas plataformas de streaming estiver fixa, conte para trás a partir dessa data e fale conosco antes da semana, não na manhã do lançamento.",
        ],
      },
      {
        type: "prose",
        h2: "Como isto fica ao lado do charting e dos clipes",
        paragraphs: [
          "A postagem em massa no TikTok é o produto de volume. O [charting](page:charting) é o produto de lançamento: o mesmo tipo de distribuição, planejado em torno de um som e de uma semana, e orçado em vez de escolhido num único degrau. As [campanhas de clipes](page:clipping) são outro formato de trabalho: muitos cortes curtos, inclusive YouTube Shorts, em vez de um arquivo repetido.",
          "Se você só tem um vídeo de TikTok pronto, compre um degrau desta escada. Se tem uma música e um monte de material bruto, peça clipes ou um pedido combinado. Não trocamos um pelo outro em silêncio.",
        ],
      },
    ],
    faqs: [
      { q: "Os preços são em dólares?", a: "Sim. Os pacotes de TikTok estão em dólares americanos, de $79 por 1,000 publicações a $11,999 por 1,000,000. O Instagram é uma lista à parte, em euros." },
      { q: "250,000 publicações significam 250,000 visualizações?", a: "Não. Significam 250,000 publicações. As visualizações dependem do vídeo e do TikTok. Nesta escada não vendemos uma contagem de visualizações." },
      { q: "Qual patamar inclui um gestor?", a: "Um gestor dedicado está incluído a partir de 30,000 publicações. O suporte VIP começa em 125,000." },
      { q: "É possível publicar o Reel também?", a: "Sim, como um [pacote de Instagram](page:instagram) separado. Mencione os dois no mesmo pedido para o prazo coincidir." },
    ],
  },
  instagram: {
    kind: "service",
    short: "Reels no Instagram",
    title: "Postagem em massa no Instagram Reels | MediaMass",
    description: "Postagem de Reels no Instagram, de 1,000 a 250,000 reels. Preços em euros, inclusões e como pedir uma campanha.",
    kicker: "Serviço · Instagram",
    h1: "Postagem em massa de Reels no Instagram, com preço em euros.",
    lead: "A escada do Instagram publica o seu vídeo como Reels na rede de Instagram da MediaMass. Os volumes vão de 1,000 a 250,000 reels. Os preços vão de €139 a €6,500.",
    sections: [
      {
        type: "prose",
        h2: "A escada publicada",
        paragraphs: [
          "1,000 reels custam €139, com distribuição em massa, contas da rede Instagram, postagem 24/7 e análises básicas. 5,000 custam €399 e 15,000 custam €749, os dois com suporte prioritário. 30,000 custam €1,199, marcados como Popular, e acrescentam hashtags personalizadas e um gestor dedicado. 60,000 custam €1,999, com essas mesmas inclusões.",
          "125,000 custam €3,250, marcados como Melhor custo, à taxa publicada de €0.026 por reel. Acrescentam suporte VIP, legendas personalizadas, agendamento prioritário e garantia de vídeo único. 250,000 custam €6,500, à mesma taxa por reel e com as mesmas inclusões. Acima de 125,000, volumes sob medida podem ser conversados a partir dessa taxa de €0.026. A tabela está na página de [preços](page:pricing).",
        ],
      },
      {
        type: "prose",
        h2: "O que muda num pedido de Reel",
        paragraphs: [
          "Envie o mesmo arquivo vertical que você publicaria, ou peça para usarmos o arquivo do TikTok se ele já servir. Diga se o quadro de capa importa. Escreva a legenda e as hashtags no idioma do público. Se esse público é do Brasil ou de Portugal, use português e, se tiver preferência de redação entre os dois, diga qual. O texto sobre o vídeo, se houver, deve seguir o mesmo idioma.",
          "Instagram e TikTok não se comportam como uma rede só. Uma contagem de publicações num não é uma contagem no outro. Se quiser os dois, peça os dois e diga se devem correr na mesma janela de 24–72 horas.",
          "A postagem em massa de Reels continua a ser a repetição de um vídeo. Não é um conjunto de cortes feitos por criadores. Para isso, use uma [campanha de clipes](page:clipping), que também cobre YouTube Shorts.",
        ],
      },
      {
        type: "prose",
        h2: "Direitos e contas",
        paragraphs: [
          "Você precisa dos direitos da imagem e do áudio. Um vazamento, um sample sem liberação ou um corte de show copiado é motivo para pararmos. Os termos colocam essa responsabilidade no cliente, e nós perguntamos se algo parecer pouco claro.",
          "Nunca precisamos de acesso à conta de Instagram da marca ou do artista. A campanha roda na nossa rede. Se o objetivo for também fazer crescer aquela conta oficial, diga: a distribuição pode apontar para ela com uma legenda e uma marcação, mas não entra como se fosse você.",
        ],
      },
    ],
    faqs: [
      { q: "Por que os preços do Instagram são em euros e os do TikTok em dólares?", a: "É assim que a tabela é publicada. Não convertemos uma moeda na outra no site. O pedido pode incluir as duas." },
      { q: "O que significa €0.026 por reel?", a: "A partir de 125,000 reels, a taxa publicada é €0.026 por reel. 125,000 reels custam €3,250. 250,000 reels custam €6,500." },
      { q: "O gestor está incluído?", a: "A partir de 30,000 reels, sim. Suporte VIP, legendas personalizadas, agendamento prioritário e a garantia de vídeo único começam em 125,000." },
      { q: "A legenda pode ser noutro idioma?", a: "Sim. Envie o texto. Se o público fala português, a legenda deve estar em português; Brasil e Portugal podem pedir redações diferentes. A escrita de legendas personalizadas só está incluída a partir do patamar de 125,000; abaixo disso, forneça o texto." },
    ],
  },
  charting: {
    kind: "service",
    short: "Charting",
    title: "Campanhas de charting musical (2026) | MediaMass",
    description: "Campanhas de charting para lançamentos. Distribuição de vídeo curto numa janela que você escolhe. Nenhuma posição é prometida.",
    kicker: "Serviço · Charting",
    h1: "Campanhas de charting para um lançamento, não para uma posição garantida.",
    lead: "Uma campanha de charting usa distribuição de vídeo curto para colocar uma gravação diante de pessoas durante uma semana definida. A MediaMass combina a distribuição. A MediaMass não combina uma posição em parada.",
    sections: [
      {
        type: "prose",
        h2: "O que as pessoas querem dizer com charting",
        paragraphs: [
          "Gravadoras e managers usam a palavra para várias listas diferentes: paradas da Spotify, paradas da Apple Music, páginas de som do TikTok e paradas de gênero ou de país em outros serviços de streaming. Não são a mesma lista, e não são controladas por uma agência.",
          "O que uma agência pode controlar é mais estreito. Podemos publicar um vídeo, ou ter clipes publicados, com o seu som, numa janela que você escolhe, num volume que você aprova. Ouvintes, salvamentos, entradas em playlists e lugares em parada são o que acontece depois, se acontecer. Os termos já dizem que não garantimos um alcance nem uma taxa de interação específicos. Leia isso antes de nos pedir o trabalho.",
        ],
      },
      {
        type: "prose",
        h2: "O que precisamos num pedido de charting",
        paragraphs: [
          "A gravação, os links de streaming e o link do som no TikTok, se existir. Os territórios e os idiomas que importam. A data em que a faixa fica disponível. Um vídeo vertical, ou material que possamos tratar como um trabalho de [clipes](page:clippingMusic). Qualquer frase que você recuse ver no vídeo.",
          "Diga de qual parada está falando. «Faça entrar na parada» não é um pedido. «Spotify no México, lançamento na sexta, legendas em espanhol, apenas o som oficial» é um pedido. Orçamos a partir disso, junto com qualquer volume de [postagem em massa](page:massPosting) que você também queira. Se o público fala português, as legendas vão em português. Brasil e Portugal podem querer redações diferentes, se você tiver preferência.",
        ],
      },
      {
        type: "prose",
        h2: "Como o trabalho é cobrado",
        paragraphs: [
          "Não há um item de charting na tabela pública de preços. A postagem em massa no TikTok e no Instagram tem degraus fixos. Uma campanha de charting é orçada porque a mistura muda: uma plataforma ou três, um vídeo ou um conjunto de clipes, um país ou vários, uma semana ou uma corrida mais longa.",
          "Se você já sabe que quer 30,000 publicações no TikTok e nada mais, não precisa de um orçamento sob medida. Peça o [pacote de TikTok](page:tiktok). Chame de charting só quando o trabalho for o lançamento, não um único degrau.",
        ],
        bullets: [
          "Som oficial, usado nas publicações, para as reproduções se juntarem numa página de som.",
          "Legendas no idioma de cada território que você nomeou.",
          "Uma data de início amarrada ao lançamento no streaming, não ao dia em que o arquivo calhar de chegar.",
          "Uma nota escrita do que será informado de volta, combinada antes de qualquer publicação.",
        ],
      },
      {
        type: "prose",
        h2: "Um modo útil de julgar qualquer oferta de charting",
        paragraphs: [
          "Pergunte o que está sendo vendido: publicações, clipes ou uma posição. Pergunte o que acontece se a plataforma remover uma parte das publicações. Pergunte se as suas próprias contas são tocadas. Pergunte qual parada, em qual país. Se a resposta sobre a posição for uma promessa, compare com os nossos termos. Nós não fazemos essa promessa.",
          "O guia prático está em [como funcionam as campanhas de charting](page:guideCharting). O planejamento específico de música está na [promoção musical](page:music).",
        ],
      },
    ],
    faqs: [
      { q: "Vocês colocam uma música na parada da Spotify?", a: "Podemos fazer a distribuição em torno do lançamento. Não podemos colocar a música na parada. A posição é decidida pela plataforma a partir de um comportamento de escuta que não controlamos." },
      { q: "Cobrem sons do TikTok e paradas de streaming?", a: "O pedido pode nomear TikTok, Spotify, Apple Music ou outro serviço que importe. O trabalho que entregamos continua a ser a distribuição de vídeo curto combinada, não uma edição dentro da parada desse serviço." },
      { q: "Existe um preço fixo de charting?", a: "Não. A postagem em massa tem tabela. O charting é orçado a partir do pedido. Envie a faixa, a data e os territórios." },
      { q: "Com quanta antecedência devemos falar?", a: "Antes da semana de lançamento. A publicação em si costuma levar 24–72 horas depois de o vídeo e o escopo estarem combinados, mas o corte e o link do som levam mais tempo do que isso para ficarem certos." },
    ],
  },
  music: {
    kind: "service",
    short: "Promoção musical",
    title: "Promoção musical (2026) | MediaMass",
    description: "Promoção musical para artistas e gravadoras: TikTok, Instagram, charting e clipes em torno de um lançamento. Peça um orçamento.",
    kicker: "Serviço · Música",
    h1: "Promoção musical feita de distribuição, não de um slogan.",
    lead: "Para uma gravação, promoção na MediaMass significa um plano concreto: postagem em massa, um pedido de charting, uma campanha de clipes ou uma mistura. A música tem de ser uma que você tenha o direito de lançar.",
    sections: [
      {
        type: "prose",
        h2: "O que enviar para um lançamento",
        paragraphs: [
          "Envie o link do master ou um stream privado, a capa, o nome do artista como deve ser escrito e a data em que a faixa fica no ar nos serviços de streaming. Se já existir um som no TikTok, envie esse URL. Se não existir, diga quem vai criá-lo e quando.",
          "Acrescente o público em palavras simples: idioma, países e se a faixa aponta para uma cena (clube, rap, cantor-compositor, trilha) ou para um feed amplo. Usamos isso para escolher legendas e para decidir se um vídeo repetido chega ou se o trabalho é [clipes de música](page:clippingMusic).",
        ],
      },
      {
        type: "prose",
        h2: "Três modos habituais de tratar uma faixa",
        paragraphs: [
          "Um único vídeo vertical pronto, publicado muitas vezes, é [postagem em massa no TikTok](page:tiktok), [Instagram Reels](page:instagram) ou os dois. Você pode escolher o degrau na tabela de preços.",
          "Uma semana de lançamento, com um som que você quer usado e um território que importa, é uma [campanha de charting](page:charting). Ela é orçada.",
          "Entrevistas, takes ao vivo, material de estúdio ou um videoclipe longo que deve virar muitos clipes diferentes são clipes. Editores de clipes publicam esses cortes no TikTok, nos Reels e nos Shorts. Isso também é orçado, e está descrito na página de [clipes de música](page:clippingMusic).",
        ],
      },
      {
        type: "prose",
        h2: "Idioma, território e prazo",
        paragraphs: [
          "Uma campanha pode correr para um público em qualquer lugar. A legenda deve corresponder a esse público. Se o público fala português, a legenda deve estar em português. Um gancho em português do Brasil e um gancho em português de Portugal nem sempre são intercambiáveis; se você tiver preferência, deixe escrito. O mesmo vale para o espanhol de Espanha e o da América Latina, e para o chinês simplificado, se for esse o público que você quer dizer.",
          "Não reserve o volume mais alto para a manhã do lançamento se o vídeo ainda estiver sendo exportado. Combine primeiro o arquivo, o som e o escopo. O relógio de 24–72 horas começa aí, não quando o primeiro e-mail chega.",
        ],
      },
    ],
    faqs: [
      { q: "Vocês promovem músicas que não estão na Spotify?", a: "Sim, se houver um lugar legal para onde você quer que as pessoas vão e um vídeo que possamos publicar. Diga o link de destino. Conversa de charting só faz sentido onde existe uma parada para esse lançamento." },
      { q: "Um manager pode pedir por vários artistas?", a: "Sim. Um pedido pode descrever mais de um lançamento. Mantenha os direitos claros em cada um." },
      { q: "A MediaMass escreve as legendas?", a: "Envie as suas se já as tiver. Se o público fala português, as legendas vão em português, e você pode indicar se prefere a redação do Brasil ou a de Portugal. Legendas personalizadas estão incluídas nos patamares superiores de postagem em massa. Num trabalho orçado de charting ou de clipes, o idioma da legenda faz parte do escopo." },
      { q: "A MediaMass fica com uma parte do master?", a: "Os preços publicados de postagem em massa são honorários por publicações, não pontos num master. Uma campanha orçada também é um honorário, salvo se outro acordo for escrito. Não presumimos a propriedade da sua gravação." },
    ],
  },
  clipping: {
    kind: "service",
    short: "Campanhas de clipes",
    title: "Campanhas de clipes para vídeo curto | MediaMass",
    description: "Campanhas de clipes que colocam cortes curtos no TikTok, nos Reels e nos YouTube Shorts. Como pedir um orçamento.",
    kicker: "Serviço · Clipes",
    h1: "Campanhas de clipes no TikTok, nos Reels e nos Shorts.",
    lead: "Uma campanha de clipes transforma um material mais longo em muitos clipes curtos e faz esses clipes serem publicados no TikTok, no Instagram Reels e no YouTube Shorts. Criadores e editores de clipes fazem a publicação. O preço é um orçamento.",
    sections: [
      {
        type: "prose",
        h2: "Em que os clipes diferem da postagem em massa",
        paragraphs: [
          "A [postagem em massa](page:massPosting) repete um vídeo que você já terminou. Os clipes partem de algo mais longo — uma música, um videoclipe, um podcast, uma live, uma entrevista, uma demonstração de produto — e cortam isso em pedaços curtos que podem viver sozinhos.",
          "Esses pedaços são publicados no TikTok, nos Reels e nos Shorts. O ponto é repetição com variedade: mais de uma abertura, mais de uma duração, mais de um tipo de conta. Um único arquivo repetido mil vezes é o outro serviço. Diga qual você quer, ou peça os dois.",
        ],
      },
      {
        type: "prose",
        h2: "O que você pode enviar",
        paragraphs: [
          "Envie o material longo e, se já souber, os momentos que você acha que são os clipes. Um gancho, uma frase, uma imagem, um drop. Se não souber, diga, e nós dizemos o que cortaríamos antes de qualquer publicação.",
          "Envie também o destino. Para música, em geral é o som oficial e o link de streaming. Para um produto ou um programa, é a conta ou a página que a legenda deve nomear. Para um podcast, é o URL do episódio. Clipes sem destino são só clipes.",
        ],
        bullets: [
          "Música: use o pedido de [clipes de música](page:clippingMusic), com o som oficial.",
          "Fala e entrevistas: nomeie as falas que não podem ser usadas fora de contexto.",
          "Produtos e marcas: nomeie o que não pode aparecer ao lado do produto.",
          "Material ao vivo: confirme que você tem o direito de republicar.",
        ],
      },
      {
        type: "prose",
        h2: "Escopo, orçamento e o que não vamos inventar",
        paragraphs: [
          "Clipes não estão na tabela pública de preços, porque um clipe de produto de 20 segundos e uma campanha musical de três semanas não são o mesmo trabalho. Diga as plataformas, os idiomas, o número aproximado de clipes que você tem em mente e as datas. Respondemos com um escopo e um preço.",
          "Não vamos inventar uma contagem de criadores, uma garantia de visualizações nem um caso de estudo para esta página. Se precisar de um número no orçamento — clipes a publicar, plataformas, idiomas, início e fim — peça por escrito. O relatório deve bater com essa lista, não com um modelo que não combinamos.",
        ],
      },
      {
        type: "prose",
        h2: "Idiomas e feeds",
        paragraphs: [
          "Um clipe que depende de fala tem de estar no idioma do feed, ou com legenda nesse idioma. Envie legendas se as tiver. Um clipe visual, sem fala, pode ir mais longe, mas a legenda ainda precisa de um idioma. Nomeie os públicos. «Global» só serve se você também aceitar legendas em inglês como padrão. Se o público é do Brasil ou de Portugal, as legendas devem estar em português; a redação pode ser diferente entre os dois, se você tiver preferência.",
          "Shorts, Reels e TikTok são três envios, não uma republicação cruzada que se comporte sempre igual. O orçamento deve dizer quais dos três estão no escopo. Deixar um de fora é uma decisão, não um acidente.",
        ],
      },
    ],
    faqs: [
      { q: "O que é uma campanha de clipes?", a: "É uma série de clipes curtos, cortados de um material mais longo e publicados no TikTok, no Instagram Reels e no YouTube Shorts por criadores e editores de clipes. Não é o mesmo produto que um pacote de postagem em massa, que repete um vídeo pronto." },
      { q: "Quanto custam os clipes?", a: "São orçados. Não há um degrau de clipes ao lado das tabelas de TikTok e Instagram. Envie o material, as plataformas e as datas." },
      { q: "Vocês garantem visualizações?", a: "Não. Combinamos o que será produzido e publicado. Visualizações não são um número contratual, salvo se um orçamento escrito disser o contrário, e os nossos termos padrão não prometem uma cifra de alcance." },
      { q: "Uma campanha de clipes pode incluir música e uma marca no mesmo pedido?", a: "Só se você tiver os direitos dos dois e o pedido os mantiver separados o bastante para aprovação. Na dúvida, envie dois pedidos." },
    ],
  },
  clippingMusic: {
    kind: "service",
    short: "Clipes de música",
    title: "Campanhas de clipes musicais (2026) | MediaMass",
    description: "Clipes de música: cortes curtos de um lançamento no TikTok, Reels e Shorts, com o som oficial. Peça um orçamento à MediaMass.",
    kicker: "Serviço · Clipes de música",
    h1: "Campanhas de clipes musicais, cortadas em torno do gancho.",
    lead: "Clipes de música pegam um lançamento — a faixa, o vídeo, o take ao vivo, o material de estúdio — e transformam os momentos mais fortes em clipes curtos no TikTok, nos Reels e nos Shorts.",
    sections: [
      {
        type: "prose",
        h2: "Por que a música é cortada em vez de só repetida",
        paragraphs: [
          "Um vídeo vertical pronto pode ser publicado em massa como está. Essa é a ferramenta certa quando você já gosta do corte. Clipes são a ferramenta certa quando você tem mais material do que um corte, ou quando a música tem vários momentos que podem funcionar e você ainda não sabe qual o feed vai pegar.",
          "Cada clipe deve usar o som oficial quando o objetivo é uma página de som. Um áudio copiado, uma versão não oficial acelerada ou um clipe no mudo não soma nessa página. Diga se versões não oficiais estão proibidas. Tratamos como proibidas, salvo se você disser o contrário.",
        ],
      },
      {
        type: "prose",
        h2: "O que incluir no pedido",
        paragraphs: [
          "Os links de streaming, o URL do som, a data de lançamento e os idiomas. O material: videoclipe, vídeo de letra, show ao vivo, estúdio, entrevista, ou «só áudio, vocês precisam construir o visual». Se o visual tiver de ser feito porque você não tem nenhum, diga isso no início. Muda o orçamento.",
          "Marque os tempos em que você já acredita. Um drop em 0:42, uma frase no segundo verso, uma tomada da plateia. Editores de clipes trabalham mais rápido e com mais consistência a partir de um arquivo marcado do que de «vejam o que acham». Você ainda aprova o pedido antes de a publicação começar.",
          "Se também quiser um volume direto de um corte principal, acrescente um pacote de [TikTok](page:tiktok) ou de [Instagram](page:instagram) ao mesmo pedido. Clipes não substituem essa escada. [Charting](page:charting) é o nome do plano da semana de lançamento que pode incluir os dois.",
        ],
      },
      {
        type: "prose",
        h2: "Territórios e idioma",
        paragraphs: [
          "Um rap em francês e um pop em espanhol não devem partilhar a mesma legenda. Nomeie os países só para o idioma e as referências ficarem certos, não porque fingimos ter um escritório em cada um. Trabalhamos no mundo todo a partir de uma operação. O site é traduzido para o pedido ser legível. Os clipes ainda precisam de uma decisão humana sobre o idioma. Se o público fala português, as legendas vão em português, e a redação do Brasil e a de Portugal podem ser diferentes se você tiver preferência.",
          "O prazo do lançamento importa mais do que um número redondo de clipes. Uma campanha que começa depois de a faixa estar no ar há um mês é um trabalho diferente de uma campanha que começa no dia do lançamento. Diga qual das duas você está comprando.",
        ],
      },
    ],
    faqs: [
      { q: "Os clipes usam o som oficial?", a: "Sim, quando você exige. Envie o link do som. Não inventamos um remix não oficial, salvo se você pedir explicitamente, e mesmo assim só se você tiver os direitos." },
      { q: "É possível cortar uma música que ainda não tem vídeo?", a: "Às vezes. Se o visual tiver de ser criado, o orçamento inclui esse trabalho. Áudio sozinho, sem um plano para a imagem, não é uma campanha de clipes." },
      { q: "Clipes de música são o mesmo que promoção na Spotify?", a: "Não. A Spotify é um destino. Os clipes são a distribuição de vídeo curto que pode apontar para lá. Não vendemos colocação em playlist como produto." },
      { q: "Como peço um preço?", a: "Use o formulário de [contato](page:contact) e escolha clipes. Inclua a data de lançamento, os links e se TikTok, Reels e Shorts estão todos no escopo." },
    ],
  },
  pricing: {
    kind: "pricing",
    short: "Preços",
    title: "Preços e orçamentos de postagem (2026) | MediaMass",
    description: "Preços de postagem em massa no TikTok em dólares e de Reels no Instagram em euros. Charting e clipes são orçados.",
    kicker: "Preços",
    h1: "Preços para postagem em massa. Orçamento para o resto.",
    lead: "Os volumes de TikTok e Instagram estão publicados abaixo, na moeda que já está na tabela. Charting e campanhas de clipes são definidos por lançamento e respondidos com um orçamento.",
    sections: [
      {
        type: "prose",
        h2: "Como ler as listas",
        paragraphs: [
          "O número ao lado de um preço é uma contagem de publicações. $749 compram 30,000 publicações no TikTok, não 30,000 visualizações. €1,199 compram 30,000 Reels. Os termos dizem que os preços não incluem o IVA legal e que um alcance ou uma taxa de interação específicos não são garantidos.",
          "Popular e Melhor custo são rótulos da tabela de preços existente, não uma afirmação de que esses patamares rendem mais para todo vídeo. Escolha o volume que você consegue sustentar com uma abertura forte e depois suba. Volumes de Instagram sob medida acima de 125,000 podem ser conversados a €0.026 por reel, a taxa publicada.",
        ],
      },
    ],
    faqs: [
      { q: "Os preços são negociáveis?", a: "Os degraus publicados são os degraus publicados. O orçamento entra quando o trabalho é charting, campanha de clipes ou uma mistura que não cabe num único degrau." },
      { q: "Vocês mostram preços na minha moeda local?", a: "Não. O TikTok fica em dólares americanos e o Instagram fica em euros, para o número que você vê ser o número da tabela. Não publicamos preços convertidos." },
      { q: "O que significa a garantia de vídeo único?", a: "É uma inclusão dos patamares de cima da lista publicada: 250,000 publicações no TikTok e acima, e 125,000 reels no Instagram e acima. Não é uma garantia de visualizações." },
      { q: "Como se paga?", a: "Envie o pedido primeiro. O pagamento é combinado depois de o escopo estar fechado. Os termos descrevem cobrança, IVA e cancelamento com mais detalhe." },
    ],
  },
  contact: {
    kind: "contact",
    short: "Contato",
    title: "Contato – peça uma campanha | MediaMass",
    description: "Peça uma campanha de postagem em massa, charting ou clipes. E-mail info@masspost.store, o formulário ou o Telegram @sennaook.",
    kicker: "Contato",
    h1: "Diga o que você quer que seja publicado.",
    lead: "O formulário, o e-mail e o Telegram chegam ao mesmo lugar. Inclua o material, o serviço e o prazo. Escolher um pacote é opcional.",
    faqs: [
      { q: "Para onde vai o formulário?", a: "Para info@masspost.store, o mesmo endereço para o qual você pode escrever direto. O Telegram é @sennaook." },
      { q: "Posso escrever no meu idioma?", a: "Sim. O site está disponível em 16 idiomas. O pedido pode estar em qualquer deles, ou num idioma para o qual o site não está traduzido." },
      { q: "Vocês precisam das senhas das minhas redes?", a: "Não. Não envie senhas no formulário." },
    ],
  },
  faq: {
    kind: "faq",
    short: "Perguntas",
    title: "Perguntas sobre postagem e charting | MediaMass",
    description: "Respostas diretas sobre postagem em massa, charting, clipes, preços, prazos, contas e o que a MediaMass não garante.",
    kicker: "Perguntas",
    h1: "Perguntas que nos fazem antes de uma campanha.",
    lead: "Respostas curtas, alinhadas com os termos. Se a sua pergunta for na verdade um pedido, use o formulário e ponha o detalhe lá.",
    sections: [
      {
        type: "prose",
        h2: "Comece aqui se estiver comparando agências",
        paragraphs: [
          "Faça as mesmas quatro perguntas a cada fornecedor. Que número está na fatura: publicações, clipes ou uma posição? De quem são as contas usadas? O que acontece quando uma plataforma remove publicações? Em que idiomas as legendas podem estar? As nossas respostas estão nesta página e nos [termos](https://masspost.store/nutzungsbedingungen).",
        ],
      },
    ],
    faqs: [
      { q: "O que a MediaMass vende?", a: "Postagem em massa no TikTok e no Instagram em volumes publicados, mais campanhas de charting orçadas e campanhas de clipes orçadas no TikTok, nos Reels e nos Shorts." },
      { q: "Qual é o maior pacote de TikTok?", a: "1,000,000 publicações a $11,999. O topo da faixa descrita nos termos é de até 250,000 vídeos por dia, conforme o pacote. Um pacote de um milhão de publicações não é a mesma coisa que uma entrega num dia." },
      { q: "Qual é o maior pacote de Instagram?", a: "250,000 reels a €6,500, que é a taxa publicada de €0.026 por reel. Volumes sob medida acima de 125,000 podem ser pedidos a partir dessa taxa." },
      { q: "Quanto tempo leva a publicação?", a: "A maior parte das campanhas fica toda no ar em 24–72 horas depois de o vídeo ser recebido e de o escopo estar combinado." },
      { q: "Vocês garantem viralidade ou um lugar em parada?", a: "Não. Combinamos uma distribuição. Posição, visualizações e streams não são garantidos. Os termos dizem isso de forma explícita." },
      { q: "Vocês precisam de acesso às minhas contas?", a: "Não. As campanhas rodam na rede da MediaMass. Nunca envie uma senha." },
      { q: "O que são campanhas de clipes?", a: "Clipes curtos cortados de um material mais longo e publicados no TikTok, nos Reels e nos Shorts por criadores e editores de clipes. São orçados, não listados como um pacote fixo." },
      { q: "Quem pode ser cliente?", a: "Artistas, gravadoras, managers, marcas e criadores que tenham os direitos do conteúdo. Trabalhamos no mundo todo. Recusamos conteúdo ilegal ou que você não tenha o direito de publicar." },
      { q: "Em que idiomas vocês trabalham?", a: "O site está em inglês, alemão, espanhol, francês, português, italiano, turco, árabe, russo, polonês, neerlandês, japonês, coreano, chinês, hindi e indonésio. Pedidos em outros idiomas também são lidos." },
      { q: "Como começo?", a: "Use o [contato](page:contact), escreva para info@masspost.store ou mande mensagem no Telegram @sennaook. Nomeie o serviço, o material e a data." },
    ],
  },
  about: {
    kind: "about",
    short: "Sobre",
    title: "Sobre a MediaMass – campanhas no mundo | MediaMass",
    description: "A MediaMass faz postagem em massa, charting e campanhas de clipes no mundo todo. O que a empresa afirma fazer e como começar.",
    kicker: "Sobre",
    h1: "Uma empresa de distribuição internacional para trabalho de formato curto.",
    lead: "A MediaMass publica vídeo em volumes indicados no TikTok e no Instagram, define charting em torno de lançamentos musicais e conduz campanhas de clipes no TikTok, nos Reels e nos Shorts. Os clientes não se limitam a um país.",
    sections: [
      {
        type: "prose",
        h2: "Para que a empresa foi feita",
        paragraphs: [
          "A MediaMass partiu de uma observação prática: uma gravação pode ir mais longe em vídeo curto, em poucos dias, do que num ciclo longo de imprensa tradicional. A empresa faz distribuição numa rede que descreve como mais de 250,000 contas de TikTok, mais distribuição de Instagram Reels, e agora também recebe pedidos de clipes.",
          "Os fatos públicos são os deste site. Até 250,000 vídeos por dia, conforme o pacote. Publicação, para a maior parte das campanhas, em 24–72 horas depois de um escopo combinado. O suporte é oferecido a qualquer hora. Os preços da postagem em massa são publicados. Charting e clipes são orçados. Os termos são regidos pelas leis da República Federal da Alemanha. Um endereço de rua não é publicado aqui, e esta página não vai inventar um.",
        ],
      },
      {
        type: "prose",
        h2: "Como o trabalho é feito",
        paragraphs: [
          "As publicações se espalham pela janela da campanha, com variação de horário, em vez de serem despejadas num instante. O conteúdo é revisto antes de uma campanha ir ao ar. As contas do próprio cliente não são necessárias e não devem ser entregues.",
          "A rede é mantida como uma operação contínua: contas são renovadas e acrescentadas para a rede continuar utilizável. Isso é uma descrição do serviço, não uma estatística de desempenho. Não publicamos nomes de clientes, logotipos nem resultados neste site, salvo se forem acrescentados, com permissão, ao arquivo de provas que por agora fica de fora.",
        ],
      },
      {
        type: "prose",
        h2: "No mundo, nos idiomas que os clientes usam",
        paragraphs: [
          "Há uma operação, não uma página de porta por país. O site está escrito em 16 idiomas para um artista em São Paulo, uma gravadora em Seul e um manager em Berlim lerem a mesma oferta no próprio idioma. A oferta não muda por cidade. A legenda do vídeo deve mudar. Se o público fala português, a legenda vai em português, e a redação do Brasil e a de Portugal podem ser diferentes se você tiver preferência.",
          "Se você está comparando esta página com uma versão antiga do site: os URLs de país agora redirecionam para o idioma que lhes corresponde. O antigo URL em inglês da Argentina é hoje o site em árabe, porque esse caminho é a pasta do idioma árabe. O espanhol, inclusive para a Argentina, está no site em espanhol.",
        ],
      },
    ],
    faqs: [
      { q: "Vocês são uma gravadora?", a: "Não. Não ficamos com o seu master como parte de um pacote padrão. Distribuímos e, quando o pedido pede, cortamos clipes e planejamos uma campanha de lançamento." },
      { q: "Onde ficam sediados?", a: "Os termos indicam a lei alemã e a sede registrada da empresa como foro para clientes comerciais. Um endereço público de rua não é impresso neste site." },
      { q: "Como falamos com vocês?", a: "info@masspost.store, Telegram @sennaook ou o [formulário de contato](page:contact)." },
    ],
  },
  guides: {
    kind: "article",
    short: "Guias",
    title: "Guias de postagem em massa e clipes | MediaMass",
    description: "Guias práticos: o que é postagem em massa, como funciona um briefing de charting e como se define uma campanha de clipes.",
    kicker: "Guias",
    h1: "Leia isto antes de comprar um volume.",
    lead: "Três guias. Explicam o vocabulário, o pedido e a diferença entre uma contagem de publicações e um resultado. Não são um ranking de outras empresas.",
    sections: [
      {
        type: "cards",
        h2: "Os três guias",
        cards: [
          { title: "O que é postagem em massa", text: "Uma definição que serve quando uma proposta é vaga: publicações contra visualizações, a sua conta contra uma rede, e o que enviar.", href: "guideMass", label: "Ler o guia" },
          { title: "Como funciona um pedido de charting", text: "De qual parada você fala, para que serve uma página de som e por que uma posição não pode ser um item da lista.", href: "guideCharting", label: "Ler o guia" },
          { title: "Como funcionam as campanhas de clipes", text: "Muitos cortes curtos no TikTok, nos Reels e nos Shorts, e as perguntas que um orçamento deve responder.", href: "guideClipping", label: "Ler o guia" },
        ],
      },
      {
        type: "prose",
        h2: "Por que estas páginas existem",
        paragraphs: [
          "A maior parte da confusão neste mercado vem de uma troca: o comprador acha que comprou um resultado, e o vendedor entregou uma quantidade de publicações. Estes guias mantêm as duas ideias separadas. Quando você estiver pronto para comprar a quantidade, ou para pedir um orçamento, as páginas de serviço e a [tabela de preços](page:pricing) são o passo seguinte.",
        ],
      },
    ],
    faqs: [
      { q: "Os guias são resenhas independentes?", a: "Não. São escritos pela MediaMass, sobre os serviços que a MediaMass vende, para você poder nos pedir o trabalho sem adivinhar." },
    ],
  },
  guideMass: {
    kind: "article",
    short: "O que é postagem em massa?",
    title: "O que é postagem em massa? (2026) | MediaMass",
    description: "Um guia claro de postagem em massa: o que é, o que o pacote conta, o que preparar e o que nenhum fornecedor sério garante.",
    kicker: "Guia",
    h1: "O que é postagem em massa, em linguagem clara.",
    lead: "Postagem em massa significa que um vídeo é publicado em muitas contas. O que você pode comprar é o número de publicações. O resto é consequência, não um item de tabela.",
    sections: [
      {
        type: "prose",
        h2: "Uma definição que sobrevive a uma chamada de vendas",
        paragraphs: [
          "Se você publica um vídeo por conta própria, ele existe uma vez, na sua conta. A postagem em massa publica esse vídeo muitas vezes, numa rede de contas operada para isso. A MediaMass vende as repetições como pacotes: de 1,000 até 1,000,000 no TikTok, de 1,000 até 250,000 no Instagram.",
          "As pessoas confundem isto com comprar visualizações, comprar seguidores ou «viralizar». São frases diferentes. Uma visualização é uma reprodução. Um seguidor é uma assinatura de uma conta. Um momento viral é um padrão que outras pessoas criam depois de verem algo. Uma publicação é uma publicação. Quando ler uma proposta, sublinhe o substantivo.",
        ],
      },
      {
        type: "prose",
        h2: "O que acontece depois de você enviar um arquivo",
        paragraphs: [
          "Você envia o vídeo, a legenda, as hashtags e o pacote. A MediaMass confirma o escopo. Não entramos como se fôssemos você. As publicações saem então na rede, numa janela que, para a maior parte das campanhas, é de 24–72 horas depois dessa confirmação. Elas são escalonadas. Um disparo único no mesmo segundo não é o desenho.",
          "Os patamares mais altos acrescentam ajuda operacional: um gestor dedicado a partir de 30,000 publicações, legendas personalizadas a partir de 125,000 e, nos degraus de cima, garantia de vídeo único e agendamento prioritário. Essas expressões são inclusões da [tabela de preços](page:pricing). Não são apelidos de uma contagem de visualizações.",
        ],
      },
      {
        type: "prose",
        h2: "Por que a música fala tanto de postagem em massa",
        paragraphs: [
          "Uma música no TikTok também é um som. Quando muitos vídeos usam um som, a página desse som vira um lugar onde novos ouvintes podem começar. Algumas dessas pessoas abrem um serviço de streaming. Outras não. Os serviços de streaming têm as suas próprias paradas e não entregam a posição à empresa que publicou os vídeos.",
          "Essa cadeia — publicações, depois uma página de som, depois talvez streams — é o motivo pelo qual gravadoras compram distribuição numa semana de lançamento. É também o motivo pelo qual uma empresa honesta não vende o último passo como se fosse o primeiro. Se a conversa for mesmo sobre a semana de lançamento, use o pedido de [charting](page:charting). Se você só quer o vídeo repetido, use a [postagem em massa](page:massPosting).",
        ],
      },
      {
        type: "prose",
        h2: "O que preparar",
        paragraphs: [
          "Um vídeo vertical que faça sentido nos primeiros segundos, com e sem som. Uma legenda no idioma do público. Se esse público fala português, a legenda vai em português; diga se prefere a redação do Brasil ou a de Portugal. Hashtags que você realmente queira. A data. Uma prova, se pedirmos, de que você controla a música e a imagem. Uma decisão sobre TikTok, Instagram ou os dois.",
          "Não envie a senha da sua conta. Não envie um arquivo que encontrou na página de outra pessoa. Não espere que o teste de 1,000 publicações se comporte como o degrau de 250,000. O teste existe para você olhar o corte antes de o repetir mais largamente.",
        ],
      },
      {
        type: "prose",
        h2: "Perguntas que vale a pena fazer a qualquer um",
        paragraphs: [
          "O número é de publicações ou de visualizações? Quais plataformas? Vão mexer nas minhas contas? O que fazem se a plataforma remover uma parte das publicações? A legenda pode estar no meu idioma? Uma posição está incluída? Você deve conseguir um sim, um não ou um número. «Vamos ver» não é uma entrega.",
          "As respostas da MediaMass são: publicações; TikTok e Instagram nesta escada; não, não mexemos nas suas contas; remoções são um risco da plataforma, nomeado nos termos; sim, envie a legenda; não, uma posição não está incluída.",
        ],
      },
    ],
    faqs: [
      { q: "A postagem em massa é permitida pelas plataformas?", a: "As plataformas mudam as regras e aplicam-nas de forma desigual. Os nossos termos dizem que operamos dentro das APIs e das diretrizes das plataformas, e que contas podem ser limitadas ou removidas sem aviso. Leia essa parte antes de reservar." },
      { q: "Isto é o mesmo que clipes?", a: "Não. Clipes fazem muitos vídeos curtos diferentes. A postagem em massa repete um. Os dois podem estar numa campanha. São cobrados de formas diferentes." },
      { q: "Onde está a explicação em alemão do artigo antigo?", a: "Os artigos alemães mais antigos agora redirecionam para a versão alemã deste guia: [Was ist Mass Posting?](https://masspost.store/de/ratgeber/was-ist-mass-posting/)." },
    ],
  },
  guideCharting: {
    kind: "article",
    short: "Como o charting funciona",
    title: "Como funcionam as campanhas de charting | MediaMass",
    description: "Como a distribuição de vídeo curto se usa num lançamento, qual parada nomear e por que uma posição não está à venda.",
    kicker: "Guia",
    h1: "Como uma campanha de charting musical funciona de fato.",
    lead: "Charting, neste mercado, significa planejar a distribuição de vídeo curto em torno de um lançamento. Não significa que um fornecedor digite a sua música numa parada.",
    sections: [
      {
        type: "prose",
        h2: "Nomeie a parada antes de nomear o orçamento",
        paragraphs: [
          "«Parada» pode ser uma parada de país da Spotify, uma lista viral da Spotify, uma parada da Apple Music, uma tendência de som no TikTok, uma parada de gênero numa loja de dance ou uma parada de rádio. Os insumos são diferentes. Uma proposta que diz «charting» e não nomeia a lista é um clima, não um plano.",
          "Escreva a lista. Depois escreva o país. Depois escreva a data em que a gravação fica disponível lá. Uma campanha dirigida a um público de língua espanhola, com legendas em inglês e sem data de lançamento, não está pronta para orçamento. Se o público fala português, as legendas vão em português; diga se a redação é a do Brasil, a de Portugal ou as duas.",
        ],
      },
      {
        type: "prose",
        h2: "Onde o formato curto entra",
        paragraphs: [
          "No TikTok, uma gravação pode ser presa aos vídeos como um som. Mais vídeos usando esse som tornam o som mais fácil de achar e mais fácil de outras pessoas reutilizarem. O Instagram Reels tem a sua própria ligação de áudio. O YouTube Shorts é uma terceira superfície. Nenhuma destas é a Spotify. São o lugar onde muita gente ouve uma música antes de a procurar.",
          "As paradas de streaming respondem à escuta: reproduções, salvamentos, repetições e os outros sinais que o serviço usa. Uma agência pode tentar colocar a música diante de mais pessoas. O serviço decide se essa escuta soma uma linha na parada. A MediaMass planeja e publica. A MediaMass não finge operar a parada.",
        ],
      },
      {
        type: "prose",
        h2: "Um pedido que pode ser orçado",
        paragraphs: [
          "Inclua o artista e o título, os URLs de streaming, o URL do som se existir, os materiais verticais que você tem, os idiomas, os países que importam e a semana. Diga se quer um vídeo principal publicado em massa, um conjunto de [clipes](page:clippingMusic) ou os dois.",
          "Combine o que será informado. Itens sensatos: publicações feitas, plataformas, início e fim, e o idioma da legenda. Um relatório também pode incluir números públicos que os dois conseguem ver, como uma página de som, mas esses números são observações, não uma meta que lhe devemos, salvo se o orçamento disser isso. Os nossos termos padrão não fixam uma meta de alcance.",
        ],
      },
      {
        type: "prose",
        h2: "Prazo",
        paragraphs: [
          "A janela de publicação de 24–72 horas é real, e também é curta demais para inventar uma estratégia. O som tem de existir. O corte tem de estar aprovado. A legenda tem de estar no idioma certo — em português, se for esse o público, com a redação do Brasil ou a de Portugal se você tiver preferência. Faça esse trabalho nos dias antes do lançamento. Use as 24–72 horas para publicar, não para descobrir que a mix é o arquivo errado.",
          "Se a faixa já está no ar e você está tentando reativar a atenção, diga isso. Uma campanha tardia é honesta. Uma campanha tardia descrita como estreia não é.",
        ],
      },
      {
        type: "prose",
        h2: "Sinais de alerta",
        paragraphs: [
          "Uma posição em parada garantida. Uma contagem de streams garantida. Um pedido da senha da Spotify ou do acesso à conta de artista. Uma recusa em dizer se o número do orçamento é de publicações ou de visualizações. Um preço único que afirma incluir «todas as plataformas, todos os países, todas as paradas».",
          "Você pode comparar essa lista com o que publicamos. Preços fixos são só as escadas de postagem em massa. Charting é orçado. Senhas não são pedidas. Posições não estão à venda. A página do serviço é [charting](page:charting).",
        ],
      },
    ],
    faqs: [
      { q: "A Spotify presta atenção ao TikTok?", a: "Ouvintes passam de um app para o outro, e os serviços de streaming falam em público sobre a cultura do vídeo curto. Isso não é um interruptor que uma agência possa ligar. Trate qualquer afirmação mais forte como frase de venda e peça o entregável que está por baixo." },
      { q: "Uma campanha pode mirar um país?", a: "Sim. Nomeie-o para o idioma e as referências ficarem certos. As publicações continuam a ser distribuição de vídeo curto, não a compra da parada desse país." },
      { q: "Devo comprar postagem em massa também?", a: "Quando você tem um corte principal que quer repetido, sim. Quando só tem material bruto, comece pelos clipes e acrescente um patamar de postagem em massa depois que o corte principal existir." },
    ],
  },
  guideClipping: {
    kind: "article",
    short: "Como os clipes funcionam",
    title: "Como funcionam as campanhas de clipes | MediaMass",
    description: "Como as campanhas de clipes usam cortes curtos no TikTok, Reels e Shorts, em que diferem da postagem em massa e como pedir.",
    kicker: "Guia",
    h1: "Como funciona uma campanha de clipes.",
    lead: "Clipes significam muitos vídeos curtos, cortados de algo mais longo, publicados no TikTok, nos Reels e no YouTube Shorts. Quem publica são criadores e editores de clipes. O comprador paga essa série de clipes.",
    sections: [
      {
        type: "prose",
        h2: "A forma do trabalho",
        paragraphs: [
          "Você começa com uma fonte. Uma música com vídeo. Um podcast. Um set ao vivo. Um filme de produto. Uma entrevista. Alguém corta os momentos que podem segurar quem assiste por alguns segundos. Esses cortes são publicados como vídeos curtos nativos, não como um arquivo idêntico repetido.",
          "Esse último ponto é a linha entre clipes e [postagem em massa](page:guideMass). Postagem em massa é o arquivo idêntico, muitas vezes, numa rede, vendido por contagem de publicações. Clipes são um conjunto de cortes diferentes. A MediaMass vende os dois. Não devem ser misturados numa proposta, inclusive na nossa.",
        ],
      },
      {
        type: "prose",
        h2: "Para onde os clipes vão",
        paragraphs: [
          "TikTok, Instagram Reels e YouTube Shorts são as três superfícies que queremos dizer quando falamos de clipes. Um orçamento deve nomear quais delas estão incluídas. Acrescentar uma plataforma depois do orçamento é uma mudança de escopo, não um extra grátis.",
          "Para música, o som oficial é o ponto de ligação entre os clipes. Exija-o. Envie o link. Uma legenda pode nomear o artista e o título no idioma do público — em português, se for esse o público, com a redação do Brasil ou a de Portugal se você tiver preferência. Um clipe que usa o áudio errado pode ser assistível e ainda assim falhar a única razão pela qual você reservou a campanha.",
        ],
      },
      {
        type: "prose",
        h2: "O que decidir antes de pedir um preço",
        paragraphs: [
          "Quantos clipes, mesmo como uma faixa. Quais plataformas. Quais idiomas. Se você vai aprovar um pedido antes da publicação. O que não pode ser dito ou mostrado. Se a MediaMass também corta o material ou só distribui cortes que você entrega. As datas.",
          "Se não conseguir responder à pergunta do corte, diga «temos um arquivo longo e ainda não há cortes». Isso é um pedido normal. É um preço diferente de «aqui estão 40 clipes prontos, publiquem».",
        ],
      },
      {
        type: "prose",
        h2: "O que um orçamento sério inclui",
        paragraphs: [
          "O material de origem. As plataformas. O idioma ou os idiomas. O número aproximado de clipes. O início e o fim. O que você recebe depois: pelo menos uma lista do que foi publicado. O preço. O que não está incluído.",
          "Um orçamento que abre com um total de visualizações e nunca menciona o número de clipes está vendendo o resultado e escondendo o trabalho. Você pode pedir que resultados sejam discutidos. Ainda assim deve conhecer o trabalho. A MediaMass não põe uma garantia de visualizações num orçamento padrão. Se uma cifra específica de relatório for negociada, ela fica escrita nesse orçamento, não presumida a partir desta página.",
        ],
      },
      {
        type: "prose",
        h2: "Direitos",
        paragraphs: [
          "Clipes andam rápido, e andam com o rosto, a voz e as músicas de outras pessoas. Você precisa do direito de cortar e republicar o material e o áudio. Um convidado num podcast, um sample sem liberação, uma tomada de festival que você não controla: sinalize. Preferimos atrasar uma campanha a publicar um clipe que você não consegue defender.",
          "Quando o pedido estiver pronto, envie-o pelo [contato](page:contact). A versão deste serviço específica de música é [clipes de música](page:clippingMusic). A versão geral é [campanhas de clipes](page:clipping).",
        ],
      },
    ],
    faqs: [
      { q: "Um editor de clipes é o mesmo que um bot?", a: "No modo como este serviço é vendido, editores de clipes e criadores publicam clipes curtos no TikTok, nos Reels e nos Shorts. Isso é um produto diferente da rede de postagem em massa, que repete um vídeo entregue. Nenhum dos dois é garantia de visualizações." },
      { q: "Posso entregar os meus próprios cortes?", a: "Sim. Diga isso. O orçamento passa a cobrir a distribuição dos seus cortes, em vez do corte." },
      { q: "Vocês publicam preços de clipes?", a: "Não. Os únicos preços públicos são as escadas de postagem em massa do TikTok e do Instagram. Clipes são orçados a partir do pedido." },
    ],
  },
  thanks: {
    kind: "thanks",
    short: "Enviado",
    title: "Pedido enviado | MediaMass",
    description: "O seu pedido foi enviado à MediaMass. Respondemos por e-mail.",
    kicker: "Enviado",
    h1: "O pedido entrou.",
    lead: "Obrigado. Foi enviado para info@masspost.store. Se o pedido ficou curto, você pode responder à confirmação com o link do arquivo, a data e o idioma da legenda. Se o público fala português, diga se a redação é a do Brasil, a de Portugal ou as duas.",
    faqs: [],
  },
};

export default { ui, pages };
