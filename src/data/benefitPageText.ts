// ご利益ページ（/benefits/）の画面まわりの固定文言（6言語）。各ご利益の本文は benefitCategories.ts（ja）と benefitLandingText.<lang>.ts。
import type { Lang } from '../lib/content';
import { benefitLandingText as en } from './benefitLandingText.en';
import { benefitLandingText as zh } from './benefitLandingText.zh';
import { benefitLandingText as es } from './benefitLandingText.es';
import { benefitLandingText as fr } from './benefitLandingText.fr';
import { benefitLandingText as ko } from './benefitLandingText.ko';

export type LandingText = { heading: string; intro: string[]; tips: string[] };

/** ja 以外の言語の本文（ja は benefitCategories.ts の landing を使う） */
export const landingTextByLang: Record<Exclude<Lang, 'ja'>, Record<string, LandingText>> = { en, zh, es, fr, ko };

export interface BenefitPageUi {
  home: string;
  hubName: string; // パンくず・一覧ページの見出し
  aboutHeading: string;
  aliasesNote: string; // 末尾に別表記の一覧が続く
  picksHeading: string;
  deitiesHeading: string;
  deitiesMore: string;
  listHeading: (n: number) => string;
  topPrefs: string;
  sep: string; // 項目区切り
  count: (n: number) => string; // 「◯社」
  filterButton: string;
  guidesHeading: string;
  calendarTitle: string;
  calendarText: string;
  calendarLink: string;
  othersHeading: string;
  title: (heading: string, n: number) => string;
  description: (firstIntro: string, n: number) => string;
  heroSub: (n: number) => string;
  hubTitle: string;
  hubDescription: string;
  hubSub: string;
  hubWithPage: string;
  hubWithPageSub: (n: number) => string;
  hubRest: string;
  hubRestSub: string;
}

