---
title: "deki-heltec-boards"
card: "Heltec Vision Master T190 向けにゲームをビルド。"
slug: "heltec-boards"
category: "platform"
chip: "ESP32-S3"
summary: "Heltec のボードをビルドターゲットとして提供します。1.9 インチ 320x170 の画面、2 つのボタン、SX1262 LoRa 無線を備えた ESP32-S3、Vision Master T190 です。"
repo: "https://github.com/dekiengine/deki-heltec-boards"
status: "experimental"
depends:
  - deki-esp32-integration
  - deki-display
  - deki-input
  - deki-gpio
  - deki-spi
  - deki-lora
cover: "/img/packages/heltec-boards.png"
---
パッケージをインストールすると、ビルドパネルにボードが表示されます。ボードを選ぶと、画面、ボタン、無線を立ち上げるブートシーンと一緒にプロジェクトへコピーされます。コピーは自由に編集でき、パッケージにそのボードの更新があるとビルドパネルが知らせます。

| ターゲット | ボード | ディスプレイ | ボタン | 無線 |
| --- | --- | --- | --- | --- |
| `heltec_vision_master_t190` | Vision Master T190 (HT-VMT190) | 320x170 ST7789V3、SPI、`deki-display` 経由 | BOOT と USER を Tab と Enter として、`deki-input` 経由 | SX1262 LoRa、`deki-lora` 経由 |

画面は 60 fps で動きます。無線は EU 868 MHz 帯で起動します。お住まいの地域の周波数をブートシーンで設定してください。ゲームは `deki-lora` で送受信でき、たとえば[この動画](https://youtube.com/shorts/COoRheENYwQ)のように近くの Meshtastic ノードとやり取りできます。

まだ設定されていないもの：バッテリー残量の読み取り。ピンは Heltec 自身の回路図に基づいています。詳しくは [README](https://github.com/dekiengine/deki-heltec-boards#readme) にあります。
