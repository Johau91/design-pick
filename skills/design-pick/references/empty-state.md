# 빈 화면 안내 (Empty state)

> 아직 아무것도 없는 목록에 그림·한 줄 설명·첫 행동 단추를 보여 주는 화면이에요. 빈칸을 "고장"이 아니라 "여기서 시작하세요"로 바꿔 줘요.

- 묶음: 알림·피드백
- 데모: https://utilpick.com/motion/ui/empty-state

## 이럴 때 써요

- 처음 쓰는 사람의 즐겨찾기·보관함처럼 아직 비어 있는 목록
- 검색·거르기 결과가 하나도 없을 때
- 모든 할 일을 끝내서 비었을 때(칭찬으로 바꾸기)

## 이럴 땐 다른 걸 써요

- 불러오는 중이라 비어 보이는 거라면 → 스켈레톤 로딩(빈 화면을 먼저 보여 주면 "없다"로 착각해요)
- 불러오기에 실패했다면 → 인라인 알림과 다시 시도

## 무엇으로 이루어지나

- 옅은 동그라미 안 아이콘 하나
- 무엇이 없는지 말하는 제목("아직 즐겨찾기가 없어요")
- 어떻게 채우는지 알려 주는 설명 한 줄
- 첫 행동 단추(하나만 강조)

## 잘 만드는 요령

1. 설명은 "데이터가 없습니다" 대신 채우는 방법을 적어요. "자주 쓰는 도구의 별을 누르면 여기에 모여요"처럼요.
2. 단추는 바로 채워 볼 수 있는 행동 하나만 강조해요. 고를 게 많으면 아무것도 안 눌러요.
3. 항목이 생기면 빈 화면은 바로 빠지고, 새 항목은 40ms 씩 차례로 나타나게 하면 "채워졌다"는 느낌이 나요.
4. 마지막 항목을 지우면 빈 화면이 다시 나와야 해요. 빈 목록 틀만 덩그러니 남으면 안 돼요.

## React + Tailwind 컴포넌트

