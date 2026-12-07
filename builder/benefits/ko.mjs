const page = {
  kind: "restored",
  short: "대량 게시의 이점",
  title: "대량 게시가 바이럴 성공을 만드는 법 | MediaMass",
  description: "TikTok과 Instagram 대량 게시로 하는 소셜 차트 캠페인. 음악 전문가와 레이블을 위한 Spotify 차트 진입을 보장합니다.",
  kicker: "소셜 미디어 차트",
  h1: "대량 게시가 바이럴 성공을 만드는 법",
  lead: "TikTok 알고리즘의 원리, 그리고 창작 속도가 음악 아티스트에게 궁극의 그로스 해크인 이유",
  blocks: [
    {
      type: "prose",
      h2: "🎵 영상 창작이 전부인 이유",
      paragraphs: [
        "영상 창작(내 곡을 사용한 사용자 생성 콘텐츠)은 TikTok에서 음악적 성공의 **가장 중요한 순위 요인**입니다. TikTok 알고리즘이 어떻게 작동하는지, 그리고 대량 게시가 판을 바꾸는 이유를 기술적으로 풀어 봅니다.",
      ],
    },
    {
      type: "phases",
      h2: "⚙️ TikTok 알고리즘: 3단계",
      phases: [
        { h3: "1단계: 초기 테스트 풀", items: ["새 창작 영상이 무작위 사용자 300-500명에게 노출된다", "참여율 > 8% → 2단계로 진행", "< 8% → 영상은 사라진다"] },
        { h3: "2단계: 관심 그래프 확장", items: ["비슷한 사운드/해시태그를 좋아하는 사용자에게 영상이 노출된다", "긍정 신호(좋아요, 공유, 창작)가 있을 때마다 → 더 넓은 배포", "창작이 많은 곡은 2단계에서 시작 확률이 더 높다"] },
        { h3: "3단계: 바이럴 폭발", items: ["임계값을 넘었을 때(예: 24h에 10.000 창작)", "TikTok이 „바이럴 푸시” 메커니즘을 켠다", "곡이 „트렌딩 사운드” 영역에 적극적으로 밀린다"] },
      ],
    },
    {
      type: "pair",
      h2: "⚡ 순위 요인으로서의 창작 속도",
      intro: "TikTok은 총합만이 아니라 **성장률**을 측정합니다:",
      cards: [
        { title: "🐌 느린 확산", text: "하루 100창작 × 30일 = 합계 3.000", result: "➜ 보통 순위" },
        { title: "🚀 바이럴 급등", text: "3일 동안 3.000창작 = 합계 3.000", result: "➜ 트렌드 최상위" },
      ],
      note: "💡 왜일까요? TikTok은 오래된 트렌드가 아니라 *지금의* 트렌드를 밀고 싶어 합니다.",
    },
    {
      type: "table",
      h2: "👥 크리에이터 등급별 가중치",
      intro: "모든 창작이 같지는 않습니다:",
      headers: ["크리에이터 유형", "팔로워", "알고리즘 가중치"],
      rows: [
        ["메가 인플루언서", ">1M", "50x"],
        ["매크로 인플루언서", "100K-1M", "10x"],
        ["마이크로 인플루언서", "10K-100K", "3x"],
        ["일반 사용자", "<10K", "1x"],
      ],
      note: "💡 Charli D'Amelio의 창작 1개 = 일반 사용자 창작 50개(알고리즘상)",
    },
    {
      type: "list",
      h2: "자동으로 켜지는 기능",
      intro: "창작 수가 높아지면 TikTok은 자동으로 다음을 켭니다:",
      items: [
        "„이 사운드 사용” 버튼이 더 눈에 띈다",
        "„비슷한 사운드” 제안",
        "사용자에게 가는 푸시 알림",
        "„트렌딩 사운드” 배지",
        "Spotify/Apple Music 링크 연동(10.000+ 창작에서)",
      ],
    },
    {
      type: "levels",
      h2: "📊 임계 기준",
      levels: [
        { count: "100", label: "시작", text: "일반 순위" },
        { count: "1.000", label: "성장", text: "FYP 확률 +20%" },
        { count: "10.000", label: "인기", text: "„트렌딩 사운드” 자격" },
        { count: "50.000", label: "바이럴", text: "Top 100 트렌딩, 플레이리스트 기능" },
        { count: "100.000+", label: "메가히트", text: "주류 미디어의 주목, 레이블 계약" },
      ],
      timingTitle: "⏱️ 타이밍이 결정적이다",
      timing: [
        "**0-72시간:** 처음 1.000창작이 바이럴 가능성을 결정한다",
        "**1주차:** 10.000+ 창작 = 곡이 „막을 수 없는” 상태가 된다",
        "**1개월 차:** 탄력이 꺾이면 알고리즘이 그 곡의 우선순위를 낮춘다",
      ],
    },
    {
      type: "example",
      h2: "💡 실제 사례",
      song: "Lil Nas X - \"Old Town Road\" (2019)",
      rows: [
        { when: "1-3일차:", text: "5.000창작(댄스 챌린지)" },
        { when: "1주차:", text: "50.000창작 → TikTok Trending #1" },
        { when: "1개월 차:", text: "500.000창작 → Spotify Viral Charts" },
        { when: "2개월 차:", text: "2 Million창작 → Billboard #1 (17 weeks)" },
      ],
      result: "🎯 결과: 이 곡은 **온전히 TikTok 창작을 통해** 세계적인 히트가 되었고, 라디오나 레이블의 푸시로는 아니었다.",
    },
    {
      type: "compare",
      h2: "🚀 MediaMass가 판을 바꾸는 이유",
      columns: [
        { title: "✅ MediaMass와 함께", items: ["24시간 안에 250.000창작", "알고리즘 임계값을 즉시 돌파", "트렌딩 지위 보장", "Spotify/Apple Music에서의 폭발", "레이블 계약에 쓸 검증된 데이터"] },
        { title: "❌ 전통적인 방법", items: ["유기적 바이럴을 바라는 것(확률 0.001%)", "몇 주, 몇 달에 걸친 느린 성장", "타이밍을 통제할 수 없음", "알고리즘이 영원히 알아채지 못할 수 있음", "잃은 탄력 = 잃은 기회"] },
      ],
      soundTitle: "📊 TikTok SoundOn 참여 순위",
      formulaLabel: "트랙 참여 공식:",
      formula: "(좋아요 + 공유 + 댓글 + 즐겨찾기) / 조회수",
      soundDesc: "내 트랙을 사용해 크리에이터가 게시한 모든 영상에 해당합니다.",
      minimum: "⚠️ 최소 요건: 영상 조회수 > 5.000",
      ranks: [
        { label: "🏆 최상", text: "Top 10%" },
        { label: "⭐ 우수", text: "Top 20%" },
        { label: "✓ 양호", text: "Top 30%" },
        { label: "👌 무난", text: "Top 50%" },
        { label: "➖ 보통", text: "Bottom 50%" },
      ],
      advantage: "**💡 MediaMass의 이점:** 250.000개의 영상으로, 내 트랙이 **5.000 조회수 기준**을 크게 넘고 **Top 10% (최상)** 순위로 올라간다는 것을 보장합니다!",
      conclusion: "바이럴 성공을 바라지 마십시오 — 설계하십시오.",
      cta: "지금 시작하기",
    },
  ],
  research: {
    kicker: "위 본문과는 별개입니다",
    h2: "TikTok, Instagram, Spotify가 배포와 차트를 설명하는 방식",
    note: "이 절은 복원된 페이지의 일부가 아닙니다. 게시 수나 차트 기준을 더하지 않습니다. 위의 숫자는 원래 페이지에 있던 것뿐입니다. TikTok, Instagram, Spotify는 영상이 밀리거나 곡이 차트에 들어가는 정확한 게시 수를 공개하지 않습니다.",
    sections: [
      {
        h3: "TikTok",
        paragraphs: [
          "TikTok 뉴스룸은 For You 피드가 사용자의 상호작용으로 영상을 순위 매긴다고 말합니다. 좋아요하거나 공유한 영상, 팔로우하는 계정, 남긴 댓글, 직접 만든 콘텐츠, 그리고 캡션, 사운드, 해시태그 같은 영상 정보가 포함됩니다. 언어, 국가, 기기 설정은 더 낮은 가중치로 들어갑니다. TikTok은 팔로워 수가 그 체계의 직접 요인이 아니라고 말합니다.",
          "TikTok의 추천 시스템 페이지는, 그 시스템이 영상을 좋아할지, 공유할지, 댓글을 달지, 건너뛸지를 예측하고, 그 점수로 순위를 매기며, 같은 사운드를 쓴 영상 두 개를 나란히 두지 않는다고 말합니다.",
          "2023년 9월 14일 TikTok과 Billboard는 TikTok Billboard Top 50을 시작했습니다. 미국 TikTok에서 가장 인기 있는 곡의 주간 차트입니다. TikTok 뉴스룸은 이 차트가 창작, 영상 조회수, 사용자 참여의 조합에 기반한다고 말합니다. 이 출처들에는 TikTok Viral 50이라는 이름의 공식 차트가 없습니다.",
        ],
        links: [
          { label: "TikTok Newsroom: TikTok이 영상을 추천하는 방식 #ForYou", href: "https://newsroom.tiktok.com/how-tiktok-recommends-videos-for-you?lang=en" },
          { label: "TikTok: 추천 시스템 소개", href: "https://www.tiktok.com/safety/en/policies-and-engagement/recommendation-system" },
          { label: "TikTok Newsroom: TikTok Billboard Top 50", href: "https://newsroom.tiktok.com/en-us/tiktok-billboard-top-50-chart" },
        ],
      },
      {
        h3: "Spotify Viral 50",
        paragraphs: [
          "Spotify의 Viral 50은 가장 많이 스트리밍된 곡의 차트와는 다른 목록이었습니다. 2014년 Spotify 아티스트 팀은 이를, 어떤 곡이 뜨는지 보여 주기 위해 스트림뿐 아니라 사용자의 공유도 추적하는 차트라고 설명했습니다.",
          "2026년 5월 Music Ally는 Spotify가 바이럴 차트를 종료했다고 보도했습니다. Music Ally가 인용한 바에 따르면, Spotify 대변인은 Billboard에 오늘 청취자가 음악과 어떻게 관계하는지를 반영하는 기능에 집중하려고 차트를 종료했다고 말했습니다. Viral Hits 플레이리스트는 여전히 이용할 수 있다고 보도되었습니다.",
        ],
        links: [
          { label: "Music Ally, 2014, Spotify의 Viral 50 설명", href: "https://musically.com/2014/07/15/spotify-says-its-viral-50-chart-reaches-the-parts-other-charts-dont/" },
          { label: "Music Ally, 2026년 5월: Spotify가 바이럴 차트를 종료", href: "https://musically.com/2026/05/18/spotify-retires-viral-charts-but-viral-hits-playlist-lives-on/" },
        ],
      },
      {
        h3: "Instagram Reels의 트렌딩 오디오",
        paragraphs: [
          "Instagram의 크리에이터 안내는 트렌딩 오디오가 배포에 영향을 줄 수 있다고 말합니다. Instagram이 Reels를 순위 매기고 추천할 때 음악과 사운드를 포함한 트렌드의 인기를 고려하기 때문입니다.",
          "Adam Mosseri의 2021년 Instagram 설명은 2023년에 갱신되었으며, Reels의 중요한 예측 중 하나는 누군가가 오디오 페이지를 여는지이고, 콘텐츠에 대한 신호 가운데 오디오 트랙을 듭니다. Meta의 Reels 순위 노트도 내가 만드는 릴에서 그 오디오를 쓸 가능성을 예측합니다. 이 페이지들 중 어디도 그것이 시작되는 게시 수를 제시하지 않습니다.",
        ],
        links: [
          { label: "크리에이터를 위한 Instagram: 도달에 도움이 되는 것", href: "https://creators.instagram.com/how-to-grow?locale=en_GB" },
          { label: "Adam Mosseri: Instagram이 작동하는 방식에 더 많은 빛", href: "https://about.instagram.com/blog/announcements/shedding-more-light-on-how-instagram-works" },
          { label: "Meta: Instagram Reels 순위", href: "https://transparency.meta.com/features/explaining-ranking/ig-reels-chaining/" },
        ],
      },
    ],
  },
};

export default page;
