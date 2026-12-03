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
