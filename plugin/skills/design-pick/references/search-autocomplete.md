# 검색 자동완성 (Search autocomplete)

> 도구 이름이 정확히 기억나지 않아도 찾을 수 있어요. “계산”까지만 입력해 보세요. 아래에 뜬 후보를 누르거나 화살표로 짚고 Enter를 누르면 이름이 완성돼요.

- 묶음: 입력·폼
- 데모: https://utilpick.com/motion/ui/search-autocomplete

## 이럴 때 써요

- 도구가 많고 이름이 비슷해서 몇 글자만으로 후보를 좁히고 싶을 때
- 사용자가 이름의 뒷부분만 기억해도 목록에서 찾아야 할 때
- 화면 키보드가 좁은 휴대폰에서 긴 이름을 매번 입력하기 번거로울 때

## 이럴 땐 다른 걸 써요

- 보기가 서너 개로 고정돼 있으면 라디오 버튼으로 한눈에 보여 주세요.
- 결과마다 설명과 사진을 비교해야 한다면 별도 검색 결과 화면에 넉넉한 자리를 주세요.

## 무엇으로 이루어지나

- 입력칸 위에 남는 검색 대상 이름
- 검색어와 고른 이름을 함께 담는 입력칸
- 입력한 글자를 포함하는 후보 목록
- 화살표로 가리킨 줄의 강조 배경
- 결과가 없을 때 다음 행동을 알려 주는 안내

## 잘 만드는 요령

1. 추천이 뜰 때마다 첫 줄을 자동으로 고르면 원래 쓰려던 검색어가 바뀔 수 있어요. 화살표로 줄을 짚기 전까지는 Enter를 눌러도 추천어로 바꾸지 않아요.
2. 한글을 조합하는 도중에는 Enter가 마지막 글자를 확정하는 키로 쓰여요. 조합 중인 키 입력을 건너뛰어 검색어가 중간에 잘리지 않게 해요.
3. 키보드 초점은 입력칸에 두세요. 화면 읽기 프로그램에는 aria-activedescendant로 현재 가리킨 항목의 ID를 알려 줘요. 목록을 닫을 땐 이 연결도 지워요.
4. Escape를 누르면 목록만 접고 입력한 글자는 남겨요. 다시 방향키를 누르면 같은 후보를 볼 수 있어야 오타를 고치거나 선택을 바꾸기 쉬워요.

## React + Tailwind 컴포넌트

