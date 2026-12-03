// 인라인 알림 — 내용 사이에 자리를 차지하고 머무르는 알림 상자(정보·주의·위험·성공).
// 쓰는 법: <InlineAlert tone="danger" title="파일을 올리지 못했어요" description="인터넷 연결을 확인하고…"
//            action={<button>다시 시도</button>} onClose={() => setShown(false)} />
// 상태 색은 아이콘 뒤 옅은 원에만 쓰고, 아이콘 모양도 tone 마다 달라요. onClose 를 주면 닫기 단추가 생기고
// 누르면 150ms 로 흐려진 뒤 onClose 를 불러요. live 를 켜면 본문이 aria-live="polite" 로 읽혀요.
// React 18/19 + Tailwind v4 유틸리티만, 어두운 화면은 dark:(class·미디어 방식 둘 다 됨).
// MIT · 유틸픽 디자인픽 https://utilpick.com/motion/ui/inline-alert
'use client';

import { useState, type ReactNode } from 'react';

const ring = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0485f7]';

export type AlertTone = 'info' | 'warning' | 'danger' | 'success';

const toneClass: Record<AlertTone, string> = {
  info: 'bg-[#0485f7]/14 text-[#0485f7] dark:bg-[#0485f7]/20',
  warning: 'bg-[#f5a524]/18 text-[#e8930c] dark:bg-[#f5a524]/16 dark:text-[#f5a524]',
  danger: 'bg-[#e5484d]/14 text-[#e5484d] dark:bg-[#f2555a]/16 dark:text-[#f2555a]',
  success: 'bg-[#12a150]/14 text-[#12a150] dark:bg-[#17c964]/16 dark:text-[#17c964]',
};

function Icon({ tone }: { tone: AlertTone }) {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {tone === 'info' && <><circle cx="12" cy="12" r="9" /><path d="M12 11v5M12 8h.01" /></>}
      {tone === 'warning' && <><path d="M12 3.5 2.8 19.5h18.4z" /><path d="M12 10v4M12 17h.01" /></>}
      {tone === 'danger' && <><circle cx="12" cy="12" r="9" /><path d="M12 7.5v5M12 16h.01" /></>}
      {tone === 'success' && <path d="M5 12.5l4.5 4.5L19 7.5" />}
    </svg>
  );
}

export type InlineAlertProps = {
  tone?: AlertTone;
  title: ReactNode;
  description?: ReactNode;
  /** 해결 단추 자리(다시 시도 등). retryButtonClass 를 쓰면 데모와 같은 모양이에요. */
  action?: ReactNode;
  /** 주면 닫기 단추가 생겨요. 흐려지는 움직임(150ms)이 끝난 뒤 불려요. */
  onClose?: () => void;
  closeLabel?: string;
  /** 본문을 aria-live="polite" 로(상태가 같은 자리에서 바뀌는 알림). */
  live?: boolean;
};

export function InlineAlert({ tone = 'info', title, description, action, onClose, closeLabel = '알림 닫기', live }: InlineAlertProps) {
  const [gone, setGone] = useState(false);
  return (
    <div
      className={`flex items-start gap-3 rounded-[20px] bg-white py-3 pr-2 pl-3.5 text-[#18181b] break-keep shadow-[0_2px_4px_rgba(0,0,0,.04),0_1px_2px_rgba(0,0,0,.06),0_0_1px_rgba(0,0,0,.06)] transition-[opacity,scale] duration-150 ease-[ease-out] motion-reduce:transition-none dark:bg-[#1b1b20] dark:text-[#fafafa] dark:shadow-[inset_0_0_0_1px_rgba(255,255,255,.06)] ${gone ? 'scale-[.98] opacity-0' : ''}`}
    >
      <span className={`grid size-[30px] flex-none place-items-center rounded-full ${toneClass[tone]}`}>
        <Icon tone={tone} />
      </span>
      <div className="min-w-0 flex-1 pt-1" aria-live={live ? 'polite' : undefined}>
        <strong className="block text-[14px] font-bold">{title}</strong>
        {description && <p className="mt-0.5 text-[13.5px] leading-[1.55] text-[#6b6b76] dark:text-[#a1a1aa]">{description}</p>}
        {action}
      </div>
      {onClose && (
        <button
          type="button"
          aria-label={closeLabel}
          onClick={() => { setGone(true); setTimeout(onClose, 150); }}
          className={`grid size-7 flex-none cursor-pointer place-items-center rounded-full border-0 bg-transparent text-[#6b6b76] hover:bg-[#f0f0f2] dark:text-[#a1a1aa] dark:hover:bg-[#25252b] ${ring}`}
        >
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
      )}
    </div>
  );
}

/** 알림 안 작은 해결 단추 모양. */
export const retryButtonClass = `mt-2.5 inline-flex h-8 cursor-pointer items-center justify-center gap-2 rounded-full border-0 bg-[#f0f0f2] px-3 text-[13px] font-semibold text-[#18181b] [transition:scale_.25s_ease,background-color_.1s_ease-out] hover:bg-[#e6e6ea] active:scale-[.97] motion-reduce:transition-none dark:bg-[#25252b] dark:text-[#fafafa] dark:hover:bg-[#303037] ${ring}`;

type Upload = 'failed' | 'retrying' | 'done';

/** 유틸픽 데모와 같은 화면: 정보·주의·위험 3개, 위험은 "다시 시도" → 올리는 중(1.2초) → 성공. */
export default function InlineAlertDemo() {
  const [shown, setShown] = useState({ info: true, warning: true, upload: true });
  const [upload, setUpload] = useState<Upload>('failed');
  const hide = (key: keyof typeof shown) => () => setShown((value) => ({ ...value, [key]: false }));

  function retry() {
    setUpload('retrying');
    setTimeout(() => setUpload('done'), 1200);
  }

  return (
    <div className="grid w-[min(440px,100%)] gap-3">
      {shown.info && <InlineAlert tone="info" title="즐겨찾기를 폴더로 묶을 수 있어요" description="별을 누른 도구를 길게 눌러 폴더로 옮겨 보세요." onClose={hide('info')} />}
      {shown.warning && <InlineAlert tone="warning" title="저장 공간이 90% 찼어요" description="오래된 파일을 지우면 계속 저장할 수 있어요." onClose={hide('warning')} />}
      {shown.upload && (
        <InlineAlert
          live
          onClose={hide('upload')}
          {...(upload === 'failed'
            ? { tone: 'danger', title: '파일을 올리지 못했어요', description: '인터넷 연결을 확인하고 다시 시도해 주세요.', action: <button type="button" className={retryButtonClass} onClick={retry}>다시 시도</button> }
            : upload === 'retrying'
              ? { tone: 'info', title: '다시 올리는 중…', description: '잠깐만 기다려 주세요.' }
              : { tone: 'success', title: '올렸어요', description: '여행 사진.zip 이 내 보관함에 들어갔어요.' })}
        />
      )}
    </div>
  );
}
