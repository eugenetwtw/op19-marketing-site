export type BookImage = {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
  lowRes?: boolean;
  chapter: string;
};

export const book = {
  title: "基督徒的怪異行為和瘋狂想法",
  shortTitle: "怪異行為和瘋狂想法",
  subtitle: "一本用反諷語氣向非基督徒傳遞福音的書",
  author: "張渝江",
  authorEn: "Eugene Chang",
  isbn: "978-626-01-8079-9",
  price: "NT$399",
  priceLabel: "定價 NT$ 399 元",
  publisher: "綠圖顧問 ChartGreen Consult",
  phone: "04-2238-0017",
  edition: "修訂版：2026年12月",
  firstEdition: "初版：2025年9月",
  copyright: "© 版權所有 2025–2026 張渝江",
  copyrightEn: "© Copyright 2025–2026 Eugene Chang (ChartGreen Consult). All Rights Reserved.",
  photoNote:
    "本書照片除另行標示者外，均為作者親攝或自有藏書實拍；各章概念圖表為解析書中觀念所繪製之原創資訊圖解",
  purchaseNote: "其餘購書通路待出版上架後更新",
  donationNote:
    "銷售書籍的收入扣掉成本的剩餘，我會把它捐給台灣台中的東海靈糧堂，還有台灣的 Hope 教會。",
};

export const googlePlayUrl =
  "https://play.google.com/store/books/details?id=231FEgAAQBAJ&pli=1";

export const amazonKdpUrl = "https://www.amazon.com/dp/B0HXP3S6ZR";

export const pubuUrl = "https://www.pubu.com.tw/ebook/721976";

export const appleBooksUrl =
  "https://books.apple.com/us/book/%E5%9F%BA%E7%9D%A3%E5%BE%92%E7%9A%84%E6%80%AA%E7%95%B0%E8%A1%8C%E7%82%BA%E5%92%8C%E7%98%8B%E7%8B%82%E6%83%B3%E6%B3%95/id6851918883?ls=1";

export type PurchaseChannel = {
  id: string;
  name: string;
  href: string | null;
  status: "available" | "pending";
};

export const purchaseChannels: PurchaseChannel[] = [
  {
    id: "google-play",
    name: "Google Play 圖書",
    href: googlePlayUrl,
    status: "available",
  },
  {
    id: "amazon-kdp",
    name: "Amazon KDP",
    href: amazonKdpUrl,
    status: "available",
  },
  {
    id: "pubu",
    name: "Pubu",
    href: pubuUrl,
    status: "available",
  },
  {
    id: "apple-books",
    name: "Apple Books",
    href: appleBooksUrl,
    status: "available",
  },
  {
    id: "print",
    name: "紙本書",
    href: null,
    status: "pending",
  },
];

export const stats = [
  { value: "序＋5 大部分＋12 章", label: "全書結構" },
  { value: "逾 12.8 萬字", label: "128,174 字元" },
  { value: "291 則註腳", label: "正文頁底註腳" },
  { value: "70 張", label: "實拍與原創圖解" },
];

export const navItems = [
  { href: "#preface", label: "寫作緣起" },
  { href: "#chapters", label: "12章導覽" },
  { href: "#debates", label: "直球對決" },
  { href: "#gallery", label: "圖解實拍" },
  { href: "#author", label: "作者簡介" },
  { href: "#specs", label: "書籍資訊" },
  { href: "#purchase", label: "購書" },
];

