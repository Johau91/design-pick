# 검증 메시지 입력칸 (Inline validation)

> 이메일 주소를 적고 칸을 벗어나면 바로 아래에 형식이 맞는지 알려 줘요. 처음 쓸 때는 기다렸다가, 한 번 잘못 쓴 주소를 고칠 때는 곧바로 결과를 바꿔요.

- 묶음: 입력·폼
- 데모: https://utilpick.com/motion/ui/validation-input

## 이럴 때 써요

- 공유 링크를 받을 이메일처럼 한 칸만 보고도 잘못 쓴 부분을 짚어 줄 수 있을 때
- 여러 항목을 채운 뒤 맨 위로 돌아가서 오류를 찾는 수고를 줄이고 싶을 때
- 비어 있는 필수 칸과 형식이 맞지 않는 칸에 서로 다른 설명이 필요할 때

## 이럴 땐 다른 걸 써요

- 주소로 보낸 메일을 실제로 받을 수 있는지 확인하려면 → 인증번호 입력
- 인터넷 연결이 끊겨 전송이 실패했다면 → 입력한 내용은 유지하고 폼 위에 인라인 알림

## 무엇으로 이루어지나

- 어떤 값을 받을지 설명하는 이름표
- 이메일 키보드를 부르는 필수 입력칸
- 예시 주소가 적힌 자리 표시자
- 안내·오류·성공 문구가 번갈아 들어가는 한 줄

## 잘 만드는 요령

1. 첫 글자를 쓰자마자 형식 오류를 띄우면 누구나 한 번은 틀리게 돼요. 처음에는 칸을 벗어나거나 Enter를 누를 때까지 기다려요.
2. 한 번 검사한 뒤에는 글자가 바뀔 때마다 다시 살펴요. 붙여넣기도 같은 방식으로 처리하면 오류가 사라졌는지 확인하려고 다른 곳을 누를 필요가 없어요.
3. 테두리를 빨갛게 바꾸는 데서 그치지 말고, 빈칸이면 무엇을 적을지, 형식이 틀렸다면 어떤 부분을 확인할지 알려 줘요. 설명 자리를 미리 잡아 두면 아래 단추가 밀리지 않아요.
4. aria-describedby로 입력칸과 설명을 연결하고 오류일 때만 aria-invalid를 참으로 바꿔요. 브라우저가 확인한 건 주소 형식뿐이라서 성공 문구에 메일을 보냈다고 쓰지 않아요.

## React + Tailwind 컴포넌트

```tsx
// 검증 메시지 입력칸 — 이메일 형식을 처음에는 칸을 벗어날 때, 그다음부터는 수정할 때마다 확인해요.
// 쓰는 법: <ValidationInput name="email" label="받는 사람" hint="공유할 이메일을 적어 주세요." />
// React + Tailwind v4 · MIT · 유틸픽 디자인픽 https://utilpick.com/motion/ui/validation-input
'use client';

import { useId, useState } from 'react';

export type ValidationInputProps = {
  name?: string;
  label?: string;
  hint?: string;
};

export function ValidationInput({ name, label = '이메일 주소', hint = '링크를 받을 주소를 입력해 주세요.' }: ValidationInputProps) {
  const id = useId();
  const [status, setStatus] = useState<'idle' | 'empty' | 'invalid' | 'valid'>('idle');
  const invalid = status === 'empty' || status === 'invalid';

  function check(input: HTMLInputElement) {
    const { valueMissing, valid } = input.validity;
    setStatus(valueMissing ? 'empty' : valid ? 'valid' : 'invalid');
  }

  return (
    <div className="grid w-full max-w-[320px] min-w-0 gap-2">
      <label htmlFor={id} className="text-[14px] leading-[1.5] font-semibold">{label}</label>
      <input
        id={id}
        name={name}
        type="email"
        required
        autoComplete="email"
        placeholder="name@example.com"
        aria-describedby={id + '-hint'}
        aria-invalid={status === 'idle' ? undefined : invalid}
        onBlur={event => check(event.currentTarget)}
        onInvalid={event => check(event.currentTarget)}
        onKeyDown={event => {
          if (event.key === 'Enter' && !event.nativeEvent.isComposing) check(event.currentTarget);
        }}
        onChange={event => {
          if (status !== 'idle') check(event.currentTarget);
        }}
        className={`h-11 w-full min-w-0 rounded-xl border bg-white px-3 text-[16px] leading-[1.5] placeholder:text-[#6b6b76] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0485f7] dark:bg-[#1b1b20] dark:placeholder:text-[#a1a1aa] ${
          invalid ? 'border-[#e5484d] dark:border-[#f2555a]' : status === 'valid' ? 'border-[#12a150] dark:border-[#17c964]' : 'border-[#6b6b76] dark:border-[#a1a1aa]'
        }`}
      />
      <span
        id={id + '-hint'}
        aria-live="polite"
        className={`text-[13px] leading-[1.5] ${
          invalid ? 'text-[#b4232a] dark:text-[#ff8a8e]' : status === 'valid' ? 'text-[#0e7a3d] dark:text-[#5fe39a]' : 'text-[#6b6b76] dark:text-[#a1a1aa]'
        }`}
      >
        {status === 'idle' ? hint : status === 'empty' ? '이메일 주소를 입력해 주세요.' : status === 'valid' ? '이메일 형식이 맞아요.' : '@ 앞뒤의 주소를 확인해 주세요.'}
      </span>
    </div>
  );
}

export default function ValidationInputDemo() {
  return <ValidationInput />;
}
```

