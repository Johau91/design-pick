// 실행 취소 스낵바 — 지우기를 바로 해 버리고, 몇 초 동안 "되돌리기" 단추를 보여 주는 어두운 띠.
// 쓰는 법: <Snackbar open={!!pending} message="'회의록.pdf'을(를) 지웠어요" runKey={n}
//            onAction={되돌리기} onTimeout={삭제 확정} />
// runKey 를 바꾸면(새로 지울 때마다 +1) 남은 시간 막대가 다시 5초부터 줄어요. 실제 삭제는 onTimeout 에서 하세요.
// React 18/19 + Tailwind v4 유틸리티만 씁니다. 어두운 화면은 dark: 변형(class 방식·미디어 방식 둘 다 됨).
// MIT · 유틸픽 디자인픽 https://utilpick.com/motion/ui/snackbar-undo
'use client';

import { useEffect, useRef, useState } from 'react';

const ring = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0485f7]';

export type SnackbarProps = {
  open: boolean;
  message: string;
  /** 바뀔 때마다 남은 시간을 처음부터 다시 셉니다. */
  runKey?: number | string;
  actionLabel?: string;
  onAction?: () => void;
  /** 시간이 다 됐을 때(이때 삭제를 확정). */
  onTimeout?: () => void;
  /** 되돌릴 수 있는 시간(ms). 기본 5000 */
  duration?: number;
};

export function Snackbar({ open, message, runKey = 0, actionLabel = '되돌리기', onAction, onTimeout, duration = 5000 }: SnackbarProps) {
  const timeoutRef = useRef(onTimeout);
  useEffect(() => { timeoutRef.current = onTimeout; });
  useEffect(() => {
    if (!open) return;
    const timer = setTimeout(() => timeoutRef.current?.(), duration);
    return () => clearTimeout(timer);
  }, [open, runKey, duration]);

  return (
    <div
      role="status"
      aria-live="polite"
      className={`fixed bottom-4 left-1/2 z-50 flex w-[min(380px,calc(100vw-32px))] -translate-x-1/2 items-center gap-3 overflow-hidden rounded-2xl bg-[#18181b] py-3 pr-2 pl-4 text-[14px] text-[#f7f7f8] break-keep motion-reduce:transition-none dark:bg-[#fafafa] dark:text-[#0e0e11] ${
        open
          ? 'translate-y-0 opacity-100 [transition:translate_350ms_cubic-bezier(.32,.72,0,1),opacity_150ms_ease-out]'
          : 'translate-y-[calc(100%+24px)] opacity-0 [transition:translate_250ms_cubic-bezier(.32,.72,0,1),opacity_150ms_ease-out]'
      }`}
    >
      <span className="flex-1">{message}</span>
      <button
        type="button"
        tabIndex={open ? 0 : -1}
        onClick={onAction}
        className={`h-8 cursor-pointer rounded-full border-0 bg-transparent px-3 font-bold text-[#2b97f8] hover:bg-[#f7f7f8]/14 dark:hover:bg-[#0e0e11]/14 ${ring}`}
      >
        {actionLabel}
      </button>
      {/* 남은 시간 막대: 열릴 때마다 새로 그려져 scaleX 1 → 0 */}
      <i
        key={runKey}
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 bg-[#0485f7] transition-[scale] ease-linear starting:scale-x-100 motion-reduce:transition-none"
        style={{ transitionDuration: `${duration}ms` }}
      />
    </div>
  );
}

function TrashIcon() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 7h16M9 7V4.5h6V7M6.5 7l1 13h9l1-13" />
    </svg>
  );
}

const FILES = ['여행 사진.zip', '회의록.pdf', '견적서.xlsx'];

/** 유틸픽 데모와 같은 화면: 파일 3개 목록에서 지우고 5초 안에 되돌리기. */
export default function SnackbarUndoDemo() {
  const [files, setFiles] = useState(FILES);
  const [pending, setPending] = useState<{ name: string; index: number } | null>(null);
  const [runKey, setRunKey] = useState(0);
  const [message, setMessage] = useState('');
  const [focusName, setFocusName] = useState<string | null>(null);
  const listRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    if (!focusName) return;
    listRef.current?.querySelector<HTMLButtonElement>(`button[data-name="${CSS.escape(focusName)}"]`)?.focus();
    setFocusName(null);
  }, [focusName]);

  function remove(name: string) {
    const index = files.indexOf(name);
    setFiles(files.filter((file) => file !== name));
    setMessage(`'${name}'을(를) 지웠어요`);
    setPending({ name, index }); // 이전에 남아 있던 것은 여기서 확정돼요(되돌리기는 마지막 한 번만).
    setRunKey((key) => key + 1);
  }
  function undo() {
    if (!pending) return;
    const next = [...files];
    next.splice(pending.index, 0, pending.name);
    setFiles(next);
    setFocusName(pending.name);
    setPending(null);
  }

  const empty = files.length === 0 && !pending;
  return (
    <>
      <ul
        ref={listRef}
        className="m-0 w-[min(360px,100%)] list-none rounded-[20px] bg-white p-1.5 text-[#18181b] shadow-[0_2px_4px_rgba(0,0,0,.04),0_1px_2px_rgba(0,0,0,.06),0_0_1px_rgba(0,0,0,.06)] dark:bg-[#1b1b20] dark:text-[#fafafa] dark:shadow-[inset_0_0_0_1px_rgba(255,255,255,.06)]"
      >
        {empty ? (
          <li className="flex flex-col items-center justify-center gap-2 rounded-[14px] p-5 text-[14px] text-[#6b6b76] dark:text-[#a1a1aa]">
            목록이 비었어요
            <button
              type="button"
              onClick={() => setFiles(FILES)}
              className={`inline-flex h-10 cursor-pointer items-center justify-center gap-2 rounded-full border-0 bg-[#f0f0f2] px-4 text-[14px] font-semibold text-[#18181b] [transition:scale_.25s_ease,background-color_.1s_ease-out] hover:bg-[#e6e6ea] active:scale-[.97] motion-reduce:transition-none dark:bg-[#25252b] dark:text-[#fafafa] dark:hover:bg-[#303037] ${ring}`}
            >
              처음으로
            </button>
          </li>
        ) : (
          files.map((name) => (
            <li key={name} className="flex items-center justify-between gap-2 rounded-[14px] py-2 pr-2 pl-3.5 text-[14px] not-first:border-t not-first:border-[#e4e4e7] dark:not-first:border-[#2e2e35]">
              <span>{name}</span>
              <button
                type="button"
                data-name={name}
                aria-label={`${name} 지우기`}
                onClick={() => remove(name)}
                className={`grid size-8 cursor-pointer place-items-center rounded-full border-0 bg-transparent text-[#6b6b76] hover:bg-[#e5484d]/14 hover:text-[#e5484d] dark:text-[#a1a1aa] dark:hover:bg-[#f2555a]/16 dark:hover:text-[#f2555a] ${ring}`}
              >
                <TrashIcon />
              </button>
            </li>
          ))
        )}
      </ul>
      <Snackbar
        open={!!pending}
        runKey={runKey}
        message={message}
        onAction={undo}
        onTimeout={() => setPending(null)}
      />
    </>
  );
}
