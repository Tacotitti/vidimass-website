const ui = {
  home: "Inicio",
  services: "Servicios",
  language: "Idioma",
  menu: "Menú",
  primaryNav: "Principal",
  cta: "Solicitar una campaña",
  breadcrumb: "Miga de pan",
  footerBlurb: "Publicación masiva, charting y campañas de clips para TikTok, Instagram Reels y YouTube Shorts. En todo el mundo.",
  company: "Empresa",
  legal: "Legal",
  privacy: "Política de privacidad",
  terms: "Condiciones del servicio",
  rights: "Todos los derechos reservados.",
  legalNote: "La política de privacidad y las condiciones se publican en inglés.",
  name: "Nombre",
  email: "Correo electrónico",
  service: "Servicio",
  serviceEmpty: "Seleccione un servicio",
  message: "¿Qué debemos saber?",
  messageHint: "Enlace del lanzamiento o del video, plataformas, volumen o presupuesto, y el plazo.",
  submit: "Enviar consulta",
  formNote: "El formulario llega a [info@masspost.store](mailto:info@masspost.store). También puede escribir directamente o enviar un mensaje por [Telegram](https://t.me/sennaook).",
  packageLabel: "Paquete (opcional)",
  packageEmpty: "Aún no hay paquete — quiero una recomendación",
  tiktokGroup: "Videos de TikTok",
  instagramGroup: "Instagram Reels",
  emailLabel: "Correo electrónico",
  qrAlt: "Código QR de Telegram para @sennaook",
  servicesList: [
    { value: "tiktok_mass_posting", label: "Publicación masiva en TikTok" },
    { value: "instagram_mass_posting", label: "Publicación masiva en Instagram" },
    { value: "charting", label: "Campaña de charting" },
    { value: "music_promotion", label: "Promoción musical" },
    { value: "clipping", label: "Campaña de clips" },
    { value: "other", label: "Otra cosa" },
  ],
  features: {
    dist: "Distribución masiva",
    accounts: "Cuentas de la red de TikTok",
    igAccounts: "Cuentas de la red de Instagram",
    always: "Publicación continua",
    analytics: "Analítica básica",
    priority: "Soporte prioritario",
    hashtags: "Hashtags a medida",
    manager: "Responsable dedicado",
    vip: "Soporte VIP",
    captions: "Textos a medida",
    schedule: "Programación prioritaria",
    unique: "Garantía de video único",
  },
  popular: "Popular",
  best: "Mejor valor",
  perUnit: "reel",
  requestPackage: "Solicitar este",
  videos: "videos",
  reels: "reels",
  tiktokHeading: "Publicación masiva en TikTok",
  tiktokNote: "Precios en dólares estadounidenses, tal como se publican. La cifra es el número de videos publicados, no un recuento de visualizaciones.",
  igHeading: "Instagram Reels",
  igNote: "Precios en euros, tal como se publican. A partir de 125,000 reels, la tarifa publicada es de €0.026 por reel.",
  quoteBandTitle: "Charting y clips se cotizan aparte",
  quoteBandBody: "No hay una tarifa pública para charting ni para las campañas de clips. El trabajo depende del lanzamiento, de los cortes, de las plataformas y del calendario. Envíe un briefing y responderemos con una oferta.",
  faqTitle: "Preguntas",
  related: "Relacionado",
  processTitle: "Cómo se inicia una campaña",
  processIntro: "Los mismos cuatro pasos valen para la publicación masiva, el charting y las campañas de clips. No empieza nada hasta que el trabajo queda acordado.",
  steps: [
    { title: "Envíe el briefing", text: "Use el formulario, el correo o Telegram. Incluya el archivo o el enlace, las plataformas y un paquete, o indique que desea una oferta." },
    { title: "Acuerde el trabajo", text: "Confirmamos qué se publicará, dónde y en qué volumen. No pedimos el acceso a sus propias cuentas." },
    { title: "Publicar", text: "La mayoría de las campañas queda publicada por completo en 24–72 horas después de recibir el video y de acordar el trabajo." },
    { title: "Informar lo acordado", text: "Indique en el briefing qué cifras quiere recibir. No prometemos un puesto en una lista ni un total de visualizaciones." },
  ],
  inquiryTitle: "Iniciar una consulta",
  inquiryLead: "Basta un briefing breve. Nombre, correo, el servicio y lo que quiere publicar.",
  contactAsideTitle: "Hable con MediaMass",
  contactAside: "Leemos las consultas del formulario, del correo y de Telegram. Diga qué servicio quiere y, si ya lo sabe, qué paquete.",
  homeBandTitle: "Precios publicados, o una oferta",
  homeBandBody: "La publicación masiva en TikTok e Instagram tiene una lista de precios pública. El charting y las campañas de clips se definen por lanzamiento.",
  proofTitle: "Trabajos seleccionados",
  backHome: "Volver al inicio",
  skip: "Saltar al contenido",
  notFoundTitle: "Esa página no está en este sitio",
  notFoundBody: "Es posible que la dirección haya cambiado. Use la página de inicio en su idioma o vaya directamente al contacto.",
};

