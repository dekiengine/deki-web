---
title: "deki-mali"
card: "Arm Mali GPU で各シェーダーにかかるコスト。"
slug: "mali"
category: "other"
summary: "Arm Mali GPU で動くゲームのためのツールです。各シェーダーのコストを Arm の Mali Offline Compiler で、各フレームに GPU がしたことをボード上の GPU 自身のカウンターで示します。"
repo: "https://github.com/dekiengine/deki-mali"
status: "experimental"
depends:
  - deki-rendering
cover: "/img/packages/mali.png"
---
**Tools > Rendering > Shader Cost** を開いて `.shader` を選びます。ボードが指定する Mali GPU について、ピクセル 1 つと頂点 1 つにかかるサイクル数、スレッドが使うレジスター、メモリーへのスピルがあるかどうか、計算のどれだけが半精度で動くかを表示します。行にカーソルを合わせると、何が律速になっているかがわかります。

数値は Arm Performance Studio に含まれる Arm の Mali Offline Compiler、`malioc` から取得します。Arm から無料で入手できますが、Arm のライセンスでは Deki が同梱できないため、自分でインストールしてください。Deki は PATH 上か、Arm のインストーラーが置く場所から見つけます。

ボード上では、`device_timing` が計測している間、開発ビルドが GPU 自身のカウンターを読み取ります。ビジーサイクル、オーバードロー、深度テストで捨てられたピクセル、残った三角形とカリングされた三角形、そして毎フレームのメモリーの読み書き量です。シーンには何も置かず、Arm のライブラリーを使わずにドライバーを直接読みます。今のところ対応しているのは Anbernic RG40XX H の Mali-G31 です。

エージェントは同じ数値を `shader_cost` と `device_timing` から JSON で受け取れます。

実験的で、0.50 で追加されました。すべてのツールと変更履歴は [deki-mali リファレンス](https://dekiengine.github.io/deki-mali/ja/)にあります。
