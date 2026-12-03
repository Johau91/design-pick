# 툴팁 (Tooltip)

> 아이콘 단추에 마우스를 올리거나 키보드로 고르면 이름과 단축키를 작게 보여 주는 말풍선이에요. 글자 없는 단추가 무슨 일을 하는지 알려 줘요.

- 묶음: 알림·피드백
- 데모: https://utilpick.com/motion/ui/tooltip

## 이럴 때 써요

- 글자 없이 아이콘만 있는 단추의 이름을 알려 줄 때
- 단축키를 함께 알려 주고 싶을 때
- 줄인 글자나 숫자의 전체 값을 보여 줄 때

## 이럴 땐 다른 걸 써요

- 폰(터치)에서 꼭 봐야 하는 설명 → 화면에 글자로 적기(툴팁은 손가락으로 못 띄워요)
- 단추나 링크가 들어간 내용 → 팝오버
- 오류 안내 → 인라인 알림

## 무엇으로 이루어지나

- 기준 단추
- 작은 말풍선(단추 위, 8px 띄움)
- 이름 한 단어
- 단축키 표시(선택)

## 잘 만드는 요령

1. 마우스를 올리고 0.4초쯤 기다렸다 띄워요. 화면을 지나가기만 해도 툴팁이 번쩍이면 산만해요.
2. 하나가 떠 있는 상태에서 옆 단추로 옮기면 기다리지 않고 바로 바꿔 보여 줘요. 툴바를 훑어볼 때 훨씬 빨라요.
3. 키보드 포커스로도 떠야 하고 Esc 로 닫혀야 해요. 아이콘 단추의 이름은 툴팁 글자를 aria-labelledby 로 연결해요.
4. 나타날 때 150ms 동안 90% 크기에서 커지고, 사라질 때는 100ms 로 빨리 사라지게 해요.

## React + Tailwind 컴포넌트

