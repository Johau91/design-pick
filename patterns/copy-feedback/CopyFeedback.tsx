// 복사 완료 표시 — 복사 단추를 누르면 그 자리에서 아이콘이 체크로, 글자가 "복사됨"으로 2초 동안 바뀌어요.
// 쓰는 법: <CopyButton value="https://…" onError={…} />  또는 칸까지 통째로 <CopyField value="https://utilpick.com/s/7Kq2" display="utilpick.com/s/7Kq2" />
// 두 아이콘을 겹쳐 두고 scale·opacity 로 바꿔치기(200ms cubic-bezier(.32,.72,0,1)), 단추 최소 너비로 흔들림 없음.
// 복사가 막히면(CopyField) 링크 글자를 선택해 두고 빨간 안내를 보여 줘요. 결과는 aria-live 로도 알려요.
// React 18/19 + Tailwind v4 유틸리티만, 어두운 화면은 dark:(class·미디어 방식 둘 다 됨).
// MIT · 유틸픽 디자인픽 https://utilpick.com/motion/ui/copy-feedback
'use client';

import { useEffect, useRef, useState } from 'react';

const ring = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0485f7]';
const iconSwap = 'col-start-1 row-start-1 transition-[opacity,scale] duration-200 ease-[cubic-bezier(.32,.72,0,1)] motion-reduce:transition-none';

export type CopyButtonProps = {
  value: string;
  label?: string;
  copiedLabel?: string;
  /** "복사됨"을 보여 주는 시간(ms). 기본 2000 */
  duration?: number;
  onCopied?: () => void;
  onError?: (error: unknown) => void;
};

export function CopyButton({ value, label = '복사', copiedLabel = '복사됨', duration = 2000, onCopied, onError }: CopyButtonProps) {
  const [done, setDone] = useState(false);
  const [live, setLive] = useState('');
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  async function copy() {
    clearTimeout(timer.current);
    try {
      await navigator.clipboard.writeText(value);
      setDone(true);
      setLive('링크를 복사했어요');
      onCopied?.();
      timer.current = setTimeout(() => setDone(false), duration);
    } catch (error) {
      setLive('복사가 막혔어요. 선택된 글자를 직접 복사해 주세요');
      onError?.(error);
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={copy}
        className={`inline-flex h-9 min-w-[92px] cursor-pointer items-center justify-center gap-1.5 rounded-full border-0 px-3.5 text-[14px] font-semibold [transition:background-color_.2s_ease-out,color_.2s_ease-out,scale_.25s_ease] active:scale-[.97] motion-reduce:transition-none ${ring} ${
          done
            ? 'bg-[#12a150]/14 text-[#0e7a3d] dark:bg-[#17c964]/16 dark:text-[#5fe39a]'
            : 'bg-[#f0f0f2] text-[#18181b] hover:bg-[#e6e6ea] dark:bg-[#25252b] dark:text-[#fafafa] dark:hover:bg-[#303037]'
        }`}
      >
        <span className="grid">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={`${iconSwap} ${done ? 'scale-[.4] opacity-0' : 'scale-100 opacity-100'}`}>
            <rect x="8" y="8" width="12" height="12" rx="2.5" />
            <path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" />
          </svg>
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={`${iconSwap} ${done ? 'scale-100 opacity-100' : 'scale-[.4] opacity-0'}`}>
            <path d="M5 12.5l4.5 4.5L19 7.5" />
          </svg>
        </span>
        <span>{done ? copiedLabel : label}</span>
      </button>
      <span className="sr-only" aria-live="polite">{live}</span>
    </>
  );
}

export type CopyFieldProps = {
  /** 복사할 값. */
  value: string;
  /** 칸에 보여 줄 글자(없으면 value). */
  display?: string;
};

export function CopyField({ value, display = value }: CopyFieldProps) {
  const codeRef = useRef<HTMLElement>(null);
  const [error, setError] = useState(false);
  return (
    <div className="grid w-[min(380px,100%)] gap-2 break-keep">
      <div className="flex items-center gap-2 rounded-full bg-white py-1.5 pr-1.5 pl-4 text-[#18181b] shadow-[0_2px_4px_rgba(0,0,0,.04),0_1px_2px_rgba(0,0,0,.06),0_0_1px_rgba(0,0,0,.06)] dark:bg-[#1b1b20] dark:text-[#fafafa] dark:shadow-[inset_0_0_0_1px_rgba(255,255,255,.06)]">
        <code ref={codeRef} className="min-w-0 flex-1 truncate font-mono text-[14px] leading-[1.4] font-medium">{display}</code>
        <CopyButton
          value={value}
          onCopied={() => setError(false)}
          onError={() => {
            // 직접 복사할 수 있게 글자를 선택해 둬요.
            const code = codeRef.current;
            const selection = window.getSelection();
            if (code && selection) {
              const range = document.createRange();
              range.selectNodeContents(code);
              selection.removeAllRanges();
              selection.addRange(range);
            }
            setError(true);
          }}
        />
      </div>
      {error && <p className="px-4 text-[13px] text-[#e5484d] dark:text-[#f2555a]">복사가 막혔어요. 선택된 글자를 직접 복사해 주세요.</p>}
    </div>
  );
}

/** 유틸픽 데모와 같은 화면: 공유 링크 칸과 복사 단추. */
export default function CopyFeedbackDemo() {
  return <CopyField value="https://utilpick.com/s/7Kq2" display="utilpick.com/s/7Kq2" />;
}
