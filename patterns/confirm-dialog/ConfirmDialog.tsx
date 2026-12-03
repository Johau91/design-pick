// 확인 대화상자 — 되돌릴 수 없는 일을 하기 전에 화면 가운데에서 한 번 더 묻는 창(<dialog> + showModal).
// 쓰는 법: <ConfirmDialog open={open} title="계정을 지울까요?" description="…되돌릴 수 없어요."
//            confirmLabel="지우기" onConfirm={() => { 지우기(); setOpen(false); }} onCancel={() => setOpen(false)} />
// 열리면 포커스는 "취소"에. Esc·뒤 배경 클릭도 취소. 열릴 때 scale 1.05→1 250ms, 닫힐 때 100ms 로 사라진 뒤
// onConfirm/onCancel 을 불러요. React 18/19 + Tailwind v4 유틸리티만, 어두운 화면은 dark:(class·미디어 방식 둘 다 됨).
// MIT · 유틸픽 디자인픽 https://utilpick.com/motion/ui/confirm-dialog
'use client';

import { useEffect, useId, useRef, useState } from 'react';

const ring = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0485f7]';
const btn = `inline-flex h-10 cursor-pointer items-center justify-center gap-2 rounded-full border-0 px-4 text-[14px] font-semibold [transition:scale_.25s_ease,background-color_.1s_ease-out] active:scale-[.97] motion-reduce:transition-none ${ring}`;
const btnPlain = `${btn} bg-[#f0f0f2] text-[#18181b] hover:bg-[#e6e6ea] dark:bg-[#25252b] dark:text-[#fafafa] dark:hover:bg-[#303037]`;
const btnDanger = `${btn} bg-[#e5484d] text-white hover:bg-[color-mix(in_oklab,#e5484d_90%,#fff)] dark:bg-[#f2555a] dark:hover:bg-[color-mix(in_oklab,#f2555a_90%,#fff)]`;

export type ConfirmDialogProps = {
  open: boolean;
  title: string;
  description?: string;
  confirmLabel?: string;
  cancelLabel?: string;
  onConfirm: () => void;
  onCancel: () => void;
};

const CLOSE_MS = 100;

export function ConfirmDialog({ open, title, description, confirmLabel = '확인', cancelLabel = '취소', onConfirm, onCancel }: ConfirmDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const cancelRef = useRef<HTMLButtonElement>(null);
  const closingRef = useRef(false);
  const [closing, setClosing] = useState(false);
  const titleId = useId();
  const descId = useId();
  const handlers = useRef({ onConfirm, onCancel });
  useEffect(() => { handlers.current = { onConfirm, onCancel }; });

  // 닫힘 움직임(100ms)을 보여 준 뒤 실제로 닫고, 고른 결과를 알려요.
  function close(choice: 'ok' | 'cancel' | null) {
    const dialog = dialogRef.current;
    if (!dialog?.open || closingRef.current) return;
    closingRef.current = true;
    setClosing(true);
    setTimeout(() => {
      closingRef.current = false;
      setClosing(false);
      dialog.close();
      if (choice === 'ok') handlers.current.onConfirm();
      else if (choice === 'cancel') handlers.current.onCancel();
    }, CLOSE_MS);
  }

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
      cancelRef.current?.focus();
    } else if (!open && dialog.open) {
      close(null);
    }
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      aria-describedby={description ? descId : undefined}
      onCancel={(event) => { event.preventDefault(); close('cancel'); }}
      onClick={(event) => {
        // 창 바깥(뒤 배경)을 누르면 취소.
        if (event.target !== event.currentTarget) return;
        const box = event.currentTarget.getBoundingClientRect();
        const inside = event.clientX >= box.left && event.clientX <= box.right && event.clientY >= box.top && event.clientY <= box.bottom;
        if (!inside) close('cancel');
      }}
      className={`m-auto w-[min(400px,calc(100vw-32px))] rounded-3xl border-0 bg-white p-6 text-[#18181b] break-keep shadow-[0_2px_8px_rgba(0,0,0,.06),0_-6px_12px_rgba(0,0,0,.03),0_14px_28px_rgba(0,0,0,.08)] backdrop:bg-black/50 motion-reduce:transition-none motion-reduce:backdrop:transition-none dark:bg-[#1b1b20] dark:text-[#fafafa] dark:shadow-[inset_0_0_0_1px_rgba(255,255,255,.12),0_14px_28px_rgba(0,0,0,.45)] ${
        closing
          ? 'scale-95 opacity-0 transition-[opacity,scale] duration-100 ease-[ease-out] backdrop:opacity-0 backdrop:transition-opacity backdrop:duration-100 backdrop:ease-[ease-out]'
          : 'scale-100 opacity-100 transition-[opacity,scale] duration-250 ease-[cubic-bezier(.25,.46,.45,.94)] starting:scale-105 starting:opacity-0 backdrop:opacity-100 backdrop:transition-opacity backdrop:duration-150 backdrop:ease-[ease-out] starting:backdrop:opacity-0'
      }`}
    >
      <h2 id={titleId} className="mb-2 text-[18px] font-bold">{title}</h2>
      {description && <p id={descId} className="m-0 text-[14px] leading-[1.6] text-[#6b6b76] dark:text-[#a1a1aa]">{description}</p>}
      <div className="mt-6 flex justify-end gap-2">
        <button ref={cancelRef} type="button" autoFocus onClick={() => close('cancel')} className={btnPlain}>{cancelLabel}</button>
        <button type="button" onClick={() => close('ok')} className={btnDanger}>{confirmLabel}</button>
      </div>
    </dialog>
  );
}

/** 유틸픽 데모와 같은 화면: "계정 삭제…" → 확인 창 → 결과 한 줄. */
export default function ConfirmDialogDemo() {
  const [open, setOpen] = useState(false);
  const [result, setResult] = useState('');
  return (
    <div className="grid justify-items-center gap-3">
      <button type="button" className={btnPlain} onClick={() => { setResult(''); setOpen(true); }}>계정 삭제…</button>
      <p aria-live="polite" className="m-0 min-h-[21px] text-[14px] text-[#6b6b76] dark:text-[#a1a1aa]">{result}</p>
      <ConfirmDialog
        open={open}
        title="계정을 지울까요?"
        description="저장한 도구 14개와 메모가 모두 사라지고 되돌릴 수 없어요."
        confirmLabel="지우기"
        cancelLabel="취소"
        onConfirm={() => { setOpen(false); setResult('지웠어요. (데모라 실제로는 아무것도 지우지 않아요)'); }}
        onCancel={() => { setOpen(false); setResult('취소했어요. 아무것도 바뀌지 않았어요.'); }}
      />
    </div>
  );
}
