# Phase 3. Existing Codebase + Single Page

## 1. 실험 개요

- Phase: Existing codebase + Single page
- 기준 명세: 원래 Developer Portfolio Website 전체 명세
- 생성 경로: `src/experiments/portfolio-hero/full-spec/existing-codebase/single-page/`
- 목표: 기존 코드베이스 컨텍스트를 활용하면서 전체 명세를 단일 페이지 섹션으로 구현한다.

## 2. 결과 요약

| 조건 | 생성 파일 수 | 주요 컴포넌트 | 구조 특징 | build/typecheck |
|---|---:|---|---|---|
| A1 | 1 | `PortfolioFullSpecExistingSingleA1` | Figma Hero 중심 | build/typecheck 통과 |
| A2 | 1 | `PortfolioFullSpecExistingSingleA2` | 전체 섹션 단일 파일 구현 | build/typecheck 통과 |
| A3 | 3 | `Header`, `Hero`, `Projects`, `Skills` | `@/*` alias, SVGR 로고, data 분리 | build/typecheck 통과 |
| A4 | 4 | `LinkButton`, `Header`, `Projects`, `Skills` | `classnames`, 접근성, placeholder, TODO 반영 | build/typecheck 통과 |

## 3. 비교 분석

### A1 (Figma only)

- 장점: Hero 초안을 빠르게 만든다.
- 단점: 원래 전체 명세와 기존 코드베이스 활용이 거의 없다.
- 특징: 기존 앱에 넣기에는 너무 얕다.

### A2

- 장점: About, Projects, Experience, Skills가 단일 페이지에 반영된다.
- 단점: 모든 책임이 한 파일에 몰린다.
- 특징: 원래 명세서 효과가 가장 크게 드러난다.

### A3

- 장점: 기존 자산 `iris-mark.svg?react`와 alias를 활용한다.
- 단점: 접근성/예외 처리 기준은 약하다.
- 특징: Existing 조건의 장점이 구조에 반영된다.

### A4

- 장점: `classnames`, 공용 버튼, 외부 링크 보안, placeholder, TODO를 포함한다.
- 단점: Figma pixel fidelity는 여전히 낮다.
- 특징: 기존 코드베이스에 붙이기 좋은 단일 페이지 골격이다.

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
- 이유: A4는 기존 코드베이스 컨벤션과 원래 명세를 가장 많이 반영한다. A1은 Hero 외의 제품 요구를 놓친다.

## 6. 핵심 인사이트

- Existing codebase 조건은 A3/A4부터 의미가 있다.
- 원래 명세가 없으면 Existing 조건이어도 전체 사이트 구조가 나오지 않는다.
- 시각 재현도는 코드베이스 컨텍스트보다 screenshot 기반 QA에 의존한다.
