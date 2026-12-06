---
title: "deki-lovyangfx-integration"
card: "LovyanGFX で画面とタッチを。"
slug: "lovyangfx-integration"
category: "platform"
summary: "LovyanGFX 1.2.29 による組み込み向けのディスプレイとタッチ。一般的な SPI／パラレル TFT と FT6336U 静電容量式タッチパネルを駆動します。"
repo: "https://github.com/dekiengine/deki-lovyangfx-integration"
depends:
  - deki-i2c
  - LovyanGFX 1.2.29 (external, FreeBSD)
cover: "/img/packages/lovyangfx-integration.png"
deprecated: true
replacedBy: "deki-display"
---
**非推奨: [deki-display](/ja/packages/display/) を使ってください。** このパッケージは 0.50 以降リリースされません。よくある画面とタッチコントローラーは deki-display が自分で動かし、ティアリングがなく、外部ライブラリも不要です。まだ対応していない画面は deki-display に追加します。移行方法はこのパッケージの README にあります。

LovyanGFX（1.2.29、FreeBSD ライセンス）を通して、組み込みボードのディスプレイとタッチを扱います。LovyanGFX は、ESP32 ボードでよく使われる小型の SPI や 8 ビットパラレルの画面のほとんどに対応しています。

追加されるすべてのコンポーネント、公開されているすべてのプロパティ、その変更履歴は [deki-lovyangfx-integration リファレンス](https://dekiengine.github.io/deki-lovyangfx-integration/ja/) にあります。
