---
title: "deki-ethernet"
card: "ゲームで使う有線ネットワーク。"
slug: "ethernet"
category: "bus"
summary: "有線ネットワーク。ボードのイーサネットポートを起動するブートの手順と、ケーブル、アドレス、速度をゲームに知らせる機能です。"
repo: "https://github.com/dekiengine/deki-ethernet"
status: "experimental"
cover: "/img/packages/ethernet.png"
---
ゲームで使う有線ネットワークです。ボードのブートシーンに **Ethernet** コンポーネントを追加すると、ケーブルがつながっているか、どのアドレスを受け取ったか、どの速度でつながっているかをコードから確かめられます。起動時にケーブルを待つことはなく、ゲームの実行中に抜き差しできます。つながれば、[deki-http](/ja/packages/http/) はそのまま有線で通信します。

このパッケージはインターフェースです。ドライバーは `deki-esp32-integration` にあり、イーサネットチップを RMII でつないだ ESP32-P4 のボードで使えます。[Olimex ESP32-P4-PC](/ja/packages/olimex-boards/) のチップで動かしましたが、ケーブルをつないだ状態ではまだ試していません。試した方は、ぜひ[結果を教えてください](https://github.com/dekiengine/deki-editor/issues)。

まだないもの：固定アドレス、初代 ESP32、W5500 のような SPI 接続のチップ。

追加されるすべてのコンポーネント、公開されているすべてのプロパティ、その変更履歴は [deki-ethernet リファレンス](https://dekiengine.github.io/deki-ethernet/ja/) にあります。
