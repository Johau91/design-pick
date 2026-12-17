# 토글 스위치 (Toggle switch)

> 글 편집기에서 줄 번호를 보이거나 감출 때처럼 켜는 즉시 바뀌는 설정에 써요. 별도 저장 버튼 없이 바로 아래 예시에서 결과를 볼 수 있고, 한 번 더 누르면 원래대로 돌아와요.

- 묶음: 입력·폼
- 데모: https://utilpick.com/motion/ui/toggle-switch

## 이럴 때 써요

- 설정을 바꾸는 즉시 화면에 결과가 나타나고 언제든 되돌릴 수 있을 때
- 켜짐과 꺼짐 중 하나만 고를 수 있고 중간 단계나 자동 모드가 없을 때
- 다른 옵션을 함께 바꾸거나 다음 단계로 넘어가지 않아도 설정 하나가 독립적으로 동작할 때

## 이럴 땐 다른 걸 써요

- 여러 항목을 골라 마지막에 저장하는 양식이라면 체크박스로 선택을 받은 뒤 한꺼번에 적용하세요.
- 밝게, 어둡게, 기기에 맞게처럼 세 가지 중에서 고른다면 각 선택지를 한눈에 볼 수 있는 라디오 버튼이 어울려요.

## 무엇으로 이루어지나

- 켜고 끌 대상을 나타내는 고정된 이름
- 두 위치를 오가는 둥근 손잡이와 바탕
- 색을 구별하지 않아도 읽을 수 있는 켬·끔 문구
- 설정을 바꾼 결과가 바로 보이는 예시 문장

## 잘 만드는 요령

1. 꺼졌을 때는 “줄 번호 켜기”, 켜졌을 때는 “줄 번호 끄기”로 이름을 바꾸면 지금 상태와 다음 동작이 헷갈려요. 이름은 “줄 번호 표시”로 두고 상태를 따로 적어요.
2. 작은 손잡이를 정확히 겨냥하지 않아도 되도록 제목까지 한 단추에 넣으세요. 기본 button을 쓰면 탭 키로 찾아가 스페이스나 엔터로 누를 수도 있어요.
3. 화면 읽기 프로그램에는 role="switch"와 aria-checked로 상태를 알려 줘요. 눈으로 보는 켬·끔 문구까지 이름에 들어가면 같은 뜻을 두 번 읽으니 그 부분만 숨겨요.
4. 실제 서비스에서 설정 저장에 실패하면 손잡이를 이전 위치로 돌리고 이유를 바로 옆에 남겨요. 화면만 켜져 있으면 다음에 열었을 때 설정이 풀렸다고 느껴져요.

## React + Tailwind 컴포넌트

```tsx
// 토글 스위치. 설정 이름을 그대로 두고 켜짐 여부를 별도로 알려 줘요.
// 사용 예시 <ToggleSwitch label="줄 번호 표시" checked={showNumbers} onChange={setShowNumbers} />
// React + Tailwind v4 · MIT · https://utilpick.com/motion/ui/toggle-switch
'use client';

import { useState } from 'react';

export type ToggleSwitchProps = {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
};

export function ToggleSwitch({ label, checked, onChange }: ToggleSwitchProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className="flex w-full cursor-pointer items-center gap-2 rounded-xl border border-[#e4e4e7] bg-white px-4 py-3 text-[14px] leading-[1.5] font-semibold text-[#18181b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0485f7] dark:border-[#2e2e35] dark:bg-[#1b1b20] dark:text-[#fafafa]"
    >
      {label}
      <span aria-hidden="true" className="ml-auto text-[13px] font-normal text-[#6b6b76] dark:text-[#a1a1aa]">
        {checked ? '켬' : '끔'}
      </span>
      <span
        aria-hidden="true"
        className={`h-6 w-11 flex-none rounded-full p-[3px] ${checked ? 'bg-[#0485f7]' : 'bg-[#6b6b76] dark:bg-[#a1a1aa]'}`}
      >
        <span
          className={`block size-[18px] rounded-full bg-[#fcfcfc] transition-transform duration-200 ease-[cubic-bezier(.32,.72,0,1)] motion-reduce:transition-none ${checked ? 'translate-x-5' : 'translate-x-0'}`}
        />
      </span>
    </button>
  );
}

