# Vận hành và tăng trưởng Cộng đồng Group Facebook và Zalo

> **Nhóm chuyên môn:** SEO, Nội dung, Social & Thương hiệu | **Kho độc lập:** `vbc-official/mkt-community-facebook-zalo-growth` | **Giấy phép:** MIT

Thiết kế chiến lược xây dựng, tăng trưởng thành viên chất lượng, giữ lửa tương tác và chuyển đổi doanh thu bền vững trên Cộng đồng Group Facebook và Nhóm/Cộng đồng Zalo tại Việt Nam.

---

## 1. Chức năng cốt lõi của Skill

Skill này giúp AI Agent và người dùng thực hiện trọn vẹn nghiệp vụ **Vận hành và tăng trưởng Cộng đồng Group Facebook và Zalo** theo quy trình chuẩn hóa:
1. **Kiểm tra & thu thập đủ đầu vào bắt buộc:** Tự động rà soát 4 trường dữ liệu đầu vào trước khi xử lý.
2. **Thực thi theo quy trình 5 bước chuẩn:** Dẫn dắt từng bước từ phân tích điều kiện, áp dụng căn cứ pháp lý đến hoàn thiện hồ sơ/kết quả đầu ra.
3. **Kiểm soát rủi ro & nghiệm thu:** Áp dụng các quy tắc kiểm soát bắt buộc, cảnh báo lỗi thường gặp và xuất checklist nghiệm thu 4 điểm.

## 2. Khi nào kích hoạt & Câu lệnh gọi mẫu

- Doanh nghiệp muốn xây dựng cộng đồng khách hàng trung thành (Owned Community) để giảm phụ thuộc vào chi phí quảng cáo.
- Group Facebook hoặc nhóm Zalo hiện tại bị 'chết' tương tác, toàn bài spam rao vặt hoặc thành viên vào rồi thoát.
- Cần quy trình kiểm duyệt, bộ luật cộng đồng và kịch bản seeding giữ nhịp thảo luận hàng ngày.

**Ví dụ câu lệnh gọi AI Agent (Prompt mẫu):**
- *"Áp dụng skill `mkt-community-facebook-zalo-growth` để thực hiện: Vận hành và tăng trưởng Cộng đồng Group Facebook và Zalo."*
- *"Kiểm tra dữ liệu đầu vào và lập checklist nghiệm thu cho nghiệp vụ Vận hành và tăng trưởng Cộng đồng Group Facebook và Zalo."*
- *"Hướng dẫn chi tiết từng bước và cảnh báo lỗi thường gặp khi làm Vận hành và tăng trưởng Cộng đồng Group Facebook và Zalo."*

## 3. Căn cứ pháp lý & Chuẩn nghiệp vụ

- Tiêu chuẩn Cộng đồng Facebook Groups và Quy định Nhóm/Cộng đồng Zalo (OA/Zalo Group 1.000 thành viên).
- Luật Bảo vệ dữ liệu cá nhân (không tự ý thu thập số điện thoại thành viên nhóm Zalo để spam hoặc bán cho bên thứ ba).
- Mô hình Vòng đời Cộng đồng (Khởi tạo - Tăng trưởng - Tự vận hành - Thương mại hóa).

## 4. Dữ liệu đầu vào cần chuẩn bị

| Trường dữ liệu | Mô tả & Yêu cầu cụ thể |
| :--- | :--- |
| **Chủ đề cộng đồng & Đối tượng** | Tên cộng đồng (hoặc định hướng đặt tên), tệp thành viên mục tiêu và lợi ích họ nhận được khi tham gia. |
| **Nền tảng chính** | Facebook Group (Công khai/Riêng tư), Zalo Group/Cộng đồng, hay kết hợp cả hai. |
| **Hiện trạng & Đội ngũ vận hành** | Số thành viên hiện tại, nhân sự quản trị viên (Admin/Mod) và tài sản quà tặng/tài liệu có sẵn. |
| **Mục tiêu chuyển đổi của nhóm** | Kéo traffic về website, chốt đơn livestream, thu thập Lead tư vấn hay giữ chân khách hàng cũ. |

**Mẫu JSON đầu vào (`input.json`):**
```json
{
  "Chủ đề cộng đồng & Đối tượng": "<Tên cộng đồng (hoặc định hướng đặt tên), tệp thà>",
  "Nền tảng chính": "<Facebook Group (Công khai/Riêng tư), Zalo Group/>",
  "Hiện trạng & Đội ngũ vận hành": "<Số thành viên hiện tại, nhân sự quản trị viên (A>",
  "Mục tiêu chuyển đổi của nhóm": "<Kéo traffic về website, chốt đơn livestream, thu>"
}
```

## 5. Quy trình thực hiện chi tiết từng bước

### Bước 1: Định vị Tên nhóm, Bộ luật và Câu hỏi xét duyệt thành viên
  - Đặt tên cộng đồng gắn với Lợi ích/Chủ đề chung (nên tránh đặt tên thuần thương hiệu ở giai đoạn đầu để dễ thu hút người mới qua tìm kiếm).
  - Thiết lập 3 câu hỏi xét duyệt vào Group Facebook (lọc nick ảo, nắm nhu cầu, thu thập email tự nguyện nếu có) và Nội quy nhóm ngắn gọn (5 điều).