```tsx
// 툴팁 — 아이콘 단추에 마우스를 올리거나 키보드로 고르면 이름과 단축키를 작게 보여 주는 말풍선.
// 쓰는 법: <Tooltip label="굵게" shortcut="⌘B"><button>B</button></Tooltip>
// 처음엔 0.4초 기다렸다 뜨고, 하나가 떠 있을 때 옆 단추로 옮기면 바로 바뀌어요(떠난 뒤 0.3초면 다시 기다리기).
// 키보드 포커스(focus-visible)로 바로 뜨고 Esc 로 닫혀요. 안의 단추는 aria-labelledby 로 툴팁 글자를 이름으로 써요.
// React 18/19 + Tailwind v4 유틸리티만, 어두운 화면은 dark:(class·미디어 방식 둘 다 됨).
// MIT · 유틸픽 디자인픽 https://utilpick.com/motion/ui/tooltip
'use client';

import { cloneElement, isValidElement, useEffect, useId, useRef, useState, type HTMLAttributes, type ReactElement } from 'react';

// 페이지 안 모든 툴팁이 함께 쓰는 "데워짐" 상태. 하나가 떠 있으면 다음 것은 기다리지 않아요.
let warm = false;
let coolTimer: ReturnType<typeof setTimeout> | undefined;
let closeCurrent: (() => void) | null = null;

export type TooltipProps = {
  label: string;
  shortcut?: string;
  /** 처음 뜰 때 기다리는 시간(ms). 기본 400 */
  delay?: number;
  children: ReactElement<HTMLAttributes<HTMLElement>>;
};

export function Tooltip({ label, shortcut, delay = 400, children }: TooltipProps) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const openTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const hideSelf = useRef(() => setOpen(false)).current;

  function show() {
    clearTimeout(coolTimer);
    if (closeCurrent && closeCurrent !== hideSelf) closeCurrent();
    closeCurrent = hideSelf;
    setOpen(true);
    warm = true;
  }
  function hide() {
    clearTimeout(openTimer.current);
    setOpen(false);
    if (closeCurrent === hideSelf) closeCurrent = null;
    clearTimeout(coolTimer);
    coolTimer = setTimeout(() => { warm = false; }, 300);
  }

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') setOpen(false); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);
  useEffect(() => () => clearTimeout(openTimer.current), []);

  const trigger = isValidElement(children) ? cloneElement(children, { 'aria-labelledby': id }) : children;

  return (
    <span
      className="relative"
      onPointerEnter={() => {
        clearTimeout(openTimer.current);
        if (warm) show();
        else openTimer.current = setTimeout(show, delay);
      }}
      onPointerLeave={hide}
      onFocus={(event) => { if ((event.target as HTMLElement).matches(':focus-visible')) show(); }}
      onBlur={hide}
    >
      {trigger}
      <span
        role="tooltip"
        id={id}
        className={`pointer-events-none absolute bottom-[calc(100%+8px)] left-1/2 z-50 flex origin-bottom -translate-x-1/2 items-center gap-1.5 rounded-[10px] bg-white px-2.5 py-1.5 text-[13px] font-semibold whitespace-nowrap text-[#18181b] shadow-[0_2px_8px_rgba(0,0,0,.06),0_-6px_12px_rgba(0,0,0,.03),0_14px_28px_rgba(0,0,0,.08)] transition-[opacity,translate,scale] ease-[ease] motion-reduce:transition-none dark:bg-[#1b1b20] dark:text-[#fafafa] dark:shadow-[inset_0_0_0_1px_rgba(255,255,255,.12),0_14px_28px_rgba(0,0,0,.45)] ${
          open ? 'translate-y-0 scale-100 opacity-100 duration-150' : 'translate-y-1 scale-90 opacity-0 duration-100'
        }`}
      >
        {label}
        {shortcut && <kbd className="rounded-[5px] bg-[#f0f0f2] px-[5px] py-px font-mono text-[13px] leading-normal text-[#6b6b76] dark:bg-[#25252b] dark:text-[#a1a1aa]">{shortcut}</kbd>}
      </span>
    </span>
  );
}

type Style = 'bold' | 'italic' | 'underline';
const TOOLS: { style: Style; label: string; shortcut: string; glyph: ReactElement }[] = [
  { style: 'bold', label: '굵게', shortcut: '⌘B', glyph: <b>B</b> },
  { style: 'italic', label: '기울임', shortcut: '⌘I', glyph: <i>I</i> },
  { style: 'underline', label: '밑줄', shortcut: '⌘U', glyph: <u>U</u> },
];

/** 유틸픽 데모와 같은 화면: 굵게·기울임·밑줄 툴바와 예시 문장. */
export default function TooltipDemo() {
  const [on, setOn] = useState<Record<Style, boolean>>({ bold: false, italic: false, underline: false });
  return (
    <div className="grid justify-items-center gap-5">
      <div role="toolbar" aria-label="글자 꾸미기" className="flex gap-1 rounded-full bg-white p-1 text-[#18181b] shadow-[0_2px_4px_rgba(0,0,0,.04),0_1px_2px_rgba(0,0,0,.06),0_0_1px_rgba(0,0,0,.06)] dark:bg-[#1b1b20] dark:text-[#fafafa] dark:shadow-[inset_0_0_0_1px_rgba(255,255,255,.06)]">
        {TOOLS.map((tool) => (
          <Tooltip key={tool.style} label={tool.label} shortcut={tool.shortcut}>
            <button
              type="button"
              aria-pressed={on[tool.style]}
              onClick={() => setOn((value) => ({ ...value, [tool.style]: !value[tool.style] }))}
              className="grid size-10 cursor-pointer place-items-center rounded-full border-0 bg-transparent text-[16px] [transition:background-color_.1s_ease-out,scale_.25s_ease] hover:bg-[#f0f0f2] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0485f7] active:scale-[.94] aria-pressed:bg-[#0485f7]/14 aria-pressed:text-[#1e63ae] motion-reduce:transition-none dark:hover:bg-[#25252b] dark:aria-pressed:bg-[#0485f7]/20 dark:aria-pressed:text-[#61a8fc] aria-pressed:hover:bg-[#0485f7]/14 dark:aria-pressed:hover:bg-[#0485f7]/20"
            >
              {tool.glyph}
            </button>
          </Tooltip>
        ))}
      </div>
      <p className={`m-0 text-[18px] ${on.bold ? 'font-bold' : ''} ${on.italic ? 'italic' : ''} ${on.underline ? 'underline underline-offset-4' : ''}`}>
        유틸픽으로 문서를 꾸며 보세요.
      </p>
    </div>
  );
}
```

