---
title: "deki-wifi"
card: "Wi-Fi に接続して、状態を知らせます。"
slug: "wifi"
category: "bus"
summary: "Wi-Fi の抽象化。接続、切断、状態の報告を行います。具体的なバックエンドはプラットフォーム連携パッケージが提供します。"
repo: "https://github.com/dekiengine/deki-wifi"
cover: "/img/packages/wifi.png"
---
ゲームで使う Wi-Fi です。接続、切断、状態の確認、アクセスポイントのスキャンができます。このパッケージはコードから呼ぶインターフェースで、その裏側はプラットフォームのパッケージが用意します。ESP32 では ESP-IDF、デスクトップでは OS です。

追加されるすべてのコンポーネント、公開されているすべてのプロパティ、その変更履歴は [deki-wifi リファレンス](https://dekiengine.github.io/deki-wifi/ja/) にあります。
