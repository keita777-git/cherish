export const SHOP = {
  brand: 'cherish',
  name: 'girls bar cherish',
  jpName: 'ガールズバーチェリッシュ',
  tagline: '居心地の良いアットホームなガールズバーです',
  area: '横浜・伊勢佐木長者町 / 日ノ出町 / 関内エリア',
  stationWalk: '伊勢佐木長者町駅・日ノ出町駅 徒歩5分 / JR関内駅 徒歩7分',
  stations: [
    'ブルーライン 伊勢佐木長者町駅 徒歩5分',
    '京急線 日ノ出町駅 徒歩5分',
    'JR関内駅 徒歩7分',
  ],
  zip: '〒231-0033',
  address: '神奈川県横浜市中区長者町7-114 AKビル2F',
  tel: '045-334-7067',
  hours: '19:00〜5:00',
  closed: '不定休',
  seats: 'カウンター13席',
  payment: '現金 / 各種クレジットカード / 電子決済 / QRコード決済',
  accessGuide: 'ドン・キホーテ伊勢佐木店を正面に右にまっすぐ、助六寿司を目印に階段2階です',
  mapEmbedUrl:
    'https://maps.google.com/maps?q=%E3%80%92231-0033%20%E7%A5%9E%E5%A5%88%E5%B7%9D%E7%9C%8C%E6%A8%AA%E6%B5%9C%E5%B8%82%E4%B8%AD%E5%8C%BA%E9%95%B7%E8%80%85%E7%94%BA7-114%20AK%E3%83%93%E3%83%AB&hl=ja&t=&z=17&ie=UTF8&iwloc=&output=embed',
  mapOpenUrl:
    'https://www.google.com/maps/search/?api=1&query=%E3%80%92231-0033%20%E7%A5%9E%E5%A5%88%E5%B7%9D%E7%9C%8C%E6%A8%AA%E6%B5%9C%E5%B8%82%E4%B8%AD%E5%8C%BA%E9%95%B7%E8%80%85%E7%94%BA7-114%20AK%E3%83%93%E3%83%AB',
  sns: [
    { id: 'instagram', label: 'Instagram', handle: '@cherish_girlsbar_test', href: 'https://www.instagram.com/' },
    { id: 'tiktok', label: 'TikTok', handle: '@cherish_bar', href: 'https://www.tiktok.com/' },
    { id: 'x', label: 'X', handle: '@cherish_bar', href: 'https://x.com/' },
  ],
};

export const NAV_ITEMS = [
  { label: 'HOME', jp: 'ホーム', href: '/' },
  { label: 'CAST', jp: 'キャスト', href: '/cast/' },
  { label: 'SYSTEM', jp: '料金システム', href: '/system/' },
  { label: 'MENU', jp: 'メニュー', href: '/menu/' },
  { label: 'MOOD', jp: 'お店の雰囲気', href: '/mood/' },
  { label: 'SHOP', jp: '店舗情報', href: '/shop/' },
];

