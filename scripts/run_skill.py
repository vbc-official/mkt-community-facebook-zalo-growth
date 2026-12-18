#!/usr/bin/env python3
"""Python runner and input validator for mkt-community-facebook-zalo-growth."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
  "id": "167",
  "slug": "mkt-community-facebook-zalo-growth",
  "title": "Vận hành và tăng trưởng Cộng đồng Group Facebook và Zalo",
  "description": "Thiết kế chiến lược xây dựng, tăng trưởng thành viên chất lượng, giữ lửa tương tác và chuyển đổi doanh thu bền vững trên Cộng đồng Group Facebook và Nhóm/Cộng đồng Zalo tại Việt Nam.",
  "category": "SEO, Nội dung, Social & Thương hiệu",
  "language": "vi",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "Chủ đề cộng đồng & Đối tượng",
      "detail": "Tên cộng đồng (hoặc định hướng đặt tên), tệp thành viên mục tiêu và lợi ích họ nhận được khi tham gia."
    },
    {
      "field": "Nền tảng chính",
      "detail": "Facebook Group (Công khai/Riêng tư), Zalo Group/Cộng đồng, hay kết hợp cả hai."
    },
    {
      "field": "Hiện trạng & Đội ngũ vận hành",
      "detail": "Số thành viên hiện tại, nhân sự quản trị viên (Admin/Mod) và tài sản quà tặng/tài liệu có sẵn."
    },
    {
      "field": "Mục tiêu chuyển đổi của nhóm",
      "detail": "Kéo traffic về website, chốt đơn livestream, thu thập Lead tư vấn hay giữ chân khách hàng cũ."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Định vị Tên nhóm, Bộ luật và Câu hỏi xét duyệt thành viên",
      "actions": [
        "Đặt tên cộng đồng gắn với Lợi ích/Chủ đề chung (nên tránh đặt tên thuần thương hiệu ở giai đoạn đầu để dễ thu hút người mới qua tìm kiếm).",
        "Thiết lập 3 câu hỏi xét duyệt vào Group Facebook (lọc nick ảo, nắm nhu cầu, thu thập email tự nguyện nếu có) và Nội quy nhóm ngắn gọn (5 điều)."
      ]
    },
    {
      "stepTitle": "Thiết lập Nhịp nội dung tuần và Nghi thức chào đón (Onboarding)",
      "actions": [
        "Lập lịch chủ đề cố định theo ngày trong tuần (ví dụ: Thứ 2 Hỏi đáp chuyên gia, Thứ 4 Chia sẻ case thực tế, Thứ 6 Góc thanh lý/kết nối/tài liệu).",
        "Tạo bài Ghim chào mừng thành viên mới hằng tuần kèm hướng dẫn các bài viết hay nhất cần đọc đầu tiên."
      ]
    },
    {
      "stepTitle": "Chiến lược Kéo thành viên chất lượng (Growth Loops)",
      "actions": [
        "Đặt link mời vào Group trên: Thiệp cảm ơn trong hộp hàng, Email sau mua, Ghim bình luận TikTok/Fanpage và Trang cảm ơn trên website.",
        "Tổ chức các hoạt động có giá trị độc quyền chỉ có trong nhóm (Livestream hỏi đáp kín, Tặng tài liệu/Mẫu biểu, Ưu đãi thành viên)."
      ]
    },
    {
      "stepTitle": "Kích hoạt Tương tác và Vinh danh Thành viên tích cực (Superfans)",
      "actions": [
        "Sử dụng các định dạng kích thảo luận: Bình chọn (Poll), Nhờ tư vấn tình huống thật, Tranh luận nhẹ nhàng 2 luồng ý kiến.",
        "Gắn huy hiệu/vinh danh Thành viên đóng góp nổi bật hàng tháng để khuyến khích người dùng tự tạo nội dung (UGC)."
      ]
    },
    {
      "stepTitle": "Kiểm soát Spam và Chuyển đổi bán hàng khéo léo",
      "actions": [
        "Cài đặt bộ lọc từ khóa tự động chặn link rác, từ khóa vi phạm và quy định khung giờ/ngày được phép đăng bài giới thiệu sản phẩm.",
        "Bán hàng trong cộng đồng thông qua bài chia sẻ giải pháp thực tế, Review của chính thành viên và Flash Deal tri ân riêng cho nhóm."
      ]
    }
  ],
  "rules": [
    "Tỷ lệ Vàng Cộng đồng: 85% nội dung chia sẻ, hỏi đáp, kết nối giá trị thật - 15% thông tin bán hàng/ưu đãi của thương hiệu.",
    "Quy tắc Chống nhóm chết trên Zalo: Nhóm Zalo dễ bị trôi tin và gây phiền nếu spam; chỉ gửi thông báo quan trọng vào khung giờ cố định và chia nhóm theo cấp độ (Nhóm chung vs. Nhóm VIP/Khách đã mua).",
    "Quy tắc Xét duyệt 100%: Thà duyệt chậm và từ chối nick ảo/nick bán hàng dạo còn hơn để vào làm loãng chất lượng cộng đồng."
  ],
  "pitfalls": [
    "Biến Group thành bãi rác quảng cáo hoặc chỉ toàn nhân viên công ty tự đăng bài tự khen nhau.",
    "Add hàng loạt người lạ vào nhóm Zalo không xin phép khiến họ khó chịu, thoát nhóm và báo cáo spam.",
    "Cho phép bán hàng quá sớm khi cộng đồng chưa đủ niềm tin và thói quen tương tác."
  ],
  "checklist": [
    "Bản thiết kế Cộng đồng (Tên nhóm, Mô tả, 5 Điều nội quy, 3 Câu hỏi duyệt thành viên).",
    "Lịch nội dung giữ nhịp tương tác theo tuần và 10 mẫu bài mồi kích thảo luận (Engagement Prompts).",
    "Kế hoạch thu hút thành viên từ các điểm chạm sẵn có (Bao bì, Fanpage, Email, Sự kiện).",
    "Quy trình kiểm duyệt spam và Kịch bản chuyển đổi bán hàng tự nhiên trong nhóm."
  ]
}""")