export const images = {
  coverFront: {
    src: "/images/01_cover_front.jpg",
    alt: "《基督徒的怪異行為和瘋狂想法》正面封面",
    caption:
      "封面：基督徒的怪異行為和瘋狂想法——一本用反諷語氣向非基督徒傳遞福音的書／張渝江",
    width: 1600,
    height: 2272,
    chapter: "封面",
  },
  coverBack: {
    src: "/images/02_cover_back.jpg",
    alt: "《基督徒的怪異行為和瘋狂想法》封底",
    caption:
      "封底文案：被人打了右臉，還把左臉轉過去給人再打一次？……請帶著你的懷疑、精明與吐槽，一同踏上這趟旅程（含 ISBN 978-626-01-8079-9、定價 NT$ 399 元）",
    width: 1600,
    height: 2272,
    chapter: "封底",
  },
  authorFlap: {
    src: "/images/03_cover_front_flap_author.jpg",
    alt: "封面右摺頁作者簡介與張渝江肖像",
    caption:
      "前摺口：張渝江 Eugene Chang；台灣大學土木法律雙學士／台灣大學地質科學碩士／芝加哥伊利諾大學 財務管理碩士（MBA）／土木工程技師／法院工程鑑定人／ISO27001 資安主導稽核員／綠圖顧問負責人",
    width: 615,
    height: 2482,
    chapter: "封面（前摺口）作者簡介",
  },
  luceChapel: {
    src: "/images/04_preface_luce_chapel_author.jpg",
    alt: "作者於東海大學路思義教堂內仰望天窗",
    caption: "圖：握過濕冷傳單的人，多年後以基督徒身分走進路思義，2026",
    width: 480,
    height: 853,
    lowRes: true,
    chapter: "序",
  },
  fiveCheckpoints: {
    src: "/images/05_preface_five_checkpoints_diagram.png",
    alt: "五道查核關卡資訊圖解",
    caption: "圖：五道查核關卡：行為、想法、契約、量尺、防詐",
    width: 1200,
    height: 1600,
    chapter: "序",
  },
  jesusLovesYou: {
    src: "/images/06_ch02_jesus_loves_you_street.jpg",
    alt: "杭州太平門直街教堂尖頂與 Jesus loves you 招牌",
    caption: "圖：太平門直街的尖頂與「Jesus loves you」，2025",
    width: 480,
    height: 360,
    lowRes: true,
    chapter: "第2章｜禱告、聚會與凡事感恩的怪異行為",
  },
  collarHedge: {
    src: "/images/07_ch01_collar_hedge_diagram.png",
    alt: "第1章領口避險資訊圖解",
    caption: "圖：領口避險：賣掉報復幻想，換一條人生不破底的地板線",
    width: 1200,
    height: 1600,
    chapter: "第1章｜不報復的怪異行為",
  },
  cagedFox: {
    src: "/images/08_ch10_tokyo_caged_fox_shrine.jpg",
    alt: "東京錦糸町錦糸稻荷神社鐵籠裡的狐狸神使",
    caption: "圖：東京錦糸町「錦糸稻荷神社」鐵籠裡的狐狸神使，2026",
    width: 480,
    height: 640,
    lowRes: true,
    chapter: "第10章｜迷信的復興",
  },
  kannonWall: {
    src: "/images/09_ch10_tokyo_koto_kannon_wall.jpg",
    alt: "東京墨田區江東觀世音刻滿姓名的石牆",
    caption: "圖：東京墨田區「江東觀世音」刻滿姓名的石牆，2026",
    width: 480,
    height: 640,
    lowRes: true,
    chapter: "第10章｜迷信的復興",
  },
  vendingFather: {
    src: "/images/10_ch10_vending_vs_father_illustration.jpg",
    alt: "自動販賣機交易與父子同行的對照插圖",
    caption: "圖：迷信的自動販賣機交易 vs. 察驗後的父子信任",
    width: 1152,
    height: 864,
    chapter: "第10章｜迷信的復興",
  },
  fengjiaTalk: {
    src: "/images/11_ch10_fengjia_blockchain_talk_2017.jpg",
    alt: "2017年逢甲大學區塊鏈專題演講現場",
    caption: "圖：2017年逢甲演講：在全民炒幣前先講清楚區塊鏈",
    width: 1600,
    height: 1600,
    chapter: "第10章｜迷信的復興",
  },
  routeHome: {
    src: "/images/12_ch12_route_home_diagram.png",
    alt: "第12章回家路線資訊圖解",
    caption: "圖：從無力償還到清償證明的回家路線",
    width: 1200,
    height: 1600,
    chapter: "第12章｜給非基督徒的溫柔邀請",
  },
} satisfies Record<string, BookImage>;

