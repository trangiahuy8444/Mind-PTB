# -*- coding: utf-8 -*-
"""
KHÓA HỌC: LẬP TRÌNH PYTHON CƠ BẢN (TT-C4K-PTB30)
BÀI 7: VÒNG LẶP VÔ HẠN (WHILE), BREAK & CONTINUE
Thời lượng: 120 phút · Môi trường: VS Code
Giáo viên: Thầy Huy Trần

Cách dùng: chạy file này để xem các ví dụ minh họa không chặn input().
Phần demo trực tiếp trên lớp (nhập mật khẩu, cộng dồn, đoán số) nằm ở cuối file, bỏ # để thử.
"""


# ==============================================================================
# PHẦN 1: SO SÁNH FOR (BÀI 6) vs WHILE (BÀI 7) — CÔNG THỨC 3 MẢNH GHÉP K-Đ-C
# ==============================================================================
def so_sanh_for_va_while(n=5):
    print(f"\n--- In từ 1 đến {n} bằng for (Bài 6) ---")
    for i in range(1, n + 1):
        print(i, end=" ")
    print()

    print(f"--- In từ 1 đến {n} bằng while (Bài 7: K - Đ - C) ---")
    i = 1                    # 1. KHỞI TẠO biến điều kiện
    while i <= n:            # 2. ĐIỀU KIỆN tiếp tục lặp
        print(i, end=" ")
        i += 1               # 3. CẬP NHẬT biến đếm (quên dòng này -> lặp vô hạn! Bấm Ctrl+C)
    print()


# ==============================================================================
# PHẦN 2: GIẢ LẬP CỘNG DỒN (NHẬP TỚI 0 THÌ DỪNG — WHILE TRUE + BREAK)
# ==============================================================================
def gia_lap_cong_don(ds_so):
    print(f"\n--- Giả lập cộng dồn (nhập 0 thì dừng): {ds_so} ---")
    tong = 0
    idx = 0
    while True:
        n = ds_so[idx]
        idx += 1
        if n == 0:
            print("Gặp số 0 -> gọi break để thoát!")
            break
        tong += n
    print("Tổng các số đã nhập là:", tong)
    return tong


# ==============================================================================
# PHẦN 3: GIẢ LẬP ĐĂNG NHẬP ĐẾN KHI ĐÚNG (WHILE + BREAK)
# ==============================================================================
def gia_lap_dang_nhap(ds_thu, mat_khau_dung="Mindx2026"):
    print(f"\n--- Giả lập đăng nhập (mật khẩu đúng: {mat_khau_dung}) ---")
    idx = 0
    while idx < len(ds_thu):
        nhap = ds_thu[idx]
        idx += 1
        print(f"Lần thử {idx}: '{nhap}' -> ", end="")
        if nhap == mat_khau_dung:
            print("Đăng nhập thành công! (thoát bằng break)")
            break
        print("Sai mật khẩu, mời nhập lại.")
    else:
        print("Hết danh sách thử mà chưa đúng.")


# ==============================================================================
# PHẦN 4: BREAK & CONTINUE TRONG VÒNG LẶP
# ==============================================================================
def demo_break(n=6, dung_o=4):
    print(f"\n--- Demo break: dừng ngay khi gặp i == {dung_o} ---")
    i = 1
    while i <= n:
        if i == dung_o:
            print(f"[Gặp {dung_o} -> break!]")
            break
        print(i, end=" ")
        i += 1
    print()


def demo_continue(n=5, bo_qua=3):
    print(f"\n--- Demo continue: bỏ qua khi i == {bo_qua} ---")
    i = 0
    while i < n:
        i += 1               # Chú ý: tăng i TRƯỚC continue để tránh lặp vô hạn!
        if i == bo_qua:
            print(f"[Bỏ qua {bo_qua}]", end=" ")
            continue
        print(i, end=" ")
    print()


# ==============================================================================
# PHẦN 5 (MỞ RỘNG): GIẢ LẬP GAME ĐOÁN SỐ BÍ MẬT
# ==============================================================================
def gia_lap_doan_so(bi_mat=37, toi_da_luot=7):
    print(f"\n--- Giả lập đoán số bí mật ({bi_mat}) trong 1..50 ---")
    low, high = 1, 50
    luot = 0
    while luot < toi_da_luot:
        luot += 1
        doan = (low + high) // 2
        if doan == bi_mat:
            print(f"Lượt {luot}: Đoán {doan} -> CHÍNH XÁC! Thắng cuộc!")
            break
        elif doan < bi_mat:
            print(f"Lượt {luot}: Đoán {doan} -> Số bí mật LỚN hơn!")
            low = doan + 1
        else:
            print(f"Lượt {luot}: Đoán {doan} -> Số bí mật NHỎ hơn!")
            high = doan - 1


if __name__ == "__main__":
    print("=" * 60)
    print("BÀI 7: VÒNG LẶP WHILE, BREAK & CONTINUE")
    print("=" * 60)

    so_sanh_for_va_while(5)
    gia_lap_cong_don([5, 12, -3, 0, 99])
    gia_lap_dang_nhap(["1234", "admin", "Mindx2026", "abc"])
    demo_break(6, 4)
    demo_continue(5, 3)
    gia_lap_doan_so(37, 7)

    # ==========================================================================
    # DEMO GÕ CÙNG THẦY TRÊN VS CODE (bỏ dấu # từng đoạn để chạy trực tiếp)
    # ==========================================================================
    # --- 1) Nhập mật khẩu dạng thuần (chưa cần break) ---
    # mk = input("Nhập mật khẩu: ")
    # while mk != "1234":
    #     print("Sai rồi, nhập lại!")
    #     mk = input("Nhập mật khẩu: ")
    # print("Mở khóa thành công!")

    # --- 2) Nhập mật khẩu gọn hơn bằng while True + break ---
    # while True:
    #     mk = input("Nhập mật khẩu: ")
    #     if mk == "Mindx2026":
    #         print("Đăng nhập thành công!")
    #         break
    #     print("Sai rồi, nhập lại!")

    # --- 3) Cộng dồn các số đến khi nhập 0 thì dừng ---
    # tong = 0
    # while True:
    #     n = int(input("Nhập số (0 để dừng): "))
    #     if n == 0:
    #         break
    #     tong += n
    # print("Tổng là:", tong)
