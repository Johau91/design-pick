# 토스트 알림 (Toast)

> 화면 아래에 잠깐 떴다가 저절로 사라지는 작은 알림이에요. 저장·전송처럼 "방금 한 일이 됐다"는 걸 하던 일을 막지 않고 알려 줘요.

- 묶음: 알림·피드백
- 데모: https://utilpick.com/motion/ui/toast

## 이럴 때 써요

- 저장, 전송, 설정 변경처럼 결과가 성공으로 끝난 일을 알릴 때
- 사용자가 따로 할 일이 없는 짧은 소식일 때(한 줄, 길어도 두 줄)
- 같은 화면에서 일을 계속 이어 가야 할 때

## 이럴 땐 다른 걸 써요

- 실패해서 사용자가 뭔가 해야 하면 → 인라인 알림(화면에 남아 있어야 해요)
- 되돌릴 수 있는 삭제라면 → 실행 취소 스낵바
- 되돌릴 수 없는 일을 하기 전이라면 → 확인 대화상자

## 무엇으로 이루어지나

- 쌓이는 자리(화면 아래 가운데, 폰은 양옆 16px 여백)
- 상태 아이콘(성공은 초록 체크)
- 제목 한 줄
- 설명 한 줄(선택)
- 사라지는 시간(3~5초)

## 잘 만드는 요령

1. 나타날 때 350ms 정도로 아래에서 미끄러져 올라오고, 사라질 때는 250ms 로 더 빨리 빠지게 하면 가볍게 느껴져요.
2. 여러 개가 쌓이면 최대 3개까지만 보여 주고 가장 오래된 것부터 지워요. 화면을 알림이 덮으면 안 돼요.
3. 알림 칸 묶음에 aria-live="polite" 를 달아 화면 읽기 프로그램도 내용을 읽게 해요. 저절로 사라지니 중요한 실패 소식에는 쓰지 않아요.
4. 떠 있는 요소라 그림자를 위·아래 두 방향으로 주면 바닥 카드와 구분돼요. 어두운 화면에선 그림자 대신 얇은 밝은 테두리를 써요.

## React + Tailwind 컴포넌트

```tsx
// 토스트 알림 — 화면 아래 가운데에 잠깐 떴다가 저절로 사라지는 작은 알림.
// 쓰는 법: 앱 어딘가에 <Toaster /> 를 한 번 두고, 어디서든 toast({ title, description }) 를 부르면 돼요.
//   const { toast } = useToast();  toast({ title: '저장했어요', description: '메모를 보관함에 넣었어요.' });
// 최대 3개까지 위로 쌓이고(오래된 것부터 지움), 3초 뒤 250ms 동안 작아지며 사라져요. 묶음에는 aria-live="polite".
// React 18/19 + Tailwind v4 유틸리티만 씁니다. 어두운 화면은 dark: 변형(class 방식·미디어 방식 둘 다 됨).
// MIT · 유틸픽 디자인픽 https://utilpick.com/motion/ui/toast
'use client';

import { useState, useSyncExternalStore } from 'react';

export type ToastInput = { title: string; description?: string; /** 보여 줄 시간(ms). 기본 3000 */ duration?: number };
type ToastItem = ToastInput & { id: number; leaving: boolean };

const EXIT_MS = 250;
let items: ToastItem[] = [];
let nextId = 1;
const listeners = new Set<() => void>();

function emit(next: ToastItem[]) {
  items = next;
  listeners.forEach((listener) => listener());
}
function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => { listeners.delete(listener); };
}
const getSnapshot = () => items;

/** 토스트를 닫아요(작아지며 사라진 뒤 목록에서 빠짐). */
export function dismiss(id: number) {
  if (!items.some((item) => item.id === id && !item.leaving)) return;
  emit(items.map((item) => (item.id === id ? { ...item, leaving: true } : item)));
  setTimeout(() => emit(items.filter((item) => item.id !== id)), EXIT_MS);
}

/** 토스트를 띄우고 id 를 돌려줘요. 컴포넌트 밖에서도 부를 수 있어요. */
export function toast(input: ToastInput): number {
  const id = nextId++;
  emit([...items, { ...input, id, leaving: false }]);
  setTimeout(() => dismiss(id), input.duration ?? 3000);
  return id;
}

export function useToast() {
  return { toast, dismiss };
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="mt-px flex-none text-[#12a150] dark:text-[#17c964]">
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  );
}

const ENTER = '[transition:opacity_350ms_cubic-bezier(.32,.72,0,1),translate_350ms_cubic-bezier(.32,.72,0,1),scale_350ms_cubic-bezier(.32,.72,0,1)] starting:translate-y-full starting:opacity-0';
const LEAVE = '[transition:opacity_150ms_ease-out,translate_250ms_cubic-bezier(.32,.72,0,1),scale_250ms_cubic-bezier(.32,.72,0,1)] translate-y-2 scale-[.96] opacity-0';

/** 토스트가 쌓이는 자리. 앱에 한 번만 둬요. */
export function Toaster({ max = 3 }: { /** 한꺼번에 보이는 최대 개수 */ max?: number }) {
  const all = useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
  const visible = all.slice(-max);
  return (
    <div aria-live="polite" className="fixed bottom-4 left-1/2 z-50 flex w-[min(360px,calc(100vw-32px))] -translate-x-1/2 flex-col gap-2 break-keep">
      {visible.map((item) => (
        <div
          key={item.id}
          className={`flex items-start gap-2.5 rounded-[20px] bg-white px-4 py-3 text-[14px] font-semibold text-[#18181b] shadow-[0_2px_8px_rgba(0,0,0,.06),0_-6px_12px_rgba(0,0,0,.03),0_14px_28px_rgba(0,0,0,.08)] motion-reduce:transition-none dark:bg-[#1b1b20] dark:text-[#fafafa] dark:shadow-[inset_0_0_0_1px_rgba(255,255,255,.12),0_14px_28px_rgba(0,0,0,.45)] ${item.leaving ? LEAVE : ENTER}`}
        >
          <CheckIcon />
          <p className="m-0 flex-1">
            {item.title}
            {item.description && <small className="mt-0.5 block text-[13px] font-normal text-[#6b6b76] dark:text-[#a1a1aa]">{item.description}</small>}
          </p>
        </div>
      ))}
    </div>
  );
}

