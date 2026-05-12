import { queryOptions } from "@tanstack/react-query";

import { api } from "@/lib/api";

const packages = [
  "react",
  "typescript",
  "tailwindcss",
  "@tanstack/react-query",
  "@tanstack/react-router",
  "axios",
  "classnames",
  "qs",
  "oxfmt",
  "eslint",
  "vite-plugin-svgr",
] as const;

export const starterSnapshotQueryOptions = queryOptions({
  queryKey: ["starter-snapshot"],
  queryFn: async () => {
    await new Promise((resolve) => {
      window.setTimeout(resolve, 120);
    });

    return {
      packages,
      exampleUri: api.getUri({
        url: "/starter",
        params: {
          packages,
          template: "vite-react-ts",
        },
      }),
    };
  },
});