export const CAST_LIST = [
  {
    id: 'akari',
    name: 'あかり',
    ruby: 'AKARI',
    today: true,
    isNew: false,
    shift: '20:00〜25:00',
    height: '158cm',
    hobby: 'カフェ巡り・映画鑑賞',
    favoriteDrink: 'ピーチフィズ',
    comment: 'お一人様でも大歓迎です！たくさんお話ししましょう。',
    tint: '#E2EFF5',
    photo: null,
  },
  {
    id: 'hinata',
    name: 'ひなた',
    ruby: 'HINATA',
    today: true,
    isNew: true,
    shift: '20:00〜24:30',
    height: '162cm',
    hobby: 'お菓子作り・散歩',
    favoriteDrink: 'カシスオレンジ',
    comment: '明るい笑顔でお迎えします。気軽に話しかけてください！',
    tint: '#F6E8EE',
    photo: null,
  },
  {
    id: 'miyu',
    name: 'みゆ',
    ruby: 'MIYU',
    today: true,
    isNew: false,
    shift: '21:00〜25:00',
    height: '155cm',
    hobby: '旅行・グルメ探し',
    favoriteDrink: 'レモンサワー',
    comment: '美味しいお酒と一緒に楽しい夜を過ごしましょう♪',
    tint: '#E1F2F1',
    photo: null,
  },
  {
    id: 'sakura',
    name: 'さくら',
    ruby: 'SAKURA',
    today: true,
    isNew: false,
    shift: '20:00〜25:00',
    height: '160cm',
    hobby: 'ヨガ・ライブ参戦',
    favoriteDrink: 'ハイボール',
    comment: 'お仕事帰りの一杯、ぜひCherishでリフレッシュしてください。',
    tint: '#F2ECE3',
    photo: null,
  },
  {
    id: 'yui',
    name: 'ゆい',
    ruby: 'YUI',
    today: true,
    isNew: true,
    shift: '20:30〜25:00',
    height: '157cm',
    hobby: '写真・音楽鑑賞',
    favoriteDrink: 'シャンディガフ',
    comment: '入ったばかりですが一生懸命盛り上げます！',
    tint: '#E2EFF5',
    photo: null,
  },
  {
    id: 'cocoa',
    name: 'ここあ',
    ruby: 'COCOA',
    today: false,
    isNew: false,
    shift: '20:00〜24:00',
    height: '153cm',
    hobby: 'アニメ・ゲーム',
    favoriteDrink: 'カルーアミルク',
    comment: '共通の趣味のお話ができたら嬉しいです！',
    tint: '#F6E8EE',
    photo: null,
  },
  {
    id: 'rin',
    name: 'りん',
    ruby: 'RIN',
    today: true,
    isNew: false,
    shift: '21:00〜25:00',
    height: '164cm',
    hobby: 'ダーツ・ドライブ',
    favoriteDrink: 'ジントニック',
    comment: '賑やかに乾杯するのが大好きです！お待ちしてます。',
    tint: '#E1F2F1',
    photo: null,
  },
  {
    id: 'nanami',
    name: 'ななみ',
    ruby: 'NANAMI',
    today: false,
    isNew: true,
    shift: '20:00〜25:00',
    height: '159cm',
    hobby: 'ショッピング・美容',
    favoriteDrink: '白ワイン',
    comment: 'ゆったりお話ししたい方もぜひ遊びに来てくださいね。',
    tint: '#F2ECE3',
    photo: null,
  },
];

export const SYSTEM_DATA = {
  intro: '初めてのお客様にも安心してくつろいでいただけるよう、明朗でシンプルな料金システムを採用しております。',
  mainPlans: [
    {
      badge: 'SET料金',
      slot: 'オールタイム 60分',
      price: '¥3,000',
      taxNote: '（TAX 10%・サービス料 10% 別途）',
      includedTitle: 'A set 飲み放題（キンミヤ・ジムビーム・各種カクテル・各種ソフトドリンク）＋ カラオケ歌い放題',
      items: [
        { label: 'B set アップグレード（黒霧島・鍛高譚・吉四六・角・ジャックダニエル・メーカーズマーク追加）', price: '＋¥1,000' },
        { label: 'C set アップグレード（上記＋山﨑・白州追加）', price: '＋¥2,000' },
        { label: 'キャストドリンク', price: '¥1,000〜' },
        { label: 'TAX', price: '10%' },
        { label: 'サービス料', price: '10%' },
      ],
    },
    {
      badge: '初回限定',
      slot: '初回料金 60分',
      price: '¥2,000',
      taxNote: '（TAX 10%・サービス料 10% 別途）',
      includedTitle: '「ホームページ見てきた！」と伝えてくれた方は 初回料金60分 ¥2,000 ＋ テキーラサービス！',
      items: [
        { label: 'ご利用条件', price: 'ご入店時に「ホームページ見てきた！」とお伝えください' },
        { label: '初回特典', price: 'テキーラサービス' },
        { label: '飲み放題・設備', price: 'ウイスキー・焼酎・カクテル・ソフトドリンク飲み放題 ＋ カラオケ歌い放題' },
        { label: 'TAX / サービス料', price: 'TAX 10% / サービス料 10%' },
      ],
    },
  ],
  faqs: [
    {
      q: '一人でも入りやすいですか？',
      a: 'はい、カウンター中心の明るく開放的な店内ですので、お一人様でいらっしゃるお客様が半数以上です。スタッフ・キャストが丁寧にお迎えします。',
    },
    {
      q: 'クレジットカードや電子マネーは使えますか？',
      a: '現金のほか、VISA・Mastercard・JCB等の主要クレジットカード、交通系ICやPayPayなどのQR決済に対応しております。',
    },
    {
      q: '延長や追加注文の前に確認してもらえますか？',
      a: 'はい。お時間終了の約10分前にスタッフよりお声がけいたしますので、勝手に延長料金が発生することはございません。',
    },
    {
      q: '予約なしでも入店できますか？',
      a: 'もちろんご予約なしでのご来店も大歓迎です。お席の空き状況はお電話でもお気軽にお問い合わせいただけます。',
    },
  ],
};

