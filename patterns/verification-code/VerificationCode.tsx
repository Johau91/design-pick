// 인증번호 입력 — 0으로 시작해도 여섯 자리를 유지하고 공백·붙임표는 빼요.
// <VerificationCode name="code" onValueChange={setCode} /> · React + Tailwind v4
// 입력한 자릿수만 알려 줘요. 실제 인증 결과는 서버에서 확인하세요.
// MIT · 유틸픽 디자인픽 https://utilpick.com/motion/ui/verification-code
'use client';

import { useId, useState, type ChangeEvent } from 'react';

export type VerificationCodeProps = {
  name?: string;
  label?: string;
  hint?: string;
  onValueChange?: (code: string) => void;
};

function digits(text: string) {
  return text.replace(/[^0-9]/g, '').slice(0, 6);
}

export function VerificationCode({
  name, label = '인증번호 6자리', hint = '숫자 6자리를 입력하세요.', onValueChange,
}: VerificationCodeProps) {
  const id = useId();
  const [code, setCode] = useState('');
  const left = 6 - code.length;

  function change(event: ChangeEvent<HTMLInputElement>) {
    const field = event.currentTarget;
    const next = digits(field.value);
    if (next !== field.value) {
      const cursor = digits(field.value.slice(0, field.selectionStart ?? field.value.length)).length;
      field.value = next;
      field.setSelectionRange(cursor, cursor);
    }
    setCode(next);
    onValueChange?.(next);
  }

  return (
    <div className="grid w-[min(320px,100%)] min-w-0 gap-2 text-[14px] leading-[1.5] text-[#18181b] dark:text-[#fafafa]">
      <label htmlFor={id} className="font-semibold">{label}</label>
      <input
        id={id} name={name} type="text" inputMode="numeric" autoComplete="one-time-code" pattern="[0-9]{6}"
        aria-describedby={`${id}-progress`} placeholder="000000" value={code} onChange={change}
        className="h-11 w-full min-w-0 rounded-xl border border-[#6b6b76] bg-white pl-3 text-center text-[20px] font-semibold tracking-[12px] tabular-nums placeholder:text-[#6b6b76] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0485f7] dark:border-[#a1a1aa] dark:bg-[#1b1b20] dark:placeholder:text-[#a1a1aa]"
      />
      <span
        id={`${id}-progress`} role="status"
        className={`text-[13px] ${left ? 'text-[#6b6b76] dark:text-[#a1a1aa]' : 'text-[#1e63ae] dark:text-[#61a8fc]'}`}
      >
        {!code ? hint : left ? `${left}자리를 더 입력하세요.` : '6자리를 입력했어요.'}
      </span>
    </div>
  );
}

export default function VerificationCodeDemo() {
  return <VerificationCode hint="예시 번호 024-681을 붙여 넣어 보세요." />;
}
