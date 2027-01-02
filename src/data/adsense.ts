/**
 * Google AdSense の設定。2026-12-04 に広告を開始。
 * adsenseEnabled を false にすると、広告スクリプトも広告枠も一切出力されない（止めるときはここを false にする）。
 *
 * 運用ルール:
 *  - AdSense の自動広告はオフ（2026-12-04）。広告は下の枠だけに絞る
 *    （1ページ最大2枠、ファーストビューには出さない、提携リンクの直近には置かない）。
 *  - 本文の中段の枠は MidPageAd.astro が全ページに入れる（2027-01-03〜）。404・お問い合わせ・プライバシー・マイページは除く。
 *  - EEA/UK/スイス向けの同意メッセージは AdSense「プライバシーとメッセージ」で公開済み。
 *  - プライバシーポリシー（6言語）の AdSense の項は下の showAdsensePrivacy で表示。
 */
export const adsenseClient = 'ca-pub-2667686450318613';
export const adsenseEnabled = true;

/** プライバシーポリシー（6言語）の AdSense の項を表示するか。広告の表示（adsenseEnabled）より先に公開している。 */
export const showAdsensePrivacy = true;
/** プライバシーポリシーの改定日（YYYY-MM-DD） */
export const adsensePrivacyDate: string = '2026-12-04';

export function adsensePrivacyDateLabel(locale: string): string {
  if (!showAdsensePrivacy || !adsensePrivacyDate) return '';
  return new Date(`${adsensePrivacyDate}T00:00:00Z`).toLocaleDateString(locale, { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
}

export type AdPlacement = 'shrine-mid' | 'shrine-end' | 'guide-end' | 'guide-mid' | 'history-end' | 'page-mid';

/** 枠ごとの広告ユニット（data-ad-slot）。空文字の枠は出力されない。 */
export const adsenseSlots: Record<AdPlacement, string> = {
  'shrine-mid': '7463571242',
  // 全ページ共通の中段（MidPageAd.astro が入れる）。専用の広告ユニットを作るまでは特集記事と同じものを使う
  'page-mid': '9371761319',
  'shrine-end': '8220662875',
  'guide-end': '9371761319',
  // 特集記事の本文の途中（本文に <!-- ad --> を書いた記事だけ）。広告ユニットは記事末と同じ
  'guide-mid': '9371761319',
  // 日本の歴史の章末。専用の広告ユニットを作るまでは特集記事と同じものを使う
  'history-end': '9371761319',
};

export const adLabel: Record<'ja' | 'en' | 'zh' | 'es' | 'fr' | 'ko', string> = {
  ja: '広告',
  en: 'Advertisement',
  zh: '廣告',
  es: 'Publicidad',
  fr: 'Publicité',
  ko: '광고',
};
