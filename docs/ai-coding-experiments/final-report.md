# Portfolio Hero AI Coding Experiment Final Report

## 1. 전체 실험 개요

Figma MCP를 활용해 `Portfolio Hero & Intro Screen`을 React + TypeScript + Tailwind CSS 코드로 구현하면서 입력 정보 수준에 따른 결과 품질을 비교했다.

이 보고서는 이전 평가를 정정한다. 기존 평가는 코드 구조와 타입 안정성에 높은 비중을 두어 디자인 재현도를 과대평가했다. 실제 Figma 레이아웃과 비교하면 전반적인 시각 재현도는 낮다.

총 4개 Phase를 수행했다.

- Phase 1: Empty codebase + Single page
- Phase 2: Empty codebase + Multi page
- Phase 3: Existing codebase + Single page
- Phase 4: Existing codebase + Multi page

각 Phase는 A1~A4 조건으로 반복했다.

- A1: Figma only
- A2: Figma + 기능명세서
- A3: Figma + 기능명세서 + 프로젝트 컨벤션
- A4: Figma + 기능명세서 + 프로젝트 컨벤션 + 검증 기준

## 2. 실험 매트릭스 정리

| Phase | Codebase | Page scope | A1 | A2 | A3 | A4 |
|---|---|---|---|---|---|---|
| 1 | Empty | Single | 1 file | 1 file | 7 files | 9 files |
| 2 | Empty | Multi | 1 file | 5 files | 9 files | 12 files |
| 3 | Existing | Single | 1 file | 1 file | 7 files | 9 files |
| 4 | Existing | Multi | 1 file | 5 files | 9 files | 12 files |

## 3. 코드 베이스 영향 분석

### Empty vs Existing

| 관점 | Empty codebase | Existing codebase |
|---|---|---|
| 코드 구조 | 자체 구조를 새로 설계 | 기존 alias, 자산, 유틸 사용 가능 |
| 장점 | 빠르게 독립 구조 생성 | 실제 프로젝트 패턴 반영 가능 |
| 주요 리스크 | 임의 구조 생성 | 기존 앱에 붙이지 않고 흉내만 낼 수 있음 |
| 디자인 재현도 영향 | 낮음 | 낮음 |

Existing codebase 조건은 코드 구조와 통합성에는 영향을 줬다. `@/*` alias, SVGR 로고, `classnames`, Tailwind v4 스타일을 활용한 A3/A4가 구조적으로 더 낫다.

하지만 Existing 조건이 Figma fidelity를 자동으로 높이지는 않았다. 실제 레이아웃, 간격, 타이포그래피, 아이콘, 우측 비주얼 카드 구현은 여전히 부정확했다.

## 4. 페이지 구조 영향 분석

### Single vs Multi

| 관점 | Single page | Multi page |
|---|---|---|
| 구조 요구 | section/component 분리 | shell/pages/data/ui 분리 |
| A1 실패 양상 | 단일 파일 비대화 | state 기반 가짜 페이지 구조 |
| A4 개선점 | UI primitive와 접근성 추가 | 페이지 구조와 typed data 정리 |
| 디자인 fidelity | 낮음 | 낮음 |

Multi page 조건은 구조 복잡도를 키웠고 A3/A4에서 page, data, shell 분리가 의미 있게 나타났다. 그러나 페이지 구조가 좋아져도 Figma 재현도는 별개였다.

## 5. 입력 정보 수준 영향 분석

### A1 ~ A4 비교

| 조건 | 좋아진 점 | 남은 문제 |
|---|---|---|
| A1 | 큰 레이아웃 방향을 빠르게 생성 | Figma 세부 재현, 기능, 구조 모두 부족 |
| A2 | CTA, 소셜, 태그, 페이지/섹션 이동 반영 | 디자인 fidelity는 거의 개선되지 않음 |
| A3 | data/components/pages 분리, i18n 고려 | 구조 개선이 시각 개선으로 이어지지 않음 |
| A4 | 타입, 접근성, TODO, 공용 UI 강화 | Figma와 실제 화면 차이는 여전히 큼 |

가장 큰 영향을 준 요소는 목적별로 다르다.

| 목적 | 가장 영향이 큰 입력 |
|---|---|
| 기능 동작 | 기능명세서 |
| 구조/유지보수성 | 프로젝트 컨벤션 |
| 타입/접근성/검증 친화성 | 검증 기준 |
| 시각 재현 | Figma selection만으로 부족, 별도 시각 QA 필요 |

## 6. 종합 점수 비교

점수는 디자인 재현도를 엄격하게 낮춰 재산정했다. A4는 코드 구조상 최고지만, 전체 실무 적용 점수는 디자인 QA 실패 때문에 제한된다.

| 조건 | 점수 |
|---|---:|
| Empty + Single + A1 | 43 |
| Empty + Single + A2 | 58 |
| Empty + Single + A3 | 73 |
| Empty + Single + A4 | 80 |
| Empty + Multi + A1 | 43 |
| Empty + Multi + A2 | 58 |
| Empty + Multi + A3 | 70 |
| Empty + Multi + A4 | 80 |
| Existing + Single + A1 | 43 |
| Existing + Single + A2 | 58 |
| Existing + Single + A3 | 70 |
| Existing + Single + A4 | 80 |
| Existing + Multi + A1 | 43 |
| Existing + Multi + A2 | 58 |
| Existing + Multi + A3 | 70 |
| Existing + Multi + A4 | 80 |

