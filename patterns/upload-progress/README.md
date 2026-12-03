# 진행 표시줄 (Progress bar)

![진행 표시줄 미리보기](../../previews/upload-progress.gif)

> 파일 올리기처럼 시간이 걸리는 일이 얼마나 됐는지 막대와 숫자로 보여 줘요. 처음 준비 단계는 흐르는 막대로, 양을 알게 되면 차오르는 막대로 바꿔요.

- 묶음: 알림·피드백
- 데모: https://utilpick.com/motion/ui/upload-progress

## 이럴 때 써요

- 업로드·다운로드·변환처럼 몇 초 이상 걸리는 일
- 얼마나 남았는지 계산할 수 있는 일
- 중간에 취소할 수 있어야 하는 일

## 이럴 땐 다른 걸 써요

- 얼마나 걸릴지 전혀 모르면 → 흐르는 막대만 또는 스피너
- 모양이 정해진 화면을 불러오면 → 스켈레톤 로딩
- 1초 안에 끝나면 → 끝난 결과만 보여 주기

## 무엇으로 이루어지나

- 파일 이름과 크기
- 상태 글("확인 중…", "37%", "다 올렸어요")
- 막대 바탕과 차오르는 막대
- 취소 단추

## 잘 만드는 요령

1. 막대는 width 를 바꾸지 말고 scaleX 로 늘려요. 휴대폰에서도 끊기지 않아요.
2. 아직 양을 모르는 준비 단계는 짧은 막대가 좌우로 흐르게(indeterminate) 하고, 숫자를 알게 되는 순간 차오르는 막대로 바꿔요.
3. role="progressbar" 와 aria-valuenow 를 달고, 화면 읽기 알림은 시작·끝 같은 큰 변화 때만 보내요. 1% 마다 읽어 주면 시끄러워요.
4. 다 끝나면 막대 색을 초록으로 바꾸고 "다 올렸어요" 처럼 결과를 글로도 적어요. 색만 바뀌면 놓쳐요.

## React + Tailwind 컴포넌트

[`UploadProgress.tsx`](./UploadProgress.tsx) — 파일 하나를 복사해 React + Tailwind CSS v4 프로젝트에 넣으면 바로 써요. 의존성은 react 뿐이에요.

## AI 에게 시키는 프롬프트

Claude Code·Cursor·ChatGPT 에 붙여 넣으세요. 본문은 같고 끝의 조건만 다릅니다.

### 내 프로젝트

Claude Code·Cursor 처럼 내 프로젝트를 여는 AI 에 붙여 넣으면, 프로젝트가 쓰는 방식(React·Vue, Tailwind 등)과 색·글꼴에 맞춰 넣어 줘요.

```text
파일 올리기 카드를 만들어 줘. 위에 "PDF" 꼬리표, 파일 이름 "2027 사업계획서.pdf", 크기와 상태 글. 아래에 둥근 진행 막대(높이 8px)와 "올리기"·"취소" 단추. 올리기를 누르면 0.6초 동안 "확인 중…" 과 함께 짧은 막대가 좌우로 흐르고, 그다음 0%에서 100%까지 불규칙하게 차올라(막대는 scaleX, transition 300ms cubic-bezier(.32,.72,0,1)). 상태 글에 "37% · 1.6MB / 4.2MB" 처럼 보여 주고, 끝나면 막대가 초록으로 바뀌며 "다 올렸어요". 취소하면 처음으로. role="progressbar" 와 aria-valuenow 를 쓰고 시작·완료·취소만 aria-live 로 알려 줘. 조건: 지금 열려 있는 내 프로젝트에 넣어 줘. 먼저 프로젝트가 쓰는 프레임워크, 스타일 방식(Tailwind·CSS 모듈 등), 색·글꼴·모서리 같은 디자인 값, 이미 있는 컴포넌트를 살펴보고 그 방식 그대로 새 컴포넌트를 만들어. 비슷한 컴포넌트가 이미 있으면 새로 만들지 말고 그걸 고쳐. 새 라이브러리는 설치하지 마. 움직임은 transform·opacity 만 쓰고, prefers-reduced-motion 이 켜져 있으면 움직임을 끄고 결과만 보여 줘. 밝은 화면과 어두운 화면 둘 다 맞추고, 폰 폭 320px 에서도 깨지지 않게. 키보드로도 쓸 수 있게 하고 포커스 링이 보이게 해 줘. 다 만들면 어느 파일을 바꿨고 어디서 확인하면 되는지 알려 줘. 참고 구현(데모 원본 코드·요령): https://utilpick.com/design-pick/upload-progress.md — 웹을 읽을 수 있으면 열어서 크기·시간·곡선 값을 맞춰.
```

