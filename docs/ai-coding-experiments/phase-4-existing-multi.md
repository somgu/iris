# Phase 4. Existing Codebase + Multi Page

## 1. 실험 개요

- Phase: Existing codebase + Multi page
- 범위: `src/experiments/portfolio-hero/existing-codebase/multi-page/`
- 목적: 기존 코드베이스 안에서 Figma 화면을 multi-page 포트폴리오 구조로 확장할 때 품질 차이를 비교한다.
- 정정 기준: 구조상 최선과 시각상 완성도를 분리한다. 실제 Figma 재현도는 전반적으로 낮다.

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

- 장점: 빠른 초안을 생성했다.
- 단점: multi-page 구조도 약하고 Figma 레이아웃 재현도도 낮다.
- 특징: 실무 적용보다는 실패 기준선으로 보는 것이 맞다.

### A2

- 장점: 페이지별 파일 분리와 CTA 이동이 생겼다.
- 단점: 기존 코드베이스 패턴 반영과 디자인 fidelity가 부족하다.
- 특징: 기능명세가 구조를 만들었지만 시각 품질은 개선하지 못했다.

### A3

- 장점: `AppFrame`, typed content, page components, SVGR 로고 사용으로 기존 코드베이스 문맥을 반영했다.
- 단점: Figma 기준 spacing, typography, visual card, icon 재현이 부족하다.
- 특징: 구조상 실무형에 가까우나 디자인 구현은 별도 보정이 필요하다.

### A4

- 장점: `PageFrame`, 공용 버튼/섹션, `classnames`, 접근성, Resume 페이지, TODO를 포함했다.
- 단점: 코드 구조가 가장 좋아도 실제 Figma 비교에서는 미완성이다.
- 특징: 리팩터링 가능한 최선의 코드 골격이지만 병합 가능한 UI는 아니다.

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
- 이유: A4는 Existing + Multi 조건에서 코드 구조상 가장 낫다. 그러나 실제 Figma 재현도는 낮아 시각 QA와 재구현이 필요하다.

## 6. 핵심 인사이트

- Existing + Multi는 코드 구조 면에서 A4 입력이 가장 효과적이다.
- 그러나 Figma MCP 산출물만으로 디자인 품질을 보장할 수 없다.
- 실무 적용 가능성은 typecheck가 아니라 screenshot 비교와 디자인 QA를 통과해야 판단할 수 있다.
