---
title: "deki-olimex-boards"
card: "Olimex ESP32-P4-PC 向けにビルド。"
slug: "olimex-boards"
category: "platform"
chip: "ESP32-P4"
summary: "Olimex のボードをビルドターゲットとして提供します。HDMI、4 つの USB ポート、イーサネット、オーディオを備えたオープンハードウェアの ESP32-P4 ボード、ESP32-P4-PC です。"
repo: "https://github.com/dekiengine/deki-olimex-boards"
status: "experimental"
depends:
  - deki-esp32-integration
  - deki-display
  - deki-input
  - deki-gpio
  - deki-i2c
  - deki-sdcard
  - deki-audio
  - deki-i2s
cover: "/img/packages/olimex-boards.png"
---
パッケージをインストールすると、ビルドパネルにボードが表示されます。ボードを選ぶと、HDMI の映像、USB ポート、サウンド、BOOT ボタンを立ち上げるブートシーンと一緒にプロジェクトへコピーされます。コピーは自由に編集でき、パッケージにそのボードの更新があるとビルドパネルが知らせます。

| ターゲット | ボード | ディスプレイ | 入力 |
| --- | --- | --- | --- |
| `olimex_esp32_p4_pc` | ESP32-P4-PC | HDMI、1280x720、24 ビットカラー、`deki-display` 経由 | USB キーボードとマウス、BOOT ボタン、`deki-input` 経由 |

[ボードの地図](/play/olimex/)で動くところを見られます。ブラウザーでも動き、部品をクリックすると本物の配線が光ります。[プロジェクト](https://github.com/dekiengine/olimex-board-explorer)は公開しています。

イーサネットは [deki-ethernet](/ja/packages/ethernet/) で使います。BOOT ボタンと同じピンなので、どちらか一方です。まだ試していないもの：ケーブルをつないだイーサネット、実際の microSD カード、ヘッドホン。Rev C のボードは、重い描画を続けると固まることがあり、10 秒後に Deki が再起動します。詳しくは [README](https://github.com/dekiengine/deki-olimex-boards#readme) にあります。
