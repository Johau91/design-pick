# 알림 배지 (Notification badge)

![알림 배지 미리보기](../../previews/notification-badge.gif)

> 종 아이콘 모서리에 읽지 않은 알림 수를 빨간 동그라미로 보여 줘요. 숫자가 바뀔 때 살짝 튀어서 새 소식이 왔다는 걸 눈치채게 해요.

- 묶음: 알림·피드백
- 데모: https://utilpick.com/motion/ui/notification-badge

## 이럴 때 써요

- 읽지 않은 알림·메시지 수를 알릴 때
- 장바구니에 담긴 개수처럼 계속 바뀌는 숫자를 보여 줄 때
- 새 기능 메뉴에 점 하나로 "새것" 표시를 할 때

## 이럴 땐 다른 걸 써요

- 내용까지 알려야 하면 → 토스트나 인라인 알림
- 수가 늘 많아서 의미가 없으면 → 배지 대신 점 하나만

## 무엇으로 이루어지나

- 기준 아이콘 단추
- 빨간 동그라미(바탕색 테두리 2px 로 아이콘과 분리)
- 숫자(99를 넘으면 "99+")
- 화면 읽기용 이름("알림 3개")

## 잘 만드는 요령

1. 배지 둘레에 바탕색 테두리를 2px 두르면 아이콘 위에 겹쳐도 또렷하게 떨어져 보여요.
2. 숫자가 늘 때만 짧게(300ms) 튀게 하고, 0 이 되면 작아지며 사라지게 해요. 계속 깜빡이는 배지는 불안을 만들어요.
3. 배지 숫자는 그림일 뿐이라, 단추 이름(aria-label)에 "알림 3개"처럼 수를 넣어야 화면 읽기 프로그램이 읽어요.
4. 두 자리부터는 동그라미가 옆으로 늘어나게(min-width + 좌우 여백) 만들어야 숫자가 잘리지 않아요.

## React + Tailwind 컴포넌트

[`NotificationBadge.tsx`](./NotificationBadge.tsx) — 파일 하나를 복사해 React + Tailwind CSS v4 프로젝트에 넣으면 바로 써요. 의존성은 react 뿐이에요.

## AI 에게 시키는 프롬프트

Claude Code·Cursor·ChatGPT 에 붙여 넣으세요. 본문은 같고 끝의 조건만 다릅니다.

### 내 프로젝트

Claude Code·Cursor 처럼 내 프로젝트를 여는 AI 에 붙여 넣으면, 프로젝트가 쓰는 방식(React·Vue, Tailwind 등)과 색·글꼴에 맞춰 넣어 줘요.

```text
흰 동그란 종 아이콘 단추 오른쪽 위에 빨간 알림 배지를 만들어 줘. 배지는 높이 18px, 최소 너비 18px 알약 모양이고 바탕색 2px 테두리로 아이콘과 떨어져 보여. 99를 넘으면 "99+". 옆에 "알림 하나 더", "한꺼번에 50개", "모두 읽음" 단추를 두고, 수가 늘면 배지가 scale .6→1 로 300ms 튀어 오르고(cubic-bezier(.34,1.56,.64,1)) 종이 좌우로 살짝 흔들려. 0 이 되면 배지가 작아지며 사라져. 종 단추의 aria-label 은 "알림 N개"로 바뀌고, 새 알림이 오면 화면에 안 보이는 aria-live 문장으로도 알려 줘. 조건: 지금 열려 있는 내 프로젝트에 넣어 줘. 먼저 프로젝트가 쓰는 프레임워크, 스타일 방식(Tailwind·CSS 모듈 등), 색·글꼴·모서리 같은 디자인 값, 이미 있는 컴포넌트를 살펴보고 그 방식 그대로 새 컴포넌트를 만들어. 비슷한 컴포넌트가 이미 있으면 새로 만들지 말고 그걸 고쳐. 새 라이브러리는 설치하지 마. 움직임은 transform·opacity 만 쓰고, prefers-reduced-motion 이 켜져 있으면 움직임을 끄고 결과만 보여 줘. 밝은 화면과 어두운 화면 둘 다 맞추고, 폰 폭 320px 에서도 깨지지 않게. 키보드로도 쓸 수 있게 하고 포커스 링이 보이게 해 줘. 다 만들면 어느 파일을 바꿨고 어디서 확인하면 되는지 알려 줘. 참고 구현(데모 원본 코드·요령): https://utilpick.com/design-pick/notification-badge.md — 웹을 읽을 수 있으면 열어서 크기·시간·곡선 값을 맞춰.
```

