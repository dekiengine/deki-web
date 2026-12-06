---
title: "deki-raspberrypi-integration"
card: "Pico SDK で Raspberry Pi Pico 向けにゲームをビルド。"
slug: "raspberrypi-integration"
category: "platform"
chip: "RP2040, RP2350"
summary: "Raspberry Pi のボードをビルドターゲットとして提供します。RP2040 と RP2350 向けの Pico SDK です。Build でゲームとそのデータを 1 つの .uf2 にまとめ、Flash で USB 経由でボードに書き込みます。"
repo: "https://github.com/dekiengine/deki-raspberrypi-integration"
status: "experimental"
depends:
  - deki-i2c
  - deki-spi
  - deki-gpio
  - deki-sdcard
cover: "/img/packages/raspberrypi-integration.png"
---
RP2040 または RP2350 を載せたボード向けの Pico SDK です。対象は Pico、Pico 2、そしてそれらを使ったボードで、たとえば ClockworkPi PicoCalc（`deki-clockworkpi-boards`）があります。ボードのパッケージがこのパッケージを一緒に入れます。自分のボードで使う場合は、このパッケージを追加し、`"framework": "pico"` のプラットフォームを作ります。

ビルドパネルの **Install** は、Arm GNU Toolchain、Pico SDK、TinyUSB、pioasm、picotool をダウンロードし、それぞれを固定された SHA-256 で確認します。

**Build** はエンジン、パッケージ、ゲームを 1 つのプログラムにまとめ、ゲームのデータをファイルイメージにして、フラッシュ上でプログラムのすぐ後ろに置きます。両方が 1 つの `DekiGame.uf2` に入り、ビルドはフラッシュの残り容量を表示します。ボード上ではデータは `F:/` としてフラッシュから直接読まれ、セーブは SD カードの `S:/` に保存されます。

**Flash** は BOOTSEL モードの Pico に `.uf2` をコピーします。すでに Deki のゲームが動いている Pico なら、USB シリアルポート経由で BOOTSEL に再起動させてから書き込みます。BOOTSEL ボタンを手で押さえる必要があるのは、新品の Pico だけです。

I2C、SPI（長い書き込みには DMA を使用）、GPIO、SD カードはすべて動き、SD カードは自前の FAT32 コードで扱います。まだ対応していないのは、2 つ目のコアによるフレーム送信、deki-audio、フラッシュへのセーブ、exFAT のカード、Windows 以外のホストでのツールチェーンです。今のところ動作を確認したのは RP2040 だけです。詳しくは [deki-raspberrypi-integration リファレンス](https://dekiengine.github.io/deki-raspberrypi-integration/ja/) を参照してください。
