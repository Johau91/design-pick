import { StrictMode, useState, type ComponentType } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import ToastDemo from '../patterns/toast/Toast';
import SnackbarUndoDemo from '../patterns/snackbar-undo/SnackbarUndo';
import ConfirmDialogDemo from '../patterns/confirm-dialog/ConfirmDialog';
import InlineAlertDemo from '../patterns/inline-alert/InlineAlert';
import TooltipDemo from '../patterns/tooltip/Tooltip';
import NotificationBadgeDemo from '../patterns/notification-badge/NotificationBadge';
import SkeletonLoadingDemo from '../patterns/skeleton-loading/SkeletonLoading';
import UploadProgressDemo from '../patterns/upload-progress/UploadProgress';
import EmptyStateDemo from '../patterns/empty-state/EmptyState';
import CopyFeedbackDemo from '../patterns/copy-feedback/CopyFeedback';
import ValidationInputDemo from '../patterns/validation-input/ValidationInput';
import PasswordToggleDemo from '../patterns/password-toggle/PasswordToggle';
import SearchAutocompleteDemo from '../patterns/search-autocomplete/SearchAutocomplete';
import VerificationCodeDemo from '../patterns/verification-code/VerificationCode';
import CharacterCountDemo from '../patterns/character-count/CharacterCount';
import ToggleSwitchDemo from '../patterns/toggle-switch/ToggleSwitch';

type Demo = { id: string; title: string; height: number; Component: ComponentType };

// height 는 유틸픽 데모 틀 높이(demoHeight)와 같아요.
const demos: Demo[] = [
  { id: 'toast', title: '토스트 알림', height: 360, Component: ToastDemo },
  { id: 'snackbar-undo', title: '실행 취소 스낵바', height: 340, Component: SnackbarUndoDemo },
  { id: 'confirm-dialog', title: '확인 대화상자', height: 360, Component: ConfirmDialogDemo },
  { id: 'inline-alert', title: '인라인 알림', height: 420, Component: InlineAlertDemo },
  { id: 'tooltip', title: '툴팁', height: 300, Component: TooltipDemo },
  { id: 'notification-badge', title: '알림 배지', height: 260, Component: NotificationBadgeDemo },
  { id: 'skeleton-loading', title: '스켈레톤 로딩', height: 440, Component: SkeletonLoadingDemo },
  { id: 'upload-progress', title: '진행 표시줄', height: 320, Component: UploadProgressDemo },
  { id: 'empty-state', title: '빈 화면 안내', height: 400, Component: EmptyStateDemo },
  { id: 'copy-feedback', title: '복사 완료 표시', height: 240, Component: CopyFeedbackDemo },
  { id: 'validation-input', title: '검증 메시지 입력칸', height: 260, Component: ValidationInputDemo },
  { id: 'password-toggle', title: '비밀번호 보기', height: 260, Component: PasswordToggleDemo },
  { id: 'search-autocomplete', title: '검색 자동완성', height: 360, Component: SearchAutocompleteDemo },
  { id: 'verification-code', title: '인증번호 입력', height: 260, Component: VerificationCodeDemo },
  { id: 'character-count', title: '글자 수 세기 입력', height: 300, Component: CharacterCountDemo },
  { id: 'toggle-switch', title: '토글 스위치', height: 240, Component: ToggleSwitchDemo },
];

const params = new URLSearchParams(location.search);
const only = demos.find((demo) => demo.id === params.get('only'));
const initialDark = params.has('theme') ? params.get('theme') === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;

// 유틸픽 데모의 <body> 와 같은 틀: 가운데 정렬, 24px 여백, 바탕색.
const frame = 'grid place-items-center p-6 bg-[#f7f7f8] text-[#18181b] dark:bg-[#0e0e11] dark:text-[#fafafa]';

function setTheme(dark: boolean) {
  document.documentElement.classList.toggle('dark', dark);
}
setTheme(initialDark);

function App() {
  const [dark, setDark] = useState(initialDark);
  const toggle = () => { setTheme(!dark); setDark(!dark); };

  if (only) {
    return (
      <main className={`${frame} min-h-dvh`}>
        <only.Component />
      </main>
    );
  }

  return (
    <div className="min-h-dvh bg-[#ececef] px-4 py-6 text-[#18181b] dark:bg-[#09090b] dark:text-[#fafafa]">
      <header className="mx-auto mb-6 flex max-w-[1200px] flex-wrap items-center justify-between gap-3">
        <h1 className="text-[20px] font-bold">디자인픽 · React + Tailwind</h1>
        <button
          type="button"
          onClick={toggle}
          className="h-9 cursor-pointer rounded-full bg-white px-4 text-[14px] font-semibold shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0485f7] dark:bg-[#1b1b20]"
        >
          {dark ? '밝은 화면' : '어두운 화면'}
        </button>
      </header>
      <div className="mx-auto grid max-w-[1200px] gap-4 [grid-template-columns:repeat(auto-fill,minmax(min(100%,460px),1fr))]">
        {demos.map(({ id, title, height, Component }) => (
          <section key={id} className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm dark:bg-[#151518]">
            <header className="flex items-center justify-between px-4 py-2.5 text-[13px]">
              <span className="font-semibold">{title}</span>
              <a className="text-[#0485f7] hover:underline" href={`?only=${id}${dark ? '&theme=dark' : ''}`}>{id} ↗</a>
            </header>
            {/* transform 을 주면 position:fixed 인 토스트·스낵바가 이 카드 안에 머물러요. */}
            <div className={`${frame} relative flex-1 transform-gpu overflow-hidden`} style={{ minHeight: height }}>
              <Component />
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