### React + Tailwind

React 와 Tailwind CSS 를 쓰는 프로젝트에 넣을 컴포넌트 한 파일(.tsx)로 받아요.

```text
흰 동그란 종 아이콘 단추 오른쪽 위에 빨간 알림 배지를 만들어 줘. 배지는 높이 18px, 최소 너비 18px 알약 모양이고 바탕색 2px 테두리로 아이콘과 떨어져 보여. 99를 넘으면 "99+". 옆에 "알림 하나 더", "한꺼번에 50개", "모두 읽음" 단추를 두고, 수가 늘면 배지가 scale .6→1 로 300ms 튀어 오르고(cubic-bezier(.34,1.56,.64,1)) 종이 좌우로 살짝 흔들려. 0 이 되면 배지가 작아지며 사라져. 종 단추의 aria-label 은 "알림 N개"로 바뀌고, 새 알림이 오면 화면에 안 보이는 aria-live 문장으로도 알려 줘. 조건: React + TypeScript 함수 컴포넌트 한 파일(.tsx)로 만들고, 스타일은 Tailwind CSS 클래스로만 써. 외부 UI·애니메이션 라이브러리는 쓰지 말고 상태는 useState·useEffect 로 다뤄. 움직임은 transform·opacity 만 쓰고, motion-reduce: 클래스로 prefers-reduced-motion 일 때 움직임을 꺼. 어두운 화면은 dark: 클래스로 맞추고, 폰 폭 320px 에서도 깨지지 않게. 키보드로도 쓸 수 있게 하고 focus-visible 링이 보이게 해 줘. 강조색은 파랑(#0485F7). 컴포넌트를 쓰는 예시(App.tsx)도 함께 보여 줘. 참고 구현(데모 원본 코드·요령): https://utilpick.com/design-pick/notification-badge.md — 웹을 읽을 수 있으면 열어서 크기·시간·곡선 값을 맞춰.
```

### Next.js

Next.js(App Router) 프로젝트의 components 폴더에 넣을 클라이언트 컴포넌트로 받아요.

```text
흰 동그란 종 아이콘 단추 오른쪽 위에 빨간 알림 배지를 만들어 줘. 배지는 높이 18px, 최소 너비 18px 알약 모양이고 바탕색 2px 테두리로 아이콘과 떨어져 보여. 99를 넘으면 "99+". 옆에 "알림 하나 더", "한꺼번에 50개", "모두 읽음" 단추를 두고, 수가 늘면 배지가 scale .6→1 로 300ms 튀어 오르고(cubic-bezier(.34,1.56,.64,1)) 종이 좌우로 살짝 흔들려. 0 이 되면 배지가 작아지며 사라져. 종 단추의 aria-label 은 "알림 N개"로 바뀌고, 새 알림이 오면 화면에 안 보이는 aria-live 문장으로도 알려 줘. 조건: Next.js(App Router) 프로젝트에 넣을 거야. components/ 폴더에 둘 TypeScript 컴포넌트로 만들고 맨 위에 "use client" 를 붙여. 스타일은 Tailwind CSS 클래스로 쓰고, 외부 UI·애니메이션 라이브러리는 쓰지 마. 움직임은 transform·opacity 만 쓰고, motion-reduce: 클래스로 prefers-reduced-motion 일 때 움직임을 꺼. 어두운 화면은 dark: 클래스로 맞추고, 폰 폭 320px 에서도 깨지지 않게. 키보드로도 쓸 수 있게 하고 focus-visible 링이 보이게 해 줘. 강조색은 파랑(#0485F7). app/page.tsx 에서 쓰는 예시도 함께 보여 줘. 참고 구현(데모 원본 코드·요령): https://utilpick.com/design-pick/notification-badge.md — 웹을 읽을 수 있으면 열어서 크기·시간·곡선 값을 맞춰.
```

## 참고 구현 (데모 원본 HTML)

[`reference.html`](./reference.html) — 데모를 돌리는 코드 그대로예요. 브라우저로 열면 바로 움직여요.
