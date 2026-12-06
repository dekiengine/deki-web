---
title: "中に入っているもの：29 個のパッケージ"
card: "スプライト、物理、GPS、LoRa など。使うものだけ入れましょう。"
slug: "deki-packages"
date: 2026-10-12T09:50:00+02:00
author: "Jai"
summary: "スプライト、パーティクル、ステートマシン、GPS、LoRa、Wi-Fi、そしてボードそのもの。コア以外の Deki の部品はすべてパッケージで、プロジェクトは使うものだけを取り込みます。"
cover: "/img/packages/particles.png"
coverAlt: "エミッターと、そこから飛び出していくパーティクル。"
---

Deki のエンジン単体は、わざと小さくしてあります。オブジェクト、コンポーネント、ライフサイクル、アセットシステムだけです。目に見えるものも、ハードウェアとやりとりするものも、すべてパッケージです。Package Manager を開いてパッケージを追加すれば、そのコンポーネントがインスペクターに並びます。外せば、ファームウェアには入りません。

![12 個のパッケージのイラスト：2d、particles、tween、fsm、input、rendering、gps、lora、wifi、imu、esp32-integration、sdl3-integration](/img/news/packages-grid.png)

現在あるのは次のとおりです。

## ものを動かす

- **[2d](/ja/packages/2d/)**：スプライト、テキスト（ビットマップフォントと、エディターで焼き込む TTF）、スプライトシートアニメーション、グラデーション、9-slice パネル、ボタン、スクロール、クリッピング、ローラー。
- **[particles](/ja/packages/particles/)**：形状、重力、抵抗、そして各パーティクルの寿命にわたって効くモディファイアを持つエミッター。ノードグラフで組み立てます。
- **[tween](/ja/packages/tween/)**：30 種類ほどのイージングカーブ。インスペクターからでもコードからでも使えます。
- **[fsm](/ja/packages/fsm/)**：キャンバス上に描くステートマシン。ステートごとに、それぞれのアクションのフローを持ちます。
- **[input](/ja/packages/input/)**：タッチ、マウス、キー、トラックボール、I2C キーボード。それを必要とするコンポーネントへ届けます。
- **[rendering](/ja/packages/rendering/)**：カメラと、ほかのパッケージが描画に使うレンダラー。
- **[3d](/ja/packages/3d/)**：実験的なパッケージです。ソフトウェアでラスタライズするメッシュで、2D と同じフレームバッファを共有します。`.obj` のインポートに対応しています。
- **[nodegraph](/ja/packages/nodegraph/)**：パーティクルとステートマシンを描くのに使っているグラフキャンバス。必要とするパッケージならどれでも使えます。
- **[tiledmapeditor-integration](/ja/packages/tiledmapeditor-integration/)**：Tiled で作ったマップをそのまま入れると、チャンク単位でストリーミングされます。

## 外の世界とつながる

- **[gps](/ja/packages/gps/)**：NMEA の受信機ならどれでも使えます。受信機の通信速度を自分で見つけ、位置だけでなく衛星と高度も報告します。
- **[lora](/ja/packages/lora/)**：このリリースで新しく追加しました。Semtech SX1262 で送受信し、デューティサイクルも守ります。
- **[wifi](/ja/packages/wifi/)** と **[ble](/ja/packages/ble/)**：Wi-Fi と Bluetooth LE を、それぞれ 1 つのインターフェースで扱います。無線はボードが提供します。
- **[http](/ja/packages/http/)** と **[json](/ja/packages/json/)**：何かを取得して、読み込む。
- **[imu](/ja/packages/imu/)**、**[rtc](/ja/packages/rtc/)**、**[audio](/ja/packages/audio/)**、**[sdcard](/ja/packages/sdcard/)**：モーション、時刻、サウンド、ストレージ。
- **[i2c](/ja/packages/i2c/)**、**[i2s](/ja/packages/i2s/)**、**[uart](/ja/packages/uart/)**、**[gpio](/ja/packages/gpio/)**：ほかのパッケージが使うバス。ボードごとに一度だけ設定します。

## どこかで動かす

- **[esp32-integration](/ja/packages/esp32-integration/)**：エディターから ESP-IDF でビルドし、書き込みます。
- **[lovyangfx-integration](/ja/packages/lovyangfx-integration/)**：SPI、パラレル、QSPI のディスプレイと、そのタッチパネル。
- **[sdl3-integration](/ja/packages/sdl3-integration/)** と **[desktop-integration](/ja/packages/desktop-integration/)**：Windows と Linux でのウィンドウ、入力、ファイル。
- **[tactility-integration](/ja/packages/tactility-integration/)**：Deki のゲームを Tactility ファームウェアの中のアプリにします。単独で書き込むのではなく、Tactility のホーム画面から起動します。
- **[lilygo-boards](/ja/packages/lilygo-boards/)**：すぐにビルドできる 2 つのボード、T-Deck Plus と T-Display S3 AMOLED。ボードもパッケージで、ボードを追加する作業の大半は、そのハードウェアを記述することです。

## プロジェクトへの取り込み方

プロジェクトが使うパッケージを指定すれば、残りはエディターが取ってきます。各パッケージは自分が必要とするものを列挙していて、それらも一緒に入ります。パッケージは [registry](https://github.com/dekiengine/registry) に載っている git タグからインストールされるので、プロジェクトは来年も今日と同じようにビルドできます。デバイス向けにビルドするときは、プロジェクトのどこからも使われていないパッケージの機能はファームウェアから外されます。

どのパッケージも Apache 2.0 の独立したリポジトリで、[カタログ](/ja/packages/)にそれぞれのページがあります。欲しいものが見つかりませんか？ パッケージは `package.json` と少しの C++ が入ったフォルダーです。既存のパッケージがいちばんの手本になります。
