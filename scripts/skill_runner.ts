import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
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
};

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

export function buildDetailedAuditReport(payload: Record<string, unknown>): string {
  const summary = validateSkillInput(payload);
  const lines: string[] = [
    `# Audit Report: [${SKILL_SPEC.id}] ${SKILL_SPEC.title}`,
    `- Ready: ${summary.ready}`,
    `- Readiness: ${summary.readinessPercent}%`,
    `- Missing: ${summary.missingFields.join(", ") || "None"}`,
    "",
    "## Workflow Steps",
  ];
  SKILL_SPEC.workflowSteps.forEach((step, idx) => {
    lines.push(`${idx + 1}. **${step.stepTitle}**`);
    step.actions.forEach((a) => lines.push(`   - ${a}`));
  });
  lines.push("", "## Guardrails");
  SKILL_SPEC.rules.forEach((r) => lines.push(`- ${r}`));
  return lines.join("\n");
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
