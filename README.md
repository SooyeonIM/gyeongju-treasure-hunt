# 경주 보물탐지기

현장학습용 개인 완주형 GPS 보물찾기 PWA. 빌드 도구 없는 순수 HTML/CSS/JS.

**배포 URL**: https://sooyeonim.github.io/gyeongju-treasure-hunt/
(GPS/카메라 권한이 필요하므로 스마트폰에서 위 주소로 접속 후 "홈 화면에 추가"로 설치해 사용하세요.)

## 로컬에서 실행하기

GPS/카메라 API는 `https://` 또는 `localhost`에서만 동작하므로 파일을 그냥 더블클릭해 열면
일부 기능이 제한됩니다. 로컬 서버로 열어주세요.

```
cd gyeongju-treasure-hunt
python -m http.server 8080
```

브라우저에서 `http://localhost:8080` 접속.

## 모드

- **부산 테스트**: 사직야구장/사직실내수영장 2곳으로 GPS·레이더·카메라 동작을 사전 점검.
- **경주 실전**: 실제 현장학습 8개 유적지.

두 모드의 진행 기록은 localStorage에 분리 저장되어 서로 섞이지 않습니다.

## 콘텐츠 수정

`js/data/sites.js` 한 파일에 모든 장소의 좌표/방향힌트/퀘스트/3줄설명이 들어 있습니다.
경주 8개 유적지의 좌표는 공개 지도 데이터로 조사한 대략적인 위치이며, `directionHint`의
좌/우 표현은 실제 버스 하차 위치를 아직 반영하지 못했으므로(구체적인 방향 대신 눈에 띄는
특징으로 작성) 답사 후 필요하면 문구를 수정해 쓰세요.

## GitHub Pages로 배포하기

```
cd gyeongju-treasure-hunt
git init
git add .
git commit -m "chore: initial commit"
gh repo create gyeongju-treasure-hunt --public --source=. --remote=origin --push
gh api -X PUT repos/:owner/gyeongju-treasure-hunt/pages -f "source[branch]=main" -f "source[path]=/"
```

배포 후 URL은 `https://<GitHub 사용자명>.github.io/gyeongju-treasure-hunt/` 형태입니다.
실제 배포 URL을 스마트폰에서 열어 "홈 화면에 추가"하면 PWA로 설치됩니다.

## 아이콘 재생성

`icons/gen_icons.py`는 Pillow로 간단한 레이더/보물지도 아이콘을 생성하는 1회성 스크립트입니다.
디자인을 바꾸고 싶으면 스크립트를 수정 후 `python gen_icons.py`로 다시 생성하세요.