export const MENU_DATA = {
  nomihodai: [
    {
      id: 'a-set',
      name: 'A set',
      price: '¥3,000',
      sub: '基本SET料金に含まれます',
      lead: 'まずは気軽に楽しめる基本の飲み放題コース',
      items: [
        'キンミヤ（焼酎）',
        'ジムビーム（ウイスキー）',
        '各種カクテル',
        '各種ソフトドリンク',
      ],
    },
    {
      id: 'b-set',
      name: 'B set',
      price: '＋¥1,000',
      sub: 'A set の内容に追加',
      lead: '人気焼酎・定番ウイスキーも飲み放題にグレードアップ',
      items: [
        '黒霧島 / 鍛高譚 / 吉四六',
        '角 / ジャックダニエル / メーカーズマーク',
      ],
    },
    {
      id: 'c-set',
      name: 'C set',
      price: '＋¥2,000',
      sub: 'A・B set の内容にさらに追加',
      lead: '希少なジャパニーズウイスキーも楽しめるプレミアムコース',
      items: [
        'ジャパニーズウイスキー：山﨑 / 白州',
      ],
    },
  ],
  drink: {
    categories: [
      {
        title: 'ビール・ハイボール',
        en: 'BEER & HIGHBALL',
        items: [
          { name: '生ビール（プレミアムモルツ）', price: '¥900' },
          { name: 'シャンディガフ', price: '¥900' },
          { name: '角ハイボール', price: '¥800' },
          { name: 'コークハイボール', price: '¥850' },
          { name: 'ジンジャーハイボール', price: '¥850' },
          { name: '知多ハイボール', price: '¥1,200' },
        ],
      },
      {
        title: 'サワー・お茶割り',
        en: 'SOUR & TEA MIX',
        items: [
          { name: 'こだわり生レモンサワー', price: '¥800' },
          { name: 'グレープフルーツサワー', price: '¥800' },
          { name: '白桃おろしサワー', price: '¥850' },
          { name: '男梅サワー', price: '¥800' },
          { name: 'ウーロンハイ', price: '¥800' },
          { name: '緑茶ハイ', price: '¥800' },
        ],
      },
      {
        title: 'カクテル',
        en: 'COCKTAIL',
        items: [
          { name: 'カシスオレンジ', price: '¥900' },
          { name: 'ファジーネーブル', price: '¥900' },
          { name: 'ピーチウーロン', price: '¥900' },
          { name: 'ジントニック', price: '¥900' },
          { name: 'モスコミュール', price: '¥900' },
          { name: 'カルーアミルク', price: '¥950' },
        ],
      },
      {
        title: 'ソフトドリンク・ノンアル',
        en: 'SOFT DRINK',
        items: [
          { name: 'ウーロン茶 / 緑茶', price: '¥600' },
          { name: 'オレンジジュース', price: '¥600' },
          { name: 'ジンジャーエール', price: '¥600' },
          { name: 'ノンアル ピーチフィズ', price: '¥750' },
          { name: 'ノンアル シトラススカッシュ', price: '¥750' },
        ],
        note: '※飲み放題（A set / B set / C set）以外の単品ドリンクも1杯からお気軽にご注文いただけます。',
      },
    ],
  },
  bottle: {
    categories: [
      {
        title: 'シャンパン・スパークリング',
        en: 'CHAMPAGNE & SPARKLING',
        items: [
          { name: 'カフェ・ド・パリ 各種', price: '¥7,000' },
          { name: 'モエ・エ・シャンドン アンペリアル', price: '¥16,000' },
          { name: 'モエ・エ・シャンドン ネクター ロゼ', price: '¥22,000' },
          { name: 'ヴーヴ・クリコ イエローラベル', price: '¥20,000' },
          { name: 'ドン・ペリニヨン', price: '¥48,000' },
        ],
      },
      {
        title: '焼酎',
        en: 'SHOCHU',
        items: [
          { name: '鏡月（甲類）', price: '¥4,500' },
          { name: '黒霧島（芋）', price: '¥5,500' },
          { name: '赤霧島（芋）', price: '¥6,500' },
          { name: '二階堂（麦）', price: '¥5,500' },
          { name: '吉四六（麦）', price: '¥7,500' },
        ],
      },
      {
        title: 'ウイスキー',
        en: 'WHISKY',
        items: [
          { name: '角瓶', price: '¥6,000' },
          { name: '知多', price: '¥11,000' },
          { name: '白州（NV）', price: '¥18,000' },
          { name: '山崎（NV）', price: '¥19,000' },
          { name: 'ジャックダニエル', price: '¥8,000' },
        ],
      },
      {
        title: 'ワイン・リキュール',
        en: 'WINE & LIQUEUR',
        items: [
          { name: 'ハウスワイン（赤 / 白）', price: '¥6,000' },
          { name: 'クライナー ファイグリング（1箱）', price: '¥12,000' },
          { name: 'コカレロ', price: '¥14,000' },
        ],
        note: '※ボトルキープのお預かり期間は最終ご来店日より3ヶ月間となります。氷・ミネラル・炭酸水セットは別料金（¥800）です。',
      },
    ],
  },
  food: {
    categories: [
      {
        title: 'おつまみ',
        en: 'SNACK & TAPAS',
        items: [
          { name: 'ミックスナッツ', price: '¥600' },
          { name: 'チョコレート盛り合わせ', price: '¥700' },
          { name: '枝豆のガーリックソテー', price: '¥650' },
          { name: '生ハム＆チーズクラッカー', price: '¥900' },
          { name: 'フライドポテト（トリュフ塩）', price: '¥800' },
        ],
      },
      {
        title: '軽食・スイーツ',
        en: 'FOOD & DESSERT',
        items: [
          { name: '昔ながらのナポリタン', price: '¥1,100' },
          { name: '明太クリームパスタ', price: '¥1,200' },
          { name: '特製ミックスピザ', price: '¥1,200' },
          { name: '季節のフルーツ盛り（S）', price: '¥1,500' },
          { name: 'バニラアイス＆ベリーソース', price: '¥650' },
        ],
      },
    ],
  },
};

