# 복사 완료 표시 (Copy feedback)

> 복사 단추를 누르면 그 자리에서 아이콘이 체크로 바뀌고 "복사됨"이 2초 동안 보여요. 클립보드는 눈에 안 보여서, 단추가 직접 대답해 줘야 사용자가 다시 누르지 않아요.

- 묶음: 알림·피드백
- 데모: https://utilpick.com/motion/ui/copy-feedback

## 이럴 때 써요

- 링크·코드·쿠폰 번호처럼 복사해 가는 값 옆
- 공유 링크 만들기 결과
- 작은 단추 하나로 끝나는 즉시 행동(저장, 좋아요 등)

## 이럴 땐 다른 걸 써요

- 복사한 뒤 다른 곳으로 이어지는 안내가 필요하면 → 토스트
- 복사가 막힌 브라우저 → 값을 선택해 두고 직접 복사하라고 안내

## 무엇으로 이루어지나

- 복사할 값(고정폭 글꼴)
- 복사 아이콘과 체크 아이콘(같은 자리에 겹침)
- 바뀌는 글자("복사" → "복사됨")
- 화면 읽기용 알림 문장

## 잘 만드는 요령

1. 알림을 따로 띄우지 말고 누른 단추가 바로 바뀌게 해요. 눈이 이미 단추에 있어서 가장 빨리 알아봐요.
2. 두 아이콘을 같은 자리에 겹쳐 두고 크기(scale)와 투명도로 바꿔치기해요. 200ms 면 충분하고, 2초 뒤 원래대로 돌아와요.
3. 복사가 막히는 브라우저(권한 거부 등)도 있어요. 실패하면 값을 선택해 두고 "직접 복사해 주세요"라고 알려 줘요.
4. 단추 글자가 바뀌어도 너비가 흔들리지 않게 최소 너비를 정해 둬요.

## React + Tailwind 컴포넌트