export const galleryImages: BookImage[] = [
  images.coverFront,
  images.coverBack,
  images.authorFlap,
  images.luceChapel,
  images.fiveCheckpoints,
  images.collarHedge,
  images.jesusLovesYou,
  images.cagedFox,
  images.kannonWall,
  images.vendingFather,
  images.fengjiaTalk,
  images.routeHome,
];

export const preface = {
  title: "序：一個工程師、法律人與財經人的信仰告白",
  signed: "2026年12月24日， 於台中國家歌劇院左",
  street: [
    "上個世紀末，一個聖誕夜，天上下著細雨，街頭又冷又吵。我那時在台大唸書，軍公教的家裏有三個小孩要養，我已成年多時，我自力為生，但財務困窘生活很痛苦。",
    "我走在台大對面大學口校園書房旁的人行道上，雨中有人往我手裡塞來一張傳單，上頭印著「耶穌愛你」。那時候我對信仰只有冷笑，握著那張紙，只覺得世紀末的濕冷裡，什麼火種都濕透了，點不起來，什麼都不該太期待。誰也沒想到，將近三十年後，我自己寫了一本書，替當年那張傳單辯護。",
  ],
  poemLead: "序中收錄作者年輕時寫的詩〈聖誕〉（收錄在2014年出版的《被遺忘的詩集》），開頭：",
  poem: "接著妳手中遞來的傳單／「耶穌愛你」／「聖誕快樂」",
  chapel:
    "那根火柴當年點不起來，可是有一座教堂，我看了一輩子，都沒真正看懂。東海大學的路思義教堂（Luce Memorial Chapel），是我從小來台中必去的地方。2016年初，我們應邀用無人機替這座教堂建立三維模型。它是由四片雙曲拋物面（Hyperbolic Paraboloid）薄殼撐起來的。儀器量得出每一道曲面的座標，卻量不出蓋它的人心裡那份信仰。2026年5月，我以基督徒的身分走了進去。",
  whyRead: [
    "你會拿起這本書，很可能是因為你對基督徒的某些行為感到困惑，甚至覺得他們有點「不正常」。在佛道教跟民間信仰佔多數的台灣，這種感覺再自然不過了。",
    "他們被人打了右臉，居然說要把左臉也轉過去；他們閉著眼睛對空氣說話，說這叫禱告；他們在人生摔得最慘的時候，還在說「感謝主」；他們把辛苦賺來的真金白銀，捐給一個看不見的上帝。如果你覺得這些事很怪，你的直覺沒有錯，這些確實違反人性本能。",
  ],
  longView: [
    "在金融市場待久的人都學過一課：短期看起來最漂亮的，長期未必活得下來。",
    "這本書不強迫推銷你受洗，只邀請你把時間拉長，陪一個工程師、法律人兼財金經理人，對基督教做一場誠實的「盡職調查」。",
  ],
  checkpoints:
    "這場盡職調查，我分成五道查核關卡。第一關查外在：轉左臉、禱告、凡事感恩、奉獻，這些讓人摸不著頭腦的「怪異行為」（第一部分，第1至3章）。第二關往深處挖，查更瘋的內在「瘋狂想法」。不只是在苦難與死亡裡存盼望，還相信死人復活、罪人竟能不靠績效功德，白嫖「因信稱義」（第二部分，第4至5章）。",
  checkpointsMore:
    "第三關拆開聖經（Bible）這份古老契約，用刑法與民法的眼光看耶穌（Jesus）怎樣「成全律法」，從十誡（Ten Commandments）一路奠定現代憲政地基（第三部分，第6至7章）。第四關換拿工程師的量尺，測一測科學模型的邊界與良心的鋼筋（第四部分，第8至9章）。第五關，陪你做一場迷信與邪教的防詐除錯（第五部分，第10至12章）。",
  closing: "請帶著你的懷疑、精明與吐槽翻開第一頁，我們就從第一個怪異行為開始。",
};

