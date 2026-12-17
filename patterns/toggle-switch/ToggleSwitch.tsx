// 토글 스위치. 설정 이름을 그대로 두고 켜짐 여부를 별도로 알려 줘요.
// 사용 예시 <ToggleSwitch label="줄 번호 표시" checked={showNumbers} onChange={setShowNumbers} />
// React + Tailwind v4 · MIT · https://utilpick.com/motion/ui/toggle-switch
'use client';

import { useState } from 'react';

export type ToggleSwitchProps = {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
};

export function ToggleSwitch({ label, checked, onChange }: ToggleSwitchProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className="flex w-full cursor-pointer items-center gap-2 rounded-xl border border-[#e4e4e7] bg-white px-4 py-3 text-[14px] leading-[1.5] font-semibold text-[#18181b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0485f7] dark:border-[#2e2e35] dark:bg-[#1b1b20] dark:text-[#fafafa]"
    >
      {label}
      <span aria-hidden="true" className="ml-auto text-[13px] font-normal text-[#6b6b76] dark:text-[#a1a1aa]">
        {checked ? '켬' : '끔'}
      </span>
      <span
        aria-hidden="true"
        className={`h-6 w-11 flex-none rounded-full p-[3px] ${checked ? 'bg-[#0485f7]' : 'bg-[#6b6b76] dark:bg-[#a1a1aa]'}`}
      >
        <span
          className={`block size-[18px] rounded-full bg-[#fcfcfc] transition-transform duration-200 ease-[cubic-bezier(.32,.72,0,1)] motion-reduce:transition-none ${checked ? 'translate-x-5' : 'translate-x-0'}`}
        />
      </span>
    </button>
  );
}

export default function ToggleSwitchDemo() {
  const [showNumbers, setShowNumbers] = useState(false);
  return (
    <div className="grid w-[min(320px,100%)] min-w-0 gap-2">
      <ToggleSwitch label="줄 번호 표시" checked={showNumbers} onChange={setShowNumbers} />
      <div className="rounded-xl bg-[#f0f0f2] px-4 py-3 text-[13px] leading-6 text-[#18181b] dark:bg-[#25252b] dark:text-[#fafafa]">
        {['이미지 크기 조절하기', '파일 용량 줄이기'].map((line, index) => (
          <div key={line}>
            {showNumbers && (
              <span aria-hidden="true" className="inline-block w-6 text-[#6b6b76] tabular-nums dark:text-[#a1a1aa]">{index + 1}</span>
            )}
            {line}
          </div>
        ))}
      </div>
    </div>
  );
}
