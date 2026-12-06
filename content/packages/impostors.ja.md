---
title: "deki-impostors"
card: "遠くのオブジェクトを、ライティングされる 1 枚のカードで描きます。"
slug: "impostors"
category: "gameplay"
summary: "遠くのオブジェクトを、メッシュからベイクしたライティングされる 1 枚のカードで描きます。Impostor Baker ウィンドウ付きです。"
repo: "https://github.com/dekiengine/deki-impostors"
status: "experimental"
depends:
  - deki-rendering
  - deki-3d
cover: "/img/packages/impostors.png"
---
Mesh の隣に **Impostor** を置くと、メッシュが画面上で小さい間は、そのメッシュを自分自身の画像として描きます。メッシュなら数百から数千の三角形になるところが、1 枚のカードで済みます。

エディターは、Mesh が描くもの（モデルでも、コードで育てた木でも）を周囲全体と上から撮って画像をベイクします。メッシュが変わると自動でベイクし直します。**Tools > 3D > Impostor Baker** は、シーンにオブジェクトを置かずにモデルをベイクし、遠くのオブジェクトがどの方向からどう見えるかを表示します。

それぞれの画像は面の向きを保持するので、GPU はメッシュと同じようにカードをライティングし、カードは影も落とします。Anbernic RG40XX H では、カードを並べた草原の明るさは、木を丸ごと描いた場合と 1 から 2% しか違いません。カードは頂点シェーダーで視点の方を向くので、まとめて描いても毎フレームの CPU のコストはかかりません。ミップマップのおかげで、遠くのカードはちらつきません。

`deki-placement` は遠くの木や岩にこれを使います。実験的で、0.50 で追加されました。追加されるすべてのコンポーネント、公開されるすべてのプロパティ、そして変更履歴は [deki-impostors リファレンス](https://dekiengine.github.io/deki-impostors/ja/)にあります。