export default function ToggleSwitchDemo() {
  const [showNumbers, setShowNumbers] = useState(false);
  return (
    <div className="grid w-[min(320px,100%)] min-w-0 gap-2">
      <ToggleSwitch label="줄 번호 표시" checked={showNumbers} onChange={setShowNumbers} />
      <div className="rounded-xl bg-[#f0f0f2] px-4 py-3 text-[13px] leading-6 text-[#18181b] dark:bg-[#25252b] dark:text-[#fafafa]">
        {['이미지 크기 조절하기', '파일 용량 줄이기'].map((line, index) => (
          <div key={line}>
            {showNumbers && (
              <span aria-hidden="true" className="inline-block w-6 text-[#6b6b76] tabular-nums dark:text-[#a1a1aa]">{index + 1}</span>
            )}
            {line}
          </div>
        ))}
      </div>
    </div>
  );
}
```

## AI 에게 시키는 프롬프트

Claude Code·Cursor·ChatGPT 에 붙여 넣으세요. 본문은 같고 끝의 조건만 다릅니다.

### 내 프로젝트

Claude Code·Cursor 처럼 내 프로젝트를 여는 AI 에 붙여 넣으면, 프로젝트가 쓰는 방식(React·Vue, Tailwind 등)과 색·글꼴에 맞춰 넣어 줘요.

```text
문장 편집기에 줄 번호 표시 스위치를 만들어 줘. 최대 320px 너비의 흰 바탕 위에 왼쪽은 이름, 오른쪽은 켬 또는 끔 문구와 둥근 스위치를 놓아 줘. 처음엔 꺼져 있고 줄 전체를 누르면 손잡이가 200ms 동안 오른쪽으로 이동하며 바탕은 파랑으로 바뀌게 해 줘. 바로 아래 예시 두 줄 앞에 번호를 붙였다가 한 번 더 누르면 감춰 줘. 버튼에 role="switch"를 쓰고 상태는 aria-checked와 맞추되 설정 이름은 바꾸지 마. 조건: 지금 열려 있는 내 프로젝트에 넣어 줘. 먼저 프로젝트가 쓰는 프레임워크, 스타일 방식(Tailwind·CSS 모듈 등), 색·글꼴·모서리 같은 디자인 값, 이미 있는 컴포넌트를 살펴보고 그 방식 그대로 새 컴포넌트를 만들어. 비슷한 컴포넌트가 이미 있으면 새로 만들지 말고 그걸 고쳐. 새 라이브러리는 설치하지 마. 움직임은 transform·opacity 만 쓰고, prefers-reduced-motion 이 켜져 있으면 움직임을 끄고 결과만 보여 줘. 밝은 화면과 어두운 화면 둘 다 맞추고, 폰 폭 320px 에서도 깨지지 않게. 키보드로도 쓸 수 있게 하고 포커스 링이 보이게 해 줘. 다 만들면 어느 파일을 바꿨고 어디서 확인하면 되는지 알려 줘. 참고 구현(데모 원본 코드·요령): https://utilpick.com/design-pick/toggle-switch.md — 웹을 읽을 수 있으면 열어서 크기·시간·곡선 값을 맞춰.
```

### React + Tailwind

React 와 Tailwind CSS 를 쓰는 프로젝트에 넣을 컴포넌트 한 파일(.tsx)로 받아요.

```text
문장 편집기에 줄 번호 표시 스위치를 만들어 줘. 최대 320px 너비의 흰 바탕 위에 왼쪽은 이름, 오른쪽은 켬 또는 끔 문구와 둥근 스위치를 놓아 줘. 처음엔 꺼져 있고 줄 전체를 누르면 손잡이가 200ms 동안 오른쪽으로 이동하며 바탕은 파랑으로 바뀌게 해 줘. 바로 아래 예시 두 줄 앞에 번호를 붙였다가 한 번 더 누르면 감춰 줘. 버튼에 role="switch"를 쓰고 상태는 aria-checked와 맞추되 설정 이름은 바꾸지 마. 조건: React + TypeScript 함수 컴포넌트 한 파일(.tsx)로 만들고, 스타일은 Tailwind CSS 클래스로만 써. 외부 UI·애니메이션 라이브러리는 쓰지 말고 상태는 useState·useEffect 로 다뤄. 움직임은 transform·opacity 만 쓰고, motion-reduce: 클래스로 prefers-reduced-motion 일 때 움직임을 꺼. 어두운 화면은 dark: 클래스로 맞추고, 폰 폭 320px 에서도 깨지지 않게. 키보드로도 쓸 수 있게 하고 focus-visible 링이 보이게 해 줘. 강조색은 파랑(#0485F7). 컴포넌트를 쓰는 예시(App.tsx)도 함께 보여 줘. 참고 구현(데모 원본 코드·요령): https://utilpick.com/design-pick/toggle-switch.md — 웹을 읽을 수 있으면 열어서 크기·시간·곡선 값을 맞춰.
```

### Next.js

Next.js(App Router) 프로젝트의 components 폴더에 넣을 클라이언트 컴포넌트로 받아요.

```text
문장 편집기에 줄 번호 표시 스위치를 만들어 줘. 최대 320px 너비의 흰 바탕 위에 왼쪽은 이름, 오른쪽은 켬 또는 끔 문구와 둥근 스위치를 놓아 줘. 처음엔 꺼져 있고 줄 전체를 누르면 손잡이가 200ms 동안 오른쪽으로 이동하며 바탕은 파랑으로 바뀌게 해 줘. 바로 아래 예시 두 줄 앞에 번호를 붙였다가 한 번 더 누르면 감춰 줘. 버튼에 role="switch"를 쓰고 상태는 aria-checked와 맞추되 설정 이름은 바꾸지 마. 조건: Next.js(App Router) 프로젝트에 넣을 거야. components/ 폴더에 둘 TypeScript 컴포넌트로 만들고 맨 위에 "use client" 를 붙여. 스타일은 Tailwind CSS 클래스로 쓰고, 외부 UI·애니메이션 라이브러리는 쓰지 마. 움직임은 transform·opacity 만 쓰고, motion-reduce: 클래스로 prefers-reduced-motion 일 때 움직임을 꺼. 어두운 화면은 dark: 클래스로 맞추고, 폰 폭 320px 에서도 깨지지 않게. 키보드로도 쓸 수 있게 하고 focus-visible 링이 보이게 해 줘. 강조색은 파랑(#0485F7). app/page.tsx 에서 쓰는 예시도 함께 보여 줘. 참고 구현(데모 원본 코드·요령): https://utilpick.com/design-pick/toggle-switch.md — 웹을 읽을 수 있으면 열어서 크기·시간·곡선 값을 맞춰.
```

## 참고 구현 (데모 원본 HTML)

```html
<!doctype html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>토글 스위치 — 유틸픽 디자인픽</title>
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

/* 토글 스위치 */
.editor{display:grid;gap:8px;width:min(320px,100%);min-width:0}
.editor button{display:flex;align-items:center;gap:8px;padding:12px 16px;border:1px solid var(--border);border-radius:12px;
  background:var(--surface);font-size:14px;font-weight:600;cursor:pointer}
.state{margin-left:auto;font-size:13px;font-weight:400;color:var(--muted)}
.track{flex:none;width:44px;height:24px;padding:3px;border-radius:999px;background:var(--muted)}
.track::before{content:"";display:block;width:18px;height:18px;background:var(--accent-fg);border-radius:50%;
  transform:translateX(0);transition:transform .2s var(--ease)}
[aria-checked="true"] .track{background:var(--accent)}
[aria-checked="true"] .track::before{transform:translateX(20px)}
.sample{padding:12px 16px;background:var(--surface-2);border-radius:12px;font-size:13px;line-height:24px}
.sample span{display:inline-block;width:24px;color:var(--muted);font-variant-numeric:tabular-nums}
[aria-checked="false"] + .sample span{display:none}
</style>
</head>
<body>
<div class="editor">
  <button type="button" role="switch" aria-checked="false">
    줄 번호 표시
    <span class="state" aria-hidden="true">끔</span>
    <span class="track" aria-hidden="true"></span>
  </button>
  <div class="sample">
    <div><span aria-hidden="true">1</span>이미지 크기 조절하기</div>
    <div><span aria-hidden="true">2</span>파일 용량 줄이기</div>
  </div>
</div>
<script>
const toggle = document.querySelector('.editor [role="switch"]');
toggle.addEventListener('click', function () {
  const next = toggle.getAttribute('aria-checked') !== 'true';
  toggle.setAttribute('aria-checked', String(next));
  toggle.querySelector('.state').textContent = next ? '켬' : '끔';
});
</script>
</body>
</html>
```