```tsx
// 복사 완료 표시 — 복사 단추를 누르면 그 자리에서 아이콘이 체크로, 글자가 "복사됨"으로 2초 동안 바뀌어요.
// 쓰는 법: <CopyButton value="https://…" onError={…} />  또는 칸까지 통째로 <CopyField value="https://utilpick.com/s/7Kq2" display="utilpick.com/s/7Kq2" />
// 두 아이콘을 겹쳐 두고 scale·opacity 로 바꿔치기(200ms cubic-bezier(.32,.72,0,1)), 단추 최소 너비로 흔들림 없음.
// 복사가 막히면(CopyField) 링크 글자를 선택해 두고 빨간 안내를 보여 줘요. 결과는 aria-live 로도 알려요.
// React 18/19 + Tailwind v4 유틸리티만, 어두운 화면은 dark:(class·미디어 방식 둘 다 됨).
// MIT · 유틸픽 디자인픽 https://utilpick.com/motion/ui/copy-feedback
'use client';

import { useEffect, useRef, useState } from 'react';

const ring = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0485f7]';
const iconSwap = 'col-start-1 row-start-1 transition-[opacity,scale] duration-200 ease-[cubic-bezier(.32,.72,0,1)] motion-reduce:transition-none';

export type CopyButtonProps = {
  value: string;
  label?: string;
  copiedLabel?: string;
  /** "복사됨"을 보여 주는 시간(ms). 기본 2000 */
  duration?: number;
  onCopied?: () => void;
  onError?: (error: unknown) => void;
};

export function CopyButton({ value, label = '복사', copiedLabel = '복사됨', duration = 2000, onCopied, onError }: CopyButtonProps) {
  const [done, setDone] = useState(false);
  const [live, setLive] = useState('');
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  async function copy() {
    clearTimeout(timer.current);
    try {
      await navigator.clipboard.writeText(value);
      setDone(true);
      setLive('링크를 복사했어요');
      onCopied?.();
      timer.current = setTimeout(() => setDone(false), duration);
    } catch (error) {
      setLive('복사가 막혔어요. 선택된 글자를 직접 복사해 주세요');
      onError?.(error);
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={copy}
        className={`inline-flex h-9 min-w-[92px] cursor-pointer items-center justify-center gap-1.5 rounded-full border-0 px-3.5 text-[14px] font-semibold [transition:background-color_.2s_ease-out,color_.2s_ease-out,scale_.25s_ease] active:scale-[.97] motion-reduce:transition-none ${ring} ${
          done
            ? 'bg-[#12a150]/14 text-[#0e7a3d] dark:bg-[#17c964]/16 dark:text-[#5fe39a]'
            : 'bg-[#f0f0f2] text-[#18181b] hover:bg-[#e6e6ea] dark:bg-[#25252b] dark:text-[#fafafa] dark:hover:bg-[#303037]'
        }`}
      >
        <span className="grid">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={`${iconSwap} ${done ? 'scale-[.4] opacity-0' : 'scale-100 opacity-100'}`}>
            <rect x="8" y="8" width="12" height="12" rx="2.5" />
            <path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" />
          </svg>
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={`${iconSwap} ${done ? 'scale-100 opacity-100' : 'scale-[.4] opacity-0'}`}>
            <path d="M5 12.5l4.5 4.5L19 7.5" />
          </svg>
        </span>
        <span>{done ? copiedLabel : label}</span>
      </button>
      <span className="sr-only" aria-live="polite">{live}</span>
    </>
  );
}

export type CopyFieldProps = {
  /** 복사할 값. */
  value: string;
  /** 칸에 보여 줄 글자(없으면 value). */
  display?: string;
};

export function CopyField({ value, display = value }: CopyFieldProps) {
  const codeRef = useRef<HTMLElement>(null);
  const [error, setError] = useState(false);
  return (
    <div className="grid w-[min(380px,100%)] gap-2 break-keep">
      <div className="flex items-center gap-2 rounded-full bg-white py-1.5 pr-1.5 pl-4 text-[#18181b] shadow-[0_2px_4px_rgba(0,0,0,.04),0_1px_2px_rgba(0,0,0,.06),0_0_1px_rgba(0,0,0,.06)] dark:bg-[#1b1b20] dark:text-[#fafafa] dark:shadow-[inset_0_0_0_1px_rgba(255,255,255,.06)]">
        <code ref={codeRef} className="min-w-0 flex-1 truncate font-mono text-[14px] leading-[1.4] font-medium">{display}</code>
        <CopyButton
          value={value}
          onCopied={() => setError(false)}
          onError={() => {
            // 직접 복사할 수 있게 글자를 선택해 둬요.
            const code = codeRef.current;
            const selection = window.getSelection();
            if (code && selection) {
              const range = document.createRange();
              range.selectNodeContents(code);
              selection.removeAllRanges();
              selection.addRange(range);
            }
            setError(true);
          }}
        />
      </div>
      {error && <p className="px-4 text-[13px] text-[#e5484d] dark:text-[#f2555a]">복사가 막혔어요. 선택된 글자를 직접 복사해 주세요.</p>}
    </div>
  );
}

/** 유틸픽 데모와 같은 화면: 공유 링크 칸과 복사 단추. */
export default function CopyFeedbackDemo() {
  return <CopyField value="https://utilpick.com/s/7Kq2" display="utilpick.com/s/7Kq2" />;
}
```

## AI 에게 시키는 프롬프트

Claude Code·Cursor·ChatGPT 에 붙여 넣으세요. 본문은 같고 끝의 조건만 다릅니다.

### 내 프로젝트

Claude Code·Cursor 처럼 내 프로젝트를 여는 AI 에 붙여 넣으면, 프로젝트가 쓰는 방식(React·Vue, Tailwind 등)과 색·글꼴에 맞춰 넣어 줘요.

