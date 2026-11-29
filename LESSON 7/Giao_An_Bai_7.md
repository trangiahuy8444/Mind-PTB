# KẾ HOẠCH BÀI DẠY (GIÁO ÁN 120 PHÚT)
## BÀI 7: VÒNG LẶP VÔ HẠN (WHILE), BREAK & CONTINUE
**Khóa học:** Lập trình Python Cơ Bản (`TT-C4K-PTB30`)  
**Đối tượng lớp:** 13 học sinh (10–11 bạn học lực khá yếu, 2–3 bạn giỏi)  
**Thời lượng:** 120 phút  
**Môi trường thực hành trên lớp:** **VS Code** (`bai7.py` + Terminal tích hợp, nhấn `Ctrl + C` khi cần ngắt vòng lặp vô hạn)  
**Giáo viên phụ trách:** Thầy Huy Trần  
**Học liệu đi kèm:** `LESSON 7/index.html` (TV Mode + Mô phỏng + Trắc nghiệm tương tác + Thực hành phân tầng) · Mã nguồn mẫu: `LESSON 7/bai7_vong_lap_while.py`  
**Lưu ý phạm vi lớp học:** **Bỏ hoàn toàn phần `while` lồng nhau** để cả lớp nắm thật chắc nền tảng `while` đơn, `break` và chuẩn bị cho **Bài 8: Giải quyết vấn đề + Ôn tập kiểm tra**.

---

## I. MỤC TIÊU BÀI HỌC PHÂN TẦNG (10 YẾU + 3 GIỎI)

| Tầng mục tiêu | Đối tượng | Yêu cầu cần đạt cuối buổi 7 |
| :--- | :--- | :--- |
| **Tầng Lõi (Bắt buộc)** | **100% cả lớp** (ưu tiên 10–11 bạn yếu) | 1. Phân biệt được khi nào dùng `for` (biết trước số lần) và khi nào dùng `while` (lặp theo điều kiện).<br>2. Viết đúng **3 mảnh ghép K–Đ–C** (*Khởi tạo – Điều kiện – Cập nhật*) và biết bấm **`Ctrl + C`** trên Terminal VS Code để thoát vòng lặp vô hạn.<br>3. Đọc hiểu **Sơ đồ khối (Flowchart)** của vòng lặp `while` đơn giản.<br>4. Tự viết (hoặc hoàn thiện theo khung) bài **kiểm tra nhập lại đến khi đúng** và **cộng dồn dừng khi nhập `0`** (`while True:` + `break`). |
| **Tầng Hiểu nhanh** | Cả lớp (quan sát trực quan) | Hiểu ý nghĩa lệnh **`continue`** (bỏ qua phần còn lại của lượt hiện tại, quay lên kiểm tra điều kiện) qua mô phỏng Tracer và đọc hiểu code; **không ép học sinh yếu tự code phức tạp với `continue`**. |
| **Tầng Mở rộng** | **2–3 bạn giỏi** | Tự giải các bài nâng cao: **Khóa thẻ ATM tối đa 3 lần sai**, **Đếm số chữ số (`// 10`)**, và **Game Đoán số bí mật (`random` + `continue`)**. |

---

## II. LIÊN KẾT KIẾN THỨC (BÀI 6 → BÀI 7 → BÀI 8)

| Bài học | Sự liên kết với Bài 7 |
| :--- | :--- |
| **Bài 1–3** – `print()`, `input()`, `int()`/`float()`, toán tử `//`, `+=` | Bẫy kinh điển: quên `int(input())` khiến `while n != 0:` lặp vô hạn vì `"0" != 0` luôn `True`. |
| **Bài 4–5** – Biểu thức điều kiện, dấu `:`, thụt lề, kiểm tra hợp lệ | `while <điều_kiện>:` dùng chung quy tắc dấu `:` và thụt lề 4 dấu cách giống `if`; ứng dụng bắt nhập lại dữ liệu sai. |
| **Bài 6** – Vòng lặp `for` & `range()` | So sánh song song `for` (hữu hạn, biết trước số lần) vs `while` (lặp khi điều kiện còn `True`). |
| **→ Bài 8 (Sắp tới)** – **Giải quyết vấn đề + Ôn tập kiểm tra** | Kết hợp **biến + ép kiểu + `if/elif/else` + `for` + `while True` & `break`** vào bài toán tổng hợp và đề kiểm tra. |

