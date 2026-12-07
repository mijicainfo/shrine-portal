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
}

export const benefitCategories: BenefitCategory[] = [
  {
    id: 'enmusubi',
    label: { ja: '縁結び', en: 'Good Relationships', zh: '結緣・姻緣', es: 'Buenas relaciones', fr: 'Belles rencontres', ko: '인연·연애운' },
    aliases: ['縁結び', '良縁'],
  },
  {
    id: 'fufu',
    label: { ja: '夫婦円満', en: 'Marital Harmony', zh: '夫妻和睦', es: 'Armonía conyugal', fr: 'Harmonie conjugale', ko: '부부화합' },
    aliases: ['夫婦円満'],
  },
  {
    id: 'yakuyoke',
    label: { ja: '厄除け・方除け', en: 'Warding off Misfortune', zh: '消災解厄', es: 'Protección contra la mala suerte', fr: 'Protection contre le malheur', ko: '액막이·방위 액막이' },
    aliases: ['厄除け', '厄除開運', '厄除け・厄払い', '開運厄除', '厄除け・浄化', '方除け', '八方除け'],
  },
  {
    id: 'kaiun',
    label: { ja: '開運・諸願成就', en: 'Good Fortune & Wishes', zh: '開運・心願成就', es: 'Buena fortuna y deseos', fr: 'Bonne fortune et vœux', ko: '개운·소원성취' },
    aliases: ['開運', '開運招福', '諸願成就', '大願成就', '縁起', '導き'],
  },
  {
    id: 'kinun',
    label: { ja: '金運', en: 'Wealth Luck', zh: '財運', es: 'Fortuna económica', fr: 'Chance financière', ko: '금운·재물운' },
    aliases: ['金運', '金運上昇', '財運'],
  },
  {
    id: 'shobai',
    label: { ja: '商売繁盛・産業', en: 'Business Prosperity', zh: '生意興隆・產業', es: 'Prosperidad en los negocios', fr: 'Prospérité des affaires', ko: '사업번창·산업' },
    aliases: ['商売繁盛', '産業繁栄', '産業開発'],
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
  },
  {
    id: 'anzan',
    label: { ja: '安産', en: 'Safe Childbirth', zh: '平安生產', es: 'Parto seguro', fr: 'Accouchement sans risque', ko: '순산' },
    aliases: ['安産', '安産祈願'],
  },
  {
    id: 'kosazuke',
    label: { ja: '子授け・子育て', en: 'Fertility & Child-rearing', zh: '求子・育兒', es: 'Fertilidad y crianza', fr: 'Fertilité et éducation des enfants', ko: '자녀 기원·육아' },
    aliases: ['子授け', '子宝', '子授け・子供守護', '子育て', '子孫繁栄'],
  },
  {
    id: 'kenko',
    label: { ja: '健康・病気平癒', en: 'Health & Recovery', zh: '健康・病癒', es: 'Salud y recuperación', fr: 'Santé et guérison', ko: '건강·병 치유' },
    aliases: ['病気平癒', '無病息災', '延命長寿', '健康長寿', '健康祈願・家内安全', '足腰健康', '美容健康', '生命力向上', '疫病退散', '再生・甦り', '温泉守護'],
  },
  {
    id: 'kotsu',
    label: { ja: '交通・工事安全', en: 'Traffic & Construction Safety', zh: '交通・工程平安', es: 'Seguridad vial y de obras', fr: 'Sécurité routière et des chantiers', ko: '교통·공사 안전' },
    aliases: ['交通安全', '工事安全'],
  },
  {
    id: 'kaijo',
    label: { ja: '海上安全・水難除け', en: 'Sea Safety & Fishing', zh: '海上平安・防水難', es: 'Seguridad en el mar', fr: 'Sécurité en mer', ko: '해상안전·수난 방지' },
    aliases: ['海上安全', '海上交通安全', '水難除け', '大漁満足'],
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
