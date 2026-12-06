# JavaScript-Labs

Bài thực hành **Chương 4: JavaScript** – môn *Phát triển ứng dụng TMĐT* (Đại học Kinh tế TP.HCM), giảng viên TS Nguyễn Mạnh Tuấn.

## Thông tin sinh viên

| | |
|---|---|
| Họ và tên | Nguyễn Phúc Hậu |
| Mã số sinh viên | 88252020074 |
| Lớp học phần | 26C3INF50902701 |
| GitHub | https://github.com/YOUR_GITHUB_USERNAME |

## Mục tiêu

Hoàn thành ba bài Lab và xây dựng trang giới thiệu để:

- **Lab 08 – JavaScript 1: Language Foundations**: nắm cú pháp, biến, hàm, đối tượng, mảng; dùng Console để kiểm tra mã.
- **Lab 09 – JavaScript 2: DOM and Events**: chọn và thay đổi phần tử HTML, xử lý sự kiện, kiểm tra biểu mẫu.
- **Lab 10 – JavaScript 3: jQuery**: dùng bộ chọn, sự kiện, hiệu ứng, và gửi GET request xử lý bằng jqXHR.

## GitHub Pages

- Trang chủ: `https://YOUR_GITHUB_USERNAME.github.io/YOUR_REPOSITORY/JavaScript-Labs/`
- Lab 08: `.../JavaScript-Labs/Lab08/`
- Lab 09: `.../JavaScript-Labs/Lab09/`
- Lab 10: `.../JavaScript-Labs/Lab10/`

Cách xem: mở trang chủ → chọn Lab → trang danh sách Exercise có nút **Chạy bài** (mở trang chạy thật) và **Xem mã** (mở file JavaScript).

## Cấu trúc thư mục

```
JavaScript-Labs/
├── index.html            Trang chủ (thông tin cá nhân, giới thiệu, kiến thức, giỏ hàng demo)
├── css/
│   ├── style.css         Giao diện trang chủ và các trang danh sách Exercise
│   └── exercise-nav.css  Nút quay lại danh sách ở mỗi trang bài tập
├── js/main.js            Tương tác của trang chủ (menu, tab, giỏ hàng demo)
├── assets/avatar.jpg     Ảnh đại diện
├── Lab08/
│   ├── index.html        Danh sách Exercise 8.1 – 8.11 (+ 8.12 bổ sung)
│   ├── css/ images/ flags/ js/travel-data.js   Tài nguyên dùng chung của Lab 08
│   └── Exercise01/ … Exercise12/               Mỗi thư mục: index.html + js/
├── Lab09/
│   ├── index.html        Danh sách Exercise 9.1 – 9.8
│   ├── css/ images/
│   └── Exercise01/ … Exercise08/
├── Lab10/
│   ├── index.html        Danh sách Exercise 10.1 – 10.10
│   ├── css/ images/ js/jquery-3.1.1.min.js data/cities-sample.json
│   └── Exercise01/ … Exercise10/
└── README.md
```

Số thứ tự thư mục `ExerciseNN` khớp số Exercise trong đề (ví dụ `Lab09/Exercise04` là Exercise 9.4). Riêng `Lab09/Exercise06` dùng chung trang với Exercise 9.5 nhưng có mã của bước 7 (sự kiện `mouseover`).

## Ghi chú kỹ thuật

- **jQuery** được nạp từ CDN `https://code.jquery.com/jquery-3.1.1.min.js`; nếu CDN không tải được, trang tự dùng bản cục bộ `Lab10/js/jquery-3.1.1.min.js`.
- **Exercise 10.9 và 10.10** gọi web service của đề (`randyconnolly.com/.../cities.php`) bằng `https`. Nếu máy chủ không phản hồi, trang hiển thị dữ liệu mẫu trong `Lab10/data/cities-sample.json` (phần mở rộng, được ghi chú trong mã). Muốn chạy trên máy cần mở bằng một web server cục bộ (ví dụ Live Server), không mở trực tiếp bằng `file://`.
- **Exercise 10.2**: đề dùng `$('#first').html("new Title")`, nhưng `#first` là cả khối chứa textarea nên các bước sau mất tác dụng; mã dùng `#pageTitle` và giữ dòng gốc dưới dạng chú thích.
- `Lab09/css/lab09.css` được sửa lỗi thiếu dấu `;` ở lớp `.makeItGray` (làm mất hiệu ứng chuyển màu) và bổ sung thuộc tính `transition` chuẩn.
- Bootstrap 3 và Font Awesome 4 (dùng ở Lab 08 bài 8.12 và Lab 09) được nạp từ CDN jsDelivr/cdnjs.
- Exercise 8.1 dùng trang kiểm tra riêng (`<noscript>`) thay cho trang `examples.funwebdev.com/JavaScriptTest.php` của đề; liên kết đến trang gốc vẫn có trong bài.

## Ghi chú về việc dùng AI

Mình dùng Claude (Anthropic) để hỗ trợ viết mã và soạn nội dung theo đề; mình đã đọc, chạy thử và chịu trách nhiệm với toàn bộ mã nguồn đã nộp.