export const INSTAGRAM_POSTS = [
  {
    id: 'ig-1',
    image: '/images/menu-drinks.jpg',
    caption: '今夜のおすすめはフレッシュ桃のコーラルカクテル。',
    date: '2026.12.15',
  },
  {
    id: 'ig-2',
    image: '/images/interior-counter.jpg',
    caption: 'マーブルカウンターとターコイズの灯りでお待ちしています！',
    date: '2026.12.13',
  },
  {
    id: 'ig-3',
    image: '/images/mood-bottles.jpg',
    caption: '新着ボトル・カラフルなリキュールも仲間入り。',
    date: '2026.12.10',
  },
  {
    id: 'ig-4',
    image: '/images/interior-darts.jpg',
    caption: 'ダーツマシン完備！19時より朝5時までオープンしています。',
    date: '2026.12.08',
  },
];

export const NEWS_LIST = [
  {
    date: '2026.12.16',
    category: 'お知らせ',
    title: 'Webサイトリニューアル＆初回限定プランのご案内',
    excerpt: '「ホームページ見てきた！」と伝えてくれたご新規様は、初回料金60分¥2,000＋テキーラサービスにてご案内いたします。',
    image: '/images/interior-counter.jpg',
    href: '/system/',
  },
  {
    date: '2026.12.12',
    category: 'メニュー',
    title: '冬の季節限定フルーツカクテル・温かいフードが新登場',
    excerpt: '白桃やシトラスを使った明るい色合いのカクテルと、小腹を満たせる軽食メニューを追加しています。',
    image: '/images/menu-drinks.jpg',
    href: '/menu/',
  },
  {
    date: '2026.12.05',
    category: '求人情報',
    title: '新キャスト募集中！日給2万円〜・時給3,000円〜・完全日払い',
    excerpt: '完全日払い・雑費なし！シフト各週提出で働きやすく、服装自由・ピアス/タトゥーOK。お酒が飲めない子も大歓迎です。',
    image: '/images/shop-exterior.jpg',
    href: '/recruit/',
  },
];

