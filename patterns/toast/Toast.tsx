// 토스트 알림 — 화면 아래 가운데에 잠깐 떴다가 저절로 사라지는 작은 알림.
// 쓰는 법: 앱 어딘가에 <Toaster /> 를 한 번 두고, 어디서든 toast({ title, description }) 를 부르면 돼요.
//   const { toast } = useToast();  toast({ title: '저장했어요', description: '메모를 보관함에 넣었어요.' });
// 최대 3개까지 위로 쌓이고(오래된 것부터 지움), 3초 뒤 250ms 동안 작아지며 사라져요. 묶음에는 aria-live="polite".
// React 18/19 + Tailwind v4 유틸리티만 씁니다. 어두운 화면은 dark: 변형(class 방식·미디어 방식 둘 다 됨).
// MIT · 유틸픽 디자인픽 https://utilpick.com/motion/ui/toast
'use client';

import { useState, useSyncExternalStore } from 'react';

export type ToastInput = { title: string; description?: string; /** 보여 줄 시간(ms). 기본 3000 */ duration?: number };
type ToastItem = ToastInput & { id: number; leaving: boolean };

const EXIT_MS = 250;
let items: ToastItem[] = [];
let nextId = 1;
const listeners = new Set<() => void>();

function emit(next: ToastItem[]) {
  items = next;
  listeners.forEach((listener) => listener());
}
function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => { listeners.delete(listener); };
}
const getSnapshot = () => items;

/** 토스트를 닫아요(작아지며 사라진 뒤 목록에서 빠짐). */
export function dismiss(id: number) {
  if (!items.some((item) => item.id === id && !item.leaving)) return;
  emit(items.map((item) => (item.id === id ? { ...item, leaving: true } : item)));
  setTimeout(() => emit(items.filter((item) => item.id !== id)), EXIT_MS);
}

/** 토스트를 띄우고 id 를 돌려줘요. 컴포넌트 밖에서도 부를 수 있어요. */
export function toast(input: ToastInput): number {
  const id = nextId++;
  emit([...items, { ...input, id, leaving: false }]);
  setTimeout(() => dismiss(id), input.duration ?? 3000);
  return id;
}

export function useToast() {
  return { toast, dismiss };
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="mt-px flex-none text-[#12a150] dark:text-[#17c964]">
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  );
}

const ENTER = '[transition:opacity_350ms_cubic-bezier(.32,.72,0,1),translate_350ms_cubic-bezier(.32,.72,0,1),scale_350ms_cubic-bezier(.32,.72,0,1)] starting:translate-y-full starting:opacity-0';
const LEAVE = '[transition:opacity_150ms_ease-out,translate_250ms_cubic-bezier(.32,.72,0,1),scale_250ms_cubic-bezier(.32,.72,0,1)] translate-y-2 scale-[.96] opacity-0';

/** 토스트가 쌓이는 자리. 앱에 한 번만 둬요. */
export function Toaster({ max = 3 }: { /** 한꺼번에 보이는 최대 개수 */ max?: number }) {
  const all = useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
  const visible = all.slice(-max);
  return (
    <div aria-live="polite" className="fixed bottom-4 left-1/2 z-50 flex w-[min(360px,calc(100vw-32px))] -translate-x-1/2 flex-col gap-2 break-keep">
      {visible.map((item) => (
        <div
          key={item.id}
          className={`flex items-start gap-2.5 rounded-[20px] bg-white px-4 py-3 text-[14px] font-semibold text-[#18181b] shadow-[0_2px_8px_rgba(0,0,0,.06),0_-6px_12px_rgba(0,0,0,.03),0_14px_28px_rgba(0,0,0,.08)] motion-reduce:transition-none dark:bg-[#1b1b20] dark:text-[#fafafa] dark:shadow-[inset_0_0_0_1px_rgba(255,255,255,.12),0_14px_28px_rgba(0,0,0,.45)] ${item.leaving ? LEAVE : ENTER}`}
        >
          <CheckIcon />
          <p className="m-0 flex-1">
            {item.title}
            {item.description && <small className="mt-0.5 block text-[13px] font-normal text-[#6b6b76] dark:text-[#a1a1aa]">{item.description}</small>}
          </p>
        </div>
      ))}
    </div>
  );
}

/** 유틸픽 데모와 같은 화면: "저장하기"를 누를 때마다 토스트가 하나씩 쌓여요. */
export default function ToastDemo() {
  const { toast } = useToast();
  const [count, setCount] = useState(0);
  return (
    <div className="mt-6 self-start">
      <button
        type="button"
        onClick={() => {
          const next = count + 1;
          setCount(next);
          toast({ title: '저장했어요', description: `메모 ${next}번을 내 보관함에 넣었어요.` });
        }}
        className="inline-flex h-10 cursor-pointer items-center justify-center gap-2 rounded-full border-0 bg-[#0485f7] px-4 text-[14px] font-semibold text-[#fcfcfc] [transition:scale_.25s_ease,background-color_.1s_ease-out] hover:bg-[#2b97f8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0485f7] active:scale-[.97] motion-reduce:transition-none"
      >
        저장하기
      </button>
      <Toaster />
    </div>
  );
}
