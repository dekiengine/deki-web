---
title: "deki-sdcard"
card: "ゲーム中に SD カードからアセットを読み込みます。"
slug: "sdcard"
category: "bus"
summary: "SD カード対応。カードをマウントし、アセットマネージャーが実行時にそこからストリーミングできるようにします。"
repo: "https://github.com/dekiengine/deki-sdcard"
cover: "/img/packages/sdcard.png"
---
ブートシーンに `SDCardComponent` を置いてカードのピン（SDMMC または SPI）を設定すると、起動時にカードがマウントされ、ゲームの実行中にアセットをそこからストリーミングできます。デスクトップでは、同じ読み込みが通常のファイルシステムに向かいます。

追加されるすべてのコンポーネント、公開されているすべてのプロパティ、その変更履歴は [deki-sdcard リファレンス](https://dekiengine.github.io/deki-sdcard/ja/) にあります。
