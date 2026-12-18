#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="167"
SKILL_SLUG="mkt-community-facebook-zalo-growth"
REPO_URL="https://github.com/vbc-official/mkt-community-facebook-zalo-growth.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Chủ đề cộng đồng & Đối tượng" "Tên cộng đồng (hoặc định hướng đặt tên), tệp thành viên mục tiêu và lợi ích họ nhận được khi tham gia."
  printf '  - %s: %s\n' "Nền tảng chính" "Facebook Group (Công khai/Riêng tư), Zalo Group/Cộng đồng, hay kết hợp cả hai."
  printf '  - %s: %s\n' "Hiện trạng & Đội ngũ vận hành" "Số thành viên hiện tại, nhân sự quản trị viên (Admin/Mod) và tài sản quà tặng/tài liệu có sẵn."
  printf '  - %s: %s\n' "Mục tiêu chuyển đổi của nhóm" "Kéo traffic về website, chốt đơn livestream, thu thập Lead tư vấn hay giữ chân khách hàng cũ."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Bản thiết kế Cộng đồng (Tên nhóm, Mô tả, 5 Điều nội quy, 3 Câu hỏi duyệt thành viên)."
  printf '%s\n' "2. [ ] Lịch nội dung giữ nhịp tương tác theo tuần và 10 mẫu bài mồi kích thảo luận (Engagement Prompts)."
  printf '%s\n' "3. [ ] Kế hoạch thu hút thành viên từ các điểm chạm sẵn có (Bao bì, Fanpage, Email, Sự kiện)."
  printf '%s\n' "4. [ ] Quy trình kiểm duyệt spam và Kịch bản chuyển đổi bán hàng tự nhiên trong nhóm."
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