def build_template() -> Dict[str, str]:
    """Create starter JSON keyed by every required field."""
    return {item["field"]: "" for item in SKILL_SPEC["inputsRequired"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Validate input JSON against required fields."""
    missing: List[str] = []
    present: List[str] = []
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    total = len(SKILL_SPEC["inputsRequired"])
    score = round((len(present) / total) * 100, 1) if total else 100.0
    return {
        "skill": SKILL_SPEC["slug"],
        "ready": len(missing) == 0,
        "readinessPercent": score,
        "presentFields": present,
        "missingFields": missing,
    }


def render_runbook(payload: Dict[str, Any]) -> str:
    """Render structured Markdown runbook from supplied inputs."""
    lines = [
        f"# Runbook: [{SKILL_SPEC['id']}] {SKILL_SPEC['title']}",
        f"- Category: {SKILL_SPEC['category']}",
        "",
        "## Provided Inputs",
    ]
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        lines.append(f"- **{field}**: {payload.get(field, '<missing>')}")
    lines.append("")
    lines.append("## Workflow Steps")
    for idx, step in enumerate(SKILL_SPEC["workflowSteps"], start=1):
        lines.append(f"{idx}. **{step['stepTitle']}**")
        for act in step["actions"]:
            lines.append(f"   - {act}")
    lines.append("")
    lines.append("## Checklist")
    for chk in SKILL_SPEC["checklist"]:
        lines.append(f"- [ ] {chk}")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--checklist", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    parser.add_argument("--runbook", metavar="FILE")
    args = parser.parse_args()

    if args.template:
        out_path = Path(args.template)
        out_path.write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote starter input template to {out_path}")
        return 0
    if args.validate:
        data = json.loads(Path(args.validate).read_text(encoding="utf-8"))
        report = validate_payload(data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    if args.runbook:
        data = json.loads(Path(args.runbook).read_text(encoding="utf-8"))
        print(render_runbook(data))
        return 0
    if args.checklist:
        for idx, chk in enumerate(SKILL_SPEC["checklist"], start=1):
            print(f"{idx}. [ ] {chk}")
        return 0

    print(json.dumps({
        "id": SKILL_SPEC["id"],
        "slug": SKILL_SPEC["slug"],
        "title": SKILL_SPEC["title"],
        "category": SKILL_SPEC["category"],
        "requiredInputCount": len(SKILL_SPEC["inputsRequired"]),
        "workflowStepCount": len(SKILL_SPEC["workflowSteps"]),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
