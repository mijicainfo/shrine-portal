// ヘッダーとフッターのメニュー（6言語）。
// href は各言語のトップからのパス。項目を足すときは下の groupLinks と全言語の names に追加する。

export type MenuLang = 'ja' | 'en' | 'zh' | 'es' | 'fr' | 'ko';

export interface MenuLink {
  href: string;
  label: string;
}

export interface MenuGroup {
  title: string;
  links: MenuLink[];
}

export interface SiteMenu {
  /** ヘッダーで開くメニュー */
  groups: MenuGroup[];
  /** ヘッダーで直接移動する項目 */
  direct: MenuLink;
  mypage: MenuLink;
  language: string;
  /** 公式Xへのリンク */
  x: { href: string; short: string; follow: string };
  footer: MenuGroup[];
}

const X_URL = 'https://x.com/shrine2026';

const groupLinks = {
  find: ['/shrines/', '/#prefectures', '/benefits/', '/travel/'],
  visit: ['/#guide', '/items/', '/kamidana/'],
  kami: ['/deities/', '/#shinto', '/glossary/', '/history/'],
  calendar: ['/calendar/2027/', '/calendar/2027/rokuyo/'],
};

interface Names {
  /** [見出し, ...groupLinks と同じ順の項目名] */
  find: string[];
  visit: string[];
  kami: string[];
  calendar: string[];
  guides: string;
  mypage: string;
  /** フッター4列目の見出し */
  more: string;
  language: string;
  xShort: string;
  xFollow: string;
}

const names: Record<MenuLang, Names> = {
  ja: {
    find: ['神社を探す', '神社一覧・検索', '都道府県から探す', 'ご利益から探す', '旅行先から探す'],
    visit: ['参拝ガイド', '参拝の流れ 早わかり', '授与品ガイド', '神棚の祀り方'],
    kami: ['神様と用語', '御祭神ガイド', '神社と神様について', '用語集', '日本の歴史（読み物）'],
    calendar: ['開運カレンダー', '開運カレンダー2027', '六曜カレンダー2027'],
    guides: '特集記事', mypage: 'マイページ（お気に入り・参拝記録）', more: '暦と記事', language: '言語', xShort: '公式X', xFollow: '公式Xをフォロー',
  },
  en: {
    find: ['Find Shrines', 'Browse & Search Shrines', 'Search by Prefecture', 'Search by Blessing', 'Find by Destination'],
    visit: ['Visiting Guide', 'Shrine Visit at a Glance', 'Amulets & Charms Guide', 'Home Altar (Kamidana) Guide'],
    kami: ['Kami & Terms', 'Guide to the Kami', 'About Shrines & Kami', 'Glossary', 'Japanese History (Story)'],
    calendar: ['Calendar', 'Auspicious Days Calendar 2027', 'Rokuyo Calendar 2027'],
    guides: 'Articles', mypage: 'My Page (Favorites & Visits)', more: 'Calendar & Articles', language: 'Language', xShort: 'Official X', xFollow: 'Follow us on X',
  },
  zh: {
    find: ['尋找神社', '瀏覽與搜尋神社', '依都道府縣搜尋', '依御利益搜尋', '依旅遊地點尋找'],
    visit: ['參拜指南', '參拜流程快速看', '御守與授與品指南', '神棚供奉指南'],
    kami: ['神明與用語', '御祭神導覽', '關於神社與神明', '用語集', '日本歷史（讀物）'],
    calendar: ['開運日曆', '2027開運日曆', '2027六曜日曆'],
    guides: '精選文章', mypage: '我的頁面（收藏與參拜紀錄）', more: '日曆與文章', language: '語言', xShort: '官方X', xFollow: '追蹤官方X',
  },
  es: {
    find: ['Santuarios', 'Explorar y Buscar Santuarios', 'Buscar por Prefectura', 'Buscar por Bendición', 'Buscar por destino'],
    visit: ['La visita', 'La visita en un vistazo', 'Guía de Amuletos y Talismanes', 'Guía del Altar Doméstico (Kamidana)'],
    kami: ['Kami y glosario', 'Guía de los Kami', 'Sobre los Santuarios y los Kami', 'Glosario', 'Historia de Japón (relato)'],
    calendar: ['Calendario', 'Calendario de días propicios 2027', 'Calendario de rokuyō 2027'],
    guides: 'Artículos', mypage: 'Mi Página (Favoritos y Visitas)', more: 'Calendario y artículos', language: 'Idioma', xShort: 'X oficial', xFollow: 'Síguenos en X',
  },
  fr: {
    find: ['Sanctuaires', 'Parcourir et Rechercher des Sanctuaires', 'Rechercher par Préfecture', 'Rechercher par Bénédiction', 'Chercher par destination'],
    visit: ['La visite', 'La visite en un coup d’œil', 'Guide des Amulettes et Porte-bonheur', 'Guide de l’Autel Domestique (Kamidana)'],
    kami: ['Kami et glossaire', 'Guide des Kami', 'À propos des Sanctuaires et des Kami', 'Glossaire', 'Histoire du Japon (récit)'],
    calendar: ['Calendrier', 'Calendrier des jours fastes 2027', 'Calendrier des rokuyō 2027'],
    guides: 'Articles', mypage: 'Ma Page (Favoris et Visites)', more: 'Calendrier et articles', language: 'Langue', xShort: 'X officiel', xFollow: 'Suivez-nous sur X',
  },
  ko: {
    find: ['신사 찾기', '신사 목록・검색', '지역(현)별로 찾기', '가호별로 찾기', '여행지로 찾기'],
    visit: ['참배 가이드', '한눈에 보는 참배 순서', '오마모리 가이드', '가정 신단(가미다나) 안내'],
    kami: ['신과 용어', '신(가미) 가이드', '신사와 신(가미)에 대하여', '용어집', '일본의 역사(읽을거리)'],
    calendar: ['개운 캘린더', '2027 개운 캘린더', '2027 로쿠요 캘린더'],
    guides: '특집 기사', mypage: '마이페이지 (즐겨찾기 & 참배 기록)', more: '캘린더와 기사', language: '언어', xShort: '공식 X', xFollow: '공식 X 팔로우',
  },
};

function build(n: Names): SiteMenu {
  const group = (key: keyof typeof groupLinks): MenuGroup => ({
    title: n[key][0],
    links: groupLinks[key].map((href, i) => ({ href, label: n[key][i + 1] })),
  });
  const calendar = group('calendar');
  const direct = { href: '/guides/', label: n.guides };
  const mypage = { href: '/mypage/', label: n.mypage };
  const main = [group('find'), group('visit'), group('kami')];
  return {
    groups: [...main, calendar],
    direct,
    mypage,
    language: n.language,
    x: { href: X_URL, short: n.xShort, follow: n.xFollow },
    footer: [...main, { title: n.more, links: [...calendar.links, direct, mypage] }],
  };
}

export const siteMenu = Object.fromEntries(
  (Object.keys(names) as MenuLang[]).map((lang) => [lang, build(names[lang])]),
) as Record<MenuLang, SiteMenu>;
