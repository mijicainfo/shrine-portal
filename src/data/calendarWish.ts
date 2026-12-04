/**
 * 開運カレンダーの「願いごと別の吉日フィルター」（src/components/CalendarWishFilter.astro）の定義と文言。
 * 日付は src/data/calendar2027.ts、暦注の名前は src/data/calendarText.*.ts を使う（ここでは持たない）。
 * 暦注は慣習で公式ではないので、意味づけは「とされる」と書き、効果を保証しない。
 */
import type { Lang } from '../lib/content';

export type WishKey = 'enmusubi' | 'shigoto' | 'kinun' | 'yakuyoke';
type L10n = Record<Lang, string>;

export interface Wish {
  key: WishKey;
  icon: string;
  /** カレンダーで目立たせる暦注・雑節（calendar2027.ts の koyomi / zassetsu の値） */
  dayTags: string[];
  /** 神社の提案に使うご利益タグ（日本語コレクションの値） */
  benefits: string[];
  /** この特集記事に載っている神社は、提案の先頭に出す */
  guide?: string;
  name: L10n;
  reason: L10n;
}

export const wishes: Wish[] = [
  {
    key: 'enmusubi',
    icon: '🤝',
    dayTags: ['tensha', 'ichiryumanbai'],
    benefits: ['縁結び', '良縁', '夫婦円満'],
    guide: 'enmusubi-top10',
    name: { ja: '縁結び・人間関係', en: 'Love & relationships', zh: '良緣・人際關係', es: 'Amor y relaciones', fr: 'Amour et relations', ko: '인연·인간관계' },
    reason: {
      ja: '新しいご縁の始まりの日として、何かを始めるのによいとされる天赦日と一粒万倍日を選んでいます。',
      en: 'Tenshabi and Ichiryū-manbai, days regarded as good for starting something, chosen here as days to begin new connections.',
      zh: '作為開啟新緣分的日子，選出被認為適合開始新事物的天赦日與一粒萬倍日。',
      es: 'Tenshanichi e Ichiryū-manbai, días considerados buenos para empezar algo, elegidos aquí para iniciar nuevos vínculos.',
      fr: 'Tenshanichi et Ichiryū-manbai, jours réputés propices pour commencer quelque chose, retenus ici pour amorcer de nouveaux liens.',
      ko: '새로운 인연을 시작하는 날로, 무언가를 시작하기 좋다고 여겨지는 덴샤니치와 이치류만바이비를 골랐습니다.',
    },
  },
  {
    key: 'shigoto',
    icon: '💼',
    dayTags: ['tensha', 'ichiryumanbai', 'kinoene'],
    benefits: ['商売繁盛', '出世', '産業繁栄', '開拓成就', '産業開発'],
    name: { ja: '仕事・商売繁盛', en: 'Work & business', zh: '工作・生意興隆', es: 'Trabajo y negocios', fr: 'Travail et affaires', ko: '일·사업 번창' },
    reason: {
      ja: '何かを始めるのによいとされる天赦日・一粒万倍日と、商売繁盛によいとされる甲子の日です。',
      en: 'Tenshabi and Ichiryū-manbai, regarded as good for new beginnings, plus Kinoe-ne days, regarded as good for business.',
      zh: '被認為適合開始新事物的天赦日、一粒萬倍日，以及被認為有利生意興隆的甲子之日。',
      es: 'Tenshanichi e Ichiryū-manbai, considerados buenos para empezar, y los días Kinoe-ne, considerados buenos para los negocios.',
      fr: 'Tenshanichi et Ichiryū-manbai, réputés propices aux débuts, et les jours Kinoe-ne, réputés favorables au commerce.',
      ko: '무언가를 시작하기 좋다고 여겨지는 덴샤니치·이치류만바이비와, 사업 번창에 좋다고 여겨지는 기노에네노히입니다.',
    },
  },
  {
    key: 'kinun',
    icon: '💰',
    dayTags: ['tora', 'mi', 'tsuchinotomi', 'kinoene'],
    benefits: ['金運', '金運上昇', '財運'],
    guide: 'kinun-top5',
    name: { ja: '金運', en: 'Money luck', zh: '財運', es: 'Suerte con el dinero', fr: 'Chance financière', ko: '금전운' },
    reason: {
      ja: '金運によいとされる寅の日・巳の日・己巳の日・甲子の日です。',
      en: 'Tiger Days, Snake Days, Tsuchinoto-mi and Kinoe-ne, all regarded as good for money luck.',
      zh: '被認為有利財運的寅之日、巳之日、己巳之日與甲子之日。',
      es: 'El Día del Tigre, el Día de la Serpiente, Tsuchinoto-mi y Kinoe-ne, considerados favorables para el dinero.',
      fr: 'Le Jour du Tigre, le Jour du Serpent, Tsuchinoto-mi et Kinoe-ne, réputés favorables à l’argent.',
      ko: '금전운에 좋다고 여겨지는 도라노히·미노히·쓰치노토미노히·기노에네노히입니다.',
    },
  },
  {
    key: 'yakuyoke',
    icon: '🛡️',
    dayTags: ['tensha', 'setsubun'],
    benefits: ['厄除け', '厄除開運', '厄除け・厄払い', '開運厄除', '方除け', '八方除け'],
    name: { ja: '厄除け・開運', en: 'Warding off misfortune & good luck', zh: '消災・開運', es: 'Protección y buena suerte', fr: 'Protection et chance', ko: '액막이·개운' },
    reason: {
      ja: '年に数回の最上の吉日とされる天赦日と、厄除けの行事がある節分です。',
      en: 'Tenshabi, regarded as the best of lucky days and only a few times a year, plus Setsubun, a day of rites for driving away misfortune.',
      zh: '一年僅數次、被視為最上吉日的天赦日，以及舉行消災儀式的節分。',
      es: 'Tenshanichi, considerado el mejor día de buena suerte y que cae pocas veces al año, y Setsubun, con ritos para alejar la mala fortuna.',
      fr: 'Tenshanichi, considéré comme le meilleur des jours fastes et rare dans l’année, et Setsubun, marqué par des rites pour chasser le malheur.',
      ko: '1년에 몇 번뿐인 최상의 길일로 여겨지는 덴샤니치와, 액막이 행사가 열리는 세쓰분입니다.',
    },
  },
];

