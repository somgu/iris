# Phase 4. Existing Codebase + Multi Page

## 1. 실험 개요

- Phase: Existing codebase + Multi page
- 목표: 기존 코드베이스 안에서 Figma 화면을 multi-page 포트폴리오 구조로 확장할 때 입력 정보 수준별 품질 차이 확인
- 범위: `src/experiments/portfolio-hero/existing-codebase/multi-page/`
- 기존 코드베이스 요소: React 19, TypeScript strict, Tailwind v4, alias, SVGR, `classnames`, TanStack Router가 있는 앱 구조

## 2. 결과 요약

| 조건 | 생성 파일 수 | 주요 컴포넌트 | 구조 특징 | build/typecheck |
|---|---:|---|---|---|
| A1 | 1 | `PortfolioExistingMultiA1` | 단일 파일 state 기반 페이지 전환 | 실험 범위 typecheck 통과 |
| A2 | 5 | `HomePage`, `ProjectsPage`, `AboutPage`, `ContactPage` | 기능명세 기반 페이지 분리 | 실험 범위 typecheck 통과 |
| A3 | 9 | `AppFrame`, `HeroVisual`, `SocialLinks`, pages, content data | alias/SVGR 반영, feature 구조 분리 | 실험 범위 typecheck 통과 |
| A4 | 12 | `PageFrame`, `PrimaryButton`, `Section`, `HeroVisual`, `SocialLinkList`, pages | `classnames`, 접근성, typed data, Resume, TODO 포함 | 실험 범위 typecheck 통과 |

전체 `pnpm build`는 기존 라우터 누락 import로 실패했다. 실험 범위 typecheck는 통과했다.

## 3. 비교 분석

### A1 (Figma only)

- 장점: Figma 히어로를 빠르게 재현하고 간단한 페이지 전환을 제공한다.
- 단점: multi-page 요구를 실제 구조가 아니라 단일 파일 state로 처리한다.
- 특징: 기존 코드베이스와의 통합성이 낮다.

### A2

- 장점: 페이지별 파일 분리가 이루어지고 CTA가 Projects 페이지로 이동한다.
- 단점: shell, data, ui 계층이 약하다.
- 특징: 기능명세서가 multi-page 골격을 만든다.

### A3

- 장점: `AppFrame`, typed content, page components, SVGR 로고 사용으로 기존 코드베이스 문맥을 반영한다.
- 단점: 공용 UI와 접근성 체계는 A4보다 약하다.
- 특징: 실무형 feature 구조에 도달한다.

### A4

- 장점: `PageFrame`, 공용 버튼/섹션, `classnames`, 접근성, Resume 페이지, TODO가 포함된다.
- 단점: 파일 수와 초기 구조가 가장 크다.
- 특징: Existing + Multi 조건에서 가장 병합 가능성이 높은 결과다.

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
- 이유: A4는 multi-page 복잡도와 기존 코드베이스 통합을 모두 반영한다. A1은 시각 재현 외의 구조 품질이 부족하다.

## 6. 핵심 인사이트

- Existing + Multi는 가장 많은 컨텍스트가 필요한 조건이다.
- 프로젝트 컨벤션과 검증 기준이 없으면 기존 앱 구조와 어긋나는 코드가 나오기 쉽다.
- 실무 적용 가능성은 Figma 재현도보다 integration quality에 더 좌우된다.
