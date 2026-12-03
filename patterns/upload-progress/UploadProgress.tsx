// 진행 표시줄 — 파일 올리기처럼 시간이 걸리는 일이 얼마나 됐는지 막대와 숫자로 보여 줘요.
// 쓰는 법: <UploadProgress fileName="2027 사업계획서.pdf" totalMB={4.2} phase={phase} progress={percent}
//            onStart={시작} onCancel={취소} />   (막대만 쓰려면 <ProgressBar value={37} /> · 준비 중이면 value={null})
// phase: 'idle' | 'checking'(흐르는 막대) | 'uploading'(progress 0~100) | 'done'(초록) | 'canceled'.
// 막대는 scaleX(300ms cubic-bezier(.32,.72,0,1)), role="progressbar" + aria-valuenow, 시작·완료·취소만 aria-live 로 알려요.
// React 18/19 + Tailwind v4 유틸리티만(흐르는 막대는 Web Animations API), 어두운 화면은 dark:(class·미디어 방식 둘 다 됨).
// MIT · 유틸픽 디자인픽 https://utilpick.com/motion/ui/upload-progress
'use client';

import { useEffect, useRef, useState } from 'react';

const ring = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0485f7]';
const btn = `inline-flex h-10 cursor-pointer items-center justify-center gap-2 rounded-full border-0 px-4 text-[14px] font-semibold [transition:scale_.25s_ease,background-color_.1s_ease-out] active:scale-[.97] disabled:cursor-not-allowed disabled:opacity-50 motion-reduce:transition-none ${ring}`;
const btnPlain = `${btn} bg-[#f0f0f2] text-[#18181b] hover:bg-[#e6e6ea] dark:bg-[#25252b] dark:text-[#fafafa] dark:hover:bg-[#303037]`;
const btnPrimary = `${btn} bg-[#0485f7] text-[#fcfcfc] hover:bg-[#2b97f8]`;

export type ProgressBarProps = {
  /** 0~100. null 이면 양을 아직 모르는 준비 단계(짧은 막대가 좌우로 흘러요). */
  value: number | null;
  done?: boolean;
  label?: string;
};

export function ProgressBar({ value, done = false, label = '진행' }: ProgressBarProps) {
  const barRef = useRef<HTMLElement>(null);
  const waiting = value === null;
  useEffect(() => {
    const bar = barRef.current;
    if (!waiting || !bar || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const animation = bar.animate(
      [{ transform: 'translateX(-100%) scaleX(.3)' }, { transform: 'translateX(100%) scaleX(.3)' }],
      { duration: 1000, easing: 'ease-in-out', iterations: Infinity },
    );
    return () => animation.cancel();
  }, [waiting]);

  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(value ?? 0)}
      className="relative h-2 overflow-hidden rounded-full bg-[#f0f0f2] dark:bg-[#25252b]"
    >
      <i
        ref={barRef}
        className={`absolute inset-0 origin-left rounded-[inherit] ${done ? 'bg-[#12a150] dark:bg-[#17c964]' : 'bg-[#0485f7]'} ${
          waiting ? 'transition-none' : '[transition:transform_.3s_cubic-bezier(.32,.72,0,1),background-color_.2s_ease-out] motion-reduce:transition-none'
        }`}
        style={{ transform: `scaleX(${waiting ? 0.3 : (value ?? 0) / 100})` }}
      />
    </div>
  );
}

export type UploadPhase = 'idle' | 'checking' | 'uploading' | 'done' | 'canceled';

export type UploadProgressProps = {
  fileName: string;
  /** 꼬리표 글자(PDF 등). 없으면 파일 이름 끝에서 가져와요. */
  ext?: string;
  totalMB: number;
  phase: UploadPhase;
  /** 0~100 (phase 가 'uploading' 일 때). */
  progress: number;
  onStart: () => void;
  onCancel: () => void;
  startLabel?: string;
};

export function UploadProgress({ fileName, ext, totalMB, phase, progress, onStart, onCancel, startLabel }: UploadProgressProps) {
  const busy = phase === 'checking' || phase === 'uploading';
  const meta =
    phase === 'uploading'
      ? `${Math.round(progress)}% · ${((totalMB * progress) / 100).toFixed(1)}MB / ${totalMB}MB`
      : `${totalMB}MB · ${{ idle: '올리기 전', checking: '확인 중…', done: '다 올렸어요', canceled: '취소했어요' }[phase]}`;
  // 화면 읽기 알림은 시작·완료·취소 때만.
  const live = phase === 'idle' ? '' : phase === 'done' ? '다 올렸어요' : phase === 'canceled' ? '올리기를 취소했어요' : '올리기를 시작했어요';

  return (
    <div className="grid w-[min(380px,100%)] gap-3.5 rounded-3xl bg-white p-4 text-[#18181b] shadow-[0_2px_4px_rgba(0,0,0,.04),0_1px_2px_rgba(0,0,0,.06),0_0_1px_rgba(0,0,0,.06)] dark:bg-[#1b1b20] dark:text-[#fafafa] dark:shadow-[inset_0_0_0_1px_rgba(255,255,255,.06)]">
      <div className="flex items-center gap-3">
        <span className="grid size-10 flex-none place-items-center rounded-xl bg-[#e5484d]/14 text-[11px] font-extrabold text-[#b4232a] dark:bg-[#f2555a]/16 dark:text-[#ff8a8e]">
          {ext ?? fileName.split('.').pop()?.toUpperCase()}
        </span>
        <div className="grid min-w-0">
          <strong className="truncate text-[14px] font-bold">{fileName}</strong>
          <span className="text-[13px] text-[#6b6b76] tabular-nums dark:text-[#a1a1aa]">{meta}</span>
        </div>
      </div>
      <ProgressBar label="올리기 진행" value={phase === 'checking' ? null : phase === 'uploading' ? progress : phase === 'done' ? 100 : 0} done={phase === 'done'} />
      <div className="flex justify-end gap-2">
        <button type="button" className={btnPlain} disabled={!busy} onClick={onCancel}>취소</button>
        <button type="button" className={btnPrimary} disabled={busy} onClick={onStart}>{startLabel ?? (phase === 'done' ? '다시 해 보기' : '올리기')}</button>
      </div>
      <p className="sr-only" aria-live="polite">{live}</p>
    </div>
  );
}

/** 유틸픽 데모와 같은 화면: 올리기 → 0.6초 "확인 중…" → 불규칙하게 100%까지, 취소하면 처음으로. */
export default function UploadProgressDemo() {
  const [phase, setPhase] = useState<UploadPhase>('idle');
  const [progress, setProgress] = useState(0);
  const [startLabel, setStartLabel] = useState('올리기');
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  function step(current: number) {
    const next = Math.min(100, current + 4 + Math.random() * 14);
    setProgress(next);
    if (next < 100) {
      timer.current = setTimeout(() => step(next), 220 + Math.random() * 260);
      return;
    }
    setPhase('done');
    setStartLabel('다시 해 보기');
  }
  function start() {
    clearTimeout(timer.current);
    setProgress(0);
    setPhase('checking');
    timer.current = setTimeout(() => {
      setPhase('uploading');
      step(0);
    }, 600);
  }
  function cancel() {
    clearTimeout(timer.current);
    setProgress(0);
    setPhase('canceled');
    setStartLabel('올리기');
  }

  return (
    <UploadProgress
      fileName="2027 사업계획서.pdf"
      ext="PDF"
      totalMB={4.2}
      phase={phase}
      progress={progress}
      startLabel={startLabel}
      onStart={start}
      onCancel={cancel}
    />
  );
}
