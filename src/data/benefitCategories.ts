/**
 * ご利益の「まとめカテゴリ」（表記ゆれ・近い意味のタグを、探しやすい1つの入口にまとめる）。
 *
 * - 神社ごとの benefits（frontmatter の自由文字列）は **一切変更しない**。神社ページ・カードには従来どおり
 *   その神社固有のタグ（例:「厄除け・浄化」「大漁満足」）をそのまま表示する。
 * - ここは「探す入口」専用。トップのご利益チップと、神社一覧のご利益フィルタが使う。
 * - aliases に載せたタグを1つでも持つ神社が、そのカテゴリに当てはまる（複数カテゴリに入ってよい）。
 * - 新しいタグを神社に足したときは、該当カテゴリの aliases に1行足す。
 *   足し忘れは `node scripts/check-content.mjs` が「どのカテゴリにも入っていないタグ」として知らせる。
 *   （カテゴリに入っていなくても、一覧のフリーワード検索と「細かいご利益タグ」の欄からは探せる。）
 * - 言語別ラベルはここに置く（benefitTranslations*.ts は神社ごとのタグ用で、そのまま残す）。
 */
export type BenefitLang = 'ja' | 'en' | 'zh' | 'es' | 'fr' | 'ko';

export interface BenefitCategory {
  /** URL・data属性に使う安定ID（?benefit=<id>） */
  id: string;
  label: Record<BenefitLang, string>;
  /** このカテゴリに含める神社側の benefits タグ（日本語の原文のまま） */
  aliases: string[];
  /**
   * 独立した解説ページ（/benefits/<id>/、各言語版は benefitLandingText.<lang>.ts）を持つカテゴリだけに書く。
   * 本文は一般的な説明にとどめ、神社ごとの事実は神社データから自動で集計して出す（ここに個別の神社の事実は書かない）。
   */
  landing?: {
    /** ページ見出し（例:「縁結びの神社」） */
    heading: string;
    /** 「このご利益について」の段落 */
    intro: string[];
    /** 参拝前のヒント（箇条書き） */
    tips: string[];
    /** 関連する特集記事の id（src/content/guides/<id>.md） */
    guideIds: string[];
  };
}

