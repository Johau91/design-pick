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