### Bước 2: Thiết lập Nhịp nội dung tuần và Nghi thức chào đón (Onboarding)
  - Lập lịch chủ đề cố định theo ngày trong tuần (ví dụ: Thứ 2 Hỏi đáp chuyên gia, Thứ 4 Chia sẻ case thực tế, Thứ 6 Góc thanh lý/kết nối/tài liệu).
  - Tạo bài Ghim chào mừng thành viên mới hằng tuần kèm hướng dẫn các bài viết hay nhất cần đọc đầu tiên.

### Bước 3: Chiến lược Kéo thành viên chất lượng (Growth Loops)
  - Đặt link mời vào Group trên: Thiệp cảm ơn trong hộp hàng, Email sau mua, Ghim bình luận TikTok/Fanpage và Trang cảm ơn trên website.
  - Tổ chức các hoạt động có giá trị độc quyền chỉ có trong nhóm (Livestream hỏi đáp kín, Tặng tài liệu/Mẫu biểu, Ưu đãi thành viên).

### Bước 4: Kích hoạt Tương tác và Vinh danh Thành viên tích cực (Superfans)
  - Sử dụng các định dạng kích thảo luận: Bình chọn (Poll), Nhờ tư vấn tình huống thật, Tranh luận nhẹ nhàng 2 luồng ý kiến.
  - Gắn huy hiệu/vinh danh Thành viên đóng góp nổi bật hàng tháng để khuyến khích người dùng tự tạo nội dung (UGC).

### Bước 5: Kiểm soát Spam và Chuyển đổi bán hàng khéo léo
  - Cài đặt bộ lọc từ khóa tự động chặn link rác, từ khóa vi phạm và quy định khung giờ/ngày được phép đăng bài giới thiệu sản phẩm.
  - Bán hàng trong cộng đồng thông qua bài chia sẻ giải pháp thực tế, Review của chính thành viên và Flash Deal tri ân riêng cho nhóm.

## 6. Công thức, Định mức & Quy tắc kiểm soát

- Tỷ lệ Vàng Cộng đồng: 85% nội dung chia sẻ, hỏi đáp, kết nối giá trị thật - 15% thông tin bán hàng/ưu đãi của thương hiệu.
- Quy tắc Chống nhóm chết trên Zalo: Nhóm Zalo dễ bị trôi tin và gây phiền nếu spam; chỉ gửi thông báo quan trọng vào khung giờ cố định và chia nhóm theo cấp độ (Nhóm chung vs. Nhóm VIP/Khách đã mua).
- Quy tắc Xét duyệt 100%: Thà duyệt chậm và từ chối nick ảo/nick bán hàng dạo còn hơn để vào làm loãng chất lượng cộng đồng.

## 7. Lỗi thường gặp & Checklist nghiệm thu

### Lỗi thực tế cần tránh
- [!] Biến Group thành bãi rác quảng cáo hoặc chỉ toàn nhân viên công ty tự đăng bài tự khen nhau.
- [!] Add hàng loạt người lạ vào nhóm Zalo không xin phép khiến họ khó chịu, thoát nhóm và báo cáo spam.
- [!] Cho phép bán hàng quá sớm khi cộng đồng chưa đủ niềm tin và thói quen tương tác.

### Checklist đầu ra bắt buộc
- [ ] Bản thiết kế Cộng đồng (Tên nhóm, Mô tả, 5 Điều nội quy, 3 Câu hỏi duyệt thành viên).
- [ ] Lịch nội dung giữ nhịp tương tác theo tuần và 10 mẫu bài mồi kích thảo luận (Engagement Prompts).
- [ ] Kế hoạch thu hút thành viên từ các điểm chạm sẵn có (Bao bì, Fanpage, Email, Sự kiện).
- [ ] Quy trình kiểm duyệt spam và Kịch bản chuyển đổi bán hàng tự nhiên trong nhóm.

## 8. Hướng dẫn Cài đặt & Cấu trúc Kho

### Cài đặt trực tiếp vào dự án / công cụ AI
```bash
git clone https://github.com/vbc-official/mkt-community-facebook-zalo-growth.git
```

- **Antigravity Plugin:** chép thư mục này vào `%USERPROFILE%\.gemini\config\plugins\mkt-community-facebook-zalo-growth` (Windows) hoặc `~/.gemini/config/plugins/mkt-community-facebook-zalo-growth` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** chép `skills/mkt-community-facebook-zalo-growth/` vào `.agents/skills/mkt-community-facebook-zalo-growth` hoặc `.claude/skills/mkt-community-facebook-zalo-growth`.

### Cấu trúc tệp trong Repository
```text
mkt-community-facebook-zalo-growth/
├── SKILL.md                              # Hướng dẫn chuẩn cho AI Agent (YAML + 6 mục)
├── skills/mkt-community-facebook-zalo-growth/SKILL.md         # Bản tương thích Plugin/Agents
├── plugin.json                           # Metadata Antigravity Plugin
├── README.md                             # Tài liệu hướng dẫn đầy đủ
└── assets/icon.svg
```

## Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
