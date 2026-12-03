# 진행 표시줄 (Progress bar)

> 파일 올리기처럼 시간이 걸리는 일이 얼마나 됐는지 막대와 숫자로 보여 줘요. 처음 준비 단계는 흐르는 막대로, 양을 알게 되면 차오르는 막대로 바꿔요.

- 묶음: 알림·피드백
- 데모: https://utilpick.com/motion/ui/upload-progress

## 이럴 때 써요

- 업로드·다운로드·변환처럼 몇 초 이상 걸리는 일
- 얼마나 남았는지 계산할 수 있는 일
- 중간에 취소할 수 있어야 하는 일

## 이럴 땐 다른 걸 써요

- 얼마나 걸릴지 전혀 모르면 → 흐르는 막대만 또는 스피너
- 모양이 정해진 화면을 불러오면 → 스켈레톤 로딩
- 1초 안에 끝나면 → 끝난 결과만 보여 주기

## 무엇으로 이루어지나

- 파일 이름과 크기
- 상태 글("확인 중…", "37%", "다 올렸어요")
- 막대 바탕과 차오르는 막대
- 취소 단추

## 잘 만드는 요령

1. 막대는 width 를 바꾸지 말고 scaleX 로 늘려요. 휴대폰에서도 끊기지 않아요.
2. 아직 양을 모르는 준비 단계는 짧은 막대가 좌우로 흐르게(indeterminate) 하고, 숫자를 알게 되는 순간 차오르는 막대로 바꿔요.
3. role="progressbar" 와 aria-valuenow 를 달고, 화면 읽기 알림은 시작·끝 같은 큰 변화 때만 보내요. 1% 마다 읽어 주면 시끄러워요.
4. 다 끝나면 막대 색을 초록으로 바꾸고 "다 올렸어요" 처럼 결과를 글로도 적어요. 색만 바뀌면 놓쳐요.

## React + Tailwind 컴포넌트

```tsx
// 진행 표시줄 — 파일 올리기처럼 시간이 걸리는 일이 얼마나 됐는지 막대와 숫자로 보여 줘요.
// 쓰는 법: <UploadProgress fileName="2027 사업계획서.pdf" totalMB={4.2} phase={phase} progress={percent}
//            onStart={시작} onCancel={취소} />   (막대만 쓰려면 <ProgressBar value={37} /> · 준비 중이면 value={null})
// phase: 'idle' | 'checking'(흐르는 막대) | 'uploading'(progress 0~100) | 'done'(초록) | 'canceled'.
// 막대는 scaleX(300ms cubic-bezier(.32,.72,0,1)), role="progressbar" + aria-valuenow, 시작·완료·취소만 aria-live 로 알려요.
// React 18/19 + Tailwind v4 유틸리티만(흐르는 막대는 Web Animations API), 어두운 화면은 dark:(class·미디어 방식 둘 다 됨).
// MIT · 유틸픽 디자인픽 https://utilpick.com/motion/ui/upload-progress
'use client';

import { useEffect, useRef, useState } from 'react';

const ring = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0485f7]';
const btn = `inline-flex h-10 cursor-pointer items-center justify-center gap-2 rounded-full border-0 px-4 text-[14px] font-semibold [transition:scale_.25s_ease,background-color_.1s_ease-out] active:scale-[.97] disabled:cursor-not-allowed disabled:opacity-50 motion-reduce:transition-none ${ring}`;
const btnPlain = `${btn} bg-[#f0f0f2] text-[#18181b] hover:bg-[#e6e6ea] dark:bg-[#25252b] dark:text-[#fafafa] dark:hover:bg-[#303037]`;
const btnPrimary = `${btn} bg-[#0485f7] text-[#fcfcfc] hover:bg-[#2b97f8]`;

export type ProgressBarProps = {
  /** 0~100. null 이면 양을 아직 모르는 준비 단계(짧은 막대가 좌우로 흘러요). */
  value: number | null;
  done?: boolean;
  label?: string;
};

export function ProgressBar({ value, done = false, label = '진행' }: ProgressBarProps) {
  const barRef = useRef<HTMLElement>(null);
  const waiting = value === null;
  useEffect(() => {
    const bar = barRef.current;
    if (!waiting || !bar || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const animation = bar.animate(
      [{ transform: 'translateX(-100%) scaleX(.3)' }, { transform: 'translateX(100%) scaleX(.3)' }],
      { duration: 1000, easing: 'ease-in-out', iterations: Infinity },
    );
    return () => animation.cancel();
  }, [waiting]);

  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(value ?? 0)}
      className="relative h-2 overflow-hidden rounded-full bg-[#f0f0f2] dark:bg-[#25252b]"
    >
      <i
        ref={barRef}
        className={`absolute inset-0 origin-left rounded-[inherit] ${done ? 'bg-[#12a150] dark:bg-[#17c964]' : 'bg-[#0485f7]'} ${
          waiting ? 'transition-none' : '[transition:transform_.3s_cubic-bezier(.32,.72,0,1),background-color_.2s_ease-out] motion-reduce:transition-none'
        }`}
        style={{ transform: `scaleX(${waiting ? 0.3 : (value ?? 0) / 100})` }}
      />
    </div>
  );
}