### React + Tailwind

React 와 Tailwind CSS 를 쓰는 프로젝트에 넣을 컴포넌트 한 파일(.tsx)로 받아요.

```text
파일 올리기 카드를 만들어 줘. 위에 "PDF" 꼬리표, 파일 이름 "2027 사업계획서.pdf", 크기와 상태 글. 아래에 둥근 진행 막대(높이 8px)와 "올리기"·"취소" 단추. 올리기를 누르면 0.6초 동안 "확인 중…" 과 함께 짧은 막대가 좌우로 흐르고, 그다음 0%에서 100%까지 불규칙하게 차올라(막대는 scaleX, transition 300ms cubic-bezier(.32,.72,0,1)). 상태 글에 "37% · 1.6MB / 4.2MB" 처럼 보여 주고, 끝나면 막대가 초록으로 바뀌며 "다 올렸어요". 취소하면 처음으로. role="progressbar" 와 aria-valuenow 를 쓰고 시작·완료·취소만 aria-live 로 알려 줘. 조건: React + TypeScript 함수 컴포넌트 한 파일(.tsx)로 만들고, 스타일은 Tailwind CSS 클래스로만 써. 외부 UI·애니메이션 라이브러리는 쓰지 말고 상태는 useState·useEffect 로 다뤄. 움직임은 transform·opacity 만 쓰고, motion-reduce: 클래스로 prefers-reduced-motion 일 때 움직임을 꺼. 어두운 화면은 dark: 클래스로 맞추고, 폰 폭 320px 에서도 깨지지 않게. 키보드로도 쓸 수 있게 하고 focus-visible 링이 보이게 해 줘. 강조색은 파랑(#0485F7). 컴포넌트를 쓰는 예시(App.tsx)도 함께 보여 줘. 참고 구현(데모 원본 코드·요령): https://utilpick.com/design-pick/upload-progress.md — 웹을 읽을 수 있으면 열어서 크기·시간·곡선 값을 맞춰.
```

### Next.js

Next.js(App Router) 프로젝트의 components 폴더에 넣을 클라이언트 컴포넌트로 받아요.

```text
파일 올리기 카드를 만들어 줘. 위에 "PDF" 꼬리표, 파일 이름 "2027 사업계획서.pdf", 크기와 상태 글. 아래에 둥근 진행 막대(높이 8px)와 "올리기"·"취소" 단추. 올리기를 누르면 0.6초 동안 "확인 중…" 과 함께 짧은 막대가 좌우로 흐르고, 그다음 0%에서 100%까지 불규칙하게 차올라(막대는 scaleX, transition 300ms cubic-bezier(.32,.72,0,1)). 상태 글에 "37% · 1.6MB / 4.2MB" 처럼 보여 주고, 끝나면 막대가 초록으로 바뀌며 "다 올렸어요". 취소하면 처음으로. role="progressbar" 와 aria-valuenow 를 쓰고 시작·완료·취소만 aria-live 로 알려 줘. 조건: Next.js(App Router) 프로젝트에 넣을 거야. components/ 폴더에 둘 TypeScript 컴포넌트로 만들고 맨 위에 "use client" 를 붙여. 스타일은 Tailwind CSS 클래스로 쓰고, 외부 UI·애니메이션 라이브러리는 쓰지 마. 움직임은 transform·opacity 만 쓰고, motion-reduce: 클래스로 prefers-reduced-motion 일 때 움직임을 꺼. 어두운 화면은 dark: 클래스로 맞추고, 폰 폭 320px 에서도 깨지지 않게. 키보드로도 쓸 수 있게 하고 focus-visible 링이 보이게 해 줘. 강조색은 파랑(#0485F7). app/page.tsx 에서 쓰는 예시도 함께 보여 줘. 참고 구현(데모 원본 코드·요령): https://utilpick.com/design-pick/upload-progress.md — 웹을 읽을 수 있으면 열어서 크기·시간·곡선 값을 맞춰.
```

## 참고 구현 (데모 원본 HTML)

[`reference.html`](./reference.html) — 데모를 돌리는 코드 그대로예요. 브라우저로 열면 바로 움직여요.
