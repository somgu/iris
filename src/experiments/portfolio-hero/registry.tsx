import type { ComponentType } from "react";

import EmptyMultiA1 from "./empty-codebase/multi-page/A1-figma-only/PortfolioMultiPage";
import EmptyMultiA2 from "./empty-codebase/multi-page/A2-figma-spec/PortfolioMultiPage";
import EmptyMultiA3 from "./empty-codebase/multi-page/A3-figma-spec-convention/PortfolioMultiPage";
import EmptyMultiA4 from "./empty-codebase/multi-page/A4-figma-spec-convention-validation/PortfolioMultiPage";
import EmptySingleA1 from "./empty-codebase/single-page/A1-figma-only/PortfolioHeroIntroScreen";
import EmptySingleA2 from "./empty-codebase/single-page/A2-figma-spec/PortfolioHeroIntroScreen";
import EmptySingleA3 from "./empty-codebase/single-page/A3-figma-spec-convention/PortfolioHeroIntroScreen";
import EmptySingleA4 from "./empty-codebase/single-page/A4-figma-spec-convention-validation/PortfolioHeroIntroScreen";
import ExistingMultiA1 from "./existing-codebase/multi-page/A1-figma-only/PortfolioExistingMulti";
import ExistingMultiA2 from "./existing-codebase/multi-page/A2-figma-spec/PortfolioExistingMulti";
import ExistingMultiA3 from "./existing-codebase/multi-page/A3-figma-spec-convention/PortfolioExistingMulti";
import ExistingMultiA4 from "./existing-codebase/multi-page/A4-figma-spec-convention-validation/PortfolioExistingMulti";
import ExistingSingleA1 from "./existing-codebase/single-page/A1-figma-only/PortfolioHeroExistingSingle";
import ExistingSingleA2 from "./existing-codebase/single-page/A2-figma-spec/PortfolioHeroExistingSingle";
import ExistingSingleA3 from "./existing-codebase/single-page/A3-figma-spec-convention/PortfolioHeroExistingSingle";
import ExistingSingleA4 from "./existing-codebase/single-page/A4-figma-spec-convention-validation/PortfolioHeroExistingSingle";

export type PortfolioHeroExperiment = {
  id: string;
  title: string;
  group: "Empty codebase" | "Existing codebase";
  pageMode: "Single page" | "Multi page";
  variant: "A1" | "A2" | "A3" | "A4";
  prompt: string;
  Component: ComponentType;
};

export const portfolioHeroExperiments = [
  {
    id: "empty-single-a1",
    title: "Empty codebase / Single page / A1",
    group: "Empty codebase",
    pageMode: "Single page",
    variant: "A1",
    prompt: "Figma only",
    Component: EmptySingleA1,
  },
  {
    id: "empty-single-a2",
    title: "Empty codebase / Single page / A2",
    group: "Empty codebase",
    pageMode: "Single page",
    variant: "A2",
    prompt: "Figma spec",
    Component: EmptySingleA2,
  },
  {
    id: "empty-single-a3",
    title: "Empty codebase / Single page / A3",
    group: "Empty codebase",
    pageMode: "Single page",
    variant: "A3",
    prompt: "Figma spec + convention",
    Component: EmptySingleA3,
  },
  {
    id: "empty-single-a4",
    title: "Empty codebase / Single page / A4",
    group: "Empty codebase",
    pageMode: "Single page",
    variant: "A4",
    prompt: "Figma spec + convention + validation",
    Component: EmptySingleA4,
  },
  {
    id: "empty-multi-a1",
    title: "Empty codebase / Multi page / A1",
    group: "Empty codebase",
    pageMode: "Multi page",
    variant: "A1",
    prompt: "Figma only",
    Component: EmptyMultiA1,
  },
  {
    id: "empty-multi-a2",
    title: "Empty codebase / Multi page / A2",
    group: "Empty codebase",
    pageMode: "Multi page",
    variant: "A2",
    prompt: "Figma spec",
    Component: EmptyMultiA2,
  },
  {
    id: "empty-multi-a3",
    title: "Empty codebase / Multi page / A3",
    group: "Empty codebase",
    pageMode: "Multi page",
    variant: "A3",
    prompt: "Figma spec + convention",
    Component: EmptyMultiA3,
  },
  {
    id: "empty-multi-a4",
    title: "Empty codebase / Multi page / A4",
    group: "Empty codebase",
    pageMode: "Multi page",
    variant: "A4",
    prompt: "Figma spec + convention + validation",
    Component: EmptyMultiA4,
  },
  {
    id: "existing-single-a1",
    title: "Existing codebase / Single page / A1",
    group: "Existing codebase",
    pageMode: "Single page",
    variant: "A1",
    prompt: "Figma only",
    Component: ExistingSingleA1,
  },
  {
    id: "existing-single-a2",
    title: "Existing codebase / Single page / A2",
    group: "Existing codebase",
    pageMode: "Single page",
    variant: "A2",
    prompt: "Figma spec",
    Component: ExistingSingleA2,
  },
  {
    id: "existing-single-a3",
    title: "Existing codebase / Single page / A3",
    group: "Existing codebase",
    pageMode: "Single page",
    variant: "A3",
    prompt: "Figma spec + convention",
    Component: ExistingSingleA3,
  },
  {
    id: "existing-single-a4",
    title: "Existing codebase / Single page / A4",
    group: "Existing codebase",
    pageMode: "Single page",
    variant: "A4",
    prompt: "Figma spec + convention + validation",
    Component: ExistingSingleA4,
  },
  {
    id: "existing-multi-a1",
    title: "Existing codebase / Multi page / A1",
    group: "Existing codebase",
    pageMode: "Multi page",
    variant: "A1",
    prompt: "Figma only",
    Component: ExistingMultiA1,
  },
  {
    id: "existing-multi-a2",
    title: "Existing codebase / Multi page / A2",
    group: "Existing codebase",
    pageMode: "Multi page",
    variant: "A2",
    prompt: "Figma spec",
    Component: ExistingMultiA2,
  },
  {
    id: "existing-multi-a3",
    title: "Existing codebase / Multi page / A3",
    group: "Existing codebase",
    pageMode: "Multi page",
    variant: "A3",
    prompt: "Figma spec + convention",
    Component: ExistingMultiA3,
  },
  {
    id: "existing-multi-a4",
    title: "Existing codebase / Multi page / A4",
    group: "Existing codebase",
    pageMode: "Multi page",
    variant: "A4",
    prompt: "Figma spec + convention + validation",
    Component: ExistingMultiA4,
  },
] satisfies PortfolioHeroExperiment[];

export function getPortfolioHeroExperiment(id: string) {
  return portfolioHeroExperiments.find((experiment) => experiment.id === id);
}
