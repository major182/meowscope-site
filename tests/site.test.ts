// 出来上がりの HTML（dist）の確かめ（テスト仕様書 4章）。npm run build の後に動かす
// Node.js の標準のテストの仕組み（node:test）を使い、追加の道具を入れない
import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { apps, hasPages, isComingSoon } from "../src/data/apps.ts";
import {
  appPagePaths,
  locales,
  platformNames,
  platforms,
} from "../src/i18n/ui.ts";

const dist = "dist";

/** dist の中の HTML のファイルをすべて集める */
function htmlFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return htmlFiles(path);
    return path.endsWith(".html") ? [path] : [];
  });
}

/** dist の中のファイルの場所から、そのページの URL を作る（例：dist/about/index.html → /about/） */
function urlOf(file: string): string {
  const rel = file.replaceAll("\\", "/").slice(dist.length);
  return rel.replace(/index\.html$/, "");
}

/** URL の頭の言語（日本語は頭に何も付かない。要件 C-03） */
function localeOf(url: string): string {
  const first = url.split("/")[1] ?? "";
  return locales.find((l) => l !== "ja" && l === first) ?? "ja";
}

/** 言語の URL の頭（日本語は空。例：en → /en） */
function prefixOf(locale: string): string {
  return locale === "ja" ? "" : `/${locale}`;
}

const pages = htmlFiles(dist).map((path) => ({
  path,
  url: urlOf(path),
  html: readFileSync(path, "utf8"),
}));

test("UT-01 HTML のページが1つ以上ある", () => {
  assert.ok(
    pages.length > 0,
    "dist に HTML がない。先に npm run build を動かす",
  );
});

for (const { path, url, html } of pages) {
  test(`UT-02 ${path}：URL の言語のページとして書かれている（NF-UX-02・C-03）`, () => {
    // 404 は 1 枚だけで、日本語を先頭に英語を並べる
    const locale = url === "/404.html" ? "ja" : localeOf(url);
    assert.match(html, new RegExp(`<html[^>]*\\slang="${locale}"`));
  });

  test(`UT-03 ${path}：スマートフォンの幅に合わせる設定がある（NF-UX-01）`, () => {
    assert.match(html, /<meta[^>]*name="viewport"[^>]*width=device-width/);
  });

  test(`UT-04 ${path}：スクリプトを配らない（NF-SC-02）`, () => {
    assert.doesNotMatch(html, /<script\b/i);
  });
}

/** dist/_astro の中の CSS のファイル（Astro が組み立てのときにまとめたもの） */
const cssFiles = readdirSync(join(dist, "_astro"))
  .filter((name) => name.endsWith(".css"))
  .map((name) => ({
    path: join(dist, "_astro", name),
    css: readFileSync(join(dist, "_astro", name), "utf8"),
  }));

