---
title: "deki-rendering"
card: "すべての Deki ゲームが使うカメラとレンダラー。"
slug: "rendering"
category: "gameplay"
summary: "コアのレンダリングパイプライン。カメラ、レンダーシステム、標準 2D レンダラー、QuadBlit、レンダーパス、ソートを提供します。"
repo: "https://github.com/dekiengine/deki-rendering"
depends:
  - deki-editor (DLL)
cover: "/img/packages/rendering.png"
---
グラフィックス系のパッケージはすべて、このパッケージの上に成り立っています。カメラ、毎フレームの描画を行うレンダーシステム、標準の 2D レンダラー、すべてのスプライトとグリフが通る 1 つのブリット処理（`QuadBlit`）、そして他のレンダラーが共有するソートとクリップがあります。

追加されるすべてのコンポーネント、公開されているすべてのプロパティ、その変更履歴は [deki-rendering リファレンス](https://dekiengine.github.io/deki-rendering/ja/) にあります。
