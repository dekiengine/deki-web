---
title: "deki-http"
card: "デスクトップビルドで URL を一行で取得。"
slug: "http"
category: "data"
summary: "エディターとデスクトップのビルド向けの HTTP クライアント。1 回の呼び出しで URL を取得し、WinHTTP または curl を使います。組み込みボードは独自のネットワークスタックを使います。"
repo: "https://github.com/dekiengine/deki-http"
cover: "/img/packages/http.png"
---
ネットワークが必要なパッケージのために、1 回の呼び出しで URL を取得します。`DekiHttp::FetchUrl(url)` は応答を返し、取得に失敗した場合は空の文字列を返します。エディターとデスクトップのビルド向けで、WinHTTP または curl を使います。組み込みボードは独自のネットワークスタックを使います。

追加されるすべてのコンポーネント、公開されるすべてのプロパティ、そして変更履歴は [deki-http リファレンス](https://dekiengine.github.io/deki-http/ja/)にあります。