export const benefitPageUi: Record<Lang, BenefitPageUi> = {
  ja: {
    home: 'トップ',
    hubName: 'ご利益から探す',
    aboutHeading: 'このご利益について',
    aliasesNote: '神社により表記が異なるため、このページでは次のご利益をまとめています：',
    picksHeading: '代表的な神社',
    deitiesHeading: 'このご利益の神社に多い御祭神',
    deitiesMore: '御祭神について詳しく →',
    listHeading: (n) => `地方別の神社一覧（${n}社）`,
    topPrefs: '掲載数の多い都道府県：',
    sep: '、',
    count: (n) => `${n}社`,
    filterButton: '地域・御朱印などで絞り込んで探す →',
    guidesHeading: '関連する特集記事',
    calendarTitle: '参拝する日を選ぶなら',
    calendarText: '一粒万倍日・天赦日などの吉日を、月ごとに確認できます。',
    calendarLink: '開運カレンダー2027を見る →',
    othersHeading: 'ほかのご利益から探す',
    title: (h, n) => `${h}｜ご利益で選ぶ神社一覧（${n}社）`,
    description: (i, n) => `${i}掲載している${n}社を、地方別・都道府県別にご紹介します。`,
    heroSub: (n) => `掲載中の${n}社を、地方別にまとめています。`,
    hubTitle: 'ご利益から神社を探す',
    hubDescription: '縁結び・金運・厄除け・学業成就・商売繁盛など、ご利益ごとに神社を探せます。表記が近いご利益をまとめて、掲載神社を地方別に紹介します。',
    hubSub: '願いごとに合わせて、神社を選べます。',
    hubWithPage: '解説つきで見る',
    hubWithPageSub: (n) => `${n}社を地方別に紹介`,
    hubRest: 'そのほかのご利益',
    hubRestSub: '神社一覧の絞り込みで探せます。',
  },
  en: {
    home: 'Home',
    hubName: 'Find by Benefit',
    aboutHeading: 'About this benefit',
    aliasesNote: 'Wording differs from shrine to shrine, so this page groups the following benefits together: ',
    picksHeading: 'Featured shrines',
    deitiesHeading: 'Kami often enshrined at these shrines',
    deitiesMore: 'More about the kami →',
    listHeading: (n) => `Shrines by region (${n})`,
    topPrefs: 'Prefectures with the most shrines: ',
    sep: ', ',
    count: (n) => (n === 1 ? '1 shrine' : `${n} shrines`),
    filterButton: 'Narrow down by area, goshuin and more →',
    guidesHeading: 'Related feature articles',
    calendarTitle: 'Choosing a day to visit',
    calendarText: 'Check auspicious days such as Tenshabi and Ichiryū-manbai-bi, month by month.',
    calendarLink: 'See the 2027 Lucky Day Calendar →',
    othersHeading: 'Browse other benefits',
    title: (h, n) => `${h} | Shrines by Benefit (${n} shrines)`,
    description: (i, n) => `${i} Browse the ${n} shrines we list, by region and prefecture.`,
    heroSub: (n) => `${n} shrines listed, grouped by region.`,
    hubTitle: 'Find Shrines by Benefit',
    hubDescription: 'Find shrines by the benefit you wish for, such as good relationships, wealth luck, warding off misfortune, academic success or business prosperity. Similar wordings are grouped together, with the shrines listed by region.',
    hubSub: 'Choose a shrine to match your wish.',
    hubWithPage: 'With explanations',
    hubWithPageSub: (n) => `${n} shrines listed by region`,
    hubRest: 'Other benefits',
    hubRestSub: 'Find them with the filter on the shrine list.',
  },
  zh: {
    home: '首頁',
    hubName: '依御利益尋找',
    aboutHeading: '關於這項御利益',
    aliasesNote: '各神社的標示方式不同，本頁將以下御利益一併整理：',
    picksHeading: '代表性的神社',
    deitiesHeading: '這項御利益的神社中常見的御祭神',
    deitiesMore: '進一步了解御祭神 →',
    listHeading: (n) => `依地區的神社一覽（${n}座）`,
    topPrefs: '收錄數量較多的都道府縣：',
    sep: '、',
    count: (n) => `${n}座`,
    filterButton: '依地區、御朱印等條件篩選 →',
    guidesHeading: '相關特集文章',
    calendarTitle: '想挑選參拜的日子',
    calendarText: '可依月份查看天赦日、一粒萬倍日等吉日。',
    calendarLink: '查看2027年開運日曆 →',
    othersHeading: '從其他御利益尋找',
    title: (h, n) => `${h}｜依御利益選神社一覽（${n}座）`,
    description: (i, n) => `${i}本頁依地區與都道府縣，介紹收錄的${n}座神社。`,
    heroSub: (n) => `收錄${n}座神社，依地區整理。`,
    hubTitle: '依御利益尋找神社',
    hubDescription: '可依姻緣、財運、消災解厄、學業成就、生意興隆等御利益尋找神社。將標示相近的御利益彙整在一起，並依地區介紹收錄的神社。',
    hubSub: '依照心願，挑選合適的神社。',
    hubWithPage: '附說明的御利益',
    hubWithPageSub: (n) => `依地區介紹${n}座神社`,
    hubRest: '其他御利益',
    hubRestSub: '可在神社一覽中以篩選功能尋找。',
  },
  es: {
    home: 'Inicio',
    hubName: 'Buscar por beneficio',
    aboutHeading: 'Sobre este beneficio',
    aliasesNote: 'La forma de nombrarlo varía según el santuario, por eso esta página reúne los siguientes beneficios: ',
    picksHeading: 'Santuarios destacados',
    deitiesHeading: 'Kamis que suelen venerarse en estos santuarios',
    deitiesMore: 'Más sobre los kamis →',
    listHeading: (n) => `Santuarios por región (${n})`,
    topPrefs: 'Prefecturas con más santuarios: ',
    sep: ', ',
    count: (n) => (n === 1 ? '1 santuario' : `${n} santuarios`),
    filterButton: 'Filtrar por zona, goshuin y más →',
    guidesHeading: 'Artículos relacionados',
    calendarTitle: 'Para elegir el día de la visita',
    calendarText: 'Consulta, mes a mes, los días propicios como el Tenshanichi y el Ichiryū-manbai-bi.',
    calendarLink: 'Ver el Calendario de la Buena Fortuna 2027 →',
    othersHeading: 'Buscar otros beneficios',
    title: (h, n) => `${h} | Santuarios por beneficio (${n} santuarios)`,
    description: (i, n) => `${i} Consulta los ${n} santuarios que presentamos, por región y prefectura.`,
    heroSub: (n) => `${n} santuarios presentados, agrupados por región.`,
    hubTitle: 'Buscar santuarios por beneficio',
    hubDescription: 'Encuentra santuarios según el beneficio que deseas: buenas relaciones, fortuna económica, protección contra la mala suerte, estudios o prosperidad en los negocios. Reunimos las denominaciones parecidas y presentamos los santuarios por región.',
    hubSub: 'Elige un santuario según tu deseo.',
    hubWithPage: 'Con explicación',
    hubWithPageSub: (n) => `${n} santuarios por región`,
    hubRest: 'Otros beneficios',
    hubRestSub: 'Puedes buscarlos con el filtro de la lista de santuarios.',
  },
  fr: {
    home: 'Accueil',
    hubName: 'Chercher par bienfait',
    aboutHeading: 'À propos de ce bienfait',
    aliasesNote: 'Les appellations varient d’un sanctuaire à l’autre ; cette page regroupe donc les bienfaits suivants : ',
    picksHeading: 'Sanctuaires à découvrir',
    deitiesHeading: 'Kami souvent honorés dans ces sanctuaires',
    deitiesMore: 'En savoir plus sur les kami →',
    listHeading: (n) => `Sanctuaires par région (${n})`,
    topPrefs: 'Préfectures comptant le plus de sanctuaires : ',
    sep: ', ',
    count: (n) => (n === 1 ? '1 sanctuaire' : `${n} sanctuaires`),
    filterButton: 'Affiner par zone, goshuin, etc. →',
    guidesHeading: 'Articles associés',
    calendarTitle: 'Pour choisir le jour de la visite',
    calendarText: 'Consultez, mois par mois, les jours fastes comme le Tenshanichi et l’Ichiryū-manbai-bi.',
    calendarLink: 'Voir le calendrier de la bonne fortune 2027 →',
    othersHeading: 'Chercher d’autres bienfaits',
    title: (h, n) => `${h} | Sanctuaires par bienfait (${n} sanctuaires)`,
    description: (i, n) => `${i} Découvrez les ${n} sanctuaires présentés, par région et par préfecture.`,
    heroSub: (n) => `${n} sanctuaires présentés, regroupés par région.`,
    hubTitle: 'Chercher des sanctuaires par bienfait',
    hubDescription: 'Trouvez des sanctuaires selon le bienfait que vous souhaitez : bonnes relations, fortune financière, protection contre le mauvais sort, études ou prospérité des affaires. Les appellations proches sont regroupées, et les sanctuaires sont présentés par région.',
    hubSub: 'Choisissez un sanctuaire selon votre vœu.',
    hubWithPage: 'Avec explications',
    hubWithPageSub: (n) => `${n} sanctuaires par région`,
    hubRest: 'Autres bienfaits',
    hubRestSub: 'À trouver avec le filtre de la liste des sanctuaires.',
  },
  ko: {
    home: '홈',
    hubName: '기원별로 찾기',
    aboutHeading: '이 기원에 대하여',
    aliasesNote: '신사마다 표기가 달라, 이 페이지에서는 다음 기원을 함께 소개합니다: ',
    picksHeading: '대표적인 신사',
    deitiesHeading: '이 기원의 신사에 많이 모셔진 신',
    deitiesMore: '모셔진 신에 대해 더 알아보기 →',
    listHeading: (n) => `지역별 신사 목록(${n}곳)`,
    topPrefs: '게재 수가 많은 도도부현: ',
    sep: ', ',
    count: (n) => `${n}곳`,
    filterButton: '지역·고슈인 등으로 좁혀서 찾기 →',
    guidesHeading: '관련 특집 기사',
    calendarTitle: '참배할 날을 고르고 싶다면',
    calendarText: '덴샤니치(天赦日)·이치류만바이비(一粒万倍日) 같은 길일을 달별로 확인할 수 있습니다.',
    calendarLink: '2027년 개운 캘린더 보기 →',
    othersHeading: '다른 기원으로 찾기',
    title: (h, n) => `${h}｜기원별 신사 목록(${n}곳)`,
    description: (i, n) => `${i} 게재 중인 ${n}곳의 신사를 지역별·도도부현별로 소개합니다.`,
    heroSub: (n) => `게재 중인 ${n}곳의 신사를 지역별로 정리했습니다.`,
    hubTitle: '기원별로 신사 찾기',
    hubDescription: '인연, 재물운, 액막이, 학업 성취, 사업 번창 등 기원별로 신사를 찾을 수 있습니다. 표기가 비슷한 기원을 한데 묶어, 게재된 신사를 지역별로 소개합니다.',
    hubSub: '소원에 맞는 신사를 골라 보세요.',
    hubWithPage: '해설과 함께 보기',
    hubWithPageSub: (n) => `${n}곳을 지역별로 소개`,
    hubRest: '그 밖의 기원',
    hubRestSub: '신사 목록의 필터로 찾을 수 있습니다.',
  },
};
