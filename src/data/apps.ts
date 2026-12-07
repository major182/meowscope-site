// アプリの一覧（要件 F-PG-01・NF-MT-02）
// アプリを足すときは、ここに1つ足し、src/pages/apps/<slug>/（日本語）と
// src/pages/<言語>/apps/<slug>/（ほかの言語）にページを置く
import type { AppPageKey, Locale } from "../i18n/ui";

export interface AppInfo {
  /** URL に使う名前（英小文字とハイフン。要件 BR-01） */
  slug: string;
  /** アプリの名前（言語ごと。日本語と英語で名前の違うアプリがあるため） */
  name: Record<Locale, string>;
  /** 一覧に出す一言の説明（言語ごと） */
  summary: Record<Locale, string>;
  /** アイコンの画像（public の下の場所） */
  icon: string;
  /**
   * 置くページの種類と並び（アプリのページどうしのリンク。要件 F-NV-01）。
   * アカウントのないアプリは accountDeletion を置かないなど、アプリごとに違う
   */
  pages: AppPageKey[];
}

export const apps: AppInfo[] = [
  {
    slug: "meowscope",
    name: {
      ja: "MeowScope",
      en: "MeowScope",
      de: "MeowScope",
      ko: "MeowScope",
    },
    summary: {
      ja: "猫のご飯・水・トイレ・体重などを記録し、いっしょに暮らす人と共有して、体調の変化に気づくためのアプリ",
      en: "An app to record your cat's meals, water, litter box, weight and more, share them with the people you live with, and notice changes in their health",
      de: "Eine App, um Futter, Wasser, Katzenklo, Gewicht und mehr Ihrer Katze festzuhalten, mit Ihren Mitbewohnern zu teilen und Veränderungen der Gesundheit zu bemerken",
      ko: "고양이의 밥·물·화장실·체중 등을 기록하고 함께 사는 사람과 공유하여 건강 변화를 알아차리기 위한 앱",
    },
    icon: "/apps/meowscope/icon.png",
    pages: ["app", "support", "privacy", "terms", "accountDeletion"],
  },
  {
    slug: "quickworklog",
    name: {
      ja: "サクッと勤怠",
      en: "QuickWorkLog",
      de: "QuickWorkLog",
      ko: "QuickWorkLog",
    },
    summary: {
      ja: "個人事業主・フリーランスが、働いた時間を打刻で記録し、取引先ごとに月の時間と金額を集計するアプリ",
      en: "An app for freelancers and sole proprietors to clock their working hours and total up monthly hours and amounts per client",
      de: "Eine App für Selbstständige und Freiberufler, um Arbeitszeiten per Stempeluhr zu erfassen und monatliche Stunden und Beträge pro Auftraggeber zusammenzurechnen",
      ko: "개인사업자·프리랜서가 일한 시간을 출퇴근 기록으로 남기고, 거래처별로 월간 시간과 금액을 집계하는 앱",
    },
    icon: "/apps/quickworklog/icon.png",
    // アカウントを作らないアプリなので、アカウントの削除のページは置かない
    pages: ["app", "support", "privacy", "terms"],
  },
];

/** 事業の連絡先（要件 BR-02） */
export const contactEmail = "contact@meowscope.dev";
/** アプリの問い合わせ先（要件 BR-02） */
export const supportEmail = "support@meowscope.dev";
