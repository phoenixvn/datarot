# DATAROT

Tarot, tử vi, bản đồ sao, bầu trời AR và xin xăm — trong một web app 3D chạy hoàn toàn trên thiết bị.
*Tarot, horoscope, natal chart, an AR star map and fortune sticks in one 3D web app that runs entirely on the device.*

## Có gì bên trong · What is inside

- **Tarot 3D** — xào bài, xòe 78 lá, lướt để chọn, lật từng lá trên bàn bài. Bảy kiểu trải (lá bài hôm nay, Có/Không,
  ba lá, tình yêu, sự nghiệp, Thập tự Celtic, vòng hoàng đạo). Cả 78 lá được **vẽ thủ tục bằng Canvas** (không dùng ảnh),
  phủ shader nhũ vàng và "cổng sao" thị sai. Mỗi lá lật lên, chòm sao hay hành tinh tương ứng sáng lên trên bầu trời thật.
- **Tử vi** — tính từ vị trí thật của Mặt Trăng, sao Kim, sao Hỏa (astronomy-engine), kèm pha trăng và hành tinh nghịch hành.
- **Bản đồ sao** — cung Mọc, Thiên Đỉnh, nhà Placidus/Whole-sign, góc chiếu; kèm âm lịch Việt, can chi, con giáp, nạp âm.
- **Bầu trời** — ~5000 sao thật, 88 chòm sao tên tiếng Việt, Dải Ngân Hà, hành tinh; chế độ **AR**: giơ điện thoại lên trời
  (con quay hồi chuyển + camera).
- **Xin xăm** — lắc ống xăm (nút bấm, kéo, hoặc lắc điện thoại), nhận một trong 32 quẻ thơ thất ngôn.
- **AR đặt bàn bài** — trên thiết bị hỗ trợ WebXR (Chrome Android), đặt bàn trải bài lên mặt bàn thật.

Song ngữ Việt / Anh. Không backend, không API key, không gọi mạng lúc chạy.

## Chạy · Run

```bash
npm install
npm run dev        # http://localhost:5173
npm test           # vitest: thiên văn, âm lịch, nội dung
npm run build      # bản tĩnh trong dist/ — host ở đâu cũng được
```

AR cần HTTPS (hoặc localhost) và phải mở trên điện thoại.

## Công nghệ · Stack

Vite · TypeScript · Preact + signals · three.js (WebGL, GLSL shader, WebXR) · astronomy-engine.
Kiến trúc và quy ước: xem `CLAUDE.md` và `src/engine/api.ts`.

## Ghi nhận · Credits

Dữ liệu sao và chòm sao từ [d3-celestial](https://github.com/ofrohn/d3-celestial) (BSD-3-Clause, © Olaf Frohn).
Phông chữ Cormorant Garamond, Cinzel, Be Vietnam Pro (SIL OFL). Thuật toán âm lịch Việt theo Hồ Ngọc Đức.

Ứng dụng dành cho chiêm nghiệm và giải trí, không thay cho lời khuyên chuyên môn.
