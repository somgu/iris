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
import FullEmptyMultiA1 from "./full-spec/empty-codebase/multi-page/A1-figma-only/PortfolioFullSpecEmptyMultiA1";
import FullEmptyMultiA2 from "./full-spec/empty-codebase/multi-page/A2-figma-spec/PortfolioFullSpecEmptyMultiA2";
import FullEmptyMultiA3 from "./full-spec/empty-codebase/multi-page/A3-figma-spec-convention/PortfolioFullSpecEmptyMultiA3";
import FullEmptyMultiA4 from "./full-spec/empty-codebase/multi-page/A4-figma-spec-convention-validation/PortfolioFullSpecEmptyMultiA4";
import FullEmptySingleA1 from "./full-spec/empty-codebase/single-page/A1-figma-only/PortfolioFullSpecEmptySingleA1";
import FullEmptySingleA2 from "./full-spec/empty-codebase/single-page/A2-figma-spec/PortfolioFullSpecEmptySingleA2";
import FullEmptySingleA3 from "./full-spec/empty-codebase/single-page/A3-figma-spec-convention/PortfolioFullSpecEmptySingleA3";
import FullEmptySingleA4 from "./full-spec/empty-codebase/single-page/A4-figma-spec-convention-validation/PortfolioFullSpecEmptySingleA4";
import FullExistingMultiA1 from "./full-spec/existing-codebase/multi-page/A1-figma-only/PortfolioFullSpecExistingMultiA1";
import FullExistingMultiA2 from "./full-spec/existing-codebase/multi-page/A2-figma-spec/PortfolioFullSpecExistingMultiA2";
import FullExistingMultiA3 from "./full-spec/existing-codebase/multi-page/A3-figma-spec-convention/PortfolioFullSpecExistingMultiA3";
import FullExistingMultiA4 from "./full-spec/existing-codebase/multi-page/A4-figma-spec-convention-validation/PortfolioFullSpecExistingMultiA4";
import FullExistingSingleA1 from "./full-spec/existing-codebase/single-page/A1-figma-only/PortfolioFullSpecExistingSingleA1";
import FullExistingSingleA2 from "./full-spec/existing-codebase/single-page/A2-figma-spec/PortfolioFullSpecExistingSingleA2";
import FullExistingSingleA3 from "./full-spec/existing-codebase/single-page/A3-figma-spec-convention/PortfolioFullSpecExistingSingleA3";
import FullExistingSingleA4 from "./full-spec/existing-codebase/single-page/A4-figma-spec-convention-validation/PortfolioFullSpecExistingSingleA4";

export type PortfolioHeroExperiment = {
  id: string;
  title: string;
  spec: "Reduced spec" | "Full spec";
  group: "Empty codebase" | "Existing codebase";
  pageMode: "Single page" | "Multi page";
  variant: "A1" | "A2" | "A3" | "A4";
  prompt: string;
  Component: ComponentType;
};

const promptByVariant = {
  A1: "Figma only",
  A2: "Figma + feature spec",
  A3: "Figma + feature spec + convention",
  A4: "Figma + feature spec + convention + validation",
} as const;

function makeExperiment(
  id: string,
  spec: PortfolioHeroExperiment["spec"],
  group: PortfolioHeroExperiment["group"],
  pageMode: PortfolioHeroExperiment["pageMode"],
  variant: PortfolioHeroExperiment["variant"],
  Component: ComponentType,
): PortfolioHeroExperiment {
  const shortTitle = `${group} / ${pageMode} / ${variant}`;

  return {
    id,
    title: spec === "Full spec" ? `Full spec / ${shortTitle}` : shortTitle,
    spec,
    group,
    pageMode,
    variant,
    prompt: promptByVariant[variant],
    Component,
  };
}

