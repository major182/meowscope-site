# MeowScope の Web サイト（meowscope-site）

## 概要

- 本リポジトリは、major182 の事業 MeowScope の公開の Web サイト（https://meowscope.dev）のソース
- 事業の紹介とアプリの一覧、各アプリの説明・プライバシーポリシー・利用規約・問い合わせを置く
- アプリは、勤怠の打刻アプリ サクッと勤怠（QuickWorkLog）、Windows のツール BtGameAudioReceiver 、公開の準備中のペットの記録アプリ CuddleLog

## 構成

| URL | 中身 |
|---|---|
| `/` | トップ（事業の紹介とアプリの一覧） |
| `/about/` | 運営者の情報 |
| `/contact/` | お問い合わせ |
| `/apps/quickworklog/` | アプリ サクッと勤怠（QuickWorkLog）の説明（下に support・privacy・terms） |
| `/apps/cuddlelog/` | アプリ CuddleLog の説明（下に support・privacy・terms） |
| `/apps/btgameaudioreceiver/` | Windows のツール BtGameAudioReceiver の説明 |
| `/tokushoho/` | 特定商取引法に基づく表記（日本語だけ） |

英語の版は、同じ形で頭に `/en/` を付けた URL（例：`/en/apps/quickworklog/privacy/`）。法的な文書は日本語の版が正。

## 使用技術

- サイトの組み立て：Astro 7.4.13
- 実行環境（組み立てだけ）：Node.js 26.13.1
- 公開：GitHub Pages、独自ドメイン meowscope.dev（Cloudflare）
