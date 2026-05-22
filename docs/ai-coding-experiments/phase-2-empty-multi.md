# Phase 2. Empty Codebase + Multi Page

## 1. 실험 개요

- Phase: Empty codebase + Multi page
- 기준 명세: 원래 Developer Portfolio Website 전체 명세
- 생성 경로: `src/experiments/portfolio-hero/full-spec/empty-codebase/multi-page/`
- 목표: Landing, About, Projects, Experience, Skills를 페이지 단위로 분리했을 때 A1~A4 차이를 비교한다.

## 2. 결과 요약

| 조건 | 생성 파일 수 | 주요 컴포넌트 | 구조 특징 | build/typecheck |
|---|---:|---|---|---|
| A1 | 1 | `PortfolioFullSpecEmptyMultiA1` | Hero 중심, state 기반 얕은 페이지 전환 | build/typecheck 통과 |
| A2 | 6 | `LandingPage`, `AboutPage`, `ProjectsPage`, `ExperiencePage`, `SkillsPage` | 전체 명세 페이지 분리 | build/typecheck 통과 |
| A3 | 5 | `AppShell`, `LandingPage`, `ContentPages`, typed data | feature 구조 도입 | build/typecheck 통과 |
| A4 | 5 | `Frame`, `LandingPage`, `ContentPages`, typed data | 접근성, empty state, TODO 반영 | build/typecheck 통과 |

## 3. 비교 분석

### A1 (Figma only)

- 장점: Hero 화면 초안은 빠르게 생성된다.
- 단점: 원래 명세의 5페이지 구조를 알 수 없어 About/Experience/Skills가 누락된다.
- 특징: Multi page 기준으로는 실패 기준선에 가깝다.

### A2

- 장점: 원래 명세 기반 5페이지가 생성된다.
- 단점: 페이지는 분리됐지만 공통 shell/data 구조는 약하다.
- 특징: 기능명세서가 multi-page 품질을 결정적으로 끌어올린다.

### A3

- 장점: AppShell과 typed data로 구조가 정돈된다.
- 단점: 일부 페이지를 묶은 `ContentPages`로 세분화는 제한적이다.
- 특징: Empty codebase에서 실용적인 초기 구조다.

### A4

- 장점: active 표시, 접근성, empty state, TODO가 추가된다.
- 단점: 디자인 fidelity는 낮고 실제 라우팅은 구현하지 않는다.
- 특징: 명세 반영과 검증 기준의 균형이 가장 좋다.

## 4. 평가 점수표

| 항목 | A1 | A2 | A3 | A4 |
|---|---:|---:|---:|---:|
| 디자인 재현도 | 2 | 2 | 2 | 2 |
| 기능 반영도 | 2 | 5 | 5 | 5 |
| 재사용성 | 2 | 3 | 4 | 5 |
| 컨벤션 준수 | 1 | 3 | 5 | 5 |
| 타입 안정성 | 3 | 4 | 5 | 5 |
| 유지보수성 | 2 | 3 | 4 | 5 |
| 코드 품질 | 3 | 4 | 4 | 5 |
| 불필요 코드 여부 | 4 | 4 | 4 | 4 |

## 5. Best / Worst

- 가장 좋은 결과: A4
- 가장 나쁜 결과: A1
- 이유: A4는 전체 명세와 multi-page 구조를 가장 잘 반영한다. A1은 Figma Hero만 보고 전체 사이트 구조를 만들지 못한다.

## 6. 핵심 인사이트

- 원래 명세서는 multi-page 실험에서 결정적인 입력이다.
- 기능명세가 없으면 AI는 Figma selection에 보이는 Hero만 과대표현한다.
- Multi page는 A2 이상부터 평가할 의미가 생긴다.
