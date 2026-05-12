const tools = [
  "React 19",
  "TypeScript 5",
  "Vite 7",
  "Tailwind CSS 4",
  "TanStack React Query",
  "TanStack React Router",
  "Axios",
  "classnames",
  "qs",
  "oxfmt",
  "ESLint",
  "vite-plugin-svgr",
] as const;

export function StackPage() {
  return (
    <section className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
      <article className="rounded-[2rem] border border-slate-200 bg-white/85 p-6 shadow-[0_18px_60px_rgba(15,23,42,0.08)] backdrop-blur">
        <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Project shape</p>
        <ul className="mt-5 space-y-4 text-sm leading-6 text-slate-700">
          <li>`src/router.tsx` keeps route registration in one place.</li>
          <li>`src/lib/api.ts` centralizes Axios defaults and query encoding.</li>
          <li>`src/styles.css` holds Tailwind imports plus a minimal design system.</li>
        </ul>
      </article>

      <article className="rounded-[2rem] border border-slate-950 bg-slate-950 p-6 text-white shadow-[0_24px_120px_rgba(15,23,42,0.18)]">
        <p className="text-sm uppercase tracking-[0.3em] text-sky-200">Installed stack</p>
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          {tools.map((tool) => (
            <div
              key={tool}
              className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-200"
            >
              {tool}
            </div>
          ))}
        </div>
      </article>
    </section>
  );
}
