# KẾ HOẠCH BÀI DẠY (GIÁO ÁN 120 PHÚT)
## BÀI 8: LẬP TRÌNH GIẢI QUYẾT VẤN ĐỀ
**Khóa học:** Lập trình Python Cơ Bản (`TT-C4K-PTB30`)  
**Đối tượng lớp:** 13 học sinh (10–11 bạn học lực khá yếu, 2–3 bạn giỏi)  
**Thời lượng:** 120 phút  
**Môi trường thực hành trên lớp:** **VS Code** (`bai8.py`)  
**Giáo viên phụ trách:** Thầy Huy Trần  
**Học liệu đi kèm:** `LESSON 8/index.html` (TV Mode + Mô phỏng + Trắc nghiệm toàn màn hình + Thực hành không đáp án) · Đáp án GV riêng trên máy thầy: `Dap_An_Giao_Vien_Bai_8.py`  
**Nguyên tắc:** Không nhắc từ khóa kiểm tra trên học liệu; rèn tư duy **chia nhỏ 1 bài toán tổng hợp** thành các mảnh dễ làm trước rồi mới lắp ghép hoàn chỉnh.

---

## I. MỤC TIÊU BÀI HỌC PHÂN TẦNG (10 YẾU + 3 GIỎI)

| Tầng mục tiêu | Đối tượng | Yêu cầu cần đạt cuối buổi 8 |
| :--- | :--- | :--- |
| **Tầng Lõi (Bắt buộc)** | **100% cả lớp** (ưu tiên 10–11 bạn yếu) | 1. Nắm **3 cấu trúc cơ bản** (*Tuần tự – Rẽ nhánh – Lặp*) và **Quy trình 4 bước** (*Hiểu đề → Chia nhỏ → Dựng khung → Chạy thử & Soát lỗi*).<br>2. Viết được **Mảnh 1** (kiểm tra 1 số nguyên tố bằng `is_prime = True` + `break`) và lắp thành bài toán tìm & tính tổng số nguyên tố bé hơn `N`.<br>3. Phân biệt 3 vị trí đặt biến dễ sai: `s = 0` ngoài cùng, `is_prime = True` **trong** vòng `for i`, `print("\nTong:", s)` ngoài cùng.<br>4. Hoàn thành chắc **Câu 1–8 (Cốt lõi)** trên Tab 3 trong chế độ toàn màn hình. |
| **Tầng Nâng cao** | Cả lớp làm quen · nhóm khá làm chắc | Thành thạo `str(i) * k` (lặp chuỗi liền nhau), trace & viết `while` kết hợp `continue` + `break` không bị lệch vị trí `print`, hoàn thành **Câu 9–12**. |
| **Tầng Mở rộng** | **2–3 bạn giỏi** | Tự lập trình **Bài 4 (Máy bán nước tự động)** hoặc **Bài 5 (Game Sinh Tồn Trên Hoang Đảo)** hoàn chỉnh trên VS Code. |

---

## II. LIÊN KẾT KIẾN THỨC (BÀI 1 → BÀI 8 → BÀI 9)

| Kiến thức đã học | Vai trò trong Bài 8 |
| :--- | :--- |
| **Bài 1–3** – `print(..., end=" ")`, `int(input())`, `%`, `str(i) * k` | In ngang trên cùng 1 dòng, kiểm tra chia hết `n % j == 0`, tránh lỗi quên `int()`. |
| **Bài 4–5** – `if - elif - else`, dấu `:`, thụt lề 4 dấu cách | Rẽ nhánh kiểm tra ước và soát lỗi thiếu dấu `:` kinh điển. |
| **Bài 6–7** – `for`, `range()`, `while`, `break`, `continue` | Lắp ghép vòng lặp lồng `for` / `while`, dùng `is_prime = False` + `break` để thoát sớm. |
| **→ Bài 9 (Buổi sau)** | Giới thiệu **Danh sách (`list`)** để lưu nhiều dữ liệu trong 1 biến (vd: điểm cả lớp, balo nhiều món đồ). |

---

## III. TIẾN TRÌNH DẠY HỌC CHI TIẾT (120 PHÚT)