```text
공유 링크 "utilpick.com/s/7Kq2" 를 보여 주는 칸 오른쪽에 복사 단추를 만들어 줘. 누르면 navigator.clipboard.writeText 로 복사하고, 단추 안 복사 아이콘이 작아지며 사라지고 같은 자리에 체크 아이콘이 커지며 나타나(200ms, cubic-bezier(.32,.72,0,1)). 글자는 "복사" → "복사됨", 단추 색은 옅은 초록으로 바뀌고 2초 뒤 원래대로 돌아와. 글자가 바뀌어도 단추 너비는 그대로. 복사에 실패하면 링크 글자를 선택해 두고 빨간 글씨로 "복사가 막혔어요. 선택된 글자를 직접 복사해 주세요"를 보여 줘. 결과는 화면에 안 보이는 aria-live 문장으로도 알려 줘. 조건: 지금 열려 있는 내 프로젝트에 넣어 줘. 먼저 프로젝트가 쓰는 프레임워크, 스타일 방식(Tailwind·CSS 모듈 등), 색·글꼴·모서리 같은 디자인 값, 이미 있는 컴포넌트를 살펴보고 그 방식 그대로 새 컴포넌트를 만들어. 비슷한 컴포넌트가 이미 있으면 새로 만들지 말고 그걸 고쳐. 새 라이브러리는 설치하지 마. 움직임은 transform·opacity 만 쓰고, prefers-reduced-motion 이 켜져 있으면 움직임을 끄고 결과만 보여 줘. 밝은 화면과 어두운 화면 둘 다 맞추고, 폰 폭 320px 에서도 깨지지 않게. 키보드로도 쓸 수 있게 하고 포커스 링이 보이게 해 줘. 다 만들면 어느 파일을 바꿨고 어디서 확인하면 되는지 알려 줘. 참고 구현(데모 원본 코드·요령): https://utilpick.com/design-pick/copy-feedback.md — 웹을 읽을 수 있으면 열어서 크기·시간·곡선 값을 맞춰.
```

### React + Tailwind

React 와 Tailwind CSS 를 쓰는 프로젝트에 넣을 컴포넌트 한 파일(.tsx)로 받아요.

```text
공유 링크 "utilpick.com/s/7Kq2" 를 보여 주는 칸 오른쪽에 복사 단추를 만들어 줘. 누르면 navigator.clipboard.writeText 로 복사하고, 단추 안 복사 아이콘이 작아지며 사라지고 같은 자리에 체크 아이콘이 커지며 나타나(200ms, cubic-bezier(.32,.72,0,1)). 글자는 "복사" → "복사됨", 단추 색은 옅은 초록으로 바뀌고 2초 뒤 원래대로 돌아와. 글자가 바뀌어도 단추 너비는 그대로. 복사에 실패하면 링크 글자를 선택해 두고 빨간 글씨로 "복사가 막혔어요. 선택된 글자를 직접 복사해 주세요"를 보여 줘. 결과는 화면에 안 보이는 aria-live 문장으로도 알려 줘. 조건: React + TypeScript 함수 컴포넌트 한 파일(.tsx)로 만들고, 스타일은 Tailwind CSS 클래스로만 써. 외부 UI·애니메이션 라이브러리는 쓰지 말고 상태는 useState·useEffect 로 다뤄. 움직임은 transform·opacity 만 쓰고, motion-reduce: 클래스로 prefers-reduced-motion 일 때 움직임을 꺼. 어두운 화면은 dark: 클래스로 맞추고, 폰 폭 320px 에서도 깨지지 않게. 키보드로도 쓸 수 있게 하고 focus-visible 링이 보이게 해 줘. 강조색은 파랑(#0485F7). 컴포넌트를 쓰는 예시(App.tsx)도 함께 보여 줘. 참고 구현(데모 원본 코드·요령): https://utilpick.com/design-pick/copy-feedback.md — 웹을 읽을 수 있으면 열어서 크기·시간·곡선 값을 맞춰.
```

### Next.js

Next.js(App Router) 프로젝트의 components 폴더에 넣을 클라이언트 컴포넌트로 받아요.

