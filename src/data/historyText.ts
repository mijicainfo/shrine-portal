// 日本の歴史（/history/）の見出し・年表・地図の文言（6言語）。
// 本文は src/content/history/<言語>/ の Markdown。章の題名と年はそちらから読む。
import type { Lang } from '../lib/content';

/** 年表の1行。chapter は本文の章（order）、year+text はその間の出来事 */
export type TimelineItem = { chapter: number } | { year: string; text: string };
export interface TimelineEra {
  name: string;
  items: TimelineItem[];
}

export interface HistoryText {
  name: string;
  indexTitle: string;
  indexDescription: string;
  catch: string;
  mainTitle: string;
  subTitle: string;
  span: string;
  count: string;
  intro: string;
  timelineHeading: string;
  timelineNote: string;
  toc: string;
  chapter: (n: number) => string;
  /** 序章（order 0.1 = 神話、0.2 = 縄文・弥生） */
  prologue: (n: number) => string;
  epilogue: string;
  shrines: string;
  prev: string;
  next: string;
  backToIndex: string;
  readFirst: string;
  timeline: TimelineEra[];
  map: {
    caption: string;
    note: string;
    rakuyo: string[];
    taiho: string[];
    tsushima: string;
    iki: string;
    start: string[];
    queen: string[];
    china: string;
    korea: string;
    japan: string;
    bySea: string[];
    unknownRoad: string[];
  };
}

/** 時代の区切りは全言語で同じ。時代名と出来事の文だけを言語ごとに持つ */
function eras(names: string[], events: [string, string][]): TimelineEra[] {
  const e = events.map(([year, text]) => ({ year, text }));
  return [
    { name: names[0], items: [{ chapter: 0.2 }, { chapter: 1 }] },
    { name: names[1], items: [e[0]] },
    { name: names[2], items: [e[1], { chapter: 2 }] },
    { name: names[3], items: [e[2], { chapter: 3 }] },
    { name: names[4], items: [e[3], { chapter: 4 }, { chapter: 5 }] },
    { name: names[5], items: [e[4], { chapter: 6 }, e[5]] },
    { name: names[6], items: [e[6], { chapter: 7 }] },
    { name: names[7], items: [{ chapter: 8 }, e[7]] },
    { name: names[8], items: [e[8], { chapter: 9 }, { chapter: 10 }] },
    { name: names[9], items: [{ chapter: 11 }, e[9]] },
    { name: names[10], items: [e[10], { chapter: 12 }, e[11]] },
  ];
}

