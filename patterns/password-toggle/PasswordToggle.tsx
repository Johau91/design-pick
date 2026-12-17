// 비밀번호 보기 — 한 입력칸의 표시 방식만 바꿔 철자를 확인해요.
// 쓰는 법: <PasswordToggle name="password" autoComplete="current-password" /> · 가입할 때는 new-password
// React + Tailwind v4 · MIT · 유틸픽 디자인픽 https://utilpick.com/motion/ui/password-toggle
'use client';

import { useId, useState } from 'react';

export type PasswordToggleProps = {
  name?: string;
  label?: string;
  hint?: string;
  placeholder?: string;
  autoComplete?: 'current-password' | 'new-password' | 'off';
};

export function PasswordToggle({ name, label = '비밀번호', hint, placeholder, autoComplete = 'current-password' }: PasswordToggleProps) {
  const id = useId();
  const [visible, setVisible] = useState(false);
  const action = visible ? '숨기기' : '보기';

  return (
    <div className="grid w-full max-w-[320px] min-w-0 gap-2">
      <label htmlFor={id} className="text-[14px] leading-[1.5] font-semibold">{label}</label>
      <div className="relative min-w-0">
        <input
          id={id}
          name={name}
          type={visible ? 'text' : 'password'}
          autoComplete={autoComplete}
          autoCapitalize="none"
          spellCheck={false}
          placeholder={placeholder}
          aria-describedby={hint ? id + '-hint' : undefined}
          className="block h-11 w-full min-w-0 rounded-xl border border-[#6b6b76] bg-white pr-[68px] pl-3 text-[16px] leading-[1.5] placeholder:text-[#6b6b76] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0485f7] dark:border-[#a1a1aa] dark:bg-[#1b1b20] dark:placeholder:text-[#a1a1aa] [&::-ms-reveal]:hidden"
        />
        <button
          type="button"
          aria-controls={id}
          aria-label={label + ' ' + action}
          onClick={() => setVisible(current => !current)}
          className="absolute top-0 right-0 h-11 w-16 cursor-pointer rounded-xl bg-transparent p-0 text-[14px] leading-[1.5] font-semibold text-[#1e63ae] focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-[#0485f7] dark:text-[#61a8fc]"
        >
          {action}
        </button>
      </div>
      {hint && <span id={id + '-hint'} className="text-[13px] leading-[1.5] text-[#6b6b76] dark:text-[#a1a1aa]">{hint}</span>}
    </div>
  );
}

export default function PasswordToggleDemo() {
  return <PasswordToggle autoComplete="off" placeholder="예시 비밀번호" hint="실제 비밀번호 대신 예시를 입력해 보세요." />;
}
