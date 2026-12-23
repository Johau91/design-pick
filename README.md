# 디자인픽 Design Pick

[![Indexed on TensorBlock MCP Index](https://mcp-index.tensorblock.co/v1/servers/github-johau91-design-pick-66889cf6/badge.svg)](https://www.tensorblock.co/mcp/servers/github-johau91-design-pick-66889cf6)

**바이브코딩으로 UI 만들 때 붙여 넣는 화면 패턴 모음.** 검색 자동완성, 인증번호 입력, 토스트처럼 자주 만드는 UI 16가지를 패턴마다 이렇게 담았어요.

- 언제 쓰고 언제 피하는지
- 잘 만드는 요령: 시간, 곡선, 접근성
- **React + Tailwind 컴포넌트**: 파일 하나라 복사해 바로 써요.
- **Claude Code·Cursor·ChatGPT 프롬프트**: 내 프로젝트, React, Next.js 판이 있어요.

눌러 보는 데모는 [utilpick.com/motion](https://utilpick.com/motion) 에 있어요. MIT 라이선스라 상업적으로도 자유롭게 쓰세요.

## 패턴

| 미리보기 | 패턴 | 한 줄 | 보기 |
|---|---|---|---|
| <img src="previews/toast.gif" width="200" alt=""> | **[토스트 알림](patterns/toast)**<br>Toast | 화면 아래에 잠깐 떴다가 저절로 사라지는 작은 알림이에요. | [데모](https://utilpick.com/motion/ui/toast) · [React](patterns/toast/Toast.tsx) |
| <img src="previews/snackbar-undo.gif" width="200" alt=""> | **[실행 취소 스낵바](patterns/snackbar-undo)**<br>Snackbar with undo | 지우기 같은 일을 바로 해 버리고, 몇 초 동안 "되돌리기" 단추를 보여 주는 알림이에요. | [데모](https://utilpick.com/motion/ui/snackbar-undo) · [React](patterns/snackbar-undo/SnackbarUndo.tsx) |
| <img src="previews/confirm-dialog.gif" width="200" alt=""> | **[확인 대화상자](patterns/confirm-dialog)**<br>Confirmation dialog | 되돌릴 수 없는 일을 하기 전에 화면 가운데에서 한 번 더 묻는 창이에요. | [데모](https://utilpick.com/motion/ui/confirm-dialog) · [React](patterns/confirm-dialog/ConfirmDialog.tsx) |
| <img src="previews/inline-alert.gif" width="200" alt=""> | **[인라인 알림](patterns/inline-alert)**<br>Inline alert | 내용 사이에 자리를 차지하고 머무르는 알림 상자예요. | [데모](https://utilpick.com/motion/ui/inline-alert) · [React](patterns/inline-alert/InlineAlert.tsx) |
| <img src="previews/tooltip.gif" width="200" alt=""> | **[툴팁](patterns/tooltip)**<br>Tooltip | 아이콘 단추에 마우스를 올리거나 키보드로 고르면 이름과 단축키를 작게 보여 주는 말풍선이에요. | [데모](https://utilpick.com/motion/ui/tooltip) · [React](patterns/tooltip/Tooltip.tsx) |
| <img src="previews/notification-badge.gif" width="200" alt=""> | **[알림 배지](patterns/notification-badge)**<br>Notification badge | 종 아이콘 모서리에 읽지 않은 알림 수를 빨간 동그라미로 보여 줘요. | [데모](https://utilpick.com/motion/ui/notification-badge) · [React](patterns/notification-badge/NotificationBadge.tsx) |
| <img src="previews/skeleton-loading.gif" width="200" alt=""> | **[스켈레톤 로딩](patterns/skeleton-loading)**<br>Skeleton loading | 내용이 들어올 자리를 회색 뼈대로 먼저 그려 두고 빛이 지나가게 하는 로딩 표시예요. | [데모](https://utilpick.com/motion/ui/skeleton-loading) · [React](patterns/skeleton-loading/SkeletonLoading.tsx) |
| <img src="previews/upload-progress.gif" width="200" alt=""> | **[진행 표시줄](patterns/upload-progress)**<br>Progress bar | 파일 올리기처럼 시간이 걸리는 일이 얼마나 됐는지 막대와 숫자로 보여 줘요. | [데모](https://utilpick.com/motion/ui/upload-progress) · [React](patterns/upload-progress/UploadProgress.tsx) |
| <img src="previews/empty-state.gif" width="200" alt=""> | **[빈 화면 안내](patterns/empty-state)**<br>Empty state | 아직 아무것도 없는 목록에 그림·한 줄 설명·첫 행동 단추를 보여 주는 화면이에요. | [데모](https://utilpick.com/motion/ui/empty-state) · [React](patterns/empty-state/EmptyState.tsx) |
| <img src="previews/copy-feedback.gif" width="200" alt=""> | **[복사 완료 표시](patterns/copy-feedback)**<br>Copy feedback | 복사 단추를 누르면 그 자리에서 아이콘이 체크로 바뀌고 "복사됨"이 2초 동안 보여요. | [데모](https://utilpick.com/motion/ui/copy-feedback) · [React](patterns/copy-feedback/CopyFeedback.tsx) |
| <img src="previews/validation-input.gif" width="200" alt=""> | **[검증 메시지 입력칸](patterns/validation-input)**<br>Inline validation | 이메일 주소를 적고 칸을 벗어나면 바로 아래에 형식이 맞는지 알려 줘요. | [데모](https://utilpick.com/motion/ui/validation-input) · [React](patterns/validation-input/ValidationInput.tsx) |
| <img src="previews/password-toggle.gif" width="200" alt=""> | **[비밀번호 보기](patterns/password-toggle)**<br>Password visibility toggle | 가려진 비밀번호를 잠시 읽고 오타를 고칠 수 있어요. | [데모](https://utilpick.com/motion/ui/password-toggle) · [React](patterns/password-toggle/PasswordToggle.tsx) |
| <img src="previews/search-autocomplete.gif" width="200" alt=""> | **[검색 자동완성](patterns/search-autocomplete)**<br>Search autocomplete | 도구 이름이 정확히 기억나지 않아도 찾을 수 있어요. | [데모](https://utilpick.com/motion/ui/search-autocomplete) · [React](patterns/search-autocomplete/SearchAutocomplete.tsx) |
| <img src="previews/verification-code.gif" width="200" alt=""> | **[인증번호 입력](patterns/verification-code)**<br>Verification code | 문자로 받은 여섯 자리 번호를 한 칸에 붙여 넣거나 직접 적는 양식이에요. | [데모](https://utilpick.com/motion/ui/verification-code) · [React](patterns/verification-code/VerificationCode.tsx) |
| <img src="previews/character-count.gif" width="200" alt=""> | **[글자 수 세기 입력](patterns/character-count)**<br>Character count | 도구 모음에 붙일 짧은 소개처럼 분량이 정해진 글을 쓸 때, 쓴 글자 수와 한도를 입력칸 바로 아래에 보여 줘요. | [데모](https://utilpick.com/motion/ui/character-count) · [React](patterns/character-count/CharacterCount.tsx) |
| <img src="previews/toggle-switch.gif" width="200" alt=""> | **[토글 스위치](patterns/toggle-switch)**<br>Toggle switch | 글 편집기에서 줄 번호를 보이거나 감출 때처럼 켜는 즉시 바뀌는 설정에 써요. | [데모](https://utilpick.com/motion/ui/toggle-switch) · [React](patterns/toggle-switch/ToggleSwitch.tsx) |

## AI 도구에 연결하기

**Claude Code 플러그인** (스킬 + MCP)

```
/plugin marketplace add Johau91/design-pick
/plugin install design-pick@design-pick
```

연결해 두면 "토스트 알림 넣어 줘"라고만 해도 AI 가 이 요령대로 내 프로젝트에 맞춰 만들어요.

**MCP 서버만** — 무료, 로그인 없음

```
claude mcp add --transport http utilpick-design-pick https://utilpick.com/api/mcp
```

Cursor 는 `.cursor/mcp.json` 에 넣으세요.

```json
{ "mcpServers": { "utilpick-design-pick": { "url": "https://utilpick.com/api/mcp" } } }
```

도구는 두 개예요: `list_design_patterns`(목록), `get_design_pattern`(요령·프롬프트·코드).

Glama 커넥터 목록에도 올라가 있어요: [UtilPick Design Pick](https://glama.ai/mcp/connectors/kr.jhu/design-pick).

**그 밖의 AI 도구** — [patterns.json](patterns.json) · [llms.txt](https://utilpick.com/llms.txt)

## 직접 돌려 보기

```
npm install
npm run dev   # playground: 모든 패턴, 밝은·어두운 화면
```

## 기여

새 패턴 제안이나 고칠 점은 이슈로 남겨 주세요. 프롬프트·요령·데모는 [유틸픽](https://utilpick.com)에서 만들어 이 저장소로 내보내고, React 컴포넌트는 이 저장소에서 바로 고쳐요.

---

**English** — Design Pick is a set of 16 common form and feedback patterns, including autocomplete, verification codes and alerts. Each comes with when-to-use rules, craft tips (timing, easing, a11y), a copy-paste **React + Tailwind** component, and build prompts for Claude Code / Cursor. Use it as a Claude Code plugin or via the MCP server `https://utilpick.com/api/mcp`. Live demos: https://utilpick.com/motion. MIT.
