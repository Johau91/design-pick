# 비밀번호 보기 (Password visibility toggle)

> 가려진 비밀번호를 잠시 읽고 오타를 고칠 수 있어요. 같은 입력칸 오른쪽의 보기와 숨기기 단추로 표시 방식만 바꿔서 길게 쓴 값을 다시 적을 필요가 없어요.

- 묶음: 입력·폼
- 데모: https://utilpick.com/motion/ui/password-toggle

## 이럴 때 써요

- 작은 휴대폰 키보드에서 대문자와 기호가 섞인 비밀번호를 직접 입력할 때
- 가입 화면에서 비밀번호를 한 번만 적고 사용자가 직접 철자를 확인할 수 있게 할 때
- 로그인에 실패한 사람이 입력한 값을 모두 지우기 전에 오타부터 확인하려 할 때

## 이럴 땐 다른 걸 써요

- 잠깐 쓰는 숫자 여섯 자리를 문자로 받았다면 → 인증번호 입력
- 길이나 필수 문자 조건을 만족했는지 알려 줄 때는 → 검증 메시지 입력칸
- 한 번 발급한 키를 다른 곳에 옮기기만 한다면 → 복사 완료 표시

## 무엇으로 이루어지나

- 비밀번호라고 알려 주는 이름표
- 처음엔 내용을 가려 두는 입력칸
- 다음 동작을 적은 보기·숨기기 단추
- 데모에서 쓸 값에 대한 안내

## 잘 만드는 요령

1. 입력칸을 두 개 만들어 값을 복사하면 자동 완성으로 들어온 값이나 사용자가 수정한 내용이 어긋나기 쉬워요. 한 칸을 유지한 채 type만 password와 text 사이에서 바꿔요.
2. 눈 모양만 보고는 지금 보인다는 뜻인지, 누르면 보인다는 뜻인지 헷갈릴 수 있어요. 가려져 있을 때는 보기, 드러났을 때는 숨기기처럼 누르면 할 일을 적어요.
3. 단추에는 type="button"을 명시해 폼 안에서도 누르는 순간 로그인이 시도되지 않게 해요. Tab으로 입력칸에서 단추로 이동한 다음 스페이스로도 조작할 수 있어야 해요.
4. 단추의 너비를 긴 문구에 맞춰 고정하고 입력칸 오른쪽에 그만큼 여백을 둬요. 긴 비밀번호의 마지막 글자가 숨기기 단추에 가려지지 않는지도 확인해요.

## React + Tailwind 컴포넌트

```tsx
// 비밀번호 보기 — 한 입력칸의 표시 방식만 바꿔 철자를 확인해요.
// 쓰는 법: <PasswordToggle name="password" autoComplete="current-password" /> · 가입할 때는 new-password
// React + Tailwind v4 · MIT · 유틸픽 디자인픽 https://utilpick.com/motion/ui/password-toggle
'use client';

import { useId, useState } from 'react';

export type PasswordToggleProps = {
  name?: string;
  label?: string;
  hint?: string;
  placeholder?: string;
  autoComplete?: 'current-password' | 'new-password' | 'off';
};

export function PasswordToggle({ name, label = '비밀번호', hint, placeholder, autoComplete = 'current-password' }: PasswordToggleProps) {
  const id = useId();
  const [visible, setVisible] = useState(false);
  const action = visible ? '숨기기' : '보기';

  return (
    <div className="grid w-full max-w-[320px] min-w-0 gap-2">
      <label htmlFor={id} className="text-[14px] leading-[1.5] font-semibold">{label}</label>
      <div className="relative min-w-0">
        <input
          id={id}
          name={name}
          type={visible ? 'text' : 'password'}
          autoComplete={autoComplete}
          autoCapitalize="none"
          spellCheck={false}
          placeholder={placeholder}
          aria-describedby={hint ? id + '-hint' : undefined}
          className="block h-11 w-full min-w-0 rounded-xl border border-[#6b6b76] bg-white pr-[68px] pl-3 text-[16px] leading-[1.5] placeholder:text-[#6b6b76] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0485f7] dark:border-[#a1a1aa] dark:bg-[#1b1b20] dark:placeholder:text-[#a1a1aa] [&::-ms-reveal]:hidden"
        />
        <button
          type="button"
          aria-controls={id}
          aria-label={label + ' ' + action}
          onClick={() => setVisible(current => !current)}
          className="absolute top-0 right-0 h-11 w-16 cursor-pointer rounded-xl bg-transparent p-0 text-[14px] leading-[1.5] font-semibold text-[#1e63ae] focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-[#0485f7] dark:text-[#61a8fc]"
        >
          {action}
        </button>
      </div>
      {hint && <span id={id + '-hint'} className="text-[13px] leading-[1.5] text-[#6b6b76] dark:text-[#a1a1aa]">{hint}</span>}
    </div>
  );
}

export default function PasswordToggleDemo() {
  return <PasswordToggle autoComplete="off" placeholder="예시 비밀번호" hint="실제 비밀번호 대신 예시를 입력해 보세요." />;
}
```

