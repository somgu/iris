# Phase 3. Existing Codebase + Single Page

## 1. 실험 개요

- Phase: Existing codebase + Single page
- 목표: 기존 React/Vite/Tailwind 코드베이스 안에서 Figma 화면을 단일 페이지로 구현할 때 입력 정보 수준별 통합 품질 차이 확인
- 범위: `src/experiments/portfolio-hero/existing-codebase/single-page/`
- 기존 코드베이스 요소: `@/*` alias, Tailwind v4, `vite-plugin-svgr`, `classnames`, 전역 스타일

## 2. 결과 요약

| 조건 | 생성 파일 수 | 주요 컴포넌트 | 구조 특징 | build/typecheck |
|---|---:|---|---|---|
| A1 | 1 | `PortfolioHeroExistingSingleA1` | 단일 파일 Figma 재현 | 실험 범위 typecheck 통과 |
| A2 | 1 | `PortfolioHeroExistingSingleA2` | CTA 스크롤, 소셜/태그 포함 | 실험 범위 typecheck 통과 |
| A3 | 7 | `Header`, `HeroSection`, `HeroVisual`, `SocialLinks`, `SkillTags` | 기존 alias/SVGR 로컬 자산 사용, data/components 분리 | 실험 범위 typecheck 통과 |
| A4 | 9 | `Header`, `HeroSection`, `HeroArtwork`, `SkillTags`, `IconLink`, `PrimaryButton`, `SectionShell` | `classnames`, 접근성, TODO, 공용 UI 반영 | 실험 범위 typecheck 통과 |

전체 `pnpm build`는 기존 `src/router.tsx`의 `root-layout`, `home-page` 누락 import로 실패했다. 실험 범위 typecheck는 통과했다.

## 3. 비교 분석

### A1 (Figma only)

- 장점: 빠른 시각 재현이 가능하다.
- 단점: 기존 코드베이스의 alias, SVG import, 공용 패턴을 활용하지 못한다.
- 특징: 기존 프로젝트에 넣기에는 고립된 코드다.

### A2

- 장점: CTA 동작과 기능명세 요소가 반영됐다.
- 단점: 기존 코드베이스 통합성은 여전히 낮다.
- 특징: 기능은 있으나 코드베이스 문맥은 약하다.

### A3

- 장점: `@/assets/iris-mark.svg?react`를 사용하고 data/components를 분리했다.
- 단점: 접근성과 검증 기준은 부분적이다.
- 특징: Existing codebase 조건이 구조 품질에 직접 반영되기 시작한다.

### A4

- 장점: 기존 의존성인 `classnames`, SVGR, alias를 활용하고 접근성/타입/TODO를 강화했다.
- 단점: 단일 페이지 기준으로는 구성 파일이 많다.
- 특징: 실제 PR에 가장 가까운 단일 페이지 산출물이다.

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
- 이유: A4는 기존 코드베이스와 결합되는 방식을 보여준다. A1은 기존 코드베이스가 제공하는 패턴과 자산을 활용하지 못한다.

## 6. 핵심 인사이트

- Existing codebase에서는 Figma 재현보다 통합 방식이 더 중요하다.
- alias, SVGR, 기존 유틸리티 사용 여부가 코드 품질 차이를 만든다.
- 검증 기준은 단일 페이지에서도 접근성과 병합 가능성을 높인다.
