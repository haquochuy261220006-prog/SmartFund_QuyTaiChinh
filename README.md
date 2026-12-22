# SmartFund Cross-Platform (iOS & Android — React Native / Expo)

Phiên bản đa nền tảng chạy trên **cả iPhone (iOS) và Android** từ cùng một bộ mã nguồn TypeScript. Bạn có thể lập trình và chạy thử trực tiếp trên **iPhone bằng máy tính Windows hoặc MacBook** mà không bắt buộc phải cài Xcode.

## Tính năng đầy đủ có sẵn
1. **Quản lý Quỹ / Hũ chi tiêu**: Tạo, sửa hạn mức, ngưỡng cảnh báo và theo dõi tiến độ trực quan.
2. **Nhận giao dịch chuyển khoản đa nền tảng**:
   - **Tích hợp sẵn bộ bóc tách tin nhắn ngân hàng Việt Nam** (VCB, Techcombank, MB, MoMo...) + chống trùng giao dịch.
   - **Trên iPhone (iOS)**: Hỗ trợ sẵn Deep Link `smartfund://record?bank=VCB&text=[Nội_dung_SMS]` để nối với **Apple Shortcuts (Phím tắt)** tự động chạy khi có SMS/Email biến động số dư hoặc chụp biên lai.
   - **Trên Android**: Có sẵn file `android-native-reference/BankNotificationBridge.kt` để gắn `NotificationListenerService` khi build bản Android Native (`npx expo prebuild`).
   - **Nút Giả lập / Dán tin CK (⚡)** ngay trên thanh tiêu đề để test nhanh toàn bộ luồng.
3. **Bản đồ chi tiêu tương tác (OpenStreetMap + Leaflet)**: Miễn phí 100%, không cần API Key, hiện ghim màu kèm số tiền (`-45k`, `-120k`), lọc theo quỹ, ghi nhớ quán quen theo bán kính GPS 50m và nút gỡ vị trí cho giao dịch online.
4. **Trợ lý Chatbot tài chính**:
   - Mặc định chạy **100% cục bộ** (ghi tiền mặt bằng câu nói tự nhiên, hỏi số dư & định mức chi/ngày, lọc theo khu vực bản đồ, giả lập mua sắm *"Tính thử mua 1tr"*).
   - Hỗ trợ bật thêm **Hybrid AI** (nhập Gemini API Key trong Cài đặt — chỉ gửi tóm tắt quỹ đã ẩn danh).

---

## Cách cài và chạy trên cả iPhone & Android (4 bước)

### Bước 1: Cài Node.js trên máy tính
- Tải và cài **Node.js (bản LTS)** tại `https://nodejs.org`.

### Bước 2: Cài thư viện dự án
Giải nén file ZIP, mở Terminal / Command Prompt vào thư mục `SmartFund-CrossPlatform` rồi chạy:
```bash
npm install
```

### Bước 3: Khởi động dự án
```bash
npx expo start
```
Màn hình Terminal sẽ hiện một **mã QR**.

### Bước 4: Mở ngay trên điện thoại thật (cả iPhone và Android)
- **Trên iPhone:** Tải ứng dụng **Expo Go** miễn phí trên App Store → mở ứng dụng **Camera** mặc định của iPhone quét mã QR trên màn hình máy tính → chạm mở bằng Expo Go.
- **Trên Android:** Tải ứng dụng **Expo Go** trên Google Play → mở Expo Go → bấm **Scan QR code** để quét.
*(Lưu ý: Máy tính và điện thoại cần dùng chung một mạng Wi-Fi; nếu khác mạng, chạy `npx expo start --tunnel`.)*

---

## Cách đóng gói thành file cài đặt độc lập (.ipa / .apk) sau này
Khi muốn cài thẳng app không cần Expo Go, dùng dịch vụ miễn phí **Expo EAS Build** (build được cả iOS trên cloud mà không cần MacBook):
```bash
npm install -g eas-cli
eas login
eas build -p android --profile preview
eas build -p ios --profile preview
```
