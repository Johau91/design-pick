# 인라인 알림 (Inline alert)

> 내용 사이에 자리를 차지하고 머무르는 알림 상자예요. 저절로 사라지지 않아서, 실패나 주의처럼 사용자가 읽고 뭔가 해야 하는 소식에 맞아요.

- 묶음: 알림·피드백
- 데모: https://utilpick.com/motion/ui/inline-alert

## 이럴 때 써요

- 업로드 실패, 결제 거절처럼 사용자가 다시 시도해야 할 때
- 저장 공간 부족, 곧 끝나는 기간처럼 미리 알아야 할 주의
- 새 기능 안내처럼 그 화면에서만 의미 있는 소식

## 이럴 땐 다른 걸 써요

- 성공을 잠깐 알리면 → 토스트
- 지금 당장 결정을 받아야 하면 → 확인 대화상자
- 입력 칸 하나의 오류라면 → 그 칸 바로 아래 한 줄 오류 문구

## 무엇으로 이루어지나

- 상태 색 동그라미 아이콘(정보·주의·위험)
- 굵은 제목 한 줄
- 이유와 해결 방법 설명
- 해결 단추(다시 시도 등, 선택)
- 닫기 단추(선택)

## 잘 만드는 요령

1. 색만으로 구분하지 말고 아이콘 모양도 달리해요(동그라미 i, 세모 !, 동그라미 !). 색을 구분하기 어려운 사람도 알아볼 수 있어요.
2. 상자 전체를 진한 색으로 칠하지 말고, 아이콘 뒤 옅은 원에만 상태 색을 써요. 여러 개가 있어도 화면이 시끄럽지 않아요.
3. 실패 알림에는 "무엇이 안 됐는지 + 어떻게 하면 되는지"를 함께 적어요. "오류가 발생했습니다"만 쓰면 아무도 못 고쳐요.
4. 해결 단추를 누르면 같은 자리에서 상태를 바꿔 보여 줘요(실패 → 진행 중 → 성공). 알림이 사라졌다 다시 뜨면 무슨 일인지 놓쳐요.

## React + Tailwind 컴포넌트