## AI 에게 시키는 프롬프트

Claude Code·Cursor·ChatGPT 에 붙여 넣으세요. 본문은 같고 끝의 조건만 다릅니다.

### 내 프로젝트

Claude Code·Cursor 처럼 내 프로젝트를 여는 AI 에 붙여 넣으면, 프로젝트가 쓰는 방식(React·Vue, Tailwind 등)과 색·글꼴에 맞춰 넣어 줘요.

```text
비밀번호를 적고 오타를 직접 확인하는 예시를 만들어 줘. 너비는 최대 320px, 14px 이름표 아래에 높이 44px, 모서리 12px 입력칸을 두고 오른쪽 안쪽에 파란 글씨의 보기 단추를 놓아 줘. 처음엔 비밀번호를 가리고, 단추를 누르면 기존 input의 type만 text로 바꿔 내용을 보이고 단추에는 숨기기라고 적어. 한 번 더 누르면 다시 가려 줘. 버튼은 type="button"으로 두고 읽기 프로그램에는 비밀번호 보기 또는 비밀번호 숨기기로 알려 줘. 단추 너비와 입력칸 오른쪽 여백을 고정하고 예시 값만 입력하라는 안내를 넣어. 입력값을 저장하거나 전송하지 마. 조건: 지금 열려 있는 내 프로젝트에 넣어 줘. 먼저 프로젝트가 쓰는 프레임워크, 스타일 방식(Tailwind·CSS 모듈 등), 색·글꼴·모서리 같은 디자인 값, 이미 있는 컴포넌트를 살펴보고 그 방식 그대로 새 컴포넌트를 만들어. 비슷한 컴포넌트가 이미 있으면 새로 만들지 말고 그걸 고쳐. 새 라이브러리는 설치하지 마. 움직임은 transform·opacity 만 쓰고, prefers-reduced-motion 이 켜져 있으면 움직임을 끄고 결과만 보여 줘. 밝은 화면과 어두운 화면 둘 다 맞추고, 폰 폭 320px 에서도 깨지지 않게. 키보드로도 쓸 수 있게 하고 포커스 링이 보이게 해 줘. 다 만들면 어느 파일을 바꿨고 어디서 확인하면 되는지 알려 줘. 참고 구현(데모 원본 코드·요령): https://utilpick.com/design-pick/password-toggle.md — 웹을 읽을 수 있으면 열어서 크기·시간·곡선 값을 맞춰.
```

### React + Tailwind

React 와 Tailwind CSS 를 쓰는 프로젝트에 넣을 컴포넌트 한 파일(.tsx)로 받아요.

```text
비밀번호를 적고 오타를 직접 확인하는 예시를 만들어 줘. 너비는 최대 320px, 14px 이름표 아래에 높이 44px, 모서리 12px 입력칸을 두고 오른쪽 안쪽에 파란 글씨의 보기 단추를 놓아 줘. 처음엔 비밀번호를 가리고, 단추를 누르면 기존 input의 type만 text로 바꿔 내용을 보이고 단추에는 숨기기라고 적어. 한 번 더 누르면 다시 가려 줘. 버튼은 type="button"으로 두고 읽기 프로그램에는 비밀번호 보기 또는 비밀번호 숨기기로 알려 줘. 단추 너비와 입력칸 오른쪽 여백을 고정하고 예시 값만 입력하라는 안내를 넣어. 입력값을 저장하거나 전송하지 마. 조건: React + TypeScript 함수 컴포넌트 한 파일(.tsx)로 만들고, 스타일은 Tailwind CSS 클래스로만 써. 외부 UI·애니메이션 라이브러리는 쓰지 말고 상태는 useState·useEffect 로 다뤄. 움직임은 transform·opacity 만 쓰고, motion-reduce: 클래스로 prefers-reduced-motion 일 때 움직임을 꺼. 어두운 화면은 dark: 클래스로 맞추고, 폰 폭 320px 에서도 깨지지 않게. 키보드로도 쓸 수 있게 하고 focus-visible 링이 보이게 해 줘. 강조색은 파랑(#0485F7). 컴포넌트를 쓰는 예시(App.tsx)도 함께 보여 줘. 참고 구현(데모 원본 코드·요령): https://utilpick.com/design-pick/password-toggle.md — 웹을 읽을 수 있으면 열어서 크기·시간·곡선 값을 맞춰.
```