```tsx
// 빈 화면 안내 — 아직 아무것도 없는 목록에 그림·한 줄 설명·첫 행동 단추를 보여 줘요.
// 쓰는 법: {items.length === 0 ? <EmptyState title="아직 즐겨찾기가 없어요" description="…"
//            action={<button>인기 도구 3개 담기</button>} /> : <목록 />}
// icon 을 주지 않으면 별 아이콘. 단추 모양은 emptyActionClass 를 쓰면 데모와 같아요.
// 목록 줄은 데모처럼 starting: 과 transition-delay(40ms 간격)로 아래에서 8px 올라오며 나타나요.
// React 18/19 + Tailwind v4 유틸리티만, 어두운 화면은 dark:(class·미디어 방식 둘 다 됨).
// MIT · 유틸픽 디자인픽 https://utilpick.com/motion/ui/empty-state
'use client';

import { forwardRef, useEffect, useId, useRef, useState, type ReactNode } from 'react';

const ring = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0485f7]';

/** 빈 화면에서 강조할 단추 하나(파랑). */
export const emptyActionClass = `inline-flex h-10 cursor-pointer items-center justify-center gap-2 rounded-full border-0 bg-[#0485f7] px-4 text-[14px] font-semibold text-[#fcfcfc] [transition:scale_.25s_ease,background-color_.1s_ease-out] hover:bg-[#2b97f8] active:scale-[.97] motion-reduce:transition-none ${ring}`;

function StarIcon() {
  return (
    <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 3l2.8 5.9 6.4.7-4.8 4.3 1.4 6.3L12 17l-5.8 3.2 1.4-6.3-4.8-4.3 6.4-.7z" />
    </svg>
  );
}

export type EmptyStateProps = { icon?: ReactNode; title: ReactNode; description?: ReactNode; action?: ReactNode };

export function EmptyState({ icon = <StarIcon />, title, description, action }: EmptyStateProps) {
  return (
    <div className="grid justify-items-center gap-1.5 px-2 pt-6 pb-3 text-center break-keep">
      <div className="mb-2 grid size-16 place-items-center rounded-full bg-[#0485f7]/14 text-[#0485f7] dark:bg-[#0485f7]/20">{icon}</div>
      <h3 className="text-[16px] font-bold">{title}</h3>
      {description && <p className="mb-3 text-[14px] text-[#6b6b76] dark:text-[#a1a1aa]">{description}</p>}
      {action}
    </div>
  );
}

const TOOLS = ['QR 코드 만들기', '글자 수 세기', '이미지 줄이기'];

const FillButton = forwardRef<HTMLButtonElement, { onClick: () => void }>(function FillButton({ onClick }, ref) {
  return <button ref={ref} type="button" className={emptyActionClass} onClick={onClick}>인기 도구 3개 담기</button>;
});

/** 유틸픽 데모와 같은 화면: 빈 즐겨찾기 → "인기 도구 3개 담기" → 하나씩 빼면 다시 빈 화면. */
export default function EmptyStateDemo() {
  const [items, setItems] = useState<string[]>([]);
  const [focus, setFocus] = useState<string | null>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const fillRef = useRef<HTMLButtonElement>(null);
  const titleId = useId();

  useEffect(() => {
    if (focus === null) return;
    if (focus === '') fillRef.current?.focus();
    else listRef.current?.querySelector<HTMLButtonElement>(`button[data-name="${CSS.escape(focus)}"]`)?.focus();
    setFocus(null);
  }, [focus]);

  function remove(name: string) {
    const index = items.indexOf(name);
    const next = items[index + 1] ?? items[index - 1] ?? '';
    setItems(items.filter((item) => item !== name));
    setFocus(next);
  }

  return (
    <section aria-labelledby={titleId} className="w-[min(380px,100%)] rounded-3xl bg-white p-4 text-[#18181b] shadow-[0_2px_4px_rgba(0,0,0,.04),0_1px_2px_rgba(0,0,0,.06),0_0_1px_rgba(0,0,0,.06)] dark:bg-[#1b1b20] dark:text-[#fafafa] dark:shadow-[inset_0_0_0_1px_rgba(255,255,255,.06)]">
      <header className="mb-2 flex items-baseline justify-between px-1">
        <h2 id={titleId} className="text-[16px] font-bold">즐겨찾기</h2>
        <span className="text-[13px] text-[#6b6b76] dark:text-[#a1a1aa]">{items.length}개</span>
      </header>
      {items.length === 0 ? (
        <EmptyState
          title="아직 즐겨찾기가 없어요"
          description="자주 쓰는 도구의 별을 누르면 여기에 모여요."
          action={<FillButton ref={fillRef} onClick={() => { setItems(TOOLS); setFocus(TOOLS[0]); }} />}
        />
      ) : (
        <ul ref={listRef} className="grid list-none gap-1">
          {items.map((name, index) => (
            <li
              key={name}
              style={{ transitionDelay: `${index * 40}ms` }}
              className="flex items-center justify-between rounded-[14px] bg-[#f0f0f2] py-2.5 pr-2 pl-3 text-[14px] font-semibold transition-[opacity,translate] duration-[350ms] ease-[cubic-bezier(.32,.72,0,1)] starting:translate-y-2 starting:opacity-0 motion-reduce:transition-none dark:bg-[#25252b]"
            >
              <span>{name}</span>
              <button
                type="button"
                data-name={name}
                aria-label={`${name} 빼기`}
                onClick={() => remove(name)}
                className={`grid size-7 cursor-pointer place-items-center rounded-full border-0 bg-transparent text-[#6b6b76] hover:bg-[#e6e6ea] dark:text-[#a1a1aa] dark:hover:bg-[#303037] ${ring}`}
              >
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
```

## AI 에게 시키는 프롬프트

Claude Code·Cursor·ChatGPT 에 붙여 넣으세요. 본문은 같고 끝의 조건만 다릅니다.

### 내 프로젝트

Claude Code·Cursor 처럼 내 프로젝트를 여는 AI 에 붙여 넣으면, 프로젝트가 쓰는 방식(React·Vue, Tailwind 등)과 색·글꼴에 맞춰 넣어 줘요.

```text
"즐겨찾기" 패널을 만들어 줘. 비어 있을 때는 가운데에 옅은 파랑 동그라미 안 별 아이콘, 제목 "아직 즐겨찾기가 없어요", 설명 "자주 쓰는 도구의 별을 누르면 여기에 모여요.", 파란 단추 "인기 도구 3개 담기"를 보여 줘. 단추를 누르면 빈 화면이 사라지고 도구 3개(QR 코드 만들기, 글자 수 세기, 이미지 줄이기)가 40ms 간격으로 아래에서 8px 올라오며 나타나. 각 줄에 빼기 단추가 있고, 마지막 하나까지 빼면 빈 화면이 다시 나와. 머리에는 "즐겨찾기"와 개수. 패널은 흰 카드(모서리 24px). 조건: 지금 열려 있는 내 프로젝트에 넣어 줘. 먼저 프로젝트가 쓰는 프레임워크, 스타일 방식(Tailwind·CSS 모듈 등), 색·글꼴·모서리 같은 디자인 값, 이미 있는 컴포넌트를 살펴보고 그 방식 그대로 새 컴포넌트를 만들어. 비슷한 컴포넌트가 이미 있으면 새로 만들지 말고 그걸 고쳐. 새 라이브러리는 설치하지 마. 움직임은 transform·opacity 만 쓰고, prefers-reduced-motion 이 켜져 있으면 움직임을 끄고 결과만 보여 줘. 밝은 화면과 어두운 화면 둘 다 맞추고, 폰 폭 320px 에서도 깨지지 않게. 키보드로도 쓸 수 있게 하고 포커스 링이 보이게 해 줘. 다 만들면 어느 파일을 바꿨고 어디서 확인하면 되는지 알려 줘. 참고 구현(데모 원본 코드·요령): https://utilpick.com/design-pick/empty-state.md — 웹을 읽을 수 있으면 열어서 크기·시간·곡선 값을 맞춰.
```

### React + Tailwind

React 와 Tailwind CSS 를 쓰는 프로젝트에 넣을 컴포넌트 한 파일(.tsx)로 받아요.

```text
"즐겨찾기" 패널을 만들어 줘. 비어 있을 때는 가운데에 옅은 파랑 동그라미 안 별 아이콘, 제목 "아직 즐겨찾기가 없어요", 설명 "자주 쓰는 도구의 별을 누르면 여기에 모여요.", 파란 단추 "인기 도구 3개 담기"를 보여 줘. 단추를 누르면 빈 화면이 사라지고 도구 3개(QR 코드 만들기, 글자 수 세기, 이미지 줄이기)가 40ms 간격으로 아래에서 8px 올라오며 나타나. 각 줄에 빼기 단추가 있고, 마지막 하나까지 빼면 빈 화면이 다시 나와. 머리에는 "즐겨찾기"와 개수. 패널은 흰 카드(모서리 24px). 조건: React + TypeScript 함수 컴포넌트 한 파일(.tsx)로 만들고, 스타일은 Tailwind CSS 클래스로만 써. 외부 UI·애니메이션 라이브러리는 쓰지 말고 상태는 useState·useEffect 로 다뤄. 움직임은 transform·opacity 만 쓰고, motion-reduce: 클래스로 prefers-reduced-motion 일 때 움직임을 꺼. 어두운 화면은 dark: 클래스로 맞추고, 폰 폭 320px 에서도 깨지지 않게. 키보드로도 쓸 수 있게 하고 focus-visible 링이 보이게 해 줘. 강조색은 파랑(#0485F7). 컴포넌트를 쓰는 예시(App.tsx)도 함께 보여 줘. 참고 구현(데모 원본 코드·요령): https://utilpick.com/design-pick/empty-state.md — 웹을 읽을 수 있으면 열어서 크기·시간·곡선 값을 맞춰.
```

### Next.js

Next.js(App Router) 프로젝트의 components 폴더에 넣을 클라이언트 컴포넌트로 받아요.

```text
"즐겨찾기" 패널을 만들어 줘. 비어 있을 때는 가운데에 옅은 파랑 동그라미 안 별 아이콘, 제목 "아직 즐겨찾기가 없어요", 설명 "자주 쓰는 도구의 별을 누르면 여기에 모여요.", 파란 단추 "인기 도구 3개 담기"를 보여 줘. 단추를 누르면 빈 화면이 사라지고 도구 3개(QR 코드 만들기, 글자 수 세기, 이미지 줄이기)가 40ms 간격으로 아래에서 8px 올라오며 나타나. 각 줄에 빼기 단추가 있고, 마지막 하나까지 빼면 빈 화면이 다시 나와. 머리에는 "즐겨찾기"와 개수. 패널은 흰 카드(모서리 24px). 조건: Next.js(App Router) 프로젝트에 넣을 거야. components/ 폴더에 둘 TypeScript 컴포넌트로 만들고 맨 위에 "use client" 를 붙여. 스타일은 Tailwind CSS 클래스로 쓰고, 외부 UI·애니메이션 라이브러리는 쓰지 마. 움직임은 transform·opacity 만 쓰고, motion-reduce: 클래스로 prefers-reduced-motion 일 때 움직임을 꺼. 어두운 화면은 dark: 클래스로 맞추고, 폰 폭 320px 에서도 깨지지 않게. 키보드로도 쓸 수 있게 하고 focus-visible 링이 보이게 해 줘. 강조색은 파랑(#0485F7). app/page.tsx 에서 쓰는 예시도 함께 보여 줘. 참고 구현(데모 원본 코드·요령): https://utilpick.com/design-pick/empty-state.md — 웹을 읽을 수 있으면 열어서 크기·시간·곡선 값을 맞춰.
```

## 참고 구현 (데모 원본 HTML)

```html
<!doctype html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>빈 화면 안내 — 유틸픽 디자인픽</title>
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

/* 빈 화면 안내 */
.panel{width:min(380px,100%);padding:16px;border-radius:24px;background:var(--surface);box-shadow:var(--shadow-surface)}
.panel header{display:flex;align-items:baseline;justify-content:space-between;margin-bottom:8px;padding:0 4px}
.panel h2{margin:0;font-size:16px}
.panel header span{color:var(--muted);font-size:13px}
.empty{display:grid;justify-items:center;gap:6px;padding:24px 8px 12px;text-align:center}
.art{display:grid;place-items:center;width:64px;height:64px;margin-bottom:8px;border-radius:999px;background:var(--accent-soft);color:var(--accent)}
.empty h3{margin:0;font-size:16px}
.empty p{margin:0 0 12px;color:var(--muted);font-size:14px}
.list{display:grid;gap:4px;margin:0;padding:0;list-style:none}
.list li{display:flex;align-items:center;justify-content:space-between;padding:10px 8px 10px 12px;border-radius:14px;background:var(--surface-2);font-size:14px;font-weight:600;
  animation:rise .35s var(--ease) both}
.list button{display:grid;place-items:center;width:28px;height:28px;border:0;border-radius:999px;background:transparent;color:var(--muted);cursor:pointer}
@media (hover:hover){.list button:hover{background:var(--surface-3)}}
@keyframes rise{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}
</style>
</head>
<body>
<section class="panel" aria-labelledby="panel-title">
  <header><h2 id="panel-title">즐겨찾기</h2><span id="count">0개</span></header>
  <div class="empty" id="empty">
    <div class="art"><svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l2.8 5.9 6.4.7-4.8 4.3 1.4 6.3L12 17l-5.8 3.2 1.4-6.3-4.8-4.3 6.4-.7z"/></svg></div>
    <h3>아직 즐겨찾기가 없어요</h3>
    <p>자주 쓰는 도구의 별을 누르면 여기에 모여요.</p>
    <button class="btn btn-primary" id="fill">인기 도구 3개 담기</button>
  </div>
  <ul class="list" id="list" hidden></ul>
</section>
<template id="remove-icon"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></template>
<script>
const tools = ['QR 코드 만들기', '글자 수 세기', '이미지 줄이기'];
const empty = document.getElementById('empty');
const list = document.getElementById('list');
const count = document.getElementById('count');
const removeIcon = document.getElementById('remove-icon');

function render() {
  const size = list.children.length;
  count.textContent = size + '개';
  empty.hidden = size > 0;
  list.hidden = size === 0;
}

document.getElementById('fill').addEventListener('click', function () {
  tools.forEach(function (name, index) {
    const item = document.createElement('li');
    item.style.animationDelay = index * 40 + 'ms';
    const label = document.createElement('span');
    label.textContent = name;
    const remove = document.createElement('button');
    remove.setAttribute('aria-label', name + ' 빼기');
    remove.appendChild(removeIcon.content.cloneNode(true));
    item.append(label, remove);
    list.appendChild(item);
  });
  render();
  list.querySelector('button').focus();
});

list.addEventListener('click', function (event) {
  const button = event.target.closest('button');
  if (!button) return;
  const item = button.closest('li');
  const next = item.nextElementSibling || item.previousElementSibling;
  item.remove();
  render();
  if (next) next.querySelector('button').focus();
  else document.getElementById('fill').focus();
});
</script>
</body>
</html>
```
