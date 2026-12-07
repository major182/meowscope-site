// 言語の扱いの関数（src/i18n/ui.ts）の単体テスト（テスト仕様書 4章 UT-11）
// 出来上がりの HTML（site.test.ts）では、翻訳がそろうと通らなくなる分岐（日本語の版へつなぐなど）を、関数で直接確かめる
import { test } from "node:test";
import assert from "node:assert/strict";
import { pickLocale, splitLocale, toLocale } from "../src/i18n/ui.ts";

test("UT-11 toLocale：サイトの言語はそのまま、ほかと未指定は日本語（同値分割）", () => {
  for (const l of ["ja", "en", "de", "ko"] as const) {
    assert.equal(toLocale(l), l);
  }
  for (const other of [undefined, "", "fr", "EN", "en-US"]) {
    assert.equal(toLocale(other), "ja", String(other));
  }
});

test("UT-11 splitLocale：URL を言語と、言語の頭を除いた場所に分ける（境界値）", () => {
  const cases: [string, string, string][] = [
    ["/", "ja", ""],
    ["/about/", "ja", "about/"],
    ["/apps/meowscope/privacy/", "ja", "apps/meowscope/privacy/"],
    ["/en/", "en", ""],
    ["/en/about/", "en", "about/"],
    ["/ko/apps/x/", "ko", "apps/x/"],
    // 日本語は頭を付けないので、/ja/ は言語の頭として扱わない
    ["/ja/x/", "ja", "ja/x/"],
    // サイトの言語でない頭も、言語として扱わない
    ["/fr/about/", "ja", "fr/about/"],
    // 言語と同じ文字で始まる別の場所は、言語ではない
    ["/english/", "ja", "english/"],
  ];
  for (const [path, locale, rest] of cases) {
    assert.deepEqual(splitLocale(path), { locale, rest }, path);
  }
});

test("UT-11 pickLocale：その言語の版があればその言語、なければ日本語の版へつなぐ（分岐）", () => {
  assert.equal(
    pickLocale("en", () => true),
    "en",
  );
  assert.equal(
    pickLocale("en", (l) => l === "ja"),
    "ja",
  );
  assert.equal(
    pickLocale("de", (l) => l !== "de"),
    "ja",
  );
  assert.equal(
    pickLocale("ja", () => true),
    "ja",
  );
});
