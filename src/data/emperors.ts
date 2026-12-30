// 歴代天皇（日本の歴史の章に表示）。並びは代数順。「漢字|ローマ字|韓国語|即位年|f=女性天皇」
// 推古より前の年は伝承のため持たない。即位年を直すときは、宮内庁の天皇系図などで確認する。
import type { Lang } from '../lib/content';

const RAW = `
神武|Jimmu|진무;綏靖|Suizei|스이제이;安寧|Annei|안네이;懿徳|Itoku|이토쿠;孝昭|Kōshō|고쇼;孝安|Kōan|고안;孝霊|Kōrei|고레이;孝元|Kōgen|고겐;開化|Kaika|가이카;崇神|Sujin|스진;垂仁|Suinin|스이닌;景行|Keikō|게이코;成務|Seimu|세이무;仲哀|Chūai|주아이;応神|Ōjin|오진;仁徳|Nintoku|닌토쿠;履中|Richū|리추;反正|Hanzei|한제이;允恭|Ingyō|인교;安康|Ankō|안코;雄略|Yūryaku|유랴쿠;清寧|Seinei|세이네이;顕宗|Kenzō|겐조;仁賢|Ninken|닌켄;武烈|Buretsu|부레쓰;継体|Keitai|게이타이;安閑|Ankan|안칸;宣化|Senka|센카;欽明|Kinmei|긴메이;敏達|Bidatsu|비다쓰;用明|Yōmei|요메이;崇峻|Sushun|스슌
推古|Suiko|스이코|592|f;舒明|Jomei|조메이|629;皇極|Kōgyoku|고교쿠|642|f;孝徳|Kōtoku|고토쿠|645;斉明|Saimei|사이메이|655|f;天智|Tenji|덴지|668;弘文|Kōbun|고분|671;天武|Tenmu|덴무|673;持統|Jitō|지토|690|f;文武|Monmu|몬무|697;元明|Genmei|겐메이|707|f;元正|Genshō|겐쇼|715|f;聖武|Shōmu|쇼무|724;孝謙|Kōken|고켄|749|f;淳仁|Junnin|준닌|758;称徳|Shōtoku|쇼토쿠|764|f;光仁|Kōnin|고닌|770;桓武|Kanmu|간무|781;平城|Heizei|헤이제이|806;嵯峨|Saga|사가|809;淳和|Junna|준나|823;仁明|Ninmyō|닌묘|833;文徳|Montoku|몬토쿠|850;清和|Seiwa|세이와|858;陽成|Yōzei|요제이|876;光孝|Kōkō|고코|884;宇多|Uda|우다|887;醍醐|Daigo|다이고|897;朱雀|Suzaku|스자쿠|930;村上|Murakami|무라카미|946;冷泉|Reizei|레이제이|967;円融|En’yū|엔유|969;花山|Kazan|가잔|984;一条|Ichijō|이치조|986;三条|Sanjō|산조|1011;後一条|Go-Ichijō|고이치조|1016;後朱雀|Go-Suzaku|고스자쿠|1036;後冷泉|Go-Reizei|고레이제이|1045;後三条|Go-Sanjō|고산조|1068;白河|Shirakawa|시라카와|1072;堀河|Horikawa|호리카와|1086;鳥羽|Toba|도바|1107;崇徳|Sutoku|스토쿠|1123;近衛|Konoe|고노에|1141;後白河|Go-Shirakawa|고시라카와|1155;二条|Nijō|니조|1158;六条|Rokujō|로쿠조|1165;高倉|Takakura|다카쿠라|1168;安徳|Antoku|안토쿠|1180;後鳥羽|Go-Toba|고토바|1183;土御門|Tsuchimikado|쓰치미카도|1198;順徳|Juntoku|준토쿠|1210;仲恭|Chūkyō|주쿄|1221;後堀河|Go-Horikawa|고호리카와|1221;四条|Shijō|시조|1232;後嵯峨|Go-Saga|고사가|1242;後深草|Go-Fukakusa|고후카쿠사|1246;亀山|Kameyama|가메야마|1259;後宇多|Go-Uda|고우다|1274;伏見|Fushimi|후시미|1287;後伏見|Go-Fushimi|고후시미|1298;後二条|Go-Nijō|고니조|1301;花園|Hanazono|하나조노|1308;後醍醐|Go-Daigo|고다이고|1318;後村上|Go-Murakami|고무라카미|1339;長慶|Chōkei|조케이|1368;後亀山|Go-Kameyama|고카메야마|1383;後小松|Go-Komatsu|고코마쓰|1382;称光|Shōkō|쇼코|1412;後花園|Go-Hanazono|고하나조노|1428;後土御門|Go-Tsuchimikado|고쓰치미카도|1464;後柏原|Go-Kashiwabara|고카시와바라|1500;後奈良|Go-Nara|고나라|1526;正親町|Ōgimachi|오기마치|1557;後陽成|Go-Yōzei|고요제이|1586;後水尾|Go-Mizunoo|고미즈노오|1611;明正|Meishō|메이쇼|1629|f;後光明|Go-Kōmyō|고코묘|1643;後西|Go-Sai|고사이|1654;霊元|Reigen|레이겐|1663;東山|Higashiyama|히가시야마|1687;中御門|Nakamikado|나카미카도|1709;桜町|Sakuramachi|사쿠라마치|1735;桃園|Momozono|모모조노|1747;後桜町|Go-Sakuramachi|고사쿠라마치|1762|f;後桃園|Go-Momozono|고모모조노|1770;光格|Kōkaku|고카쿠|1779;仁孝|Ninkō|닌코|1817;孝明|Kōmei|고메이|1846;明治|Meiji|메이지|1867;大正|Taishō|다이쇼|1912;昭和|Shōwa|쇼와|1926;平成|Akihito|아키히토|1989;令和|Naruhito|나루히토|2019
`;

