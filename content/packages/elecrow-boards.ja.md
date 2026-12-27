---
title: "deki-elecrow-boards"
card: "Elecrow CrowPanel Advanced 9\" ESP32-P4 向けにゲームをビルド。"
slug: "elecrow-boards"
category: "platform"
chip: "ESP32-P4"
summary: "Elecrow のボードをビルドターゲットとして提供します。ESP32-P4、1024x600 の MIPI-DSI 画面、タッチ、WiFi を備えた CrowPanel Advanced 9\" です。"
repo: "https://github.com/dekiengine/deki-elecrow-boards"
status: "experimental"
depends:
  - deki-esp32-integration
  - deki-display
  - deki-input
  - deki-i2c
  - deki-gpio
  - deki-sdcard
  - deki-audio
  - deki-i2s
  - deki-camera
cover: "/img/packages/elecrow-boards.png"
---
パッケージをインストールすると、ビルドパネルにボードが表示されます。ボードを選ぶと、画面とタッチを立ち上げるブートシーンと一緒にプロジェクトへコピーされます。コピーは自由に編集でき、パッケージにそのボードの更新があるとビルドパネルが知らせます。

| ターゲット | ボード | ディスプレイ | タッチ |
| --- | --- | --- | --- |
| `elecrow_crowpanel_advanced_9_p4` | CrowPanel Advanced 9" ESP32-P4 | 1024x600、MIPI-DSI、`deki-display` 経由 | GT911、`deki-display` 経由 |

ESP32-P4 は 360 MHz で動き、32 MB の PSRAM を持ちます。ゲームは内部 RAM で帯を描き、次の帯を描いている間に DMA がそれを 3 つのフレームバッファのどれかへコピーするので、パネルを待つことはありません。全画面のグラデーションは、パネル本来のリフレッシュレートである 56 fps で動きます。

WiFi はボードの ESP32-C6 から SDIO 経由で使います。`deki-wifi` を使うゲームには Espressif の `esp_hosted` が組み込まれ、C6 に出荷時から入っているファームウェアのままで動きます。

SD カード（`deki-sdcard`）、スピーカー（`deki-audio`）、Elecrow が販売しているカメラモジュール（`deki-camera`）も動きます。まだ設定していないのは、マイク、Bluetooth、無線モジュールのスロット、バッテリーです。ピン、タイミング、パネルの起動手順は Elecrow 自身のサンプルに基づいています。詳しくは [README](https://github.com/dekiengine/deki-elecrow-boards#readme) を参照してください。
