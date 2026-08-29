"""레트로 보물탐지기 PWA 아이콘 생성 스크립트. 최초 1회 실행용, 배포 산출물에는 PNG만 필요."""
import math
from PIL import Image, ImageDraw


def draw_icon(size: int) -> Image.Image:
    img = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    cx = cy = size / 2
    r = size * 0.46

    # 배경 원 (레트로 그라데이션 느낌: 동심원으로 색상 단계화)
    colors = ["#2b1055", "#7597de", "#ffb703", "#fb8500"]
    steps = len(colors)
    for i, hexcol in enumerate(colors):
        ratio = 1 - i / steps
        rr = r * ratio
        d.ellipse([cx - rr, cy - rr, cx + rr, cy + rr], fill=hexcol)

    # 레이더 스윕 라인
    d.line([cx, cy, cx + r * 0.95, cy - r * 0.4], fill="#ffffff", width=max(2, size // 40))

    # 레이더 동심원 테두리
    for ratio in (0.35, 0.65, 0.95):
        rr = r * ratio
        d.ellipse([cx - rr, cy - rr, cx + rr, cy + rr], outline="#ffffff", width=max(1, size // 90))

    # 보물지도 X 마커
    x_size = r * 0.22
    lw = max(3, size // 25)
    d.line([cx - x_size, cy + r * 0.15 - x_size, cx + x_size, cy + r * 0.15 + x_size], fill="#ff4d4d", width=lw)
    d.line([cx - x_size, cy + r * 0.15 + x_size, cx + x_size, cy + r * 0.15 - x_size], fill="#ff4d4d", width=lw)

    return img


def main():
    targets = {
        "icon-192.png": 192,
        "icon-512.png": 512,
        "apple-touch-icon.png": 180,
        "maskable-512.png": 512,
    }
    for filename, size in targets.items():
        img = draw_icon(size)
        img.save(filename)
        print("saved", filename)


if __name__ == "__main__":
    main()