// 南北朝時代の北朝（代数には数えない）
const NORTH = '光厳|Kōgon|고곤|1331;光明|Kōmyō|고묘|1336;崇光|Sukō|스코|1348;後光厳|Go-Kōgon|고코곤|1352;後円融|Go-En’yū|고엔유|1371';

interface Emperor {
  ja: string;
  latin: string;
  ko: string;
  year?: number;
  female: boolean;
}
const parse = (text: string): Emperor[] =>
  text.trim().split(/[;\n]/).map((row) => {
    const [ja, latin, ko, year, f] = row.split('|');
    return { ja, latin, ko, year: year ? Number(year) : undefined, female: f === 'f' };
  });
const emperors = parse(RAW);
const north = parse(NORTH);
if (emperors.length !== 126) throw new Error(`emperors: ${emperors.length}`);

// 章のidごとの、表示する代の範囲（その章の年から、次の章の年まで）。序章二は対応する代がないので載せない
const RANGES: Record<string, [number, number]> = {
  shinwa: [1, 32],
  himiko: [33, 35],
  isshi: [36, 46],
  daibutsu: [47, 68],
  michinaga: [69, 82],
  dannoura: [83, 91],
  genko: [92, 103],
  onin: [104, 106],
  honnoji: [107, 118],
  'kaitai-shinsho': [119, 121],
  kurofune: [122, 122],
  kenpo: [123, 124],
  haisen: [124, 124],
  gendai: [125, 126],
};

// 中国語（繁体字）の字形
const ZH: Record<string, string> = { 徳: '德', 霊: '靈', 応: '應', 顕: '顯', 継: '繼', 体: '體', 斉: '齊', 称: '稱', 円: '圓', 条: '條', 亀: '龜', 桜: '櫻', 厳: '嚴' };

