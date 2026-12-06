---
title: "Deki Engine"
card: "小さなデバイスとデスクトップのための、ひとつのエンジンとエディター。"
category: "Engine"
summary: "ひとつのエンジンとそのエディター。小さなデバイスとデスクトップ向けに、ゲームもアプリも、それ以外も作れます。無料のオープンソースです。"
lede: "小さなデバイス向けに、ゲームもアプリも、それ以外も作れます。エディターでシーンを配置し、C++ でコンポーネントを書き、再生して、デバイスに送るだけです。"
download_label: "{os} 版をダウンロード"
meta: "バージョン {version} · 無料のオープンソース (Apache 2.0)"
all_downloads: "すべてのダウンロード"
getting_started: "はじめに"
first_game: "最初のゲームを作る"
first_app: "最初のアプリを作る"
source: "ソースコード"
ai: "AI エージェント"
windows_note: "好きな場所に展開して `DekiEditor` を実行します。コンパイラーが含まれているので、ほかにインストールするものはありません。Windows で SmartScreen の警告が出たら、**詳細情報**、**実行** の順に押してください。ビルドはまだコード署名されていません。"
shot_alt: "デモプロジェクトを開いた Deki エディター"
cta_title: "作り始める"
aliases: ["editor"]
makes_title: "ゲームも、アプリも、それ以外も"
makes:
  - title: "ゲーム"
    text: "スプライト、Tiled マップ、物理、パーティクル、ステートマシン、3D。この農場は T-Deck で毎秒 60 フレームで動きます。"
    image: "/img/news/farm-tdeck.png"
    alt: "エンジンが描いた農場ゲーム"
  - title: "アプリとインターフェース"
    text: "ボタン、リスト、スライダー、好きなフォントのテキスト。その裏には Wi-Fi、BLE、GPS、LoRa。ダッシュボードにも、バッジにも、ツールにもなります。"
    image: "/img/news/widgets-tdeck.png"
    alt: "ボタン、ピッカー、テキストのある画面"
  - title: "それ以外のものも"
    text: "レンダラーも含めて、すべての部品がパッケージです。レンダラーを外せば、Deki は画面のないサービスのための小さなコアになります。"
    image: "/img/engine/core-and-packages.png"
    alt: "周りにパッケージが並ぶエンジンのコア"
examples_title: "Deki で作ったもの"
examples:
  - title: "Tiny Farm"
    text: "最初のガイドで作るゲーム。カブを植え、ぐらぐらの塔にして運び、納屋で売ります。"
    image: "/img/news/farm-web.png"
    alt: "納屋のそばの農場にいる女の子"
    url: "/play/farm/"
    link: "遊ぶ"
  - title: "タイマー"
    text: "2 つ目のガイドで作るアプリ。ダイヤル、スライダー、ボタンのあるカウントダウンです。"
    image: "/img/news/first-app.png"
    alt: "ダイヤル、スライダー、停止ボタンのあるカウントダウンタイマー"
    url: "docs:guide-first-app.html"
    link: "ガイドを読む"
  - title: "ウィジェット"
    text: "ボタン、ピッカー、ダイアログ、文字入力、チャート。どれもシーンに置くコンポーネントです。"
    image: "/img/news/widgets-pickers.png"
    alt: "ステッパー、ドロップダウン、日付ピッカーのある画面"
    url: "blog/deki-0-22-widgets/"
    link: "記事を読む"
  - title: "物理"
    text: "箱は積み上がり、ロープは揺れ、ドアは蝶番で回ります。どのマシンでも同じように動きます。"
    image: "/img/news/physics.webp"
    alt: "坂に落ちる図形、ロープ、積まれた箱"
    url: "docs:guide-physics.html"
    link: "ガイドを読む"
features:
  - title: "見たままがデバイスに描かれる"
    text: "スプライト、テキスト、パーティクル、タイルマップをシーンに配置します。再生モードはデバイスと同じレンダラーを実際の画面サイズで使うので、驚きがありません。"
    image: "/img/editor-sceneview.png"
    alt: "メニューを表示したシーンビュー"
  - title: "コードにインスペクターが付いてくる"
    text: "フィールドに `DEKI_EXPORT` を付けると、スライダーやカラーピッカー、アセットピッカーなど適切な形でインスペクターに表示されます。登録は不要です。"
    image: "/img/editor-inspector.png"
    alt: "コンポーネントのフィールドを表示したインスペクター"
  - title: "実行中にコードを変更"
    text: "コードを保存してエディターに戻ると、シーンを実行したままビルドと再読み込みが行われます。"
    image: "/img/news/live-tweak.png"
    alt: "エディターで実行中のゲーム"
  - title: "ボタンひとつでデバイスへ"
    text: "デバイスを選んで **ビルドして書き込み** を押すと、ビルドパネルがアプリやゲームをコンパイルして送ります。"
    image: "/img/editor-build.png"
    alt: "デバイスを選んだビルドパネル"
  - title: "1 つのプロジェクトをどの画面にも"
    text: "各デバイスは自身の解像度で描画し、ワールドをどれだけ映すかはカメラが決めます。"
    image: "/img/news/any-screen.png"
    alt: "4 種類の画面で動く同じゲーム"
  - title: "小さなチップでも速い"
    text: "すべてソフトウェアで、画面そのもののカラーフォーマットで描画します。画面の大部分が動かないときは、変わった部分だけを描いて送ります。"
    image: "/img/engine/frames.png"
    alt: "エンジンが 320 x 240 でレンダリングした 3 枚のフレーム"
---

## 動く場所

プラットフォームもパッケージなので、ひとつのプロジェクトをこのすべてに向けてビルドできます。

| プラットフォーム | 概要 |
| --- | --- |
| ESP32 | ファミリー全体に対応し、ESP-IDF でビルドします。エディターがファームウェアをビルドして書き込みます。実機で動かしたのは今のところ ESP32-S3 です。 |
| Tactility | プロジェクトはファームウェアではなく、Tactility OS の中のアプリとして動きます。試験的です。 |
| Miyoo Mini | Linux の携帯機です。エディターがゲームをビルドして SD カードにインストールします。 |
| Anbernic RG40XX H | Linux の携帯機です。エディターがゲームをビルドして、SD カードまたは Wi-Fi 経由でインストールします。 |
| Windows、Linux、macOS | ウィンドウ、入力、ファイルは SDL3 経由です。エディターもここで動きます。 |
| Web | 同じプロジェクトを Emscripten でビルドし、ブラウザーで遊べるページにします。 |

Deki は浮動小数点を使うので、ハードウェア FPU のあるチップでいちばんよく動きます。バージョンは 0.x なので、API はリリースごとにまだ変わります。
