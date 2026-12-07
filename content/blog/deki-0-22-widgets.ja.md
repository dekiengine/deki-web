---
title: "Deki 0.22: ウィジェットとメモリパネル"
card: "UI ウィジェット 16 種と、ボードのメモリをライブで。"
slug: "deki-0-22-widgets"
date: 2026-10-31T21:00:00+01:00
brands: ["lilygo"]
author: "Jai"
summary: "16 個の UI ウィジェット、ボードをその場で読むメモリパネル、自分で焼き上がるフォント、GPU で描くエディター。"
cover: "/img/news/widgets-tdeck.png"
coverAlt: "T-Deck Plus で動くデモの Widgets 画面: タブ、ボタン、ローラー、4 つの揃え方のテキスト。"
---

## 16 個の新しいウィジェット

Bar、Slider、Arc、Switch、Checkbox、LED、Spinner、Spinbox、Dropdown、List、Date Picker、Tab View、Message Box、Text Area、Keyboard、Chart。

![Pickers タブ: スピンボックス、ドロップダウン、ボタン、日付ピッカー](/img/news/widgets-pickers.png)

- 見た目は、ほかのオブジェクトと同じようにパーツを選んで変えます。
- どのボードでも、どのカラーフォーマットでも同じ見た目です。
- Tab と矢印キーで移動できます。T-Deck ではトラックボールで。
- ビルドに入るのは、ゲームが使うウィジェットだけです。

![Pickers タブの上に「Leave the level?」と尋ねるメッセージボックス](/img/news/widgets-dialog.png)

ガイド: [UI ウィジェット](https://dekiengine.github.io/docs/ja/guide-ui-widgets.html)、[LVGL から来た人へ](https://dekiengine.github.io/docs/ja/guide-coming-from-lvgl.html)。

## メモリパネル

書き込む前に、シーンが各ターゲットでどれだけ RAM を使うかがわかります。USB でボードをつなぐと、実際の使用量、ピーク、どのコードが確保したかを見られます。

![T-Deck 向け Widgets シーンのメモリパネル: 内部 173 KB、外部 126 KB、大きい順にフレームバッファとフォントアトラス](/img/news/memory-panel.png)

## ほかの新機能

- **フォントは自分で焼き上がります。** サイズを入力すれば、エディターが焼き上げます。
- **エディターは OpenGL の代わりに GPU で描きます**(Direct3D 12 または Vulkan)。テキストもよりくっきり。
- **ビルドは低い優先度で動き**、空きメモリに収まる数だけジョブを走らせます。
- **円弧の焼き上げが 19 倍速く**なり、図形はピクセルの間でも縁が欠けません。
- **エディターが macOS でビルド**できるようになりました(CI)。ダウンロードはまだありません。

## デモ

UI とウィジェットは、5 つのタブを持つ 1 つの Widgets 画面になりました。

![T-Deck Plus で動くデモのメニュー: 8 つのタイル](/img/news/demo-menu-tdeck.png)

## アップデート

Package Manager か `DekiEditor --packages-update all <project>` で、すべてのパッケージを 0.22 にしてください。

0.22.1 もすでに出ています。

- **deki-2d:** ボード上でクリップが効くようになりました。これまで、どのボードでも Clip は子を切り取らずに描いていました。
- **deki-esp32-integration:** 小さな確保は内部 RAM を 16 KB 残し、そのあとは PSRAM を使います。

[変更履歴](https://github.com/dekiengine/deki-editor/blob/master/CHANGELOG.md) ·
[エディターをダウンロード](/editor/#download)
