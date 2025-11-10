# MetaMask Login Demo (Sign-In With Ethereum)

## Giới thiệu

Dự án này là một **demo đăng nhập phi tập trung (decentralized login)** sử dụng **ví MetaMask** dựa trên cơ chế **Sign-In With Ethereum (SIWE)**.  
Thay vì dùng `username/password` truyền thống, người dùng sẽ đăng nhập bằng **chữ ký điện tử** từ ví blockchain của họ.  
Quy trình xác thực bao gồm 2 phần:  
- **Client (index.html)** — giao diện web hiển thị các nút kết nối ví và đăng nhập.  
- **Server (server.js)** — backend Express xử lý nonce, xác thực chữ ký và phản hồi kết quả.

---

## Cấu trúc thư mục dự án

```
MetaMask-Login-Demo/
│
├── index.html          # Giao diện web hiển thị các nút Connect & Sign In
├── server.js           # Server Node.js (Express) xử lý xác thực
├── package.json        # Khai báo dependencies và script chạy server
└── README.md           # Tài liệu hướng dẫn (file này)
```

---

## Cài đặt môi trường

### 1 Cài Node.js
Tải và cài Node.js tại [https://nodejs.org/](https://nodejs.org/) (phiên bản LTS khuyến nghị).

Kiểm tra phiên bản:
```bash
node -v
npm -v
```

### 2 Cài đặt thư viện cần thiết
Chạy lệnh sau trong thư mục dự án:
```bash
npm install express cors body-parser ethers
```

---

## Chạy dự án

### Bước 1: Chạy server
Mở terminal trong thư mục chứa `server.js`:
```bash
node server.js
```

Khi thấy dòng:
```
Server running on http://localhost:3000
```
→ nghĩa là backend đã sẵn sàng.

### Bước 2: Mở giao diện web
- Mở file `index.html` bằng trình duyệt (nên dùng **Chrome**).  
- Đảm bảo đã **cài MetaMask Extension** và có ví Ethereum testnet (Sepolia hoặc Localhost).  
- Bấm **Connect Wallet** để kết nối ví.  
- Sau đó bấm **Sign In** để ký thông điệp xác thực.  
- Kết quả sẽ hiển thị trong console (F12 → Console) hoặc trên giao diện web.

---

## Quy trình hoạt động

1. Người dùng mở web và nhấn **Connect Wallet** để kết nối ví MetaMask.  
2. Server tạo một **nonce** ngẫu nhiên gửi về client.  
3. Client yêu cầu người dùng **ký một thông điệp chứa nonce** bằng khóa riêng của ví.  
4. Server **xác thực chữ ký** bằng thư viện `ethers` để kiểm tra người ký có đúng là chủ ví hay không.  
5. Nếu hợp lệ → đăng nhập thành công ✅, ngược lại → từ chối truy cập ❌.

---

## Gợi ý mở rộng

- Lưu nonce và phiên đăng nhập trong database (MongoDB, Redis...).  
- Thêm JWT để duy trì phiên làm việc an toàn hơn.  
- Tích hợp chuẩn **EIP-4361 (Sign-In With Ethereum)** để tương thích quốc tế.  
- Kết hợp DID hoặc OAuth để hỗ trợ đăng nhập đa nền tảng.

---

## Yêu cầu hệ thống

- Node.js ≥ 18.0.0  
- Trình duyệt Chrome / Edge có MetaMask Extension  
- Kết nối Internet để tương tác với blockchain network  

---

## Tác giả
**TuanHeiji** – Demo phục vụ cho tiểu luận môn *Web Ngữ Nghĩa*  
Trợ lý kỹ thuật: ChatGPT (OpenAI)  
