import { getPublished } from './content';

/**
 * 神社ごとの「ご利益タグ」を、日本語版の神社データから引く（id → タグ）。
 * 英語版の神社データは、ご利益タグが英語の自由な言い回し（例: "Matchmaking (Enmusubi)"）のものが混ざっているため、
 * ご利益カテゴリへの振り分けは、同じidの日本語版のタグで行う（日本語版が正本）。
 */
let cache: Promise<Map<string, string[]>> | undefined;
export function jaBenefitTagsById(): Promise<Map<string, string[]>> {
  cache ??= getPublished('shrines').then((all) => new Map(all.map((s: any) => [s.id as string, (s.data.benefits ?? []) as string[]])));
  return cache;
}