```tsx
// 검색 자동완성 — 입력한 글자가 들어간 후보를 세 줄까지 보여 줘요.
// <SearchAutocomplete items={도구목록} onSelect={도구열기} /> · React + Tailwind v4
// MIT · 유틸픽 디자인픽 https://utilpick.com/motion/ui/search-autocomplete
'use client';

import { useId, useState, type KeyboardEvent } from 'react';

export type SearchAutocompleteProps = {
  items: readonly string[];
  label?: string;
  placeholder?: string;
  onSelect?: (name: string) => void;
};

export function SearchAutocomplete({ items, label = '도구 검색', placeholder = '예) 계산', onSelect }: SearchAutocompleteProps) {
  const id = useId();
  const [value, setValue] = useState('');
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const term = value.trim();
  const results = term ? items.filter(name => name.includes(term)).slice(0, 3) : [];
  const expanded = open && results.length > 0;
  const selected = expanded && active >= 0 && active < results.length;

  function show(visible: boolean) {
    setOpen(visible);
    setActive(-1);
  }

  function choose(name: string) {
    setValue(name);
    show(false);
    onSelect?.(name);
  }

  function handleKey(event: KeyboardEvent<HTMLInputElement>) {
    if (event.nativeEvent.isComposing || event.keyCode === 229) return;
    if (event.key === 'Escape') show(false);
    if (event.key === 'Enter' && selected) {
      event.preventDefault();
      choose(results[active]);
    }
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
    setOpen(true);
    if (!results.length) return;
    event.preventDefault();
    if (event.key === 'ArrowDown') setActive(selected ? (active + 1) % results.length : 0);
    else setActive(selected && active > 0 ? active - 1 : results.length - 1);
  }

  return (
    <div className="mt-3 grid w-[min(320px,100%)] min-w-0 self-start gap-2 text-[14px] leading-[1.5] text-[#18181b] dark:text-[#fafafa]">
      <label htmlFor={id} className="font-semibold">{label}</label>
      <input
        id={id} role="combobox" aria-autocomplete="list" aria-controls={`${id}-list`}
        aria-expanded={expanded} aria-activedescendant={selected ? `${id}-match-${active}` : undefined}
        autoComplete="off" placeholder={placeholder} value={value}
        onChange={event => { setValue(event.target.value); show(true); }}
        onClick={() => show(true)} onBlur={() => show(false)} onKeyDown={handleKey}
        className="h-11 w-full min-w-0 rounded-xl border border-[#6b6b76] bg-white px-3 text-[16px] placeholder:text-[#6b6b76] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0485f7] dark:border-[#a1a1aa] dark:bg-[#1b1b20] dark:placeholder:text-[#a1a1aa]"
      />
      <ul
        id={`${id}-list`} role="listbox" aria-label="검색 후보" hidden={!expanded}
        onMouseDown={event => event.preventDefault()}
        className="min-w-0 rounded-[24px] bg-white p-2 shadow-[0_2px_8px_rgba(0,0,0,.06),0_-6px_12px_rgba(0,0,0,.03),0_14px_28px_rgba(0,0,0,.08)] dark:bg-[#1b1b20] dark:shadow-[inset_0_0_0_1px_rgba(255,255,255,.12),0_14px_28px_rgba(0,0,0,.45)]"
      >
        {results.map((name, i) => (
          <li
            key={i} id={`${id}-match-${i}`} role="option" aria-selected={active === i}
            onClick={() => choose(name)}
            className={`cursor-pointer truncate rounded-2xl px-3 leading-[44px] ${active === i
              ? 'bg-[#0485f7]/14 font-semibold text-[#1e63ae] dark:bg-[#0485f7]/20 dark:text-[#61a8fc]'
              : 'hover:bg-[#f0f0f2] dark:hover:bg-[#25252b]'}`}
          >
            {name}
          </li>
        ))}
      </ul>
      <span role="status" className="text-[13px] text-[#6b6b76] dark:text-[#a1a1aa]">
        {expanded ? `후보 ${results.length}개 · ↑↓ 이동 · Enter 선택` : open && term
          ? '결과가 없어요. 다른 단어로 찾아보세요.' : '도구 이름의 일부를 입력하세요.'}
      </span>
    </div>
  );
}

export default function SearchAutocompleteDemo() {
  return <SearchAutocomplete items={['날짜 계산기', '퍼센트 계산기', '나이 계산기', '글자 수 세기', '이미지 압축']} />;
}
```

## AI 에게 시키는 프롬프트

Claude Code·Cursor·ChatGPT 에 붙여 넣으세요. 본문은 같고 끝의 조건만 다릅니다.

### 내 프로젝트

Claude Code·Cursor 처럼 내 프로젝트를 여는 AI 에 붙여 넣으면, 프로젝트가 쓰는 방식(React·Vue, Tailwind 등)과 색·글꼴에 맞춰 넣어 줘요.

```text
유틸픽에서 도구 이름을 찾는 검색 자동완성을 만들어 줘. 너비는 최대 320px이고 44px 높이의 둥근 입력칸 바로 아래에 후보가 떠. 날짜 계산기, 퍼센트 계산기, 나이 계산기, 글자 수 세기, 이미지 압축 중 입력한 문자열이 들어간 이름을 최대 세 줄 보여 줘. 빈칸이면 목록을 접고 일치하는 이름이 없으면 다른 단어를 권해 줘. 위아래 화살표로 옅은 파란색 강조 줄을 옮기고 Enter나 클릭으로 고른 이름을 채워. 한글 조합 중에는 선택하지 마. Escape나 초점 이탈로 목록을 닫되 입력한 값은 유지해. 입력칸에 combobox 역할을 주고 목록과 현재 항목을 연결해. 조건: 지금 열려 있는 내 프로젝트에 넣어 줘. 먼저 프로젝트가 쓰는 프레임워크, 스타일 방식(Tailwind·CSS 모듈 등), 색·글꼴·모서리 같은 디자인 값, 이미 있는 컴포넌트를 살펴보고 그 방식 그대로 새 컴포넌트를 만들어. 비슷한 컴포넌트가 이미 있으면 새로 만들지 말고 그걸 고쳐. 새 라이브러리는 설치하지 마. 움직임은 transform·opacity 만 쓰고, prefers-reduced-motion 이 켜져 있으면 움직임을 끄고 결과만 보여 줘. 밝은 화면과 어두운 화면 둘 다 맞추고, 폰 폭 320px 에서도 깨지지 않게. 키보드로도 쓸 수 있게 하고 포커스 링이 보이게 해 줘. 다 만들면 어느 파일을 바꿨고 어디서 확인하면 되는지 알려 줘. 참고 구현(데모 원본 코드·요령): https://utilpick.com/design-pick/search-autocomplete.md — 웹을 읽을 수 있으면 열어서 크기·시간·곡선 값을 맞춰.
```