### Next.js

Next.js(App Router) 프로젝트의 components 폴더에 넣을 클라이언트 컴포넌트로 받아요.

```text
비밀번호를 적고 오타를 직접 확인하는 예시를 만들어 줘. 너비는 최대 320px, 14px 이름표 아래에 높이 44px, 모서리 12px 입력칸을 두고 오른쪽 안쪽에 파란 글씨의 보기 단추를 놓아 줘. 처음엔 비밀번호를 가리고, 단추를 누르면 기존 input의 type만 text로 바꿔 내용을 보이고 단추에는 숨기기라고 적어. 한 번 더 누르면 다시 가려 줘. 버튼은 type="button"으로 두고 읽기 프로그램에는 비밀번호 보기 또는 비밀번호 숨기기로 알려 줘. 단추 너비와 입력칸 오른쪽 여백을 고정하고 예시 값만 입력하라는 안내를 넣어. 입력값을 저장하거나 전송하지 마. 조건: Next.js(App Router) 프로젝트에 넣을 거야. components/ 폴더에 둘 TypeScript 컴포넌트로 만들고 맨 위에 "use client" 를 붙여. 스타일은 Tailwind CSS 클래스로 쓰고, 외부 UI·애니메이션 라이브러리는 쓰지 마. 움직임은 transform·opacity 만 쓰고, motion-reduce: 클래스로 prefers-reduced-motion 일 때 움직임을 꺼. 어두운 화면은 dark: 클래스로 맞추고, 폰 폭 320px 에서도 깨지지 않게. 키보드로도 쓸 수 있게 하고 focus-visible 링이 보이게 해 줘. 강조색은 파랑(#0485F7). app/page.tsx 에서 쓰는 예시도 함께 보여 줘. 참고 구현(데모 원본 코드·요령): https://utilpick.com/design-pick/password-toggle.md — 웹을 읽을 수 있으면 열어서 크기·시간·곡선 값을 맞춰.
```

## 참고 구현 (데모 원본 HTML)