## AI 에게 시키는 프롬프트

Claude Code·Cursor·ChatGPT 에 붙여 넣으세요. 본문은 같고 끝의 조건만 다릅니다.

### 내 프로젝트

Claude Code·Cursor 처럼 내 프로젝트를 여는 AI 에 붙여 넣으면, 프로젝트가 쓰는 방식(React·Vue, Tailwind 등)과 색·글꼴에 맞춰 넣어 줘요.

```text
글자 꾸미기 툴바(굵게·기울임·밑줄 아이콘 단추 3개)와 그 아래 예시 문장을 만들어 줘. 각 단추에 마우스를 올리면 0.4초 뒤 단추 위 8px 에 툴팁이 떠서 "굵게 ⌘B" 처럼 이름과 단축키를 보여 줘. 툴팁이 떠 있을 때 옆 단추로 옮기면 기다리지 않고 바로 바꿔 보여 주고, 마우스가 툴바를 떠난 뒤 0.3초가 지나면 다시 기다리기 상태로 돌아가. 키보드 포커스로도 바로 뜨고 Esc 로 닫혀. 툴팁은 흰 말풍선(모서리 10px, 떠 있는 그림자)이고 나타날 때 scale .9→1 150ms, 사라질 때 100ms. 단추를 누르면 aria-pressed 가 바뀌고 예시 문장에 굵게·기울임·밑줄이 적용돼. 조건: 지금 열려 있는 내 프로젝트에 넣어 줘. 먼저 프로젝트가 쓰는 프레임워크, 스타일 방식(Tailwind·CSS 모듈 등), 색·글꼴·모서리 같은 디자인 값, 이미 있는 컴포넌트를 살펴보고 그 방식 그대로 새 컴포넌트를 만들어. 비슷한 컴포넌트가 이미 있으면 새로 만들지 말고 그걸 고쳐. 새 라이브러리는 설치하지 마. 움직임은 transform·opacity 만 쓰고, prefers-reduced-motion 이 켜져 있으면 움직임을 끄고 결과만 보여 줘. 밝은 화면과 어두운 화면 둘 다 맞추고, 폰 폭 320px 에서도 깨지지 않게. 키보드로도 쓸 수 있게 하고 포커스 링이 보이게 해 줘. 다 만들면 어느 파일을 바꿨고 어디서 확인하면 되는지 알려 줘. 참고 구현(데모 원본 코드·요령): https://utilpick.com/design-pick/tooltip.md — 웹을 읽을 수 있으면 열어서 크기·시간·곡선 값을 맞춰.
```

### React + Tailwind

React 와 Tailwind CSS 를 쓰는 프로젝트에 넣을 컴포넌트 한 파일(.tsx)로 받아요.