### React + Tailwind

React 와 Tailwind CSS 를 쓰는 프로젝트에 넣을 컴포넌트 한 파일(.tsx)로 받아요.

```text
유틸픽에서 도구 이름을 찾는 검색 자동완성을 만들어 줘. 너비는 최대 320px이고 44px 높이의 둥근 입력칸 바로 아래에 후보가 떠. 날짜 계산기, 퍼센트 계산기, 나이 계산기, 글자 수 세기, 이미지 압축 중 입력한 문자열이 들어간 이름을 최대 세 줄 보여 줘. 빈칸이면 목록을 접고 일치하는 이름이 없으면 다른 단어를 권해 줘. 위아래 화살표로 옅은 파란색 강조 줄을 옮기고 Enter나 클릭으로 고른 이름을 채워. 한글 조합 중에는 선택하지 마. Escape나 초점 이탈로 목록을 닫되 입력한 값은 유지해. 입력칸에 combobox 역할을 주고 목록과 현재 항목을 연결해. 조건: React + TypeScript 함수 컴포넌트 한 파일(.tsx)로 만들고, 스타일은 Tailwind CSS 클래스로만 써. 외부 UI·애니메이션 라이브러리는 쓰지 말고 상태는 useState·useEffect 로 다뤄. 움직임은 transform·opacity 만 쓰고, motion-reduce: 클래스로 prefers-reduced-motion 일 때 움직임을 꺼. 어두운 화면은 dark: 클래스로 맞추고, 폰 폭 320px 에서도 깨지지 않게. 키보드로도 쓸 수 있게 하고 focus-visible 링이 보이게 해 줘. 강조색은 파랑(#0485F7). 컴포넌트를 쓰는 예시(App.tsx)도 함께 보여 줘. 참고 구현(데모 원본 코드·요령): https://utilpick.com/design-pick/search-autocomplete.md — 웹을 읽을 수 있으면 열어서 크기·시간·곡선 값을 맞춰.
```

### Next.js

Next.js(App Router) 프로젝트의 components 폴더에 넣을 클라이언트 컴포넌트로 받아요.

```text
유틸픽에서 도구 이름을 찾는 검색 자동완성을 만들어 줘. 너비는 최대 320px이고 44px 높이의 둥근 입력칸 바로 아래에 후보가 떠. 날짜 계산기, 퍼센트 계산기, 나이 계산기, 글자 수 세기, 이미지 압축 중 입력한 문자열이 들어간 이름을 최대 세 줄 보여 줘. 빈칸이면 목록을 접고 일치하는 이름이 없으면 다른 단어를 권해 줘. 위아래 화살표로 옅은 파란색 강조 줄을 옮기고 Enter나 클릭으로 고른 이름을 채워. 한글 조합 중에는 선택하지 마. Escape나 초점 이탈로 목록을 닫되 입력한 값은 유지해. 입력칸에 combobox 역할을 주고 목록과 현재 항목을 연결해. 조건: Next.js(App Router) 프로젝트에 넣을 거야. components/ 폴더에 둘 TypeScript 컴포넌트로 만들고 맨 위에 "use client" 를 붙여. 스타일은 Tailwind CSS 클래스로 쓰고, 외부 UI·애니메이션 라이브러리는 쓰지 마. 움직임은 transform·opacity 만 쓰고, motion-reduce: 클래스로 prefers-reduced-motion 일 때 움직임을 꺼. 어두운 화면은 dark: 클래스로 맞추고, 폰 폭 320px 에서도 깨지지 않게. 키보드로도 쓸 수 있게 하고 focus-visible 링이 보이게 해 줘. 강조색은 파랑(#0485F7). app/page.tsx 에서 쓰는 예시도 함께 보여 줘. 참고 구현(데모 원본 코드·요령): https://utilpick.com/design-pick/search-autocomplete.md — 웹을 읽을 수 있으면 열어서 크기·시간·곡선 값을 맞춰.
```

