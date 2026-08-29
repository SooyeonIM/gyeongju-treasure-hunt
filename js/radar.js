const MAX_TRACK_DISTANCE_M = 2000;
const MIN_SPEED_S = 0.8;
const MAX_SPEED_S = 4;

const radarEl = document.getElementById("radar");
const statusEl = document.getElementById("radar-status");
const distanceEl = document.getElementById("distance-text");

export function showGpsWaiting() {
  statusEl.textContent = "GPS 신호를 찾는 중...";
  distanceEl.textContent = "보물까지 거리 확인 중...";
}

export function showGpsError(message) {
  statusEl.textContent = message;
  distanceEl.textContent = "수동 인증 버튼을 이용해 주세요.";
}

export function showAllUnlocked() {
  statusEl.textContent = "이 모드의 보물을 모두 찾았습니다!";
  distanceEl.textContent = "🎉 완주 축하합니다 🎉";
  radarEl.style.setProperty("--radar-color", "#ffb703");
  radarEl.style.setProperty("--radar-speed", "6s");
}

export function updateRadar(nearestSiteName, distanceM) {
  statusEl.textContent = `가장 가까운 보물: ${nearestSiteName}`;
  distanceEl.textContent = `보물까지 ${Math.round(distanceM)}m`;

  const ratio = Math.min(1, distanceM / MAX_TRACK_DISTANCE_M);
  const speed = MIN_SPEED_S + ratio * (MAX_SPEED_S - MIN_SPEED_S);
  radarEl.style.setProperty("--radar-speed", `${speed}s`);

  const color = distanceM <= 200 ? "#ff4d4d" : distanceM <= 600 ? "#ffb703" : "#06d6a0";
  radarEl.style.setProperty("--radar-color", color);
}