```text
글자 꾸미기 툴바(굵게·기울임·밑줄 아이콘 단추 3개)와 그 아래 예시 문장을 만들어 줘. 각 단추에 마우스를 올리면 0.4초 뒤 단추 위 8px 에 툴팁이 떠서 "굵게 ⌘B" 처럼 이름과 단축키를 보여 줘. 툴팁이 떠 있을 때 옆 단추로 옮기면 기다리지 않고 바로 바꿔 보여 주고, 마우스가 툴바를 떠난 뒤 0.3초가 지나면 다시 기다리기 상태로 돌아가. 키보드 포커스로도 바로 뜨고 Esc 로 닫혀. 툴팁은 흰 말풍선(모서리 10px, 떠 있는 그림자)이고 나타날 때 scale .9→1 150ms, 사라질 때 100ms. 단추를 누르면 aria-pressed 가 바뀌고 예시 문장에 굵게·기울임·밑줄이 적용돼. 조건: React + TypeScript 함수 컴포넌트 한 파일(.tsx)로 만들고, 스타일은 Tailwind CSS 클래스로만 써. 외부 UI·애니메이션 라이브러리는 쓰지 말고 상태는 useState·useEffect 로 다뤄. 움직임은 transform·opacity 만 쓰고, motion-reduce: 클래스로 prefers-reduced-motion 일 때 움직임을 꺼. 어두운 화면은 dark: 클래스로 맞추고, 폰 폭 320px 에서도 깨지지 않게. 키보드로도 쓸 수 있게 하고 focus-visible 링이 보이게 해 줘. 강조색은 파랑(#0485F7). 컴포넌트를 쓰는 예시(App.tsx)도 함께 보여 줘. 참고 구현(데모 원본 코드·요령): https://utilpick.com/design-pick/tooltip.md — 웹을 읽을 수 있으면 열어서 크기·시간·곡선 값을 맞춰.
```

### Next.js

Next.js(App Router) 프로젝트의 components 폴더에 넣을 클라이언트 컴포넌트로 받아요.

```text
글자 꾸미기 툴바(굵게·기울임·밑줄 아이콘 단추 3개)와 그 아래 예시 문장을 만들어 줘. 각 단추에 마우스를 올리면 0.4초 뒤 단추 위 8px 에 툴팁이 떠서 "굵게 ⌘B" 처럼 이름과 단축키를 보여 줘. 툴팁이 떠 있을 때 옆 단추로 옮기면 기다리지 않고 바로 바꿔 보여 주고, 마우스가 툴바를 떠난 뒤 0.3초가 지나면 다시 기다리기 상태로 돌아가. 키보드 포커스로도 바로 뜨고 Esc 로 닫혀. 툴팁은 흰 말풍선(모서리 10px, 떠 있는 그림자)이고 나타날 때 scale .9→1 150ms, 사라질 때 100ms. 단추를 누르면 aria-pressed 가 바뀌고 예시 문장에 굵게·기울임·밑줄이 적용돼. 조건: Next.js(App Router) 프로젝트에 넣을 거야. components/ 폴더에 둘 TypeScript 컴포넌트로 만들고 맨 위에 "use client" 를 붙여. 스타일은 Tailwind CSS 클래스로 쓰고, 외부 UI·애니메이션 라이브러리는 쓰지 마. 움직임은 transform·opacity 만 쓰고, motion-reduce: 클래스로 prefers-reduced-motion 일 때 움직임을 꺼. 어두운 화면은 dark: 클래스로 맞추고, 폰 폭 320px 에서도 깨지지 않게. 키보드로도 쓸 수 있게 하고 focus-visible 링이 보이게 해 줘. 강조색은 파랑(#0485F7). app/page.tsx 에서 쓰는 예시도 함께 보여 줘. 참고 구현(데모 원본 코드·요령): https://utilpick.com/design-pick/tooltip.md — 웹을 읽을 수 있으면 열어서 크기·시간·곡선 값을 맞춰.
```

## 참고 구현 (데모 원본 HTML)