export type Chapter = {
  id: string;
  number: string;
  title: string;
  opening: string;
  summary: string;
  images?: BookImage[];
};

export type Part = {
  id: string;
  label: string;
  title: string;
  note?: string;
  chapters: Chapter[];
};

export const parts: Part[] = [
  {
    id: "part-1",
    label: "第一部分",
    title: "怪異行為——違反人性直覺，卻符合最高風控的生活方式",
    chapters: [
      {
        id: "ch-1",
        number: "第1章",
        title: "不報復的怪異行為",
        opening: "有人欺負你，為什麼不連本帶利討回來？",
        summary:
          "作者從2017年底在彰化地院為損鄰鑑定案出庭作證、遭對方律師連番刁難的經驗說起。本章用大腦神經科學、法制史與選擇權避險（Put Option & Collar）邏輯重新算帳，指出「這套看起來最怪異的行為，其實是極度冷靜的風險控管」。小節：報復很爽，但誰在替這份爽感買單？／「以眼還眼」其實是法制史上的賠償上限／人生的消能阻尼與賣權／愛仇敵，不是把刀遞給拿刀砍你的人。",
        images: [images.collarHedge],
      },
      {
        id: "ch-2",
        number: "第2章",
        title: "禱告、聚會與凡事感恩的怪異行為",
        opening: "焦慮到睡不著的夜裡，你跟誰說話、跟誰走在一起？",
        summary:
          "作者用結構工程的眼光，把禱告、聚會與感恩看成「一套生命結構」，讓現代人「在強震與疲勞轟炸下還能裂而不倒」。內容包括把禱告比作「一本連生氣與抱怨都不刪稿的禱告日記」、作者旅途中在東京、杭州、烏魯木齊、青島與東海路思義教堂的聚會，以及安息日與「感謝主」。",
        images: [images.jesusLovesYou],
      },
      {
        id: "ch-3",
        number: "第3章",
        title: "管錢與奉獻的怪異行為",
        opening: "在一個用身價衡量人的世界，怎麼管錢才不會被錢管死？",
        summary:
          "作者先聲明「這本書不收奉獻，你讀完也不用捐一毛錢給我」，再用民法、貨幣史與芝加哥金融市場的經驗談聖經對金錢的看法。內容包括信用透支與「欠債的是債主的僕人」、凱撒的銀幣、CBOE 選擇權課與 Bittman 的簽名，以及「你是資產的大股東，還是受託的專業經理人？」。",
      },
    ],
  },
  {
    id: "part-2",
    label: "第二部分",
    title: "瘋狂想法——面對黑天鵝、復活與「白白稱義」的顛覆邏輯",
    chapters: [
      {
        id: "ch-4",
        number: "第4章",
        title: "苦難與死亡的瘋狂想法",
        opening: "當黑天鵝砸下來，好人為什麼偏偏受苦？",
        summary:
          "從921到花蓮地震，作者以勘災經驗談「人生的黑天鵝」，並以《約伯記》回應因果報應式的風涼話。章中寫到海陸同袍、父母相繼離世與「沒能載母親飆車的遺憾」，以及「如果死亡不是句點，只是換一個房間」。",
      },
      {
        id: "ch-5",
        number: "第5章",
        title: "復活與因信稱義的瘋狂想法",
        opening: "死透的人能重來、欠百億的帳能歸零？一張押注永恆的『買權』與『清償證明』",
        summary:
          "作者走過長崎、恩荷芬、哈爾濱三座被燒過的城市，指出「重建不等於復活」；再以法律人的角度檢視復活這樁兩千年懸案。後半談帕斯卡賭注（比喻為買權）、林布蘭的破產、杜斯妥也夫斯基與 AI 分身，以及「比復活更顛覆商業直覺的瘋狂想法：因信稱義」。",
      },
    ],
  },
  {
    id: "part-3",
    label: "第三部分",
    title: "聖經與法治底層——法律人怎麼讀這份「還在生效的合約」",
    chapters: [
      {
        id: "ch-6",
        number: "第6章",
        title: "聖經到底是什麼書",
        opening: "近百萬字（九十三萬）的聖經，我想請你先讀其中的三千字就好（千分之三）。",
        summary:
          "作者從東京中野舊書店區找到的一本標價五百日圓的舊聖經談起，說明「你買了一本書，其實帶回一座圖書館」。內容涵蓋舊約與新約的脈絡、四卷福音書、六十六卷如何成典、聖經人物的懷疑，最後提出「如果你只打算花三個晚上讀聖經」的讀法。",
      },
      {
        id: "ch-7",
        number: "第7章",
        title: "從十誡、羅馬法到現代憲法",
        opening: "一個法律人看聖經如何寫進了今天的刑法、民法與人權",
        summary:
          "作者從台大法學院徐州路舊址談起，分憲法、刑法、民法、程序等面向，說明現代法制地基中的聖經根源（如拿伯的葡萄園、《Lex, Rex》、摩西十誡）。章末結論：「憲法能把權力鎖進三權分立的籠子……法律只能限權，不能換心。」",
      },
    ],
  },
  {
    id: "part-4",
    label: "第四部分",
    title: "科學立場看聖經——模型有邊界，理性之外還有什麼？",
    chapters: [
      {
        id: "ch-8",
        number: "第8章",
        title: "科學量不到的事",
        opening: "模型的邊界、馬可夫鏈，與為什麼人天生想找神？",
        summary:
          "作者以理工出身的立場，從鼠疫停課時的牛頓談「科學」的謙卑，再談工程模型的邊界、趴在地毯上的機器狗，以及馬可夫鏈與 ChatGPT。結論之一：「模型能替你算出機率，卻無法替你做生命的主人。」",
      },
      {
        id: "ch-9",
        number: "第9章",
        title: "良心的鋼筋與活著的意義",
        opening: "如果人只是化學反應，正義與愛撐得住嗎？",
        summary:
          "本章回應「道德是相對的」說法，從「嘴上說道德相對，直到自己的車被撞」、瑞士上司阿諾與結構裡看不見的鋼筋，談到「如果神父是 ChatGPT 呢？」與意義危機。章末回到1991年微雨夜父親陪他在吉野家吃晚餐的記憶。",
      },
    ],
  },
  {
    id: "part-5",
    label: "第五部分",
    title: "除錯與防詐——用金融查帳與憲政制衡看迷信、邪教與真信仰",
    note: "正文部分頁標題作「第五部分：除錯、防詐與邀請」，副題「盡責調查，迷信、邪教、真信仰與溫柔的邀約」",
    chapters: [
      {
        id: "ch-10",
        number: "第10章",
        title: "迷信的復興",
        opening:
          "別急著跟人撇清關係——你被笑的那個『迷信』，跟你得救，因信稱義的那個『信』，從頭到尾都是同一個字。",
        summary:
          "作者從東京錦糸町「錦糸稻荷神社」鐵籠裡的狐狸神使，以及「江東觀世音」刻滿姓名的石牆，區分「因信稱義的清醒選擇」與「靠恐懼與慾望做交易的盲目操控」。也談《納瓦爾寶典》與成功迷信，並提出「防迷信的第一鐵律：先弄懂，再相信」。",
        images: [images.cagedFox, images.kannonWall],
      },
      {
        id: "ch-11",
        number: "第11章",
        title: "邪教與變質教會-防詐指南",
        opening: "沒有財報審計與權力制衡，就是宗教龐氏騙局",
        summary:
          "作者表示要「拿出資安稽核員、法律人與財經人的看家本領，陪你做一場不留情面的盡職調查」。內容從馬多夫騙局談到統一教解散令，並提出「進門先問三句話：錢去哪？誰不准問？走得了嗎？」。",
      },
      {
        id: "ch-12",
        number: "第12章",
        title: "給非基督徒的溫柔邀請",
        opening: "心中有那些說不出口的痛，那扇門也永遠為你開著",
        summary:
          "作者回顧年輕時自許為施洗者約翰的孤傲，談「指向天空的手指：人靠自己當不了救世主」，並「用大白話講清楚：『福音』到底是什麼？」。最後邀請讀者開始自己的「盡職調查」Due Diligence，並回應台灣人最常卡關的兩個敏感問題。",
        images: [images.routeHome],
      },
    ],
  },
];

