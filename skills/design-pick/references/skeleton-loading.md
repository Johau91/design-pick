# 스켈레톤 로딩 (Skeleton loading)

> 내용이 들어올 자리를 회색 뼈대로 먼저 그려 두고 빛이 지나가게 하는 로딩 표시예요. 빙글빙글 도는 표시보다 기다림이 짧게 느껴지고, 다 불러온 뒤 화면이 덜컹이지 않아요.

- 묶음: 알림·피드백
- 데모: https://utilpick.com/motion/ui/skeleton-loading

## 이럴 때 써요

- 카드·목록처럼 모양이 정해진 내용을 불러올 때
- 1초 넘게 걸릴 수 있는 첫 화면
- 불러온 뒤 자리가 밀리면(레이아웃 이동) 안 되는 곳

## 이럴 땐 다른 걸 써요

- 단추 하나의 짧은 작업 → 단추 안 작은 스피너
- 얼마나 남았는지 알 수 있는 일 → 진행 표시줄
- 0.3초 안에 끝나는 일 → 아무것도 띄우지 않기(깜빡임만 생겨요)

## 무엇으로 이루어지나

- 실제 내용과 같은 크기의 회색 덩어리(그림, 제목, 글줄)
- 덩어리 위를 지나가는 밝은 띠 하나
- 불러오는 중임을 알리는 aria-busy

## 잘 만드는 요령

1. 뼈대 크기를 실제 내용과 똑같이 맞춰요. 다 불러왔을 때 아무것도 밀리지 않아야 스켈레톤을 쓴 의미가 있어요.
2. 밝은 띠는 덩어리마다 따로 돌리지 말고 카드 전체에 하나만 지나가게 해요. 한 장의 화면이 불러와지는 것처럼 보여요.
3. 글줄 길이를 70%·90%·40%처럼 다르게 하면 진짜 글처럼 보여요. 모두 같은 길이면 기계적으로 보여요.
4. 움직임 줄이기 설정을 켠 사람에게는 띠 없이 회색 덩어리만 보여 줘요.

## React + Tailwind 컴포넌트

```tsx
// 스켈레톤 로딩 — 내용이 들어올 자리를 회색 뼈대로 먼저 그리고, 밝은 띠 하나가 1.4초마다 지나가요.
// 쓰는 법: <SkeletonGroup>(띠는 묶음 전체에 하나) 안에 <Skeleton className="aspect-video" />, <Skeleton line className="w-[70%]" /> 를 두고,
// 실제 내용은 같은 자리에 겹쳐 두었다가 다 불러오면 200ms 로 보여 줘요(데모의 카드처럼). 카드에는 aria-busy.
// 움직임 줄이기 설정이면 띠 없이 회색 덩어리만 보여요. 띠는 Web Animations API 로 움직여요(CSS 파일 없이).
// React 18/19 + Tailwind v4 유틸리티만, 어두운 화면은 dark:(class·미디어 방식 둘 다 됨).
// MIT · 유틸픽 디자인픽 https://utilpick.com/motion/ui/skeleton-loading
'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';

/** 회색 덩어리 하나. line 이면 글줄 모양(높이 14px, 알약). */
export function Skeleton({ line, className = '' }: { line?: boolean; className?: string }) {
  return <div className={`bg-[#f0f0f2] dark:bg-[#25252b] ${line ? 'h-3.5 rounded-full' : 'rounded-lg'} ${className}`} />;
}

/** 덩어리들을 묶고 그 위로 밝은 띠 하나를 지나가게 해요. */
export function SkeletonGroup({ children, className = '' }: { children: ReactNode; className?: string }) {
  const shineRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const shine = shineRef.current;
    if (!shine || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const animation = shine.animate([{ translate: '-100%' }, { translate: '100%' }], {
      duration: 1400,
      easing: 'ease-in-out',
      iterations: Infinity,
    });
    return () => animation.cancel();
  }, []);
  return (
    <div aria-hidden="true" className={`relative grid gap-2.5 overflow-hidden rounded-2xl ${className}`}>
      {children}
      <div
        ref={shineRef}
        className="absolute inset-0 -translate-x-full motion-reduce:hidden bg-[linear-gradient(90deg,transparent,rgba(255,255,255,.65),transparent)] dark:bg-[linear-gradient(90deg,transparent,rgba(255,255,255,.07),transparent)]"
      />
    </div>
  );
}

