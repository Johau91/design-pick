# 인증번호 입력 (Verification code)

> 문자로 받은 여섯 자리 번호를 한 칸에 붙여 넣거나 직접 적는 양식이에요. 앞자리의 0은 남기고 숫자 사이의 공백과 붙임표는 걷어 내요. 예시 번호 024-681을 붙여 넣어 보세요.

- 묶음: 입력·폼
- 데모: https://utilpick.com/motion/ui/verification-code

## 이럴 때 써요

- 처음 로그인한 기기에서 문자로 받은 짧은 숫자 코드를 적을 때
- 휴대폰에서 복사한 번호를 중간에 끊지 않고 한 번에 넣고 싶을 때
- 이메일로 받은 여섯 자리 번호 중 어느 자리를 빠뜨렸는지 확인할 때

## 이럴 땐 다른 걸 써요

- 영문과 숫자가 섞인 복구 코드라면 일반 텍스트 입력칸에 허용하는 문자를 안내해요.
- 금액처럼 값을 올리고 내리는 용도라면 자릿수 제한보다 단위와 범위가 보이는 숫자 칸이 좋아요.

## 무엇으로 이루어지나

- 숫자 여섯 자리를 요구하는 라벨
- 첫 자리의 0도 표시하는 한 개의 텍스트 입력칸
- 글자 사이가 넓고 각 숫자의 폭이 같은 서체
- 비어 있을 때 보이는 붙여넣기 예시
- 입력한 자릿수에 따라 바뀌는 안내 문장

## 잘 만드는 요령

1. 숫자 칸 여섯 개에 초점을 차례로 넘기면 중간 숫자 하나만 고치기도 번거로워요. 입력칸을 하나로 두면 화살표로 이동하고 원하는 부분만 선택해 바꿀 수 있어요.
2. 번호를 정수로 바꾸면 맨 앞에 있는 0이 사라져요. 문자열로 보관하고 inputmode에 numeric을 지정해 휴대폰에서 숫자 키보드를 쓰기 편하게 해요.
3. 024-681을 붙여 넣을 때 글자 수부터 제한하면 마지막 1이 잘려요. 공백과 구분자를 먼저 빼고 남은 숫자에서 앞 여섯 자리만 받아요.
4. 여섯 자리가 채워졌다고 실제 인증까지 끝난 건 아니에요. 데모는 입력 상태만 알려 줘요. 서비스에서는 서버가 코드를 확인한 뒤에야 인증 성공을 표시해요.

## React + Tailwind 컴포넌트

```tsx
// 인증번호 입력 — 0으로 시작해도 여섯 자리를 유지하고 공백·붙임표는 빼요.
// <VerificationCode name="code" onValueChange={setCode} /> · React + Tailwind v4
// 입력한 자릿수만 알려 줘요. 실제 인증 결과는 서버에서 확인하세요.
// MIT · 유틸픽 디자인픽 https://utilpick.com/motion/ui/verification-code
'use client';

import { useId, useState, type ChangeEvent } from 'react';

export type VerificationCodeProps = {
  name?: string;
  label?: string;
  hint?: string;
  onValueChange?: (code: string) => void;
};

function digits(text: string) {
  return text.replace(/[^0-9]/g, '').slice(0, 6);
}

export function VerificationCode({
  name, label = '인증번호 6자리', hint = '숫자 6자리를 입력하세요.', onValueChange,
}: VerificationCodeProps) {
  const id = useId();
  const [code, setCode] = useState('');
  const left = 6 - code.length;

  function change(event: ChangeEvent<HTMLInputElement>) {
    const field = event.currentTarget;
    const next = digits(field.value);
    if (next !== field.value) {
      const cursor = digits(field.value.slice(0, field.selectionStart ?? field.value.length)).length;
      field.value = next;
      field.setSelectionRange(cursor, cursor);
    }
    setCode(next);
    onValueChange?.(next);
  }

  return (
    <div className="grid w-[min(320px,100%)] min-w-0 gap-2 text-[14px] leading-[1.5] text-[#18181b] dark:text-[#fafafa]">
      <label htmlFor={id} className="font-semibold">{label}</label>
      <input
        id={id} name={name} type="text" inputMode="numeric" autoComplete="one-time-code" pattern="[0-9]{6}"
        aria-describedby={`${id}-progress`} placeholder="000000" value={code} onChange={change}
        className="h-11 w-full min-w-0 rounded-xl border border-[#6b6b76] bg-white pl-3 text-center text-[20px] font-semibold tracking-[12px] tabular-nums placeholder:text-[#6b6b76] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0485f7] dark:border-[#a1a1aa] dark:bg-[#1b1b20] dark:placeholder:text-[#a1a1aa]"
      />
      <span
        id={`${id}-progress`} role="status"
        className={`text-[13px] ${left ? 'text-[#6b6b76] dark:text-[#a1a1aa]' : 'text-[#1e63ae] dark:text-[#61a8fc]'}`}
      >
        {!code ? hint : left ? `${left}자리를 더 입력하세요.` : '6자리를 입력했어요.'}
      </span>
    </div>
  );
}

export default function VerificationCodeDemo() {
  return <VerificationCode hint="예시 번호 024-681을 붙여 넣어 보세요." />;
}
```

