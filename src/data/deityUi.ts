// 御祭神ガイドの画面の文言（6言語）。
import type { DeityKind } from './deityMaster';
import { deityKindLabels, deityLineages } from './deityMaster';

type Lang = 'ja' | 'en' | 'zh' | 'es' | 'fr' | 'ko';

export const deityKindText: Record<DeityKind, Record<Lang, string>> = {
  myth: { ja: deityKindLabels.myth, en: 'Gods of myth', zh: '神話之神', es: 'Dioses del mito', fr: 'Dieux du mythe', ko: '신화의 신' },
  nature: { ja: deityKindLabels.nature, en: 'Gods of nature', zh: '掌管自然的神', es: 'Dioses de la naturaleza', fr: 'Dieux de la nature', ko: '자연을 관장하는 신' },
  imperial: { ja: deityKindLabels.imperial, en: 'Emperors and imperial family', zh: '天皇・皇族', es: 'Emperadores y familia imperial', fr: 'Empereurs et famille impériale', ko: '천황・황족' },
  historic: { ja: deityKindLabels.historic, en: 'Historical figures', zh: '歷史人物', es: 'Personajes históricos', fr: 'Personnages historiques', ko: '역사 인물' },
};

export const deityLineageText: Record<(typeof deityLineages)[number], Record<Lang, string>> = {
  神明: { ja: '神明', en: 'Shinmei (Ise)', zh: '神明（伊勢）', es: 'Shinmei (Ise)', fr: 'Shinmei (Ise)', ko: '신메이(이세)' },
  出雲: { ja: '出雲', en: 'Izumo', zh: '出雲', es: 'Izumo', fr: 'Izumo', ko: '이즈모' },
  八幡: { ja: '八幡', en: 'Hachiman', zh: '八幡', es: 'Hachiman', fr: 'Hachiman', ko: '하치만' },
  稲荷: { ja: '稲荷', en: 'Inari', zh: '稻荷', es: 'Inari', fr: 'Inari', ko: '이나리' },
  天神: { ja: '天神', en: 'Tenjin', zh: '天神', es: 'Tenjin', fr: 'Tenjin', ko: '덴진' },
  住吉: { ja: '住吉', en: 'Sumiyoshi', zh: '住吉', es: 'Sumiyoshi', fr: 'Sumiyoshi', ko: '스미요시' },
  諏訪: { ja: '諏訪', en: 'Suwa', zh: '諏訪', es: 'Suwa', fr: 'Suwa', ko: '스와' },
  熊野: { ja: '熊野', en: 'Kumano', zh: '熊野', es: 'Kumano', fr: 'Kumano', ko: '구마노' },
  '春日・鹿島': { ja: '春日・鹿島', en: 'Kasuga & Kashima', zh: '春日・鹿島', es: 'Kasuga y Kashima', fr: 'Kasuga et Kashima', ko: '가스가・가시마' },
  '宗像・厳島': { ja: '宗像・厳島', en: 'Munakata & Itsukushima', zh: '宗像・嚴島', es: 'Munakata e Itsukushima', fr: 'Munakata et Itsukushima', ko: '무나카타・이쓰쿠시마' },
  東照: { ja: '東照', en: 'Toshogu', zh: '東照', es: 'Toshogu', fr: 'Toshogu', ko: '도쇼' },
};

export interface DeityUi {
  searchLabel: string;
  placeholder: string;
  benefit: string;
  area: string;
  kind: string;
  lineage: string;
  all: string;
  nationwide: string;
  wholeRegion: string;
  reset: string;
  note: string;
  empty: string;
  order: string;
  alias: string;
  sep: string;
  andMore: string;
  details: string;
  detailsChant: string;
  shrinesBefore: string;
  shrinesAfter: string;
  more: string;
  close: string;
  count: string;
  others: string;
  chantTitle: string;
  chantText: string;
}