```html
<!doctype html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>툴팁 — 유틸픽 디자인픽</title>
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

/* 툴팁 */
.editor{display:grid;justify-items:center;gap:20px}
.toolbar{display:flex;gap:4px;padding:4px;border-radius:999px;background:var(--surface);box-shadow:var(--shadow-surface)}
.tip-wrap{position:relative}
.tool{display:grid;place-items:center;width:40px;height:40px;border:0;border-radius:999px;background:transparent;font-size:16px;cursor:pointer;transition:background-color .1s ease-out,transform .25s ease}
.tool:active{transform:scale(.94)}
.tool[aria-pressed="true"]{background:var(--accent-soft);color:var(--accent-soft-fg)}
@media (hover:hover){.tool:hover{background:var(--surface-2)}.tool[aria-pressed="true"]:hover{background:var(--accent-soft)}}
.tip{position:absolute;left:50%;bottom:calc(100% + 8px);translate:-50% 0;display:flex;align-items:center;gap:6px;padding:6px 10px;border-radius:10px;
  background:var(--surface);box-shadow:var(--shadow-float);font-size:13px;font-weight:600;white-space:nowrap;pointer-events:none;
  opacity:0;transform:translateY(4px) scale(.9);transform-origin:bottom center;transition:opacity .1s ease,transform .1s ease}
.tip kbd{padding:1px 5px;border-radius:5px;background:var(--surface-2);color:var(--muted);font:600 11px/1.5 inherit}
.tip-wrap.show .tip{opacity:1;transform:none;transition-duration:.15s}
.sample{margin:0;font-size:18px}
.sample.bold{font-weight:700}.sample.italic{font-style:italic}.sample.underline{text-decoration:underline;text-underline-offset:4px}
</style>
</head>
<body>
<div class="editor">
  <div class="toolbar" role="toolbar" aria-label="글자 꾸미기">
    <span class="tip-wrap"><button class="tool" aria-labelledby="tip-bold" aria-pressed="false" data-style="bold"><b>B</b></button><span class="tip" role="tooltip" id="tip-bold">굵게 <kbd>⌘B</kbd></span></span>
    <span class="tip-wrap"><button class="tool" aria-labelledby="tip-italic" aria-pressed="false" data-style="italic"><i>I</i></button><span class="tip" role="tooltip" id="tip-italic">기울임 <kbd>⌘I</kbd></span></span>
    <span class="tip-wrap"><button class="tool" aria-labelledby="tip-underline" aria-pressed="false" data-style="underline"><u>U</u></button><span class="tip" role="tooltip" id="tip-underline">밑줄 <kbd>⌘U</kbd></span></span>
  </div>
  <p class="sample" id="sample">유틸픽으로 문서를 꾸며 보세요.</p>
</div>
<script>
const wraps = document.querySelectorAll('.tip-wrap');
const sample = document.getElementById('sample');
let warm = false;
let openTimer = 0;
let coolTimer = 0;

function hideAll(except) {
  wraps.forEach(function (wrap) { if (wrap !== except) wrap.classList.remove('show'); });
}
function show(wrap) {
  clearTimeout(coolTimer);
  hideAll(wrap);
  wrap.classList.add('show');
  warm = true;
}
function hide(wrap) {
  clearTimeout(openTimer);
  wrap.classList.remove('show');
  coolTimer = setTimeout(function () { warm = false; }, 300);
}

wraps.forEach(function (wrap) {
  const button = wrap.querySelector('button');
  wrap.addEventListener('pointerenter', function () {
    clearTimeout(openTimer);
    if (warm) show(wrap);
    else openTimer = setTimeout(function () { show(wrap); }, 400);
  });
  wrap.addEventListener('pointerleave', function () { hide(wrap); });
  button.addEventListener('focus', function () { if (button.matches(':focus-visible')) show(wrap); });
  button.addEventListener('blur', function () { hide(wrap); });
  button.addEventListener('click', function () {
    const on = button.getAttribute('aria-pressed') !== 'true';
    button.setAttribute('aria-pressed', String(on));
    sample.classList.toggle(button.dataset.style, on);
  });
});

document.addEventListener('keydown', function (event) {
  if (event.key === 'Escape') hideAll(null);
});
</script>
</body>
</html>
```
