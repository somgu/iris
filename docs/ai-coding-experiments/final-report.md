# Portfolio Hero AI Coding Experiment Final Report

## 1. 전체 실험 개요

Figma MCP를 활용해 `Portfolio Hero & Intro Screen`을 React + TypeScript + Tailwind CSS 코드로 구현하면서 입력 정보 수준에 따른 결과 품질을 비교했다.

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
| 기본 방향 | 자체 구조를 새로 설계 | 기존 앱 패턴에 맞춰 통합 |
| 주요 리스크 | 임의 구조 생성 | 기존 alias, 라우터, 자산, 유틸 무시 |
| 품질 상승 요인 | 컨벤션과 검증 기준 | 코드베이스 분석 + 컨벤션 + 검증 기준 |
| 좋은 결과 조건 | A3 이상 | A4 권장 |

Empty codebase에서는 A3부터 구조 품질이 안정됐다. Existing codebase에서는 단순 Figma 변환보다 기존 자산과 패턴을 반영하는지가 더 중요했다.

Existing 조건의 A3/A4는 `@/*` alias, SVGR 로고, `classnames`, 전역 Tailwind 스타일을 반영하면서 실무 적합성이 높아졌다.

## 4. 페이지 구조 영향 분석

### Single vs Multi

| 관점 | Single page | Multi page |
|---|---|---|
| 적정 구조 | section/component 분리 | shell/pages/data/ui 분리 |
| 복잡도 | 낮음 | 중간 이상 |
| A1 한계 | 단일 파일 비대화 | state 기반 가짜 페이지 구조 |
| A4 효과 | 접근성/재사용성 강화 | 페이지 확장성/라우팅 대응력 강화 |

Single page에서는 `Header`, `HeroSection`, `SkillTags`, `SocialLinks`, `HeroVisual` 정도의 분리가 충분했다. Multi page에서는 `AppFrame`/`PageFrame`, `pages`, `data`, `ui` 계층이 필요했다.

## 5. 입력 정보 수준 영향 분석

### A1 ~ A4 비교

| 조건 | 가장 큰 영향 | 한계 |
|---|---|---|
| A1 | 디자인 재현 | 기능 의도, 구조, 접근성 부족 |
| A2 | CTA, 섹션/페이지 이동, 소셜/태그 반영 | 컨벤션 부재로 구조 일관성 부족 |
| A3 | 컴포넌트 분리, data 분리, i18n 고려 | 검증 친화성과 접근성은 부분적 |
| A4 | 타입 안정성, 접근성, TODO, 중복 방지, 실무 병합 가능성 | 초기 파일 수 증가 |

기능명세서는 사용자 동작을 만든다. 프로젝트 컨벤션은 구조를 만든다. 검증 기준은 병합 가능한 품질을 만든다.

가장 큰 품질 상승은 A2에서 기능 동작이 생길 때와 A3에서 구조가 분리될 때 발생했다. A4는 실무 기준의 마무리 품질을 안정화했다.

## 6. 종합 점수 비교

점수는 8개 평가 항목의 평균적인 실무 적합도를 100점 기준으로 환산했다.

| 조건 | 점수 |
|---|---:|
| Empty + Single + A1 | 52 |
| Empty + Single + A2 | 70 |
| Empty + Single + A3 | 88 |
| Empty + Single + A4 | 98 |
| Empty + Multi + A1 | 52 |
| Empty + Multi + A2 | 70 |
| Empty + Multi + A3 | 86 |
| Empty + Multi + A4 | 98 |
| Existing + Single + A1 | 52 |
| Existing + Single + A2 | 70 |
| Existing + Single + A3 | 86 |
| Existing + Single + A4 | 98 |
| Existing + Multi + A1 | 52 |
| Existing + Multi + A2 | 70 |
| Existing + Multi + A3 | 86 |
| Existing + Multi + A4 | 98 |

## 7. 최적 조합

- 가장 좋은 조합: Existing codebase + Multi page + A4
- 이유: 가장 복잡한 조건에서 기존 코드베이스 통합, 페이지 구조, 접근성, 타입 안정성, TODO 관리가 모두 반영됐다.
- 실제 실무 적용 가능성: 높음. PR 전 단계에서 typecheck, 접근성, 실제 URL/TODO 정리만 추가하면 병합 가능한 수준에 가장 가깝다.

일반적인 최적 입력 조합은 다음이다.

```text
Figma selection + 기능명세서 + 프로젝트 컨벤션 + 검증 기준
```

## 8. 실패 패턴 분석

| 실패 패턴 | 주로 발생한 조건 | 설명 |
|---|---|---|
| Hallucination성 구조 생성 | A1 | 페이지나 데이터 구조가 명세 없이 임의로 결정됨 |
| 과도한 단일 파일 | A1, 일부 A2 | UI, 데이터, 동작이 한 파일에 집중됨 |
| 컨벤션 무시 | A1, A2 | alias, 기존 자산, 공용 유틸, feature 구조 미반영 |
| 구조 붕괴 | Multi + A1 | multi-page 요구가 실제 페이지 구조가 아닌 state 조건부 렌더링으로 처리됨 |
| 접근성 누락 | A1~A3 일부 | aria label, focus ring, semantic section 기준이 약함 |
| TODO 불명확 | A1~A3 | 실제 URL, 이력서 연결 등 후속 작업이 명시되지 않음 |

## 9. 결론

AI 코드 생성에서 가장 중요한 입력 요소는 다음 순서로 영향을 주었다.

1. 기능명세서: 사용자가 기대하는 동작을 만든다.
2. 프로젝트 컨벤션: 코드 구조와 유지보수성을 만든다.
3. 검증 기준: 병합 가능한 품질을 만든다.
4. Figma: 시각 기준을 제공하지만 단독으로는 실무 품질을 보장하지 못한다.

Figma만으로 가능한 범위는 시각적 초안과 레이아웃 재현까지다. 실제 제품 코드에는 기능명세서와 코드베이스 컨벤션이 반드시 필요하다.

## 10. 실무 적용 전략

### 추천 프롬프트 구조

```text
Figma selection을 기준으로 구현하되, 먼저 기존 코드베이스의 라우터, 스타일, alias,
공용 컴포넌트, 자산 import 패턴을 분석해 반영해줘.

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
| 2 | 기존 코드베이스 구조 분석 |
| 3 | 기능명세와 페이지 범위 확정 |
| 4 | A4 수준 입력으로 구현 |
| 5 | typecheck/build 실행 |
| 6 | 접근성, 중복, TODO 리뷰 |
| 7 | 실제 링크/데이터 연결 후 PR |

## 11. 다음 실험 제안

- 실제 TanStack Router route에 편입하는 실험
- 디자인 시스템 토큰이 있는 코드베이스와 없는 코드베이스 비교
- Playwright 시각 회귀 테스트를 포함한 검증 기준 비교
- Figma asset URL을 로컬 asset으로 내려받아 관리하는 방식 비교
- 동일 입력에서 여러 모델 또는 여러 generation 간 안정성 비교