---

## III. TIẾN TRÌNH DẠY HỌC CHI TIẾT (120 PHÚT)

> **Nguyên tắc nhịp điệu cho hình thức dạy mới:**  
> Nửa đầu buổi đi liền mạch trên **Chế độ TV** (mỗi nhịp giảng 8–10 phút, xen hỏi miệng); **chỉ mở VS Code đúng 2 lần** (1 lần *Gõ cùng thầy* 14' và 1 lần *Thực hành phân tầng* 33'). Nhắc HS **"gập màn hình 50%" / bỏ tay khỏi bàn phím** trong các đoạn giảng TV Mode để cả lớp không bị rơi nhịp.

| Thời gian | Hoạt động & Công cụ | Kịch bản triển khai (Thầy – HS yếu – HS giỏi) |
| :--- | :--- | :--- |
| **00' – 10'** *(10')* | **HĐ1: Khởi động — Ôn nhanh Bài 6 & Phân biệt `for` vs `while`**<br>*📺 TV Mode · Tab 1* | • **3' đầu (lấy tự tin cho nhóm yếu):** Hỏi miệng 2 câu siêu ngắn từ Bài 6 (*`range(1, 5)` tạo ra những số nào? Muốn in `"MindX"` đúng 5 lần dùng vòng lặp gì?* — gọi HS yếu trả lời).<br>• **7' sau:** Chiếu **3 cặp câu Thảo luận** trên Tab 1 (chép từ 20 lần vs đến khi thuộc; chạy 3 vòng vs trong 60 phút; xem 2 tập vs đến giờ đi ngủ). Cho HS giơ tay chọn rồi bấm `Hiện đáp án`.<br>• **Chốt 1 câu:** **`for` = biết trước mấy lần · `while` = lặp tiếp chừng nào điều kiện còn ĐÚNG**. |
| **10' – 28'** *(18')* | **HĐ2: 3 Mảnh ghép K–Đ–C + Bẫy "Treo máy" + Sơ đồ khối**<br>*📺 TV Mode · Tab 1 + Demo VS Code* | • **So sánh song song:** Chiếu 2 cột code in `1 → 5` bằng `for` (Bài 6) và `while` (Bài 7) để HS thấy sự tương ứng.<br>• **Đóng khung công thức K–Đ–C:** ① **K**hởi tạo (`i = 1`) → ② **Đ**iều kiện (`while i <= 5:`) → ③ **C**ập nhật (`i += 1`).<br>• **Demo gây ấn tượng trên VS Code (3'):** Thầy xóa dòng `i += 1` rồi bấm `Run` trên máy chiếu → Terminal chạy số `1` liên tục không dừng → dạy ngay phím cứu hộ **`Ctrl + C`**.<br>• **Sơ đồ khối mô phỏng (5'):** Bấm `▶ Bước tiếp` 1 lượt sơ đồ khối `i = 1..3`, nhấn mạnh mũi tên quay ngược từ thân lặp về hình thoi điều kiện. |
| **28' – 42'** *(14')* | **HĐ3: "Gõ cùng thầy" (We Do) trên VS Code**<br>*💻 Cả lớp mở VS Code (`bai7.py`)* | • **Bài mẫu A (6'):** Thầy gõ từng dòng in `1 → 5` bằng `while`, cả lớp gõ theo và chạy thành công. Yêu cầu HS tự sửa 1 con số để in `1 → 10` (thầy đi 1 vòng nhanh check 100% lớp chạy được).<br>• **Bài mẫu B (8'):** Nhập mật khẩu đúng `"1234"` mới dừng bằng dạng thuần `while mk != "1234":` (**chưa đưa `while True` vội** để nhóm yếu hiểu bản chất điều kiện dừng).<br>• *Nhóm 2–3 bạn giỏi xong sớm:* tự nâng cấp Bài mẫu B thành kiểm tra điểm hợp lệ `0–10`. |
| **42' – 56'** *(14')* | **HĐ4: Cửa thoát hiểm `while True:` + `break` & Nhìn nhanh `continue`**<br>*📺 TV Mode · Tab 1 → Tab 2 (Tracer)* | • **Đặt vấn đề từ Bài mẫu B (4'):** *"Ở Bài mẫu B phải viết `input()` 2 lần rất dễ quên — muốn viết `input()` 1 lần duy nhất thì dùng `while True:` + `if ...: break` (cửa thoát hiểm)."*<br>• **Chạy While Tracer trên Tab 2 (10'):** Bấm từng bước 2 kịch bản:<br>  1. `break` (gặp `4` thoát hẳn vòng lặp).<br>  2. `continue` (bỏ qua số `3`, nhảy lên kiểm tra lại điều kiện; chỉ rõ bẫy đặt `i += 1` trước `continue`).<br>• **Chốt rõ phạm vi thi:** Đi kiểm tra cần nắm chắc **`while` + `break`**; `continue` hiểu ý nghĩa để đọc code. |
| **56' – 62'** *(6')* | **Nghỉ giải lao** | HS nghỉ mắt; mở sẵn Mini Game Đoán số trên Tab 2 cho HS thích lên bấm thử 2–3 phút. |
| **62' – 95'** *(33')* | **HĐ5: Thực hành theo 3 chặng ngắn & Ôn Checkpoint 2 trên VS Code**<br>*💻 Tab 4 (đề bài + gợi ý) + VS Code* | **Đáp án để riêng trong `Dap_An_Giao_Vien_Bai_7.py` trên máy thầy (web HS chỉ có đề bài + gợi ý).**<br>• **Chặng 1 — Làm nóng đồng loạt (8'):** Chiếu **Bài 1A** lên TV, bấm giờ 8'. Cả lớp copy Starter Code điền 3 chỗ trống K–Đ–C & sửa lỗi treo máy. Gọi 1 bạn yếu đọc đáp án.<br>• **Chặng 2 — Cốt lõi & Chuỗi bài con Checkpoint 2 (20'):** Bấm giờ 20', áp dụng luật *"Xong bài nào giơ tay → thầy test nhanh mới qua bài sau"*. Nhóm yếu hoàn thành **Bài 1B, 1C** (nhập điểm hợp lệ + cộng dồn dừng `0`) rồi qua **CP-1** (tìm ước) & **CP-2** (kiểm tra 1 số nguyên tố bằng cờ `is_prime` + `break`). Các bạn làm nhanh đi tiếp **CP-3** (tổng số chẵn & in ngang), **CP-4** (luyện 2 bẫy trắc nghiệm `str(i)*5` và `continue`/`break`), **CP-5** (lắp ghép đề Checkpoint 2: số nguyên tố `< 100` & tổng) rồi qua **Cấp 3 (Bài 3–5)**.<br>• **Chặng 3 — Chữa lỗi chung (5'):** Thầy mở `Dap_An_Giao_Vien_Bai_7.py` trên VS Code chữa **Bài 1C** và **CP-2** (nếu còn giờ chiếu mẫu **CP-5** tổng quan cho cả lớp thấy cách ghép bài). |
| **95' – 110'** *(15')* | **HĐ6: Trắc nghiệm phản xạ ngay trên Web**<br>*💻 Tab 3 (HS tự làm) → 📺 TV Mode (Thầy chữa)* | • **7' đầu:** Học sinh mở **Tab 3 (Trắc nghiệm · 12 câu)** ngay trên web để có định dạng code VS Code rõ ràng, bấm chọn từng câu để xem giải thích tức thì và theo dõi thanh tiến độ. Nhắc nhóm yếu làm chắc **Câu 1–8 (Cốt lõi)**; nhóm giỏi làm tiếp **Câu 9–12 (⭐ Nâng cao)**.<br>• **8' sau:** Thầy bật TV Mode trên Tab 3 (bấm `🔄 Làm lại` để đưa về trạng thái sạch nếu cần), gọi nhanh học sinh chốt đáp án và chữa kỹ 4 bẫy hay sai nhất: ① Quên tăng biến → lặp vô hạn · ② Quên `int(input())` (`"0" != 0`) · ③ Phân biệt `for` vs `while` · ④ `break` vs `continue`. |
| **110' – 120'** *(10')* | **HĐ7: Tổng kết & Bàn đạp sang Bài 8 (Giải quyết vấn đề + Ôn kiểm tra)**<br>*📺 TV Mode · Cuối Tab 1* | • **Chốt "Bảng chọn lệnh trong phòng thi" (Bài 1 → Bài 7):**<br>  - Rẽ nhánh 1 lần → `if / elif / else`<br>  - Lặp biết trước số lần (`1→n`) → `for`<br>  - Lặp chưa biết trước số lần (*đến khi đúng / nhập 0 dừng*) → `while`<br>• **Chốt 5 lỗi mất điểm kinh điển:** quên dấu `:`, sai thụt lề, quên `int()`, quên cập nhật biến `while`, đặt `tong = 0` vào trong vòng lặp.<br>• **Giao BTVN chuẩn bị Bài 8** (bên dưới). |

---

## IV. 4 MẸO VẬN HÀNH HÌNH THỨC DẠY MỚI CHO LỚP YẾU

1. **Quy tắc "Gập màn hình 50%" khi giảng TV Mode:** Ở HĐ1, HĐ2, HĐ4, nhắc HS bỏ tay khỏi bàn phím để không xảy ra tình trạng thầy giảng phần mới mà 5–6 bạn vẫn đang loay hoay gõ dở bài cũ.
2. **Thống nhất 1 môi trường duy nhất là VS Code:** Tạo sẵn 1 file `bai7.py` trên Desktop; bài nào làm xong có thể comment `#` hoặc viết nối tiếp bên dưới, tránh tạo quá nhiều file làm HS yếu rối.
3. **Dùng Starter Code (điền khuyết) làm đường băng:** Cho cả lớp chạy thành công Bài 1A trong 5 phút đầu giờ thực hành giúp giải tỏa tâm lý sợ code ở nhóm yếu.
4. **Dùng đồng hồ đếm ngược trên thanh topbar web (`⏱ 120:00`):** Canh giờ từng chặng nhỏ (đặc biệt chặng thực hành 33') để luôn đủ thời gian làm trắc nghiệm trên Tab 3 và chốt bảng ôn thi Bài 8.

---

## V. NỘI DUNG TRỌNG TÂM & 5 LỖI MẤT ĐIỂM KINH ĐIỂN

1. **Công thức 3 mảnh ghép K–Đ–C:** Khởi tạo trước `while` → Điều kiện sau `while` (nhớ dấu `:`) → Cập nhật biến trong thân `while`.
2. **`while True:` + `break`:** Tạo vòng lặp chạy liên tục và thoát ra ngay khi gặp điều kiện `if ...: break`.
3. **`break` vs `continue`:** `break` thoát **hẳn** vòng lặp; `continue` bỏ qua **lượt hiện tại** và quay lên kiểm tra lại điều kiện (phải cập nhật biến trước `continue`).

| Lỗi mất điểm | Ví dụ sai | Cách sửa đúng |
| :--- | :--- | :--- |
| Quên cập nhật biến | `while i <= 5: print(i)` | Thêm `i += 1` trong thân `while` (bấm `Ctrl + C` để ngắt) |
| Quên ép kiểu `int()` | `n = input()` rồi `while n != 0:` | Bọc `n = int(input())` |
| Đặt `tong = 0` trong `while` | `while True: tong = 0; ...` | Đưa `tong = 0` lên **trước** `while` |
| Quên `:` hoặc sai thụt lề | `while i < 5` | Thêm `:` và thụt lề đều 4 dấu cách |
| Gọi `continue` trước `i += 1` | `if i == 3: continue` rồi mới `i += 1` | Đưa `i += 1` lên **trước** `continue` |

---

## VI. BÀI TẬP VỀ NHÀ (CHUẨN BỊ BÀI 8 — ÔN TẬP CHECKPOINT 2)

1. *(Bắt buộc — Cả lớp)* Hoàn thành **CP-1, CP-2, CP-3** và **CP-4** trong Tab 4 trên web (nếu chưa xong hết trên lớp) để sang Bài 8 ghép hoàn chỉnh **CP-5**.
2. *(Bắt buộc — Cả lớp)* Viết chương trình tính tổng các số nguyên nhập từ bàn phím; khi người dùng nhập `-1` thì dừng (không cộng `-1` vào tổng) và in kết quả.
3. *(Tự chọn — Bạn giỏi)* Hoàn thiện **CP-5** (in và tính tổng số nguyên tố bé hơn `100` → kết quả `1060`) hoặc thử sức với **Bài 3 (ATM)** trong Tab 4.
