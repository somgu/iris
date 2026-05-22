import type { QueryClient } from "@tanstack/react-query";
import { createRootRouteWithContext, createRoute, createRouter } from "@tanstack/react-router";

import { RootLayout } from "@/components/root-layout";
import { PortfolioHeroExperimentPage } from "@/routes/portfolio-hero-experiment-page";
import { HomePage } from "@/routes/home-page";
import { StackPage } from "@/routes/stack-page";

type RouterContext = {
  queryClient: QueryClient;
};

const rootRoute = createRootRouteWithContext<RouterContext>()({
  component: RootLayout,
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: HomePage,
});

const stackRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/stack",
  component: StackPage,
});

const portfolioHeroExperimentRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/experiments/$experimentId",
  component: PortfolioHeroExperimentPage,
});

const routeTree = rootRoute.addChildren([indexRoute, stackRoute, portfolioHeroExperimentRoute]);

export const router = createRouter({
  routeTree,
  context: {
    queryClient: undefined!,
  },
  defaultPreload: "intent",
  defaultStructuralSharing: true,
  scrollRestoration: true,
});

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}
