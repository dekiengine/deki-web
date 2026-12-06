---
title: "deki-http"
card: "데스크톱 빌드에서 한 번의 호출로 URL 가져오기."
slug: "http"
category: "data"
summary: "에디터와 데스크톱 빌드용 HTTP 클라이언트. 한 번의 호출로 URL을 가져오며 WinHTTP 또는 curl을 씁니다. 임베디드 보드는 자체 네트워크 스택을 사용합니다."
repo: "https://github.com/dekiengine/deki-http"
cover: "/img/packages/http.png"
---
네트워크가 필요한 패키지를 위해 한 번의 호출로 URL을 가져옵니다. `DekiHttp::FetchUrl(url)`은 응답을 돌려주고, 가져오기에 실패하면 빈 문자열을 돌려줍니다. 에디터와 데스크톱 빌드용이며 WinHTTP 또는 curl을 씁니다. 임베디드 보드는 자체 네트워크 스택을 사용합니다.

추가되는 모든 컴포넌트와 노출되는 모든 프로퍼티, 그리고 변경 로그는 [deki-http 레퍼런스](https://dekiengine.github.io/deki-http/ko/)에 있습니다.
