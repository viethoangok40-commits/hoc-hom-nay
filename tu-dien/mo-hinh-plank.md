# mô hình Plank

- **Mã:** mo-hinh-plank
- **Tên khác:** Plank's equation; phương trình Plank; công thức Plank
- **Anh:** Plank's equation
- **Ngắn:** Công thức tính gần đúng thời gian lạnh đông từ nhiệt kết tinh, khối lượng riêng, chênh lệch nhiệt độ, kích thước, hệ số truyền nhiệt bề mặt và độ dẫn nhiệt; được dùng nhiều nhất trong thực tế.
- **Công thức:** t = λρ/(θđ − θm) × [L/6 × (1/h + x/k₁) + L²/(24k₂)] (khối lập phương)

## Định nghĩa
- Giáo trình tr.285: có nhiều mô hình toán tính thời gian lạnh đông, mô hình Plank được dùng nhiều nhất. Bốn giả định: toàn bộ nước bắt đầu đông tại điểm bắt đầu lạnh đông; truyền nhiệt ổn định; hình dạng, kích thước và tỷ trọng không đổi; nhiệt dung riêng và độ dẫn nhiệt trước và sau khi đông có thể khác nhau nhưng là hằng số.
- Ký hiệu: t thời gian (s); L kích thước khối (m); h hệ số truyền nhiệt bề mặt; θđ điểm lạnh đông; θm nhiệt độ môi trường làm lạnh; λ nhiệt giải phóng khi kết tinh (J/kg); ρ khối lượng riêng; x độ dày bao gói; k₁ độ dẫn nhiệt bao gói; k₂ độ dẫn nhiệt (xem Cần kiểm tra).
- Hệ số hình dạng: lập phương 6 và 24; thanh 2 và 8; trụ 4 và 16; cầu 6 và 24.
- So sánh quen thuộc: giống tính thời gian đổ đầy một bể: lượng nước cần đổ (λρ) chia cho sức bơm (chênh lệch nhiệt độ), nhân với độ cản của đường ống (bề mặt, bao bì, khối đã đông).
- Khác gì với giản đồ sáu giai đoạn lạnh đông: giản đồ mô tả nhiệt độ tâm theo thời gian, còn Plank chỉ ước tính một con số thời gian dựa trên giả định toàn bộ nước đông ở một nhiệt độ.

## Ví dụ số
- Khối thịt 0,05 m, không bao gói, λ = 250 000 J/kg, ρ = 1 000 kg/m³, chênh lệch 30 °C, h = 25 W/(m²·K), k₂ = 1,6 W/(m·K): t ≈ 3 320 s ≈ 55 phút (giả định của album, chạy lại bằng Python).

## Hiểu sai thường gặp
- Thời gian không giảm còn đúng một nửa khi cạnh giảm một nửa: phần cản bề mặt tỉ lệ với L còn phần bên trong tỉ lệ với L², nên giảm còn chưa tới một nửa (55 xuống khoảng 25 phút).

## Liên quan
- {{nhiệt kết tinh}} · {{hệ số truyền nhiệt bề mặt}} · {{điểm lạnh đông}} · {{lạnh đông}}

## Nguồn
- Lê Văn Việt Mẫn và cs. (2011), Công nghệ chế biến thực phẩm, NXB ĐH Quốc gia TP.HCM, mục 2.1.21 Lạnh đông, tr.284–285 (docId s-2-1-21)
- Engineers Edge, Freezing Times for Food Using Plank's Equation (dẫn ASHRAE 2018 Refrigeration): https://www.engineersedge.com/heat_transfer/freezing_times_for_food_15952.htm (đọc 30/11/2026)

## Cần kiểm tra
- Công thức trong bản OCR bị nhiễu; giáo trình ghi k₂ là độ dẫn nhiệt của môi trường lạnh đông, ASHRAE ghi là độ dẫn nhiệt của thực phẩm đã đông. So sánh bể nước là của album.
