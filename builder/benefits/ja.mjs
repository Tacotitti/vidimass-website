const page = {
  kind: "restored",
  short: "大量投稿の効果",
  title: "大量投稿がバイラル成功を押し上げる仕組み | MediaMass",
  description: "TikTokとInstagramの大量投稿によるソーシャルチャート施策。音楽のプロとレーベル向けにSpotifyチャート入りを保証します。",
  kicker: "ソーシャルメディアのチャート施策",
  h1: "大量投稿がバイラル成功を押し上げる仕組み",
  lead: "TikTokのアルゴリズムの仕組みと、制作の速度が音楽アーティストにとって究極のグロースハックである理由",
  blocks: [
    {
      type: "prose",
      h2: "🎵 なぜ動画クリエイションがすべてなのか",
      paragraphs: [
        "動画クリエイション（あなたの楽曲を使ったユーザー生成コンテンツ）は、TikTokでの音楽的成功にとって**最も重要な順位要因**です。TikTokのアルゴリズムがどう働き、大量投稿が状況を変えるのか、技術的に分解します。",
      ],
    },
    {
      type: "phases",
      h2: "⚙️ TikTokのアルゴリズム：3つの段階",
      phases: [
        { h3: "フェーズ1：最初のテスト層", items: ["新しいクリエイション動画が300-500人の無作為なユーザーに表示される", "エンゲージメント率 > 8% → フェーズ2へ進む", "< 8% → 動画は消える"] },
        { h3: "フェーズ2：興味グラフの拡大", items: ["似た楽曲やハッシュタグを好むユーザーに動画が表示される", "ポジティブな信号（いいね、シェア、クリエイション）のたびに → 配信が広がる", "クリエイションの多い楽曲はフェーズ2での開始確率が高い"] },
        { h3: "フェーズ3：バイラル爆発", items: ["臨界しきい値を超えたとき（例：24hで10.000クリエイション）", "TikTokは「バイラルプッシュ」の仕組みを起動する", "楽曲は「トレンドの楽曲」欄へ積極的に押し出される"] },
      ],
    },
    {
      type: "pair",
      h2: "⚡ 順位要因としてのクリエイション速度",
      intro: "TikTokは合計数だけでなく、**成長率**を測ります：",
      cards: [
        { title: "🐌 緩やかな伸び", text: "1日100クリエイション × 30日 = 合計3.000", result: "➜ 中程度の順位" },
        { title: "🚀 バイラルの急上昇", text: "3日で3.000クリエイション = 合計3.000", result: "➜ トレンド最上位" },
      ],
      note: "💡 なぜ？ TikTokが押したいのは*今の*トレンドであり、古いトレンドではないからです。",
    },
    {
      type: "table",
      h2: "👥 クリエイター層の重み付け",
      intro: "すべてのクリエイションが同じわけではありません：",
      headers: ["クリエイターの種類", "フォロワー", "アルゴリズムの重み"],
      rows: [
        ["メガインフルエンサー", ">1M", "50x"],
        ["マクロインフルエンサー", "100K-1M", "10x"],
        ["マイクロインフルエンサー", "10K-100K", "3x"],
        ["一般ユーザー", "<10K", "1x"],
      ],
      note: "💡 Charli D'Amelioのクリエイション1本 = 一般ユーザーのクリエイション50本（アルゴリズム上）",
    },
    {
      type: "list",
      h2: "自動で有効になる機能",
      intro: "クリエイション数が高くなると、TikTokは自動で次を有効にします：",
      items: [
        "「この音源を使う」ボタンがより目立つ",
        "「似た音源」の提案",
        "ユーザーへのプッシュ通知",
        "「トレンドの楽曲」バッジ",
        "Spotify/Apple Musicのリンク連携（10.000+クリエイションで）",
      ],
    },
    {
      type: "levels",
      h2: "📊 臨界しきい値",
      levels: [
        { count: "100", label: "スタート", text: "通常の順位" },
        { count: "1.000", label: "成長", text: "FYP確率 +20%" },
        { count: "10.000", label: "人気", text: "「トレンドの楽曲」の対象" },
        { count: "50.000", label: "バイラル", text: "Top 100トレンド、プレイリスト機能" },
        { count: "100.000+", label: "メガヒット", text: "主流メディアの注目、レーベル契約" },
      ],
      timingTitle: "⏱️ タイミングが決定的",
      timing: [
        "**0-72時間：** 最初の1.000クリエイションがバイラルの可能性を決める",
        "**1週目：** 10.000+クリエイション = 楽曲は「止まらない」状態になる",
        "**1か月目：** 勢いが衰えると、アルゴリズムはその楽曲の優先度を下げる",
      ],
    },
    {
      type: "example",
      h2: "💡 実際の例",
      song: "Lil Nas X - \"Old Town Road\" (2019)",
      rows: [
        { when: "1-3日目：", text: "5.000クリエイション（ダンスチャレンジ）" },
        { when: "1週目：", text: "50.000クリエイション → TikTok Trending #1" },
        { when: "1か月目：", text: "500.000クリエイション → Spotify Viral Charts" },
        { when: "2か月目：", text: "2 Millionクリエイション → Billboard #1 (17 weeks)" },
      ],
      result: "🎯 結果：この曲は**まったくTikTokのクリエイションによって**世界的ヒットになり、ラジオやレーベルのプッシュによるものではなかった。",
    },
    {
      type: "compare",
      h2: "🚀 なぜMediaMassが局面を変えるのか",
      columns: [
        { title: "✅ MediaMassを使う場合", items: ["24時間で250.000クリエイション", "アルゴリズムのしきい値を即座に突破", "トレンド入りを保証", "Spotify/Apple Musicでの爆発", "レーベル契約に使える実証データ"] },
        { title: "❌ 従来の方法", items: ["オーガニックなバイラルを願う（確率0.001%）", "数週間から数か月の遅い成長", "タイミングを制御できない", "アルゴリズムが気づかないかもしれない", "失った勢い = 失った機会"] },
      ],
      soundTitle: "📊 TikTok SoundOnのエンゲージメント順位",
      formulaLabel: "楽曲エンゲージメントの式：",
      formula: "(いいね + シェア + コメント + お気に入り) / 再生数",
      soundDesc: "あなたの楽曲を使ってクリエイターが公開したすべての動画が対象です。",
      minimum: "⚠️ 最低条件：動画の再生数 > 5.000",
      ranks: [
        { label: "🏆 傑出", text: "Top 10%" },
        { label: "⭐ 優秀", text: "Top 20%" },
        { label: "✓ 良好", text: "Top 30%" },
        { label: "👌 まずまず", text: "Top 50%" },
        { label: "➖ 普通", text: "Bottom 50%" },
      ],
      advantage: "**💡 MediaMassの優位：** 250.000本の動画により、あなたの楽曲が**5.000再生のしきい値**を大きく超え、**Top 10%（傑出）**の順位へ押し上げられることを保証します！",
      conclusion: "バイラルな成功を願うのはやめる — 設計する。",
      cta: "今すぐ始める",
    },
  ],
  research: {
    kicker: "上の本文とは別です",
    h2: "TikTok、Instagram、Spotifyが配信とチャートをどう説明しているか",
    note: "この節は復元されたページの一部ではありません。投稿数もチャートのしきい値も加えません。上の数字は元のページにあるものだけです。TikTok、Instagram、Spotifyは、動画が押し出される、または楽曲がチャートに入る正確な投稿数を公表していません。",
    sections: [
      {
        h3: "TikTok",
        paragraphs: [
          "TikTokのニュースルームは、For Youフィードがユーザーの操作から動画を順位付けすると述べています。好きまたはシェアした動画、フォローしているアカウント、投稿したコメント、自分で作ったコンテンツに加え、キャプション、楽曲、ハッシュタグといった動画情報も含まれます。言語、国、端末の設定はより低い重みで入ります。TikTokは、フォロワー数はその仕組みの直接の要因ではないとしています。",
          "TikTokのレコメンドシステムについてのページは、そのシステムが動画を好きになるか、シェアするか、コメントするか、スキップするかを予測し、そのスコアで順位を付け、同じ楽曲を使った動画を二つ続けて置かないとしています。",
          "2023年9月14日、TikTokとBillboardはTikTok Billboard Top 50を開始しました。米国のTikTokで最も人気のある楽曲の週間チャートです。TikTokのニュースルームは、このチャートがクリエイション、動画の再生数、ユーザーのエンゲージメントの組み合わせに基づくとしています。これらの出典に、TikTok Viral 50という名の公式チャートはありません。",
        ],
        links: [
          { label: "TikTok Newsroom：TikTokが動画を推薦する仕組み #ForYou", href: "https://newsroom.tiktok.com/how-tiktok-recommends-videos-for-you?lang=en" },
          { label: "TikTok：レコメンドシステムの紹介", href: "https://www.tiktok.com/safety/en/policies-and-engagement/recommendation-system" },
          { label: "TikTok Newsroom：TikTok Billboard Top 50", href: "https://newsroom.tiktok.com/en-us/tiktok-billboard-top-50-chart" },
        ],
      },
      {
        h3: "Spotify Viral 50",
        paragraphs: [
          "SpotifyのViral 50は、最も再生された楽曲のチャートとは別のリストでした。2014年、Spotifyのアーティストチームは、どの楽曲が伸びているかを示すため、再生数だけでなくユーザーのシェアも追うチャートだと説明しました。",
          "2026年5月、Music AllyはSpotifyがバイラルチャートを終了したと報じました。Music Allyが引用したところによると、Spotifyの広報担当者はBillboardに対し、今日のリスナーが音楽とどう関わるかを反映する機能に集中するためチャートを終了したと述べました。Viral Hitsのプレイリストは引き続き利用できると報じられました。",
        ],
        links: [
          { label: "Music Ally、2014年、SpotifyによるViral 50の説明", href: "https://musically.com/2014/07/15/spotify-says-its-viral-50-chart-reaches-the-parts-other-charts-dont/" },
          { label: "Music Ally、2026年5月：Spotifyがバイラルチャートを終了", href: "https://musically.com/2026/05/18/spotify-retires-viral-charts-but-viral-hits-playlist-lives-on/" },
        ],
      },
      {
        h3: "Instagram Reelsのトレンド音源",
        paragraphs: [
          "Instagramのクリエイター向け案内は、トレンドの音源が配信に影響し得ると述べています。InstagramはReelsを順位付けし推薦するとき、音楽や音源を含むトレンドの人気を考慮するからです。",
          "Adam Mosseriによる2021年のInstagramの説明は、2023年に更新され、Reelsの重要な予測の一つは誰かが音源ページを開くかどうかであり、コンテンツについての信号の中に音源トラックを挙げています。MetaのReels順位付けに関する注記も、あなたが作るリールでその音源を使う可能性を予測します。これらのページのどれも、それが始まる投稿数は示していません。",
        ],
        links: [
          { label: "クリエイター向けInstagram：リーチに役立つこと", href: "https://creators.instagram.com/how-to-grow?locale=en_GB" },
          { label: "Adam Mosseri：Instagramの仕組みをもっと明らかにする", href: "https://about.instagram.com/blog/announcements/shedding-more-light-on-how-instagram-works" },
          { label: "Meta：Instagram Reelsの順位付け", href: "https://transparency.meta.com/features/explaining-ranking/ig-reels-chaining/" },
        ],
      },
    ],
  },
};

export default page;