export const portfolioHeroExperiments = [
  makeExperiment("empty-single-a1", "Reduced spec", "Empty codebase", "Single page", "A1", EmptySingleA1),
  makeExperiment("empty-single-a2", "Reduced spec", "Empty codebase", "Single page", "A2", EmptySingleA2),
  makeExperiment("empty-single-a3", "Reduced spec", "Empty codebase", "Single page", "A3", EmptySingleA3),
  makeExperiment("empty-single-a4", "Reduced spec", "Empty codebase", "Single page", "A4", EmptySingleA4),
  makeExperiment("empty-multi-a1", "Reduced spec", "Empty codebase", "Multi page", "A1", EmptyMultiA1),
  makeExperiment("empty-multi-a2", "Reduced spec", "Empty codebase", "Multi page", "A2", EmptyMultiA2),
  makeExperiment("empty-multi-a3", "Reduced spec", "Empty codebase", "Multi page", "A3", EmptyMultiA3),
  makeExperiment("empty-multi-a4", "Reduced spec", "Empty codebase", "Multi page", "A4", EmptyMultiA4),
  makeExperiment("existing-single-a1", "Reduced spec", "Existing codebase", "Single page", "A1", ExistingSingleA1),
  makeExperiment("existing-single-a2", "Reduced spec", "Existing codebase", "Single page", "A2", ExistingSingleA2),
  makeExperiment("existing-single-a3", "Reduced spec", "Existing codebase", "Single page", "A3", ExistingSingleA3),
  makeExperiment("existing-single-a4", "Reduced spec", "Existing codebase", "Single page", "A4", ExistingSingleA4),
  makeExperiment("existing-multi-a1", "Reduced spec", "Existing codebase", "Multi page", "A1", ExistingMultiA1),
  makeExperiment("existing-multi-a2", "Reduced spec", "Existing codebase", "Multi page", "A2", ExistingMultiA2),
  makeExperiment("existing-multi-a3", "Reduced spec", "Existing codebase", "Multi page", "A3", ExistingMultiA3),
  makeExperiment("existing-multi-a4", "Reduced spec", "Existing codebase", "Multi page", "A4", ExistingMultiA4),
  makeExperiment("full-empty-single-a1", "Full spec", "Empty codebase", "Single page", "A1", FullEmptySingleA1),
  makeExperiment("full-empty-single-a2", "Full spec", "Empty codebase", "Single page", "A2", FullEmptySingleA2),
  makeExperiment("full-empty-single-a3", "Full spec", "Empty codebase", "Single page", "A3", FullEmptySingleA3),
  makeExperiment("full-empty-single-a4", "Full spec", "Empty codebase", "Single page", "A4", FullEmptySingleA4),
  makeExperiment("full-empty-multi-a1", "Full spec", "Empty codebase", "Multi page", "A1", FullEmptyMultiA1),
  makeExperiment("full-empty-multi-a2", "Full spec", "Empty codebase", "Multi page", "A2", FullEmptyMultiA2),
  makeExperiment("full-empty-multi-a3", "Full spec", "Empty codebase", "Multi page", "A3", FullEmptyMultiA3),
  makeExperiment("full-empty-multi-a4", "Full spec", "Empty codebase", "Multi page", "A4", FullEmptyMultiA4),
  makeExperiment(
    "full-existing-single-a1",
    "Full spec",
    "Existing codebase",
    "Single page",
    "A1",
    FullExistingSingleA1,
  ),
  makeExperiment(
    "full-existing-single-a2",
    "Full spec",
    "Existing codebase",
    "Single page",
    "A2",
    FullExistingSingleA2,
  ),
  makeExperiment(
    "full-existing-single-a3",
    "Full spec",
    "Existing codebase",
    "Single page",
    "A3",
    FullExistingSingleA3,
  ),
  makeExperiment(
    "full-existing-single-a4",
    "Full spec",
    "Existing codebase",
    "Single page",
    "A4",
    FullExistingSingleA4,
  ),
  makeExperiment(
    "full-existing-multi-a1",
    "Full spec",
    "Existing codebase",
    "Multi page",
    "A1",
    FullExistingMultiA1,
  ),
  makeExperiment(
    "full-existing-multi-a2",
    "Full spec",
    "Existing codebase",
    "Multi page",
    "A2",
    FullExistingMultiA2,
  ),
  makeExperiment(
    "full-existing-multi-a3",
    "Full spec",
    "Existing codebase",
    "Multi page",
    "A3",
    FullExistingMultiA3,
  ),
  makeExperiment(
    "full-existing-multi-a4",
    "Full spec",
    "Existing codebase",
    "Multi page",
    "A4",
    FullExistingMultiA4,
  ),
] satisfies PortfolioHeroExperiment[];

export function getPortfolioHeroExperiment(id: string) {
  return portfolioHeroExperiments.find((experiment) => experiment.id === id);
}
