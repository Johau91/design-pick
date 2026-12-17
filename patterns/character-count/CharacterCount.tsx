// 글자 수 세기 입력. 공백을 포함하고, 조합된 이모지는 눈에 보이는 한 글자로 세요.
// 사용 예시 <CharacterCount label="소개" limit={20} value={text} onChange={setText} />
// React + Tailwind v4 · MIT · https://utilpick.com/motion/ui/character-count
'use client';

import { useEffect, useId, useRef, useState } from 'react';

const segments = typeof Intl.Segmenter === 'function' ? new Intl.Segmenter('ko', { granularity: 'grapheme' }) : null;

export type CharacterCountProps = {
  label: string;
  limit: number;
  value: string;
  onChange: (text: string) => void;
  placeholder?: string;
  name?: string;
};

export function CharacterCount({ label, limit, value, onChange, placeholder, name }: CharacterCountProps) {
  const id = useId();
  const field = useRef<HTMLTextAreaElement>(null);
  const length = segments ? Array.from(segments.segment(value)).length : Array.from(value).length;
  const over = length > limit;
  const error = over ? `${length - limit}자 줄여 주세요` : '';
  const [announcement, setAnnouncement] = useState('');

  useEffect(() => {
    field.current?.setCustomValidity(error);
  }, [error]);

  useEffect(() => {
    setAnnouncement(previous => over ? '글자 수를 초과했어요' : previous ? '한도 안에 들어왔어요' : '');
  }, [over]);

  return (
    <div className="grid w-[min(320px,100%)] min-w-0 gap-2 text-[#18181b] dark:text-[#fafafa]">
      <label htmlFor={id} className="text-[14px] leading-[1.5] font-semibold">{label}</label>
      <textarea
        ref={field}
        id={id}
        name={name}
        value={value}
        onChange={event => onChange(event.currentTarget.value)}
        placeholder={placeholder}
        aria-invalid={over}
        aria-describedby={`${id}-details`}
        className={`h-[104px] w-full min-w-0 resize-y rounded-xl border bg-white p-3 text-[16px] leading-[1.5] break-normal placeholder:text-[#6b6b76] placeholder:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0485f7] dark:bg-[#1b1b20] dark:placeholder:text-[#a1a1aa] ${over ? 'border-[#e5484d] dark:border-[#f2555a]' : 'border-[#6b6b76] dark:border-[#a1a1aa]'}`}
      />
      <div
        id={`${id}-details`}
        className={`flex justify-between gap-2 text-[13px] leading-[1.5] tabular-nums ${over ? 'text-[#b4232a] dark:text-[#ff8a8e]' : 'text-[#6b6b76] dark:text-[#a1a1aa]'}`}
      >
        <span>{error || (segments ? '공백 포함' : '공백 포함 · 일부 이모지는 여러 자')}</span>
        <span>{length} / {limit}자</span>
      </div>
      <span className="sr-only" role="status">{announcement}</span>
    </div>
  );
}

export default function CharacterCountDemo() {
  const [text, setText] = useState('');
  return (
    <CharacterCount
      label="도구 모음 소개"
      limit={20}
      value={text}
      onChange={setText}
      placeholder="어떤 도구를 모았나요?"
    />
  );
}