/** 유틸픽 데모와 같은 화면: 1.6초 동안 뼈대 → "QR 코드 만들기" 카드, "다시 불러오기"로 반복. */
export default function SkeletonLoadingDemo() {
  const [busy, setBusy] = useState(true);
  const [round, setRound] = useState(0);
  useEffect(() => {
    setBusy(true);
    const timer = setTimeout(() => setBusy(false), 1600);
    return () => clearTimeout(timer);
  }, [round]);

  return (
    <div className="grid justify-items-center gap-4">
      <article
        aria-busy={busy}
        aria-label="도구 카드"
        className="relative w-[min(300px,calc(100vw-48px))] rounded-3xl bg-white px-3 pt-3 pb-4 text-[#18181b] break-keep shadow-[0_2px_4px_rgba(0,0,0,.04),0_1px_2px_rgba(0,0,0,.06),0_0_1px_rgba(0,0,0,.06)] dark:bg-[#1b1b20] dark:text-[#fafafa] dark:shadow-[inset_0_0_0_1px_rgba(255,255,255,.06)]"
      >
        <SkeletonGroup className={busy ? '' : 'invisible'}>
          <Skeleton className="mb-3.5 aspect-video" />
          <Skeleton line className="w-[70%]" />
          <Skeleton line className="w-[90%]" />
          <Skeleton line className="w-[40%]" />
        </SkeletonGroup>
        <div className={`absolute inset-[12px_12px_16px] grid transition-opacity duration-200 ease-[ease-out] motion-reduce:transition-none ${busy ? 'opacity-0' : 'opacity-100'}`}>
          <div className="mb-3.5 grid aspect-video place-items-center rounded-2xl bg-[linear-gradient(135deg,rgba(4,133,247,.14),rgba(18,161,80,.14))] text-[28px] font-extrabold tracking-[2px] text-[#1e63ae] dark:bg-[linear-gradient(135deg,rgba(4,133,247,.2),rgba(23,201,100,.16))] dark:text-[#61a8fc]">
            QR
          </div>
          <h3 className="mb-1 text-[16px] font-bold">QR 코드 만들기</h3>
          <p className="mb-2 text-[13.5px] leading-[1.5] text-[#6b6b76] dark:text-[#a1a1aa]">주소나 글을 넣으면 바로 QR 이미지가 나와요.</p>
          <span className="text-[12px] text-[#6b6b76] dark:text-[#a1a1aa]">조회 1.2만 · 저장 860</span>
        </div>
      </article>
      <button
        type="button"
        onClick={() => setRound((value) => value + 1)}
        className="inline-flex h-10 cursor-pointer items-center justify-center gap-2 rounded-full border-0 bg-[#f0f0f2] px-4 text-[14px] font-semibold text-[#18181b] [transition:scale_.25s_ease,background-color_.1s_ease-out] hover:bg-[#e6e6ea] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0485f7] active:scale-[.97] motion-reduce:transition-none dark:bg-[#25252b] dark:text-[#fafafa] dark:hover:bg-[#303037]"
      >
        다시 불러오기
      </button>
    </div>
  );
}
```

## AI 에게 시키는 프롬프트

Claude Code·Cursor·ChatGPT 에 붙여 넣으세요. 본문은 같고 끝의 조건만 다릅니다.

### 내 프로젝트

Claude Code·Cursor 처럼 내 프로젝트를 여는 AI 에 붙여 넣으면, 프로젝트가 쓰는 방식(React·Vue, Tailwind 등)과 색·글꼴에 맞춰 넣어 줘요.

```text
도구 카드 하나(위에 16:9 그림, 아래 제목·설명 두 줄·조회수)를 불러오는 스켈레톤 로딩을 만들어 줘. 처음 1.6초 동안 그림·제목·글줄 자리를 회색 둥근 덩어리로 보여 주고(글줄 길이 70%·90%·40%), 카드 전체 위로 밝은 띠 하나가 1.4초마다 왼쪽에서 오른쪽으로 지나가. 띠는 ::after 와 translateX 로 움직여. 다 불러오면 같은 크기의 실제 내용("QR 코드 만들기" 카드)이 200ms 로 나타나고 자리가 하나도 밀리지 않아. 카드에는 aria-busy 를 불러오는 동안만 true. 아래 "다시 불러오기" 단추로 반복해 볼 수 있게. 조건: 지금 열려 있는 내 프로젝트에 넣어 줘. 먼저 프로젝트가 쓰는 프레임워크, 스타일 방식(Tailwind·CSS 모듈 등), 색·글꼴·모서리 같은 디자인 값, 이미 있는 컴포넌트를 살펴보고 그 방식 그대로 새 컴포넌트를 만들어. 비슷한 컴포넌트가 이미 있으면 새로 만들지 말고 그걸 고쳐. 새 라이브러리는 설치하지 마. 움직임은 transform·opacity 만 쓰고, prefers-reduced-motion 이 켜져 있으면 움직임을 끄고 결과만 보여 줘. 밝은 화면과 어두운 화면 둘 다 맞추고, 폰 폭 320px 에서도 깨지지 않게. 키보드로도 쓸 수 있게 하고 포커스 링이 보이게 해 줘. 다 만들면 어느 파일을 바꿨고 어디서 확인하면 되는지 알려 줘. 참고 구현(데모 원본 코드·요령): https://utilpick.com/design-pick/skeleton-loading.md — 웹을 읽을 수 있으면 열어서 크기·시간·곡선 값을 맞춰.
```

### React + Tailwind

React 와 Tailwind CSS 를 쓰는 프로젝트에 넣을 컴포넌트 한 파일(.tsx)로 받아요.

```text
도구 카드 하나(위에 16:9 그림, 아래 제목·설명 두 줄·조회수)를 불러오는 스켈레톤 로딩을 만들어 줘. 처음 1.6초 동안 그림·제목·글줄 자리를 회색 둥근 덩어리로 보여 주고(글줄 길이 70%·90%·40%), 카드 전체 위로 밝은 띠 하나가 1.4초마다 왼쪽에서 오른쪽으로 지나가. 띠는 ::after 와 translateX 로 움직여. 다 불러오면 같은 크기의 실제 내용("QR 코드 만들기" 카드)이 200ms 로 나타나고 자리가 하나도 밀리지 않아. 카드에는 aria-busy 를 불러오는 동안만 true. 아래 "다시 불러오기" 단추로 반복해 볼 수 있게. 조건: React + TypeScript 함수 컴포넌트 한 파일(.tsx)로 만들고, 스타일은 Tailwind CSS 클래스로만 써. 외부 UI·애니메이션 라이브러리는 쓰지 말고 상태는 useState·useEffect 로 다뤄. 움직임은 transform·opacity 만 쓰고, motion-reduce: 클래스로 prefers-reduced-motion 일 때 움직임을 꺼. 어두운 화면은 dark: 클래스로 맞추고, 폰 폭 320px 에서도 깨지지 않게. 키보드로도 쓸 수 있게 하고 focus-visible 링이 보이게 해 줘. 강조색은 파랑(#0485F7). 컴포넌트를 쓰는 예시(App.tsx)도 함께 보여 줘. 참고 구현(데모 원본 코드·요령): https://utilpick.com/design-pick/skeleton-loading.md — 웹을 읽을 수 있으면 열어서 크기·시간·곡선 값을 맞춰.
```

### Next.js

Next.js(App Router) 프로젝트의 components 폴더에 넣을 클라이언트 컴포넌트로 받아요.

```text
도구 카드 하나(위에 16:9 그림, 아래 제목·설명 두 줄·조회수)를 불러오는 스켈레톤 로딩을 만들어 줘. 처음 1.6초 동안 그림·제목·글줄 자리를 회색 둥근 덩어리로 보여 주고(글줄 길이 70%·90%·40%), 카드 전체 위로 밝은 띠 하나가 1.4초마다 왼쪽에서 오른쪽으로 지나가. 띠는 ::after 와 translateX 로 움직여. 다 불러오면 같은 크기의 실제 내용("QR 코드 만들기" 카드)이 200ms 로 나타나고 자리가 하나도 밀리지 않아. 카드에는 aria-busy 를 불러오는 동안만 true. 아래 "다시 불러오기" 단추로 반복해 볼 수 있게. 조건: Next.js(App Router) 프로젝트에 넣을 거야. components/ 폴더에 둘 TypeScript 컴포넌트로 만들고 맨 위에 "use client" 를 붙여. 스타일은 Tailwind CSS 클래스로 쓰고, 외부 UI·애니메이션 라이브러리는 쓰지 마. 움직임은 transform·opacity 만 쓰고, motion-reduce: 클래스로 prefers-reduced-motion 일 때 움직임을 꺼. 어두운 화면은 dark: 클래스로 맞추고, 폰 폭 320px 에서도 깨지지 않게. 키보드로도 쓸 수 있게 하고 focus-visible 링이 보이게 해 줘. 강조색은 파랑(#0485F7). app/page.tsx 에서 쓰는 예시도 함께 보여 줘. 참고 구현(데모 원본 코드·요령): https://utilpick.com/design-pick/skeleton-loading.md — 웹을 읽을 수 있으면 열어서 크기·시간·곡선 값을 맞춰.
```

## 참고 구현 (데모 원본 HTML)

```html
<!doctype html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>스켈레톤 로딩 — 유틸픽 디자인픽</title>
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

/* 스켈레톤 로딩 */
.wrap{display:grid;justify-items:center;gap:16px}
.card{position:relative;width:min(300px,calc(100vw - 48px));padding:12px 12px 16px;border-radius:24px;background:var(--surface);box-shadow:var(--shadow-surface)}
.media{aspect-ratio:16/9;border-radius:16px;margin-bottom:14px}
.skeleton,.content{display:grid;gap:10px}
.content{position:absolute;inset:12px 12px 16px;gap:0;opacity:0;transition:opacity .2s ease-out}
.card[aria-busy="false"] .content{opacity:1}
.card[aria-busy="false"] .skeleton{visibility:hidden}
.block{background:var(--surface-2);border-radius:8px}
.line{height:14px;border-radius:999px}
.skeleton{position:relative;overflow:hidden;border-radius:16px}
.skeleton::after{content:"";position:absolute;inset:0;transform:translateX(-100%);background:linear-gradient(90deg,transparent,var(--shine),transparent);animation:shimmer 1.4s ease-in-out infinite}
@keyframes shimmer{from{transform:translateX(-100%)}to{transform:translateX(100%)}}
.art{display:grid;place-items:center;margin-bottom:14px;background:linear-gradient(135deg,var(--accent-soft),var(--success-soft));color:var(--accent-soft-fg);font-size:28px;font-weight:800;letter-spacing:2px}
.content h3{margin:0 0 4px;font-size:16px}
.content p{margin:0 0 8px;color:var(--muted);font-size:13.5px;line-height:1.5}
.content span{color:var(--muted);font-size:12px}
</style>
</head>
<body>
<div class="wrap">
  <article class="card" id="card" aria-busy="true" aria-label="도구 카드">
    <div class="skeleton" aria-hidden="true">
      <div class="block media"></div>
      <div class="block line" style="width:70%"></div>
      <div class="block line" style="width:90%"></div>
      <div class="block line" style="width:40%"></div>
    </div>
    <div class="content">
      <div class="media art">QR</div>
      <h3>QR 코드 만들기</h3>
      <p>주소나 글을 넣으면 바로 QR 이미지가 나와요.</p>
      <span>조회 1.2만 · 저장 860</span>
    </div>
  </article>
  <button class="btn" id="reload">다시 불러오기</button>
</div>
<script>
const card = document.getElementById('card');
let timer = 0;
function load() {
  clearTimeout(timer);
  card.setAttribute('aria-busy', 'true');
  timer = setTimeout(function () { card.setAttribute('aria-busy', 'false'); }, 1600);
}
document.getElementById('reload').addEventListener('click', load);
load();
</script>
</body>
</html>
```
