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
좌표는 명칭 기반 지도 검색과 역지오코딩으로 교차 검증했지만 여전히 대략적인 위치이니,
실제로 GPS 오작동(엉뚱한 곳에서 해금됨/안 됨)이 발견되면 알려주시면 좌표를 다시 점검하겠습니다.

## 실제 사진 보기

스탬프를 찍은 뒤 카드에 "🖼️ 실제 사진 보기" 버튼이 뜨는 장소는, 버스 반대쪽 창가라 놓쳤거나
대충 아무 사진이나 인증했을 때 실제 모습을 확인할 수 있도록 위키미디어 공용(Wikimedia Commons)의
자유 이용 라이선스 사진을 `photos/` 폴더에 넣어뒀고, 사직야구장·사직실내수영장은 직접 찍은
사진으로 교체했습니다. 황룡원은 아직 적당한 사진이 없어 버튼이 뜨지 않습니다 — 사진을
`photos/`에 추가하고 해당 장소의 `referencePhoto` 필드를 채우면 버튼이 나타납니다.
위키미디어 공용 사진의 저작자·라이선스 상세는
위키미디어 공용 파일 설명 페이지에서 확인할 수 있습니다.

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