```text
공유 링크 "utilpick.com/s/7Kq2" 를 보여 주는 칸 오른쪽에 복사 단추를 만들어 줘. 누르면 navigator.clipboard.writeText 로 복사하고, 단추 안 복사 아이콘이 작아지며 사라지고 같은 자리에 체크 아이콘이 커지며 나타나(200ms, cubic-bezier(.32,.72,0,1)). 글자는 "복사" → "복사됨", 단추 색은 옅은 초록으로 바뀌고 2초 뒤 원래대로 돌아와. 글자가 바뀌어도 단추 너비는 그대로. 복사에 실패하면 링크 글자를 선택해 두고 빨간 글씨로 "복사가 막혔어요. 선택된 글자를 직접 복사해 주세요"를 보여 줘. 결과는 화면에 안 보이는 aria-live 문장으로도 알려 줘. 조건: Next.js(App Router) 프로젝트에 넣을 거야. components/ 폴더에 둘 TypeScript 컴포넌트로 만들고 맨 위에 "use client" 를 붙여. 스타일은 Tailwind CSS 클래스로 쓰고, 외부 UI·애니메이션 라이브러리는 쓰지 마. 움직임은 transform·opacity 만 쓰고, motion-reduce: 클래스로 prefers-reduced-motion 일 때 움직임을 꺼. 어두운 화면은 dark: 클래스로 맞추고, 폰 폭 320px 에서도 깨지지 않게. 키보드로도 쓸 수 있게 하고 focus-visible 링이 보이게 해 줘. 강조색은 파랑(#0485F7). app/page.tsx 에서 쓰는 예시도 함께 보여 줘. 참고 구현(데모 원본 코드·요령): https://utilpick.com/design-pick/copy-feedback.md — 웹을 읽을 수 있으면 열어서 크기·시간·곡선 값을 맞춰.
```

## 참고 구현 (데모 원본 HTML)

```html
<!doctype html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>복사 완료 표시 — 유틸픽 디자인픽</title>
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

/* 복사 완료 표시 */
.share{display:grid;gap:8px;width:min(380px,100%)}
.field{display:flex;align-items:center;gap:8px;padding:6px 6px 6px 16px;border-radius:999px;background:var(--surface);box-shadow:var(--shadow-surface)}
.field code{flex:1;min-width:0;overflow:hidden;font:500 14px/1.4 ui-monospace,SFMono-Regular,Menlo,monospace;text-overflow:ellipsis;white-space:nowrap}
.copy{display:inline-flex;align-items:center;justify-content:center;gap:6px;min-width:92px;height:36px;padding:0 14px;border:0;border-radius:999px;
  background:var(--surface-2);font-size:14px;font-weight:600;cursor:pointer;transition:background-color .2s ease-out,color .2s ease-out,transform .25s ease}
.copy:active{transform:scale(.97)}
@media (hover:hover){.copy:hover{background:var(--surface-3)}}
.copy.done{background:var(--success-soft);color:var(--success-soft-fg)}
.icons{display:grid}
.icons svg{grid-area:1/1;transition:opacity .2s var(--ease),transform .2s var(--ease)}
.i-check{opacity:0;transform:scale(.4)}
.copy.done .i-copy{opacity:0;transform:scale(.4)}
.copy.done .i-check{opacity:1;transform:scale(1)}
.error{margin:0;padding:0 16px;color:var(--danger);font-size:13px}
</style>
</head>
<body>
<div class="share">
  <div class="field">
    <code id="link">utilpick.com/s/7Kq2</code>
    <button class="copy" id="copy"><span class="icons"><svg class="i-copy" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="2.5"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/></svg><svg class="i-check" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></span><span id="label">복사</span></button>
  </div>
  <p class="error" id="error" hidden>복사가 막혔어요. 선택된 글자를 직접 복사해 주세요.</p>
  <p class="sr" id="live" aria-live="polite"></p>
</div>
<script>
const copyButton = document.getElementById('copy');
const label = document.getElementById('label');
const link = document.getElementById('link');
const error = document.getElementById('error');
const live = document.getElementById('live');
let timer = 0;

copyButton.addEventListener('click', async function () {
  clearTimeout(timer);
  error.hidden = true;
  try {
    await navigator.clipboard.writeText('https://' + link.textContent);
    copyButton.classList.add('done');
    label.textContent = '복사됨';
    live.textContent = '링크를 복사했어요';
    timer = setTimeout(function () {
      copyButton.classList.remove('done');
      label.textContent = '복사';
    }, 2000);
  } catch (problem) {
    const range = document.createRange();
    range.selectNodeContents(link);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    error.hidden = false;
    live.textContent = '복사가 막혔어요. 선택된 글자를 직접 복사해 주세요';
  }
});
</script>
</body>
</html>
```
