---
title: "deki-grass"
card: "カメラの周りに生えるメッシュの草。風になびきます。"
slug: "grass"
category: "gameplay"
summary: "カメラの周りの Terrain に生える、実体のあるメッシュの草です。風になびき、携帯機の GPU でも軽く描けます。"
repo: "https://github.com/dekiengine/deki-grass"
status: "experimental"
depends:
  - deki-rendering
  - deki-3d
  - deki-terrain
cover: "/img/packages/grass.png"
---
草の葉は 1 枚ずつが、切り抜いた画像ではなく実体のある形です。携帯機の GPU のように、実体のある面に隠れた部分を描かずに済ませる GPU なら、草原も同じ大きさのメッシュと同じくらい軽く描けます。

Terrain の下に、**Mesh** と **Grass** を持つ子オブジェクトを追加します。草が生える地面の **Layer** を選ぶか、Terrain に **Mask** をペイントして、ペイントした場所だけに生やします。残りは Radius、Spacing、Blades、Height、Width、Wind で設定します。

CPU は草の房を一度だけ、カメラの周りに輪状に並べます。近くは密で細かく、遠くは少なく太くなります。毎フレーム、視界に入る房だけが GPU に送られ、頂点 1 つあたり 12 バイトです。それぞれの葉は真下の地面の色になり、Sky の風でなびきます。端の近くでは葉が縮んで地面に沈むので、急に現れたり消えたりしません。雪は草を埋め、霧と Stylized のルックも草にかかります。

Anbernic RG40XX H では、35 m の範囲の草で CPU のコストは 1 フレームあたり約 1.8 ms です。描画は GPU のみです。

実験的で、0.50 で追加されました。追加されるすべてのコンポーネント、公開されるすべてのプロパティ、そして変更履歴は [deki-grass リファレンス](https://dekiengine.github.io/deki-grass/ja/)にあります。
