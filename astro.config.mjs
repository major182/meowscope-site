// @ts-check
// Astro の設定（技術選定書 4章）
import { defineConfig } from "astro/config";

export default defineConfig({
  // 公開の URL。サイトの中の絶対の URL（正規の URL など）を作るのに使う
  site: "https://meowscope.dev",
  // URL の最後を必ず「/」にする（要件 BR-06）。ページごとのフォルダーに index.html を書き出す
  trailingSlash: "always",
  build: { format: "directory" },
  // 多言語（要件 C-03）。Astro の標準の仕組みで、言語ごとの URL を決める。
  // 日本語は頭に何も付けない（今までの URL を変えないため。BR-06）。ほかは /en/・/de/・/ko/ を付ける。
  // 言語の一覧は src/i18n/ui.ts の locales と同じにする
  i18n: {
    locales: ["ja", "en", "de", "ko"],
    defaultLocale: "ja",
    routing: { prefixDefaultLocale: false },
  },
});
