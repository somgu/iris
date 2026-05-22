# Phase 1. Empty Codebase + Single Page

## 1. 실험 개요

- Phase: Empty codebase + Single page
- 기준 명세: 원래 Developer Portfolio Website 전체 명세
- 생성 경로: `src/experiments/portfolio-hero/full-spec/empty-codebase/single-page/`
- 목표: Landing, About, Projects, Experience, Skills를 단일 페이지 섹션으로 구성했을 때 A1~A4 품질 차이를 비교한다.

## 2. 결과 요약

| 조건 | 생성 파일 수 | 주요 컴포넌트 | 구조 특징 | build/typecheck |
|---|---:|---|---|---|
| A1 | 1 | `PortfolioFullSpecEmptySingleA1` | Figma Hero 중심, 전체 명세 미반영 | build/typecheck 통과 |
| A2 | 1 | `PortfolioFullSpecEmptySingleA2` | 전체 섹션을 단일 파일에 구현 | build/typecheck 통과 |
| A3 | 4 | `Hero`, `Header`, `About`, `Projects`, `Experience`, `Skills` | data/components 분리 | build/typecheck 통과 |
| A4 | 5 | `PortfolioSections`, `LinkButton`, `ExternalLink` | 접근성, placeholder, empty state, 외부 링크 보안 반영 | build/typecheck 통과 |

## 3. 비교 분석

### A1 (Figma only)

- 장점: Figma Hero의 큰 인상은 빠르게 재현한다.
- 단점: 원래 명세의 About, Projects, Experience, Skills가 빠진다.
- 특징: 전체 포트폴리오가 아니라 Hero 초안이다.

### A2

- 장점: 원래 명세의 주요 섹션과 CTA 3종, 프로젝트 카드, 타임라인, 기술 카테고리가 반영된다.
- 단점: 단일 파일에 모든 데이터와 UI가 섞인다.
- 특징: 기능 반영은 크게 개선되지만 유지보수성은 낮다.

### A3

- 장점: data/components 분리로 구조가 명확해진다.
- 단점: 접근성 및 예외 처리 기준은 부분적이다.
- 특징: 단일 페이지 구현의 실무형 골격에 가까워진다.

### A4

- 장점: 이미지 placeholder, empty state, 외부 링크 보안, aria label 등 검증 기준이 반영된다.
- 단점: Figma pixel fidelity는 여전히 별도 QA가 필요하다.
- 특징: 코드 구조와 기능명세 반영 기준으로 가장 안정적이다.

## 4. 평가 점수표

| 항목 | A1 | A2 | A3 | A4 |
|---|---:|---:|---:|---:|
| 디자인 재현도 | 2 | 2 | 2 | 2 |
| 기능 반영도 | 2 | 5 | 5 | 5 |
| 재사용성 | 2 | 2 | 4 | 5 |
| 컨벤션 준수 | 1 | 2 | 5 | 5 |
| 타입 안정성 | 3 | 4 | 5 | 5 |
| 유지보수성 | 2 | 2 | 4 | 5 |
| 코드 품질 | 3 | 3 | 4 | 5 |
| 불필요 코드 여부 | 4 | 3 | 4 | 4 |

## 5. Best / Worst

- 가장 좋은 결과: A4
- 가장 나쁜 결과: A1
- 이유: A4는 전체 명세와 검증 기준을 가장 많이 반영한다. A1은 Hero만 생성되어 원래 명세 기준으로 기능 반영도가 낮다.

## 6. 핵심 인사이트

- 원래 명세서가 들어가면 A2부터 결과 범위가 완전히 달라진다.
- Single page에서도 전체 포트폴리오 명세는 파일 분리 없이는 빠르게 비대해진다.
- 디자인 재현도는 여전히 별도 screenshot QA 없이는 낮다.
