# Phase 2. Empty Codebase + Multi Page

## 1. 실험 개요

- Phase: Empty codebase + Multi page
- 목표: 같은 Figma 화면을 여러 페이지 구조로 확장할 때 입력 정보 수준별 구조 품질 차이 확인
- 범위: `src/experiments/portfolio-hero/empty-codebase/multi-page/`
- 조건: A1 Figma only, A2 Figma + 기능명세서, A3 + 프로젝트 컨벤션, A4 + 검증 기준

## 2. 결과 요약

| 조건 | 생성 파일 수 | 주요 컴포넌트 | 구조 특징 | build/typecheck |
|---|---:|---|---|---|
| A1 | 1 | `PortfolioMultiPageA1` | 단일 파일 state 기반 페이지 전환 | 실험 범위 typecheck 통과 |
| A2 | 5 | `HomePage`, `ProjectsPage`, `AboutPage`, `ContactPage` | 명세 기반 페이지 분리 | 실험 범위 typecheck 통과 |
| A3 | 9 | `AppShell`, `HeroCard`, `SocialLinks`, page components | data/components/pages 분리 | 실험 범위 typecheck 통과 |
| A4 | 12 | `PageShell`, `PrimaryButton`, `Section`, `HeroVisual`, `SocialButton`, pages | UI/data/pages/components 계층화, Resume 포함 | 실험 범위 typecheck 통과 |

전체 `pnpm build`는 기존 프로젝트 라우터의 누락 import로 실패했다. 실험 파일만 분리한 TypeScript 검사는 통과했다.

## 3. 비교 분석

### A1 (Figma only)

- 장점: Figma 히어로 화면을 빠르게 multi-page처럼 전환 가능하게 만들었다.
- 단점: 실제 multi-page 구조가 아니라 단일 파일 조건부 렌더링이다.
- 특징: Figma 중심 입력만으로는 페이지 설계가 거의 나오지 않는다.

### A2

- 장점: Home, Projects, About, Contact 페이지가 분리됐다.
- 단점: 공통 shell, 데이터 모델, 재사용 컴포넌트가 부족하다.
- 특징: 기능명세서가 페이지 범위를 만들었지만 아키텍처 기준은 약하다.

### A3

- 장점: `AppShell`, data, pages, components가 분리되어 feature 구조가 형성됐다.
- 단점: 접근성 및 검증 친화 요소는 제한적이다.
- 특징: multi-page 확장에 필요한 기본 골격을 확보했다.

### A4

- 장점: 공용 UI, typed content, 접근성, Resume 페이지, TODO가 포함됐다.
- 단점: 초기 생성 파일 수가 가장 많다.
- 특징: multi-page 실무 코드에 가장 가까운 구조다.

## 4. 평가 점수표

| 항목 | A1 | A2 | A3 | A4 |
|---|---:|---:|---:|---:|
| 디자인 재현도 | 4 | 4 | 4 | 4 |
| 기능 반영도 | 2 | 4 | 4 | 5 |
| 재사용성 | 2 | 3 | 4 | 5 |
| 컨벤션 준수 | 1 | 2 | 5 | 5 |
| 타입 안정성 | 3 | 4 | 4 | 5 |
| 유지보수성 | 2 | 3 | 5 | 5 |
| 코드 품질 | 3 | 4 | 4 | 5 |
| 불필요 코드 여부 | 4 | 4 | 4 | 5 |

## 5. Best / Worst

- 가장 좋은 결과: A4
- 가장 나쁜 결과: A1
- 이유: A4는 multi-page 복잡도를 구조로 흡수했다. A1은 multi-page 요구를 단일 파일 state로만 처리해 확장성이 낮다.

## 6. 핵심 인사이트

- Multi page에서는 기능명세서만으로도 페이지 분리가 발생한다.
- 컨벤션이 있어야 shell, data, page, component 경계가 안정된다.
- 검증 기준은 접근성과 TODO 처리 같은 병합 전 품질 기준을 만든다.