export const deityUi: Record<Lang, DeityUi> = {
  ja: {
    searchLabel: '神様の名前・神社名・地名で検索', placeholder: '例: おおくにぬし、天神、京都', benefit: 'ご利益', area: '地域', kind: '神様の種類', lineage: '信仰の系統', all: 'すべて', nationwide: '全国', wholeRegion: '{r}すべて', reset: '条件をクリア',
    note: 'ご利益と地域は、その神様をお祀りする神社の情報で絞り込みます。', empty: '条件に合う神様が見つかりませんでした。条件を減らしてお試しください。', order: 'よく知られた神様から順に並べています。',
    alias: '神社ごとの表記: ', sep: '、', andMore: ' ほか', details: 'くわしい解説', detailsChant: 'くわしい解説と唱え言葉', shrinesBefore: 'お祀りする神社（', shrinesAfter: '社）', more: 'ほか{n}社を表示', close: '閉じる', count: '神様 {g}件・神社 {s}社', others: 'そのほかの神様',
    chantTitle: '「となえことば」について',
    chantText: '「真言（しんごん）」はもともと仏教（真言宗）の言葉で、厳密には神道の神様には存在しません。ただし、天照大御神の「十言の神呪」や八幡大神の「南無八幡大菩薩」のように、歴史的に唱え伝えられてきた言葉が実在する神様もいます。このページでは、そうした唱え言葉が伝わっている場合はその由来とともにご紹介し、特定の唱え言葉が伝わっていない神様については、ご神名を心を込めてお唱えするという一般的な作法をおすすめしています。',
  },
  en: {
    searchLabel: 'Search by kami, shrine or place', placeholder: 'e.g. Inari, Hachiman, Kyoto', benefit: 'Blessing', area: 'Region', kind: 'Type of kami', lineage: 'Line of worship', all: 'All', nationwide: 'All Japan', wholeRegion: 'All of {r}', reset: 'Clear filters',
    note: 'Blessing and region filter by the shrines that enshrine each kami.', empty: 'No kami matched. Try removing some filters.', order: 'Listed with the best-known kami first.',
    alias: 'Also written as: ', sep: ', ', andMore: ' and more', details: 'Read more', detailsChant: 'Read more, with the chant', shrinesBefore: 'Enshrined at (', shrinesAfter: ' shrines)', more: 'Show {n} more', close: 'Close', count: 'Kami: {g} · Shrines: {s}', others: 'Other kami',
    chantTitle: 'About the chants',
    chantText: 'The term "shingon" (mantra) comes from Buddhism (specifically Shingon Buddhism) and, strictly speaking, does not apply to Shinto deities. That said, some kami do have chants that have been passed down historically — such as Amaterasu Omikami\'s "Tokoto no Kami no Ju" or Hachiman Okami\'s "Namu Hachiman Daibosatsu." Where such a chant exists, we introduce it along with its background. For kami without a specific chant, the general custom is simply to speak the deity\'s name with a sincere heart.',
  },
  zh: {
    searchLabel: '依神明、神社名稱或地名搜尋', placeholder: '例：稻荷、八幡、京都', benefit: '靈驗', area: '地區', kind: '神明種類', lineage: '信仰系統', all: '全部', nationwide: '全日本', wholeRegion: '{r}全部', reset: '清除條件',
    note: '靈驗與地區是依供奉該神明的神社資料來篩選。', empty: '找不到符合條件的神明，請減少條件再試一次。', order: '依知名度高的神明排序。',
    alias: '各神社的寫法：', sep: '、', andMore: ' 等', details: '詳細解說', detailsChant: '詳細解說與唱誦詞', shrinesBefore: '供奉的神社（', shrinesAfter: '社）', more: '再顯示{n}社', close: '收合', count: '神明 {g} 位・神社 {s} 社', others: '其他神明',
    chantTitle: '關於「唱誦詞」',
    chantText: '「真言」原本是佛教（真言宗）的用語，嚴格來說神道的神明並沒有真言。不過，也有一些神明流傳著歷史上的唱誦詞，例如天照大御神的「十言神呪」、八幡大神的「南無八幡大菩薩」。本頁在有這類唱誦詞時會連同由來一併介紹；沒有特定唱誦詞的神明，一般的做法是誠心誦念神明的名號。',
  },
  es: {
    searchLabel: 'Buscar por kami, santuario o lugar', placeholder: 'p. ej. Inari, Hachiman, Kioto', benefit: 'Bendición', area: 'Región', kind: 'Tipo de kami', lineage: 'Línea de culto', all: 'Todo', nationwide: 'Todo Japón', wholeRegion: 'Todo {r}', reset: 'Borrar filtros',
    note: 'La bendición y la región filtran según los santuarios que veneran a cada kami.', empty: 'Ningún kami coincide. Prueba a quitar algún filtro.', order: 'Ordenados empezando por los kami más conocidos.',
    alias: 'También escrito como: ', sep: ', ', andMore: ' y más', details: 'Leer más', detailsChant: 'Leer más, con la fórmula', shrinesBefore: 'Se venera en (', shrinesAfter: ' santuarios)', more: 'Mostrar {n} más', close: 'Cerrar', count: 'Kami: {g} · Santuarios: {s}', others: 'Otros kami',
    chantTitle: 'Sobre las fórmulas que se recitan',
    chantText: 'La palabra «shingon» (mantra) procede del budismo (en concreto, de la escuela Shingon) y, en rigor, no se aplica a las deidades sintoístas. Aun así, algunos kami tienen fórmulas transmitidas a lo largo de la historia, como el «Tokoto no Kami no Ju» de Amaterasu Omikami o el «Namu Hachiman Daibosatsu» de Hachiman Okami. Cuando existe una, la presentamos con su origen; para los demás kami, la costumbre general es pronunciar el nombre de la deidad con sinceridad.',
  },
  fr: {
    searchLabel: 'Rechercher par kami, sanctuaire ou lieu', placeholder: 'p. ex. Inari, Hachiman, Kyoto', benefit: 'Bienfait', area: 'Région', kind: 'Type de kami', lineage: 'Lignée de culte', all: 'Tout', nationwide: 'Tout le Japon', wholeRegion: 'Tout {r}', reset: 'Effacer les filtres',
    note: 'Le bienfait et la région filtrent selon les sanctuaires qui honorent chaque kami.', empty: 'Aucun kami ne correspond. Essayez de retirer un filtre.', order: 'Classés en commençant par les kami les plus connus.',
    alias: 'Autres écritures : ', sep: ', ', andMore: ' et d’autres', details: 'En savoir plus', detailsChant: 'En savoir plus, avec la formule', shrinesBefore: 'Honoré dans (', shrinesAfter: ' sanctuaires)', more: 'Afficher {n} de plus', close: 'Fermer', count: 'Kami : {g} · Sanctuaires : {s}', others: 'Autres kami',
    chantTitle: 'À propos des formules récitées',
    chantText: 'Le terme « shingon » (mantra) vient du bouddhisme (plus précisément de l’école Shingon) et, à proprement parler, ne s’applique pas aux divinités shintô. Certains kami ont toutefois des formules transmises au fil de l’histoire, comme le « Tokoto no Kami no Ju » d’Amaterasu Omikami ou le « Namu Hachiman Daibosatsu » de Hachiman Okami. Lorsqu’il en existe une, nous la présentons avec son origine ; pour les autres kami, l’usage est simplement de prononcer le nom de la divinité avec sincérité.',
  },
  ko: {
    searchLabel: '신 이름·신사·지명으로 검색', placeholder: '예: 이나리, 하치만, 교토', benefit: '복', area: '지역', kind: '신의 종류', lineage: '신앙 계통', all: '전체', nationwide: '전국', wholeRegion: '{r} 전체', reset: '조건 지우기',
    note: '복과 지역은 그 신을 모시는 신사의 정보로 좁힙니다.', empty: '조건에 맞는 신이 없습니다. 조건을 줄여 보세요.', order: '잘 알려진 신부터 순서대로 보여 줍니다.',
    alias: '신사별 표기: ', sep: ', ', andMore: ' 등', details: '자세한 설명', detailsChant: '자세한 설명과 신주', shrinesBefore: '모시는 신사(', shrinesAfter: '곳)', more: '{n}곳 더 보기', close: '닫기', count: '신 {g}・신사 {s}곳', others: '그 밖의 신',
    chantTitle: '‘신주(神呪)’에 대하여',
    chantText: '‘진언(真言)’은 본래 불교(진언종)의 말로, 엄밀히 말해 신토의 신에게는 없습니다. 다만 아마테라스 오미카미의 ‘도코토노카미노주’나 하치만 오카미의 ‘나무 하치만 다이보사쓰’처럼 역사적으로 전해 온 말이 있는 신도 있습니다. 이 페이지에서는 그런 말이 전해지는 경우 유래와 함께 소개하며, 특정한 말이 전해지지 않는 신은 신의 이름을 정성껏 부르는 것이 일반적인 예법입니다.',
  },
};
