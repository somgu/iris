# Phase 2. Empty Codebase + Multi Page

## 1. 실험 개요

- Phase: Empty codebase + Multi page
- 범위: `src/experiments/portfolio-hero/empty-codebase/multi-page/`
- 목적: Figma 화면을 여러 페이지 구조로 확장할 때 입력 정보 수준별 구조와 품질 차이를 비교한다.
- 정정 기준: multi-page 구조 평가는 유지하되, 실제 Figma 레이아웃 재현도는 보수적으로 재평가한다.

## 2. 결과 요약

| 조건 | 생성 파일 수 | 주요 컴포넌트 | 구조 특징 | build/typecheck |
|---|---:|---|---|---|
| A1 | 1 | `PortfolioMultiPageA1` | 단일 파일 state 기반 페이지 전환 | 실험 범위 typecheck 통과 |
| A2 | 5 | `HomePage`, `ProjectsPage`, `AboutPage`, `ContactPage` | 기능명세 기반 페이지 분리 | 실험 범위 typecheck 통과 |
| A3 | 9 | `AppShell`, `HeroCard`, `SocialLinks`, pages | data/components/pages 분리 | 실험 범위 typecheck 통과 |
| A4 | 12 | `PageShell`, `PrimaryButton`, `Section`, `HeroVisual`, `SocialButton`, pages | UI/data/pages/components 계층화 | 실험 범위 typecheck 통과 |

전체 `pnpm build`는 기존 프로젝트 라우터의 누락 import로 실패했다. 실험 파일만 분리한 TypeScript 검사는 통과했다.

## 3. 비교 분석

### A1 (Figma only)

- 장점: 히어로의 대략적 시각 요소를 포함했다.
- 단점: multi-page 요구를 실제 구조가 아닌 단일 파일 state로 처리했다.
- 특징: 디자인 재현도와 구조 모두 낮다.

### A2

- 장점: 페이지 파일이 분리되고 CTA가 Projects로 이동한다.
- 단점: Figma 시각 재현은 A1과 큰 차이가 없다.
- 특징: 기능명세는 페이지 구조를 만들지만 디자인 정확도는 개선하지 못했다.

### A3

- 장점: shell, data, pages, components 분리로 확장성이 좋아졌다.
- 단점: Figma의 우측 카드, 아이콘, footer/header 정렬 재현은 부족하다.
- 특징: 구조 초안으로는 유용하지만 UI 구현은 재작업이 필요하다.

### A4

- 장점: typed content, 공용 UI, 접근성 요소가 추가됐다.
- 단점: 파일 구조는 좋아졌지만 실제 화면은 Figma와 차이가 크다.
- 특징: 코드 리팩터링 기준으로는 가장 좋지만 디자인 검수 전에는 사용 불가하다.

## 4. 평가 점수표

| 항목 | A1 | A2 | A3 | A4 |
|---|---:|---:|---:|---:|
| 디자인 재현도 | 2 | 2 | 2 | 2 |
| 기능 반영도 | 2 | 4 | 4 | 5 |
| 재사용성 | 2 | 3 | 4 | 5 |
| 컨벤션 준수 | 1 | 2 | 5 | 5 |
| 타입 안정성 | 3 | 4 | 4 | 5 |
| 유지보수성 | 2 | 3 | 5 | 5 |
| 코드 품질 | 3 | 4 | 4 | 5 |
| 불필요 코드 여부 | 4 | 4 | 4 | 4 |

## 5. Best / Worst

- 가장 좋은 결과: A4
- 가장 나쁜 결과: A1
- 이유: A4는 multi-page 코드 구조상 가장 낫다. 그러나 모든 조건에서 Figma 재현도는 낮아 별도 디자인 구현/QA가 필요하다.

## 6. 핵심 인사이트

- Multi page 요구는 A2부터 구조에 반영되지만, 시각 품질은 별도 검증 없이는 개선되지 않는다.
- A4는 구조적으로 좋은 출발점이지 완성 UI가 아니다.
- Figma 기반 실험에는 코드 점수와 시각 점수를 분리해야 한다.