```tsx
// 인라인 알림 — 내용 사이에 자리를 차지하고 머무르는 알림 상자(정보·주의·위험·성공).
// 쓰는 법: <InlineAlert tone="danger" title="파일을 올리지 못했어요" description="인터넷 연결을 확인하고…"
//            action={<button>다시 시도</button>} onClose={() => setShown(false)} />
// 상태 색은 아이콘 뒤 옅은 원에만 쓰고, 아이콘 모양도 tone 마다 달라요. onClose 를 주면 닫기 단추가 생기고
// 누르면 150ms 로 흐려진 뒤 onClose 를 불러요. live 를 켜면 본문이 aria-live="polite" 로 읽혀요.
// React 18/19 + Tailwind v4 유틸리티만, 어두운 화면은 dark:(class·미디어 방식 둘 다 됨).
// MIT · 유틸픽 디자인픽 https://utilpick.com/motion/ui/inline-alert
'use client';

import { useState, type ReactNode } from 'react';

const ring = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0485f7]';

export type AlertTone = 'info' | 'warning' | 'danger' | 'success';

const toneClass: Record<AlertTone, string> = {
  info: 'bg-[#0485f7]/14 text-[#0485f7] dark:bg-[#0485f7]/20',
  warning: 'bg-[#f5a524]/18 text-[#e8930c] dark:bg-[#f5a524]/16 dark:text-[#f5a524]',
  danger: 'bg-[#e5484d]/14 text-[#e5484d] dark:bg-[#f2555a]/16 dark:text-[#f2555a]',
  success: 'bg-[#12a150]/14 text-[#12a150] dark:bg-[#17c964]/16 dark:text-[#17c964]',
};

function Icon({ tone }: { tone: AlertTone }) {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {tone === 'info' && <><circle cx="12" cy="12" r="9" /><path d="M12 11v5M12 8h.01" /></>}
      {tone === 'warning' && <><path d="M12 3.5 2.8 19.5h18.4z" /><path d="M12 10v4M12 17h.01" /></>}
      {tone === 'danger' && <><circle cx="12" cy="12" r="9" /><path d="M12 7.5v5M12 16h.01" /></>}
      {tone === 'success' && <path d="M5 12.5l4.5 4.5L19 7.5" />}
    </svg>
  );
}

export type InlineAlertProps = {
  tone?: AlertTone;
  title: ReactNode;
  description?: ReactNode;
  /** 해결 단추 자리(다시 시도 등). retryButtonClass 를 쓰면 데모와 같은 모양이에요. */
  action?: ReactNode;
  /** 주면 닫기 단추가 생겨요. 흐려지는 움직임(150ms)이 끝난 뒤 불려요. */
  onClose?: () => void;
  closeLabel?: string;
  /** 본문을 aria-live="polite" 로(상태가 같은 자리에서 바뀌는 알림). */
  live?: boolean;
};

export function InlineAlert({ tone = 'info', title, description, action, onClose, closeLabel = '알림 닫기', live }: InlineAlertProps) {
  const [gone, setGone] = useState(false);
  return (
    <div
      className={`flex items-start gap-3 rounded-[20px] bg-white py-3 pr-2 pl-3.5 text-[#18181b] break-keep shadow-[0_2px_4px_rgba(0,0,0,.04),0_1px_2px_rgba(0,0,0,.06),0_0_1px_rgba(0,0,0,.06)] transition-[opacity,scale] duration-150 ease-[ease-out] motion-reduce:transition-none dark:bg-[#1b1b20] dark:text-[#fafafa] dark:shadow-[inset_0_0_0_1px_rgba(255,255,255,.06)] ${gone ? 'scale-[.98] opacity-0' : ''}`}
    >
      <span className={`grid size-[30px] flex-none place-items-center rounded-full ${toneClass[tone]}`}>
        <Icon tone={tone} />
      </span>
      <div className="min-w-0 flex-1 pt-1" aria-live={live ? 'polite' : undefined}>
        <strong className="block text-[14px] font-bold">{title}</strong>
        {description && <p className="mt-0.5 text-[13.5px] leading-[1.55] text-[#6b6b76] dark:text-[#a1a1aa]">{description}</p>}
        {action}
      </div>
      {onClose && (
        <button
          type="button"
          aria-label={closeLabel}
          onClick={() => { setGone(true); setTimeout(onClose, 150); }}
          className={`grid size-7 flex-none cursor-pointer place-items-center rounded-full border-0 bg-transparent text-[#6b6b76] hover:bg-[#f0f0f2] dark:text-[#a1a1aa] dark:hover:bg-[#25252b] ${ring}`}
        >
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
      )}
    </div>
  );
}

/** 알림 안 작은 해결 단추 모양. */
export const retryButtonClass = `mt-2.5 inline-flex h-8 cursor-pointer items-center justify-center gap-2 rounded-full border-0 bg-[#f0f0f2] px-3 text-[13px] font-semibold text-[#18181b] [transition:scale_.25s_ease,background-color_.1s_ease-out] hover:bg-[#e6e6ea] active:scale-[.97] motion-reduce:transition-none dark:bg-[#25252b] dark:text-[#fafafa] dark:hover:bg-[#303037] ${ring}`;

type Upload = 'failed' | 'retrying' | 'done';

