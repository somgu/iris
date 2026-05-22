# Phase 3. Existing Codebase + Single Page

## 1. 실험 개요

- Phase: Existing codebase + Single page
- 범위: `src/experiments/portfolio-hero/existing-codebase/single-page/`
- 목적: 기존 React/Vite/Tailwind 코드베이스 안에서 Figma 화면을 단일 페이지로 구현할 때 품질 차이를 비교한다.
- 정정 기준: 기존 코드베이스 통합성은 별도 평가하고, Figma 레이아웃 재현도는 낮게 재평가한다.

## 2. 결과 요약

| 조건 | 생성 파일 수 | 주요 컴포넌트 | 구조 특징 | build/typecheck |
|---|---:|---|---|---|
| A1 | 1 | `PortfolioHeroExistingSingleA1` | 단일 파일 Figma 모사 | 실험 범위 typecheck 통과 |
| A2 | 1 | `PortfolioHeroExistingSingleA2` | CTA 스크롤, 소셜/태그 포함 | 실험 범위 typecheck 통과 |
| A3 | 7 | `Header`, `HeroSection`, `HeroVisual`, `SocialLinks`, `SkillTags` | alias/SVGR 로컬 자산 사용, data/components 분리 | 실험 범위 typecheck 통과 |
| A4 | 9 | `Header`, `HeroSection`, `HeroArtwork`, `SkillTags`, `IconLink`, `PrimaryButton`, `SectionShell` | `classnames`, 접근성, TODO, 공용 UI 반영 | 실험 범위 typecheck 통과 |

전체 `pnpm build`는 기존 `src/router.tsx`의 `root-layout`, `home-page` 누락 import로 실패했다. 실험 범위 typecheck는 통과했다.

## 3. 비교 분석

### A1 (Figma only)

- 장점: 빠르게 화면 초안을 만들었다.
- 단점: 기존 코드베이스 자산과 패턴을 거의 활용하지 못했고 Figma와도 차이가 크다.
- 특징: 기존 프로젝트에 붙이기 어려운 고립된 초안이다.

### A2

- 장점: 기능명세에 따라 CTA 동작과 소셜/태그가 반영됐다.
- 단점: 디자인 fidelity와 기존 코드베이스 통합성은 낮다.
- 특징: 기능 초안일 뿐 실제 UI 구현 품질은 부족하다.

### A3

- 장점: `@/assets/iris-mark.svg?react`와 alias를 사용하고 구조를 분리했다.
- 단점: 기존 자산 사용이 Figma fidelity를 보장하지는 않았다.
- 특징: 기존 코드베이스 적응은 개선됐지만 시각 QA가 필요하다.

### A4

- 장점: `classnames`, 공용 UI, 접근성, TODO를 반영했다.
- 단점: 실무 병합 가능성은 구조 측면에 한정된다. 실제 화면은 Figma 대비 재작업이 필요하다.
- 특징: 코드 구조상 가장 좋지만 디자인 구현으로는 미완성이다.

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
- 이유: A4는 기존 코드베이스와 결합되는 방식이 가장 낫다. 다만 Figma 재현 기준으로는 A4도 낮은 점수다.

## 6. 핵심 인사이트

- Existing codebase 분석은 구조 품질을 높이지만 시각 재현 실패를 해결하지는 않는다.
- Figma fidelity 평가는 반드시 screenshot 기반으로 분리해야 한다.
- `typecheck 통과`는 UI 품질 통과를 의미하지 않는다.