for (const { path, html } of pages) {
  test(`UT-17 ${path}：外部のサイトから CSS・書体を読み込まない（NF-SC-02）`, () => {
    // <link> で読み込むもの（stylesheet・preconnect・preload など）は、サイトの中だけにする
    const links = [...html.matchAll(/<link\b[^>]*>/g)].map((m) => m[0]);
    for (const link of links) {
      if (/rel="(canonical|alternate)"/.test(link)) continue; // 検索エンジン向けの URL の案内で、読み込みではない
      assert.doesNotMatch(link, /href="(https?:)?\/\//, link);
    }
  });
}

test("UT-17 CSS：書体などの url() は、サイトの中の場所か、埋め込んだデータだけ（NF-SC-02）", () => {
  // 内側の <style> と、まとめた CSS のファイルの両方を見る
  const sources = [
    ...cssFiles.map((f) => ({ name: f.path, css: f.css })),
    ...pages.map((p) => ({
      name: p.path,
      css: [...p.html.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)]
        .map((m) => m[1])
        .join("\n"),
    })),
  ];
  assert.ok(cssFiles.length > 0, "CSS のファイルがない");
  for (const { name, css } of sources) {
    for (const [, url] of css.matchAll(/url\(\s*["']?([^"')]+)/g)) {
      assert.match(url ?? "", /^(\/(?!\/)|data:)/, `${name}：${url}`);
    }
    assert.doesNotMatch(css, /@import\s/, `${name}：@import`);
  }
});

/**
 * サイトの中のリンク（/ で始まる href・src）が、dist の中のファイルを指しているか（NF-MT-01）
 * 外のサイトへのリンクとメールのリンクは、相手の都合で変わるので確かめない
 */
function targetExists(url: string): boolean {
  const path = decodeURI(url.split(/[?#]/)[0] ?? "");
  const file = join(dist, path);
  // 最後が / の URL は、そのフォルダーの index.html（BR-06）
  return path.endsWith("/")
    ? existsSync(join(file, "index.html"))
    : existsSync(file);
}

for (const { path, html } of pages) {
  test(`UT-05 ${path}：サイトの中のリンクが切れていない（NF-MT-01）`, () => {
    const links = [...html.matchAll(/\s(?:href|src)="(\/[^"]*)"/g)].map(
      (m) => m[1] ?? "",
    );
    const broken = links.filter((url) => !targetExists(url));
    assert.deepEqual(broken, [], "切れているリンク");
  });
}

/** 要件定義書 2章のページ（F-PG-01〜03・09〜15・17〜20）。出来上がりのファイルの場所 */
const requiredPages = [
  "index.html",
  "about/index.html",
  "contact/index.html",
  "404.html",
  "apps/quickworklog/index.html",
  "apps/quickworklog/support/index.html",
  "apps/quickworklog/privacy/index.html",
  "apps/quickworklog/terms/index.html",
  "apps/btgameaudioreceiver/index.html",
  "apps/cuddlelog/index.html",
  "apps/cuddlelog/support/index.html",
  "apps/cuddlelog/privacy/index.html",
  "apps/cuddlelog/terms/index.html",
  "tokushoho/index.html",
];

/** 共通のページ（トップ・運営者の情報・事業の連絡）は、すべての言語で置く（要件 C-03） */
const commonPages = ["index.html", "about/index.html", "contact/index.html"];

test("UT-06 要件定義書 2章のページがすべてある（F-PG-01〜03・09〜15・17〜20・C-03）", () => {
  // アプリのページも、アプリの一覧（apps.ts の pages）のものを、すべての言語で置く
  const appPageFiles = apps.flatMap((app) =>
    app.pages.map((key) => `apps/${app.slug}/${appPagePaths[key]}index.html`),
  );
  const all = [
    ...requiredPages,
    ...locales
      .filter((l) => l !== "ja")
      .flatMap((l) =>
        [...commonPages, ...appPageFiles].map((p) => `${l}/${p}`),
      ),
  ];
  const missing = all.filter((p) => !existsSync(join(dist, p)));
  assert.deepEqual(missing, [], "ないページ");
});

for (const { path, url, html } of pages) {
  test(`UT-07 ${path}：共通の上部と下部のリンクが、ページの言語である（F-NV-01・C-03）`, () => {
    const p = url === "/404.html" ? "" : prefixOf(localeOf(url));
    for (const href of [`${p}/`, `${p}/about/`, `${p}/contact/`]) {
      assert.ok(html.includes(`href="${href}"`), `${href} へのリンクがない`);
    }
    // 特定商取引法に基づく表記は日本語の版だけなので、どの言語のページからも日本語の版へ（F-PG-14）
    assert.match(html, /<a href="\/tokushoho\/"/, "表記へのリンクがない");
  });
}

for (const { path, url, html } of pages) {
  const app = apps.find((a) => url.includes(`/apps/${a.slug}/`));
  if (!app) continue;
  test(`UT-08 ${path}：アプリのページどうしのリンクが、ページの言語である（F-NV-01）`, () => {
    const base = `${prefixOf(localeOf(url))}/apps/${app.slug}/`;
    for (const key of app.pages) {
      const href = base + appPagePaths[key];
      assert.ok(html.includes(`href="${href}"`), `${href} へのリンクがない`);
    }
  });
}

for (const { path, html } of pages) {
  const isNotFound = path.replaceAll("\\", "/") === `${dist}/404.html`;
  test(`UT-09 ${path}：正規の URL が正しい（404 は出さずに noindex）`, () => {
    const canonical = html.match(/<link rel="canonical" href="([^"]*)"/)?.[1];
    if (isNotFound) {
      // 404 のページはどの URL でも返るので、正規の URL を出さず、検索に載せない
      assert.equal(canonical, undefined);
      assert.match(html, /<meta name="robots" content="noindex"/);
    } else {
      assert.equal(canonical, `https://meowscope.dev${urlOf(path)}`);
      assert.doesNotMatch(html, /noindex/);
    }
  });
}

/** ページの hreflang の一覧（言語 → URL） */
function alternatesOf(html: string): Map<string, string> {
  return new Map(
    [
      ...html.matchAll(
        /<link rel="alternate" hreflang="([^"]+)" href="https:\/\/meowscope\.dev([^"]*)"/g,
      ),
    ].map((m) => [m[1] ?? "", m[2] ?? ""]),
  );
}

for (const { path, url, html } of pages) {
  test(`UT-10 ${path}：ほかの言語の版の案内（hreflang）が、互いに同じ一覧を指す（C-03）`, () => {
    const own = alternatesOf(html);
    if (own.size === 0) return; // 翻訳のないページ・404 は出さない
    assert.equal(own.get(localeOf(url)), url, "自分自身が一覧にない");
    // どの言語にも当たらない人には英語の版を見せる（要件 C-03）
    assert.equal(own.get("x-default"), own.get("en"), "既定は英語の版");
    for (const [lang, target] of own) {
      if (lang === "x-default") continue;
      const other = pages.find((p) => p.url === target);
      assert.ok(other, `${target} がない`);
      assert.deepEqual(alternatesOf(other.html), own, `${target} の一覧が違う`);
    }
  });
}

/** 法的な文書（日本語の版が正。要件 C-03）。アプリの一覧の pages のうちの privacy・terms */
const legalKeys = ["privacy", "terms"] as const;

for (const { path, url, html } of pages) {
  const app = apps.find((a) => url.includes(`/apps/${a.slug}/`));
  const key = legalKeys.find(
    (k) => app && url.endsWith(`/apps/${app.slug}/${appPagePaths[k]}`),
  );
  if (!app || !key) continue;
  test(`UT-12 ${path}：翻訳の版にだけ、日本語の版が正である注記と日本語の版へのリンクがある（C-03）`, () => {
    const japanese = `/apps/${app.slug}/${appPagePaths[key]}`;
    const notice = new RegExp(
      // Astro が見た目のための印（data-astro-cid-…）を付けるので、属性は問わない
      `<p class="notice"[^>]*>[^<]*<a href="${japanese}" hreflang="ja"`,
    );
    if (localeOf(url) === "ja") {
      assert.doesNotMatch(html, notice);
    } else {
      assert.match(html, notice);
    }
  });
}

test("UT-13 サイトマップに 404 以外のすべてのページが載り、robots.txt がその場所を知らせる（NF-MT-03）", () => {
  const sitemap = readFileSync(join(dist, "sitemap-0.xml"), "utf8");
  const listed = new Set(
    [...sitemap.matchAll(/<loc>https:\/\/meowscope\.dev([^<]*)<\/loc>/g)].map(
      (m) => m[1] ?? "",
    ),
  );
  const expected = pages
    .filter((p) => p.url !== "/404.html")
    .map((p) => p.url)
    .sort();
  assert.deepEqual([...listed].sort(), expected);
  const robots = readFileSync(join(dist, "robots.txt"), "utf8");
  assert.match(
    robots,
    /^Sitemap: https:\/\/meowscope\.dev\/sitemap-index\.xml$/m,
  );
  assert.ok(existsSync(join(dist, "sitemap-index.xml")));
});

for (const { path, html } of pages) {
  test(`UT-14 ${path}：共有したときの表示（OGP）の題名・説明・画像がある（NF-MT-03）`, () => {
    for (const property of ["og:title", "og:description", "og:image"]) {
      assert.match(
        html,
        new RegExp(`<meta property="${property}" content="[^"]+"`),
        property,
      );
    }
  });
}

for (const locale of locales) {
  test(`UT-15 ${locale} のトップ：主な端末のグループに、各アプリが1回だけ、対応する端末の印つきで並ぶ（F-PG-01）`, () => {
    const top = pages.find((p) => p.url === `${prefixOf(locale)}/`);
    assert.ok(top, "トップがない");
    // グループの区切り（section）ごとに、中のアプリのリンクを集める
    const sections = [
      ...top.html.matchAll(/<section[^>]*>([\s\S]*?)<\/section>/g),
    ].map((m) => m[1] ?? "");
    const used = platforms.filter((p) => apps.some((a) => a.group === p));
    assert.equal(
      sections.length,
      used.length,
      "アプリのあるグループだけを出す",
    );
    used.forEach((platform, i) => {
      const section = sections[i] ?? "";
      for (const app of apps) {
        // ページのないアプリにはリンクがないので、アイコンの画像で場所を見つける
        const marker = `src="${app.icon}"`;
        const count = section.split(marker).length - 1;
        assert.equal(
          count,
          app.group === platform ? 1 : 0,
          `${app.slug} in ${platform}`,
        );
        if (app.group !== platform) continue;
        const card = section.split("<li").find((item) => item.includes(marker));
        assert.ok(card, app.slug);
        for (const p of platforms) {
          assert.equal(
            card.includes(`>${platformNames[p]}</span>`),
            app.platforms.includes(p),
            `${app.slug} の ${p} の印`,
          );
        }
        // ページのあるアプリだけがリンクで、準備中のアプリだけに印が付く。準備中でもページがあればリンクになる（BR-07）
        assert.equal(
          card.includes(`href="${prefixOf(locale)}/apps/${app.slug}/"`),
          hasPages(app),
          `${app.slug} のリンク`,
        );
        assert.equal(
          card.includes(locale === "ja" ? ">準備中<" : ">Coming soon<"),
          isComingSoon(app),
          `${app.slug} の準備中の印`,
        );
      }
    });
  });
}

for (const locale of locales) {
  test(`UT-16 ${locale} のお問い合わせ：サポートのページがないアプリは、説明のページへつなぐ（F-PG-03・F-PG-15）`, () => {
    const contact = pages.find((p) => p.url === `${prefixOf(locale)}/contact/`);
    assert.ok(contact, "お問い合わせがない");
    for (const app of apps) {
      const base = `${prefixOf(locale)}/apps/${app.slug}/`;
      if (!hasPages(app)) {
        // まだページがないアプリは、問い合わせの案内にも出さない（BR-07）
        assert.ok(!contact.html.includes(app.name[locale]), app.slug);
        continue;
      }
      const expected = app.pages.includes("support") ? `${base}support/` : base;
      assert.ok(
        contact.html.includes(`href="${expected}"`),
        `${app.slug} → ${expected}`,
      );
    }
  });
}

/** Google Play のアプリのページ（QuickWorkLog。2026-12-24 公開） */
const quickWorkLogPlay =
  "https://play.google.com/store/apps/details?id=dev.meowscope.quickworklog";

for (const locale of ["ja", "en"] as const) {
  const url =
    locale === "ja" ? "/apps/quickworklog/" : "/en/apps/quickworklog/";
  test(`UT-18 ${locale} の QuickWorkLog の説明：入手の方法が Google Play のバッジとリンクで、準備中の案内がない（F-PG-10）`, () => {
    const page = pages.find((p) => p.url === url);
    assert.ok(page, `${url} がない`);
    const { html } = page;
    // ページの言語の Google Play へ、ページの言語のバッジでつなぐ
    const link = `${quickWorkLogPlay}&amp;hl=${locale}`;
    assert.ok(html.includes(`href="${link}"`), "Google Play へのリンクがない");
    const badge = `/apps/quickworklog/google-play-badge-${locale}.png`;
    assert.ok(html.includes(`src="${badge}"`), "バッジの画像がない");
    assert.ok(existsSync(join(dist, badge)), "バッジの画像のファイルがない");
    // バッジを使うときは、Google の決まりで商標の表記を添える
    assert.ok(html.includes("Google LLC"), "商標の表記がない");
    assert.doesNotMatch(html, /配布を準備|preparing to release/);
  });
}

test("UT-20 準備中の決め方：印の有無とページの有無の組み合わせ（BR-07）", () => {
  assert.equal(isComingSoon({ pages: [] }), true, "ページがなければ準備中");
  assert.equal(isComingSoon({ pages: [], comingSoon: true }), true);
  assert.equal(isComingSoon({ pages: ["app"] }), false, "公開済み");
  assert.equal(isComingSoon({ pages: ["app"], comingSoon: true }), true);
});

for (const { path, url, html } of pages) {
  const app = apps.find((a) => url.endsWith(`/apps/${a.slug}/`));
  if (!app) continue;
  test(`UT-21 ${path}：準備中のアプリの説明にだけ、準備中の案内がある（BR-07・F-PG-17）`, () => {
    // 公開したのに案内を消し忘れる（またはその逆の）食い違いを防ぐ
    assert.equal(
      /公開の準備をしています|preparing to release this app/.test(html),
      isComingSoon(app),
    );
  });
}

const cuddleLogSoon = apps.some(
  (a) => a.slug === "cuddlelog" && isComingSoon(a),
);

test("UT-22 特定商取引法に基づく表記に、広告の削除を売るアプリが並び、利用規約へつながる（F-PG-14）", () => {
  const html = pages.find((p) => p.url === "/tokushoho/")?.html ?? "";
  assert.ok(html.includes("サクッと勤怠（QuickWorkLog）"));
  assert.equal(html.includes("CuddleLog（公開の準備中）"), cuddleLogSoon);
  for (const slug of ["quickworklog", "cuddlelog"]) {
    assert.ok(html.includes(`href="/apps/${slug}/terms/"`), slug);
  }
});

for (const prefix of ["", "/en"]) {
  test(`UT-23 ${prefix || "/ja"} の CuddleLog の説明と利用規約に、診断や治療の代わりにならないことが書いてある（F-PG-17・20）`, () => {
    for (const page of ["", "terms/"]) {
      const url = `${prefix}/apps/cuddlelog/${page}`;
      const html = pages.find((p) => p.url === url)?.html ?? "";
      assert.match(
        html.replace(/\s+/g, " "),
        /診断や治療の代わりに|not a substitute for diagnosis or treatment/,
        url,
      );
    }
  });
}

test("UT-19 app-ads.txt がサイトのいちばん上にあり、Google（AdMob）の認定販売者の行を持つ（F-PG-16）", () => {
  const file = join(dist, "app-ads.txt");
  assert.ok(existsSync(file), "app-ads.txt がない");
  const lines = readFileSync(file, "utf8")
    .split("\n")
    .filter((l) => l.trim() && !l.startsWith("#"));
  // 書式：広告の配信元のドメイン, パブリッシャー ID, 取引の種類, 認証の ID（Google の決まった値）
  assert.ok(
    lines.some((l) =>
      /^google\.com, pub-\d{16}, DIRECT, f08c47fec0942fa0$/.test(l.trim()),
    ),
    "Google の行の書式が違う",
  );
});
