---
title: "deki-desktop-integration"
card: "Windows、Linux、macOS、ブラウザー向けにビルド。"
slug: "desktop-integration"
category: "platform"
summary: "Desktop と Web のターゲット。ゲームを Windows、Linux、macOS 用のプログラムとして、または Emscripten でブラウザーで遊べる Web ページとしてビルドします。"
repo: "https://github.com/dekiengine/deki-desktop-integration"
cover: "/img/packages/desktop-integration.png"
---
`deki-esp32-integration` のデスクトップ版です。Windows、Linux、macOS 向けに、メモリーとファイルシステムをセットアップします。ウィンドウと入力は `deki-sdl3-integration` が加えます。

0.40 からは **Web** ターゲットもあります。ビルドパネルで Web を選んで Build & Open in Browser を押すと、同じプロジェクトが Emscripten で Web ページとしてビルドされ、ブラウザーで開きます。Emscripten は最初の 1 回にエディターがインストールし（約 2 GB）、ページのファイルはどの Web サイトにも置けます。

追加されるすべてのコンポーネント、公開されるすべてのプロパティ、そして変更履歴は [deki-desktop-integration リファレンス](https://dekiengine.github.io/deki-desktop-integration/ja/)にあります。
