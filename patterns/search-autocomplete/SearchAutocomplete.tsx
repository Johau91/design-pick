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
