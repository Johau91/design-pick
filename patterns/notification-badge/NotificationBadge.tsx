// 알림 배지 — 종 아이콘 모서리에 읽지 않은 알림 수를 빨간 알약으로 보여 줘요. 수가 늘면 살짝 튀고 종이 흔들려요.
// 쓰는 법: <NotificationBell count={unread} onClick={열기} />  (배지만 쓰려면 <NotificationBadge count={n} />)
// 99를 넘으면 "99+", 0 이면 작아지며 사라져요. 종 단추 aria-label 은 "알림 N개"/"새 알림 없음"으로 바뀌어요.
// 배지 둘레 2px 테두리는 바탕색(#f7f7f8 / 어두운 화면 #0e0e11)이라, 바탕이 다르면 ringClassName 으로 바꿔 주세요.
// React 18/19 + Tailwind v4 유틸리티만(흔들림은 Web Animations API), 어두운 화면은 dark:(class·미디어 방식 둘 다 됨).
// MIT · 유틸픽 디자인픽 https://utilpick.com/motion/ui/notification-badge
'use client';

import { useEffect, useRef, useState } from 'react';

const ring = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0485f7]';
const reducedMotion = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** count 가 늘어날 때마다 1씩 커지는 수(튀는 움직임을 다시 틀 때 씀). 처음 그릴 때는 0. */
function useIncreaseKey(count: number) {
  const previous = useRef(count);
  const [key, setKey] = useState(0);
  useEffect(() => {
    if (count > previous.current) setKey((value) => value + 1);
    previous.current = count;
  }, [count]);
  return key;
}

export type NotificationBadgeProps = {
  count: number;
  max?: number;
  className?: string;
  /** 배지 둘레 바탕색 테두리. */
  ringClassName?: string;
};

export function NotificationBadge({ count, max = 99, className = 'absolute top-0.5 right-0', ringClassName = 'shadow-[0_0_0_2px_#f7f7f8] dark:shadow-[0_0_0_2px_#0e0e11]' }: NotificationBadgeProps) {
  const popKey = useIncreaseKey(count);
  const zero = count === 0;
  return (
    <span
      key={popKey}
      aria-hidden="true"
      className={`${className} h-[18px] min-w-[18px] rounded-full bg-[#e5484d] px-[5px] text-center text-[11px] leading-[18px] font-bold text-white motion-reduce:transition-none dark:bg-[#f2555a] ${ringClassName} ${
        zero
          ? 'scale-0 opacity-0 [transition:scale_.15s_ease-out,opacity_.15s_ease-out]'
          : `scale-100 opacity-100 [transition:scale_.3s_cubic-bezier(.34,1.56,.64,1),opacity_.15s_ease-out] ${popKey > 0 ? 'starting:scale-[.6]' : ''}`
      }`}
    >
      {count > max ? `${max}+` : count}
    </span>
  );
}

export type NotificationBellProps = { count: number; onClick?: () => void; max?: number };

export function NotificationBell({ count, onClick, max = 99 }: NotificationBellProps) {
  const iconRef = useRef<SVGSVGElement>(null);
  const previous = useRef(count);
  useEffect(() => {
    if (count > previous.current && !reducedMotion()) {
      const ease = 'ease-in-out';
      iconRef.current?.animate(
        [
          { transform: 'rotate(0)', easing: ease },
          { transform: 'rotate(14deg)', easing: ease },
          { transform: 'rotate(-10deg)', easing: ease },
          { transform: 'rotate(5deg)', easing: ease },
          { transform: 'rotate(0)' },
        ],
        { duration: 500 },
      );
    }
    previous.current = count;
  }, [count]);

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={count === 0 ? '새 알림 없음' : `알림 ${count}개`}
      className={`relative grid size-12 cursor-pointer place-items-center rounded-full border-0 bg-white text-[#18181b] shadow-[0_2px_4px_rgba(0,0,0,.04),0_1px_2px_rgba(0,0,0,.06),0_0_1px_rgba(0,0,0,.06)] dark:bg-[#1b1b20] dark:text-[#fafafa] dark:shadow-[inset_0_0_0_1px_rgba(255,255,255,.06)] ${ring}`}
    >
      <svg ref={iconRef} viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="origin-[50%_15%]">
        <path d="M6 16v-5a6 6 0 0 1 12 0v5l1.5 2h-15z" />
        <path d="M10 20.5a2 2 0 0 0 4 0" />
      </svg>
      <NotificationBadge count={count} max={max} />
    </button>
  );
}

const btn = `inline-flex h-10 cursor-pointer items-center justify-center gap-2 rounded-full border-0 bg-[#f0f0f2] px-4 text-[14px] font-semibold text-[#18181b] [transition:scale_.25s_ease,background-color_.1s_ease-out] hover:bg-[#e6e6ea] active:scale-[.97] motion-reduce:transition-none dark:bg-[#25252b] dark:text-[#fafafa] dark:hover:bg-[#303037] ${ring}`;

/** 유틸픽 데모와 같은 화면: 종 단추와 "알림 하나 더"·"한꺼번에 50개"·"모두 읽음". */
export default function NotificationBadgeDemo() {
  const [count, setCount] = useState(3);
  const [live, setLive] = useState('');
  const add = (amount: number) => {
    setCount((value) => value + amount);
    setLive(`새 알림 ${amount}개가 왔어요`);
  };
  return (
    <>
      <div className="flex flex-wrap items-center justify-center gap-5">
        <NotificationBell count={count} />
        <div className="flex flex-wrap justify-center gap-2">
          <button type="button" className={btn} onClick={() => add(1)}>알림 하나 더</button>
          <button type="button" className={btn} onClick={() => add(50)}>한꺼번에 50개</button>
          <button type="button" className={btn} onClick={() => { setCount(0); setLive('알림을 모두 읽었어요'); }}>모두 읽음</button>
        </div>
      </div>
      <p className="sr-only" aria-live="polite">{live}</p>
    </>
  );
}
