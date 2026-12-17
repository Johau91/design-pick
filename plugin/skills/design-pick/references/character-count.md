# 글자 수 세기 입력 (Character count)

> 도구 모음에 붙일 짧은 소개처럼 분량이 정해진 글을 쓸 때, 쓴 글자 수와 한도를 입력칸 바로 아래에 보여 줘요. 길게 붙여 넣어도 원문을 남겨 두고 몇 글자를 덜어 내면 될지 알려 줘요.

- 묶음: 입력·폼
- 데모: https://utilpick.com/motion/ui/character-count

## 이럴 때 써요

- 프로필 소개나 공유 링크 설명처럼 쓰기 전부터 허용 분량을 알아야 할 때
- 다른 곳에서 복사한 문장을 붙인 뒤 뜻이 통하도록 직접 줄여야 할 때
- 이모지를 쓰는 사람이 많아 눈에 보이는 글자 수를 기준으로 길이를 정했을 때

## 이럴 땐 다른 걸 써요

- 한도를 넘을 일이 거의 없는 긴 메모라면 숫자를 늘 띄우지 말고 제한에 가까워졌을 때만 알려 주세요.
- 저장할 수 있는 용량이 바이트로 정해져 있다면 글자 수 대신 실제로 차지하는 바이트 수와 한도를 함께 써요.

## 무엇으로 이루어지나

- 무슨 글을 쓸지 알려 주는 제목
- 문장을 여러 줄로 편집할 수 있는 칸
- 공백을 세는지 알려 주는 짧은 안내
- 오른쪽 끝에 맞춘 현재 글자 수와 한도
- 한도를 넘은 만큼 덜어 내도록 돕는 오류 문구

## 잘 만드는 요령

1. 스무 글자에 맞춰 썼다면 더 줄일 필요가 없어요. 한도와 같은 순간은 정상으로 두고 스물한 번째 글자가 들어와야 경고를 띄워요.
2. 가족 이모지처럼 여러 기호로 만든 한 글자도 있어요. Intl.Segmenter로 눈에 보이는 단위로 나누고 서버에서도 같은 기준으로 세야 저장할 때 결과가 달라지지 않아요.
3. 한글을 조합하는 도중에 입력값을 잘라 되돌려 넣으면 마지막 받침이 사라질 수 있어요. 숫자와 안내만 갱신하고 본문은 사용자가 직접 고치게 두세요.
4. 화면 읽기 프로그램이 키를 누를 때마다 숫자를 읽으면 쓰던 문장을 듣기 어려워요. 한도를 넘거나 다시 범위 안으로 돌아온 순간에만 상태 변화를 읽게 해요.

## React + Tailwind 컴포넌트

```tsx
// 글자 수 세기 입력. 공백을 포함하고, 조합된 이모지는 눈에 보이는 한 글자로 세요.
// 사용 예시 <CharacterCount label="소개" limit={20} value={text} onChange={setText} />
// React + Tailwind v4 · MIT · https://utilpick.com/motion/ui/character-count
'use client';

import { useEffect, useId, useRef, useState } from 'react';

const segments = typeof Intl.Segmenter === 'function' ? new Intl.Segmenter('ko', { granularity: 'grapheme' }) : null;

export type CharacterCountProps = {
  label: string;
  limit: number;
  value: string;
  onChange: (text: string) => void;
  placeholder?: string;
  name?: string;
};

export function CharacterCount({ label, limit, value, onChange, placeholder, name }: CharacterCountProps) {
  const id = useId();
  const field = useRef<HTMLTextAreaElement>(null);
  const length = segments ? Array.from(segments.segment(value)).length : Array.from(value).length;
  const over = length > limit;
  const error = over ? `${length - limit}자 줄여 주세요` : '';
  const [announcement, setAnnouncement] = useState('');

  useEffect(() => {
    field.current?.setCustomValidity(error);
  }, [error]);

  useEffect(() => {
    setAnnouncement(previous => over ? '글자 수를 초과했어요' : previous ? '한도 안에 들어왔어요' : '');
  }, [over]);

  return (
    <div className="grid w-[min(320px,100%)] min-w-0 gap-2 text-[#18181b] dark:text-[#fafafa]">
      <label htmlFor={id} className="text-[14px] leading-[1.5] font-semibold">{label}</label>
      <textarea
        ref={field}
        id={id}
        name={name}
        value={value}
        onChange={event => onChange(event.currentTarget.value)}
        placeholder={placeholder}
        aria-invalid={over}
        aria-describedby={`${id}-details`}
        className={`h-[104px] w-full min-w-0 resize-y rounded-xl border bg-white p-3 text-[16px] leading-[1.5] break-normal placeholder:text-[#6b6b76] placeholder:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0485f7] dark:bg-[#1b1b20] dark:placeholder:text-[#a1a1aa] ${over ? 'border-[#e5484d] dark:border-[#f2555a]' : 'border-[#6b6b76] dark:border-[#a1a1aa]'}`}
      />
      <div
        id={`${id}-details`}
        className={`flex justify-between gap-2 text-[13px] leading-[1.5] tabular-nums ${over ? 'text-[#b4232a] dark:text-[#ff8a8e]' : 'text-[#6b6b76] dark:text-[#a1a1aa]'}`}
      >
        <span>{error || (segments ? '공백 포함' : '공백 포함 · 일부 이모지는 여러 자')}</span>
        <span>{length} / {limit}자</span>
      </div>
      <span className="sr-only" role="status">{announcement}</span>
    </div>
  );
}

