<img width="864" height="1152" alt="Gemini_Generated_Image_93ab1c5d40da8c50 (1)" src="https://github.com/user-attachments/assets/7577487b-657c-43c5-930c-b8de4901accd" /><img width="1248" height="832" alt="Gemini_Generated_Image_93ab1c5d40da8c50" src="https://github.com/user-attachments/assets/7d9d1262-210d-483b-b59a-ea74af0af924" /># SmartFund

Ứng dụng quản lý tài chính cá nhân theo mô hình **Quỹ / Hũ chi tiêu**, xây dựng bằng **React Native (Expo) + TypeScript** để chạy trên cả **iPhone (iOS)** và **Android** từ một bộ mã nguồn duy nhất.

> **Kiến trúc Local-first:** Toàn bộ quỹ, lịch sử giao dịch và tọa độ GPS được lưu trực tiếp trên thiết bị, không đẩy dữ liệu tài chính lên máy chủ bên thứ ba.

- **Mã nguồn:** https://github.com/HaQuocAnh01/SmartFund-CrossPlatform
- **Trang giới thiệu:** https://haquocanh01.github.io/SmartFund-CrossPlatform/

---

## Giao diện ứng dụng

| Tổng quan quỹ & Bản đồ chi tiêu | Quản lý giao dịch & Trợ lý AI |
| :---: | :---: |
| ![SmartFund Preview 1](<img width="864" height="1152" alt="Gemini_Generated_Image_93ab1c5d40da8c50 (1)" src="https://github.com/user-attachments/assets/da074fbc-9243-4d69-ada1-de0b9b14f9b9" />
) | ![SmartFund Preview 2](<img width="1248" height="832" alt="Gemini_Generated_Image_93ab1c5d40da8c50" src="https://github.com/user-attachments/assets/ee35d48e-2c81-4a4a-8d68-dd81be9769d0" />
) |

---

## Tính năng chính

- **Quản lý Quỹ / Hũ chi tiêu:** Tạo, sửa hạn mức tháng, màu nhận diện và ngưỡng cảnh báo (%) cho từng nhóm (`Ăn uống`, `Đi lại & Xăng xe`, `Hóa đơn & Nhà ở`, `Mua sắm`...).
- **Bóc tách biến động số dư thông minh:** Tự động tách số tiền, chiều thu/chi (`OUT`/`IN`) và tên đối tác từ tin nhắn ngân hàng Việt Nam (VCB, TCB, MB, MoMo...), tích hợp mã băm **FNV-1a** chống ghi trùng.
- **Phân loại 1 chạm & Tự nhớ quán quen:** Ghi nhớ quy tắc tự động cho những lần chi sau dựa trên tên đối tác và bán kính GPS **50m** (Haversine).
- **Bản đồ chi tiêu tương tác:** Dùng **OpenStreetMap + Leaflet** miễn phí (không cần Google Maps API Key), ghim màu theo quỹ kèm số tiền, lọc theo quỹ và cho phép gỡ vị trí giao dịch online.
- **Trợ lý Chatbot tài chính:**
  - *Chế độ cục bộ (mặc định):* Ghi tiền mặt tự nhiên (*"Vừa gửi xe 10k tiền mặt"*), xem định mức chi/ngày, lọc chi tiêu theo khu vực (*"Chi ở Cầu Giấy"*), giả lập trước khi mua (*"Tính thử mua 1tr"*).
  - *Chế độ Hybrid AI (tùy chọn):* Người dùng tự nhập Gemini API Key trong Cài đặt trên máy; chỉ gửi tóm tắt số dư đã ẩn danh.
- **Giả lập / Dán tin CK nhanh (`⚡`):** Kiểm thử ngay toàn bộ luồng bóc tách, trừ quỹ và gắn điểm lên bản đồ trên cả iOS lẫn Android.

---

## Cơ chế nhận giao dịch trên 2 hệ điều hành

| Nền tảng | Cơ chế hoạt động | Thành phần trong mã nguồn |
| :--- | :--- | :--- |
| **iPhone (iOS)** | **Deep Link + Apple Shortcuts** tự động đẩy SMS/biên lai vào app | `smartfund://record?bank=VCB&text=...` (`SmartFundContext.tsx`) |
| **Android** | **`NotificationListenerService`** đọc thông báo khi build Native | `android-native-reference/BankNotificationBridge.kt` |
| **Dùng chung** | Nhập thủ công, dán tin nhắn qua nút `⚡`, hoặc chat với Trợ lý AI | `AppModals.tsx` & `chatbotEngine.ts` |

---

## Công nghệ sử dụng

- **Core:** React Native, Expo (SDK 58), TypeScript
- **Lưu trữ cục bộ:** `@react-native-async-storage/async-storage`
- **Bản đồ:** `react-native-webview` (OpenStreetMap + Leaflet)
- **Vị trí & Thông báo:** `expo-location`, `expo-notifications`, `expo-linking`
- **Giao diện:** `@expo/vector-icons`, `react-native-safe-area-context`

---

## Cấu trúc dự án

