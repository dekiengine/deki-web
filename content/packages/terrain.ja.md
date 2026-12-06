---
title: "deki-terrain"
card: "エディターで作る地面：高さ、穴、ペイントしたレイヤー。"
slug: "terrain"
category: "gameplay"
summary: "エディターで作る地面です。高さはジェネレーターかハイトマップから作り、洞窟へ続く穴を開け、最大 8 つのレイヤーをペイントできます。エディターがベイクするので、ゲームは読み込むだけです。"
repo: "https://github.com/dekiengine/deki-terrain"
status: "experimental"
depends:
  - deki-rendering
  - deki-2d
  - deki-3d
cover: "/img/packages/terrain.png"
---
オブジェクトに **Mesh** と **Terrain** を追加し、**New terrain** を押します。生成された地面と、ルールに従って敷いたレイヤーを持つ `.terrain` ファイルができます。描画するのは Mesh なので、ほかのメッシュと同じようにシェーディング、影、シェーダーが効きます。

高さはジェネレーター（水に削られた山と谷）か、グレースケールのハイトマップから作ります。16 ビットの PNG は 65,536 段階をそのまま保つので、斜面は滑らかなままです。**Wear Peaks** は針のような峰やナイフのような尾根を削ります。本物の山にはそういう形がないからです。

ブラシはシーンビューで使います。**Raise**、**Smooth**、**Flatten**、**Paint**、**Holes**、**Mask** があり、1 回のストロークが Undo の 1 ステップになります。地面には最大 8 つのレイヤーをペイントでき、それぞれに写真が付きます。**Paint By Rules** は土地の形に合わせてレイヤーを敷きます。急な所には岩、ある高さより上には雪、岸辺には砂です。

エディターは地面を詳細度（LOD）の各段階と一緒にベイクするので、シーンの開始時には何も作りません。GPU でも、deki-3d のソフトウェアラスタライザーでも描画できます。

Terrain が描くのは地面と水だけで、その上のものは描きません。草、岩、木、プレイヤーはほかのコンポーネントの役目です。それらは、ある場所に何があるかを Terrain に問い合わせます。`HeightAt`、`NormalAt`、`ColourAt`、その場所のレイヤー、または「ここに草が生える」のようなペイントしたマスクです。`deki-grass` と `deki-placement` はこの方法で動きます。

エージェントは `terrain_create`、`terrain_mask`、`terrain_at` を使い、コマンドラインからテレインを作ってペイントできます。

実験的で、0.50 で追加されました。ファイル形式は変わる可能性があります。追加されるすべてのコンポーネント、公開されるすべてのプロパティ、そして変更履歴は [deki-terrain リファレンス](https://dekiengine.github.io/deki-terrain/ja/)にあります。