## AI 에게 시키는 프롬프트

Claude Code·Cursor·ChatGPT 에 붙여 넣으세요. 본문은 같고 끝의 조건만 다릅니다.

### 내 프로젝트

Claude Code·Cursor 처럼 내 프로젝트를 여는 AI 에 붙여 넣으면, 프로젝트가 쓰는 방식(React·Vue, Tailwind 등)과 색·글꼴에 맞춰 넣어 줘요.

```text
문자로 받은 인증번호 여섯 자리를 입력하는 예시를 만들어 줘. 너비는 최대 320px, 입력칸 높이는 44px, 모서리는 12px로 둬. 텍스트 입력칸 한 개를 쓰고 숫자는 폭이 일정하게 보이도록 가운데에 넓게 띄워서 배치해. inputmode는 numeric, autocomplete는 one-time-code로 설정해. 024-681을 붙여 넣으면 첫 자리 0을 유지한 채 024681이 돼야 해. 입력 중에는 남은 자릿수를, 다 채우면 여섯 자리를 입력했다는 문구만 보여 줘. 지웠을 때 안내도 다시 바꿔 줘. 실제 인증 요청을 보내거나 인증 성공으로 표시하지 마. 조건: 지금 열려 있는 내 프로젝트에 넣어 줘. 먼저 프로젝트가 쓰는 프레임워크, 스타일 방식(Tailwind·CSS 모듈 등), 색·글꼴·모서리 같은 디자인 값, 이미 있는 컴포넌트를 살펴보고 그 방식 그대로 새 컴포넌트를 만들어. 비슷한 컴포넌트가 이미 있으면 새로 만들지 말고 그걸 고쳐. 새 라이브러리는 설치하지 마. 움직임은 transform·opacity 만 쓰고, prefers-reduced-motion 이 켜져 있으면 움직임을 끄고 결과만 보여 줘. 밝은 화면과 어두운 화면 둘 다 맞추고, 폰 폭 320px 에서도 깨지지 않게. 키보드로도 쓸 수 있게 하고 포커스 링이 보이게 해 줘. 다 만들면 어느 파일을 바꿨고 어디서 확인하면 되는지 알려 줘. 참고 구현(데모 원본 코드·요령): https://utilpick.com/design-pick/verification-code.md — 웹을 읽을 수 있으면 열어서 크기·시간·곡선 값을 맞춰.
```

### React + Tailwind

React 와 Tailwind CSS 를 쓰는 프로젝트에 넣을 컴포넌트 한 파일(.tsx)로 받아요.

```text
문자로 받은 인증번호 여섯 자리를 입력하는 예시를 만들어 줘. 너비는 최대 320px, 입력칸 높이는 44px, 모서리는 12px로 둬. 텍스트 입력칸 한 개를 쓰고 숫자는 폭이 일정하게 보이도록 가운데에 넓게 띄워서 배치해. inputmode는 numeric, autocomplete는 one-time-code로 설정해. 024-681을 붙여 넣으면 첫 자리 0을 유지한 채 024681이 돼야 해. 입력 중에는 남은 자릿수를, 다 채우면 여섯 자리를 입력했다는 문구만 보여 줘. 지웠을 때 안내도 다시 바꿔 줘. 실제 인증 요청을 보내거나 인증 성공으로 표시하지 마. 조건: React + TypeScript 함수 컴포넌트 한 파일(.tsx)로 만들고, 스타일은 Tailwind CSS 클래스로만 써. 외부 UI·애니메이션 라이브러리는 쓰지 말고 상태는 useState·useEffect 로 다뤄. 움직임은 transform·opacity 만 쓰고, motion-reduce: 클래스로 prefers-reduced-motion 일 때 움직임을 꺼. 어두운 화면은 dark: 클래스로 맞추고, 폰 폭 320px 에서도 깨지지 않게. 키보드로도 쓸 수 있게 하고 focus-visible 링이 보이게 해 줘. 강조색은 파랑(#0485F7). 컴포넌트를 쓰는 예시(App.tsx)도 함께 보여 줘. 참고 구현(데모 원본 코드·요령): https://utilpick.com/design-pick/verification-code.md — 웹을 읽을 수 있으면 열어서 크기·시간·곡선 값을 맞춰.
```

