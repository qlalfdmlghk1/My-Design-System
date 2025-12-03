# My Design System

React 기반의 재사용 가능한 UI 컴포넌트 라이브러리입니다.

## 특징

- 🎨 현대적이고 일관성 있는 디자인 시스템
- 📦 TypeScript로 작성된 타입 안전성
- ⚡️ Vite 기반의 빠른 빌드
- 📖 Storybook을 통한 컴포넌트 문서화
- 🎭 Vitest와 Playwright를 활용한 테스트
- ♿️ 접근성(a11y) 지원
- 🎯 Tree-shaking 지원으로 최적화된 번들 크기

## 설치

```bash
npm install @qlalfdmlghk1/my-design-system
```

## 사용법

### 기본 사용

```tsx
import { Button, Chip, Toast, ToastProvider } from "@qlalfdmlghk1/my-design-system";
import "@qlalfdmlghk1/my-design-system/styles";

function App() {
  return (
    <ToastProvider>
      <Button variant="primary" size="medium">
        Click me
      </Button>
      <Chip label="New" variant="filled" />
    </ToastProvider>
  );
}
```

### Toast 사용

```tsx
import { useToast, ToastProvider } from "@qlalfdmlghk1/my-design-system";

function MyComponent() {
  const { addToast } = useToast();

  const handleClick = () => {
    addToast({
      message: "Success!",
      type: "success",
      duration: 3000,
    });
  };

  return <button onClick={handleClick}>Show Toast</button>;
}

// App 최상위에서 Provider로 감싸기
function App() {
  return (
    <ToastProvider>
      <MyComponent />
    </ToastProvider>
  );
}
```

## 컴포넌트

### Button

다양한 스타일과 크기를 지원하는 버튼 컴포넌트

**Props:**

- `variant`: `'primary' | 'secondary' | 'outline'`
- `size`: `'small' | 'medium' | 'large'`
- `disabled`: `boolean`

### Chip

태그나 라벨을 표시하기 위한 칩 컴포넌트

**Props:**

- `label`: `string`
- `variant`: `'filled' | 'outlined'`
- `type`: `'default' | 'success' | 'warning' | 'error'`
- `shape`: `'rounded' | 'square'`
- `size`: `'small' | 'medium' | 'large'`
- `onDelete`: `() => void` (optional)

### Toast

알림 메시지를 표시하는 토스트 컴포넌트

**Context API:**

- `useToast()`: 토스트를 제어하기 위한 hook
  - `addToast(config)`: 새로운 토스트 추가
  - `removeToast(id)`: 특정 토스트 제거
  - `clearToasts()`: 모든 토스트 제거

**Toast Config:**

- `message`: `string`
- `type`: `'info' | 'success' | 'warning' | 'error'`
- `duration`: `number` (ms)
- `position`: `'top-left' | 'top-center' | 'top-right' | 'bottom-left' | 'bottom-center' | 'bottom-right'`

## 개발

### 로컬 개발 환경 설정

```bash
# 의존성 설치
npm install

# 개발 서버 실행
npm run dev

# Storybook 실행
npm run storybook

# 빌드
npm run build

# 테스트 실행
npm run test
```

### 프로젝트 구조

```
src/
├── components/          # UI 컴포넌트
│   ├── Button/
│   ├── Chip/
│   ├── Input/
│   ├── Select/
│   ├── Textarea/
│   └── Toast/
├── shared/             # 공유 리소스
│   ├── constants/      # 상수
│   ├── contexts/       # React Context
│   └── types/          # TypeScript 타입
└── styles/             # 전역 스타일
    ├── _variables.scss # SCSS 변수
    └── tokens.css      # CSS 디자인 토큰
```

## 스크립트

- `npm run dev`: Vite 개발 서버 실행
- `npm run build`: 프로덕션 빌드
- `npm run preview`: 빌드 결과 미리보기
- `npm run lint`: ESLint 실행
- `npm run storybook`: Storybook 개발 서버 실행 (포트 6006)
- `npm run build-storybook`: Storybook 정적 빌드

## 기술 스택

- **Framework**: React 19
- **Language**: TypeScript
- **Build Tool**: Vite
- **Styling**: SCSS with CSS Modules
- **Documentation**: Storybook 10
- **Testing**: Vitest + Playwright
- **Linting**: ESLint
