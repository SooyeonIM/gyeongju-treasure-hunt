const CANVAS_W = 1200;
const CANVAS_H = 800;

function roundedRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

export async function drawCertificate(canvas, { name, modeName, siteCount, date }) {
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

  ctx.font = "60px Jua, sans-serif";
  ctx.fillStyle = "#ff4f9a";
  ctx.fillText("🏆 보물찾기 완주 수료증 🏆", CANVAS_W / 2, 190);

  ctx.font = "28px Jua, sans-serif";
  ctx.fillStyle = "#8a5cff";
  ctx.fillText(modeName, CANVAS_W / 2, 240);

  ctx.font = "44px Jua, sans-serif";
  ctx.fillStyle = "#4a3b78";
  ctx.fillText(`${name || "이름 없음"}`, CANVAS_W / 2, 380);

  ctx.font = "26px 'Gowun Dodum', sans-serif";
  ctx.fillStyle = "#4a3b78";
  ctx.fillText(`위 어린이는 보물 ${siteCount}곳을 모두 찾아냈음을 증명합니다.`, CANVAS_W / 2, 450);

  ctx.font = "22px 'Gowun Dodum', sans-serif";
  ctx.fillStyle = "#7a6fa0";
  ctx.fillText(date, CANVAS_W / 2, 640);

  ctx.font = "24px Jua, sans-serif";
  ctx.fillStyle = "#ff9d3d";
  ctx.fillText("경주 보물탐지기 발급", CANVAS_W / 2, 690);

  ctx.font = "48px sans-serif";
  ctx.fillText("✨🗺️✨", CANVAS_W / 2, 320);
}

export function downloadCanvasAsImage(canvas, filename) {
  canvas.toBlob(async (blob) => {
    if (!blob) return;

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
  }, "image/png");
}