### Next.js

Next.js(App Router) 프로젝트의 components 폴더에 넣을 클라이언트 컴포넌트로 받아요.

```text
문자로 받은 인증번호 여섯 자리를 입력하는 예시를 만들어 줘. 너비는 최대 320px, 입력칸 높이는 44px, 모서리는 12px로 둬. 텍스트 입력칸 한 개를 쓰고 숫자는 폭이 일정하게 보이도록 가운데에 넓게 띄워서 배치해. inputmode는 numeric, autocomplete는 one-time-code로 설정해. 024-681을 붙여 넣으면 첫 자리 0을 유지한 채 024681이 돼야 해. 입력 중에는 남은 자릿수를, 다 채우면 여섯 자리를 입력했다는 문구만 보여 줘. 지웠을 때 안내도 다시 바꿔 줘. 실제 인증 요청을 보내거나 인증 성공으로 표시하지 마. 조건: Next.js(App Router) 프로젝트에 넣을 거야. components/ 폴더에 둘 TypeScript 컴포넌트로 만들고 맨 위에 "use client" 를 붙여. 스타일은 Tailwind CSS 클래스로 쓰고, 외부 UI·애니메이션 라이브러리는 쓰지 마. 움직임은 transform·opacity 만 쓰고, motion-reduce: 클래스로 prefers-reduced-motion 일 때 움직임을 꺼. 어두운 화면은 dark: 클래스로 맞추고, 폰 폭 320px 에서도 깨지지 않게. 키보드로도 쓸 수 있게 하고 focus-visible 링이 보이게 해 줘. 강조색은 파랑(#0485F7). app/page.tsx 에서 쓰는 예시도 함께 보여 줘. 참고 구현(데모 원본 코드·요령): https://utilpick.com/design-pick/verification-code.md — 웹을 읽을 수 있으면 열어서 크기·시간·곡선 값을 맞춰.
```

## 참고 구현 (데모 원본 HTML)

```html
<!doctype html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>인증번호 입력 — 유틸픽 디자인픽</title>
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

/* 인증번호 입력 */
.verification{width:min(320px,100%);min-width:0;display:grid;gap:8px;font-size:14px}
.verification label{font-weight:600}
.verification input{width:100%;min-width:0;height:44px;padding:0 0 0 12px;border:1px solid var(--muted);border-radius:12px;
  background:var(--surface);color:inherit;font:inherit;font-size:20px;font-weight:600;font-variant-numeric:tabular-nums;text-align:center;letter-spacing:12px}
.verification input::placeholder{color:var(--muted)}
.verification span{font-size:13px;color:var(--muted)}
.verification input:valid:not(:placeholder-shown) + span{color:var(--accent-soft-fg)}
</style>
</head>
<body>
<div class="verification">
  <label for="code">인증번호 6자리</label>
  <input id="code" type="text" inputmode="numeric" autocomplete="one-time-code" pattern="[0-9]{6}" aria-describedby="progress" placeholder="000000">
  <span id="progress" role="status">예시 번호 024-681을 붙여 넣어 보세요.</span>
</div>
<script>
const field = document.getElementById('code');
const progress = document.getElementById('progress');
const example = progress.textContent;
function digits(text) {
  return text.replace(/[^0-9]/g, '').slice(0, 6);
}

field.addEventListener('input', () => {
  const code = digits(field.value);
  if (code !== field.value) {
    const cursor = digits(field.value.slice(0, field.selectionStart)).length;
    field.value = code;
    field.setSelectionRange(cursor, cursor);
  }
  const left = 6 - code.length;
  progress.textContent = !code ? example : left ? left + '자리를 더 입력하세요.' : '6자리를 입력했어요.';
});
</script>
</body>
</html>
```