// 北朝とは何かの短い説明（北朝の一覧の下に出す）
const NORTH_NOTE: Record<Lang, string> = {
  ja: '北朝は、朝廷が二つに分かれた時代（1336〜1392年）の京都側の天皇で、足利氏が支えました。1392年に南北は一つになりました。今の公式な代数には含まれませんが、今の皇室は血筋のうえでは北朝の流れです。',
  en: 'The Northern Court was the Kyoto side in the period when the imperial court was split in two (1336–1392), and it was backed by the Ashikaga family. The two courts were reunited in 1392. Its emperors are not counted in today’s official numbering, yet today’s imperial family descends by blood from the Northern line.',
  zh: '北朝是朝廷一分為二的時代（1336～1392年）中，京都一方的天皇，由足利氏支持。1392年南北合一。現在的正式代數不包含北朝天皇，不過就血統而言，今日的皇室出自北朝一脈。',
  es: 'La Corte del Norte era la de Kioto en la época en que la corte imperial estuvo dividida en dos (1336-1392), y la apoyaba el clan Ashikaga. Ambas cortes se unificaron en 1392. Sus emperadores no se cuentan en la numeración oficial actual, pero la familia imperial de hoy desciende por sangre de la línea del Norte.',
  fr: 'La Cour du Nord était celle de Kyoto à l’époque où la cour impériale était divisée en deux (1336-1392) ; les Ashikaga la soutenaient. Les deux cours furent réunies en 1392. Ses empereurs ne figurent pas dans la numérotation officielle actuelle, mais la famille impériale d’aujourd’hui descend par le sang de la lignée du Nord.',
  ko: '북조는 조정이 둘로 나뉘었던 시대(1336~1392년)의 교토 쪽 천황으로, 아시카가 가문이 뒷받침했습니다. 1392년에 남북은 하나가 되었습니다. 오늘날의 공식 대수에는 들어가지 않지만, 지금의 황실은 혈통상 북조의 흐름입니다.',
};

// 女性天皇がいる章の一覧の下に出す説明
const FEMALE_NOTE: Record<Lang, string> = {
  ja: "女性天皇は、これまでに8人（10代）います。全員が、父方をたどると天皇につながる「男系」の天皇です。母方だけで皇統につながる「女系天皇」は、これまでに例がありません。",
  en: "There have been eight female emperors (ten reigns). All of them belonged to the male line: traced through their fathers, they go back to an emperor. There has never been a female-line emperor, one linked to the imperial line only through the mother.",
  zh: "歷史上的女性天皇共有8位（10代）。她們全都是「男系」天皇，即沿父系可上溯至天皇。僅經由母系承繼皇統的「女系天皇」，至今沒有先例。",
  es: "Ha habido ocho mujeres en el trono (diez reinados). Todas eran de línea masculina: por parte de padre descendían de un emperador. Nunca ha habido un monarca de línea femenina, unido a la dinastía solo por parte de madre.",
  fr: "Huit femmes ont régné, pour dix règnes. Toutes appartenaient à la lignée masculine : par leur père, elles descendaient d’un empereur. Il n’y a jamais eu de souverain de lignée féminine, rattaché à la dynastie par la mère seulement.",
  ko: "지금까지 여성 천황은 8명(10대)입니다. 모두 아버지 쪽을 거슬러 올라가면 천황에 이어지는 '남계' 천황입니다. 어머니 쪽으로만 황통에 이어지는 '여계 천황'은 지금까지 예가 없습니다.",
};

