import { getSiteState } from "./stamp.js";
import { REFERENCE_SITES } from "./data/sites.js";

function createHiddenPhotoInput(onFile) {
  const input = document.createElement("input");
  input.className = "photo-input";
  input.type = "file";
  input.accept = "image/*";
  input.capture = "environment";
  input.addEventListener("change", (e) => {
    const file = e.target.files && e.target.files[0];
    if (file) onFile(file);
    e.target.value = "";
  });
  return input;
}

function buildCard(site, state, handlers) {
  const card = document.createElement("article");
  const cls = state.stamped ? "is-stamped" : state.unlocked ? "is-unlocked" : "is-locked";
  card.className = `site-card ${cls}`;

  const silhouette = document.createElement("div");
  silhouette.className = "card-silhouette";
  silhouette.textContent = "?";
  card.appendChild(silhouette);

  const name = document.createElement("h3");
  name.className = "card-name";
  name.textContent = state.unlocked ? site.name : "???";
  card.appendChild(name);

  if (state.unlocked && !state.stamped) {
    const quest = document.createElement("p");
    quest.className = "card-quest";
    quest.textContent = `🎯 ${site.quest}`;
    card.appendChild(quest);
  }

  const actions = document.createElement("div");
  actions.className = "card-actions";

  if (state.stamped) {
    if (state.photoDataUrl) {
      const photoWrap = document.createElement("div");
      photoWrap.className = "card-photo";
      const img = document.createElement("img");
      img.src = state.photoDataUrl;
      img.alt = `${site.name} 인증 사진`;
      photoWrap.appendChild(img);
      card.appendChild(photoWrap);
    }

    const summary = document.createElement("ul");
    summary.className = "card-summary";
    for (const line of site.summary3Lines) {
      const li = document.createElement("li");
      li.textContent = line;
      summary.appendChild(li);
    }
    card.appendChild(summary);

    const retakeInput = createHiddenPhotoInput((file) => handlers.onPhotoSelected(site, file));
    card.appendChild(retakeInput);

    const badge = document.createElement("span");
    badge.className = "stamp-badge";
    badge.textContent = "✅ 스탬프 완료";
    card.appendChild(badge);

    const ttsBtn = document.createElement("button");
    ttsBtn.className = "btn btn-secondary";
    ttsBtn.type = "button";
    ttsBtn.textContent = "🔊 읽어주기";
    ttsBtn.addEventListener("click", () => handlers.onPlayTts(site));
    actions.appendChild(ttsBtn);

    if (site.referencePhoto) {
      const photoBtn = document.createElement("button");
      photoBtn.className = "btn btn-ghost";
      photoBtn.type = "button";
      photoBtn.textContent = "🖼️ 실제 사진 보기";
      photoBtn.addEventListener("click", () => handlers.onViewRealPhoto(site));
      actions.appendChild(photoBtn);
    }

    const retakeBtn = document.createElement("button");
    retakeBtn.className = "btn btn-ghost";
    retakeBtn.type = "button";
    retakeBtn.textContent = "🔁 다시 촬영하기";
    retakeBtn.addEventListener("click", () => {
      if (confirm("사진을 다시 촬영하시겠습니까?")) {
        retakeInput.click();
      }
    });
    actions.appendChild(retakeBtn);
  } else if (state.unlocked) {
    const photoLabel = document.createElement("label");
    photoLabel.className = "btn btn-primary";
    photoLabel.textContent = "📷 사진 인증";
    photoLabel.appendChild(createHiddenPhotoInput((file) => handlers.onPhotoSelected(site, file)));
    actions.appendChild(photoLabel);
  } else {
    const manualBtn = document.createElement("button");
    manualBtn.className = "btn btn-ghost";
    manualBtn.type = "button";
    manualBtn.textContent = "✋ 수동 인증 (GPS 오차 대비)";
    manualBtn.addEventListener("click", () => handlers.onManualUnlock(site));
    actions.appendChild(manualBtn);
  }

  card.appendChild(actions);
  return card;
}

function buildReferenceCard(ref, handlers) {
  const card = document.createElement("article");
  card.className = "site-card is-reference";

  const badge = document.createElement("span");
  badge.className = "reference-badge";
  badge.textContent = "📌 참고";
  card.appendChild(badge);

  const name = document.createElement("h3");
  name.className = "card-name";
  name.textContent = ref.name;
  card.appendChild(name);

  const summary = document.createElement("ul");
  summary.className = "card-summary";
  for (const line of ref.blurb) {
    const li = document.createElement("li");
    li.textContent = line;
    summary.appendChild(li);
  }
  card.appendChild(summary);

  const actions = document.createElement("div");
  actions.className = "card-actions";
  const ttsBtn = document.createElement("button");
  ttsBtn.className = "btn btn-secondary";
  ttsBtn.type = "button";
  ttsBtn.textContent = "🔊 읽어주기";
  ttsBtn.addEventListener("click", () => handlers.onPlayTts(ref));
  actions.appendChild(ttsBtn);

  if (ref.referencePhoto) {
    const photoBtn = document.createElement("button");
    photoBtn.className = "btn btn-ghost";
    photoBtn.type = "button";
    photoBtn.textContent = "🖼️ 실제 사진 보기";
    photoBtn.addEventListener("click", () => handlers.onViewRealPhoto(ref));
    actions.appendChild(photoBtn);
  }

  card.appendChild(actions);

  return card;
}

export function renderCards(container, mode, sites, progress, handlers) {
  container.innerHTML = "";
  const references = REFERENCE_SITES[mode] || [];

  for (const site of sites) {
    const state = getSiteState(progress, site.id);
    container.appendChild(buildCard(site, state, handlers));

    for (const ref of references.filter((r) => r.afterSiteId === site.id)) {
      container.appendChild(buildReferenceCard(ref, handlers));
    }
  }
}
