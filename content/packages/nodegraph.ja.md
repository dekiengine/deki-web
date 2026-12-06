---
title: "deki-nodegraph"
card: "ビジュアルツールの土台になるノードキャンバス。"
slug: "nodegraph"
category: "gameplay"
summary: "ノードグラフのキャンバス。エディターウィンドウ、元に戻す（Undo）、ドメイン、ノード登録を提供し、ノードが何を意味するかには関与しません。"
repo: "https://github.com/dekiengine/deki-nodegraph"
cover: "/img/packages/nodegraph.png"
---
`deki-nodegraph` はコンテナとキャンバスであり、グラフ言語ではありません。実行時にはコンパイル済みのグラフアセットを読み込み、それを作成するためのエディターウィンドウも提供します。このパッケージには、ノードが何をするかを知っている部分はありません。利用する側のパッケージが独自のノード型と独自のグラフドメインを宣言し、このパッケージがそれらを描画して実行します。

追加されるすべてのコンポーネント、公開されているすべてのプロパティ、その変更履歴は [deki-nodegraph リファレンス](https://dekiengine.github.io/deki-nodegraph/ja/) にあります。