export const benefitCategories: BenefitCategory[] = [
  {
    id: 'enmusubi',
    label: { ja: '縁結び', en: 'Good Relationships', zh: '結緣・姻緣', es: 'Buenas relaciones', fr: 'Belles rencontres', ko: '인연·연애운' },
    aliases: ['縁結び', '良縁'],
    landing: {
      heading: '縁結びの神社',
      intro: [
        '「縁結び」は、恋愛や結婚だけでなく、仕事・友人・家族など、人と人との良いご縁を結んでほしいと願うご利益です。',
        '同じ「縁結び」でも、神社によって由緒や御祭神、伝わっている願いごとの傾向は少しずつ異なります。このページでは「縁結び」「良縁」と表記されている神社をまとめて紹介します。',
      ],
      tips: [
        '参拝の前に、その神社が縁結びで知られる由来（御祭神・伝承）を確認しておくと、願いごとを整理しやすくなります。',
        '夫婦円満・子授けなど、近い願いごとの神社は、神社一覧のご利益の絞り込みから探せます。',
      ],
      guideIds: ['enmusubi-top10'],
    },
  },
  {
    id: 'fufu',
    label: { ja: '夫婦円満', en: 'Marital Harmony', zh: '夫妻和睦', es: 'Armonía conyugal', fr: 'Harmonie conjugale', ko: '부부화합' },
    aliases: ['夫婦円満'],
    landing: {
      heading: '夫婦円満の神社',
      intro: [
        '「夫婦円満」は、夫婦が仲よく、穏やかに暮らしていけることを願うご利益です。出会いや良縁を願う「縁結び」に対して、結婚後の暮らしや関係を見つめる願いごととして参拝する人もいます。',
        '夫婦の神様をお祀りしていることで知られる神社もあります。由緒や御祭神は、各神社のページで確認できます。',
      ],
      tips: [
        '夫婦そろっての参拝や、結婚記念日などの節目の参拝で訪れる人もいます。',
        '出会いや結婚を願う場合は、縁結びのご利益の神社もあわせてご覧ください。',
      ],
      guideIds: ['enmusubi-top10'],
    },
  },
  {
    id: 'yakuyoke',
    label: { ja: '厄除け・方除け', en: 'Warding off Misfortune', zh: '消災解厄', es: 'Protección contra la mala suerte', fr: 'Protection contre le malheur', ko: '액막이·방위 액막이' },
    aliases: ['厄除け', '厄除開運', '厄除け・厄払い', '開運厄除', '厄除け・浄化', '方除け', '八方除け', '縁切り'],
    landing: {
      heading: '厄除け・方除けの神社',
      intro: [
        '「厄除け」は、災いや不運を避けたいと願うご利益、「方除け」は、方位に関わる災いを避けるご利益として知られています。「厄払い」「八方除け」などの表記も、このページでまとめて紹介します。',
        '厄年に当たる年の参拝や、節分・年始の参拝で訪れる人が多い願いごとです。',
      ],
      tips: [
        '厄年の年齢や数え方、おすすめの参拝時期は、特集記事で詳しく解説しています。',
        '厄除けのご祈祷を受けられるかどうか、受付時間や初穂料は、参拝前に各神社の公式案内で確認してください。',
      ],
      guideIds: ['yakudoshi-2027', 'hatsumode-2027'],
    },
  },
  {
    id: 'kaiun',
    label: { ja: '開運・諸願成就', en: 'Good Fortune & Wishes', zh: '開運・心願成就', es: 'Buena fortuna y deseos', fr: 'Bonne fortune et vœux', ko: '개운·소원성취' },
    aliases: ['開運', '開運招福', '諸願成就', '大願成就', '縁起', '導き'],
    landing: {
      heading: '開運・諸願成就の神社',
      intro: [
        '「開運」は運気が開けて物事がよい方向に進むことを、「諸願成就」「大願成就」は願いごとが叶うことを願うご利益です。「開運招福」「縁起」などの表記も、このページでまとめて紹介します。',
        '特定の願いごとに絞らず、幅広い願いを込めて参拝する人も多いご利益です。新年や人生の節目に訪れる人もいます。',
      ],
      tips: [
        '吉日にあわせて参拝したい場合は、開運カレンダーで一粒万倍日や天赦日などを確認できます。',
        '具体的な願いごとが決まっている場合は、縁結び・金運・学業成就などのご利益ページもあわせてご覧ください。',
      ],
      guideIds: ['hatsumode-2027'],
    },
  },
  {
    id: 'kinun',
    label: { ja: '金運', en: 'Wealth Luck', zh: '財運', es: 'Fortuna económica', fr: 'Chance financière', ko: '금운·재물운' },
    aliases: ['金運', '金運上昇', '財運'],
    landing: {
      heading: '金運の神社',
      intro: [
        '「金運」は、収入や財運、暮らしの豊かさを願うご利益です。神社によって「金運上昇」「財運」など表記が異なるため、このページでは近い表記をまとめています。',
        '商売や事業の発展を願う場合は「商売繁盛」のページもあわせてご覧ください。',
      ],
      tips: [
        'ご利益は神社ごとの由緒や御祭神によって異なります。詳しい由来は各神社のページで確認できます。',
        '吉日に参拝したい場合は、開運カレンダーで一粒万倍日や天赦日を確認できます。',
      ],
      guideIds: ['kinun-top5'],
    },
  },
  {
    id: 'shobai',
    label: { ja: '商売繁盛・産業', en: 'Business Prosperity', zh: '生意興隆・產業', es: 'Prosperidad en los negocios', fr: 'Prospérité des affaires', ko: '사업번창·산업' },
    aliases: ['商売繁盛', '産業繁栄', '産業開発'],
    landing: {
      heading: '商売繁盛・産業繁栄の神社',
      intro: [
        '「商売繁盛」は、商いや事業がうまくいくことを願うご利益です。このページでは「商売繁盛」に加えて、「産業繁栄」「産業開発」と表記されている神社もまとめて紹介します。',
        '会社や店舗の繁栄を願うご祈祷を受け付けている神社も多くあります。',
      ],
      tips: [
        '企業や店舗向けのご祈祷は、予約の要否や初穂料が神社ごとに異なります。参拝前に各神社の公式案内で確認してください。',
        '金運のご利益を探している場合は「金運の神社」のページもあわせてご覧ください。',
      ],
      guideIds: ['kinun-top5'],
    },
  },
  {
    id: 'shusse',
    label: { ja: '出世・開拓', en: 'Career Success', zh: '出人頭地・開拓', es: 'Éxito profesional', fr: 'Réussite professionnelle', ko: '출세·개척' },
    aliases: ['出世', '開拓成就'],
  },
  {
    id: 'shobu',
    label: { ja: '勝運・必勝祈願', en: 'Victory & Competition', zh: '勝運・必勝祈願', es: 'Victoria y competición', fr: 'Victoire et compétition', ko: '승운·필승기원' },
    aliases: ['必勝祈願', '勝運', '勝負運', '勝運祈願', '武運長久'],
  },
  {
    id: 'gakugyo',
    label: { ja: '学業・合格祈願', en: 'Academic & Exam Success', zh: '學業・考試合格', es: 'Estudios y exámenes', fr: 'Études et examens', ko: '학업·합격기원' },
    aliases: ['学業成就', '合格祈願'],
    landing: {
      heading: '学業成就・合格祈願の神社',
      intro: [
        '「学業成就」は学ぶ人の努力を後押ししてほしいという願い、「合格祈願」は受験や資格試験などの合格を願うご利益です。このページでは両方をまとめて紹介します。',
        '受験生の参拝が増える冬から春にかけては、境内や授与所が混み合うことがあります。',
      ],
      tips: [
        '合格祈願のお守りや絵馬の授与時間は、各神社の案内をご確認ください。',
        '特集記事では、合格祈願で知られる神社を紹介しています。',
      ],
      guideIds: ['goukaku-kigan-jinja'],
    },
  },
  {
    id: 'geino',
    label: { ja: '芸能・技芸上達', en: 'Arts & Skills', zh: '藝能・技藝精進', es: 'Artes y habilidades', fr: 'Arts et savoir-faire', ko: '예능·기예 향상' },
    aliases: ['芸能上達', '技芸上達', 'スポーツ上達'],
  },
  {
    id: 'kanai',
    label: { ja: '家内安全', en: 'Household Safety', zh: '闔家平安', es: 'Seguridad del hogar', fr: 'Sécurité du foyer', ko: '가내안전' },
    aliases: ['家内安全', '健康祈願・家内安全'],
    landing: {
      heading: '家内安全の神社',
      intro: [
        '「家内安全」は、家族が病気やけが、災いなく、穏やかに暮らせることを願うご利益です。「健康祈願・家内安全」と表記されている神社も、このページでまとめて紹介します。',
        '新年のほか、引っ越しや新築、子どもの成長の節目などに、家族で参拝する人もいます。',
      ],
      tips: [
        '祈祷の受付時間・予約の要否・初穂料は神社ごとに異なります。参拝前に各神社の公式案内で確認してください。',
        '家族そろって参拝する場合は、階段や歩く距離、駐車場の有無を事前に確認すると安心です。',
      ],
      guideIds: ['hatsumode-2027'],
    },
  },
  {
    id: 'anzan',
    label: { ja: '安産', en: 'Safe Childbirth', zh: '平安生產', es: 'Parto seguro', fr: 'Accouchement sans risque', ko: '순산' },
    aliases: ['安産', '安産祈願'],
    landing: {
      heading: '安産・安産祈願の神社',
      intro: [
        '「安産」は、妊娠中の無事と、出産が安全に終わることを願うご利益です。「安産祈願」と表記されている神社も、このページでまとめて紹介します。',
        '妊娠5か月目の戌の日に参拝する習慣が知られていますが、時期や作法は地域や神社によって異なります。',
      ],
      tips: [
        '祈祷の受付時間・予約の要否・初穂料は神社ごとに異なります。参拝前に各神社の公式案内で確認してください。',
        '体調と天候を優先し、無理のない日程で参拝してください。階段や歩く距離が長い神社は、事前に境内の様子を確認すると安心です。',
      ],
      guideIds: [],
    },
  },
  {
    id: 'kosazuke',
    label: { ja: '子授け・子育て', en: 'Fertility & Child-rearing', zh: '求子・育兒', es: 'Fertilidad y crianza', fr: 'Fertilité et éducation des enfants', ko: '자녀 기원·육아' },
    aliases: ['子授け', '子宝', '子授け・子供守護', '子育て', '子孫繁栄'],
    landing: {
      heading: '子授け・子育ての神社',
      intro: [
        '「子授け」「子宝」は子どもを授かることを、「子育て」「子供守護」は子どもの健やかな成長を、「子孫繁栄」は家や家系が続き栄えることを願うご利益です。このページでは近い表記をまとめて紹介します。',
        '妊娠中の無事や出産を願う「安産」のご利益は、安産・安産祈願のページで紹介しています。',
      ],
      tips: [
        '祈祷の受付や授与品は神社ごとに異なります。参拝前に各神社の公式案内で確認してください。',
        '子どもと一緒に参拝する場合は、階段や歩く距離、休憩できる場所の有無を事前に確認すると安心です。',
      ],
      guideIds: [],
    },
  },
  {
    id: 'kenko',
    label: { ja: '健康・病気平癒', en: 'Health & Recovery', zh: '健康・病癒', es: 'Salud y recuperación', fr: 'Santé et guérison', ko: '건강·병 치유' },
    aliases: ['病気平癒', '無病息災', '延命長寿', '健康長寿', '健康祈願・家内安全', '足腰健康', '美容健康', '生命力向上', '疫病退散', '再生・甦り', '温泉守護'],
    landing: {
      heading: '健康・病気平癒の神社',
      intro: [
        '健康に関するご利益は、病気の回復を願う「病気平癒」、日々を元気に過ごすことを願う「無病息災」、「延命長寿」「健康長寿」など、神社によって表記が異なります。このページでは近い表記をまとめて紹介します。',
        '疫病退散や足腰の健康など、特定の願いと結びついた神社もあります。',
      ],
      tips: [
        '神社での祈願は医療の代わりではありません。治療や体調の相談は医療機関で行い、そのうえでの願掛けとして参拝してください。',
        '体調が優れないときは無理をせず、お守りの授与方法などを各神社の公式案内で確認してください。',
      ],
      guideIds: [],
    },
  },
  {
    id: 'kotsu',
    label: { ja: '交通・工事安全', en: 'Traffic & Construction Safety', zh: '交通・工程平安', es: 'Seguridad vial y de obras', fr: 'Sécurité routière et des chantiers', ko: '교통·공사 안전' },
    aliases: ['交通安全', '工事安全'],
    landing: {
      heading: '交通安全・工事安全の神社',
      intro: [
        '「交通安全」は、車や電車、徒歩での移動の無事を願うご利益、「工事安全」は、建設や工事の無事を願うご利益です。',
        '車のお祓い（交通安全祈祷）や、交通安全のお守りを授与している神社もあります。',
      ],
      tips: [
        '祈祷の受付時間・予約の要否・初穂料は神社ごとに異なります。参拝前に各神社の公式案内で確認してください。',
        '新車の納車や、引っ越し・転勤などの節目に参拝する人もいます。',
      ],
      guideIds: [],
    },
  },
  {
    id: 'kaijo',
    label: { ja: '海上安全・水難除け', en: 'Sea Safety & Fishing', zh: '海上平安・防水難', es: 'Seguridad en el mar', fr: 'Sécurité en mer', ko: '해상안전·수난 방지' },
    aliases: ['海上安全', '海上交通安全', '水難除け', '大漁満足'],
    landing: {
      heading: '海上安全・水難除けの神社',
      intro: [
        '「海上安全」「海上交通安全」は、船や海での移動・漁・仕事の無事を、「水難除け」は水にまつわる災いを避けることを願うご利益です。「大漁満足」と表記されている神社も、このページでまとめて紹介します。',
        'ご利益の性質上、海や川、港の近くに鎮座する神社もあります。',
      ],
      tips: [
        '船のお祓いなどの祈祷を受け付けているかどうかは、神社ごとに異なります。参拝前に各神社の公式案内で確認してください。',
        '海辺では、天候や波の状況によって足元が不安定になることがあります。安全に配慮して参拝してください。',
      ],
      guideIds: [],
    },
  },
  {
    id: 'saigai',
    label: { ja: '火除け・災難除け', en: 'Protection from Fire & Disaster', zh: '防火・消災', es: 'Protección contra incendios y desastres', fr: 'Protection contre le feu et les catastrophes', ko: '화재·재난 방지' },
    aliases: ['火防（防火）', '火防', '火難除け', '雷除け', '盗難除け'],
  },
  {
    id: 'gokoku',
    label: { ja: '五穀豊穣', en: 'Bountiful Harvest', zh: '五穀豐收', es: 'Buena cosecha', fr: 'Bonnes récoltes', ko: '오곡풍작' },
    aliases: ['五穀豊穣', '天気祈願'],
    landing: {
      heading: '五穀豊穣の神社',
      intro: [
        '「五穀豊穣」は、米や麦などの穀物をはじめとする農作物が豊かに実ることを願うご利益です。農業にゆかりのある神様をお祀りする神社や、収穫に感謝する祭りを行う神社もあります。',
        '「天気祈願」と表記されている神社は、農作物と関わりの深い天候への願いとして、このページにまとめています。',
      ],
      tips: [
        '収穫への感謝や豊作を願う祭りなど、時期に合わせた行事を行う神社もあります。日程は各神社の公式案内で確認してください。',
        '各神社の由緒や御祭神は、神社ごとのページで確認できます。',
      ],
      guideIds: [],
    },
  },
  {
    id: 'kokka',
    label: { ja: '国家安泰・平和', en: 'National Peace', zh: '國家安泰・和平', es: 'Paz nacional', fr: 'Paix nationale', ko: '국가안녕·평화' },
    aliases: ['国家安泰', '国土安泰', '平和祈願', '国土開発'],
  },
];

/** 神社の benefits タグ配列が、指定カテゴリに当てはまるか */
export function matchesBenefitCategory(tags: string[], category: BenefitCategory): boolean {
  return tags.some((t) => category.aliases.includes(t));
}

/** どのカテゴリにも入っていないタグ（check-content.mjs 用） */
export function unmappedBenefitTags(allTags: Iterable<string>): string[] {
  const mapped = new Set(benefitCategories.flatMap((c) => c.aliases));
  return [...new Set(allTags)].filter((t) => !mapped.has(t)).sort();
}
