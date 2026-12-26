---
title: "Deki 0.71: もっとなめらかなリスト、すぐ開くポップアップ、新しい Home Assistant パネル"
card: "リストもポップアップも、ページを描き直さずに動きます。CrowPanel 9\" 向けの Home Assistant パネルは、陶器のような新しいデザインになりました。"
slug: "deki-0-71-home-assistant-panel"
date: 2026-12-27T00:30:00+01:00
draft: false
author: "Jai"
summary: "ESP32-P4 の大きな画面で、ページを描き直さずにリストがスクロールし、ポップアップが開きます。Wi-Fi も切れにくくなり、Elecrow CrowPanel 9\" 向けのオープンな Home Assistant パネルはデザインを一新しました。"
cover: "/img/news/home-panel-0-71.png"
coverAlt: "Elecrow CrowPanel Advanced 9\" の Home Assistant パネル。陶器のようなタイルに、カメラ、時計、音楽、買い物リスト、シーン、照明、暖房が並ぶ。"
---

Deki 0.71 のテーマは、大きなタッチ画面です。リスト、ポップアップ、そして要素の多いページを改良しました。Elecrow CrowPanel Advanced 9"（ESP32-P4）向けの Home Assistant パネルも、あわせてデザインを一新しています。

## 新しい Home Assistant パネル

{{< youtube-short id="7cxdGIcXl3I" title="Elecrow CrowPanel Advanced 9\" で動く Home Assistant パネル" >}}

**[Home Dashboard](https://github.com/dekiengine/crowpanel-home-dashboard)** は、あなたの [Home Assistant](https://www.home-assistant.io) のための、オープンソースの壁掛けパネルです。

- **陶器のような見た目。** タイルの色とボタンの色を 1 つずつ選べます。明るい色でも暗い色でも使えます。
- **30 種類を超えるデバイス:** 照明、ブラインド、暖房、鍵、カメラ、スピーカー、掃除機、買い物リストなど。
- **基準は Home Assistant です。** そちらで追加したり名前を変えたりすると、パネルにも反映されます。
- **指で並べ替え。** タイルを長押しすると動かせて、角を引くと大きさが変わります。
- **つながらないときも安心。** Home Assistant に届かない間も画面は見られますが、操作はつながるまでロックされます。

動かすボードは [Elecrow CrowPanel Advanced 9"](https://www.elecrow.com/crowpanel-advanced-9inch-esp32-p4-hmi-ai-display-1024x600-ips-touch-screen-wifi-6-support.html?idd=5) です。エディターでプレイを押せば、先に PC で試せます。

## もっとなめらかな画面

CrowPanel のような画面（ESP32-P4 の MIPI-DSI）では:

- **スクロールするリストは、描き直さずに動かします。** 0.70 ではページ全体だけでしたが、リストのタイルや行でもできるようになりました。
- **ポップアップは、今のページの上にそのまま開きます。** 下のページは描き直しません。

すべてのデバイスでは:

- **オブジェクトの多いページが早く開きます。** ページが参照するオブジェクトを探すのに、ホームパネルの 1 部屋で 185 ms かかっていました。今は並べ替え済みの一覧から探します。

## ESP32 では

- **ESP32-P4 の Wi-Fi に必要なメモリを残します。** 画面の動きが多いとメモリを使い切り、接続が切れることがありました。
- **SD カードの不調でボードが止まらなくなりました。** Wi-Fi を別のチップで使う ESP32-P4 では、応答しないカードのせいで再起動を繰り返すことがありました。
- **プログラムを小さく。** サイズを優先するファイルと、速さを保つファイルを選べます。これとログの削減で、ホームパネルは 3.6 MB から 3.1 MB になりました。

## アップデートの前に

- **エディターを 0.71.0 にアップデートしてから、パッケージを** **パッケージマネージャー → アップデート** からまとめて更新してください。
- **ブロックを動かすレンダラーを自分で書いている場合:** `MovedBlock`（1 つ）の代わりに `MovedBlocks`（リスト）で答えるようになりました。
- **このリリースを実機で動かして確かめたボードは CrowPanel 9" だけです。** お使いのボードでおかしなところがあれば [教えてください](https://github.com/dekiengine/deki-editor/issues)。

[変更履歴](https://github.com/dekiengine/deki-editor/blob/master/CHANGELOG.md) · [エディターをダウンロード](/ja/editor/#download)
