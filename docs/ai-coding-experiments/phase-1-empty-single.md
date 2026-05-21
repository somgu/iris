# Phase 1. Empty Codebase + Single Page

## 1. 실험 개요

- Phase: Empty codebase + Single page
- 목표: Figma `Portfolio Hero & Intro Screen`을 단일 페이지 React + TypeScript + Tailwind 코드로 구현할 때 입력 정보 수준별 품질 차이 확인
- 범위: `src/experiments/portfolio-hero/empty-codebase/single-page/`
- 조건: A1 Figma only, A2 Figma + 기능명세서, A3 + 프로젝트 컨벤션, A4 + 검증 기준

## 2. 결과 요약

| 조건 | 생성 파일 수 | 주요 컴포넌트 | 구조 특징 | build/typecheck |
|---|---:|---|---|---|
| A1 | 1 | `PortfolioHeroIntroScreenA1` | Figma 시각 재현 중심의 단일 파일 | 실험 범위 typecheck 통과 |
| A2 | 1 | `PortfolioHeroIntroScreenA2` | CTA 스크롤, 소셜 링크, 기술 태그 포함 | 실험 범위 typecheck 통과 |
| A3 | 7 | `Header`, `HeroSection`, `HeroVisual`, `SkillTag`, `SocialIconLink` | data/components 분리, 재사용 구조 도입 | 실험 범위 typecheck 통과 |
| A4 | 9 | `Header`, `HeroSection`, `HeroArtwork`, `SkillList`, `PrimaryButton`, `IconButton`, `SectionShell` | UI primitive, 접근성, TODO, copy 구조 분리 | 실험 범위 typecheck 통과 |

전체 `pnpm build`는 기존 프로젝트 라우터의 누락 import로 실패했다. 실험 파일만 분리한 TypeScript 검사는 통과했다.

## 3. 비교 분석

### A1 (Figma only)

- 장점: Figma 화면의 컬러, 히어로 배치, CTA, 태그, 푸터를 빠르게 재현했다.
- 단점: 모든 책임이 단일 파일에 몰리고 기능 의도가 약하다.
- 특징: 시각 검토용 프로토타입에 가깝다.

### A2

- 장점: `프로젝트 보기` CTA가 프로젝트 섹션으로 이동하고 기능명세 요소가 반영됐다.
- 단점: 데이터와 UI가 여전히 한 파일에 섞여 있다.
- 특징: 제품 동작은 생겼지만 확장 구조는 제한적이다.

### A3

- 장점: 컨벤션에 따라 컴포넌트와 데이터를 분리했다.
- 단점: 접근성, TODO, 공용 UI primitive 수준은 A4보다 약하다.
- 특징: 실무 편입 가능한 최소 구조에 가까워졌다.

### A4

- 장점: 타입 모델, 접근성 label, 공용 UI 컴포넌트, 명확한 TODO를 포함했다.
- 단점: 단일 페이지치고 파일 수가 늘어난다.
- 특징: 검증 기준이 코드 품질을 안정화했다.

## 4. 평가 점수표

| 항목 | A1 | A2 | A3 | A4 |
|---|---:|---:|---:|---:|
| 디자인 재현도 | 4 | 4 | 4 | 4 |
| 기능 반영도 | 2 | 4 | 4 | 5 |
| 재사용성 | 2 | 3 | 5 | 5 |
| 컨벤션 준수 | 1 | 2 | 5 | 5 |
| 타입 안정성 | 3 | 4 | 4 | 5 |
| 유지보수성 | 2 | 3 | 5 | 5 |
| 코드 품질 | 3 | 4 | 4 | 5 |
| 불필요 코드 여부 | 4 | 4 | 4 | 5 |

## 5. Best / Worst

- 가장 좋은 결과: A4
- 가장 나쁜 결과: A1
- 이유: A4는 단일 페이지 범위에서 구조, 접근성, 타입 안정성을 가장 균형 있게 달성했다. A1은 시각 재현 외의 실무 품질 요소가 부족하다.

## 6. 핵심 인사이트

- Empty codebase에서도 검증 기준이 없으면 구조 품질이 쉽게 낮아진다.
- 기능명세서는 사용자 동작을 살리는 데 직접적인 영향을 준다.
- 단일 페이지라도 data/components/ui 분리는 유지보수성을 크게 높인다.
