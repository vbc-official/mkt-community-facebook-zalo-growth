<#
.SYNOPSIS
PowerShell runner for standalone skill repository mkt-community-facebook-zalo-growth.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/mkt-community-facebook-zalo-growth'
)

$ErrorActionPreference = 'Stop'
$SkillId = '167'
$SkillSlug = 'mkt-community-facebook-zalo-growth'
$RepoUrl = 'https://github.com/vbc-official/mkt-community-facebook-zalo-growth.git'

$RequiredInputs = @(
    @{ Field = 'Chủ đề cộng đồng & Đối tượng'; Detail = 'Tên cộng đồng (hoặc định hướng đặt tên), tệp thành viên mục tiêu và lợi ích họ nhận được khi tham gia.' },
    @{ Field = 'Nền tảng chính'; Detail = 'Facebook Group (Công khai/Riêng tư), Zalo Group/Cộng đồng, hay kết hợp cả hai.' },
    @{ Field = 'Hiện trạng & Đội ngũ vận hành'; Detail = 'Số thành viên hiện tại, nhân sự quản trị viên (Admin/Mod) và tài sản quà tặng/tài liệu có sẵn.' },
    @{ Field = 'Mục tiêu chuyển đổi của nhóm'; Detail = 'Kéo traffic về website, chốt đơn livestream, thu thập Lead tư vấn hay giữ chân khách hàng cũ.' }
)
$Checklist = @(
    'Bản thiết kế Cộng đồng (Tên nhóm, Mô tả, 5 Điều nội quy, 3 Câu hỏi duyệt thành viên).',
    'Lịch nội dung giữ nhịp tương tác theo tuần và 10 mẫu bài mồi kích thảo luận (Engagement Prompts).',
    'Kế hoạch thu hút thành viên từ các điểm chạm sẵn có (Bao bì, Fanpage, Email, Sự kiện).',
    'Quy trình kiểm duyệt spam và Kịch bản chuyển đổi bán hàng tự nhiên trong nhóm.'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Vận hành và tăng trưởng Cộng đồng Group Facebook và Zalo'
            Category = 'SEO, Nội dung, Social & Thương hiệu'
            RequiredInputs = $RequiredInputs.Count
            ChecklistItems = $Checklist.Count
            CloneCommand = "git clone $RepoUrl $TargetDir"
        } | Format-List
    }
    'Checklist' {
        for ($i = 0; $i -lt $Checklist.Count; $i++) {
            Write-Output ("{0}. [ ] {1}" -f ($i + 1), $Checklist[$i])
        }
    }
    'Template' {
        $outPath = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($item in $RequiredInputs) { $tpl[$item.Field] = '' }
        $tpl | ConvertTo-Json -Depth 4 | Set-Content -Path $outPath -Encoding UTF8
        Write-Output "Created template at $outPath"
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide an existing JSON file via -Path." }
        $payload = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @()
        $present = @()
        foreach ($item in $RequiredInputs) {
            $f = $item.Field
            $val = $payload.$f
            if ($null -eq $val -or [string]::IsNullOrWhiteSpace([string]$val)) { $missing += $f } else { $present += $f }
        }
        [PSCustomObject]@{ Skill = $SkillSlug; Ready = ($missing.Count -eq 0); Present = $present; Missing = $missing } | ConvertTo-Json -Depth 4
        if ($missing.Count -gt 0) { exit 2 }
    }
    'InstallLocal' {
        git clone $RepoUrl $TargetDir
    }
}
