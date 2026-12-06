---
title: "deki-audio"
card: "ゲームに効果音と音楽を。パソコンでもデバイスでも。"
slug: "audio"
category: "peripheral"
summary: "効果音と音楽。.wav、.ogg、.mp3 を読み込み、いくつも同時に鳴らし、パソコン、携帯機、スピーカー付きのボードで聞けます。"
repo: "https://github.com/dekiengine/deki-audio"
depends:
  - deki-i2s
chip: "MAX98357"
bus: "I²S"
cover: "/img/packages/audio.png"
---
`.wav`、`.ogg`、`.mp3` ファイルをプロジェクトに入れると Audio アセットになり、ビルドのたびにターゲットごとに変換されます。パソコンにはそのまま、ボードにはスピーカーのレートで小さくして渡し、長い音楽はメモリに載せずにストレージからストリーミングします。**Audio Player** コンポーネントが音量、ピッチ、ループ、Play On Start 付きで再生し、Spatial の音は **Audio Receiver** から離れるほど小さくなります。ミキサーがいくつもの音を同時に鳴らし、ゲームのコードからは `DekiAudio::PlayOnce` を呼べます。

0.50 からは、エディターの Play ビューとパソコン（`deki-sdl3-integration`）、Anbernic RG40XX H、Tactility デバイス（デバイスの音量で）、I&sup2;S の MAX98357 アンプ付きボードで音が鳴ります。

追加されるすべてのコンポーネント、公開されるすべてのプロパティ、そして変更履歴は [deki-audio リファレンス](https://dekiengine.github.io/deki-audio/ja/)にあります。