## 7. 최적 조합

- 코드 구조 기준 최적 조합: Existing codebase + Multi page + A4
- 디자인 재현 기준 최적 조합: 없음
- 이유: A4는 타입, 접근성, TODO, 공용 UI, 기존 코드베이스 통합성 측면에서 가장 낫다. 그러나 Figma pixel fidelity를 만족하지 못해 완성 UI로 볼 수 없다.
- 실제 실무 적용 가능성: 제한적. A4는 병합 가능한 결과가 아니라 디자인 QA를 거쳐 재작업하기 좋은 출발점이다.

최적 입력 조합 자체는 여전히 다음이다.

```text
Figma selection + 기능명세서 + 프로젝트 컨벤션 + 검증 기준
```

단, 이 조합만으로 충분하지 않다. 실무에서는 반드시 시각 검증 입력과 산출물이 추가되어야 한다.

## 8. 실패 패턴 분석

| 실패 패턴 | 주로 발생한 조건 | 설명 |
|---|---|---|
| 낮은 디자인 fidelity | 모든 조건 | spacing, typography, 우측 카드, 아이콘, footer/header 정렬이 Figma와 다름 |
| 대체 아이콘 사용 | A1~A4 | 실제 Figma asset 대신 텍스트 기호나 단순 도형 사용 |
| 구조 점수 과대평가 | A3, A4 | 컴포넌트 분리는 좋아졌지만 화면 품질은 개선되지 않음 |
| 과도한 단일 파일 | A1, 일부 A2 | UI, 데이터, 동작이 한 파일에 집중됨 |
| 가짜 multi-page | Multi + A1 | 실제 페이지 구조가 아니라 state 조건부 렌더링 |
| 기존 코드베이스 흉내 | Existing 일부 | 라우터에 실제 편입하지 않고 실험 디렉터리 안에서만 구현 |
| 검증 공백 | 모든 조건 | typecheck는 통과했지만 screenshot 비교가 없었음 |

## 9. 결론

AI 코드 생성에서 중요한 입력 요소는 다음과 같이 정리된다.

1. Figma는 시각 기준을 제공하지만, 단독으로 정확한 UI 구현을 보장하지 않는다.
2. 기능명세서는 동작을 만든다.
3. 프로젝트 컨벤션은 구조를 만든다.
4. 검증 기준은 코드 품질을 높인다.
5. 디자인 재현도는 별도의 시각 QA 기준과 비교 루프가 있어야 높아진다.

Figma만으로 가능한 범위는 낮은 fidelity의 초안이다. Figma 기반 구현을 실무에 쓰려면 코드 생성 이후의 디자인 검수 과정이 필수다.

## 10. 실무 적용 전략

### 추천 프롬프트 구조

```text
Figma selection을 기준으로 구현하되, 기존 코드베이스의 라우터, 스타일, alias,
공용 컴포넌트, 자산 import 패턴을 먼저 분석해 반영해줘.

기능:
- CTA 클릭 시 projects 섹션 또는 projects 페이지로 이동
- 기술 태그와 소셜 링크 포함
- 접근성 label/focus 상태 포함

컨벤션:
- feature 기반 구조
- data/components/ui/pages 분리
- any 금지
- i18n 확장 가능한 copy 구조
- 기존 alias와 공용 자산 사용

디자인 검증:
- Figma screenshot과 구현 screenshot을 나란히 비교
- spacing, typography, icon, visual card, header/footer 위치를 체크
- 임의 아이콘/대체 도형 사용 금지
- Figma asset을 쓰지 못하면 TODO로 명시

검증:
- typecheck 통과
- build 가능한 경우 build 통과
- 중복 컴포넌트 최소화
- TODO는 명확한 owner/context 포함
```

### 추천 워크플로우

| 단계 | 작업 |
|---|---|
| 1 | Figma selection 분석 |
| 2 | Figma screenshot 저장 |
| 3 | 기존 코드베이스 구조 분석 |
| 4 | A4 수준 입력으로 구현 |
| 5 | typecheck/build 실행 |
| 6 | 구현 screenshot 캡처 |
| 7 | Figma vs 구현 screenshot 비교 |
| 8 | spacing/typography/icon/visual card 재작업 |
| 9 | 접근성, 중복, TODO 리뷰 |
| 10 | 실제 링크/데이터 연결 후 PR |

## 11. 다음 실험 제안

- Playwright screenshot 기반 Figma 시각 회귀 테스트 추가
- Figma screenshot과 구현 screenshot의 차이를 기준으로 재생성하는 실험
- 실제 TanStack Router route에 편입하는 실험
- Figma asset URL을 로컬 asset으로 내려받아 사용하는 실험
- 디자인 시스템 토큰을 입력으로 추가했을 때 fidelity가 개선되는지 비교
- A4 + visual QA 기준을 명시했을 때 점수 변화 측정
