export type WatchCollection = {
  slug: string;
  nameJa: string;
  nameEn: string;
  tagline: string;
  description: string;
  mood: string;
  limited: string;
  accent: string;
  specs: {
    caseDiameter: string;
    movementType: string;
    powerReserve: string;
    crystal: string;
    waterResistance: string;
    strap: string;
    caseMaterial: string;
  };
};

export const collections: WatchCollection[] = [
  {
    slug: "tsukikage",
    nameJa: "月影",
    nameEn: "Tsukikage",
    tagline: "薄明の月を映す、静謐な三針。",
    description:
      "墨色の琺瑯ダイヤルに月光のような放射仕上げを重ね、夜の茶室に差す一筋の光を表現したドレスウォッチです。",
    mood: "Moonlit Enamel",
    limited: "年産 88 本",
    accent: "#c8a95a",
    specs: {
      caseDiameter: "38.5mm",
      movementType: "自社製 手巻き Cal. TKT-01",
      powerReserve: "72 時間",
      crystal: "両面無反射サファイア",
      waterResistance: "5 気圧",
      strap: "黒漆染めコードバン",
      caseMaterial: "磨き分けステンレススチール",
    },
  },
  {
    slug: "yukiwari",
    nameJa: "雪輪",
    nameEn: "Yukiwari",
    tagline: "雪紋の余白に、秒針の呼吸を置く。",
    description:
      "白磁を思わせるアイボリーダイヤルへ雪輪文様を極浅に彫り込み、温度のある静けさを宿した限定作です。",
    mood: "Porcelain Quiet",
    limited: "限定 120 本",
    accent: "#f5efe3",
    specs: {
      caseDiameter: "36.8mm",
      movementType: "自動巻き マイクロローター Cal. TKT-03",
      powerReserve: "60 時間",
      crystal: "ボックス型サファイア",
      waterResistance: "5 気圧",
      strap: "藍染めカーフレザー",
      caseMaterial: "ブラッシュドスチール",
    },
  },
  {
    slug: "kokuyo",
    nameJa: "黒曜",
    nameEn: "Kokuyo",
    tagline: "研ぎ澄ました黒に、機械式の鼓動を刻む。",
    description:
      "黒曜石の深度を目指した多層ラッカーと、面取りしたブリッジの輝きが対比する、ブランドの技術宣言です。",
    mood: "Obsidian Precision",
    limited: "限定 60 本",
    accent: "#8f969a",
    specs: {
      caseDiameter: "40.0mm",
      movementType: "自社製 自動巻き Cal. TKT-05",
      powerReserve: "80 時間",
      crystal: "スモークサファイアケースバック",
      waterResistance: "10 気圧",
      strap: "手縫いアリゲーター",
      caseMaterial: "DLC スチール",
    },
  },
  {
    slug: "gyoko",
    nameJa: "暁光",
    nameEn: "Gyoko",
    tagline: "夜明けの金色を、鏡面の稜線へ。",
    description:
      "暁の空を思わせる淡い桜金ダイヤルと、鏡面ベゼルの緊張感で、祝祭の日の一本を仕立てました。",
    mood: "Dawn Gold",
    limited: "年産 48 本",
    accent: "#d8a8ad",
    specs: {
      caseDiameter: "39.2mm",
      movementType: "手巻き スモールセコンド Cal. TKT-02",
      powerReserve: "68 時間",
      crystal: "内面無反射サファイア",
      waterResistance: "3 気圧",
      strap: "桜染めヌバック",
      caseMaterial: "18K 桜色ゴールド",
    },
  },
  {
    slug: "seikoku",
    nameJa: "静刻",
    nameEn: "Seikoku",
    tagline: "音を抑え、精度だけを前へ出す。",
    description:
      "深紺のサンドブラストダイヤルと高慣性テンプを組み合わせ、日常装用での安定した歩度を追求した実用機です。",
    mood: "Silent Accuracy",
    limited: "限定 150 本",
    accent: "#101c2c",
    specs: {
      caseDiameter: "37.6mm",
      movementType: "自動巻き Cal. TKT-04",
      powerReserve: "65 時間",
      crystal: "フラットサファイア",
      waterResistance: "10 気圧",
      strap: "ステンレス五連ブレスレット",
      caseMaterial: "904L スチール",
    },
  },
];

export const timelineSteps = [
  {
    label: "Design",
    title: "意匠設計",
    text: "和紙の陰影、漆の深度、庭石の稜線を観察し、ケース径と針長を 0.1mm 単位で整えます。",
  },
  {
    label: "Movement",
    title: "機械調整",
    text: "香箱、輪列、脱進機の摩擦を測り、姿勢差を抑えるための微細な受け調整を行います。",
  },
  {
    label: "Assembly",
    title: "手組み",
    text: "一人の時計師が受け持つ範囲を明確にし、注油量と締付感を記録しながら組み上げます。",
  },
  {
    label: "Polishing",
    title: "研磨",
    text: "鏡面、筋目、面取りの境界を曖昧にせず、光が稜線で止まるまで手作業で磨き込みます。",
  },
  {
    label: "Inspection",
    title: "検査",
    text: "15 日間の歩度、巻上げ効率、防水、外装検査を経て、担当時計師の署名を添えます。",
  },
];

export const faqs = [
  {
    question: "購入はオンラインで完結できますか。",
    answer:
      "時ノ匠の時計は予約制のコンサルテーション後にご案内しています。サイズ確認、納期、刻印、ストラップ選定を行うため、オンライン決済のみでの販売は行っていません。",
  },
  {
    question: "メンテナンス周期はどのくらいですか。",
    answer:
      "通常使用では 4 年から 5 年ごとの分解掃除を推奨しています。高温多湿の環境、強い衝撃、水辺での使用が多い場合は早めの点検をご相談ください。",
  },
  {
    question: "限定本数は追加生産されますか。",
    answer:
      "各モデルに記載された限定数を超える追加生産は行いません。ただし、外装仕様を変更した後継機や周年記念作を発表する場合があります。",
  },
  {
    question: "海外から相談できますか。",
    answer:
      "可能です。初回はオンライン面談で仕様をご確認いただき、受け渡し方法、輸出入に関する費用、保証範囲を個別にご案内します。",
  },
  {
    question: "保証期間を教えてください。",
    answer:
      "正規購入品には購入日から 5 年間の国際保証が付帯します。落下、磁気帯び、水没、非正規修理による不具合は保証対象外です。",
  },
];

export const atelierFacts = [
  "熟練時計師による一人組み工程",
  "平均日差 -2 から +4 秒を目標に調整",
  "針、植字、面取りを国内協力工房と共同制作",
  "全個体に検査記録と担当者署名を付属",
];