/** 유틸픽 데모와 같은 화면: 정보·주의·위험 3개, 위험은 "다시 시도" → 올리는 중(1.2초) → 성공. */
export default function InlineAlertDemo() {
  const [shown, setShown] = useState({ info: true, warning: true, upload: true });
  const [upload, setUpload] = useState<Upload>('failed');
  const hide = (key: keyof typeof shown) => () => setShown((value) => ({ ...value, [key]: false }));

  function retry() {
    setUpload('retrying');
    setTimeout(() => setUpload('done'), 1200);
  }

  return (
    <div className="grid w-[min(440px,100%)] gap-3">
      {shown.info && <InlineAlert tone="info" title="즐겨찾기를 폴더로 묶을 수 있어요" description="별을 누른 도구를 길게 눌러 폴더로 옮겨 보세요." onClose={hide('info')} />}
      {shown.warning && <InlineAlert tone="warning" title="저장 공간이 90% 찼어요" description="오래된 파일을 지우면 계속 저장할 수 있어요." onClose={hide('warning')} />}
      {shown.upload && (
        <InlineAlert
          live
          onClose={hide('upload')}
          {...(upload === 'failed'
            ? { tone: 'danger', title: '파일을 올리지 못했어요', description: '인터넷 연결을 확인하고 다시 시도해 주세요.', action: <button type="button" className={retryButtonClass} onClick={retry}>다시 시도</button> }
            : upload === 'retrying'
              ? { tone: 'info', title: '다시 올리는 중…', description: '잠깐만 기다려 주세요.' }
              : { tone: 'success', title: '올렸어요', description: '여행 사진.zip 이 내 보관함에 들어갔어요.' })}
        />
      )}
    </div>
  );
}
```

## AI 에게 시키는 프롬프트

Claude Code·Cursor·ChatGPT 에 붙여 넣으세요. 본문은 같고 끝의 조건만 다릅니다.

### 내 프로젝트

Claude Code·Cursor 처럼 내 프로젝트를 여는 AI 에 붙여 넣으면, 프로젝트가 쓰는 방식(React·Vue, Tailwind 등)과 색·글꼴에 맞춰 넣어 줘요.

```text
세로로 쌓인 인라인 알림 3개를 만들어 줘: 정보(파랑, 동그라미 i 아이콘) "즐겨찾기를 폴더로 묶을 수 있어요", 주의(주황, 세모 ! 아이콘) "저장 공간이 90% 찼어요", 위험(빨강, 동그라미 ! 아이콘) "파일을 올리지 못했어요 — 인터넷 연결을 확인하고 다시 시도해 주세요". 상자는 흰 카드(모서리 20px, 아주 옅은 그림자)이고 상태 색은 아이콘 뒤 옅은 원에만 써. 각 상자에 닫기 단추(누르면 150ms 로 흐려지며 사라짐). 위험 알림에는 "다시 시도" 단추가 있고, 누르면 같은 자리에서 "다시 올리는 중…"(1.2초) 뒤 초록 성공 알림 "올렸어요"로 바뀌어. 조건: 지금 열려 있는 내 프로젝트에 넣어 줘. 먼저 프로젝트가 쓰는 프레임워크, 스타일 방식(Tailwind·CSS 모듈 등), 색·글꼴·모서리 같은 디자인 값, 이미 있는 컴포넌트를 살펴보고 그 방식 그대로 새 컴포넌트를 만들어. 비슷한 컴포넌트가 이미 있으면 새로 만들지 말고 그걸 고쳐. 새 라이브러리는 설치하지 마. 움직임은 transform·opacity 만 쓰고, prefers-reduced-motion 이 켜져 있으면 움직임을 끄고 결과만 보여 줘. 밝은 화면과 어두운 화면 둘 다 맞추고, 폰 폭 320px 에서도 깨지지 않게. 키보드로도 쓸 수 있게 하고 포커스 링이 보이게 해 줘. 다 만들면 어느 파일을 바꿨고 어디서 확인하면 되는지 알려 줘. 참고 구현(데모 원본 코드·요령): https://utilpick.com/design-pick/inline-alert.md — 웹을 읽을 수 있으면 열어서 크기·시간·곡선 값을 맞춰.
```

### React + Tailwind

React 와 Tailwind CSS 를 쓰는 프로젝트에 넣을 컴포넌트 한 파일(.tsx)로 받아요.

```text
세로로 쌓인 인라인 알림 3개를 만들어 줘: 정보(파랑, 동그라미 i 아이콘) "즐겨찾기를 폴더로 묶을 수 있어요", 주의(주황, 세모 ! 아이콘) "저장 공간이 90% 찼어요", 위험(빨강, 동그라미 ! 아이콘) "파일을 올리지 못했어요 — 인터넷 연결을 확인하고 다시 시도해 주세요". 상자는 흰 카드(모서리 20px, 아주 옅은 그림자)이고 상태 색은 아이콘 뒤 옅은 원에만 써. 각 상자에 닫기 단추(누르면 150ms 로 흐려지며 사라짐). 위험 알림에는 "다시 시도" 단추가 있고, 누르면 같은 자리에서 "다시 올리는 중…"(1.2초) 뒤 초록 성공 알림 "올렸어요"로 바뀌어. 조건: React + TypeScript 함수 컴포넌트 한 파일(.tsx)로 만들고, 스타일은 Tailwind CSS 클래스로만 써. 외부 UI·애니메이션 라이브러리는 쓰지 말고 상태는 useState·useEffect 로 다뤄. 움직임은 transform·opacity 만 쓰고, motion-reduce: 클래스로 prefers-reduced-motion 일 때 움직임을 꺼. 어두운 화면은 dark: 클래스로 맞추고, 폰 폭 320px 에서도 깨지지 않게. 키보드로도 쓸 수 있게 하고 focus-visible 링이 보이게 해 줘. 강조색은 파랑(#0485F7). 컴포넌트를 쓰는 예시(App.tsx)도 함께 보여 줘. 참고 구현(데모 원본 코드·요령): https://utilpick.com/design-pick/inline-alert.md — 웹을 읽을 수 있으면 열어서 크기·시간·곡선 값을 맞춰.
```

### Next.js

Next.js(App Router) 프로젝트의 components 폴더에 넣을 클라이언트 컴포넌트로 받아요.

```text
세로로 쌓인 인라인 알림 3개를 만들어 줘: 정보(파랑, 동그라미 i 아이콘) "즐겨찾기를 폴더로 묶을 수 있어요", 주의(주황, 세모 ! 아이콘) "저장 공간이 90% 찼어요", 위험(빨강, 동그라미 ! 아이콘) "파일을 올리지 못했어요 — 인터넷 연결을 확인하고 다시 시도해 주세요". 상자는 흰 카드(모서리 20px, 아주 옅은 그림자)이고 상태 색은 아이콘 뒤 옅은 원에만 써. 각 상자에 닫기 단추(누르면 150ms 로 흐려지며 사라짐). 위험 알림에는 "다시 시도" 단추가 있고, 누르면 같은 자리에서 "다시 올리는 중…"(1.2초) 뒤 초록 성공 알림 "올렸어요"로 바뀌어. 조건: Next.js(App Router) 프로젝트에 넣을 거야. components/ 폴더에 둘 TypeScript 컴포넌트로 만들고 맨 위에 "use client" 를 붙여. 스타일은 Tailwind CSS 클래스로 쓰고, 외부 UI·애니메이션 라이브러리는 쓰지 마. 움직임은 transform·opacity 만 쓰고, motion-reduce: 클래스로 prefers-reduced-motion 일 때 움직임을 꺼. 어두운 화면은 dark: 클래스로 맞추고, 폰 폭 320px 에서도 깨지지 않게. 키보드로도 쓸 수 있게 하고 focus-visible 링이 보이게 해 줘. 강조색은 파랑(#0485F7). app/page.tsx 에서 쓰는 예시도 함께 보여 줘. 참고 구현(데모 원본 코드·요령): https://utilpick.com/design-pick/inline-alert.md — 웹을 읽을 수 있으면 열어서 크기·시간·곡선 값을 맞춰.
```

## 참고 구현 (데모 원본 HTML)

```html
<!doctype html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>인라인 알림 — 유틸픽 디자인픽</title>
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

/* 인라인 알림 */
.stack{display:grid;gap:12px;width:min(440px,100%)}
.alert{--tone:var(--accent);--tone-soft:var(--accent-soft);display:flex;align-items:flex-start;gap:12px;padding:12px 8px 12px 14px;border-radius:20px;background:var(--surface);box-shadow:var(--shadow-surface);
  transition:opacity .15s ease-out,transform .15s ease-out}
.alert[data-tone="warning"]{--tone:var(--warning);--tone-soft:var(--warning-soft)}
.alert[data-tone="danger"]{--tone:var(--danger);--tone-soft:var(--danger-soft)}
.alert[data-tone="success"]{--tone:var(--success);--tone-soft:var(--success-soft)}
.alert.gone{opacity:0;transform:scale(.98)}
.icon{flex:none;display:grid;place-items:center;width:30px;height:30px;border-radius:999px;background:var(--tone-soft);color:var(--tone)}
.body{flex:1;min-width:0;padding-top:4px}
.body strong{display:block;font-size:14px}
.body p{margin:2px 0 0;color:var(--muted);font-size:13.5px;line-height:1.55}
.retry{height:32px;margin-top:10px;padding:0 12px;font-size:13px}
.close{flex:none;display:grid;place-items:center;width:28px;height:28px;border:0;border-radius:999px;background:transparent;color:var(--muted);cursor:pointer}
@media (hover:hover){.close:hover{background:var(--surface-2)}}
</style>
</head>
<body>
<div class="stack">
  <div class="alert" data-tone="info">
    <span class="icon"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></svg></span>
    <div class="body"><strong>즐겨찾기를 폴더로 묶을 수 있어요</strong><p>별을 누른 도구를 길게 눌러 폴더로 옮겨 보세요.</p></div>
    <button class="close" aria-label="알림 닫기"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
  </div>
  <div class="alert" data-tone="warning">
    <span class="icon"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3.5 2.8 19.5h18.4z"/><path d="M12 10v4M12 17h.01"/></svg></span>
    <div class="body"><strong>저장 공간이 90% 찼어요</strong><p>오래된 파일을 지우면 계속 저장할 수 있어요.</p></div>
    <button class="close" aria-label="알림 닫기"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
  </div>
  <div class="alert" data-tone="danger" id="upload">
    <span class="icon"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7.5v5M12 16h.01"/></svg></span>
    <div class="body" aria-live="polite"><strong>파일을 올리지 못했어요</strong><p>인터넷 연결을 확인하고 다시 시도해 주세요.</p><button class="btn retry" id="retry">다시 시도</button></div>
    <button class="close" aria-label="알림 닫기"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
  </div>
</div>
<template id="success-icon"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></template>
<template id="info-icon"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></svg></template>
<script>
document.querySelectorAll('.close').forEach(function (button) {
  button.addEventListener('click', function () {
    const alert = button.closest('.alert');
    alert.classList.add('gone');
    setTimeout(function () { alert.remove(); }, 150);
  });
});

document.getElementById('retry').addEventListener('click', function () {
  const upload = document.getElementById('upload');
  const body = upload.querySelector('.body');
  body.innerHTML = '<strong>다시 올리는 중…</strong><p>잠깐만 기다려 주세요.</p>';
  upload.dataset.tone = 'info';
  upload.querySelector('.icon').replaceChildren(document.getElementById('info-icon').content.cloneNode(true));
  setTimeout(function () {
    upload.dataset.tone = 'success';
    upload.querySelector('.icon').replaceChildren(document.getElementById('success-icon').content.cloneNode(true));
    body.innerHTML = '<strong>올렸어요</strong><p>여행 사진.zip 이 내 보관함에 들어갔어요.</p>';
  }, 1200);
});
</script>
</body>
</html>
```
