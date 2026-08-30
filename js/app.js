import { SITES } from "./data/sites.js";
import { startWatching } from "./geolocation.js";
import { loadProgress, markUnlocked, markStamped, getSiteState } from "./stamp.js";
import { evaluatePosition } from "./unlock.js";
import { renderCards } from "./render.js";
import { resizeImageToDataUrl } from "./camera.js";
import { speak } from "./tts.js";
import * as radar from "./radar.js";
import { launchConfetti } from "./confetti.js";
import { drawCertificate, shareOrDownloadDataUrl } from "./certificate.js";

const MODE_LABELS = { test: "부산 테스트", gyeongju: "경주 실전" };

const cardGrid = document.getElementById("card-grid");
const popup = document.getElementById("unlock-popup");
const popupTitle = document.getElementById("popup-title");
const popupDirection = document.getElementById("popup-direction");
const popupQuest = document.getElementById("popup-quest");
const popupClose = document.getElementById("popup-close");
const tabButtons = document.querySelectorAll(".mode-tab");
const photoPopup = document.getElementById("photo-popup");
const photoPopupTitle = document.getElementById("photo-popup-title");
const photoPopupImg = document.getElementById("photo-popup-img");
const photoPopupClose = document.getElementById("photo-popup-close");
const completionBanner = document.getElementById("completion-banner");
const completionCertBtn = document.getElementById("completion-cert-btn");
const certPopup = document.getElementById("certificate-popup");
const certNameInput = document.getElementById("cert-name-input");
const certPreviewImg = document.getElementById("cert-preview-img");
const certSaveBtn = document.getElementById("cert-save-btn");
const certCloseBtn = document.getElementById("cert-close-btn");
const certDrawCanvas = document.createElement("canvas");
let lastCertDataUrl = "";

let mode = "test";
let progress = loadProgress(mode);
let popupQueue = [];

const handlers = {
  onManualUnlock(site) {
    progress = markUnlocked(mode, progress, site.id);
    enqueuePopup(site);
    refresh();
  },
  async onPhotoSelected(site, file) {
    const dataUrl = await resizeImageToDataUrl(file);
    progress = markStamped(mode, progress, site.id, dataUrl);
    refresh();
    checkCompletion();
  },
  onPlayTts(site) {
    const lines = site.summary3Lines || site.blurb || [];
    speak(`${site.name}. ${lines.join(" ")}`);
  },
  onViewRealPhoto(site) {
    photoPopupTitle.textContent = site.name;
    photoPopupImg.src = site.referencePhoto;
    photoPopupImg.alt = `${site.name} 실제 사진`;
    photoPopup.classList.remove("hidden");
  },
};

photoPopupClose.addEventListener("click", () => {
  photoPopup.classList.add("hidden");
});

function refresh() {
  renderCards(cardGrid, mode, SITES[mode], progress, handlers);
}

function isModeComplete() {
  return SITES[mode].every((site) => getSiteState(progress, site.id).stamped);
}

function certifiedFlagKey() {
  return `treasure_certified_${mode}`;
}

async function openCertificate() {
  const savedName = localStorage.getItem("treasure_cert_name") || "";
  certNameInput.value = savedName;
  await redrawCertificate();
  certPopup.classList.remove("hidden");
}

async function redrawCertificate() {
  const photoDataUrls = SITES[mode]
    .map((site) => getSiteState(progress, site.id).photoDataUrl)
    .filter(Boolean);

  await drawCertificate(certDrawCanvas, {
    name: certNameInput.value.trim(),
    modeName: MODE_LABELS[mode],
    siteCount: SITES[mode].length,
    date: new Date().toLocaleDateString("ko-KR", { year: "numeric", month: "long", day: "numeric" }),
    photoDataUrls,
  });

  lastCertDataUrl = certDrawCanvas.toDataURL("image/png");
  certPreviewImg.src = lastCertDataUrl;
}

function checkCompletion() {
  const complete = isModeComplete();
  completionBanner.classList.toggle("hidden", !complete);

  if (complete && !localStorage.getItem(certifiedFlagKey())) {
    localStorage.setItem(certifiedFlagKey(), "1");
    launchConfetti();
    openCertificate();
  }
}

certNameInput.addEventListener("input", () => {
  localStorage.setItem("treasure_cert_name", certNameInput.value.trim());
  redrawCertificate();
});

completionCertBtn.addEventListener("click", () => openCertificate());

certSaveBtn.addEventListener("click", () => {
  if (lastCertDataUrl) {
    shareOrDownloadDataUrl(lastCertDataUrl, `보물찾기_수료증_${mode}.png`);
  }
});

certCloseBtn.addEventListener("click", () => {
  certPopup.classList.add("hidden");
});

function enqueuePopup(site) {
  popupQueue.push(site);
  if (popup.classList.contains("hidden")) {
    showNextPopup();
  }
}

function showNextPopup() {
  const site = popupQueue.shift();
  if (!site) {
    popup.classList.add("hidden");
    return;
  }
  popupTitle.textContent = site.name;
  popupDirection.textContent = site.directionHint;
  popupQuest.textContent = `🎯 ${site.quest}`;
  popup.classList.remove("hidden");
}

popupClose.addEventListener("click", showNextPopup);

function switchMode(newMode) {
  mode = newMode;
  progress = loadProgress(mode);
  popupQueue = [];
  popup.classList.add("hidden");
  photoPopup.classList.add("hidden");
  certPopup.classList.add("hidden");
  tabButtons.forEach((btn) => {
    const isActive = btn.dataset.mode === mode;
    btn.classList.toggle("is-active", isActive);
    btn.setAttribute("aria-selected", String(isActive));
  });
  radar.showGpsWaiting();
  refresh();
  checkCompletion();
}

tabButtons.forEach((btn) => {
  btn.addEventListener("click", () => switchMode(btn.dataset.mode));
});

function onPosition(lat, lng) {
  const sites = SITES[mode];
  const { newlyUnlocked, nearest } = evaluatePosition(mode, sites, progress, lat, lng);

  for (const site of newlyUnlocked) {
    enqueuePopup(site);
  }

  if (nearest) {
    radar.updateRadar(nearest.site.name, nearest.distanceM);
  } else {
    radar.showAllUnlocked();
  }

  if (newlyUnlocked.length > 0) {
    refresh();
  }
}

function onGeoError() {
  radar.showGpsError("위치 정보를 가져올 수 없습니다.");
}

function registerServiceWorker() {
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("./sw.js").catch(() => {
      /* 오프라인 캐싱 실패는 치명적이지 않으므로 무시 */
    });
  }
}

switchMode(mode);
startWatching(onPosition, onGeoError);
registerServiceWorker();
