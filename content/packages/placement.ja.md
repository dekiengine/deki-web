---
title: "deki-placement"
card: "岩、木、小物をブラシで地面に並べます。"
slug: "placement"
category: "gameplay"
summary: "モデルをブラシで Terrain の上に並べます。詳細度（LOD）付きでまとめて描き、遠くのモデルはインポスターにし、足元は地面になじませます。"
repo: "https://github.com/dekiengine/deki-placement"
status: "experimental"
depends:
  - deki-rendering
  - deki-3d
  - deki-terrain
  - deki-impostors
cover: "/img/packages/placement.png"
---
Terrain を選び、そのブラシから **Place** を選びます。**New Placement** で `.placement` ファイルを作り、**Add Model** でオブジェクトの種類を追加します。種類にはプロジェクトにあるどのモデルでも使えます。地面の上をドラッグすると、ブラシがその種類をリングの内側に並べます。どれもほかのものから Spacing より近くには置かれません。Shift を押すと取り除きます。1 回のストロークが Undo の 1 ステップです。

種類ごとに、大きさの範囲、ランダムな回転、斜面に合わせてどれだけ傾くか（木はまっすぐ立ち、岩は斜面に沿って横たわります）、地面にどれだけ沈むかを設定できます。

オブジェクトは地面の区画ごとにまとめて、詳細度付きで描かれます。遠くのものは `deki-impostors` によって 1 つずつ 1 枚のカードになります。そのおかげで、物を置いた丘の斜面も携帯機で軽く描けます。

**Blend** は、モデルが地面に接する所のくっきりした線を消します。足元はその下の地面として描かれ、上に向かってフェードアウトし、境目には柔らかい陰が付きます。岩は置かれた草や砂になじみます。**Ground Blend** コンポーネントは、小屋や井戸のように手で置いたモデルに同じことをします。

実験的で、0.50 で追加されました。ファイル形式は変わる可能性があります。追加されるすべてのコンポーネント、公開されるすべてのプロパティ、そして変更履歴は [deki-placement リファレンス](https://dekiengine.github.io/deki-placement/ja/)にあります。
