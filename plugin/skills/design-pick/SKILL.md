---
name: design-pick
description: Form and feedback components — toast, snackbar with undo, confirm dialog, inline alert, tooltip, notification badge, skeleton loading, progress bar, empty state, copy feedback, validation, password visibility, autocomplete, one-time codes, character counts and switches. Use when the user asks to add or improve one of these (or "알림", "토스트", "확인창", "로딩", "빈 화면", "복사 완료", "자동완성", "인증번호", "글자 수", "스위치" etc.) in a web/React project. Gives when-to-use rules, timing/easing/accessibility tips and a reference React + Tailwind implementation.
---

# 유틸픽 디자인픽 (Design Pick)

자주 쓰는 입력·폼과 알림·피드백 패턴 16가지의 기준 모음이에요. 데모: https://utilpick.com/motion · MIT

## 쓰는 법

1. 사용자가 원하는 화면에 맞는 패턴을 아래 표에서 고르세요. 애매하면 각 문서의 "이럴 땐 다른 걸 써요"로 다시 고르세요(예: 실패 알림은 토스트가 아니라 인라인 알림).
2. 고른 패턴의 `references/<id>.md` 를 읽으세요. 쓰임, 구성, 요령(시간·곡선·접근성), React + Tailwind 컴포넌트, 데모 원본 HTML 이 있어요.
3. 사용자 프로젝트를 먼저 살펴 프레임워크·스타일 방식·색·글꼴·기존 컴포넌트를 따르세요. 비슷한 컴포넌트가 있으면 새로 만들지 말고 고치세요. 새 라이브러리는 설치하지 마세요.
4. 요령의 값(나타남/사라짐 시간, `cubic-bezier(.32,.72,0,1)`, transform·opacity 만 움직이기, prefers-reduced-motion, aria 속성)은 지키세요.
5. 끝나면 바꾼 파일과 확인 방법을 알려 주세요.

## 패턴

| id | 이름 | 한 줄 | 문서 |
|---|---|---|---|
| `toast` | 토스트 알림 (Toast) | 화면 아래에 잠깐 떴다가 저절로 사라지는 작은 알림이에요 | [references/toast.md](references/toast.md) |
| `snackbar-undo` | 실행 취소 스낵바 (Snackbar with undo) | 지우기 같은 일을 바로 해 버리고, 몇 초 동안 "되돌리기" 단추를 보여 주는 알림이에요 | [references/snackbar-undo.md](references/snackbar-undo.md) |
| `confirm-dialog` | 확인 대화상자 (Confirmation dialog) | 되돌릴 수 없는 일을 하기 전에 화면 가운데에서 한 번 더 묻는 창이에요 | [references/confirm-dialog.md](references/confirm-dialog.md) |
| `inline-alert` | 인라인 알림 (Inline alert) | 내용 사이에 자리를 차지하고 머무르는 알림 상자예요 | [references/inline-alert.md](references/inline-alert.md) |
| `tooltip` | 툴팁 (Tooltip) | 아이콘 단추에 마우스를 올리거나 키보드로 고르면 이름과 단축키를 작게 보여 주는 말풍선이에요 | [references/tooltip.md](references/tooltip.md) |
| `notification-badge` | 알림 배지 (Notification badge) | 종 아이콘 모서리에 읽지 않은 알림 수를 빨간 동그라미로 보여 줘요 | [references/notification-badge.md](references/notification-badge.md) |
| `skeleton-loading` | 스켈레톤 로딩 (Skeleton loading) | 내용이 들어올 자리를 회색 뼈대로 먼저 그려 두고 빛이 지나가게 하는 로딩 표시예요 | [references/skeleton-loading.md](references/skeleton-loading.md) |
| `upload-progress` | 진행 표시줄 (Progress bar) | 파일 올리기처럼 시간이 걸리는 일이 얼마나 됐는지 막대와 숫자로 보여 줘요 | [references/upload-progress.md](references/upload-progress.md) |
| `empty-state` | 빈 화면 안내 (Empty state) | 아직 아무것도 없는 목록에 그림·한 줄 설명·첫 행동 단추를 보여 주는 화면이에요 | [references/empty-state.md](references/empty-state.md) |
| `copy-feedback` | 복사 완료 표시 (Copy feedback) | 복사 단추를 누르면 그 자리에서 아이콘이 체크로 바뀌고 "복사됨"이 2초 동안 보여요 | [references/copy-feedback.md](references/copy-feedback.md) |
| `validation-input` | 검증 메시지 입력칸 (Inline validation) | 이메일 주소를 적고 칸을 벗어나면 바로 아래에 형식이 맞는지 알려 줘요 | [references/validation-input.md](references/validation-input.md) |
| `password-toggle` | 비밀번호 보기 (Password visibility toggle) | 가려진 비밀번호를 잠시 읽고 오타를 고칠 수 있어요 | [references/password-toggle.md](references/password-toggle.md) |
| `search-autocomplete` | 검색 자동완성 (Search autocomplete) | 도구 이름이 정확히 기억나지 않아도 찾을 수 있어요 | [references/search-autocomplete.md](references/search-autocomplete.md) |
| `verification-code` | 인증번호 입력 (Verification code) | 문자로 받은 여섯 자리 번호를 한 칸에 붙여 넣거나 직접 적는 양식이에요 | [references/verification-code.md](references/verification-code.md) |
| `character-count` | 글자 수 세기 입력 (Character count) | 도구 모음에 붙일 짧은 소개처럼 분량이 정해진 글을 쓸 때, 쓴 글자 수와 한도를 입력칸 바로 아래에 보여 줘요 | [references/character-count.md](references/character-count.md) |
| `toggle-switch` | 토글 스위치 (Toggle switch) | 글 편집기에서 줄 번호를 보이거나 감출 때처럼 켜는 즉시 바뀌는 설정에 써요 | [references/toggle-switch.md](references/toggle-switch.md) |

최신 내용은 MCP 서버(`https://utilpick.com/api/mcp`)의 `get_design_pattern` 으로도 받을 수 있어요.