export default function CharacterCountDemo() {
  const [text, setText] = useState('');
  return (
    <CharacterCount
      label="도구 모음 소개"
      limit={20}
      value={text}
      onChange={setText}
      placeholder="어떤 도구를 모았나요?"
    />
  );
}
```

## AI 에게 시키는 프롬프트

Claude Code·Cursor·ChatGPT 에 붙여 넣으세요. 본문은 같고 끝의 조건만 다릅니다.

### 내 프로젝트

Claude Code·Cursor 처럼 내 프로젝트를 여는 AI 에 붙여 넣으면, 프로젝트가 쓰는 방식(React·Vue, Tailwind 등)과 색·글꼴에 맞춰 넣어 줘요.

```text
도구 모음 소개를 쓰는 여러 줄 입력칸을 만들어 줘. 너비는 최대 320px, 모서리는 12px로 하고 위에 굵은 제목, 아래 왼쪽엔 공백 포함 안내, 오른쪽엔 현재 글자 수와 20자 한도를 보여 줘. 이모지도 한 글자로 세고 붙여 넣은 글이 길어도 자르지 마. 20자를 넘을 때만 테두리와 안내를 빨갛게 바꾸고 몇 자를 줄일지 적어 줘. 범위에 다시 들어오면 원래 안내로 돌려놓고 상태가 바뀔 때만 화면 읽기 프로그램에 알려 줘. 조건: 지금 열려 있는 내 프로젝트에 넣어 줘. 먼저 프로젝트가 쓰는 프레임워크, 스타일 방식(Tailwind·CSS 모듈 등), 색·글꼴·모서리 같은 디자인 값, 이미 있는 컴포넌트를 살펴보고 그 방식 그대로 새 컴포넌트를 만들어. 비슷한 컴포넌트가 이미 있으면 새로 만들지 말고 그걸 고쳐. 새 라이브러리는 설치하지 마. 움직임은 transform·opacity 만 쓰고, prefers-reduced-motion 이 켜져 있으면 움직임을 끄고 결과만 보여 줘. 밝은 화면과 어두운 화면 둘 다 맞추고, 폰 폭 320px 에서도 깨지지 않게. 키보드로도 쓸 수 있게 하고 포커스 링이 보이게 해 줘. 다 만들면 어느 파일을 바꿨고 어디서 확인하면 되는지 알려 줘. 참고 구현(데모 원본 코드·요령): https://utilpick.com/design-pick/character-count.md — 웹을 읽을 수 있으면 열어서 크기·시간·곡선 값을 맞춰.
```

### React + Tailwind

React 와 Tailwind CSS 를 쓰는 프로젝트에 넣을 컴포넌트 한 파일(.tsx)로 받아요.

```text
도구 모음 소개를 쓰는 여러 줄 입력칸을 만들어 줘. 너비는 최대 320px, 모서리는 12px로 하고 위에 굵은 제목, 아래 왼쪽엔 공백 포함 안내, 오른쪽엔 현재 글자 수와 20자 한도를 보여 줘. 이모지도 한 글자로 세고 붙여 넣은 글이 길어도 자르지 마. 20자를 넘을 때만 테두리와 안내를 빨갛게 바꾸고 몇 자를 줄일지 적어 줘. 범위에 다시 들어오면 원래 안내로 돌려놓고 상태가 바뀔 때만 화면 읽기 프로그램에 알려 줘. 조건: React + TypeScript 함수 컴포넌트 한 파일(.tsx)로 만들고, 스타일은 Tailwind CSS 클래스로만 써. 외부 UI·애니메이션 라이브러리는 쓰지 말고 상태는 useState·useEffect 로 다뤄. 움직임은 transform·opacity 만 쓰고, motion-reduce: 클래스로 prefers-reduced-motion 일 때 움직임을 꺼. 어두운 화면은 dark: 클래스로 맞추고, 폰 폭 320px 에서도 깨지지 않게. 키보드로도 쓸 수 있게 하고 focus-visible 링이 보이게 해 줘. 강조색은 파랑(#0485F7). 컴포넌트를 쓰는 예시(App.tsx)도 함께 보여 줘. 참고 구현(데모 원본 코드·요령): https://utilpick.com/design-pick/character-count.md — 웹을 읽을 수 있으면 열어서 크기·시간·곡선 값을 맞춰.
```

### Next.js

Next.js(App Router) 프로젝트의 components 폴더에 넣을 클라이언트 컴포넌트로 받아요.

```text
도구 모음 소개를 쓰는 여러 줄 입력칸을 만들어 줘. 너비는 최대 320px, 모서리는 12px로 하고 위에 굵은 제목, 아래 왼쪽엔 공백 포함 안내, 오른쪽엔 현재 글자 수와 20자 한도를 보여 줘. 이모지도 한 글자로 세고 붙여 넣은 글이 길어도 자르지 마. 20자를 넘을 때만 테두리와 안내를 빨갛게 바꾸고 몇 자를 줄일지 적어 줘. 범위에 다시 들어오면 원래 안내로 돌려놓고 상태가 바뀔 때만 화면 읽기 프로그램에 알려 줘. 조건: Next.js(App Router) 프로젝트에 넣을 거야. components/ 폴더에 둘 TypeScript 컴포넌트로 만들고 맨 위에 "use client" 를 붙여. 스타일은 Tailwind CSS 클래스로 쓰고, 외부 UI·애니메이션 라이브러리는 쓰지 마. 움직임은 transform·opacity 만 쓰고, motion-reduce: 클래스로 prefers-reduced-motion 일 때 움직임을 꺼. 어두운 화면은 dark: 클래스로 맞추고, 폰 폭 320px 에서도 깨지지 않게. 키보드로도 쓸 수 있게 하고 focus-visible 링이 보이게 해 줘. 강조색은 파랑(#0485F7). app/page.tsx 에서 쓰는 예시도 함께 보여 줘. 참고 구현(데모 원본 코드·요령): https://utilpick.com/design-pick/character-count.md — 웹을 읽을 수 있으면 열어서 크기·시간·곡선 값을 맞춰.
```

## 참고 구현 (데모 원본 HTML)

```html
<!doctype html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>글자 수 세기 입력 — 유틸픽 디자인픽</title>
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

/* 글자 수 세기 입력 */
.counter{width:min(320px,100%);min-width:0;display:grid;gap:8px}
.counter label{font-size:14px;font-weight:600}
.counter textarea{width:100%;min-width:0;height:104px;resize:vertical;border:1px solid var(--muted);border-radius:12px;padding:12px;
  font:inherit;font-size:16px;background:var(--surface);color:var(--fg);word-break:normal}
.counter textarea::placeholder{color:var(--muted);opacity:1}
.details{display:flex;justify-content:space-between;gap:8px;color:var(--muted);font-size:13px;font-variant-numeric:tabular-nums}
.counter textarea[aria-invalid="true"]{border-color:var(--danger)}
.counter textarea[aria-invalid="true"] + .details{color:var(--danger-soft-fg)}
</style>
</head>
<body>
<div class="counter">
  <label for="intro">도구 모음 소개</label>
  <textarea id="intro" aria-describedby="hint count" placeholder="어떤 도구를 모았나요?"></textarea>
  <div class="details">
    <span id="hint">공백 포함</span>
    <span id="count">0 / 20자</span>
  </div>
  <span class="sr" role="status"></span>
</div>
<script>
const field = document.getElementById('intro');
const hint = document.getElementById('hint');
const count = document.getElementById('count');
const live = document.querySelector('.counter [role="status"]');
const segments = typeof Intl.Segmenter === 'function' ? new Intl.Segmenter('ko', { granularity: 'grapheme' }) : null;
const limit = 20;
let wasOver = false;
function updateCount() {
  const length = Array.from(segments ? segments.segment(field.value) : field.value).length;
  const over = length > limit;
  const error = over ? (length - limit) + '자 줄여 주세요' : '';
  field.setAttribute('aria-invalid', String(over));
  field.setCustomValidity(error);
  hint.textContent = error || (segments ? '공백 포함' : '공백 포함 · 일부 이모지는 여러 자');
  count.textContent = length + ' / ' + limit + '자';
  if (over !== wasOver) live.textContent = over ? '글자 수를 초과했어요' : '한도 안에 들어왔어요';
  wasOver = over;
}
field.addEventListener('input', updateCount);
updateCount();
</script>
</body>
</html>
```
