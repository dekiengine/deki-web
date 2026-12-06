---
title: "deki-spi"
card: "画面、SD カード、無線でひとつの SPI バスを共有。"
slug: "spi"
category: "bus"
summary: "SPI バスとその上のデバイス。起動ステップでバスを一度だけ開始し、ディスプレイ、SD カード、無線がそれを共有します。"
repo: "https://github.com/dekiengine/deki-spi"
bus: "SPI"
cover: "/img/packages/spi.png"
---
バスとその上のデバイスで `IDekiSPI` を実装します。`SPIBusComponent` はピンからバスを 1 本開始する起動ステップで、その上のデバイスはそれぞれ自分のチップセレクト、クロック、モードでそのバスを共有します。デバイスは書き込みより遅いクロックで読み込むことができ、1 本のピンで双方向にデータを流す 3 線式のバスも使えます。バックエンドはプラットフォームパッケージが提供し、ESP32 では `deki-esp32-integration` です。

追加されるすべてのコンポーネント、公開されるすべてのプロパティ、そして変更履歴は [deki-spi リファレンス](https://dekiengine.github.io/deki-spi/ja/)にあります。
