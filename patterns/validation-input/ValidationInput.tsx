// 검증 메시지 입력칸 — 이메일 형식을 처음에는 칸을 벗어날 때, 그다음부터는 수정할 때마다 확인해요.
// 쓰는 법: <ValidationInput name="email" label="받는 사람" hint="공유할 이메일을 적어 주세요." />
// React + Tailwind v4 · MIT · 유틸픽 디자인픽 https://utilpick.com/motion/ui/validation-input
'use client';

import { useId, useState } from 'react';

export type ValidationInputProps = {
  name?: string;
  label?: string;
  hint?: string;
};

export function ValidationInput({ name, label = '이메일 주소', hint = '링크를 받을 주소를 입력해 주세요.' }: ValidationInputProps) {
  const id = useId();
  const [status, setStatus] = useState<'idle' | 'empty' | 'invalid' | 'valid'>('idle');
  const invalid = status === 'empty' || status === 'invalid';

  function check(input: HTMLInputElement) {
    const { valueMissing, valid } = input.validity;
    setStatus(valueMissing ? 'empty' : valid ? 'valid' : 'invalid');
  }

  return (
    <div className="grid w-full max-w-[320px] min-w-0 gap-2">
      <label htmlFor={id} className="text-[14px] leading-[1.5] font-semibold">{label}</label>
      <input
        id={id}
        name={name}
        type="email"
        required
        autoComplete="email"
        placeholder="name@example.com"
        aria-describedby={id + '-hint'}
        aria-invalid={status === 'idle' ? undefined : invalid}
        onBlur={event => check(event.currentTarget)}
        onInvalid={event => check(event.currentTarget)}
        onKeyDown={event => {
          if (event.key === 'Enter' && !event.nativeEvent.isComposing) check(event.currentTarget);
        }}
        onChange={event => {
          if (status !== 'idle') check(event.currentTarget);
        }}
        className={`h-11 w-full min-w-0 rounded-xl border bg-white px-3 text-[16px] leading-[1.5] placeholder:text-[#6b6b76] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0485f7] dark:bg-[#1b1b20] dark:placeholder:text-[#a1a1aa] ${
          invalid ? 'border-[#e5484d] dark:border-[#f2555a]' : status === 'valid' ? 'border-[#12a150] dark:border-[#17c964]' : 'border-[#6b6b76] dark:border-[#a1a1aa]'
        }`}
      />
      <span
        id={id + '-hint'}
        aria-live="polite"
        className={`text-[13px] leading-[1.5] ${
          invalid ? 'text-[#b4232a] dark:text-[#ff8a8e]' : status === 'valid' ? 'text-[#0e7a3d] dark:text-[#5fe39a]' : 'text-[#6b6b76] dark:text-[#a1a1aa]'
        }`}
      >
        {status === 'idle' ? hint : status === 'empty' ? '이메일 주소를 입력해 주세요.' : status === 'valid' ? '이메일 형식이 맞아요.' : '@ 앞뒤의 주소를 확인해 주세요.'}
      </span>
    </div>
  );
}

export default function ValidationInputDemo() {
  return <ValidationInput />;
}
