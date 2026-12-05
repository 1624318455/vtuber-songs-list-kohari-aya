/* ============================================================
   这个仓库只服务一位主播。
   要为新主播做一份歌单：Fork 仓库 → 改这个文件 → 换 assets/ 里的立绘
   → 部署。不要在一个仓库里放多位主播：歌单数量、更新时间一旦不同，
   看的人会忍不住横向比较，主播本人也会被拉进比较里。
   ============================================================ */

window.STREAMER = {
  name: "小针彩",
  romaji: "Kohari Aya",
  accent: "#FE688D",
  accentDeep: "#E84F7A",
  accentSoftDay: "#FFE6ED",
  accentSoftNight: "#3A2334",
  tagline: "想点的歌，一秒就找到。",
  portrait: "assets/portrait.webp",

  /* 首屏姿势序列：滚动到第几张由「舞台自己的进度」算，跟歌单长度无关。
     assets/poses 里是抠好、按脚底对齐、统一 800×1600 的 WebP，
     新增一张只要往数组里加路径，切换节奏会自动重算。
     留空则回退到上面的 portrait（只有一张，不做切换）。 */
  poses: [
    "assets/poses/bunny-21.webp",
    "assets/poses/bunny-17.webp",
    "assets/poses/bunny-18.webp",
    "assets/poses/bunny-19.webp",
    "assets/poses/bunny-20.webp"
  ],

  /* 备选服装：每套一组姿势，在「炸虾是GOAT」页用造型下拉切换。
     themeOutfit 只决定第一次来、还没手动选过造型时的默认穿法；
     之后选择存在本地，换主题不会再把衣服换掉。
     没在这里列出的不会被加载，首屏只拉当前那一套。 */
  outfits: {
    bunny: ["assets/poses/bunny-21.webp", "assets/poses/bunny-17.webp", "assets/poses/bunny-18.webp", "assets/poses/bunny-19.webp", "assets/poses/bunny-20.webp"],
    techwear: ["assets/poses/techwear-05.webp", "assets/poses/techwear-06.webp", "assets/poses/techwear-07.webp", "assets/poses/techwear-08.webp", "assets/poses/techwear-09.webp"],
    cardigan: ["assets/poses/cardigan-11.webp", "assets/poses/cardigan-12.webp", "assets/poses/cardigan-13.webp", "assets/poses/cardigan-14.webp", "assets/poses/cardigan-15.webp"]
  },
  outfit: "bunny",

  /* 造型下拉里显示的名字。fork 换人没填就直接用 outfits 的 key。 */
  outfitLabels: {
    bunny: "兔耳外套",
    techwear: "机能服",
    cardigan: "地雷系外套"
  },

  /* 首次访问的默认搭配：糖果粉配兔耳外套，深夜与心之怪盗共用地雷系
     （靠皮肤滤镜分开：一个压暗偏冷、一个转暗红），莱茵配机能服。
     只是初始值，不再跟着主题切换；填了 outfits 里没有的 key 会退回 outfit。 */
  themeOutfit: {
    light: "bunny",
    night: "cardigan",
    rhine: "techwear",
    p5: "cardigan"
  },

  updatedAt: "2026-12-04",
  sample: false,

  /* 顺序按歌回里的呈现顺序排，不另做字母序。
     原唱不确定的先写「未标注」，歌手筛选里能一眼看出还有几条待补。 */
  songs: [
    { title: "好想你", artist: "朱主爱", lang: "zh" },
    { title: "17", artist: "椎名林檎", lang: "jp" },
    { title: "宁夏", artist: "梁静茹", lang: "zh" },
    { title: "安静", artist: "周杰伦", lang: "zh" },
    { title: "雨下一整晚", artist: "周杰伦", lang: "zh" },
    { title: "公园", artist: "方大同", lang: "zh" },
    { title: "绝不认输", artist: "未标注", lang: "zh" },
    { title: "叮咚鸡", artist: "未标注", lang: "zh" },
    { title: "老公天下第一", artist: "未标注", lang: "zh", note: "吐司版" },
    { title: "太聪明", artist: "陈绮贞", lang: "zh" },
    { title: "我的未来式", artist: "未标注", lang: "zh", note: "跨年歌回" },
    { title: "恋爱ing", artist: "五月天", lang: "zh" },
    { title: "我知道", artist: "BY2", lang: "zh" },
    { title: "断了的弦", artist: "周杰伦", lang: "zh" },
    { title: "我怀念的", artist: "孙燕姿", lang: "zh" },
    { title: "至少还有你", artist: "林忆莲", lang: "zh" },
    { title: "地图", artist: "黄淑惠", lang: "zh" },
    { title: "开始放手", artist: "黄淑惠", lang: "zh" },
    { title: "旅行的意义", artist: "陈绮贞", lang: "zh" },
    { title: "一辈子的孤单", artist: "刘若英", lang: "zh" },
    { title: "握不住的他", artist: "林俊杰", lang: "zh" },
    { title: "你要的爱", artist: "戴佩妮", lang: "zh" },
    { title: "热气球", artist: "黄淑惠", lang: "zh" },
    { title: "屑屑", artist: "ChiliChill", lang: "zh" },
    { title: "Wui229", artist: "陈娴静", lang: "zh" }
  ],

  /* ---------- 主播页：公开资料 ----------
     来源：萌娘百科「小针彩」条目（CC BY-NC-SA 4.0），2026-12-04 校对。
     只写有出处的东西：身高、生日这类如果哪天她本人或官方改了口径，
     直接改这里；没有公开的（比如真名、住址）不猜、不补。
     关注数、粉丝牌这种每天在变的数字不收，省得下一次打开就对不上。 */
  bio: {
    lede: "可爱担当，但是作为萝莉却喜欢恐怖游戏。",
    facts: [
      { label: "身高", value: "155cm" },
      { label: "生日", value: "4月14日" },
      { label: "星座", value: "白羊座" },
      { label: "出道", value: "2024.08.28" },
      { label: "所属", value: "MUGEN-LIVE" },
      { label: "形象设计", value: "澡堂歌星" },
      { label: "萌点", value: "萝莉 / 宅女 / 失眠" },
      { label: "代表色", value: "#FE688D", swatch: true }
    ],
    intro: {
      lead: "2024 年 7 月，卟啵电竞中国发布企划启动预告、公开成员账号，她以「卟啵少女A」的代号第一次出现在名单里；8 月 28 日出道。2025 年 10 月 16 日，移籍至 MUGEN-LIVE。",
      bullets: [
        "会和她身边形影不离的玩偶的怪物说话。",
        "专精 APEX，武器主要用步枪 + 冲锋枪。"
      ]
    },
    timeline: [
      { date: "2024.07.14", text: "卟啵电竞中国发布企划启动预告并公开成员账号，她的代号是「卟啵少女A」。" },
      { date: "2024.08.06", text: "初投稿，是一段 APEX 剪辑《APEX碎甲的声音真的很好听》。" },
      { date: "2024.08.11", text: "相关情报完全解禁，定于 8 月 28 日出道直播。" },
      { date: "2024.08.28", text: "出道，正式开始活动。" },
      { date: "2025.10.16", text: "转入 MUGEN-LIVE。" }
    ],
    trivia: [
      { title: "催过 R-301", text: "出道前的手账狠狠吐槽过 R-301 还不增强，好在出道之前如她所愿，EA 把 R-301 增强回来了。" }
    ],
    links: [
      { label: "B 站空间", href: "https://space.bilibili.com/3546695948306751" },
      { label: "直播间", href: "https://live.bilibili.com/1972360561" },
      { label: "萌娘百科条目", href: "https://mzh.moegirl.org.cn/小针彩" }
    ],
    source: "资料整理自萌娘百科「小针彩」条目，2026-12-04 校对。条目本身靠人维护，若与她的最新说法不符，以她本人为准。"
  },

  /* ---------- 关于页：本站说明 ---------- */
  profile: {
    lede: "小针彩在歌回里唱过的、以及明确点过的歌，都收在这里。",
    paragraphs: [
      "按歌名和歌手整理，方便开播时快速报出歌名。",
      "标了 Cover 的是翻唱版，没标的按原唱记。同一首歌两种都唱过，会分别列一行。",
      "整理靠人工，难免有漏——发现缺歌、歌名写错，或者某首其实不是她唱的，告诉整理者就好。"
    ]
  },

  /* 本站约定：三块固定说明，改文案直接改这里 */
  notes: [
    {
      title: "非官方",
      text: "粉丝自发维护，与主播本人及所属机构无关。站上不使用主播名义接任何东西。"
    },
    {
      title: "只做歌单",
      text: "不转载直播录像，不提供音源。这里只有歌名、歌手和版本。"
    },
    {
      title: "手动更新",
      text: "曲目由人一手一手补进来，更新日期显示在歌单页顶部，比日期新的歌可能还没录进来。"
    }
  ]
};