export const historyText: Record<Lang, HistoryText> = {
  ja: {
    name: '日本の歴史',
    indexTitle: '小説で読む日本の歴史｜日本通史 十二の名場面',
    indexDescription: '神話と縄文の時代から現代まで、日本の歴史をたどる小説風の通史。二つの序章と12の章、年表と、ゆかりの神社も紹介します。',
    catch: '小説で読む日本の歴史',
    mainTitle: '日本通史',
    subTitle: '十二の名場面',
    span: '神話と縄文の時代から現代まで',
    count: '序章2本と全12章',
    intro: 'はじめに',
    timelineHeading: '約1800年の流れ',
    timelineNote: '色の付いた行が各章です。選ぶとその章を読めます。神話（序章一）は歴史の年代ではないため、年表に入れていません。',
    toc: '目次',
    chapter: (n) => `第${n}章`,
    prologue: (n) => (n === 0.1 ? '序章一' : '序章二'),
    epilogue: '終章',
    shrines: 'この章にゆかりのある神社',
    prev: '前の章',
    next: '次の章',
    backToIndex: '目次へ',
    readFirst: '第1章から読む',
    timeline: eras(
      ['縄文・弥生時代', '古墳時代', '飛鳥時代', '奈良時代', '平安時代', '鎌倉時代', '室町時代', '戦国・安土桃山', '江戸時代', '明治・大正時代', '昭和〜令和'],
      [
        ['3世紀後半〜', '大きな古墳がつくられる'],
        ['600年代初め', '聖徳太子の政治'],
        ['710年', '奈良の平城京に都'],
        ['794年', '京都の平安京に都'],
        ['1192年', '源頼朝が将軍になる'],
        ['1333年', '鎌倉幕府がほろぶ'],
        ['1338年', '足利尊氏が将軍になる'],
        ['1590年', '豊臣秀吉が天下を統一'],
        ['1603年', '徳川家康が江戸幕府を開く'],
        ['1904年', '日露戦争'],
        ['1941年', '太平洋戦争が始まる'],
        ['戦後〜今', '独立の回復、高度成長、平成、令和へ'],
      ],
    ),
    map: {
      caption: 'ナシメは島を伝って海を渡り、都の洛陽をめざした（略図）',
      note: '地図は道のりの目安を示した略図です。',
      rakuyo: ['洛陽（魏の都）'],
      taiho: ['帯方郡（魏の役所）'],
      tsushima: '対馬',
      iki: '壱岐',
      start: ['出発：倭の港（九州の北）'],
      queen: ['女王の国の場所は説が分かれる'],
      china: '中国（魏）',
      korea: '朝鮮半島',
      japan: '日本列島',
      bySea: ['船で海を渡り、岸を北へ'],
      unknownRoad: ['点線：道順は記録にない'],
    },
  },
  en: {
    name: 'Japanese History',
    indexTitle: 'Japanese History as a Story: Twelve Great Scenes',
    indexDescription: 'Japanese history from myth and the Jomon age to today, told as a story: two prologues and twelve chapters, with a timeline and related shrines.',
    catch: 'Japanese history, told as a story',
    mainTitle: 'Japan Through the Ages',
    subTitle: 'Twelve Great Scenes',
    span: 'From myth and the Jomon age to today',
    count: '2 prologues and 12 chapters',
    intro: 'Introduction',
    timelineHeading: 'About 1,800 years at a glance',
    timelineNote: 'The highlighted rows are chapters. Select one to read it. The myth prologue is not on the timeline, as it is not dated history.',
    toc: 'Contents',
    chapter: (n) => `Chapter ${n}`,
    prologue: (n) => (n === 0.1 ? 'Prologue I' : 'Prologue II'),
    epilogue: 'Epilogue',
    shrines: 'Shrines connected to this chapter',
    prev: 'Previous',
    next: 'Next',
    backToIndex: 'Contents',
    readFirst: 'Start with Chapter 1',
    timeline: eras(
      ['Jomon & Yayoi', 'Kofun', 'Asuka', 'Nara', 'Heian', 'Kamakura', 'Muromachi', 'Sengoku & Azuchi-Momoyama', 'Edo', 'Meiji & Taisho', 'Showa to Reiwa'],
      [
        ['Late 3rd century on', 'Great burial mounds are built'],
        ['Early 600s', 'Prince Shotoku takes part in government'],
        ['710', 'The capital moves to Heijo-kyo in Nara'],
        ['794', 'The capital moves to Heian-kyo in Kyoto'],
        ['1192', 'Minamoto no Yoritomo becomes shogun'],
        ['1333', 'The Kamakura shogunate falls'],
        ['1338', 'Ashikaga Takauji becomes shogun'],
        ['1590', 'Toyotomi Hideyoshi unifies the country'],
        ['1603', 'Tokugawa Ieyasu founds the Edo shogunate'],
        ['1904', 'The Russo-Japanese War'],
        ['1941', 'The Pacific War begins'],
        ['Postwar to now', 'Independence regained, rapid growth, Heisei and Reiwa'],
      ],
    ),
    map: {
      caption: 'Nashime crossed the sea from island to island, heading for Luoyang (sketch map)',
      note: 'A simplified sketch showing the general route.',
      rakuyo: ['Luoyang (capital of Wei)'],
      taiho: ['Daifang (a Wei commandery)'],
      tsushima: 'Tsushima',
      iki: 'Iki',
      start: ['Start: a port of Wa', '(northern Kyushu)'],
      queen: ['Where the queen ruled', 'is still debated'],
      china: 'China (Wei)',
      korea: 'Korean Peninsula',
      japan: 'Japanese islands',
      bySea: ['By ship, then north along the coast'],
      unknownRoad: ['Dotted line: route not recorded'],
    },
  },
  zh: {
    name: '日本歷史',
    indexTitle: '用小說讀日本歷史｜日本通史 十二個經典場面',
    indexDescription: '從神話與繩文時代到現代，以小說般的筆法走過日本歷史。包含兩篇序章與十二章，附年表與相關神社。',
    catch: '用小說讀日本歷史',
    mainTitle: '日本通史',
    subTitle: '十二個經典場面',
    span: '從神話與繩文時代到現代',
    count: '2篇序章與全12章',
    intro: '前言',
    timelineHeading: '約1800年的脈絡',
    timelineNote: '有底色的列是各章，點選即可閱讀。神話（序章一）並非有年代可考的歷史，因此未列入年表。',
    toc: '目次',
    chapter: (n) => `第${n}章`,
    prologue: (n) => (n === 0.1 ? '序章一' : '序章二'),
    epilogue: '終章',
    shrines: '與本章有淵源的神社',
    prev: '上一章',
    next: '下一章',
    backToIndex: '回目次',
    readFirst: '從第1章開始閱讀',
    timeline: eras(
      ['繩文・彌生時代', '古墳時代', '飛鳥時代', '奈良時代', '平安時代', '鎌倉時代', '室町時代', '戰國・安土桃山', '江戶時代', '明治・大正時代', '昭和～令和'],
      [
        ['3世紀後半起', '開始建造大型古墳'],
        ['600年代初', '聖德太子參與政事'],
        ['710年', '遷都奈良的平城京'],
        ['794年', '遷都京都的平安京'],
        ['1192年', '源賴朝就任將軍'],
        ['1333年', '鎌倉幕府滅亡'],
        ['1338年', '足利尊氏就任將軍'],
        ['1590年', '豐臣秀吉統一天下'],
        ['1603年', '德川家康開設江戶幕府'],
        ['1904年', '日俄戰爭'],
        ['1941年', '太平洋戰爭爆發'],
        ['戰後至今', '恢復獨立、經濟高度成長、平成、令和'],
      ],
    ),
    map: {
      caption: '難升米沿著島嶼渡海，前往都城洛陽（示意圖）',
      note: '此圖為標示大致路程的示意圖。',
      rakuyo: ['洛陽（魏的都城）'],
      taiho: ['帶方郡（魏的官署）'],
      tsushima: '對馬',
      iki: '壹岐',
      start: ['出發：倭的港口', '（九州北部）'],
      queen: ['女王之國的位置眾說紛紜'],
      china: '中國（魏）',
      korea: '朝鮮半島',
      japan: '日本列島',
      bySea: ['乘船渡海，沿岸北上'],
      unknownRoad: ['虛線：路線未見於記載'],
    },
  },
  es: {
    name: 'Historia de Japón',
    indexTitle: 'La historia de Japón como relato: doce grandes escenas',
    indexDescription: 'La historia de Japón desde el mito y la era Jomon hasta hoy, contada como un relato: dos prólogos y doce capítulos, con cronología y santuarios relacionados.',
    catch: 'La historia de Japón contada como un relato',
    mainTitle: 'Japón a través de los siglos',
    subTitle: 'Doce grandes escenas',
    span: 'Del mito y la era Jomon a la actualidad',
    count: '2 prólogos y 12 capítulos',
    intro: 'Introducción',
    timelineHeading: 'Unos 1800 años de un vistazo',
    timelineNote: 'Las filas resaltadas son capítulos. Elige uno para leerlo. El prólogo mítico no figura en la cronología porque no es historia fechada.',
    toc: 'Índice',
    chapter: (n) => `Capítulo ${n}`,
    prologue: (n) => (n === 0.1 ? 'Prólogo I' : 'Prólogo II'),
    epilogue: 'Epílogo',
    shrines: 'Santuarios relacionados con este capítulo',
    prev: 'Anterior',
    next: 'Siguiente',
    backToIndex: 'Índice',
    readFirst: 'Empezar por el capítulo 1',
    timeline: eras(
      ['Jomon y Yayoi', 'Kofun', 'Asuka', 'Nara', 'Heian', 'Kamakura', 'Muromachi', 'Sengoku y Azuchi-Momoyama', 'Edo', 'Meiji y Taisho', 'De Showa a Reiwa'],
      [
        ['Desde fines del siglo III', 'Se levantan grandes túmulos'],
        ['Inicios del siglo VII', 'El príncipe Shotoku participa en el gobierno'],
        ['710', 'La capital se traslada a Heijo-kyo, en Nara'],
        ['794', 'La capital se traslada a Heian-kyo, en Kioto'],
        ['1192', 'Minamoto no Yoritomo es nombrado shogun'],
        ['1333', 'Cae el shogunato de Kamakura'],
        ['1338', 'Ashikaga Takauji es nombrado shogun'],
        ['1590', 'Toyotomi Hideyoshi unifica el país'],
        ['1603', 'Tokugawa Ieyasu funda el shogunato de Edo'],
        ['1904', 'Guerra ruso-japonesa'],
        ['1941', 'Comienza la guerra del Pacífico'],
        ['De la posguerra a hoy', 'Recuperación de la independencia, gran crecimiento, Heisei y Reiwa'],
      ],
    ),
    map: {
      caption: 'Nashime cruzó el mar de isla en isla rumbo a Luoyang (croquis)',
      note: 'Croquis simplificado del recorrido general.',
      rakuyo: ['Luoyang (capital de Wei)'],
      taiho: ['Daifang (comandancia de Wei)'],
      tsushima: 'Tsushima',
      iki: 'Iki',
      start: ['Salida: un puerto de Wa', '(norte de Kyushu)'],
      queen: ['Se debate dónde estaba', 'el país de la reina'],
      china: 'China (Wei)',
      korea: 'Península de Corea',
      japan: 'Islas japonesas',
      bySea: ['En barco y luego al norte por la costa'],
      unknownRoad: ['Línea de puntos: ruta sin registro'],
    },
  },
  fr: {
    name: 'Histoire du Japon',
    indexTitle: 'L’histoire du Japon comme un récit : douze grandes scènes',
    indexDescription: 'L’histoire du Japon, du mythe et de l’époque Jomon à nos jours, racontée comme un récit : deux prologues et douze chapitres, avec une chronologie et des sanctuaires liés.',
    catch: 'L’histoire du Japon racontée comme un récit',
    mainTitle: 'Le Japon à travers les siècles',
    subTitle: 'Douze grandes scènes',
    span: 'Du mythe et de l’époque Jomon à nos jours',
    count: '2 prologues et 12 chapitres',
    intro: 'Avant-propos',
    timelineHeading: 'Environ 1 800 ans en un coup d’œil',
    timelineNote: 'Les lignes mises en évidence sont des chapitres. Choisissez-en un pour le lire. Le prologue mythique ne figure pas sur la chronologie, car il ne s’agit pas d’histoire datée.',
    toc: 'Sommaire',
    chapter: (n) => `Chapitre ${n}`,
    prologue: (n) => (n === 0.1 ? 'Prologue I' : 'Prologue II'),
    epilogue: 'Épilogue',
    shrines: 'Sanctuaires liés à ce chapitre',
    prev: 'Précédent',
    next: 'Suivant',
    backToIndex: 'Sommaire',
    readFirst: 'Commencer par le chapitre 1',
    timeline: eras(
      ['Jomon et Yayoi', 'Kofun', 'Asuka', 'Nara', 'Heian', 'Kamakura', 'Muromachi', 'Sengoku et Azuchi-Momoyama', 'Edo', 'Meiji et Taisho', 'De Showa à Reiwa'],
      [
        ['Dès la fin du IIIe siècle', 'De grands tertres funéraires sont élevés'],
        ['Début du VIIe siècle', 'Le prince Shotoku prend part au gouvernement'],
        ['710', 'La capitale s’installe à Heijo-kyo, à Nara'],
        ['794', 'La capitale s’installe à Heian-kyo, à Kyoto'],
        ['1192', 'Minamoto no Yoritomo devient shogun'],
        ['1333', 'Le shogunat de Kamakura tombe'],
        ['1338', 'Ashikaga Takauji devient shogun'],
        ['1590', 'Toyotomi Hideyoshi unifie le pays'],
        ['1603', 'Tokugawa Ieyasu fonde le shogunat d’Edo'],
        ['1904', 'Guerre russo-japonaise'],
        ['1941', 'Début de la guerre du Pacifique'],
        ['De l’après-guerre à nos jours', 'Retour à l’indépendance, forte croissance, Heisei et Reiwa'],
      ],
    ),
    map: {
      caption: 'Nashime traversa la mer d’île en île en direction de Luoyang (croquis)',
      note: 'Croquis simplifié de l’itinéraire général.',
      rakuyo: ['Luoyang (capitale des Wei)'],
      taiho: ['Daifang (commanderie des Wei)'],
      tsushima: 'Tsushima',
      iki: 'Iki',
      start: ['Départ : un port de Wa', '(nord de Kyushu)'],
      queen: ['L’emplacement du pays', 'de la reine reste débattu'],
      china: 'Chine (Wei)',
      korea: 'Péninsule coréenne',
      japan: 'Archipel japonais',
      bySea: ['En bateau, puis au nord le long de la côte'],
      unknownRoad: ['Pointillés : trajet non consigné'],
    },
  },
  ko: {
    name: '일본의 역사',
    indexTitle: '소설로 읽는 일본 역사｜일본 통사 열두 장면',
    indexDescription: '신화와 조몬 시대부터 현대까지, 일본의 역사를 소설풍으로 따라갑니다. 서장 2편과 12개의 장, 연표와 인연 있는 신사도 소개합니다.',
    catch: '소설로 읽는 일본 역사',
    mainTitle: '일본 통사',
    subTitle: '열두 개의 명장면',
    span: '신화와 조몬 시대부터 현대까지',
    count: '서장 2편과 전 12장',
    intro: '머리말',
    timelineHeading: '약 1800년의 흐름',
    timelineNote: '색이 있는 줄이 각 장입니다. 선택하면 그 장을 읽을 수 있습니다. 신화(서장 1)는 연대가 있는 역사가 아니므로 연표에 넣지 않았습니다.',
    toc: '목차',
    chapter: (n) => `제${n}장`,
    prologue: (n) => (n === 0.1 ? '서장 1' : '서장 2'),
    epilogue: '마지막 장',
    shrines: '이 장과 인연이 있는 신사',
    prev: '이전 장',
    next: '다음 장',
    backToIndex: '목차로',
    readFirst: '제1장부터 읽기',
    timeline: eras(
      ['조몬·야요이 시대', '고훈 시대', '아스카 시대', '나라 시대', '헤이안 시대', '가마쿠라 시대', '무로마치 시대', '센고쿠·아즈치모모야마', '에도 시대', '메이지·다이쇼 시대', '쇼와~레이와'],
      [
        ['3세기 후반~', '거대한 고분이 만들어지다'],
        ['600년대 초', '쇼토쿠 태자의 정치'],
        ['710년', '나라의 헤이조쿄로 수도를 옮기다'],
        ['794년', '교토의 헤이안쿄로 수도를 옮기다'],
        ['1192년', '미나모토노 요리토모가 쇼군이 되다'],
        ['1333년', '가마쿠라 막부가 멸망하다'],
        ['1338년', '아시카가 다카우지가 쇼군이 되다'],
        ['1590년', '도요토미 히데요시가 천하를 통일하다'],
        ['1603년', '도쿠가와 이에야스가 에도 막부를 열다'],
        ['1904년', '러일 전쟁'],
        ['1941년', '태평양 전쟁이 시작되다'],
        ['전후~현재', '독립 회복, 고도성장, 헤이세이와 레이와'],
      ],
    ),
    map: {
      caption: '나시메는 섬을 따라 바다를 건너 수도 낙양으로 향했다(약도)',
      note: '대략의 여정을 나타낸 약도입니다.',
      rakuyo: ['낙양(위나라의 수도)'],
      taiho: ['대방군(위나라의 관청)'],
      tsushima: '쓰시마',
      iki: '이키',
      start: ['출발: 왜의 항구', '(규슈 북부)'],
      queen: ['여왕의 나라 위치는 설이 갈린다'],
      china: '중국(위)',
      korea: '한반도',
      japan: '일본 열도',
      bySea: ['배로 바다를 건너 해안을 따라 북쪽으로'],
      unknownRoad: ['점선: 경로는 기록에 없음'],
    },
  },
};
