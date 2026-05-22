import { Link, Outlet, useRouterState } from "@tanstack/react-router";

export function RootLayout() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const isExperimentPage = pathname.startsWith("/experiments/");

  if (isExperimentPage) {
    return <Outlet />;
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-950">
      <header className="border-b border-slate-200 bg-white/85 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4">
          <Link className="text-sm font-semibold tracking-[0.24em] text-slate-900 uppercase" to="/">
            Iris Experiments
          </Link>
          <nav className="flex items-center gap-1 text-sm text-slate-600">
            <Link
              activeProps={{ className: "bg-slate-950 text-white" }}
              className="rounded-full px-4 py-2 transition hover:bg-slate-100"
              to="/"
            >
              Portfolio Hero
            </Link>
            <Link
              activeProps={{ className: "bg-slate-950 text-white" }}
              className="rounded-full px-4 py-2 transition hover:bg-slate-100"
              to="/stack"
            >
              Stack
            </Link>
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-5 py-8">
        <Outlet />
      </main>
    </div>
  );
}