| Thời gian | Hoạt động & Công cụ | Kịch bản triển khai (Thầy – HS yếu – HS giỏi) |
| :--- | :--- | :--- |
| **00' – 12'** *(12')* | **HĐ1: Khởi động trên VS Code — Hỏi miệng bài cũ**<br>*💻 VS Code (5 comment đề)* | Thầy dán sẵn 5 comment đề ngắn vào VS Code và gọi trực tiếp HS (ưu tiên gọi nhóm yếu ở Câu 1–3) để ôn lại `for`, `range(n+1)`, `while`, `continue`/`break`, `end=" "` và lỗi quên dấu `:`. |
| **12' – 28'** *(16')* | **HĐ2: Quy trình 4 bước Giải quyết vấn đề**<br>*📺 TV Mode · Tab 1 (Mục 1, 2)* | • Nhắc nhanh **3 cấu trúc cơ bản** (*Tuần tự – Rẽ nhánh – Lặp*).<br>• Chiếu **Quy trình 4 bước** (Hiểu Input/Output → Chia nhỏ → Dựng khung sườn → Chạy thử & Soát lỗi).<br>• Phân rã bài toán mẫu **"Tìm & tính tổng các số nguyên tố bé hơn `N`"** thành **3 mảnh ghép**: Mảnh 1 (*kiểm tra 1 số*) → Mảnh 2 (*duyệt `2..N-1`*) → Mảnh 3 (*in ngang & cộng tổng*). |
| **28' – 44'** *(16')* | **HĐ3: "Gõ cùng thầy" trên VS Code (We Do — Mảnh 1)**<br>*💻 Cả lớp mở VS Code (`bai8.py`)* | Thầy gõ từng dòng **Mảnh 1** (`manh1_kiem_tra_1_so.py`) — kiểm tra 1 số `n` có phải số nguyên tố không (`is_prime = True`, `for j in range(2, n):`, `if n % j == 0: is_prime = False; break`). Cả lớp gõ theo và chạy thử với `7`, `9`, `2`. Thầy đi 1 vòng đảm bảo 100% HS chạy được. |
| **44' – 58'** *(14')* | **HĐ4: Lắp ghép 3 mảnh & Chốt 3 vị trí dễ đặt sai**<br>*📺 TV Mode · Tab 1 + VS Code* | Thầy demo cách bọc Mảnh 1 vào trong `for i in range(2, 20):` để in các số nguyên tố `< 20` và tính tổng `s`. Nhấn mạnh 3 vị trí sống còn:<br>1. `s = 0` đặt **ngoài cùng** trước `for i`.<br>2. `is_prime = True` đặt **bên trong** `for i` (reset lại cho từng số `i`).<br>3. `print("\nTong:", s)` đặt **ngoài cùng** sau khi kết thúc vòng lặp. |
| **58' – 64'** *(6')* | **Nghỉ giải lao** | HS nghỉ mắt; mở sẵn **Survival Island Simulator** trên Tab 2 cho HS lên chơi thử 2–3 phút. |
| **64' – 96'** *(32')* | **HĐ5: Thực hành 3 chặng theo Quy trình 4 Bước trên VS Code (10 bài · Không đáp án trên web)**<br>*💻 Tab 4 (Đồng hồ tính giờ + B1–B2–B4 hiện rõ + B3 trong gợi ý chống copy) + VS Code* | **Đáp án lưu riêng trong `Dap_An_Giao_Vien_Bai_8.py` trên máy thầy.**<br>• **Bật đồng hồ tính giờ đầu Tab 4** (chọn nhanh **`8p` / `18p` / `6p`**, tự cảnh báo trước 2 phút & phát chuông hết giờ; khi kéo xuống sửa bài vẫn có mini-timer nổi góc phải để canh giờ kịp sửa bài).<br>• **Chặng 1 — Làm nóng đồng loạt (8'):** Bấm preset **`Chặng 1 · 8p`**, cả lớp làm **Bài 1** (Starter Code điền khuyết + đối chiếu B1–B4: in ngang & tổng số chia hết cho 3). Hết giờ gọi 1 bạn đọc đáp án.<br>• **Chặng 2 — Phân tầng luyện tập theo Quy trình 4 Bước (18' · xong bài nào giơ tay thầy duyệt):** Bấm preset **`Chặng 2 · 18p`**:<br>  - **Cấp 1 (Bắt buộc — nhóm nền tảng):** **Bài 2** (`str(i)*4`, `while` + `continue`/`break`) và **Bài 3** (Tam giác sao `N` dòng & đếm tổng sao: `N=6 → 21`, `N=10 → 55`).<br>  - **Cấp 2 (Trọng tâm cả lớp):** **Bài 4** (Bảng cửu chương bỏ bội `5` & đếm tích chẵn), **Bài 5** (Số chính phương trong `[A, B]`), **Bài 6 ⭐** (Số nguyên tố bé hơn `N`: `N=20 → 77`, `N=100 → 1060`), **Bài 7** (Số hoàn hảo bé hơn `N`: `N=30 → 6 28`).<br>  - **Cấp 3 (2–3 bạn giỏi làm song song):** **Bài 8** (Oẳn Tù Tì 5 ván), **Bài 9** (Máy bán nước & giỏ hàng) hoặc **Bài 10** (Game Sinh Tồn Trên Hoang Đảo).<br>• **Chặng 3 — Chữa lỗi chung (6'):** Bấm preset **`Chữa bài · 6p`**, thầy mở `Dap_An_Giao_Vien_Bai_8.py` trên VS Code chữa **Bài 6** & **Bài 7**, soi kỹ lỗi đặt cờ `is_prime` / `tong_uoc = 0` ngoài vòng `i` và lỗi thụt lề. |
| **96' – 112'** *(16')* | **HĐ6: Trắc nghiệm tổng hợp 20 câu (Chế độ Toàn màn hình)**<br>*💻 Tab 3 (HS làm) → 📺 TV Mode (Thầy chữa)* | • **8' đầu:** HS bấm **`🚀 Bắt đầu làm bài (Toàn màn hình)`** trên Tab 3 để làm **20 câu tổng hợp** (hệ thống tự bật toàn màn hình, chặn copy/Inspect và đếm cảnh báo chuyển tab; HS vẫn có nút **`🚪 Dừng làm trắc nghiệm`** hoặc chuyển tab nếu muốn dừng). Nhóm yếu làm chắc **Câu 1–12**; nhóm giỏi làm hết **Câu 1–20**.<br>• **8' sau:** HS bấm dừng toàn màn hình; thầy mở TV Mode trên Tab 3 chữa kỹ các câu bẫy (`range` bước nhảy âm, `input()` trả về chuỗi, bẫy lặp vô tận `while + continue`, vị trí `is_prime = True` và `tong_uoc = 0`, lặp lồng nhau đếm `dem`). |
| **112' – 120'** *(8')* | **HĐ7: Tổng kết & Cầu nối sang Bài 9**<br>*📺 TV Mode · Cuối Tab 1* | Chốt Checklist tự soát lỗi (dấu `:`, thụt lề, `int()`, vị trí đặt `s = 0` và `is_prime = True`). Hé mở **Bài 9 (`list`)**: *"Khi cần lưu danh sách điểm cả lớp hoặc balo 20 món đồ trong 1 biến thì làm thế nào?"*. |

---

## IV. NỘI DUNG TRỌNG TÂM & LỖI THƯỜNG GẶP

| Lỗi dễ mắc | Ví dụ sai | Cách sửa đúng |
| :--- | :--- | :--- |
| Quên dấu `:` cuối `if` / `for` / `while` | `if i % 2 == 0` | Thêm dấu `:` → `if i % 2 == 0:` |
| Đặt `is_prime = True` ngoài cùng | Mọi số sau hợp số đều bị tính là `False` | Đưa `is_prime = True` vào **bên trong** `for i` |
| Sai biên `range()` | Cần bé hơn `100` lại viết `range(2, 101)` | Bé hơn `100` → `range(2, 100)` (chạy đến `99`) |
| Quên `end=" "` khi yêu cầu in 1 dòng | `print(i)` in mỗi số 1 dòng | `print(i, end=" ")` |

---

## V. BÀI TẬP VỀ NHÀ

1. *(Bắt buộc — Cả lớp)* Tự gõ lại không nhìn gợi ý **Bài 6** (Số nguyên tố bé hơn `N` với `N = 50` và `N = 100`) và **Bài 7** (Số hoàn hảo bé hơn `N` với `N = 500`) theo đúng 4 bước.
2. *(Bắt buộc — Cả lớp)* Ôn lại 20 câu trắc nghiệm ở Tab 3 (bấm `🔄 Làm lại` cho đến khi đạt `20 / 20`).
3. *(Tự chọn — Bạn giỏi)* Hoàn thiện **Bài 8 (Oẳn Tù Tì)**, **Bài 9 (Máy bán nước)** hoặc **Bài 10 (Game Sinh Tồn Trên Hoang Đảo)** trong Tab 4.
