export interface UpdateNote {
  ja: string;
  en: string;
  /** zh/es/fr/ko may be omitted for an item that exists only in some languages (set onlyLangs) */
  zh?: string;
  es?: string;
  fr?: string;
  ko?: string;
  /** If set, the item is shown only on the homepages of these languages (e.g. a guide that exists only in ja/en). */
  onlyLangs?: string[];
  /** Optional relative path from each locale's root (e.g. "/glossary/"); the homepage prefixes it per locale. */
  href?: string;
}

export interface UpdateEntry {
  /** ISO date (YYYY-MM-DD) the update was published */
  date: string;
  /** Shrine slugs (matching each locale's content collection id) added on this date. Category 1 — shrine additions. */
  shrineSlugs?: string[];
  /** Required on every `note` entry: category 2 (featured-guide update) or category 3 (any other site update). */
  category?: 'guide' | 'other';
  /** A non-shrine update (new feature, fix, content change) — one short line, translated per locale */
  note?: UpdateNote;
}

// Newest first, capped at 5 entries total, split across 3 categories:
//   1. Shrine additions       — entries with `shrineSlugs`
//   2. Featured-guide updates — `note` entries with `category: 'guide'`
//   3. Other site updates     — `note` entries with `category: 'other'`
//
// RETENTION POLICY (apply this by hand whenever adding a new entry):
// remove the OLDEST entry of the SAME category as the one you're adding,
// so the total stays at 5 without starving the other categories. E.g.
// adding a new shrine batch removes the oldest shrine entry, NOT the
// guide entry; adding a new guide update removes the oldest guide
// entry, NOT any shrine entries; a new "other" update removes the
// oldest "other" entry (there are none yet, so the first one just adds
// a 6th slot until this policy is revisited).
//
// For shrine entries, each locale's homepage resolves shrineSlugs against
// its own collection, so names/links stay correctly localized without
// translation work here. For `note` entries, write a short, already-
// translated line per locale (and an optional `href`).
export const updates: UpdateEntry[] = [
  {
    date: '2026-12-31',
    category: 'other',
    note: {
      ja: '京都の神社を半日で巡る参拝コース（東山・岡崎）と、5社の「参拝早見欄」を公開しました',
      en: 'New (Japanese pages): a half-day shrine walk in Kyoto and at-a-glance visit boxes for five shrines',
      onlyLangs: ['ja'],
      href: '/travel/kyoto/',
    },
  },
  {
    date: '2026-12-30',
    category: 'other',
    note: {
      ja: '小説風の日本通史「日本の歴史」を公開しました（序章2本と全12章。ゆかりの神社も紹介）',
      en: 'New: Japanese history told as a story (2 prologues and 12 chapters, with related shrines)',
      zh: '新增「日本歷史」：小說風格的日本通史（2篇序章與全12章，附相關神社）',
      es: 'Nuevo: la historia de Japón como relato (2 prólogos y 12 capítulos, con santuarios relacionados)',
      fr: 'Nouveau : l’histoire du Japon racontée comme un récit (2 prologues et 12 chapitres, avec des sanctuaires liés)',
      ko: '새 읽을거리 「일본의 역사」: 소설로 읽는 일본 통사(서장 2편과 전 12장, 인연 있는 신사 소개)',
      href: '/history/',
    },
  },
  {
    date: '2026-12-30',
    shrineSlugs: [
      'isobe-inamura-jinja',
      'kamikura-jinja',
      'niukawakami-jinja-shimosha',
      'asakura-jinja',
      'isonokami-futsumitama-jinja',
      'kanbara-jinja',
      'hojozu-hachimangu',
      'kusado-inari-jinja',
      'kamo-hachiman-jinja',
      'honoohonome-jinja',
    ],
  },
  {
    date: '2026-12-28',
    shrineSlugs: [
      'tamanooya-jinja',
      'baba-tsutsukowake-jinja',
      'yurahime-jinja',
      'mizuwakasu-jinja',
      'isawa-jinja',
      'koma-jinja',
      'niukawakami-jinja-nakasha',
      'yuki-jinja',
      'hyozu-taisha',
      'awaga-jinja',
    ],
  },
  {
    date: '2026-12-27',
    shrineSlugs: [
      'iminomiya-jinja',
      'isono-jinja',
      'susanoo-jinja-fukuyama',
      'misode-tenmangu',
      'chojasan-shinra-jinja',
      'iwa-jinja',
      'hie-jinja-sakata',
      'koshio-jinja',
      'sumiyoshi-jinja-iki',
      'hayasuhime-jinja',
    ],
  },
  {
    date: '2026-12-21',
    shrineSlugs: [
      'umenomiya-taisha',
      'soma-nakamura-jinja',
      'tsuma-jinja',
      'tamawakasumikoto-jinja',
      'omura-jinja-kochi',
      'watatsu-jinja',
      'kota-jinja-joetsu',
      'kotonomama-hachimangu',
      'keta-jinja-takaoka',
      'sano-jinja-takaharu',
    ],
  },
  {
    date: '2026-12-20',
    shrineSlugs: [
      'kitaoka-jinja',
      'kangou-jinja',
      'yodohime-jinja',
      'iwaseo-hachimangu',
      'kanmuri-inari-jinja',
      'osugi-jinja-ibaraki',
      'iya-jinja',
      'fujishima-jinja-fukui',
      'yukura-jinja',
      'ani-jinja',
    ],
  },
  {
    date: '2026-12-20',
    shrineSlugs: ['kagami-jinja-karatsu', 'tarumaesan-jinja', 'ushioe-tenmangu', 'tamatsushima-jinja', 'nishiteru-jinja'],
  },
  {
    date: '2026-12-20',
    shrineSlugs: ['yamauchi-jinja-kochi', 'iyataka-jinja', 'onominato-jinja', 'aoshi-jinja-nagaoka', 'isagawa-jinja', 'itakiso-jinja', 'shinagawa-jinja', 'awa-jinja', 'bizen-no-kuni-sojagu', 'oyamato-jinja'],
  },
  {
    date: '2026-12-20',
    shrineSlugs: ['obihiro-jinja', 'heisenji-hakusan-jinja', 'ako-oishi-jinja', 'chiriku-hachimangu', 'mononobe-jinja-oda', 'asakakunitsuko-jinja', 'oimata-kubo-hachiman-jinja', 'shitori-jinja-tottori', 'kandani-jinja', 'omi-jinja-hyuga'],
  },
  {
    date: '2026-12-16',
    shrineSlugs: ['sakisaki-jinja', 'namba-yasaka-jinja', 'yasui-konpiragu', 'fukutoku-jinja', 'washio-atago-jinja'],
  },
  {
    date: '2026-12-14',
    shrineSlugs: ['tsuyu-no-tenjinsha', 'hattori-tenjingu', 'hitokotonushi-jinja-joso', 'toka-ebisu-jinja', 'chiyoho-inari-jinja'],
  },
  {
    date: '2026-12-13',
    shrineSlugs: ['kabushima-jinja', 'ikaho-jinja', 'koinoki-jinja', 'egara-tenjinsha', 'karasawayama-jinja'],
  },
  {
    date: '2026-12-04',
    shrineSlugs: ['kano-jinja-uraga', 'tsuki-jinja', 'domyoji-tenmangu', 'fujisaki-hachimangu', 'ashikaga-orihime-jinja'],
  },
  {
    date: '2026-12-03',
    category: 'guide',
    note: {
      ja: '特集記事「御朱印めぐりモデルコース｜蔵前・浅草・今戸の神社4社」を公開しました',
      en: 'Published a new featured guide: "Goshuin Walking Course: 4 Shrines in Kuramae, Asakusa and Imado"',
      zh: '發布了新的精選文章「御朱印巡禮路線｜藏前・淺草・今戶的4座神社」',
      es: 'Publicamos un nuevo artículo destacado: "Ruta de goshuin: 4 santuarios en Kuramae, Asakusa e Imado"',
      fr: 'Publication d’un nouvel article à la une : « Parcours goshuin : 4 sanctuaires à Kuramae, Asakusa et Imado »',
      ko: '새로운 특집 기사 "고슈인 순례 코스｜구라마에・아사쿠사・이마도의 신사 4곳"을 공개했습니다',
      href: '/guides/goshuin-course-asakusa/',
    },
  },
  {
    date: '2026-12-03',
    category: 'guide',
    note: {
      ja: '特集記事「合格祈願の神社11選｜受験・資格試験で参拝したい神社」を公開しました',
      en: 'Published a new featured guide: "11 Shrines for Exam Success: Where to Pray Before an Entrance or Certification Exam"',
      zh: '發布了新的精選文章「合格祈願神社11選｜考試・資格測驗前想參拜的神社」',
      es: 'Publicamos un nuevo artículo destacado: "11 santuarios para pedir éxito en los exámenes"',
      fr: 'Publication d’un nouvel article à la une : « 11 sanctuaires pour réussir ses examens »',
      ko: '새로운 특집 기사 "합격 기원 신사 11선｜입시・자격시험 전에 참배하고 싶은 신사"를 공개했습니다',
      href: '/guides/goukaku-kigan-jinja/',
    },
  },
  {
    date: '2026-11-30',
    shrineSlugs: ['higashi-fushimi-inari-jinja', 'shinzan-jinja-oga', 'shitaya-jinja', 'hakusan-jinja-tokyo', 'jiyugaoka-kumano-jinja'],
  },
];
