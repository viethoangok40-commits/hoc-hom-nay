# sai số lấy mẫu
- **Mã:** sai-so-lay-mau
- **Tên khác:** sampling error; khoảng sai lệch; margin of error
- **Anh:** sampling error
- **Ngắn:** Độ lệch giữa con số đo trên mẫu và con số thật của cả lô, xảy ra vì chỉ kiểm một phần của lô; mẫu càng nhỏ thì sai số càng lớn.

## Định nghĩa
- Kiến thức thống kê cơ bản do album thêm để giải thích hành động "bảo đảm dữ liệu đủ chính xác, tin cậy" của nguyên tắc 6. Với tỉ lệ lỗi p (phần trăm) đo trên n mẫu, khoảng sai lệch 95% xấp xỉ 1,96 × √(p(100 − p)/n). Giống thăm dò ý kiến 20 người thì kết quả dao động nhiều hơn hỏi 1.000 người. Khác gì với sai số đo: sai số đo do thiết bị đo không chính xác; sai số lấy mẫu vẫn có dù thiết bị đo hoàn hảo.

## Ví dụ số
- p = 10%: n = 20 cho khoảng ±13,1 điểm; n = 100 cho khoảng ±5,9 điểm; n = 400 cho khoảng ±2,9 điểm (chạy lại bằng Python).

## Hiểu sai thường gặp
- Đếm đúng mẫu không có nghĩa là biết đúng tỉ lệ của cả lô.

## Liên quan
- {{quyết định dựa trên bằng chứng|quyet-dinh-dua-tren-bang-chung}} · {{chỉ số chính|chi-so-chinh}}

## Nguồn
- Kiến thức thống kê cơ bản (khoảng tin cậy gần đúng của một tỉ lệ), chạy lại bằng Python; gắn với
- Slide QLCL Chương 2 ảnh 16–20 (bản chép ban-hoc-cntp/ghi-chep/qlcl-chuong123-slide-phan2.md), dùng ở CNTP-Ngay30

## Cần kiểm tra
- Công thức gần đúng không dùng tốt khi mẫu nhỏ hoặc tỉ lệ lỗi rất thấp; không có trên slide.