export const chapterTwelveClose =
  "福音不是教你怎麼咬牙把自己改造成聖人，而是告訴那個快撐不下去的你：回家吧。";

export const quotes = [
  {
    text: "誰也沒想到，將近三十年後，我自己寫了一本書，替當年那張傳單辯護。",
    source: "序",
  },
  {
    text: "這本書不強迫推銷你受洗，只邀請你把時間拉長，陪一個工程師、法律人兼財金經理人，對基督教做一場誠實的「盡職調查」。",
    source: "序",
  },
  {
    text: "報復的爽感只有三秒鐘，帳單最後卻寄回復仇者自己家。",
    source: "第1章",
  },
  {
    text: "投幣就一定要掉出你指定的飲料，那叫自動販賣機（第10章會專門拆解迷信），不叫親子關係。",
    source: "第2章「直球對決」",
  },
  {
    text: "長崎、恩荷芬、哈爾濱，三座城市讓我看到同一件事：城市炸平了能重建，教堂燒成空殼也能照原樣再蓋一座。但人死了，你能重建一個「他」嗎？那叫複製品。",
    source: "第5章",
  },
  {
    text: "法律只能限權，不能換心。",
    source: "第7章",
  },
  {
    text: "模型能替你算出機率，卻無法替你做生命的主人。",
    source: "第8章",
  },
  {
    text: "白白給，是因為祂是父親，不是商人。",
    source: "第10章「直球對決」",
  },
  {
    text: "福音不是教你怎麼咬牙把自己改造成聖人，而是告訴那個快撐不下去的你：回家吧。",
    source: "第12章",
  },
];

