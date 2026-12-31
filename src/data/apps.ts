// アプリの一覧（要件 F-PG-01・NF-MT-02）
// アプリを足すときは、ここに1つ足し、src/pages/apps/<slug>/（日本語）と
// src/pages/<言語>/apps/<slug>/（ほかの言語）にページを置く
import type { AppPageKey, Locale, Platform } from "../i18n/ui";

export interface AppInfo {
  /** URL に使う名前（英小文字とハイフン。要件 BR-01） */
  slug: string;
  /** アプリの名前（言語ごと。日本語と英語で名前の違うアプリがあるため） */
  name: Record<Locale, string>;
  /** 一覧に出す一言の説明（言語ごと） */
  summary: Record<Locale, string>;
  /** 対応する端末（トップの一覧の印。要件 F-PG-01） */
  platforms: Platform[];
  /**
   * トップの一覧で置くグループ（主な端末）。両方に対応するアプリも、どちらか1つのグループにだけ置き、
   * もう一方は印で示す（同じアプリを2回並べないため。2026-12-13 決定）
   */
  group: Platform;
  /** アイコンの画像（public の下の場所） */
  icon: string;
  /**
   * 置くページの種類と並び（アプリのページどうしのリンク。要件 F-NV-01）。
   * ストアで配らないアプリは privacy・terms を置かないなど、アプリごとに違う。
   * まだページがないアプリは空にする（トップではリンクにせず、お問い合わせには出さない）
   */
  pages: AppPageKey[];
  /** 公開の準備中のアプリに付ける（要件 BR-07）。公開したら、この行を消す */
  comingSoon?: true;
}

/** ページのあるアプリか。ないアプリへは、どこからもリンクしない（要件 BR-07） */
export function hasPages(app: Pick<AppInfo, "pages">): boolean {
  return app.pages.length > 0;
}

/**
 * 「準備中」の印を付けるアプリか（要件 BR-07）。ストアの審査のために、公開の前からページを置くことがあるので、
 * ページがあるかとは分けて決める。ページもないアプリは、書き忘れても準備中とみなす
 */
export function isComingSoon(
  app: Pick<AppInfo, "pages" | "comingSoon">,
): boolean {
  return app.comingSoon === true || !hasPages(app);
}

export const apps: AppInfo[] = [
  {
    slug: "cuddlelog",
    name: {
      ja: "CuddleLog",
      en: "CuddleLog",
    },
    summary: {
      ja: "犬・猫・小動物の毎日の様子を記録し、いつもとの違いに気づくためのアプリ",
      en: "An app to record the daily life of your dog, cat or small pet, and notice when something is different from usual",
    },
    platforms: ["android"],
    group: "android",
    icon: "/apps/cuddlelog/icon.png",
    pages: ["app", "support", "privacy", "terms"],
    comingSoon: true,
  },
  {
    slug: "quickworklog",
    name: {
      ja: "サクッと勤怠",
      en: "QuickWorkLog",
    },
    summary: {
      ja: "個人事業主・フリーランスが、働いた時間を打刻で記録し、取引先ごとに月の時間と金額を集計するアプリ",
      en: "An app for freelancers and sole proprietors to clock their working hours and total up monthly hours and amounts per client",
    },
    platforms: ["android"],
    group: "android",
    icon: "/apps/quickworklog/icon.png",
    pages: ["app", "support", "privacy", "terms"],
  },
  {
    slug: "btgameaudioreceiver",
    name: {
      ja: "BtGameAudioReceiver",
      en: "BtGameAudioReceiver",
    },
    summary: {
      ja: "ゲーム機（Nintendo Switch 2）の Bluetooth の音を、PC で受けてスピーカーやヘッドホンから流す Windows のツール",
      en: "A Windows tool that receives a game console's (Nintendo Switch 2) Bluetooth audio on your PC and plays it through your speakers or headphones",
    },
    platforms: ["windows"],
    group: "windows",
    icon: "/apps/btgameaudioreceiver/icon.png",
    // データを外へ送らず、ストアでも配らないツールなので、説明のページだけを置く
    pages: ["app"],
  },
];

/** 事業の連絡先（要件 BR-02） */
export const contactEmail = "contact@meowscope.dev";
/** アプリの問い合わせ先（要件 BR-02） */
export const supportEmail = "support@meowscope.dev";
