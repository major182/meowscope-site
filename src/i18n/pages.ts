// 言語ごとのページの有無と、リンクの行き先（要件 C-03・NF-MT-01）
// 翻訳のないページへリンクして切らさないよう、ページのファイルの一覧（src/pages の下）から、
// 組み立てのときに、ある URL の一覧を作る
import { getRelativeLocaleUrl } from "astro:i18n";
import { defaultLocale, locales, type Locale } from "./ui";

/** サイトにあるページの URL（例：/en/about/、/apps/meowscope/privacy/） */
export const pageUrls = new Set(
  Object.keys(import.meta.glob("../pages/**/*.{astro,md}")).map((file) =>
    file
      .replace(/^\.\.\/pages/, "")
      .replace(/\.(astro|md)$/, "/")
      .replace(/\/index\/$/, "/"),
  ),
);

/** 言語の頭を除いた場所 [rest]（例：apps/meowscope/）の、[locale] の版があるか */
export function hasPage(locale: Locale, rest: string): boolean {
  return pageUrls.has(getRelativeLocaleUrl(locale, rest));
}

/**
 * [locale] のページへのリンク。その言語の版がまだなければ、日本語（正の版）のページへつなぐ
 * （翻訳を少しずつ足しても、リンクが切れないように）
 */
export function localizedHref(locale: Locale, rest: string): string {
  return getRelativeLocaleUrl(
    hasPage(locale, rest) ? locale : defaultLocale,
    rest,
  );
}

/** [rest] のページの、ある言語の版の一覧（言語を切り替えるリンクと hreflang に使う） */
export function versionsOf(rest: string): Locale[] {
  return locales.filter((l) => hasPage(l, rest));
}
