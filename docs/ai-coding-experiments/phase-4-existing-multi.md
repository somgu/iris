# Phase 4. Existing Codebase + Multi Page

## 1. 실험 개요

- Phase: Existing codebase + Multi page
- 기준 명세: 원래 Developer Portfolio Website 전체 명세
- 생성 경로: `src/experiments/portfolio-hero/full-spec/existing-codebase/multi-page/`
- 목표: 기존 코드베이스 컨텍스트와 전체 명세를 결합해 페이지 단위 포트폴리오 구조를 생성한다.

## 2. 결과 요약

| 조건 | 생성 파일 수 | 주요 컴포넌트 | 구조 특징 | build/typecheck |
|---|---:|---|---|---|
| A1 | 1 | `PortfolioFullSpecExistingMultiA1` | Hero 중심, 얕은 state 페이지 | build/typecheck 통과 |
| A2 | 2 | `PortfolioFullSpecExistingMultiA2`, `Pages` | 전체 명세 페이지 전환 구현 | build/typecheck 통과 |
| A3 | 4 | `AppFrame`, `Pages`, typed content | alias/SVGR 로고, feature 구조 | build/typecheck 통과 |
| A4 | 4 | `AppFrame`, `Pages`, typed content | `classnames`, 접근성, empty state, TODO | build/typecheck 통과 |

## 3. 비교 분석

### A1 (Figma only)

- 장점: Hero 중심 초안을 빠르게 만든다.
- 단점: Landing/About/Projects/Experience/Skills 구조를 놓친다.
- 특징: 원래 명세 기준으로 가장 부적합하다.

### A2

- 장점: 전체 페이지 구조가 반영된다.
- 단점: 페이지가 한 파일에 묶여 있어 확장성은 낮다.
- 특징: 기능명세서의 효과가 분명하다.

### A3

- 장점: AppFrame, typed content, SVGR 로고로 기존 코드베이스 문맥을 반영한다.
- 단점: 페이지별 파일 세분화는 제한적이다.
- 특징: 실무형 골격에 가까워진다.

### A4

- 장점: active 표시, 접근성, external link 보안, placeholder, TODO가 반영된다.
- 단점: 실제 라우터 편입과 디자인 QA는 별도 작업이다.
- 특징: 전체 실험 중 코드 구조와 명세 반영 균형이 가장 좋다.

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
- 이유: A4는 원래 명세와 기존 코드베이스 맥락을 모두 반영한다. A1은 Figma selection만 보고 Hero 초안에 머문다.

## 6. 핵심 인사이트

- 원래 명세 기준 최적 조합은 Existing + Multi + A4다.
- 다만 “코드 구조상 최적”이지 “디자인 재현상 완료”는 아니다.
- 실제 실무 적용 전 라우터 편입, 실제 데이터 연결, screenshot QA가 필요하다.