```html
<!doctype html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>비밀번호 보기 — 유틸픽 디자인픽</title>
<style>
/* 바탕 — 밝은 화면 기본, 기기 설정이 어두우면 어두운 화면. <html class="dark"> 나 "light" 로 고정할 수 있어요. */
:root{color-scheme:light;--bg:#f7f7f8;--surface:#ffffff;--surface-2:#f0f0f2;--surface-3:#e6e6ea;--fg:#18181b;--muted:#6b6b76;--border:#e4e4e7;
  --accent:#0485f7;--accent-hover:#2b97f8;--accent-fg:#fcfcfc;--accent-soft:rgba(4,133,247,.14);--accent-soft-fg:#1e63ae;
  --success:#12a150;--success-soft:rgba(18,161,80,.14);--success-soft-fg:#0e7a3d;
  --warning:#e8930c;--warning-soft:rgba(245,165,36,.18);--warning-soft-fg:#8a5300;
  --danger:#e5484d;--danger-soft:rgba(229,72,77,.14);--danger-soft-fg:#b4232a;
  --shadow-surface:0 2px 4px rgba(0,0,0,.04),0 1px 2px rgba(0,0,0,.06),0 0 1px rgba(0,0,0,.06);
  --shadow-float:0 2px 8px rgba(0,0,0,.06),0 -6px 12px rgba(0,0,0,.03),0 14px 28px rgba(0,0,0,.08);
  --shine:rgba(255,255,255,.65);
  --ease:cubic-bezier(.32,.72,0,1);}
@media (prefers-color-scheme:dark){:root:not(.light){color-scheme:dark;--bg:#0e0e11;--surface:#1b1b20;--surface-2:#25252b;--surface-3:#303037;--fg:#fafafa;--muted:#a1a1aa;--border:#2e2e35;
  --accent:#0485f7;--accent-hover:#2b97f8;--accent-fg:#fcfcfc;--accent-soft:rgba(4,133,247,.2);--accent-soft-fg:#61a8fc;
  --success:#17c964;--success-soft:rgba(23,201,100,.16);--success-soft-fg:#5fe39a;
  --warning:#f5a524;--warning-soft:rgba(245,165,36,.16);--warning-soft-fg:#f7c26b;
  --danger:#f2555a;--danger-soft:rgba(242,85,90,.16);--danger-soft-fg:#ff8a8e;
  --shadow-surface:inset 0 0 0 1px rgba(255,255,255,.06);
  --shadow-float:inset 0 0 0 1px rgba(255,255,255,.12),0 14px 28px rgba(0,0,0,.45);
  --shine:rgba(255,255,255,.07);}}
:root.dark{color-scheme:dark;--bg:#0e0e11;--surface:#1b1b20;--surface-2:#25252b;--surface-3:#303037;--fg:#fafafa;--muted:#a1a1aa;--border:#2e2e35;
  --accent:#0485f7;--accent-hover:#2b97f8;--accent-fg:#fcfcfc;--accent-soft:rgba(4,133,247,.2);--accent-soft-fg:#61a8fc;
  --success:#17c964;--success-soft:rgba(23,201,100,.16);--success-soft-fg:#5fe39a;
  --warning:#f5a524;--warning-soft:rgba(245,165,36,.16);--warning-soft-fg:#f7c26b;
  --danger:#f2555a;--danger-soft:rgba(242,85,90,.16);--danger-soft-fg:#ff8a8e;
  --shadow-surface:inset 0 0 0 1px rgba(255,255,255,.06);
  --shadow-float:inset 0 0 0 1px rgba(255,255,255,.12),0 14px 28px rgba(0,0,0,.45);
  --shine:rgba(255,255,255,.07);}
*{box-sizing:border-box}
[hidden]{display:none!important}
body{margin:0;min-height:100vh;display:grid;place-items:center;padding:24px;background:var(--bg);color:var(--fg);
  font:15px/1.5 Pretendard,-apple-system,BlinkMacSystemFont,system-ui,'Apple SD Gothic Neo',sans-serif;-webkit-font-smoothing:antialiased;word-break:keep-all}
button{font:inherit;color:inherit}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;height:40px;padding:0 16px;border:0;border-radius:999px;
  background:var(--surface-2);color:var(--fg);font-size:14px;font-weight:600;cursor:pointer;
  transition:transform .25s ease,background-color .1s ease-out}
.btn:active{transform:scale(.97)}
.btn-primary{background:var(--accent);color:var(--accent-fg)}
.btn-danger{background:var(--danger);color:#fff}
@media (hover:hover){.btn:hover{background:var(--surface-3)}.btn-primary:hover{background:var(--accent-hover)}.btn-danger:hover{background:color-mix(in oklab,var(--danger) 90%,#fff)}}
.btn:disabled{opacity:.5;cursor:not-allowed;transform:none}
:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
.sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important}}

/* 비밀번호 보기 */
.field{display:grid;gap:8px;width:min(320px,100%);min-width:0}
label{font-size:14px;font-weight:600}
.entry{position:relative;min-width:0}
input{display:block;width:100%;min-width:0;height:44px;padding:0 68px 0 12px;border:1px solid var(--muted);border-radius:12px;background:var(--surface);color:inherit;font:inherit;font-size:16px}
input::placeholder{color:var(--muted)}
input::-ms-reveal{display:none}
button{position:absolute;top:0;right:0;width:64px;height:44px;padding:0;background:transparent;color:var(--accent-soft-fg);border:0;border-radius:12px;cursor:pointer;font-size:14px;font-weight:600}
button:focus-visible{outline-offset:-4px}
#hint{font-size:13px;color:var(--muted)}
</style>
</head>
<body>
<div class="field">
  <label for="password">비밀번호</label>
  <div class="entry">
    <input id="password" type="password" autocomplete="off" autocapitalize="none" spellcheck="false" placeholder="예시 비밀번호" aria-describedby="hint">
    <button type="button" aria-controls="password" aria-label="비밀번호 보기">보기</button>
  </div>
  <span id="hint">실제 비밀번호 대신 예시를 입력해 보세요.</span>
</div>
<script>
const password = document.getElementById('password');
const toggle = document.querySelector('.entry button');
toggle.addEventListener('click', () => {
  const reveal = password.type === 'password';
  password.type = reveal ? 'text' : 'password';
  toggle.textContent = reveal ? '숨기기' : '보기';
  toggle.setAttribute('aria-label', '비밀번호 ' + toggle.textContent);
});
</script>
</body>
</html>
```
