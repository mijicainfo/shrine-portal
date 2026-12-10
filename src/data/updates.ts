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
    date: '2026-12-10',
    category: 'other',
    note: {
      ja: '名古屋の羊神社に、未年の授与品と正月三が日の歩行者専用の情報を追加しました',
      en: 'Added Year of the Sheep charms and New Year pedestrian-only information for Hitsuji Shrine in Nagoya',
      zh: '在名古屋羊神社頁面新增未年授與品與新年前三天行人專用的資訊',
      es: 'Añadimos al santuario Hitsuji de Nagoya los amuletos del Año de la Oveja y el acceso peatonal de Año Nuevo',
      fr: 'Ajout pour le sanctuaire Hitsuji de Nagoya des amulettes de l’année du Mouton et de la zone piétonne du Nouvel An',
      ko: '나고야 히쓰지 신사에 미년 수여품과 정월 사흘 보행자 전용 정보를 추가했습니다',
      href: '/shrines/hitsuji-jinja-nagoya/',
    },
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
  {
    date: '2026-11-27',
    shrineSlugs: ['tamashiki-jinja', 'shakujii-hikawa-jinja', 'sanno-jinja-nagasaki', 'takayama-inari-jinja', 'aguchi-jinja'],
  },
];
