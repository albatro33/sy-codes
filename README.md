# My Monorepo 프로젝트

Turborepo 기반 모노리포 프로젝트입니다. React, Next.js, Node.js Express API를 포함하고 있습니다.

## 프로젝트 구조

```
sy-codes/
├── apps/
│   ├── docs/           # Next.js 문서 사이트
│   ├── web/            # Next.js 웹 애플리케이션
│   ├── react-app/      # React.js (Vite) 애플리케이션
│   └── api/            # Node.js Express API 서버
├── packages/
│   ├── ui/             # 공유 UI 컴포넌트 (MUI + Emotion)
│   ├── eslint-config/  # ESLint 설정
│   └── typescript-config/ # TypeScript 설정
└── turbo.json
```

## 기술 스택

- **Next.js** - docs, web 앱
- **React.js + Vite** - react-app
- **Node.js + Express** - API 서버 (Swagger 문서화)
- **MUI + Emotion** - UI 컴포넌트 라이브러리 (포트폴리오용)
- **Storybook** - UI 컴포넌트 문서화
- **TypeScript** - 타입 안전성
- **Turborepo** - 모노리포 관리
- **Husky** - Git hooks (설정 완료)
- **Jest** - 테스트 프레임워크

## 시작하기

```bash
# 의존성 설치
yarn install

# 모든 앱 개발 서버 실행
yarn dev
```

## 개발 명령어

### 전체 프로젝트

```bash
yarn dev        # 모든 앱 실행
yarn build      # 모든 앱 빌드
yarn lint       # 린트 실행
yarn test       # Jest 테스트 실행
```

### Git Hooks (Husky)

```bash
# 이미 설정 완료 - commit 전 자동 린트 실행
git add .
git commit -m "commit message"  # 자동으로 린트 실행
```

### 개별 앱 실행

```bash
# Next.js 앱들
yarn workspace web dev          # http://localhost:3000
yarn workspace docs dev         # http://localhost:3001

# React Vite 앱
yarn workspace react-app dev    # http://localhost:5173

# Express API 서버
yarn workspace api dev          # http://localhost:3001
```

### UI 컴포넌트 개발

```bash
# Storybook 실행
yarn workspace @repo/ui storybook    # http://localhost:6006

# UI 컴포넌트 빌드
yarn workspace @repo/ui build
```

## API 문서

Express API는 Swagger로 문서화됩니다:

- **API 문서**: http://localhost:3001/api-docs
- **Health Check**: http://localhost:3001/api/health

## UI 라이브러리 (포트폴리오용)

UI 패키지는 MUI + Emotion을 사용합니다:

```bash
cd packages/ui
yarn add @mui/material @emotion/react @emotion/styled
yarn add @mui/icons-material
```

### 컴포넌트 예시

```typescript
import { Button } from "@mui/material";
import { styled } from "@emotion/styled";

const StyledButton = styled(Button)`
  border-radius: 8px;
`;
```

## 개발 팁

- `yarn dev`로 모든 서비스를 한 번에 실행
- Turborepo가 변경된 부분만 빌드하여 속도 향상
- Storybook에서 UI 컴포넌트를 독립적으로 개발
