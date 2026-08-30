const CANVAS_W = 1200;
const CANVAS_H = 800;
const GRID_X = 100;
const GRID_Y = 210;
const GRID_W = CANVAS_W - GRID_X * 2;
const GRID_H = 300;
const GRID_GAP = 14;

function roundedRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

function drawCoverImage(ctx, img, x, y, w, h) {
  const imgRatio = img.width / img.height;
  const boxRatio = w / h;
  let sx, sy, sw, sh;
  if (imgRatio > boxRatio) {
    sh = img.height;
    sw = sh * boxRatio;
    sy = 0;
    sx = (img.width - sw) / 2;
  } else {
    sw = img.width;
    sh = sw / boxRatio;
    sx = 0;
    sy = (img.height - sh) / 2;
  }
  ctx.drawImage(img, sx, sy, sw, sh, x, y, w, h);
}

async function drawPhotoGrid(ctx, photoDataUrls) {
  if (photoDataUrls.length === 0) return;

  const images = await Promise.all(photoDataUrls.map((src) => loadImage(src).catch(() => null)));
  const valid = images.filter(Boolean);
  if (valid.length === 0) return;

  const cols = valid.length <= 3 ? valid.length : 4;
  const rows = Math.ceil(valid.length / cols);
  const cellW = (GRID_W - GRID_GAP * (cols - 1)) / cols;
  const cellH = Math.min(cellW * 0.75, (GRID_H - GRID_GAP * (rows - 1)) / rows);
  const gridActualH = cellH * rows + GRID_GAP * (rows - 1);
  const startY = GRID_Y + (GRID_H - gridActualH) / 2;

  valid.forEach((img, i) => {
    const col = i % cols;
    const row = Math.floor(i / cols);
    const rowCount = row === rows - 1 ? valid.length - cols * (rows - 1) : cols;
    const rowW = cellW * rowCount + GRID_GAP * (rowCount - 1);
    const rowStartX = GRID_X + (GRID_W - rowW) / 2;
    const x = rowStartX + col * (cellW + GRID_GAP);
    const y = startY + row * (cellH + GRID_GAP);

    ctx.save();
    roundedRect(ctx, x, y, cellW, cellH, 10);
    ctx.clip();
    drawCoverImage(ctx, img, x, y, cellW, cellH);
    ctx.restore();

    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 4;
    roundedRect(ctx, x, y, cellW, cellH, 10);
    ctx.stroke();
  });
}

export async function drawCertificate(canvas, { name, modeName, siteCount, date, photoDataUrls = [] }) {
  if (document.fonts && document.fonts.ready) {
    await document.fonts.ready;
  }

  canvas.width = CANVAS_W;
  canvas.height = CANVAS_H;
  const ctx = canvas.getContext("2d");

  const bg = ctx.createLinearGradient(0, 0, CANVAS_W, CANVAS_H);
  bg.addColorStop(0, "#bfe9ff");
  bg.addColorStop(0.5, "#e3d4ff");
  bg.addColorStop(1, "#ffd3ea");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

  ctx.fillStyle = "#fffdf6";
  roundedRect(ctx, 40, 40, CANVAS_W - 80, CANVAS_H - 80, 32);
  ctx.fill();

  ctx.strokeStyle = "#ff9d3d";
  ctx.lineWidth = 8;
  ctx.setLineDash([18, 14]);
  roundedRect(ctx, 70, 70, CANVAS_W - 140, CANVAS_H - 140, 24);
  ctx.stroke();
  ctx.setLineDash([]);

  ctx.textAlign = "center";

  ctx.font = "48px Jua, sans-serif";
  ctx.fillStyle = "#ff4f9a";
  ctx.fillText("🏆 보물찾기 완주 수료증 🏆", CANVAS_W / 2, 130);

  ctx.font = "24px Jua, sans-serif";
  ctx.fillStyle = "#8a5cff";
  ctx.fillText(modeName, CANVAS_W / 2, 168);

  await drawPhotoGrid(ctx, photoDataUrls);

  ctx.font = "38px Jua, sans-serif";
  ctx.fillStyle = "#4a3b78";
  ctx.fillText(`${name || "이름 없음"}`, CANVAS_W / 2, GRID_Y + GRID_H + 55);

  ctx.font = "24px 'Gowun Dodum', sans-serif";
  ctx.fillStyle = "#4a3b78";
  ctx.fillText(
    `위 어린이는 보물 ${siteCount}곳을 모두 찾아냈음을 증명합니다.`,
    CANVAS_W / 2,
    GRID_Y + GRID_H + 95
  );

  ctx.font = "20px 'Gowun Dodum', sans-serif";
  ctx.fillStyle = "#7a6fa0";
  ctx.fillText(date, CANVAS_W / 2, GRID_Y + GRID_H + 145);

  ctx.font = "22px Jua, sans-serif";
  ctx.fillStyle = "#ff9d3d";
  ctx.fillText("경주 보물탐지기 발급", CANVAS_W / 2, GRID_Y + GRID_H + 180);
}

function dataUrlToBlob(dataUrl) {
  const [header, base64] = dataUrl.split(",");
  const mime = header.match(/:(.*?);/)[1];
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new Blob([bytes], { type: mime });
}

export async function downloadCanvasAsImage(canvas, filename) {
  // toDataURL은 동기 호출이라, 버튼 클릭의 사용자 제스처가 살아있는 상태에서
  // navigator.share를 호출할 수 있다. canvas.toBlob(비동기)로 감싸면 그 사이에
  // 제스처가 끊겨 iOS 등에서 공유 시트가 조용히 실패하고 아무것도 저장되지 않는다.
  const blob = dataUrlToBlob(canvas.toDataURL("image/png"));
  const file = new File([blob], filename, { type: "image/png" });

  if (navigator.canShare && navigator.canShare({ files: [file] })) {
    try {
      await navigator.share({ files: [file], title: filename });
      return;
    } catch {
      /* 공유 취소/실패 시 아래 다운로드 방식으로 대체 */
    }
  }

  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}