export type DebateRound = {
  jabLabel: string;
  jab: string;
  replies: string[];
};

export type Debate = {
  id: string;
  chapter: string;
  title: string;
  rounds: DebateRound[];
};

export const debates: Debate[] = [
  {
    id: "debate-2",
    chapter: "第2章",
    title: "直球對決：禱告與聚會的兩個白眼",
    rounds: [
      {
        jabLabel: "吐槽一",
        jab: "為病人禱告病人還是走了、為工作禱告還是被裁員，禱告沒效時基督徒怎麼自圓其說？",
        replies: [
          "投幣就一定要掉出你指定的飲料，那叫自動販賣機（第10章會專門拆解迷信），不叫親子關係。2002年12月家母在省立豐原醫院化療，有很長一段時間我睡在病床旁的小床陪她，母親最後還是走了。後來走過創業與人生的低谷，我才慢慢體會，禱告給我的力量從來不是逼上帝照我的劇本演，而是在失控的黑夜裡知道：不管幾點撥出去，電話那頭永遠有人接聽。",
        ],
      },
      {
        jabLabel: "吐槽二",
        jab: "我很怕走進教會被一群人過度熱情包圍、問東問西還催我受洗，光想就社恐發作！",
        replies: [
          "這種感受我非常懂。在健康的教會，你可以安靜坐在最後一排，聽完就走，沒人有權強迫你留資料或簽單。如果哪間教會讓你覺得被情緒勒索（第11章有完整的教會防詐檢查表），請直接轉身換一間。",
        ],
      },
    ],
  },
  {
    id: "debate-3",
    chapter: "第3章",
    title: "直球對決：奉獻與財富的兩個白眼",
    rounds: [
      {
        jabLabel: "吐槽一",
        jab: "老實招來，教會講十一奉獻，說穿了不就是收俱樂部年費跟保護費嗎？沒繳會怎樣？",
        replies: [
          "你去任何一間正派教會看看，奉獻從來不是入會費。不捐一毛錢，照樣可以做禮拜、受洗、領聖餐。……反過來說，如果有哪個牧師跟你推銷「捐十萬上帝保證讓你股市賺一百萬」，請立刻把皮夾收起來走人。",
        ],
      },
      {
        jabLabel: "吐槽二",
        jab: "耶穌不是說『財主進天國比駱駝穿過針的眼還難』嗎？認真賺錢置產難道是原罪？",
        replies: [
          "把《馬太福音》19章前後文讀一遍就會發現，少年財主的問題根本不在有錢。……原來不是他擁有財產，是財產擁有了他。",
        ],
      },
    ],
  },
  {
    id: "debate-10",
    chapter: "第10章",
    title: "直球對決：求神問卜與買保護的兩個白眼",
    rounds: [
      {
        jabLabel: "吐槽一",
        jab: "老實說，我也看過很多基督徒考前臨時抱佛腳禱告求高分、買股票禱告求漲停，這不也是把上帝當自動販賣機嗎？",
        replies: [
          "這點完全沒講錯，教會歷史上自己也幹過。……宗教改革說穿了，就是一次全系統除錯。",
          "其實全本聖經裡，最反對把上帝當自動販賣機的正是耶穌自己。",
        ],
      },
      {
        jabLabel: "吐槽二",
        jab: "反正『寧可信其有，不可信其無』，多算幾次命、多買幾個開運物當買保險，有什麼壞處？",
        replies: [
          "信仰把條款攤在陽光下，迷信永遠不給你看條款。",
          "白白給，是因為祂是父親，不是商人。",
        ],
      },
    ],
  },
];

