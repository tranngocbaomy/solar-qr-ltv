# Solar QR — Mystic Edition 3.2

## Chạy trên Windows
1. Giải nén file ZIP.
2. Mở thư mục `solar_qr_mystic_3_2`.
3. Nhấp vào thanh địa chỉ của File Explorer, gõ `cmd` rồi nhấn Enter.
4. Chạy `npm install` (chỉ cần làm lần đầu).
5. Chạy `npm start`.
6. Mở trình duyệt tại http://localhost:3000

## Âm thanh tiếng Việt
- Tab **Là gì?**: dùng 8 file MP3 tiếng Việt đã tích hợp từ bản 3.1.
- Tab **Cấu tạo** và **Đặc điểm**: đã bổ sung các bản ghi cho Trái Đất, Sao Hỏa, Sao Mộc, Sao Thổ, Sao Thiên Vương và Sao Hải Vương.
- Sáu bản ghi mới được tách tại khoảng ngắt dài tự nhiên trong từng file: phần đầu gán vào **Cấu tạo**, phần sau gán vào **Đặc điểm**.
- Sao Thủy và Sao Kim chưa có file âm thanh mới cho hai tab này nên website tiếp tục dùng cơ chế ElevenLabs/giọng đọc dự phòng.
- Phần tô sáng lời đọc vẫn là ước lượng theo tiến trình âm thanh, không phải đồng bộ từng từ dựa trên dấu thời gian.

## ElevenLabs (không bắt buộc)
Có thể điền API key và Voice ID vào `.env` để tạo giọng đọc cho các phần chưa có MP3. Không chia sẻ công khai file `.env` nếu trong đó có API key.

## Lưu ý
`localhost` chỉ truy cập được trên máy đang chạy server. Muốn người khác quét QR truy cập, cần triển khai website lên hosting công khai.


## Solar QR 3.3 – English narration

English narration files have been added for all eight planets and separated into
three sections: What is it?, Composition, and Characteristics. The website selects
the matching English MP3 when English is active. Existing Vietnamese narration
files and the original interface are retained.

The original English recordings were single continuous files. Section boundaries
were placed at the long natural pauses closest to the expected section lengths
based on the website's English transcript. Please review the audio transitions
when testing; the source recordings did not include explicit section markers.


## Solar QR 3.4 – English fact-chip translation

The compact planet summary cards now translate both labels and values into English
when English is selected. Vietnamese narration for Mercury and Venus in the
Composition and Characteristics tabs has not been supplied yet; those sections
continue to use the existing device voice until their MP3 recordings are added.


## Solar QR 3.5 – Vietnamese Mercury and Venus narration

Added Vietnamese Composition and Characteristics narration for Mercury and Venus.
Each supplied recording contained two spoken sections; the audio was separated at
the prominent natural pause near the midpoint. The first section is assigned to
Composition and the second to Characteristics, following the upload/request order.
