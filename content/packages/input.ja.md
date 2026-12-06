---
title: "deki-input"
card: "タッチ、キー、スティックを必要な場所へ。"
slug: "input"
category: "gameplay"
summary: "入力のディスパッチと衝突判定。ポインター / タッチ / キーのイベントを、それを必要とするコンポーネントに送り、アナログスティックの向きを読み取ります。"
repo: "https://github.com/dekiengine/deki-input"
depends:
  - deki-rendering
cover: "/img/packages/input.png"
---
`deki-input` は、プラットフォームが伝える入力（マウス、タッチ、キー）を受け取り、それを必要とするコンポーネントに渡します。押した位置がオブジェクトに当たったかどうかも判定します。ボタンなどのウィジェットは、これで自分が押されたことを知ります。

小型デバイス本体の操作系も扱います。トラックボールは、ThinkPad の TrackPoint のように振る舞うポインターとして使えます。ゆっくり転がすと精密に動き、速く回すと画面の端から端まで移動し（`acceleration`）、カーソルはカクカクと飛ばずに、滑るように止まります（`glideMs`）。トラックボールのクリックはマウスのクリックとして扱われるので、タッチ向けに作ったシーンもそのまま使えます。I2C キーボードはデスクトップのキーボードと同じようにキーを送ります。キーボードにバックライトがある場合（`hasBacklight`）は、ゲームのコードから `SetBacklight()` で設定できます。

追加されるすべてのコンポーネント、公開されるすべてのプロパティ、そして変更履歴は [deki-input リファレンス](https://dekiengine.github.io/deki-input/ja/)にあります。
