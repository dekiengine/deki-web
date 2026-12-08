---
title: "deki-clockworkpi-boards"
card: "ClockworkPi PicoCalc 向けにゲームをビルドし、SD カードから動かします。"
slug: "clockworkpi-boards"
category: "platform"
chip: "RP2040"
summary: "Raspberry Pi Pico を載せた ClockworkPi PicoCalc をビルドターゲットとして提供します。Build でゲームとそのデータを 1 つの DekiGame.bin にまとめ、SD カードの firmware フォルダーにコピーして、PicoCalc の起動メニューで選びます。"
repo: "https://github.com/dekiengine/deki-clockworkpi-boards"
status: "experimental"
depends:
  - deki-raspberrypi-integration
  - deki-display
  - deki-input
cover: "/img/packages/clockworkpi-boards.png"
---
ビルドパネルで **ClockworkPi PicoCalc (Pico)** を選びます。**Build** はゲームとそのデータを入れた `DekiGame.bin` を 1 つ作ります。それを PicoCalc の SD カードの `firmware` フォルダーにコピーし、PicoCalc が最初に開く起動メニューで選びます。PicoCalc は ClockworkPi から提供していただきました。

| ターゲット | デバイス | 画面 | 入力 |
| --- | --- | --- | --- |
| `picocalc_pico` | ClockworkPi PicoCalc（Raspberry Pi Pico または Pico H） | 320x320、SPI 接続、帯ごとに描画 | キーボードをキーとして `deki-input` 経由で |

Pico の RAM は 264 KB で、フレーム全体では 200 KB かかります。そのためフレームは数行の帯ずつ描いて送り、変わった行だけを送ります。ブートシーンが画面、キーボード、2 つのバックライト、バッテリーの読み取り、SD カードを立ち上げます。

ゲームのコードから、画面とキーボードのバックライトを設定し、バッテリー残量と充電中かどうかを読み取り、PicoCalc の電源を切れます。どれも遅いバスの先にあるキーボードコントローラーを通るので、あるフレームで問い合わせて後のフレームで答えを受け取ります。フレームを止めることはありません。

Pico 自体（ビルド、バス、SD カード）は `deki-raspberrypi-integration` が担当します。まだ対応していないのは、deki-audio によるサウンド、メインボードの 8 MB の PSRAM、Pico 2 などソケットに挿すほかのモジュールです。詳しくは [deki-clockworkpi-boards リファレンス](https://dekiengine.github.io/deki-clockworkpi-boards/ja/) を参照してください。