export const wishUi: Record<Lang, {
  heading: string;
  lead: string;
  groupLabel: string;
  count: (n: number) => string;
  upcoming: string;
  showAll: string;
  showLess: string;
  jump: string;
  shrines: string;
  shrinesNote: string;
  clear: string;
}> = {
  ja: {
    heading: '願いごとで吉日を探す',
    lead: '願いごとを選ぶと、下のカレンダーで合う日が目立ち、神社の提案が表示されます。',
    groupLabel: '願いごとを選ぶ',
    count: (n) => `該当する日：年間${n}日`,
    upcoming: '近い日から',
    showAll: 'すべての日を表示',
    showLess: '近い日だけ表示',
    jump: '下のカレンダーで見る ↓',
    shrines: 'この願いごとに合う神社',
    shrinesNote: 'ご利益のタグが合う神社を表示しています。暦注は慣習で公式ではなく、参拝の効果を保証するものではありません。',
    clear: '選択を解除',
  },
  en: {
    heading: 'Find lucky days by wish',
    lead: 'Choose a wish to highlight matching days in the calendar below and see suggested shrines.',
    groupLabel: 'Choose a wish',
    count: (n) => `Matching days: ${n} in the year`,
    upcoming: 'Next dates',
    showAll: 'Show all dates',
    showLess: 'Show upcoming dates only',
    jump: 'See them in the calendar ↓',
    shrines: 'Shrines that match this wish',
    shrinesNote: 'Shrines whose listed blessings match. These calendar days are a custom, not official, and no result is guaranteed.',
    clear: 'Clear selection',
  },
  zh: {
    heading: '依心願尋找吉日',
    lead: '選擇心願後，下方月曆會標示符合的日子，並推薦神社。',
    groupLabel: '選擇心願',
    count: (n) => `符合的日子：全年${n}天`,
    upcoming: '最近的日期',
    showAll: '顯示全部日期',
    showLess: '只顯示最近日期',
    jump: '在下方月曆查看 ↓',
    shrines: '符合這個心願的神社',
    shrinesNote: '顯示御利益標籤相符的神社。曆注是民間習俗而非官方規定，不保證參拜效果。',
    clear: '取消選擇',
  },
  es: {
    heading: 'Busca días de buena suerte según tu deseo',
    lead: 'Elige un deseo para resaltar los días en el calendario y ver santuarios sugeridos.',
    groupLabel: 'Elige un deseo',
    count: (n) => `Días que coinciden: ${n} en el año`,
    upcoming: 'Próximas fechas',
    showAll: 'Ver todas las fechas',
    showLess: 'Ver solo las próximas',
    jump: 'Verlos en el calendario ↓',
    shrines: 'Santuarios para este deseo',
    shrinesNote: 'Santuarios cuyas bendiciones coinciden. Estos días son una costumbre, no oficial, y no se garantiza ningún resultado.',
    clear: 'Quitar selección',
  },
  fr: {
    heading: 'Trouvez les jours fastes selon votre vœu',
    lead: 'Choisissez un vœu pour mettre en évidence les jours dans le calendrier et voir des sanctuaires proposés.',
    groupLabel: 'Choisissez un vœu',
    count: (n) => `Jours correspondants : ${n} dans l’année`,
    upcoming: 'Prochaines dates',
    showAll: 'Afficher toutes les dates',
    showLess: 'Afficher les prochaines seulement',
    jump: 'Les voir dans le calendrier ↓',
    shrines: 'Sanctuaires correspondant à ce vœu',
    shrinesNote: 'Sanctuaires dont les bienfaits correspondent. Ces jours relèvent de la coutume, sans caractère officiel ni garantie de résultat.',
    clear: 'Effacer la sélection',
  },
  ko: {
    heading: '소원별로 길일 찾기',
    lead: '소원을 고르면 아래 달력에서 해당하는 날이 강조되고, 어울리는 신사를 소개합니다.',
    groupLabel: '소원 고르기',
    count: (n) => `해당하는 날: 연간 ${n}일`,
    upcoming: '가까운 날짜',
    showAll: '모든 날짜 보기',
    showLess: '가까운 날짜만 보기',
    jump: '아래 달력에서 보기 ↓',
    shrines: '이 소원에 어울리는 신사',
    shrinesNote: '이익 태그가 맞는 신사를 표시합니다. 역주는 관습이며 공식적인 것이 아니고, 참배 효과를 보장하지 않습니다.',
    clear: '선택 해제',
  },
};