## AI 에게 시키는 프롬프트

Claude Code·Cursor·ChatGPT 에 붙여 넣으세요. 본문은 같고 끝의 조건만 다릅니다.

### 내 프로젝트

Claude Code·Cursor 처럼 내 프로젝트를 여는 AI 에 붙여 넣으면, 프로젝트가 쓰는 방식(React·Vue, Tailwind 등)과 색·글꼴에 맞춰 넣어 줘요.

```text
공유 링크를 받을 이메일 주소를 적는 데모를 만들어 줘. 너비는 최대 320px, 이름표는 14px 굵은 글씨, 입력칸은 높이 44px에 모서리 12px, 그 아래는 13px 안내 한 줄로 구성해. 필수 이메일 칸에 처음 적는 동안은 안내를 유지하고 칸을 벗어나거나 한글 조합 중이 아닐 때 Enter를 누르면 브라우저의 validity로 검사해. 빈칸과 형식 오류에 서로 다른 해결 방법을 보여 주고, 이후에는 입력할 때마다 다시 검사해 맞으면 초록색으로 형식이 맞다고 알려 줘. aria-invalid와 aria-describedby, aria-live를 쓰고 실제 메일은 보내지 마. 조건: 지금 열려 있는 내 프로젝트에 넣어 줘. 먼저 프로젝트가 쓰는 프레임워크, 스타일 방식(Tailwind·CSS 모듈 등), 색·글꼴·모서리 같은 디자인 값, 이미 있는 컴포넌트를 살펴보고 그 방식 그대로 새 컴포넌트를 만들어. 비슷한 컴포넌트가 이미 있으면 새로 만들지 말고 그걸 고쳐. 새 라이브러리는 설치하지 마. 움직임은 transform·opacity 만 쓰고, prefers-reduced-motion 이 켜져 있으면 움직임을 끄고 결과만 보여 줘. 밝은 화면과 어두운 화면 둘 다 맞추고, 폰 폭 320px 에서도 깨지지 않게. 키보드로도 쓸 수 있게 하고 포커스 링이 보이게 해 줘. 다 만들면 어느 파일을 바꿨고 어디서 확인하면 되는지 알려 줘. 참고 구현(데모 원본 코드·요령): https://utilpick.com/design-pick/validation-input.md — 웹을 읽을 수 있으면 열어서 크기·시간·곡선 값을 맞춰.
```

### React + Tailwind

React 와 Tailwind CSS 를 쓰는 프로젝트에 넣을 컴포넌트 한 파일(.tsx)로 받아요.

```text
공유 링크를 받을 이메일 주소를 적는 데모를 만들어 줘. 너비는 최대 320px, 이름표는 14px 굵은 글씨, 입력칸은 높이 44px에 모서리 12px, 그 아래는 13px 안내 한 줄로 구성해. 필수 이메일 칸에 처음 적는 동안은 안내를 유지하고 칸을 벗어나거나 한글 조합 중이 아닐 때 Enter를 누르면 브라우저의 validity로 검사해. 빈칸과 형식 오류에 서로 다른 해결 방법을 보여 주고, 이후에는 입력할 때마다 다시 검사해 맞으면 초록색으로 형식이 맞다고 알려 줘. aria-invalid와 aria-describedby, aria-live를 쓰고 실제 메일은 보내지 마. 조건: React + TypeScript 함수 컴포넌트 한 파일(.tsx)로 만들고, 스타일은 Tailwind CSS 클래스로만 써. 외부 UI·애니메이션 라이브러리는 쓰지 말고 상태는 useState·useEffect 로 다뤄. 움직임은 transform·opacity 만 쓰고, motion-reduce: 클래스로 prefers-reduced-motion 일 때 움직임을 꺼. 어두운 화면은 dark: 클래스로 맞추고, 폰 폭 320px 에서도 깨지지 않게. 키보드로도 쓸 수 있게 하고 focus-visible 링이 보이게 해 줘. 강조색은 파랑(#0485F7). 컴포넌트를 쓰는 예시(App.tsx)도 함께 보여 줘. 참고 구현(데모 원본 코드·요령): https://utilpick.com/design-pick/validation-input.md — 웹을 읽을 수 있으면 열어서 크기·시간·곡선 값을 맞춰.
```