export const author = {
  websiteBio:
    "張渝江（Eugene Chang），土木技師、法律人、財經經理人兼資安稽核員。國立臺灣大學土木工程、法律財經法學雙學士及地質科學碩士，美國伊利諾大學芝加哥分校工商管理碩士（MBA）；大學畢業那年考取土木技師，從事工程鑑定二十多年，並取得 ISO27001 資安主導稽核員資格，為綠圖顧問負責人。著有工程、法律、科技、財經與信仰等著作。",
  lenses: [
    { title: "工程師／土木技師", detail: "土木工程技師，從事工程鑑定逾二十年" },
    { title: "法律人", detail: "國立臺灣大學法律財經法學學士" },
    { title: "財經人／財經經理人", detail: "美國伊利諾大學芝加哥分校工商管理碩士（MBA），主修金融市場與風險管理" },
    { title: "資安稽核員", detail: "ISO27001 資安主導稽核員" },
  ],
};

export const backCover = {
  questions: [
    "被人打了右臉，還把左臉轉過去給人再打一次？",
    "身處苦難與挫折，居然還能心存盼望？",
    "甚至相信死了幾天的人，真的會復活？",
  ],
  ledger: [
    "只看一天的損益表，分不出好公司與壞公司；",
    "但把時間拉長到十年、二十年呢？",
  ],
  invite:
    "這本書不是強迫推銷你受洗、信靠主，只邀請你把時間拉長，看一位土木技師、法律人、財經經理人兼資安稽核員，對基督教做一場誠實的「盡職調查」（Due Diligence）：",
  bullets: [
    "左右臉與寬恕：不讓仇恨綁架人生的長期策略",
    "信靠與活出對的人生（因信稱義）：撐起現代憲政法治的隱形鋼筋",
    "十字架上的贈與：欠下的代價已全數付清，只等你領受",
  ],
  closing: "請帶著你的懷疑、精明與吐槽，一同踏上這趟旅程",
};

export const credits = [
  { label: "作者／出版者", value: "張渝江" },
  { label: "編輯", value: "張渝江" },
  { label: "封面設計", value: "張渝江" },
  { label: "插圖攝影", value: "張渝江" },
];
