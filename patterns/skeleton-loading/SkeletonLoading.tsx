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
