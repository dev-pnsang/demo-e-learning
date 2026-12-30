# Bài học e-learning — Phần 2: Chuyển đổi số 2026 (demo)

Trang tĩnh, không cần build. Phải mở qua HTTP (mở thẳng file thì YouTube từ chối phát).

```bash
cd requirements/phase_51/demo-e-learning
python3 -m http.server 8080   # mở http://localhost:8080
```

## Video

Mỗi chapter là một video YouTube (`video` và `seconds` trong `assets/data.js`). Trang nối 5 video
thành một dòng thời gian, hết chapter tự phát chapter sau. Đổi video thì cập nhật cả `seconds`.

Tổng thời lượng hiện là 11:01. Kịch bản ghi 13:00: các đoạn chuyển tiếp không có trong video,
và video chapter 5 dài 30 giây (kịch bản: 60 giây).

## Câu hỏi trong clip

Mỗi clip rút ngẫu nhiên 2–3 câu từ `checkPool` của chapter (`assets/data.js`), rải đều trong clip.
Bộ câu được giữ đến khi đặt lại tiến độ. Tua qua mốc thì câu hỏi hiện khi hết clip. Đổi chapter giữa chừng thì không hỏi.

## Tài liệu tập huấn

Thẻ "Tài liệu" hiển thị `assets/doc.js`, trích tự động từ `assets/docs/tai-lieu-cds-tphcm.docx`.
Đổi file Word thì phải trích lại `doc.js`.

## Tính năng giao diện

- Ba bố cục: video lớn, song song, slide lớn (màn hình rộng). Sáng/tối.
- Phóng to slide, ghi chú theo mốc thời gian, bài ôn tập từng câu.
- "Đã xem %" chỉ tính phần phát liên tục, không tính tua.
- Phím tắt: Space, ← →, [ ], S.

## Cần bổ sung trước khi dùng thật

- Đáp án 28 câu hỏi (`answer` trong `LESSON.quiz`); chưa có thì không chấm điểm.
- Đăng nhập, lưu kết quả trên máy chủ: demo chỉ lưu trong trình duyệt.