const pages = {
  home: {
    kind: "home",
    short: "Inicio",
    title: "Publicación masiva, charting y clips | MediaMass",
    description: "Publicación masiva, charting musical y campañas de clips para TikTok, Reels y Shorts en todo el mundo. Precios publicados o una oferta.",
    kicker: "MediaMass · En todo el mundo",
    h1: "Publicación masiva, charting y campañas de clips para piezas que necesitan alcance.",
    lead: "MediaMass publica video corto a gran escala en TikTok e Instagram (publicación masiva, mass posting), prepara campañas en torno a un lanzamiento musical (charting) y lleva campañas de clips a TikTok, Reels y YouTube Shorts.",
    facts: [
      { value: "250,000", label: "videos al día en el tope del rango publicado" },
      { value: "24–72 h", label: "publicación habitual una vez acordados el video y el trabajo" },
      { value: "2 listas", label: "precios públicos: TikTok en dólares, Reels en euros" },
      { value: "Mundial", label: "se aceptan consultas en cualquier idioma" },
    ],
    sections: [
      {
        type: "cards",
        h2: "Tres servicios, un briefing",
        intro: "Elija el trabajo que corresponde al material que ya tiene. Si no está seguro, dígalo en la consulta y le recomendaremos uno.",
        cards: [
          { title: "Publicación masiva", text: "Su video, publicado muchas veces en la red de TikTok o de Instagram. Usted compra un número de publicaciones. Los paquetes empiezan en 1,000 y llegan a 1,000,000 en TikTok.", href: "massPosting", label: "Publicación masiva" },
          { title: "Charting", text: "Una campaña pensada desde el lanzamiento. La distribución se planifica alrededor del audio y de la semana en la que quiere atención. Un puesto en la lista no es una línea del pedido.", href: "charting", label: "Charting" },
          { title: "Campañas de clips", text: "Clips breves de una pieza más larga, publicados en TikTok, Reels y Shorts. Creadores y clippers hacen la distribución. El precio sale del briefing.", href: "clipping", label: "Campañas de clips" },
        ],
      },
      {
        type: "prose",
        h2: "Qué compra realmente el precio",
        paragraphs: [
          "Un paquete de publicación masiva indica un número de publicaciones. Ese número es lo que se entrega: cuántas veces se publica el video. No es una promesa de visualizaciones, seguidores, reproducciones ni un lugar en una lista.",
          "Las condiciones dicen lo mismo en lenguaje jurídico: MediaMass no garantiza un alcance concreto ni una tasa de interacción. Las plataformas pueden cambiar las reglas, limitar la publicación o retirar publicaciones. Si un briefing no se puede ejecutar, se lo diremos.",
          "Tampoco tomamos el acceso a sus cuentas personales o a las del sello. Las campañas corren en la red de MediaMass. Usted conserva sus propios perfiles.",
        ],
      },
      {
        type: "prose",
        h2: "Quién envía el trabajo",
        paragraphs: [
          "Artistas, sellos, mánagers, marcas y creadores que ya tienen un video, un audio o una pieza más larga que se puede cortar en clips. Necesita los derechos de todo lo que publiquemos, música incluida. Si los derechos no están claros, dígalo antes de empezar.",
          "La audiencia puede estar en cualquier lugar. Este sitio se publica en 16 idiomas para que el briefing se lea en el idioma en el que usted trabaja. Si el público habla español, los textos deben escribirse en español. Envíe ese texto con el archivo. Si no lo tiene, indíquenos qué idioma usar.",
        ],
        bullets: [
          "Un video que quiere repetir: empiece por la [publicación masiva](page:massPosting).",
          "Una canción y una semana que le importan: empiece por el [charting](page:charting) o la [promoción musical](page:music).",
          "Un material largo que debe volverse muchos clips breves: empiece por las [campañas de clips](page:clipping).",
        ],
      },
    ],
    faqs: [
      { q: "¿Qué es la publicación masiva?", a: "Publicación masiva, o mass posting, significa que el mismo video se publica en muchas cuentas, no una sola vez en la suya. MediaMass lo vende como un número de publicaciones en TikTok o en Instagram. La lista empieza en 1,000 publicaciones." },
      { q: "¿Se garantiza un puesto en una lista?", a: "No. Una campaña de charting está hecha para poner un lanzamiento delante de la gente durante una ventana que usted elige. Las reproducciones, las visualizaciones y los puestos dependen de la música, del corte y de las plataformas. Garantizamos la distribución acordada, no un puesto." },
      { q: "¿Cuánto tarda en empezar una campaña?", a: "La mayoría de las campañas queda publicada por completo en 24–72 horas después de tener el video y de acordar el trabajo." },
      { q: "¿Puedo escribir en un idioma que no sea el español?", a: "Sí. Use el formulario en cualquier idioma, o cambie el idioma del sitio. La consulta llega al mismo buzón: info@masspost.store." },
    ],
  },
  massPosting: {
    kind: "service",
    short: "Publicación masiva",
    title: "Publicación masiva en TikTok e Instagram | MediaMass",
    description: "Publicación masiva en TikTok e Instagram. Su video, en un volumen indicado, normalmente en 24–72 horas. Vea los precios.",
    kicker: "Servicio · Publicación masiva",
    h1: "Publicación masiva en TikTok e Instagram.",
    lead: "La publicación masiva (mass posting) es distribución a un volumen indicado. Usted envía un video. MediaMass lo publica en la red de cuentas tantas veces como indica el paquete que elija.",
    sections: [
      {
        type: "prose",
        h2: "Qué está comprando",
        paragraphs: [
          "El número del paquete es un recuento de publicaciones. Un paquete de TikTok de 30,000 significa 30,000 publicaciones de su video, no 30,000 visualizaciones garantizadas. Las publicaciones se reparten a lo largo de la ventana y no salen en el mismo segundo. Una vez acordados el archivo y el trabajo, la ventana habitual es de 24–72 horas.",
          "Los paquetes de TikTok van de 1,000 videos a $79 hasta 1,000,000 de videos a $11,999. Los Reels de Instagram van de 1,000 reels a €139 hasta 250,000 reels a €6,500. La lista completa, con lo que añade cada nivel, está en la página de [precios](page:pricing).",
          "Desde 30,000 publicaciones, los hashtags a medida y un responsable dedicado van incluidos. Desde 125,000 en TikTok, los textos a medida van incluidos. Aun así puede enviar su propio texto en cualquier nivel. Si el público habla español, envíe el texto en español.",
        ],
      },
      {
        type: "prose",
        h2: "TikTok e Instagram son trabajos distintos",
        paragraphs: [
          "La [publicación masiva en TikTok](page:tiktok) se cobra en dólares estadounidenses y es la escala de mayor volumen, hasta un millón de publicaciones. Los [Reels de Instagram](page:instagram) se cobran en euros, hasta 250,000 reels, con una tarifa publicada de €0.026 por reel a partir de 125,000.",
          "Use TikTok cuando el punto sea el audio y el feed Para ti. Use Instagram cuando el video también deba vivir como Reel. Muchos lanzamientos hacen las dos cosas. Dígalo en el briefing y cotizaremos los dos paquetes juntos.",
        ],
      },
      {
        type: "prose",
        h2: "Qué no es la publicación masiva",
        paragraphs: [
          "No es una campaña de clips. Esa campaña corta un material más largo en muchos clips breves distintos y los publica en TikTok, Reels y Shorts. La publicación masiva repite un video que usted entrega. Si necesita las dos cosas, lea las [campañas de clips](page:clipping) y díganos qué material es cuál.",
          "Tampoco es la promesa de que un audio se ponga de moda o de que una canción entre en una lista. Esos resultados se hablan en [charting](page:charting). La factura de la publicación masiva cubre publicaciones.",
        ],
        bullets: [
          "Debe ser titular o controlar los derechos del video y del audio.",
          "No necesitamos la contraseña de su TikTok o de su Instagram.",
          "Las plataformas pueden retirar publicaciones o limitar la entrega. Ese límite está en nuestras condiciones.",
          "Se rechaza el contenido ilegal, abusivo o que infrinja derechos.",
        ],
      },
      {
        type: "prose",
        h2: "Cómo elegir un volumen",
        paragraphs: [
          "Empiece más bajo si nunca ha usado este tipo de distribución y quiere ver cómo viaja el corte. 1,000 y 5,000 son los tamaños de prueba. Suba cuando el corte sea el que quiere repetir.",
          "30,000 está marcado como Popular en las dos escalas porque es el primer nivel que añade un responsable dedicado y hashtags a medida. 250,000 en TikTok y 125,000 en Instagram están marcados como Mejor valor en la lista publicada. Más grande no es automáticamente mejor si los tres primeros segundos del video son débiles. Corrija el corte antes de comprar el peldaño más alto.",
        ],
      },
    ],
    faqs: [
      { q: "¿El video se publica en mi cuenta?", a: "No. Las publicaciones salen en la red de MediaMass. Sus cuentas siguen siendo suyas. No pedimos sus contraseñas." },
      { q: "¿Pueden publicar en mi idioma?", a: "Sí. Envíe el texto, los hashtags y cualquier texto en pantalla. Usamos lo que usted envía. Si el público habla español, el texto va en español. Si necesita que redactemos el texto, dígalo: los textos a medida están incluidos desde el nivel de 125,000 en TikTok y el de 125,000 en Instagram." },
      { q: "¿Todas las publicaciones salen a la vez?", a: "No. La entrega se reparte en la ventana de la campaña, normalmente 24–72 horas después de tener el archivo y un trabajo acordado." },
      { q: "¿Qué debo enviar?", a: "El archivo de video o un enlace, el texto, los hashtags, el paquete que quiere y la fecha que le importa. Un enlace privado basta para la primera respuesta." },
    ],
  },
  tiktok: {
    kind: "service",
    short: "Publicación masiva en TikTok",
    title: "Publicación masiva en TikTok (2026) | MediaMass",
    description: "Publicación masiva en TikTok de 1,000 a 1,000,000 de publicaciones. Precios en dólares, qué incluye cada nivel y cómo encargar una campaña.",
    kicker: "Servicio · TikTok",
    h1: "Publicación masiva en TikTok, de 1,000 a 1,000,000 de publicaciones.",
    lead: "Una campaña de publicación masiva en TikTok (mass posting) publica su video en la red de TikTok de MediaMass. Usted elige el número de publicaciones. La lista publicada va de $79 a $11,999.",
    sections: [
      {
        type: "prose",
        h2: "La escala publicada",
        paragraphs: [
          "1,000 publicaciones cuestan $79 e incluyen distribución masiva, cuentas de la red de TikTok, publicación continua y analítica básica. 5,000 cuestan $199 y 15,000 cuestan $399; ambos añaden soporte prioritario. 30,000 cuestan $749, marcados como Popular, y añaden hashtags a medida y un responsable dedicado. 60,000 cuestan $1,299 con las mismas inclusiones.",
          "125,000 cuestan $2,199 y añaden soporte VIP y textos a medida. 250,000 cuestan $3,999, marcados como Mejor valor, y añaden programación prioritaria y una garantía de video único. 500,000 cuestan $6,999. 1,000,000 cuesta $11,999. Las mismas inclusiones de 250,000 se aplican a esos dos niveles altos. Véalos en contexto en [precios](page:pricing).",
        ],
      },
      {
        type: "prose",
        h2: "Qué preparar para TikTok",
        paragraphs: [
          "Envíe un video vertical. Los primeros segundos tienen que entenderse sin texto, porque mucha gente mira primero sin sonido y después con sonido. Si la campaña es para una canción, diga si debe usarse el audio oficial y envíe el enlace de ese audio. Si todavía no tiene el enlace, dígalo también.",
          "Escriba el texto en el idioma de la audiencia, no en el del estudio. Si el público habla español, el texto va en español. Un tema de rap en alemán dirigido a Alemania no debería salir solo con un texto en inglés, salvo que esa sea una decisión deliberada. Ponga los hashtags en el briefing. Desde 30,000 publicaciones, los hashtags a medida forman parte del paquete; por debajo, envíelos usted.",
          "Díganos el día en que las publicaciones deben estar en el mercado. La mayoría de las campañas queda publicada por completo en 24–72 horas desde un trabajo acordado. Si la fecha de subida en las plataformas de streaming está fija, cuente hacia atrás desde esa fecha y escríbanos antes de la semana, no la mañana del lanzamiento.",
        ],
      },
      {
        type: "prose",
        h2: "Cómo se sitúa junto al charting y a los clips",
        paragraphs: [
          "La publicación masiva en TikTok es el producto de volumen. El [charting](page:charting) es el producto de lanzamiento: el mismo tipo de distribución, planificado alrededor de un audio y de una semana, y cotizado en lugar de elegirse en un solo peldaño. Las [campañas de clips](page:clipping) son otra forma de trabajo: muchos cortes breves, incluidos YouTube Shorts, en lugar de un archivo repetido.",
          "Si solo tiene un video de TikTok terminado, compre un peldaño de esta escala. Si tiene una canción y un montón de material en bruto, pida clips o un briefing combinado. No cambiaremos uno por el otro sin decirlo.",
        ],
      },
    ],
    faqs: [
      { q: "¿Los precios están en dólares?", a: "Sí. Los paquetes de TikTok figuran en dólares estadounidenses, de $79 por 1,000 publicaciones a $11,999 por 1,000,000. Instagram es una lista aparte, en euros." },
      { q: "¿250,000 publicaciones significan 250,000 visualizaciones?", a: "No. Significan 250,000 publicaciones. Las visualizaciones dependen del video y de TikTok. En esta escala no vendemos un número de visualizaciones." },
      { q: "¿Qué nivel incluye un responsable?", a: "Un responsable dedicado está incluido desde 30,000 publicaciones. El soporte VIP empieza en 125,000." },
      { q: "¿También pueden publicar el Reel?", a: "Sí, como un [paquete de Instagram](page:instagram) aparte. Mencione los dos en la misma consulta para que el calendario coincida." },
    ],
  },
  instagram: {
    kind: "service",
    short: "Instagram Reels",
    title: "Reels de Instagram: publicación masiva | MediaMass",
    description: "Publicación masiva de Reels en Instagram, de 1,000 a 250,000 reels. Precios en euros, qué incluye cada nivel y cómo solicitar una campaña.",
    kicker: "Servicio · Instagram",
    h1: "Publicación masiva de Reels en Instagram, con precios en euros.",
    lead: "La escala de Instagram publica su video como Reels en la red de Instagram de MediaMass. Los volúmenes van de 1,000 a 250,000 reels. Los precios van de €139 a €6,500.",
    sections: [
      {
        type: "prose",
        h2: "La escala publicada",
        paragraphs: [
          "1,000 reels cuestan €139, con distribución masiva, cuentas de la red de Instagram, publicación continua y analítica básica. 5,000 cuestan €399 y 15,000 cuestan €749, ambos con soporte prioritario. 30,000 cuestan €1,199, marcados como Popular, y añaden hashtags a medida y un responsable dedicado. 60,000 cuestan €1,999 con esas mismas inclusiones.",
          "125,000 cuestan €3,250, marcados como Mejor valor, a la tarifa publicada de €0.026 por reel. Añaden soporte VIP, textos a medida, programación prioritaria y una garantía de video único. 250,000 cuestan €6,500 a la misma tarifa por reel y con las mismas inclusiones. Por encima de 125,000 se pueden hablar volúmenes a medida desde esa tarifa de €0.026. La tabla está en [precios](page:pricing).",
        ],
      },
      {
        type: "prose",
        h2: "Qué hace distinto un briefing de Reels",
        paragraphs: [
          "Envíe el mismo archivo vertical que publicaría usted, o pídanos usar el archivo de TikTok si ya encaja. Diga si el fotograma de portada importa. Escriba el texto y los hashtags en el idioma de la audiencia. Si el público habla español, escríbalos en español. El texto en pantalla, si lo hay, debe seguir ese idioma.",
          "Instagram y TikTok no se comportan como una sola red. Un recuento de publicaciones en una no es un recuento en la otra. Si quiere las dos, pida las dos y diga si deben correr en la misma ventana de 24–72 horas.",
          "La publicación masiva de Reels sigue siendo la repetición de un video. No es un conjunto de cortes hechos por creadores. Para eso, use una [campaña de clips](page:clipping), que también cubre YouTube Shorts.",
        ],
      },
      {
        type: "prose",
        h2: "Derechos y cuentas",
        paragraphs: [
          "Necesita los derechos de la imagen y del audio. Una filtración, una muestra sin autorizar o un clip de un directo copiado son motivo para que paremos. Nuestras condiciones ponen esa responsabilidad en el cliente, y preguntaremos si algo no está claro.",
          "Nunca necesitamos acceso a la cuenta de Instagram de la marca o del artista. La campaña corre en nuestra red. Si el objetivo es también hacer crecer esa cuenta oficial, dígalo: la distribución puede señalarla con un texto y una mención, pero no inicia sesión como usted.",
        ],
      },
    ],
    faqs: [
      { q: "¿Por qué los precios de Instagram están en euros y los de TikTok en dólares?", a: "Así está publicada la lista de precios. En el sitio no convertimos una moneda en la otra. La consulta puede incluir las dos." },
      { q: "¿Qué significa €0.026 por reel?", a: "A partir de 125,000 reels, la tarifa publicada es de €0.026 por reel. 125,000 reels cuestan €3,250. 250,000 reels cuestan €6,500." },
      { q: "¿Va incluido un responsable?", a: "Desde 30,000 reels, sí. El soporte VIP, los textos a medida, la programación prioritaria y la garantía de video único empiezan en 125,000." },
      { q: "¿El texto puede estar en otro idioma?", a: "Sí. Envíelo. Si el público habla español, escríbalo en español. La redacción de textos a medida solo está incluida desde el nivel de 125,000; por debajo, aporte usted el texto." },
    ],
  },
  charting: {
    kind: "service",
    short: "Charting",
    title: "Campañas de charting musical (2026) | MediaMass",
    description: "Campañas de charting para lanzamientos musicales. Distribución de video corto en una ventana que usted elige. No se promete un puesto. Pida una oferta.",
    kicker: "Servicio · Charting",
    h1: "Campañas de charting para un lanzamiento, no un puesto garantizado.",
    lead: "Una campaña de charting usa la distribución de video corto para poner una grabación delante de la gente durante una semana definida. MediaMass acordará la distribución. MediaMass no acordará un puesto en una lista.",
    sections: [
      {
        type: "prose",
        h2: "Qué quiere decir la gente con charting",
        paragraphs: [
          "Sellos y mánagers usan la palabra para varias listas distintas: listas de Spotify, listas de Apple Music, páginas de audio de TikTok y listas de género o de país en otros servicios de streaming. No son la misma lista, y no las controla una agencia.",
          "Lo que una agencia puede controlar es más estrecho. Podemos publicar un video, o hacer que se publiquen clips, con su audio, en una ventana que usted elige y a un volumen que usted aprueba. Los oyentes, los guardados, las entradas en listas de reproducción y los puestos en listas son lo que ocurre después, si ocurre. Nuestras condiciones ya dicen que no garantizamos un alcance concreto ni una tasa de interacción. Léalo antes de encargarnos el trabajo.",
        ],
      },
      {
        type: "prose",
        h2: "Qué necesitamos en un briefing de charting",
        paragraphs: [
          "La grabación, los enlaces de streaming y el enlace del audio de TikTok si existe. Los territorios y los idiomas que le importan. La fecha en la que la grabación está disponible. Un video vertical, o material que podamos hablar como un trabajo de [clips musicales](page:clippingMusic). Cualquier frase que no quiera ver en pantalla.",
          "Díganos de qué lista habla. «Que entre en listas» no es un briefing. «Spotify en México, estreno el viernes, textos en español, solo el audio oficial» sí lo es. Cotizamos a partir de eso, junto con cualquier volumen de [publicación masiva](page:massPosting) que también quiera.",
        ],
      },
      {
        type: "prose",
        h2: "Cómo se pone precio al trabajo",
        paragraphs: [
          "No hay una referencia de charting en la lista de precios pública. La publicación masiva en TikTok e Instagram tiene peldaños fijos. Una campaña de charting se cotiza porque la mezcla cambia: una plataforma o tres, un video o un conjunto de clips, un país o varios, una semana o una serie más larga.",
          "Si ya sabe que quiere 30,000 publicaciones en TikTok y nada más, no necesita una oferta a medida. Pida el [paquete de TikTok](page:tiktok). Llámele charting solo cuando el trabajo sea el lanzamiento, no un solo peldaño.",
        ],
        bullets: [
          "Audio oficial, usado en las publicaciones, para que las reproducciones se reúnan en una sola página de audio.",
          "Textos en el idioma de cada territorio que haya nombrado. Si el público habla español, en español.",
          "Una fecha de inicio atada al lanzamiento en streaming, no al momento en que el archivo llegue a aparecer.",
          "Una nota escrita de lo que se informará, acordada antes de publicar nada.",
        ],
      },
      {
        type: "prose",
        h2: "Una forma útil de juzgar cualquier oferta de charting",
        paragraphs: [
          "Pregunte qué se vende: publicaciones, clips o un puesto. Pregunte qué pasa si la plataforma retira una parte de las publicaciones. Pregunte si se tocan sus propias cuentas. Pregunte qué lista, en qué país. Si la respuesta sobre el puesto es una promesa, compárela con nuestras condiciones. Nosotros no haremos esa promesa.",
          "La guía práctica está en [cómo funcionan las campañas de charting](page:guideCharting). La planificación específica de música está en [promoción musical](page:music).",
        ],
      },
    ],
    faqs: [
      { q: "¿Pueden poner una canción en la lista de Spotify?", a: "Podemos hacer la distribución alrededor del lanzamiento. No podemos colocar la canción en la lista. El puesto lo decide la plataforma a partir de una escucha que no controlamos." },
      { q: "¿Cubren audios de TikTok y listas de streaming?", a: "El briefing puede nombrar TikTok, Spotify, Apple Music u otro servicio que le importe. El trabajo que entregamos sigue siendo la distribución de video corto acordada, no una edición dentro de la lista de ese servicio." },
      { q: "¿Hay un precio fijo de charting?", a: "No. La publicación masiva tiene lista de precios. El charting se cotiza a partir del briefing. Envíe la grabación, la fecha y los territorios." },
      { q: "¿Con cuánta antelación hay que hablar?", a: "Antes de la semana de lanzamiento. La publicación en sí suele tardar 24–72 horas una vez acordados el video y el trabajo, pero el corte y el enlace del audio tardan más en quedar bien." },
    ],
  },
  music: {
    kind: "service",
    short: "Promoción musical",
    title: "Promoción musical para artistas | MediaMass",
    description: "Promoción musical para artistas y sellos: distribución en TikTok e Instagram, charting y clips alrededor de un lanzamiento. Pida una oferta.",
    kicker: "Servicio · Música",
    h1: "Promoción musical hecha de distribución, no de un eslogan.",
    lead: "Para una grabación, promoción en MediaMass significa un plan concreto: publicación masiva, un briefing de charting, una campaña de clips o una mezcla. La canción tiene que ser una que usted tenga derecho a publicar.",
    sections: [
      {
        type: "prose",
        h2: "Qué enviar para un lanzamiento",
        paragraphs: [
          "Envíe el enlace del máster o una escucha privada, la portada, el nombre del artista tal como debe escribirse y la fecha en la que el tema está disponible en los servicios de streaming. Si ya existe un audio de TikTok, envíe esa URL. Si no existe, diga quién lo creará y cuándo.",
          "Añada la audiencia en palabras llanas: idioma, países y si la grabación apunta a una escena (club, rap, cantautor, banda sonora) o a un feed amplio. Con eso elegimos los textos y decidimos si basta un video repetido o si el trabajo es de [clips musicales](page:clippingMusic). Si el público habla español, los textos van en español.",
        ],
      },
      {
        type: "prose",
        h2: "Tres maneras habituales de tratar una grabación",
        paragraphs: [
          "Un solo video vertical terminado, publicado muchas veces, es [publicación masiva en TikTok](page:tiktok), [Reels de Instagram](page:instagram) o las dos. Puede elegir el peldaño usted mismo en la lista de precios.",
          "Una semana de lanzamiento, con un audio que quiere que se use y un territorio que le importa, es una [campaña de charting](page:charting). Se cotiza.",
          "Entrevistas, tomas en vivo, material de estudio o un videoclip largo que deba volverse muchos clips distintos es una campaña de clips. Los clippers publican esos cortes en TikTok, Reels y Shorts. También se cotiza, y se describe en la página de [clips musicales](page:clippingMusic).",
        ],
      },
      {
        type: "prose",
        h2: "Idioma, territorio y calendario",
        paragraphs: [
          "Una campaña puede dirigirse a una audiencia en cualquier lugar. El texto debe coincidir con esa audiencia. Un gancho en portugués de Brasil y un gancho en portugués europeo no siempre son intercambiables; si tiene una preferencia, escríbala. Lo mismo vale para el español de España y el de América Latina, y para el chino simplificado si esa es la audiencia que quiere decir. Si el público habla español, redacte el texto en español y precise la variedad si le importa.",
          "No reserve el volumen más alto para la mañana del lanzamiento si el video todavía se está exportando. Acuerde primero el archivo, el audio y el trabajo. El reloj de 24–72 horas de publicación empieza entonces, no cuando llega el primer correo.",
        ],
      },
    ],
    faqs: [
      { q: "¿Promocionan canciones que no están en Spotify?", a: "Sí, si hay un lugar legal al que quiere que la gente vaya y un video que podamos publicar. Díganos el enlace de destino. Hablar de listas solo tiene sentido donde exista una lista para ese lanzamiento." },
      { q: "¿Un mánager puede encargar el trabajo de varios artistas?", a: "Sí. Una consulta puede describir más de un lanzamiento. Mantenga claros los derechos de cada uno." },
      { q: "¿Van a escribir los textos?", a: "Envíelos si ya los tiene. Los textos a medida están incluidos en los niveles altos de publicación masiva. En un trabajo cotizado de charting o de clips, el idioma del texto forma parte de lo acordado. Si el público habla español, el texto va en español." },
      { q: "¿Se quedan con una parte del máster?", a: "Los precios publicados de publicación masiva son honorarios por publicaciones, no puntos sobre un máster. Una campaña cotizada también es un honorario, salvo que se escriba otro acuerdo. No damos por hecho la titularidad de su grabación." },
    ],
  },
  clipping: {
    kind: "service",
    short: "Campañas de clips",
    title: "Campañas de clips para video corto | MediaMass",
    description: "Campañas de clips que colocan cortes breves en TikTok, Reels y YouTube Shorts. Cómo funciona un briefing de clips y cómo pedir una oferta.",
    kicker: "Servicio · Clips",
    h1: "Campañas de clips en TikTok, Reels y Shorts.",
    lead: "Una campaña de clips convierte un material más largo en muchos clips breves y hace que esos clips se publiquen en TikTok, Instagram Reels y YouTube Shorts. Creadores y clippers publican. El precio es una oferta.",
    sections: [
      {
        type: "prose",
        h2: "En qué se distingue de la publicación masiva",
        paragraphs: [
          "La [publicación masiva](page:massPosting) repite un video que usted ya terminó. Las campañas de clips parten de algo más largo —una canción, un videoclip, un pódcast, una transmisión, una entrevista, una demostración de producto— y lo cortan en piezas breves que pueden vivir solas.",
          "Esas piezas se publican en TikTok, Reels y Shorts. El punto es la repetición con variedad: más de un arranque, más de una duración, más de un tipo de cuenta. Un solo archivo repetido mil veces es el otro servicio. Diga cuál quiere, o pida los dos.",
        ],
      },
      {
        type: "prose",
        h2: "Qué puede enviar",
        paragraphs: [
          "Envíe el material largo y, si los conoce, los momentos que usted cree que son los clips. Un gancho, una frase, una imagen, un drop. Si no lo sabe, dígalo y le diremos qué cortaríamos antes de publicar nada.",
          "Envíe también el destino. En música, suele ser el audio oficial y el enlace de streaming. En un producto o un programa, es la cuenta o la página que el texto debe nombrar. En un pódcast, es la URL del episodio. Unos clips sin destino son solo clips. Si el público habla español, el texto y los subtítulos van en español.",
        ],
        bullets: [
          "Música: use el briefing de [clips musicales](page:clippingMusic), con el audio oficial.",
          "Charlas y entrevistas: nombre las frases que no deben usarse fuera de contexto.",
          "Productos y marcas: nombre lo que no puede aparecer junto al producto.",
          "Material en vivo: confirme que tiene derecho a volver a publicarlo.",
        ],
      },
      {
        type: "prose",
        h2: "Trabajo, oferta y lo que no vamos a inventar",
        paragraphs: [
          "Las campañas de clips no están en la lista de precios pública, porque un clip de producto de 20 segundos y una campaña musical de tres semanas no son el mismo trabajo. Díganos las plataformas, los idiomas, el número aproximado de clips que tiene en mente y las fechas. Respondemos con un alcance de trabajo y un precio.",
          "No inventaremos para esta página un número de creadores, una garantía de visualizaciones ni un caso de estudio. Si necesita una cifra en la oferta —clips que se publicarán, plataformas, idiomas, inicio y fin— pídala por escrito. El informe debe coincidir con esa lista, no con una plantilla que no hayamos acordado.",
        ],
      },
      {
        type: "prose",
        h2: "Idiomas y feeds",
        paragraphs: [
          "Un clip que depende de la palabra tiene que estar en el idioma del feed, o subtitulado en ese idioma. Envíe subtítulos si los tiene. Un clip visual sin habla puede viajar más lejos, pero el texto sigue necesitando un idioma. Nombre las audiencias. «Global» solo es aceptable si también acepta textos en inglés como opción por defecto. Si el público habla español, el clip hablado o los subtítulos, y el texto, van en español.",
          "Shorts, Reels y TikTok son tres subidas, no una publicación cruzada que se comporte siempre igual. La oferta debe decir cuáles de las tres están incluidas. Dejar una fuera es una decisión, no un descuido.",
        ],
      },
    ],
    faqs: [
      { q: "¿Qué es una campaña de clips?", a: "Es una serie de clips breves, cortados de un material más largo y publicados en TikTok, Instagram Reels y YouTube Shorts por creadores y clippers. No es el mismo producto que un paquete de publicación masiva, que repite un video terminado." },
      { q: "¿Cuánto cuesta una campaña de clips?", a: "Se cotiza. No hay un peldaño de clips junto a las listas de TikTok e Instagram. Envíe el material, las plataformas y las fechas." },
      { q: "¿Garantizan visualizaciones?", a: "No. Acordamos qué se producirá y qué se publicará. Las visualizaciones no son una cifra contractual, salvo que una oferta escrita diga otra cosa, y nuestras condiciones estándar no prometen una cifra de alcance." },
      { q: "¿Una campaña de clips puede incluir música y una marca en un solo briefing?", a: "Solo si usted tiene los derechos de las dos cosas y el briefing las separa lo bastante como para aprobarlas. En caso de duda, envíe dos consultas." },
    ],
  },
  clippingMusic: {
    kind: "service",
    short: "Clips musicales",
    title: "Campañas de clips para música | MediaMass",
    description: "Clips musicales: cortes breves de un lanzamiento en TikTok, Reels y Shorts, con el audio oficial. Pida una oferta a MediaMass.",
    kicker: "Servicio · Clips musicales",
    h1: "Campañas de clips musicales, cortadas alrededor del gancho.",
    lead: "Los clips musicales toman un lanzamiento —la canción, el video, la toma en vivo, el material de estudio— y convierten los momentos más fuertes en clips breves en TikTok, Reels y Shorts.",
    sections: [
      {
        type: "prose",
        h2: "Por qué la música se corta y no solo se repite",
        paragraphs: [
          "Un video vertical terminado se puede publicar tal cual, muchas veces. Esa es la herramienta correcta cuando el corte ya le convence. Los clips son la herramienta correcta cuando tiene más material que un solo corte, o cuando la canción tiene varios momentos que podrían funcionar y todavía no sabe cuál recogerá un feed.",
          "Cada clip debe usar el audio oficial cuando el objetivo es una página de audio. Un audio extraído, una versión extraoficial acelerada o un clip en silencio no suma a esa página. Diga si las versiones extraoficiales están prohibidas. Las trataremos como prohibidas salvo que usted diga otra cosa.",
        ],
      },
      {
        type: "prose",
        h2: "Qué incluir en el briefing",
        paragraphs: [
          "Los enlaces de streaming, la URL del audio, la fecha de lanzamiento y los idiomas. Material: videoclip, video con letra, show en vivo, estudio, entrevista, o «solo audio, hay que construir las imágenes». Si hay que hacer imágenes porque usted no tiene ninguna, dígalo al principio. Cambia la oferta. Si el público habla español, los textos van en español.",
          "Marque los tiempos en los que ya cree. Un drop en 0:42, una frase en la segunda estrofa, un plano del público. Los clippers trabajan más rápido y con más consistencia desde un archivo marcado que desde «vea qué le parece». Usted aprueba igual el briefing antes de que empiece la publicación.",
          "Si además quiere un volumen directo de un corte principal, añada un paquete de [TikTok](page:tiktok) o de [Instagram](page:instagram) a la misma consulta. Los clips no sustituyen esa escala. El [charting](page:charting) es el nombre del plan de la semana de lanzamiento, que puede incluir las dos cosas.",
        ],
      },
      {
        type: "prose",
        h2: "Territorios e idioma",
        paragraphs: [
          "Un tema de rap en francés y un tema pop en español no deberían compartir texto. Nombre los países solo para que el idioma y las referencias sean los correctos, no porque finjamos tener una oficina en cada uno. Trabajamos en todo el mundo desde una sola operación. El sitio está traducido para que el briefing se pueda leer. Los clips siguen necesitando una decisión humana sobre el idioma. Si el público habla español, esa decisión es el español, con la variedad que usted indique si España y América Latina no le dan igual.",
          "El momento del lanzamiento importa más que un número redondo de clips. Una campaña que empieza cuando el tema lleva un mes fuera es un trabajo distinto de una campaña que empieza el día del lanzamiento. Díganos cuál está comprando.",
        ],
      },
    ],
    faqs: [
      { q: "¿Los clips usan el audio oficial?", a: "Sí, cuando usted lo exige. Envíe el enlace del audio. No inventaremos un remix extraoficial salvo que lo pida de forma explícita, y aun así solo si usted tiene los derechos." },
      { q: "¿Pueden hacer clips de una canción que todavía no tiene video?", a: "A veces. Si hay que crear imágenes, la oferta incluye ese trabajo. El audio solo, sin un plan para la imagen, no es una campaña de clips." },
      { q: "¿Los clips musicales son lo mismo que la promoción en Spotify?", a: "No. Spotify es un destino. Los clips son la distribución en video corto que puede apuntar hacia allí. No vendemos la colocación en listas de reproducción como producto." },
      { q: "¿Cómo pido un precio?", a: "Use el formulario de [contacto](page:contact) y elija clips. Incluya la fecha de lanzamiento, los enlaces y si TikTok, Reels y Shorts están todos en el trabajo." },
    ],
  },
  pricing: {
    kind: "pricing",
    short: "Precios",
    title: "Precios de publicación masiva (2026) | MediaMass",
    description: "Precios de publicación masiva en TikTok, en dólares, y de Reels en Instagram, en euros. El charting y los clips se cotizan por briefing.",
    kicker: "Precios",
    h1: "Precios para la publicación masiva. Ofertas para el resto.",
    lead: "Los volúmenes de TikTok e Instagram se publican abajo, en la moneda que ya está en la lista de precios. El charting y las campañas de clips se definen por lanzamiento y se responden con una oferta.",
    sections: [
      {
        type: "prose",
        h2: "Cómo leer las listas",
        paragraphs: [
          "El número junto a un precio es un recuento de publicaciones. $749 compra 30,000 publicaciones en TikTok, no 30,000 visualizaciones. €1,199 compra 30,000 Reels. Las condiciones indican que los precios no incluyen el IVA legal y que no se garantiza un alcance concreto ni una tasa de interacción.",
          "Popular y Mejor valor son etiquetas de la lista de precios existente, no la afirmación de que esos niveles rindan mejor con cada video. Elija el volumen que pueda sostener con un arranque fuerte y después suba. Los volúmenes a medida de Instagram por encima de 125,000 se pueden hablar a los €0.026 por reel publicados.",
        ],
      },
    ],
    faqs: [
      { q: "¿Los precios se negocian?", a: "Los peldaños publicados son los peldaños publicados. Se usa una oferta cuando el trabajo es charting, clips o una mezcla que no es un solo peldaño." },
      { q: "¿Muestran los precios en mi moneda local?", a: "No. TikTok sigue en dólares estadounidenses e Instagram sigue en euros, para que la cifra que vea sea la de la lista. No publicamos precios convertidos." },
      { q: "¿Qué significa la garantía de video único?", a: "Es una inclusión de los niveles altos de la lista publicada: 250,000 publicaciones de TikTok en adelante, y 125,000 reels de Instagram en adelante. No es una garantía de visualizaciones." },
      { q: "¿Cómo se paga?", a: "Envíe primero la consulta. El pago se organiza cuando el trabajo está acordado. Las condiciones describen con más detalle la facturación, el IVA y la cancelación. El IVA se añade." },
    ],
  },
  contact: {
    kind: "contact",
    short: "Contacto",
    title: "Solicite una campaña | MediaMass",
    description: "Solicite una campaña de publicación masiva, charting o clips. Correo info@masspost.store, el formulario o Telegram @sennaook.",
    kicker: "Contacto",
    h1: "Díganos qué quiere publicar.",
    lead: "El formulario, el correo y Telegram llegan al mismo lugar. Incluya el material, el servicio y el calendario. Elegir un paquete es opcional.",
    faqs: [
      { q: "¿Adónde va el formulario?", a: "A info@masspost.store, la misma dirección a la que puede escribir directamente. Telegram es @sennaook." },
      { q: "¿Puedo escribir en mi propio idioma?", a: "Sí. El sitio está disponible en 16 idiomas. La consulta puede ir en cualquiera de ellos, o en un idioma al que el sitio no esté traducido. Si el público habla español, los textos de la publicación van en español." },
      { q: "¿Necesitan las contraseñas de mis redes?", a: "No. No envíe contraseñas en el formulario." },
    ],
  },
  faq: {
    kind: "faq",
    short: "Preguntas",
    title: "Preguntas sobre publicación y charting | MediaMass",
    description: "Respuestas directas sobre publicación masiva, charting, campañas de clips, precios, plazos, cuentas y lo que MediaMass no garantiza.",
    kicker: "Preguntas",
    h1: "Preguntas que nos hacen antes de una campaña.",
    lead: "Respuestas cortas, coherentes con las condiciones. Si su pregunta es en realidad un briefing, use el formulario y adjunte allí el detalle.",
    sections: [
      {
        type: "prose",
        h2: "Empiece aquí si compara agencias",
        paragraphs: [
          "Haga a cada proveedor las mismas cuatro preguntas. ¿Qué número está en la factura: publicaciones, clips o un puesto? ¿De quién son las cuentas? ¿Qué pasa cuando una plataforma retira publicaciones? ¿En qué idiomas pueden estar los textos? Nuestras respuestas están en esta página y en las [condiciones](https://masspost.store/nutzungsbedingungen).",
        ],
      },
    ],
    faqs: [
      { q: "¿Qué vende MediaMass?", a: "Publicación masiva en TikTok e Instagram a volúmenes publicados, más campañas de charting cotizadas y campañas de clips cotizadas en TikTok, Reels y Shorts." },
      { q: "¿Cuál es el paquete más grande de TikTok?", a: "1,000,000 de publicaciones a $11,999. El tope del rango descrito en las condiciones es de hasta 250,000 videos al día, según el paquete. Un paquete de un millón de publicaciones no es lo mismo que una entrega en un día." },
      { q: "¿Cuál es el paquete más grande de Instagram?", a: "250,000 reels a €6,500, que es la tarifa publicada de €0.026 por reel. Se pueden pedir volúmenes a medida por encima de 125,000 a partir de esa tarifa." },
      { q: "¿Cuánto tarda la publicación?", a: "La mayoría de las campañas queda publicada por completo en 24–72 horas después de recibir el video y de acordar el trabajo." },
      { q: "¿Garantizan viralidad o un puesto en una lista?", a: "No. Acordamos una distribución. El puesto, las visualizaciones y las reproducciones no están garantizados. Las condiciones lo dicen de forma explícita." },
      { q: "¿Necesitan acceso a mis cuentas?", a: "No. Las campañas corren en la red de MediaMass. No envíe nunca una contraseña." },
      { q: "¿Qué son las campañas de clips?", a: "Clips breves cortados de un material más largo y publicados en TikTok, Reels y Shorts por creadores y clippers. Se cotizan y no figuran como un paquete fijo." },
      { q: "¿Quién puede ser cliente?", a: "Artistas, sellos, mánagers, marcas y creadores que tengan los derechos del contenido. Trabajamos en todo el mundo. Rechazamos el contenido ilegal o aquel que usted no tenga derecho a publicar." },
      { q: "¿En qué idiomas trabajan?", a: "El sitio está en inglés, alemán, español, francés, portugués, italiano, turco, árabe, ruso, polaco, neerlandés, japonés, coreano, chino, hindi e indonesio. Las consultas en otros idiomas también se leen. Si el público habla español, los textos deben ir en español." },
      { q: "¿Cómo empiezo?", a: "Use el [contacto](page:contact), escriba a info@masspost.store o envíe un mensaje a Telegram @sennaook. Nombre el servicio, el material y la fecha." },
    ],
  },
  about: {
    kind: "about",
    short: "La empresa",
    title: "Sobre MediaMass, en todo el mundo | MediaMass",
    description: "MediaMass lleva campañas de publicación masiva, charting y clips en todo el mundo. Qué dice hacer la empresa y cómo empezar.",
    kicker: "La empresa",
    h1: "Una empresa de distribución internacional para trabajo de video corto.",
    lead: "MediaMass publica video a volúmenes indicados en TikTok e Instagram, prepara charting alrededor de lanzamientos musicales y lleva campañas de clips en TikTok, Reels y Shorts. Los clientes no se limitan a un país.",
    sections: [
      {
        type: "prose",
        h2: "Para qué está hecha la empresa",
        paragraphs: [
          "MediaMass nació de una observación práctica: una grabación puede viajar más lejos en video corto en unos días que en un ciclo largo de prensa tradicional. La empresa distribuye en una red que describe como más de 250,000 cuentas de TikTok, más la distribución de Instagram Reels, y ahora también acepta briefings de campañas de clips.",
          "Los hechos públicos son los de este sitio. Hasta 250,000 videos al día, según el paquete. Publicación, en la mayoría de las campañas, en 24–72 horas desde un trabajo acordado. El soporte se ofrece a cualquier hora. Los precios de la publicación masiva están publicados. El charting y los clips se cotizan. Las condiciones se rigen por las leyes de la República Federal de Alemania. Los precios no incluyen el IVA. Aquí no se publica una dirección postal, y esta página no va a inventar una.",
        ],
      },
      {
        type: "prose",
        h2: "Cómo se lleva el trabajo",
        paragraphs: [
          "Las publicaciones se reparten a lo largo de la ventana de la campaña, con variación de horario, en lugar de volcarse en un instante. El contenido se revisa antes de publicar una campaña. Las cuentas propias del cliente no hacen falta y no deben entregarse.",
          "La red se mantiene como una operación continua: las cuentas se renuevan y se añaden para que la red siga siendo utilizable. Eso es una descripción del servicio, no una estadística de resultados. No publicamos nombres de clientes, logotipos ni resultados en este sitio, salvo que se añadan, con permiso, al archivo de pruebas que por ahora permanece fuera.",
        ],
      },
      {
        type: "prose",
        h2: "En todo el mundo, en los idiomas que usan los clientes",
        paragraphs: [
          "Hay una sola operación, no una página de entrada por país. El sitio está escrito en 16 idiomas para que un artista en São Paulo, un sello en Seúl y un mánager en Berlín lean la misma oferta en su idioma. La oferta no cambia según la ciudad. El texto del video sí debería cambiar. Si el público habla español, escríbalo en español.",
          "Si compara esta página con una versión anterior del sitio: las URL de país ahora redirigen al idioma que les corresponde. La antigua URL en inglés de Argentina es ahora el sitio en árabe, porque esa ruta es la carpeta del idioma árabe. El español, también para Argentina, está en el sitio en español.",
        ],
      },
    ],
    faqs: [
      { q: "¿Son un sello?", a: "No. No nos quedamos con su máster como parte de un paquete estándar. Distribuimos y, cuando se nos encarga, cortamos y planificamos una campaña de lanzamiento." },
      { q: "¿Dónde están establecidos?", a: "Las condiciones indican el derecho alemán y el domicilio social de la empresa como fuero para clientes comerciales. En este sitio no se imprime una dirección postal pública." },
      { q: "¿Cómo los contactamos?", a: "info@masspost.store, Telegram @sennaook o el [formulario de contacto](page:contact)." },
    ],
  },
  guides: {
    kind: "article",
    short: "Guías",
    title: "Guías de publicación masiva y clips | MediaMass",
    description: "Guías prácticas: qué es la publicación masiva, cómo funcionan los briefings de charting y cómo se define una campaña de clips. Escritas por MediaMass.",
    kicker: "Guías",
    h1: "Lea esto antes de comprar un volumen.",
    lead: "Tres guías. Explican el vocabulario, el briefing y la diferencia entre un recuento de publicaciones y un resultado. No son un ranking de otras empresas.",
    sections: [
      {
        type: "cards",
        h2: "Las tres guías",
        cards: [
          { title: "Qué es la publicación masiva", text: "Una definición que puede usar cuando una propuesta es vaga: publicaciones frente a visualizaciones, su cuenta frente a una red, y qué enviar.", href: "guideMass", label: "Leer la guía" },
          { title: "Cómo funcionan los briefings de charting", text: "Qué lista quiere decir, para qué sirve una página de audio y por qué un puesto no puede ser una línea del pedido.", href: "guideCharting", label: "Leer la guía" },
          { title: "Cómo funcionan las campañas de clips", text: "Muchos cortes breves en TikTok, Reels y Shorts, y las preguntas que una oferta debería responder.", href: "guideClipping", label: "Leer la guía" },
        ],
      },
      {
        type: "prose",
        h2: "Por qué existen estas páginas",
        paragraphs: [
          "Casi toda la confusión de este mercado viene de un cambio: el comprador cree que adquirió un resultado y el vendedor entregó una cantidad de publicaciones. Estas guías mantienen separadas las dos ideas. Cuando quiera comprar la cantidad, o pedir una oferta, las páginas de servicio y la [lista de precios](page:pricing) son el paso siguiente.",
        ],
      },
    ],
    faqs: [
      { q: "¿Las guías son reseñas independientes?", a: "No. Las escribe MediaMass, sobre los servicios que MediaMass vende, para que pueda encargarnos el trabajo sin adivinar." },
    ],
  },
  guideMass: {
    kind: "article",
    short: "Qué es la publicación masiva",
    title: "Qué es la publicación masiva (2026) | MediaMass",
    description: "Una guía clara de la publicación masiva: qué es, qué cuenta un paquete, qué preparar y qué no garantiza ningún proveedor serio.",
    kicker: "Guía",
    h1: "Qué es la publicación masiva, en lenguaje llano.",
    lead: "Publicación masiva significa que un video se publica en muchas cuentas. Lo que se puede comprar es el número de publicaciones. Todo lo demás es una consecuencia, no una referencia de producto.",
    sections: [
      {
        type: "prose",
        h2: "Una definición que aguanta una llamada de ventas",
        paragraphs: [
          "Si usted publica un video, existe una vez, en su cuenta. La publicación masiva (mass posting) publica ese video muchas veces, en una red de cuentas operada para este fin. MediaMass vende las repeticiones como paquetes: de 1,000 a 1,000,000 en TikTok, de 1,000 a 250,000 en Instagram.",
          "La gente confunde esto con comprar visualizaciones, comprar seguidores o «hacerse viral». Son frases distintas. Una visualización es una reproducción del video. Un seguidor es una suscripción a una cuenta. Un momento viral es un patrón que otras personas crean después de ver algo. Una publicación es una publicación. Cuando lea una propuesta, subraye el sustantivo.",
        ],
      },
      {
        type: "prose",
        h2: "Qué pasa después de enviar un archivo",
        paragraphs: [
          "Usted envía el video, el texto, los hashtags y el paquete. MediaMass confirma el trabajo. No iniciamos sesión como usted. Las publicaciones salen entonces en la red a lo largo de una ventana que, en la mayoría de las campañas, es de 24–72 horas después de esa confirmación. Van escalonadas. Un disparo único en el mismo segundo no es el diseño. Si el público habla español, envíe el texto en español.",
          "Los niveles altos añaden ayuda operativa: un responsable dedicado desde 30,000 publicaciones, textos a medida desde 125,000 y, en los peldaños superiores, una garantía de video único y programación prioritaria. Esas frases son inclusiones de la [lista de precios](page:pricing). No son apodos de un recuento de visualizaciones.",
        ],
      },
      {
        type: "prose",
        h2: "Por qué la música habla tanto de publicación masiva",
        paragraphs: [
          "Una canción en TikTok es también un audio. Cuando muchos videos usan un audio, la página de ese audio se vuelve un lugar donde pueden empezar oyentes nuevos. Algunos de ellos abren un servicio de streaming. Otros no. Los servicios de streaming tienen sus propias listas, y no entregan el puesto a la empresa que publicó los videos.",
          "Esa cadena —publicaciones, luego una página de audio, luego quizá reproducciones— es la razón por la que los sellos compran distribución en una semana de lanzamiento. También es la razón por la que una empresa honesta no vende el último paso como si fuera el primero. Si la conversación es realmente sobre la semana de lanzamiento, use el briefing de [charting](page:charting). Si simplemente quiere que el video se repita, use la [publicación masiva](page:massPosting).",
        ],
      },
      {
        type: "prose",
        h2: "Qué preparar",
        paragraphs: [
          "Un video vertical que se entienda en los primeros segundos, con sonido y sin él. Un texto en el idioma de la audiencia: en español, si el público habla español. Hashtags que de verdad quiera. La fecha. Una prueba que pueda mostrar, si se le pide, de que controla la música y la imagen. Una decisión sobre TikTok, Instagram o los dos.",
          "No envíe la contraseña de su cuenta. No envíe un archivo que encontró en la página de otra persona. No espere que la prueba de 1,000 publicaciones se comporte como el peldaño de 250,000. La prueba está para que mire el corte antes de repetirlo más ampliamente.",
        ],
      },
      {
        type: "prose",
        h2: "Preguntas que vale la pena hacer a cualquiera",
        paragraphs: [
          "¿El número son publicaciones o visualizaciones? ¿Qué plataformas? ¿Van a tocar mis cuentas? ¿Qué hacen si la plataforma retira una parte de las publicaciones? ¿El texto puede estar en español? ¿Va incluido un puesto en una lista? Debería poder obtener un sí, un no o un número. «Ya veremos» no es un entregable.",
          "Las respuestas de MediaMass son: publicaciones; TikTok e Instagram en esta escala; no, no tocamos sus cuentas; las retiradas son un riesgo de la plataforma nombrado en las condiciones; sí, envíe el texto, en español si el público habla español; no, un puesto no está incluido.",
        ],
      },
    ],
    faqs: [
      { q: "¿Las plataformas permiten la publicación masiva?", a: "Las plataformas cambian sus reglas y las aplican de forma desigual. Nuestras condiciones dicen que operamos dentro de las API y las normas de las plataformas, y que las cuentas pueden limitarse o retirarse sin aviso. Lea esa sección antes de reservar." },
      { q: "¿Es lo mismo que una campaña de clips?", a: "No. Los clips producen muchos videos breves distintos. La publicación masiva repite uno. Los dos pueden estar en una campaña. Se cobran de forma distinta." },
      { q: "¿Dónde está la explicación en alemán de los artículos antiguos?", a: "Los artículos alemanes anteriores redirigen ahora a la versión alemana de esta guía: [Was ist Mass Posting?](https://masspost.store/de/ratgeber/was-ist-mass-posting/)." },
    ],
  },
  guideCharting: {
    kind: "article",
    short: "Cómo funciona el charting",
    title: "Cómo funciona una campaña de charting | MediaMass",
    description: "Cómo se usa la distribución de video corto alrededor de un lanzamiento, qué lista debe nombrar y por qué un puesto no está a la venta.",
    kicker: "Guía",
    h1: "Cómo funciona de verdad una campaña de charting musical.",
    lead: "Charting, en este mercado, significa planificar la distribución de video corto alrededor de un lanzamiento. No significa que un proveedor escriba su canción en una lista.",
    sections: [
      {
        type: "prose",
        h2: "Nombre la lista antes de nombrar el presupuesto",
        paragraphs: [
          "«Lista» puede ser una lista de Spotify por país, una lista viral de Spotify, una lista de Apple Music, una tendencia de audio en TikTok, una lista de género en una tienda de música dance o una lista de radio. Las entradas son distintas. Una propuesta que dice «charting» y no nombra la lista es un estado de ánimo, no un plan.",
          "Escriba la lista. Después el país. Después la fecha en la que la grabación está disponible allí. Una campaña dirigida a un público de habla española, con textos solo en inglés y sin fecha de lanzamiento, no está lista para cotizarse. Si el público habla español, los textos van en español.",
        ],
      },
      {
        type: "prose",
        h2: "Dónde encaja el video corto",
        paragraphs: [
          "En TikTok, una grabación puede adjuntarse a los videos como audio. Más videos que usen ese audio hacen que el audio sea más fácil de encontrar y más fácil de reutilizar por otras personas. Instagram Reels tiene su propio adjunto de audio. YouTube Shorts es una tercera superficie. Ninguna de las tres es Spotify. Son lugares donde mucha gente oye una canción antes de buscarla.",
          "Las listas de streaming responden a la escucha: reproducciones, guardados, repeticiones y las demás señales que usa ese servicio. Una agencia puede intentar poner la canción delante de más gente. El servicio decide si esa escucha suma una fila en la lista. MediaMass planificará y publicará. MediaMass no fingirá que opera la lista.",
        ],
      },
      {
        type: "prose",
        h2: "Un briefing que se puede cotizar",
        paragraphs: [
          "Incluya el artista y el título, las URL de streaming, la URL del audio si existe, los materiales verticales que tenga, los idiomas, los países que le importan y la semana. Diga si quiere un video principal publicado de forma masiva, un conjunto de [clips musicales](page:clippingMusic) o las dos cosas. Si el público habla español, los textos van en español.",
          "Acuerde qué se informará. Partidas sensatas: publicaciones hechas, plataformas, inicio y fin, y el idioma del texto. Un informe también puede incluir cifras públicas que los dos puedan ver, como una página de audio, pero esas cifras son observaciones, no un objetivo que le debamos, salvo que la oferta lo diga. Nuestras condiciones estándar no fijan un objetivo de alcance.",
        ],
      },
      {
        type: "prose",
        h2: "El calendario",
        paragraphs: [
          "La ventana de publicación de 24–72 horas es real, y también es demasiado corta para inventar una estrategia. El audio tiene que existir. El corte tiene que estar aprobado. El texto tiene que estar en el idioma correcto: en español, si el público habla español. Haga ese trabajo en los días anteriores al lanzamiento. Use las 24–72 horas para publicar, no para descubrir que la mezcla es el archivo equivocado.",
          "Si el tema ya está fuera y usted intenta reactivar la atención, dígalo. Una campaña tardía es honesta. Una campaña tardía descrita como un estreno no lo es.",
        ],
      },
      {
        type: "prose",
        h2: "Señales de alerta",
        paragraphs: [
          "Un puesto garantizado en una lista. Un número garantizado de reproducciones. Una petición de su contraseña de Spotify o del acceso a la cuenta de artista. Una negativa a decir si el número de la oferta son publicaciones o visualizaciones. Un solo precio que afirma incluir «todas las plataformas, todos los países, todas las listas».",
          "Puede comparar esa lista con lo que publicamos. Los precios fijos son solo las escalas de publicación masiva. El charting se cotiza. No se piden contraseñas. Los puestos no están a la venta. La página del servicio es [charting](page:charting).",
        ],
      },
    ],
    faqs: [
      { q: "¿Spotify presta atención a TikTok?", a: "Los oyentes se mueven entre aplicaciones, y los servicios de streaming hablan en público de la cultura del video corto. Eso no es lo mismo que un interruptor que una agencia pueda accionar. Trate cualquier afirmación más fuerte como una frase de venta y pregunte por lo que se entrega debajo." },
      { q: "¿Una campaña puede dirigirse a un solo país?", a: "Sí. Nómbrelos para que el idioma y las referencias sean los correctos. Si el público habla español, los textos van en español. Las publicaciones siguen siendo distribución de video corto, no la compra de la lista de ese país." },
      { q: "¿Debo comprar también publicación masiva?", a: "Cuando tenga un corte principal que quiera repetir, sí. Cuando solo tenga material en bruto, empiece por los clips y añada un peldaño de publicación masiva después de que exista un corte principal." },
    ],
  },
  guideClipping: {
    kind: "article",
    short: "Cómo funcionan los clips",
    title: "Cómo funcionan las campañas de clips | MediaMass",
    description: "Cómo las campañas de clips usan cortes breves en TikTok, Reels y Shorts, en qué se distinguen de la publicación masiva y cómo encargar a MediaMass.",
    kicker: "Guía",
    h1: "Cómo funciona una campaña de clips.",
    lead: "Campaña de clips significa muchos videos breves, cortados de algo más largo, publicados en TikTok, Reels y YouTube Shorts. Quienes los publican son creadores y clippers. El comprador paga esa serie de clips.",
    sections: [
      {
        type: "prose",
        h2: "La forma del trabajo",
        paragraphs: [
          "Usted empieza con una fuente. Una canción con video. Un pódcast. Un set en vivo. Una película de producto. Una entrevista. Alguien corta los momentos que pueden sostener a un espectador unos segundos. Esos cortes se publican como videos breves nativos, no como un archivo idéntico repetido.",
          "Ese último punto es la línea entre las campañas de clips y la [publicación masiva](page:guideMass). La publicación masiva es el archivo idéntico, muchas veces, en una red, vendido por número de publicaciones. Los clips son un conjunto de cortes distintos. MediaMass vende las dos cosas. No deberían mezclarse en una propuesta, incluida la nuestra.",
        ],
      },
      {
        type: "prose",
        h2: "Adónde van los clips",
        paragraphs: [
          "TikTok, Instagram Reels y YouTube Shorts son las tres superficies que queremos decir al hablar de campañas de clips. Una oferta debe nombrar cuáles están incluidas. Añadir una plataforma después de la oferta es un cambio del trabajo, no un extra gratuito.",
          "En música, el audio oficial es el punto de unión entre los clips. Exíjalo. Envíe el enlace. Un texto puede nombrar al artista y el título en el idioma de la audiencia. Si el público habla español, ese texto va en español. Un clip que usa el audio equivocado puede verse y, aun así, fallar la única razón por la que contrató la campaña.",
        ],
      },
      {
        type: "prose",
        h2: "Qué decidir antes de pedir un precio",
        paragraphs: [
          "Cuántos clips, aunque sea un rango. Qué plataformas. Qué idiomas. Si va a aprobar un briefing antes de publicar. Qué no debe decirse ni mostrarse. Si MediaMass también corta el material o solo distribuye cortes que usted entrega. Las fechas. Si el público habla español, decida español para la voz o los subtítulos y para el texto.",
          "Si no puede responder a la pregunta del corte, diga «tenemos un archivo largo y todavía no hay cortes». Es un briefing normal. Es un precio distinto de «aquí hay 40 clips terminados, publíquenlos».",
        ],
      },
      {
        type: "prose",
        h2: "Qué incluye una oferta seria",
        paragraphs: [
          "El material de origen. Las plataformas. El idioma o los idiomas. El número aproximado de clips. El inicio y el fin. Qué recibirá después: como mínimo, una lista de lo que se publicó. El precio. Qué no está incluido.",
          "Una oferta que abre con un total de visualizaciones y nunca menciona el número de clips vende el resultado y esconde el trabajo. Puede pedir que se hablen los resultados. Igual debería conocer el trabajo. MediaMass no pondrá una garantía de visualizaciones en una oferta estándar. Si se negocia una cifra concreta de informe, se escribirá en esa oferta y no se dará por hecha desde esta página.",
        ],
      },
      {
        type: "prose",
        h2: "Derechos",
        paragraphs: [
          "Las campañas de clips se mueven rápido, y mueven caras, voces y canciones de otras personas. Usted necesita el derecho a cortar y volver a publicar el material y el audio. Un invitado en un pódcast, una muestra sin autorizar, un plano de un festival que usted no controla: señálelo. Preferimos retrasar una campaña a publicar un clip que usted no pueda defender.",
          "Cuando el briefing esté listo, envíelo por [contacto](page:contact). La versión musical de este servicio son los [clips musicales](page:clippingMusic). La versión general son las [campañas de clips](page:clipping).",
        ],
      },
    ],
    faqs: [
      { q: "¿Un clipper es lo mismo que un bot?", a: "En la forma en que se vende este servicio, los clippers y los creadores publican clips breves en TikTok, Reels y Shorts. Es un producto distinto de la red de publicación masiva, que repite un video entregado. Ninguno de los dos productos es una garantía de visualizaciones." },
      { q: "¿Puedo aportar mis propios cortes?", a: "Sí. Dígalo. La oferta cubre entonces la distribución de sus cortes y no el corte." },
      { q: "¿Publican precios de las campañas de clips?", a: "No. Los únicos precios públicos son las escalas de publicación masiva de TikTok e Instagram. Los clips se cotizan a partir del briefing." },
    ],
  },
  thanks: {
    kind: "thanks",
    short: "Enviada",
    title: "Consulta enviada | MediaMass",
    description: "Su consulta se envió a MediaMass. Respondemos por correo electrónico.",
    kicker: "Enviada",
    h1: "La consulta ya está dentro.",
    lead: "Gracias. Se envió a info@masspost.store. Si el briefing fue breve, puede responder a la confirmación con el enlace del archivo, la fecha y el idioma del texto. Si el público habla español, ese idioma es el español.",
    faqs: [],
  },
};

export default { ui, pages };