## 참고 구현 (데모 원본 HTML)

```html
<!doctype html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>검색 자동완성 — 유틸픽 디자인픽</title>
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

/* 검색 자동완성 */
.finder{width:min(320px,100%);min-width:0;align-self:start;margin-top:12px;display:grid;gap:8px;font-size:14px}
.finder label{font-weight:600}
.finder input{min-width:0;width:100%;height:44px;border:1px solid var(--muted);border-radius:12px;padding:0 12px;font:inherit;font-size:16px;background:var(--surface);color:inherit}
.finder input::placeholder,.finder span{color:var(--muted)}
.finder span{font-size:13px}
.finder ul{margin:0;padding:8px;list-style:none;border-radius:24px;background:var(--surface);box-shadow:var(--shadow-float)}
.finder li{padding:0 12px;line-height:44px;border-radius:16px;cursor:pointer}
@media (hover:hover){.finder li:hover{background:var(--surface-2)}}
.finder li[aria-selected=true]{background:var(--accent-soft);color:var(--accent-soft-fg);font-weight:600}
</style>
</head>
<body>
<div class="finder">
  <label for="query">도구 검색</label>
  <input id="query" role="combobox" aria-autocomplete="list" aria-controls="matches" aria-expanded="false" autocomplete="off" placeholder="예) 계산">
  <ul id="matches" role="listbox" aria-label="검색 후보" hidden></ul>
  <span role="status">도구 이름의 일부를 입력하세요.</span>
</div>
<script>
const tools = ['날짜 계산기', '퍼센트 계산기', '나이 계산기', '글자 수 세기', '이미지 압축'];
const query = document.getElementById('query');
const list = document.getElementById('matches');
const hint = document.querySelector('.finder span');
let active = -1;

function point(index) {
  active = index;
  Array.from(list.children).forEach((row, i) => row.setAttribute('aria-selected', String(i === active)));
  if (active < 0) query.removeAttribute('aria-activedescendant');
  else query.setAttribute('aria-activedescendant', list.children[active].id);
}

function closeList() {
  point(-1);
  list.hidden = true;
  query.setAttribute('aria-expanded', 'false');
  hint.textContent = '도구 이름의 일부를 입력하세요.';
}

function choose(name) {
  query.value = name;
  closeList();
}

function suggest() {
  closeList();
  list.replaceChildren();
  const term = query.value.trim();
  if (!term) return;
  const results = tools.filter(name => name.includes(term)).slice(0, 3);
  if (!results.length) {
    hint.textContent = '결과가 없어요. 다른 단어로 찾아보세요.';
    return;
  }
  results.forEach((name, i) => {
    const row = document.createElement('li');
    row.id = 'match-' + i;
    row.setAttribute('role', 'option');
    row.setAttribute('aria-selected', 'false');
    row.textContent = name;
    row.addEventListener('click', () => choose(name));
    list.appendChild(row);
  });
  list.hidden = false;
  query.setAttribute('aria-expanded', 'true');
  hint.textContent = '후보 ' + results.length + '개 · ↑↓ 이동 · Enter 선택';
}

list.addEventListener('mousedown', event => event.preventDefault());
query.addEventListener('input', suggest);
query.addEventListener('click', suggest);
query.addEventListener('blur', closeList);
query.addEventListener('keydown', event => {
  if (event.isComposing || event.keyCode === 229) return;
  if (event.key === 'Escape') closeList();
  if (event.key === 'Enter' && active >= 0) {
    event.preventDefault();
    choose(list.children[active].textContent);
  }
  if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
  if (list.hidden) suggest();
  const count = list.children.length;
  if (!count) return;
  event.preventDefault();
  if (event.key === 'ArrowDown') point((active + 1) % count);
  else point(active <= 0 ? count - 1 : active - 1);
});
</script>
</body>
</html>
```
