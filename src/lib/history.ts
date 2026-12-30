// 日本の歴史（/history/）の本文を読む。
import { getCollection } from 'astro:content';
import type { Lang } from './content';

const historyCollection = {
  ja: 'history',
  en: 'historyEn',
  zh: 'historyZh',
  es: 'historyEs',
  fr: 'historyFr',
  ko: 'historyKo',
} as const;

/** 章（第1章〜終章）を順番に返す。はじめに（intro）は含まない */
export async function historyChapters(lang: Lang) {
  const all = await getCollection(historyCollection[lang]);
  return all.filter((e) => e.data.order > 0).sort((a, b) => a.data.order - b.data.order);
}

export async function historyIntro(lang: Lang) {
  const all = await getCollection(historyCollection[lang]);
  return all.find((e) => e.data.order === 0);
}