```text
SmartFund-CrossPlatform/
├── App.tsx                          # Giao diện chính & thanh điều hướng 5 tab
├── app.json                         # Cấu hình Expo, scheme smartfund://, quyền GPS
├── assets/                          # Icon & tài nguyên giao diện
├── android-native-reference/        # Mã Kotlin tham chiếu lắng nghe thông báo Android
├── docs/                            # Trang giới thiệu GitHub Pages (index.html) & hình ảnh
└── src/
    ├── components/                  # Modal Giả lập/Cài đặt, thẻ tiến độ quỹ
    ├── context/                     # State toàn cục, tự nhớ quán quen & Deep Link
    ├── screens/                     # 5 màn hình: Tổng quan, Quỹ, Lịch sử, Bản đồ, Chatbot
    ├── services/                    # Parser SMS, Chatbot, GPS, Thông báo, Storage
    ├── theme/                       # Bảng màu giao diện (Emerald / Mint)
    ├── types/                       # TypeScript interfaces
    └── utils/                       # Format tiền VNĐ, ngày giờ, chuẩn hóa tiếng Việt
```

---

## Cài đặt & Chạy thử bằng Expo Go

**Yêu cầu:** Máy tính đã cài **Node.js (LTS)**, điện thoại cài **Expo Go**, và 1 tài khoản miễn phí tại [expo.dev](https://expo.dev).

1. **Tải mã nguồn và cài thư viện:**
   ```bash
   git clone [https://github.com/HaQuocAnh01/SmartFund-CrossPlatform.git](https://github.com/HaQuocAnh01/SmartFund-CrossPlatform.git)
   cd SmartFund-CrossPlatform
   npm install
   ```

2. **Đồng bộ Expo SDK theo Expo Go trên điện thoại (ví dụ SDK 58):**
   ```bash
   npx expo install expo@^58.0.0
   npx expo install --fix
   ```

3. **Đăng nhập cùng 1 tài khoản Expo trên máy tính và điện thoại:**
   ```bash
   npx expo login
   npx expo whoami
   ```
   *(Mở ứng dụng **Expo Go** trên điện thoại và đăng nhập đúng tài khoản này.)*

4. **Khởi chạy và quét mã QR:**
   ```bash
   npx expo start -c
   ```
   - **iPhone:** Dùng **Camera** mặc định quét mã QR để mở trong Expo Go.
   - **Android:** Mở **Expo Go** → **Scan QR code**.
   - Nếu hai máy khác Wi-Fi hoặc mạng chặn nội bộ, dùng lệnh `npx expo start -c --tunnel`.

---

## Tích hợp Apple Shortcuts (iPhone)

1. Mở **Phím tắt (Shortcuts)** → tab **Tự động hóa** → bấm **`+`** → chọn **Tin nhắn**.
2. Đặt điều kiện chứa từ khóa ngân hàng (`SD TK`, `VND`, `VCB`, `MB`, `TCB`) và bật **Chạy ngay lập tức**.
3. Thêm hành động **Mã hóa URL (URL Encode)** cho nội dung tin nhắn.
4. Thêm hành động **Mở URL (Open URLs)** trỏ đến:
   ```text
   smartfund://record?bank=VCB&text=[Văn bản đã mã hóa URL]
   ```

---

## Đóng gói file cài đặt (`.apk` / `.ipa`)

Sử dụng **Expo EAS Build** (build trực tiếp trên cloud):

```bash
npm install -g eas-cli
eas login
eas build -p android --profile preview
```

*(Tạo thêm file `eas.json` với `"buildType": "apk"` ở profile `preview` để xuất thẳng file `.apk` cho Android. Build `.ipa` cho iOS yêu cầu tài khoản Apple Developer.)*

---

## Xử lý lỗi thường gặp

| Lỗi gặp phải | Cách xử lý |
| :--- | :--- |
| Lệch phiên bản SDK trên Expo Go | Chạy `npx expo install expo@^58.0.0` (theo đúng số SDK trên máy) → `npx expo install --fix` → `npx expo start -c` |
| `You need to be signed in...` | Đăng nhập cùng 1 tài khoản Expo ở cả `npx expo login` và app Expo Go trên điện thoại |
| `The request timed out` | Cho điện thoại và máy tính chung 1 Wi-Fi / Hotspot, hoặc chạy `npx expo start -c --tunnel` |
| Lỗi mạng `ECONNRESET` khi cài gói | Tắt VPN, đổi mạng ổn định rồi chạy lại lệnh cài đặt |
| Xung đột gói `ERESOLVE` (Windows CMD) | Chạy `set npm_config_legacy_peer_deps=true` trước rồi chạy lại `npx expo install --fix` |

---

## Bảo mật & Giấy phép

- Dữ liệu tài chính lưu cục bộ trong `AsyncStorage`; mã nguồn không chứa API Key hay thông tin cá nhân.
- Phát hành theo giấy phép **MIT** — xem chi tiết trong file [LICENSE](LICENSE).
- Tác giả: **[@HaQuocAnh01](https://github.com/HaQuocAnh01)**