export const BOTTOM_LINKS = [
  {
    title: 'お店の料金システム',
    description: '明朗でシンプルな料金システムを確認する',
    image: '/images/footer-accent.jpg',
    href: '/system/',
  },
  {
    title: 'お店のメニュー',
    description: 'お店のドリンクメニュー・ボトル・フードを見る',
    image: '/images/menu-drinks.jpg',
    href: '/menu/',
  },
  {
    title: 'お店の雰囲気',
    description: 'cherishの明るく居心地の良い空間を知る',
    image: '/images/interior-darts.jpg',
    href: '/mood/',
  },
  {
    title: 'cherish 店舗情報',
    description: 'アクセス・営業時間・店舗情報をご確認いただけます',
    image: '/images/interior-counter.jpg',
    href: '/shop/',
  },
];

export const MOOD_FEATURES = [
  {
    num: '01',
    title: '西海岸ビーチハウス風の開放空間',
    text: 'コースタルブルーとサンセットピンクの壁、ヘリンボーンの木目と白木天井が調和する明るい空間。初めての方もカフェのように気軽に入りやすい雰囲気です。',
    image: '/images/interior-counter.jpg',
  },
  {
    num: '02',
    title: 'ダーツ＆カウンターで弾む会話',
    text: 'ホワイトマーブルのカウンター席とモザイクガラスの優しい灯り、さらにダーツマシンも完備。お一人様からグループまで自然に盛り上がれます。',
    image: '/images/interior-darts.jpg',
  },
  {
    num: '03',
    title: '彩り豊かなドリンクと明朗会計',
    text: '見た目が華やかなカクテルから本格的なウイスキー・焼酎まで幅広く取り揃え。シンプルで分かりやすい料金体系をお約束します。',
    image: '/images/menu-drinks.jpg',
  },
];

export const RECRUIT_DATA = {
  merits: [
    {
      title: '完全日払い・雑費などなし！',
      text: '日給2万円〜・時給3,000円〜。女の子が稼ぎやすい給料システムで、完全日払い・雑費などもありません。',
    },
    {
      title: 'シフト各週提出で働きやすい',
      text: 'シフトは各週提出なので自分のタイミングで働きやすい環境です。フリーター・学生優先採用、もちろん副業の子も歓迎です！',
    },
    {
      title: '服装自由・ピアス＆タトゥーOK',
      text: '服装自由でピアス・タトゥーもOK！18歳以上であれば、お酒が飲めない子も大丈夫です。',
    },
  ],
  requirements: [
    { label: '職種', value: 'カウンターレディ（お酒作り・楽しい会話）' },
    { label: '給与', value: '日給 2万円〜 / 時給 3,000円〜（女の子が稼ぎやすい給料システムです）' },
    { label: '支払い・控除', value: '完全日払い・雑費などなし！' },
    { label: '勤務時間・シフト', value: '19:00〜5:00 / シフト各週提出（自分のタイミングで働きやすい！）' },
    { label: '応募資格', value: '18歳以上・お酒飲めない子も大丈夫です！（フリーター・学生優先採用 / 副業の子も歓迎）' },
    { label: '服装・身だしなみ', value: '服装自由・ピアスOK・タトゥーOK' },
  ],
};