export type UploadPhase = 'idle' | 'checking' | 'uploading' | 'done' | 'canceled';

export type UploadProgressProps = {
  fileName: string;
  /** 꼬리표 글자(PDF 등). 없으면 파일 이름 끝에서 가져와요. */
  ext?: string;
  totalMB: number;
  phase: UploadPhase;
  /** 0~100 (phase 가 'uploading' 일 때). */
  progress: number;
  onStart: () => void;
  onCancel: () => void;
  startLabel?: string;
};

export function UploadProgress({ fileName, ext, totalMB, phase, progress, onStart, onCancel, startLabel }: UploadProgressProps) {
  const busy = phase === 'checking' || phase === 'uploading';
  const meta =
    phase === 'uploading'
      ? `${Math.round(progress)}% · ${((totalMB * progress) / 100).toFixed(1)}MB / ${totalMB}MB`
      : `${totalMB}MB · ${{ idle: '올리기 전', checking: '확인 중…', done: '다 올렸어요', canceled: '취소했어요' }[phase]}`;
  // 화면 읽기 알림은 시작·완료·취소 때만.
  const live = phase === 'idle' ? '' : phase === 'done' ? '다 올렸어요' : phase === 'canceled' ? '올리기를 취소했어요' : '올리기를 시작했어요';

  return (
    <div className="grid w-[min(380px,100%)] gap-3.5 rounded-3xl bg-white p-4 text-[#18181b] shadow-[0_2px_4px_rgba(0,0,0,.04),0_1px_2px_rgba(0,0,0,.06),0_0_1px_rgba(0,0,0,.06)] dark:bg-[#1b1b20] dark:text-[#fafafa] dark:shadow-[inset_0_0_0_1px_rgba(255,255,255,.06)]">
      <div className="flex items-center gap-3">
        <span className="grid size-10 flex-none place-items-center rounded-xl bg-[#e5484d]/14 text-[11px] font-extrabold text-[#b4232a] dark:bg-[#f2555a]/16 dark:text-[#ff8a8e]">
          {ext ?? fileName.split('.').pop()?.toUpperCase()}
        </span>
        <div className="grid min-w-0">
          <strong className="truncate text-[14px] font-bold">{fileName}</strong>
          <span className="text-[13px] text-[#6b6b76] tabular-nums dark:text-[#a1a1aa]">{meta}</span>
        </div>
      </div>
      <ProgressBar label="올리기 진행" value={phase === 'checking' ? null : phase === 'uploading' ? progress : phase === 'done' ? 100 : 0} done={phase === 'done'} />
      <div className="flex justify-end gap-2">
        <button type="button" className={btnPlain} disabled={!busy} onClick={onCancel}>취소</button>
        <button type="button" className={btnPrimary} disabled={busy} onClick={onStart}>{startLabel ?? (phase === 'done' ? '다시 해 보기' : '올리기')}</button>
      </div>
      <p className="sr-only" aria-live="polite">{live}</p>
    </div>
  );
}

