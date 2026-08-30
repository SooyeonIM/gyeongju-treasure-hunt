// 장소 데이터 (테스트/실전 모드).
// 경주 실전 모드의 순서/방향은 기사님용 노선표를, 설명은 학생 설명 카드(차창 방송 대본)를
// 간단히 참고해 작성했습니다 — 방송 대본은 추후 수정 예정이므로 세부 문구는 초안입니다.
// 경주월드(출발)와 황남빵(도착)은 하차/게임 대상이 아니라 목록에서 제외했습니다.
// referencePhoto가 있는 장소는 스탬프 완료 후 "실제 사진 보기" 버튼이 뜬다.
// (버스 반대쪽 창가라 못 봤거나, 대충 아무 사진이나 인증한 경우 실제 모습을 보여주기 위함)
// 사진은 대부분 위키미디어 공용(Wikimedia Commons)의 자유 이용 라이선스 이미지이고,
// 사직야구장·사직실내수영장·황룡원은 직접 촬영한 사진으로 교체했다.
export const SITES = {
  test: [
    {
      id: "sajik-baseball",
      name: "사직야구장",
      lat: 35.1940,
      lng: 129.0615,
      unlockRadiusM: 200,
      referencePhoto: "photos/sajik-baseball.jpg",
      directionHint: "왼쪽! 거대한 야구장 전광판과 조명탑을 찾아라",
      quest: "야구장 조명탑을 배경으로 인증샷을 찍어보자.",
      summary3Lines: [
        "부산을 연고로 하는 프로야구팀의 홈구장이다.",
        "거대한 조명탑과 전광판이 멀리서도 눈에 띈다.",
        "경기가 있는 날이면 함성 소리가 동네 곳곳까지 들린다.",
      ],
    },
    {
      id: "sajik-swimming",
      name: "사직실내수영장",
      lat: 35.1928983,
      lng: 129.0644018,
      unlockRadiusM: 200,
      referencePhoto: "photos/sajik-swimming.jpg",
      directionHint: "오른쪽! 파란색 지붕의 수영장 건물을 찾아라",
      quest: "파란 지붕이 잘 보이는 각도에서 인증샷을 찍어보자.",
      summary3Lines: [
        "부산 사직종합운동장 옆에 있는 실내 수영 시설이다.",
        "파란색 지붕이 멀리서도 한눈에 들어온다.",
        "각종 수영 대회와 시민 강습이 열리는 곳이다.",
      ],
    },
  ],
  gyeongju: [
    {
      id: "hwangnyongwon",
      name: "황룡원",
      lat: 35.8367794,
      lng: 129.2898763,
      unlockRadiusM: 200,
      referencePhoto: "photos/hwangnyongwon.jpg",
      directionHint: "왼쪽! 탑처럼 생긴 뾰족한 건물을 찾아라",
      quest: "한옥 지붕이 겹겹이 보이는 각도로 인증샷을 찍어보자.",
      summary3Lines: [
        "보문관광단지에 있는 웅장한 한옥 건물이다.",
        "신라 시대 황룡사 9층 목탑을 본떠 새로 지었다.",
        "진짜 탑은 남아있지 않지만 옛 모습을 상상해 다시 만들었다.",
      ],
    },
    {
      id: "gyeongju-tower",
      name: "엑스포공원·경주타워",
      lat: 35.8314251,
      lng: 129.2892941,
      unlockRadiusM: 200,
      referencePhoto: "photos/gyeongju-tower.jpg",
      directionHint: "오른쪽! 가운데 구멍 뚫린 82m 탑을 찾아라",
      quest: "타워 전체가 나오게 인증샷을 찍어보자.",
      summary3Lines: [
        "경주엑스포공원 안에 있는 경주타워다.",
        "신라 황룡사 9층 목탑 모양을 본떠 만들었고 높이는 82m다.",
        "주변은 넓은 경주엑스포공원으로 둘러싸여 있다.",
      ],
    },
    {
      id: "donggungwon",
      name: "경주동궁원",
      lat: 35.8498532,
      lng: 129.2624385,
      unlockRadiusM: 200,
      referencePhoto: "photos/donggungwon.jpg",
      directionHint: "왼쪽! 식물원 겸 동물원 건물을 찾아라",
      quest: "유리 온실이나 꽃밭을 배경으로 인증샷을 찍어보자.",
      summary3Lines: [
        "우리나라 최초의 궁궐 정원을 오늘날 모습으로 다시 만든 곳이다.",
        "식물원 겸 동물원으로 꾸며져 있다.",
        "예쁜 꽃과 신기한 동물들을 만날 수 있다.",
      ],
    },
    {
      id: "hwangnyongsaji",
      name: "황룡사지",
      lat: 35.8370317,
      lng: 129.2326749,
      unlockRadiusM: 200,
      referencePhoto: "photos/hwangnyongsaji.jpg",
      directionHint: "왼쪽! 주춧돌만 남은 넓은 빈 터를 찾아라",
      quest: "남아 있는 주춧돌 앞에서 인증샷을 찍어보자.",
      summary3Lines: [
        "신라에서 가장 큰 절이었던 황룡사가 있던 자리다.",
        "한때 9층 목탑까지 있었지만 몽골의 침입으로 불에 타 없어졌다.",
        "지금은 커다란 주춧돌들만 넓은 터에 남아 있다.",
      ],
    },
    {
      id: "gyeongju-museum",
      name: "국립경주박물관",
      lat: 35.8289946,
      lng: 129.2279662,
      unlockRadiusM: 200,
      referencePhoto: "photos/gyeongju-museum.jpg",
      directionHint: "왼쪽! 신라 보물이 가득한 박물관 건물을 찾아라",
      quest: "성덕대왕신종(에밀레종) 앞에서 인증샷을 찍어보자.",
      summary3Lines: [
        "신라 시대 사람들이 쓰던 금관, 유리잔 등 보물이 가득한 박물관이다.",
        "마당에 있는 커다란 종은 '에밀레종'이라는 이름으로도 유명하다.",
        "신라 유물을 눈앞에서 가까이 볼 수 있는 곳이다.",
      ],
    },
    {
      id: "donggung-wolji",
      name: "동궁과 월지",
      lat: 35.8346194,
      lng: 129.2271139,
      unlockRadiusM: 200,
      referencePhoto: "photos/donggung-wolji.jpg",
      directionHint: "오른쪽! 연못이 있는 옛 별궁터를 찾아라",
      quest: "연못에 비친 건물과 함께 인증샷을 찍어보자.",
      summary3Lines: [
        "신라 왕자님이 살던 별궁과 연못이 있던 자리다.",
        "밤에 불이 켜지면 연못에 비치는 모습이 아름답기로 유명하다.",
        "옛날에는 기러기와 오리가 놀러 온다고 해서 '안압지'라고도 불렸다.",
      ],
    },
    {
      id: "cheomseongdae",
      name: "첨성대",
      lat: 35.8347040,
      lng: 129.2189849,
      unlockRadiusM: 200,
      referencePhoto: "photos/cheomseongdae.jpg",
      directionHint: "왼쪽! 병 모양의 돌탑을 찾아라",
      quest: "병 모양 돌탑이 잘 보이는 각도로 인증샷을 찍어보자.",
      summary3Lines: [
        "동양에서 가장 오래된 천문대로 알려진 병 모양 돌탑이다.",
        "신라 사람들이 이 위에 올라가 별과 달을 관찰했다고 전해진다.",
        "돌을 362개 쌓아 만들어 1년의 날짜 수와 비슷하다는 이야기도 있다.",
      ],
    },
    {
      id: "daereungwon",
      name: "대릉원",
      lat: 35.8389484,
      lng: 129.2119324,
      unlockRadiusM: 200,
      referencePhoto: "photos/daereungwon.jpg",
      directionHint: "왼쪽! 산처럼 큰 무덤들이 모여 있는 곳을 찾아라",
      quest: "커다란 고분을 배경으로 인증샷을 찍어보자.",
      summary3Lines: [
        "신라 왕과 왕비들의 무덤이 모여 있는 커다란 공원이다.",
        "'천마총'이라는 무덤에서는 하늘을 나는 말 그림이 발견됐다.",
        "산처럼 커다란 흙 언덕들이 줄지어 있는 신기한 풍경이 펼쳐진다.",
      ],
    },
  ],
};

// 사진 인증/스탬프 없이 정보만 보여주는 참고 스팟.
// afterSiteId로 지정한 장소 카드 바로 뒤에 표시된다.
export const REFERENCE_SITES = {
  gyeongju: [
    {
      id: "bunhwangsa",
      afterSiteId: "hwangnyongsaji",
      name: "분황사",
      referencePhoto: "photos/bunhwangsa.jpg",
      blurb: [
        "황룡사지 바로 옆에 있는 절이다.",
        "벽돌 모양으로 돌을 깎아 쌓은 모전석탑이 유명하다.",
        "우리나라에서 가장 오래된 석탑 중 하나로 손꼽힌다.",
      ],
    },
  ],
};