const UI: Record<Lang, { between: string; during: string; early: string; earlyNote: string; female: string; north: string; retired: string; current: string }> = {
  ja: { between: 'この間の天皇（かっこ内は即位の年）', during: 'この時代の天皇（かっこ内は即位の年）', early: '神武天皇から崇峻天皇まで（初代〜第32代）', earlyNote: 'このころの年代は伝承で、歴史の年代とは考えられていません。', female: '※女性天皇', north: '同じ時期の北朝', retired: '上皇陛下（平成）', current: '天皇陛下（令和）' },
  en: { between: 'Emperors of this period (year of accession)', during: 'Emperor of this period (year of accession)', early: 'From Emperor Jimmu to Emperor Sushun (1st to 32nd)', earlyNote: 'The dates of these early reigns come from legend and are not regarded as historical.', female: '※female emperor', north: 'Northern Court in the same period', retired: 'His Majesty the Emperor Emeritus (Heisei)', current: 'His Majesty the Emperor (Reiwa)' },
  zh: { between: '這段期間的天皇（括號內為即位年）', during: '這個時代的天皇（括號內為即位年）', early: '從神武天皇到崇峻天皇（第1代～第32代）', earlyNote: '這一時期的年代出自傳說，一般不視為歷史年代。', female: '※女性天皇', north: '同一時期的北朝', retired: '上皇陛下（平成）', current: '天皇陛下（令和）' },
  es: { between: 'Emperadores de este periodo (año de ascenso al trono)', during: 'Emperador de esta época (año de ascenso al trono)', early: 'Del emperador Jimmu al emperador Sushun (del 1.º al 32.º)', earlyNote: 'Las fechas de estos primeros reinados proceden de la leyenda y no se consideran históricas.', female: '※mujer en el trono', north: 'Corte del Norte en la misma época', retired: 'Su Majestad el Emperador Emérito (Heisei)', current: 'Su Majestad el Emperador (Reiwa)' },
  fr: { between: 'Les empereurs de cette période (année d’avènement)', during: 'L’empereur de cette époque (année d’avènement)', early: 'De l’empereur Jimmu à l’empereur Sushun (du 1er au 32e)', earlyNote: 'Les dates de ces premiers règnes viennent de la légende et ne sont pas tenues pour historiques.', female: '※femme sur le trône', north: 'Cour du Nord à la même époque', retired: 'Sa Majesté l’empereur émérite (Heisei)', current: 'Sa Majesté l’empereur (Reiwa)' },
  ko: { between: '이 기간의 천황 (괄호 안은 즉위한 해)', during: '이 시대의 천황 (괄호 안은 즉위한 해)', early: '진무 천황부터 스슌 천황까지 (제1대~제32대)', earlyNote: '이 무렵의 연대는 전승에 따른 것으로, 역사적인 연대로 보지 않습니다.', female: '※여성 천황', north: '같은 시기의 북조', retired: '상황 폐하 (헤이세이)', current: '천황 폐하 (레이와)' },
};

function nameOf(e: Emperor, lang: Lang) {
  if (lang === 'ja') return `${e.ja}天皇`;
  if (lang === 'zh') return `${[...e.ja].map((c) => ZH[c] ?? c).join('')}天皇`;
  if (lang === 'ko') return `${e.ko} 천황`;
  const title = { en: ['Emperor', 'Empress'], es: ['Emperador', 'Emperatriz'], fr: ['Empereur', 'Impératrice'] }[lang];
  return `${title[e.female ? 1 : 0]} ${e.latin}`;
}

const label = (e: Emperor, lang: Lang) => {
  const ui = UI[lang];
  const name = e.ja === '平成' ? ui.retired : e.ja === '令和' ? ui.current : nameOf(e, lang);
  if (!e.year) return name;
  const year = lang === 'ja' || lang === 'zh' ? `（${e.year}年）` : lang === 'ko' ? `(${e.year}년)` : ` (${e.year})`;
  // 名前がかっこで終わる（上皇陛下（平成）など）ときは、かっこを一つにまとめる
  if (/[）)]$/.test(name)) return name.slice(0, -1) + (lang === 'ja' || lang === 'zh' ? `・${e.year}年）` : lang === 'ko' ? `, ${e.year}년)` : `, ${e.year})`);
  return name + year;
};

export function chapterEmperors(id: string, lang: Lang) {
  const range = RANGES[id];
  if (!range) return undefined;
  const ui = UI[lang];
  const list = emperors.slice(range[0] - 1, range[1]);
  const early = id === 'shinwa';
  return {
    early,
    heading: early ? ui.early : id === 'haisen' ? ui.during : ui.between,
    note: early ? ui.earlyNote : undefined,
    femaleNote: !early && list.some((e) => e.female) ? FEMALE_NOTE[lang] : undefined,
    items: list.map((e) => ({ text: label(e, lang), mark: e.female ? ui.female : undefined })),
    north: id === 'genko' ? { heading: ui.north, items: north.map((e) => label(e, lang)), note: NORTH_NOTE[lang] } : undefined,
  };
}
