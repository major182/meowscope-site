// サイトの言語と、共通の外枠の文言（要件 C-03・NF-I18N-01）
// 言語の URL は Astro の標準の多言語の仕組み（astro.config.mjs の i18n）で決める。
// 日本語は頭に何も付けず（今までの URL を変えないため。BR-06）、英語は /en/ を付ける

export const locales = ["ja", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "ja";

/** 言語を切り替えるリンクに出す名前。その言語を読む人が分かるよう、その言語で書く */
export const languageNames: Record<Locale, string> = {
  ja: "日本語",
  en: "English",
};

/** Astro.currentLocale（言語の頭の付かないページは undefined のことがある）を、サイトの言語にする */
export function toLocale(value: string | undefined): Locale {
  return locales.find((l) => l === value) ?? defaultLocale;
}

/** アプリが動く端末（トップの一覧のグループと印。要件 F-PG-01） */
export const platforms = ["android", "windows"] as const;
export type Platform = (typeof platforms)[number];

/** 端末の名前（印に出す）。製品の名前なので、どの言語でも同じ書き方にする */
export const platformNames: Record<Platform, string> = {
  android: "Android",
  windows: "Windows",
};

/** アプリのページの種類（アプリごとに、どれを置くかを apps.ts で選ぶ） */
export type AppPageKey =
  "app" | "support" | "privacy" | "terms" | "accountDeletion";

/** アプリのページの種類ごとの、アプリの URL の下の場所 */
export const appPagePaths: Record<AppPageKey, string> = {
  app: "",
  support: "support/",
  privacy: "privacy/",
  terms: "terms/",
  accountDeletion: "account-deletion/",
};

interface UiText {
  /** 下部の、運営者の情報へのリンク */
  about: string;
  /** 下部の、お問い合わせ（事業の連絡とアプリのサポートの案内）へのリンク */
  contact: string;
  /**
   * 下部の、特定商取引法に基づく表記へのリンク（要件 F-PG-14）。
   * 表記は日本語の版だけなので、ほかの言語では日本語のページだと分かる名前にする
   */
  commerceLaw: string;
  /** 下部のリンクのまとまりの名前（読み上げ用） */
  footerNav: string;
  /** 言語を切り替えるリンクのまとまりの名前（読み上げ用） */
  languageNav: string;
  /** アプリのページどうしのリンクのまとまりの名前（読み上げ用） */
  appNav: (app: string) => string;
  /** アプリのページの題名（ブラウザーのタブ） */
  appTitle: (title: string, app: string) => string;
  appPages: Record<AppPageKey, string>;
  /**
   * 法的な文書（プライバシーポリシー・利用規約）の翻訳の版に出す注記（要件 C-03）。
   * 日本語の版が正であることを示し、日本語の版へのリンクの文言を添える
   */
  legalNotice: string;
  legalNoticeLink: string;
}

export const ui: Record<Locale, UiText> = {
  ja: {
    about: "運営者の情報",
    contact: "お問い合わせ",
    commerceLaw: "特定商取引法に基づく表記",
    footerNav: "運営者の情報",
    languageNav: "言語",
    appNav: (app) => `${app} のページ`,
    appTitle: (title, app) => `${title}（${app}）`,
    appPages: {
      app: "アプリの説明",
      support: "サポート",
      privacy: "プライバシーポリシー",
      terms: "利用規約",
      accountDeletion: "アカウントの削除",
    },
    legalNotice: "",
    legalNoticeLink: "",
  },
  en: {
    about: "About the operator",
    contact: "Contact",
    commerceLaw: "Legal notice under Japanese law (in Japanese)",
    footerNav: "Operator information",
    languageNav: "Language",
    appNav: (app) => `${app} pages`,
    appTitle: (title, app) => `${title} (${app})`,
    appPages: {
      app: "About the app",
      support: "Support",
      privacy: "Privacy policy",
      terms: "Terms of use",
      accountDeletion: "Account deletion",
    },
    legalNotice:
      "This is a translation for reference. The Japanese version is the official version, and if there is any difference between the two, the Japanese version prevails.",
    legalNoticeLink: "Read the Japanese version",
  },
};

/**
 * ページの URL（例：/en/about/）を、言語と、言語の頭を除いた場所（例：about/）に分ける。
 * 言語を切り替えるリンクで、同じページのほかの言語の URL を作るのに使う
 */
export function splitLocale(pathname: string): {
  locale: Locale;
  rest: string;
} {
  const [, first = "", ...others] = pathname.split("/");
  const found = locales.find((l) => l !== defaultLocale && l === first);
  return found
    ? { locale: found, rest: others.join("/") }
    : { locale: defaultLocale, rest: pathname.replace(/^\//, "") };
}

/**
 * リンクの行き先の言語を決める。[locale] の版があればその言語、なければ日本語（正の版）にする
 * （翻訳を少しずつ足しても、リンクが切れないように。要件 C-03・NF-MT-01）。
 * ページがあるかどうかは [has] で受け取る（組み立てのときのページの一覧に依存させず、単体テストで確かめるため）
 */
export function pickLocale(
  locale: Locale,
  has: (l: Locale) => boolean,
): Locale {
  return has(locale) ? locale : defaultLocale;
}