/** 유틸픽 데모와 같은 화면: "저장하기"를 누를 때마다 토스트가 하나씩 쌓여요. */
export default function ToastDemo() {
  const { toast } = useToast();
  const [count, setCount] = useState(0);
  return (
    <div className="mt-6 self-start">
      <button
        type="button"
        onClick={() => {
          const next = count + 1;
          setCount(next);
          toast({ title: '저장했어요', description: `메모 ${next}번을 내 보관함에 넣었어요.` });
        }}
        className="inline-flex h-10 cursor-pointer items-center justify-center gap-2 rounded-full border-0 bg-[#0485f7] px-4 text-[14px] font-semibold text-[#fcfcfc] [transition:scale_.25s_ease,background-color_.1s_ease-out] hover:bg-[#2b97f8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0485f7] active:scale-[.97] motion-reduce:transition-none"
      >
        저장하기
      </button>
      <Toaster />
    </div>
  );
}
```

## AI 에게 시키는 프롬프트

Claude Code·Cursor·ChatGPT 에 붙여 넣으세요. 본문은 같고 끝의 조건만 다릅니다.

### 내 프로젝트

Claude Code·Cursor 처럼 내 프로젝트를 여는 AI 에 붙여 넣으면, 프로젝트가 쓰는 방식(React·Vue, Tailwind 등)과 색·글꼴에 맞춰 넣어 줘요.

```text
"저장하기" 버튼을 누르면 화면 아래 가운데에 토스트 알림이 뜨는 화면을 만들어 줘. 토스트는 흰 카드(모서리 20px)에 초록 체크 아이콘, 굵은 제목 "저장했어요", 회색 설명 한 줄. 나타날 때 아래에서 위로 350ms cubic-bezier(.32,.72,0,1) 로 미끄러져 올라오고, 3초 뒤 250ms 동안 살짝 작아지며(scale .96) 흐려져 사라져. 여러 번 누르면 위로 쌓이되 최대 3개까지만 보이고 오래된 것부터 지워. 토스트 묶음에는 aria-live="polite". 그림자는 위·아래 두 방향으로 옅게. 조건: 지금 열려 있는 내 프로젝트에 넣어 줘. 먼저 프로젝트가 쓰는 프레임워크, 스타일 방식(Tailwind·CSS 모듈 등), 색·글꼴·모서리 같은 디자인 값, 이미 있는 컴포넌트를 살펴보고 그 방식 그대로 새 컴포넌트를 만들어. 비슷한 컴포넌트가 이미 있으면 새로 만들지 말고 그걸 고쳐. 새 라이브러리는 설치하지 마. 움직임은 transform·opacity 만 쓰고, prefers-reduced-motion 이 켜져 있으면 움직임을 끄고 결과만 보여 줘. 밝은 화면과 어두운 화면 둘 다 맞추고, 폰 폭 320px 에서도 깨지지 않게. 키보드로도 쓸 수 있게 하고 포커스 링이 보이게 해 줘. 다 만들면 어느 파일을 바꿨고 어디서 확인하면 되는지 알려 줘. 참고 구현(데모 원본 코드·요령): https://utilpick.com/design-pick/toast.md — 웹을 읽을 수 있으면 열어서 크기·시간·곡선 값을 맞춰.
```

### React + Tailwind

React 와 Tailwind CSS 를 쓰는 프로젝트에 넣을 컴포넌트 한 파일(.tsx)로 받아요.

```text
"저장하기" 버튼을 누르면 화면 아래 가운데에 토스트 알림이 뜨는 화면을 만들어 줘. 토스트는 흰 카드(모서리 20px)에 초록 체크 아이콘, 굵은 제목 "저장했어요", 회색 설명 한 줄. 나타날 때 아래에서 위로 350ms cubic-bezier(.32,.72,0,1) 로 미끄러져 올라오고, 3초 뒤 250ms 동안 살짝 작아지며(scale .96) 흐려져 사라져. 여러 번 누르면 위로 쌓이되 최대 3개까지만 보이고 오래된 것부터 지워. 토스트 묶음에는 aria-live="polite". 그림자는 위·아래 두 방향으로 옅게. 조건: React + TypeScript 함수 컴포넌트 한 파일(.tsx)로 만들고, 스타일은 Tailwind CSS 클래스로만 써. 외부 UI·애니메이션 라이브러리는 쓰지 말고 상태는 useState·useEffect 로 다뤄. 움직임은 transform·opacity 만 쓰고, motion-reduce: 클래스로 prefers-reduced-motion 일 때 움직임을 꺼. 어두운 화면은 dark: 클래스로 맞추고, 폰 폭 320px 에서도 깨지지 않게. 키보드로도 쓸 수 있게 하고 focus-visible 링이 보이게 해 줘. 강조색은 파랑(#0485F7). 컴포넌트를 쓰는 예시(App.tsx)도 함께 보여 줘. 참고 구현(데모 원본 코드·요령): https://utilpick.com/design-pick/toast.md — 웹을 읽을 수 있으면 열어서 크기·시간·곡선 값을 맞춰.
```

### Next.js

Next.js(App Router) 프로젝트의 components 폴더에 넣을 클라이언트 컴포넌트로 받아요.

```text
"저장하기" 버튼을 누르면 화면 아래 가운데에 토스트 알림이 뜨는 화면을 만들어 줘. 토스트는 흰 카드(모서리 20px)에 초록 체크 아이콘, 굵은 제목 "저장했어요", 회색 설명 한 줄. 나타날 때 아래에서 위로 350ms cubic-bezier(.32,.72,0,1) 로 미끄러져 올라오고, 3초 뒤 250ms 동안 살짝 작아지며(scale .96) 흐려져 사라져. 여러 번 누르면 위로 쌓이되 최대 3개까지만 보이고 오래된 것부터 지워. 토스트 묶음에는 aria-live="polite". 그림자는 위·아래 두 방향으로 옅게. 조건: Next.js(App Router) 프로젝트에 넣을 거야. components/ 폴더에 둘 TypeScript 컴포넌트로 만들고 맨 위에 "use client" 를 붙여. 스타일은 Tailwind CSS 클래스로 쓰고, 외부 UI·애니메이션 라이브러리는 쓰지 마. 움직임은 transform·opacity 만 쓰고, motion-reduce: 클래스로 prefers-reduced-motion 일 때 움직임을 꺼. 어두운 화면은 dark: 클래스로 맞추고, 폰 폭 320px 에서도 깨지지 않게. 키보드로도 쓸 수 있게 하고 focus-visible 링이 보이게 해 줘. 강조색은 파랑(#0485F7). app/page.tsx 에서 쓰는 예시도 함께 보여 줘. 참고 구현(데모 원본 코드·요령): https://utilpick.com/design-pick/toast.md — 웹을 읽을 수 있으면 열어서 크기·시간·곡선 값을 맞춰.
```

## 참고 구현 (데모 원본 HTML)

```html
<!doctype html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>토스트 알림 — 유틸픽 디자인픽</title>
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

/* 토스트 알림 */
body{place-items:start center;padding-top:48px}
.toasts{position:fixed;left:50%;bottom:16px;width:min(360px,calc(100vw - 32px));transform:translateX(-50%);display:flex;flex-direction:column;gap:8px}
.toast{display:flex;align-items:flex-start;gap:10px;padding:12px 16px;border-radius:20px;background:var(--surface);box-shadow:var(--shadow-float);font-size:14px;font-weight:600;
  animation:toast-in .35s var(--ease)}
.toast svg{flex:none;margin-top:1px;color:var(--success)}
.toast p{margin:0;flex:1}
.toast small{display:block;margin-top:2px;color:var(--muted);font-size:13px;font-weight:400}
.toast.out{opacity:0;transform:translateY(8px) scale(.96);transition:opacity .15s ease-out,transform .25s var(--ease)}
@keyframes toast-in{from{opacity:0;transform:translateY(100%)}to{opacity:1;transform:translateY(0)}}
</style>
</head>
<body>
<button class="btn btn-primary" id="save">저장하기</button>
<div class="toasts" aria-live="polite"></div>
<template id="toast-icon"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></template>
<script>
const box = document.querySelector('.toasts');
const iconTemplate = document.getElementById('toast-icon');
let count = 0;
document.getElementById('save').addEventListener('click', function () {
  count += 1;
  const toast = document.createElement('div');
  toast.className = 'toast';
  const text = document.createElement('p');
  text.textContent = '저장했어요';
  const detail = document.createElement('small');
  detail.textContent = '메모 ' + count + '번을 내 보관함에 넣었어요.';
  text.appendChild(detail);
  toast.append(iconTemplate.content.cloneNode(true), text);
  box.appendChild(toast);
  while (box.children.length > 3) box.firstElementChild.remove();
  setTimeout(function () {
    toast.classList.add('out');
    setTimeout(function () { toast.remove(); }, 250);
  }, 3000);
});
</script>
</body>
</html>
```