### Next.js

Next.js(App Router) 프로젝트의 components 폴더에 넣을 클라이언트 컴포넌트로 받아요.

```text
공유 링크를 받을 이메일 주소를 적는 데모를 만들어 줘. 너비는 최대 320px, 이름표는 14px 굵은 글씨, 입력칸은 높이 44px에 모서리 12px, 그 아래는 13px 안내 한 줄로 구성해. 필수 이메일 칸에 처음 적는 동안은 안내를 유지하고 칸을 벗어나거나 한글 조합 중이 아닐 때 Enter를 누르면 브라우저의 validity로 검사해. 빈칸과 형식 오류에 서로 다른 해결 방법을 보여 주고, 이후에는 입력할 때마다 다시 검사해 맞으면 초록색으로 형식이 맞다고 알려 줘. aria-invalid와 aria-describedby, aria-live를 쓰고 실제 메일은 보내지 마. 조건: Next.js(App Router) 프로젝트에 넣을 거야. components/ 폴더에 둘 TypeScript 컴포넌트로 만들고 맨 위에 "use client" 를 붙여. 스타일은 Tailwind CSS 클래스로 쓰고, 외부 UI·애니메이션 라이브러리는 쓰지 마. 움직임은 transform·opacity 만 쓰고, motion-reduce: 클래스로 prefers-reduced-motion 일 때 움직임을 꺼. 어두운 화면은 dark: 클래스로 맞추고, 폰 폭 320px 에서도 깨지지 않게. 키보드로도 쓸 수 있게 하고 focus-visible 링이 보이게 해 줘. 강조색은 파랑(#0485F7). app/page.tsx 에서 쓰는 예시도 함께 보여 줘. 참고 구현(데모 원본 코드·요령): https://utilpick.com/design-pick/validation-input.md — 웹을 읽을 수 있으면 열어서 크기·시간·곡선 값을 맞춰.
```

## 참고 구현 (데모 원본 HTML)

```html
<!doctype html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>검증 메시지 입력칸 — 유틸픽 디자인픽</title>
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

/* 검증 메시지 입력칸 */
.field{display:grid;gap:8px;width:min(320px,100%);min-width:0}
label{font-size:14px;font-weight:600}
input{width:100%;min-width:0;height:44px;padding:0 12px;border:1px solid var(--muted);border-radius:12px;background:var(--surface);color:inherit;font:inherit;font-size:16px}
input::placeholder{color:var(--muted)}
#hint{font-size:13px;color:var(--muted)}
input[aria-invalid="true"]{border-color:var(--danger)}
input[aria-invalid="true"] + #hint{color:var(--danger-soft-fg)}
input[aria-invalid="false"]{border-color:var(--success)}
input[aria-invalid="false"] + #hint{color:var(--success-soft-fg)}
</style>
</head>
<body>
<div class="field">
  <label for="email">이메일 주소</label>
  <input id="email" type="email" required autocomplete="email" placeholder="name@example.com" aria-describedby="hint">
  <span id="hint" aria-live="polite">링크를 받을 주소를 입력해 주세요.</span>
</div>
<script>
const email = document.getElementById('email');
const hint = document.getElementById('hint');
function check() {
  const state = email.validity;
  email.setAttribute('aria-invalid', String(!state.valid));
  const message = state.valueMissing ? '이메일 주소를 입력해 주세요.'
    : state.valid ? '이메일 형식이 맞아요.' : '@ 앞뒤의 주소를 확인해 주세요.';
  if (hint.textContent !== message) hint.textContent = message;
}
email.addEventListener('blur', check);
email.addEventListener('keydown', event => {
  if (event.key === 'Enter' && !event.isComposing) check();
});
email.addEventListener('input', () => {
  if (email.hasAttribute('aria-invalid')) check();
});
</script>
</body>
</html>
```