/** 유틸픽 데모와 같은 화면: 올리기 → 0.6초 "확인 중…" → 불규칙하게 100%까지, 취소하면 처음으로. */
export default function UploadProgressDemo() {
  const [phase, setPhase] = useState<UploadPhase>('idle');
  const [progress, setProgress] = useState(0);
  const [startLabel, setStartLabel] = useState('올리기');
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  function step(current: number) {
    const next = Math.min(100, current + 4 + Math.random() * 14);
    setProgress(next);
    if (next < 100) {
      timer.current = setTimeout(() => step(next), 220 + Math.random() * 260);
      return;
    }
    setPhase('done');
    setStartLabel('다시 해 보기');
  }
  function start() {
    clearTimeout(timer.current);
    setProgress(0);
    setPhase('checking');
    timer.current = setTimeout(() => {
      setPhase('uploading');
      step(0);
    }, 600);
  }
  function cancel() {
    clearTimeout(timer.current);
    setProgress(0);
    setPhase('canceled');
    setStartLabel('올리기');
  }

  return (
    <UploadProgress
      fileName="2027 사업계획서.pdf"
      ext="PDF"
      totalMB={4.2}
      phase={phase}
      progress={progress}
      startLabel={startLabel}
      onStart={start}
      onCancel={cancel}
    />
  );
}
```

## AI 에게 시키는 프롬프트

Claude Code·Cursor·ChatGPT 에 붙여 넣으세요. 본문은 같고 끝의 조건만 다릅니다.

### 내 프로젝트

Claude Code·Cursor 처럼 내 프로젝트를 여는 AI 에 붙여 넣으면, 프로젝트가 쓰는 방식(React·Vue, Tailwind 등)과 색·글꼴에 맞춰 넣어 줘요.

```text
파일 올리기 카드를 만들어 줘. 위에 "PDF" 꼬리표, 파일 이름 "2027 사업계획서.pdf", 크기와 상태 글. 아래에 둥근 진행 막대(높이 8px)와 "올리기"·"취소" 단추. 올리기를 누르면 0.6초 동안 "확인 중…" 과 함께 짧은 막대가 좌우로 흐르고, 그다음 0%에서 100%까지 불규칙하게 차올라(막대는 scaleX, transition 300ms cubic-bezier(.32,.72,0,1)). 상태 글에 "37% · 1.6MB / 4.2MB" 처럼 보여 주고, 끝나면 막대가 초록으로 바뀌며 "다 올렸어요". 취소하면 처음으로. role="progressbar" 와 aria-valuenow 를 쓰고 시작·완료·취소만 aria-live 로 알려 줘. 조건: 지금 열려 있는 내 프로젝트에 넣어 줘. 먼저 프로젝트가 쓰는 프레임워크, 스타일 방식(Tailwind·CSS 모듈 등), 색·글꼴·모서리 같은 디자인 값, 이미 있는 컴포넌트를 살펴보고 그 방식 그대로 새 컴포넌트를 만들어. 비슷한 컴포넌트가 이미 있으면 새로 만들지 말고 그걸 고쳐. 새 라이브러리는 설치하지 마. 움직임은 transform·opacity 만 쓰고, prefers-reduced-motion 이 켜져 있으면 움직임을 끄고 결과만 보여 줘. 밝은 화면과 어두운 화면 둘 다 맞추고, 폰 폭 320px 에서도 깨지지 않게. 키보드로도 쓸 수 있게 하고 포커스 링이 보이게 해 줘. 다 만들면 어느 파일을 바꿨고 어디서 확인하면 되는지 알려 줘. 참고 구현(데모 원본 코드·요령): https://utilpick.com/design-pick/upload-progress.md — 웹을 읽을 수 있으면 열어서 크기·시간·곡선 값을 맞춰.
```

### React + Tailwind

React 와 Tailwind CSS 를 쓰는 프로젝트에 넣을 컴포넌트 한 파일(.tsx)로 받아요.

```text
파일 올리기 카드를 만들어 줘. 위에 "PDF" 꼬리표, 파일 이름 "2027 사업계획서.pdf", 크기와 상태 글. 아래에 둥근 진행 막대(높이 8px)와 "올리기"·"취소" 단추. 올리기를 누르면 0.6초 동안 "확인 중…" 과 함께 짧은 막대가 좌우로 흐르고, 그다음 0%에서 100%까지 불규칙하게 차올라(막대는 scaleX, transition 300ms cubic-bezier(.32,.72,0,1)). 상태 글에 "37% · 1.6MB / 4.2MB" 처럼 보여 주고, 끝나면 막대가 초록으로 바뀌며 "다 올렸어요". 취소하면 처음으로. role="progressbar" 와 aria-valuenow 를 쓰고 시작·완료·취소만 aria-live 로 알려 줘. 조건: React + TypeScript 함수 컴포넌트 한 파일(.tsx)로 만들고, 스타일은 Tailwind CSS 클래스로만 써. 외부 UI·애니메이션 라이브러리는 쓰지 말고 상태는 useState·useEffect 로 다뤄. 움직임은 transform·opacity 만 쓰고, motion-reduce: 클래스로 prefers-reduced-motion 일 때 움직임을 꺼. 어두운 화면은 dark: 클래스로 맞추고, 폰 폭 320px 에서도 깨지지 않게. 키보드로도 쓸 수 있게 하고 focus-visible 링이 보이게 해 줘. 강조색은 파랑(#0485F7). 컴포넌트를 쓰는 예시(App.tsx)도 함께 보여 줘. 참고 구현(데모 원본 코드·요령): https://utilpick.com/design-pick/upload-progress.md — 웹을 읽을 수 있으면 열어서 크기·시간·곡선 값을 맞춰.
```

### Next.js

Next.js(App Router) 프로젝트의 components 폴더에 넣을 클라이언트 컴포넌트로 받아요.

```text
파일 올리기 카드를 만들어 줘. 위에 "PDF" 꼬리표, 파일 이름 "2027 사업계획서.pdf", 크기와 상태 글. 아래에 둥근 진행 막대(높이 8px)와 "올리기"·"취소" 단추. 올리기를 누르면 0.6초 동안 "확인 중…" 과 함께 짧은 막대가 좌우로 흐르고, 그다음 0%에서 100%까지 불규칙하게 차올라(막대는 scaleX, transition 300ms cubic-bezier(.32,.72,0,1)). 상태 글에 "37% · 1.6MB / 4.2MB" 처럼 보여 주고, 끝나면 막대가 초록으로 바뀌며 "다 올렸어요". 취소하면 처음으로. role="progressbar" 와 aria-valuenow 를 쓰고 시작·완료·취소만 aria-live 로 알려 줘. 조건: Next.js(App Router) 프로젝트에 넣을 거야. components/ 폴더에 둘 TypeScript 컴포넌트로 만들고 맨 위에 "use client" 를 붙여. 스타일은 Tailwind CSS 클래스로 쓰고, 외부 UI·애니메이션 라이브러리는 쓰지 마. 움직임은 transform·opacity 만 쓰고, motion-reduce: 클래스로 prefers-reduced-motion 일 때 움직임을 꺼. 어두운 화면은 dark: 클래스로 맞추고, 폰 폭 320px 에서도 깨지지 않게. 키보드로도 쓸 수 있게 하고 focus-visible 링이 보이게 해 줘. 강조색은 파랑(#0485F7). app/page.tsx 에서 쓰는 예시도 함께 보여 줘. 참고 구현(데모 원본 코드·요령): https://utilpick.com/design-pick/upload-progress.md — 웹을 읽을 수 있으면 열어서 크기·시간·곡선 값을 맞춰.
```

## 참고 구현 (데모 원본 HTML)

```html
<!doctype html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>진행 표시줄 — 유틸픽 디자인픽</title>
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

/* 진행 표시줄 */
.upload{display:grid;gap:14px;width:min(380px,100%);padding:16px;border-radius:24px;background:var(--surface);box-shadow:var(--shadow-surface)}
.file{display:flex;align-items:center;gap:12px}
.ext{display:grid;place-items:center;flex:none;width:40px;height:40px;border-radius:12px;background:var(--danger-soft);color:var(--danger-soft-fg);font-size:11px;font-weight:800}
.info{display:grid;min-width:0}
.info strong{overflow:hidden;font-size:14px;text-overflow:ellipsis;white-space:nowrap}
.info span{color:var(--muted);font-size:13px;font-variant-numeric:tabular-nums}
.track{position:relative;height:8px;overflow:hidden;border-radius:999px;background:var(--surface-2)}
.bar{position:absolute;inset:0;border-radius:inherit;background:var(--accent);transform-origin:left;transform:scaleX(0);transition:transform .3s var(--ease),background-color .2s ease-out}
.track.waiting .bar{transform:scaleX(.3);animation:flow 1s ease-in-out infinite;transition:none}
.track.done .bar{background:var(--success)}
@keyframes flow{from{transform:translateX(-100%) scaleX(.3)}to{transform:translateX(100%) scaleX(.3)}}
.actions{display:flex;justify-content:flex-end;gap:8px}
</style>
</head>
<body>
<div class="upload">
  <div class="file">
    <span class="ext">PDF</span>
    <div class="info"><strong>2027 사업계획서.pdf</strong><span id="meta">4.2MB · 올리기 전</span></div>
  </div>
  <div class="track" id="track" role="progressbar" aria-label="올리기 진행" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><i class="bar" id="bar"></i></div>
  <div class="actions">
    <button class="btn" id="cancel" disabled>취소</button>
    <button class="btn btn-primary" id="start">올리기</button>
  </div>
  <p class="sr" id="live" aria-live="polite"></p>
</div>
<script>
const track = document.getElementById('track');
const bar = document.getElementById('bar');
const meta = document.getElementById('meta');
const live = document.getElementById('live');
const start = document.getElementById('start');
const cancel = document.getElementById('cancel');
const total = 4.2;
let timer = 0;
let percent = 0;

function setPercent(value) {
  percent = value;
  bar.style.transform = 'scaleX(' + value / 100 + ')';
  track.setAttribute('aria-valuenow', String(Math.round(value)));
  meta.textContent = Math.round(value) + '% · ' + (total * value / 100).toFixed(1) + 'MB / ' + total + 'MB';
}
function reset(message) {
  clearTimeout(timer);
  track.classList.remove('waiting', 'done');
  bar.style.transform = 'scaleX(0)';
  track.setAttribute('aria-valuenow', '0');
  meta.textContent = total + 'MB · ' + message;
  start.disabled = false;
  cancel.disabled = true;
}
function step() {
  const next = Math.min(100, percent + 4 + Math.random() * 14);
  setPercent(next);
  if (next < 100) { timer = setTimeout(step, 220 + Math.random() * 260); return; }
  track.classList.add('done');
  meta.textContent = total + 'MB · 다 올렸어요';
  live.textContent = '다 올렸어요';
  start.textContent = '다시 해 보기';
  start.disabled = false;
  cancel.disabled = true;
}

start.addEventListener('click', function () {
  reset('확인 중…');
  start.disabled = true;
  cancel.disabled = false;
  track.classList.add('waiting');
  live.textContent = '올리기를 시작했어요';
  timer = setTimeout(function () {
    track.classList.remove('waiting');
    percent = 0;
    step();
  }, 600);
});
cancel.addEventListener('click', function () {
  reset('취소했어요');
  start.textContent = '올리기';
  live.textContent = '올리기를 취소했어요';
});
</script>
</body>
</html>
```
