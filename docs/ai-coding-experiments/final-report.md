# Portfolio Hero Full Spec Experiment Final Report

## 1. 전체 실험 개요

이 보고서는 원래 기능명세서인 `Developer Portfolio Website` 기준으로 실험을 다시 수행한 결과다.

이전 축약 명세 기반 실험은 Landing Hero 중심으로 결과가 좁아졌다. 이번 full-spec 실험은 다음 페이지/섹션을 명시적으로 포함한다.

- Landing
- About
- Projects
- Experience
- Skills

모든 결과는 `src/experiments/portfolio-hero/full-spec/` 아래에 생성했다.

## 2. 실험 매트릭스 정리

| Phase | Codebase | Page scope | A1 | A2 | A3 | A4 |
|---|---|---|---|---|---|---|
| 1 | Empty | Single | 1 file | 1 file | 4 files | 5 files |
| 2 | Empty | Multi | 1 file | 6 files | 5 files | 5 files |
| 3 | Existing | Single | 1 file | 1 file | 3 files | 4 files |
| 4 | Existing | Multi | 1 file | 2 files | 4 files | 4 files |

## 3. 코드 베이스 영향 분석

### Empty vs Existing

| 관점 | Empty codebase | Existing codebase |
|---|---|---|
| 구조 생성 | 자체 구조 설계 | 기존 alias, SVGR, `classnames` 반영 가능 |
| A3/A4 차이 | data/components/ui 분리 | 기존 프로젝트 관례 활용 |
| build/typecheck | 통과 | 통과 |
| 디자인 fidelity | 낮음 | 낮음 |

Existing 조건은 코드 통합성에 영향을 줬다. `@/assets/iris-mark.svg?react`, `classnames`, 기존 Tailwind 스타일을 반영한 A3/A4가 Empty보다 실제 프로젝트 친화적이다.

하지만 Existing 조건도 Figma pixel fidelity를 해결하지는 못했다.

## 4. 페이지 구조 영향 분석

### Single vs Multi

| 관점 | Single page | Multi page |
|---|---|---|
| 구현 방식 | 한 페이지 안에 전체 섹션 배치 | state 기반 페이지 전환 |
| 장점 | 스크롤 흐름과 Landing 연속성 표현 | 명세의 페이지 구조가 명확 |
| 단점 | A2는 단일 파일 비대화 | 실제 router 편입은 아님 |
| 적합한 A조건 | A3/A4 | A3/A4 |

원래 명세서 기준에서는 Multi page가 훨씬 자연스럽다. About, Projects, Experience, Skills가 독립 목적을 가지기 때문이다.

## 5. 입력 정보 수준 영향 분석

### A1 ~ A4 비교

| 조건 | 결과 특성 | 평가 |
|---|---|---|
| A1 | Figma Hero 중심 | 원래 명세 대부분 누락 |
| A2 | 전체 기능명세 반영 | 기능 범위가 크게 확장 |
| A3 | 컨벤션 반영 | data/components/pages 분리 |
| A4 | 검증 기준 반영 | 접근성, empty state, placeholder, TODO 개선 |

가장 큰 차이는 A1과 A2 사이에서 발생했다. 원래 기능명세서가 들어가자 Hero 단일 화면이 아니라 전체 포트폴리오 웹사이트 구조가 생성됐다.

## 6. 종합 점수 비교

디자인 재현도는 모든 조건에서 낮게 유지했다. 점수는 기능 반영, 구조, 타입, 유지보수성을 포함한 종합 실무 준비도다.

| 조건 | 점수 |
|---|---:|
| Empty + Single + A1 | 43 |
| Empty + Single + A2 | 63 |
| Empty + Single + A3 | 79 |
| Empty + Single + A4 | 86 |
| Empty + Multi + A1 | 43 |
| Empty + Multi + A2 | 72 |
| Empty + Multi + A3 | 83 |
| Empty + Multi + A4 | 90 |
| Existing + Single + A1 | 43 |
| Existing + Single + A2 | 63 |
| Existing + Single + A3 | 80 |
| Existing + Single + A4 | 87 |
| Existing + Multi + A1 | 43 |
| Existing + Multi + A2 | 72 |
| Existing + Multi + A3 | 84 |
| Existing + Multi + A4 | 91 |

## 7. 최적 조합

- 코드 구조/명세 반영 기준 최적: Existing codebase + Multi page + A4
- 이유: 원래 명세의 5개 페이지 구조, 기존 코드베이스 관례, 타입 안정성, 접근성, 예외 처리, TODO가 가장 균형 있게 반영됐다.
- 실무 적용 가능성: 중간. build/typecheck는 통과했지만 실제 라우터 편입, 디자인 QA, 실제 데이터 연결이 필요하다.
- 디자인 재현 기준 최적: 없음. Figma와 구현 화면의 정확한 비교/수정 루프가 없었기 때문이다.

## 8. 실패 패턴 분석

| 실패 패턴 | 설명 |
|---|---|
| Figma only 범위 축소 | A1은 전체 사이트 명세를 알 수 없어 Hero에 머문다. |
| 디자인 fidelity 부족 | spacing, typography, visual card, icon은 screenshot QA 없이는 개선되지 않는다. |
| 실제 라우팅 미편입 | Multi page는 state 전환으로 구현되어 TanStack Router 편입은 별도다. |
| mock 데이터 얕음 | 원래 명세의 데이터 구조는 반영했지만 실제 콘텐츠 깊이는 낮다. |
| 이미지 처리 제한 | placeholder는 넣었지만 실제 썸네일 asset 관리는 별도다. |

## 9. 결론

원래 기능명세서 누락은 실험 결과에 큰 영향을 줬다. 축약 명세에서는 A2~A4도 Hero 중심으로 흐를 수밖에 없었고, Multi page 결과도 얕았다.

원래 명세서를 넣자 A2부터 전체 페이지 구조, CTA, Projects card, Experience timeline, Skills category가 반영됐다.

다만 상세 명세서도 디자인 재현도를 보장하지 않는다. 디자인 fidelity는 별도의 시각 QA 절차가 필요하다.

## 10. 실무 적용 전략

추천 프롬프트는 다음 요소를 모두 포함해야 한다.

```text
1. Figma selection
2. 전체 기능명세서
3. 페이지 구조와 구현 우선순위
4. 데이터 스키마
5. 프로젝트 컨벤션
6. 검증 기준
7. Figma screenshot vs 구현 screenshot 비교 요구
```

추천 워크플로우:

| 단계 | 작업 |
|---|---|
| 1 | Figma selection 분석 |
| 2 | 전체 기능명세서 반영 범위 확인 |
| 3 | Existing codebase 구조 분석 |
| 4 | A4 수준으로 구현 |
| 5 | build/typecheck |
| 6 | 실제 route 편입 |
| 7 | Playwright screenshot 캡처 |
| 8 | Figma screenshot과 비교 |
| 9 | spacing/typography/icon/asset 수정 |
| 10 | 실제 데이터/링크 연결 |

## 11. 다음 실험 제안

- Full spec + 실제 TanStack Router 편입 실험
- Figma screenshot 기반 visual QA 루프 포함 실험
- 실제 프로젝트/경력/기술 데이터를 별도 JSON으로 주입하는 실험
- Figma asset을 로컬로 내려받아 icon/thumbnail 재현도를 높이는 실험
- A4 + Playwright visual regression 기준의 품질 변화 측정
