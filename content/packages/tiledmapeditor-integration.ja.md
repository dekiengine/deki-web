---
title: "deki-tiledmapeditor-integration"
card: "Tiled でマップを描いて、プロジェクトに入れるだけ。"
slug: "tiledmapeditor-integration"
category: "assets"
summary: "Tiled Map Editor との連携。.tmj ファイルをプロジェクトに置くと、エディターがストリーミング可能なバイナリのタイルマップにベイクします。"
repo: "https://github.com/dekiengine/deki-tiledmapeditor-integration"
depends:
  - deki-2d
  - deki-rendering
cover: "/img/packages/tiledmapeditor-integration.png"
---
マップは [Tiled](https://www.mapeditor.org) で描きます。エクスポートした `.tmj` マップと `.tsj` タイルセットをプロジェクトの `assets/` フォルダーに置くと、エディターがバイナリ形式にベイクします。ESP32 では SD カードからストリーミングでき、デスクトップでは直接読み込める形式です。

0.40 からは、マップが Tiled で描いたとおりに入ります。直交、アイソメトリック、六角形、スタッガードのマップ、マップに置いたタイルオブジェクト、アニメーションするタイル、画像レイヤーとグループレイヤー、レイヤーの不透明度・色合い・パララックス、そしてブレンドモード。カメラと一緒にスクロールするマップは自分のピクセルのコピーを持つので、ボードでもカメラの移動にほとんど時間がかかりません。

追加されるすべてのコンポーネント、公開されているすべてのプロパティ、その変更履歴は [deki-tiledmapeditor-integration リファレンス](https://dekiengine.github.io/deki-tiledmapeditor-integration/ja/) にあります。
