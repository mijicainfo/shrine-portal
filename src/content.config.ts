import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const shrineSchema = ({ image }: { image: () => z.ZodType<any> }) => z.object({
  name: z.string(),
  kana: z.string(),
  prefecture: z.string(),
  city: z.string(),
  // Overrides `city` in the Booking.com search query only (display text still uses `city`).
  // Set to "" to fall back to a prefecture-only search when Booking.com's destination
  // matcher doesn't reliably resolve a small/rural municipality name.
  bookingCity: z.string().optional(),
  // Romanized prefecture name (no "Prefecture" suffix, e.g. "Shimane") for the zh locale's
  // Booking.com query: zh's `prefecture` field is kept in Japanese kanji for display, but
  // Booking.com's destination matcher cannot resolve a romanized city + kanji prefecture query.
  bookingPrefecture: z.string().optional(),
  address: z.string(),
  deities: z.array(z.string()),
  benefits: z.array(z.string()).default([]),
  founded: z.string().optional(),
  hours: z.string().optional(),
  access: z.string().optional(),
  parking: z.string().optional(),
  // 参拝の実用情報（詳細ページの「参拝の目安」カード）。確認できた項目だけ書く。未確認は書かない、
  // または値を "[要確認]" にする（推測で値を入れない）。何も書かなければカードは出ない。
  visit: z
    .object({
      duration: z.string().optional(), // 参拝にかかる目安の時間
      walkFromStation: z.string().optional(), // 最寄駅からの徒歩
      barrierFree: z.string().optional(), // 階段・バリアフリー
      crowded: z.string().optional(), // 混雑しやすい時期
      cautions: z.string().optional(), // 参拝時の注意
    })
    .optional(),
  goshuin: z
    .object({
      available: z.boolean(),
      hours: z.string().optional(),
      fee: z.string().optional(),
    })
    .optional(),
  // 検索結果に出るタイトル・説明文を、その神社だけ個別に指定したいときに書く（日本語版のみ使用。未指定なら自動生成）。
  seoTitle: z.string().optional(),
  seoDescription: z.string().optional(),
  officialUrl: z.string().optional(),
  twitterHandle: z.string().optional(),
  themeColor: z.enum(['vermillion', 'indigo', 'gold']).default('vermillion'),
  featured: z.boolean().default(false),
  order: z.number().default(999),
  publishDate: z.coerce.date(),
  image: image().optional(),
  imageCredit: z
    .object({
      author: z.string(),
      license: z.string(),
      sourceUrl: z.string(),
    })
    .optional(),
  gallery: z
    .array(
      z.object({
        image: image(),
        credit: z.object({
          author: z.string(),
          license: z.string(),
          sourceUrl: z.string(),
        }),
      }),
    )
    .default([]),
  faq: z
    .array(
      z.object({
        question: z.string(),
        answer: z.string(),
      }),
    )
    .default([]),
});

const shrines = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/shrines' }),
  schema: shrineSchema,
});

const shrinesEn = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/shrines-en' }),
  schema: shrineSchema,
});

const shrinesZh = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/shrines-zh' }),
  schema: shrineSchema,
});

const shrinesEs = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/shrines-es' }),
  schema: shrineSchema,
});

const shrinesFr = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/shrines-fr' }),
  schema: shrineSchema,
});

const shrinesKo = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/shrines-ko' }),
  schema: shrineSchema,
});

// Editorial "top N" ranking articles (e.g. "10 famous shrines for enmusubi"), linking out to
// entries in the matching-locale shrines collection (guidesEn -> shrinesEn, etc.).
const guideSchema = z.object({
  title: z.string(),
  description: z.string(),
  publishDate: z.coerce.date(),
  // リンクを貼ったときに出る絵（1200×630、/images/… のパス）。指定がなければサイト共通の絵。
  shareImage: z.string().optional(),
  // Optional: "top N shrines" guides list entries here (rendered as a numbered
  // shrine list above the body). A guide with no shrine list (e.g. a how-to /
  // shopping article) omits this and puts everything in the markdown body.
  entries: z.array(
    z.object({
      shrineId: z.string(),
      note: z.string(),
    }),
  ).default([]),
});

const guides = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/guides' }),
  schema: guideSchema,
});

const guidesEn = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/guides-en' }),
  schema: guideSchema,
});

const guidesZh = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/guides-zh' }),
  schema: guideSchema,
});

const guidesEs = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/guides-es' }),
  schema: guideSchema,
});

const guidesFr = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/guides-fr' }),
  schema: guideSchema,
});

const guidesKo = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/guides-ko' }),
  schema: guideSchema,
});

// 日本の歴史（/history/）。order 0 は「はじめに」、0.1 と 0.2 が序章、1〜12 が章、13 が終章。
const historySchema = z.object({
  title: z.string(),
  order: z.number(),
  year: z.string(),
  description: z.string(),
  // この章にゆかりのある神社（同じ言語の神社コレクションの id と、ゆかりの一言）
  shrines: z.array(z.object({ id: z.string(), note: z.string() })).default([]),
});

const history = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/history/ja' }),
  schema: historySchema,
});

const historyEn = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/history/en' }),
  schema: historySchema,
});

const historyZh = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/history/zh' }),
  schema: historySchema,
});

const historyEs = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/history/es' }),
  schema: historySchema,
});

const historyFr = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/history/fr' }),
  schema: historySchema,
});

const historyKo = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/history/ko' }),
  schema: historySchema,
});

export const collections = {
  shrines, shrinesEn, shrinesZh, shrinesEs, shrinesFr, shrinesKo,
  guides, guidesEn, guidesZh, guidesEs, guidesFr, guidesKo,
  history, historyEn, historyZh, historyEs, historyFr, historyKo,
};
