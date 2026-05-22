# Phase 1. Empty Codebase + Single Page

## 1. 실험 개요

- Phase: Empty codebase + Single page
- 범위: `src/experiments/portfolio-hero/empty-codebase/single-page/`
- 목적: Figma `Portfolio Hero & Intro Screen`을 단일 페이지로 구현할 때 입력 정보 수준별 결과를 비교한다.
- 정정 기준: 이전 평가는 구조 품질에 치우쳤다. 실제 Figma 레이아웃 대비 시각 재현도는 낮게 재평가한다.

## 2. 결과 요약

| 조건 | 생성 파일 수 | 주요 컴포넌트 | 구조 특징 | build/typecheck |
|---|---:|---|---|---|
| A1 | 1 | `PortfolioHeroIntroScreenA1` | 단일 파일, Figma 형태를 대략 모사 | 실험 범위 typecheck 통과 |
| A2 | 1 | `PortfolioHeroIntroScreenA2` | CTA 스크롤과 소셜/태그 추가 | 실험 범위 typecheck 통과 |
| A3 | 7 | `Header`, `HeroSection`, `HeroVisual`, `SkillTag`, `SocialIconLink` | data/components 분리 | 실험 범위 typecheck 통과 |
| A4 | 9 | `Header`, `HeroSection`, `HeroArtwork`, `SkillList`, `PrimaryButton`, `IconButton`, `SectionShell` | UI primitive와 접근성 일부 반영 | 실험 범위 typecheck 통과 |

전체 `pnpm build`는 기존 프로젝트 라우터의 누락 import로 실패했다. 실험 파일만 분리한 TypeScript 검사는 통과했다.

## 3. 비교 분석

### A1 (Figma only)

- 장점: 큰 레이아웃 방향과 보라색 액센트는 반영했다.
- 단점: Figma의 정확한 spacing, typography, 아이콘, 우측 비주얼 카드 비율이 맞지 않는다.
- 특징: 시각 QA 기준으로는 낮은 충실도의 초안이다.

### A2

- 장점: CTA 동작과 기능명세 요소가 추가됐다.
- 단점: 기능은 보강됐지만 Figma 재현도는 거의 개선되지 않았다.
- 특징: 제품 동작 초안으로는 낫지만 디자인 구현으로 보기 어렵다.

### A3

- 장점: 컴포넌트와 데이터를 분리해 구조는 개선됐다.
- 단점: 구조 개선이 시각 재현 개선으로 이어지지 않았다.
- 특징: 리팩터링 가능한 코드 골격이지만 디자인 QA가 필수다.

### A4

- 장점: 타입, 접근성 label, 공용 UI, TODO가 추가됐다.
- 단점: 실제 Figma와 비교하면 시각 완성도는 여전히 낮다.
- 특징: 코드 구조상 가장 낫지만 병합 가능한 UI는 아니다.

## 4. 평가 점수표

| 항목 | A1 | A2 | A3 | A4 |
|---|---:|---:|---:|---:|
| 디자인 재현도 | 2 | 2 | 2 | 2 |
| 기능 반영도 | 2 | 4 | 4 | 5 |
| 재사용성 | 2 | 3 | 5 | 5 |
| 컨벤션 준수 | 1 | 2 | 5 | 5 |
| 타입 안정성 | 3 | 4 | 4 | 5 |
| 유지보수성 | 2 | 3 | 5 | 5 |
| 코드 품질 | 3 | 4 | 4 | 5 |
| 불필요 코드 여부 | 4 | 4 | 4 | 4 |

## 5. Best / Worst

- 가장 좋은 결과: A4
- 가장 나쁜 결과: A1
- 이유: A4는 코드 구조상 가장 낫지만, 디자인 재현도는 낮다. A1은 구조와 기능 모두 약하다.

## 6. 핵심 인사이트

- Figma MCP 결과를 코드로 옮기는 것만으로는 픽셀 수준 재현이 보장되지 않는다.
- 기능명세와 컨벤션은 코드 품질을 높이지만 디자인 fidelity를 자동으로 높이지 않는다.
- 단일 페이지라도 Playwright screenshot, Figma screenshot 비교, spacing/typography 체크리스트가 필요하다.
