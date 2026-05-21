export function HeroArtwork() {
  return (
    <div aria-hidden="true" className="relative hidden min-h-[520px] justify-end lg:flex">
      <span className="absolute right-0 top-12 size-32 rounded-full border-[12px] border-violet-500/10" />
      <span className="absolute bottom-12 left-12 size-20 rotate-12 rounded-3xl bg-violet-500/5" />
      <span className="absolute left-0 top-1/2 size-7 -translate-y-1/2 rounded-full bg-slate-300" />
      <div className="relative aspect-[4/5] w-full max-w-[450px] overflow-hidden rounded-[40px] border-8 border-white bg-violet-50 shadow-2xl shadow-slate-900/20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_60%_25%,rgba(139,92,246,0.18),transparent_34%)]" />
        <div className="absolute right-10 top-16 size-28 rotate-12 rounded-[36px] border-[10px] border-violet-200/40 bg-white/40" />
        <div className="absolute bottom-8 left-8 right-[-74px] h-[206px] rounded-3xl border border-white/40 bg-white/80 backdrop-blur-xl">
          <div className="absolute left-5 top-1/2 flex -translate-y-1/2">
            <span className="mr-[-12px] size-9 rounded-full border-2 border-white bg-yellow-400" />
            <span className="mr-[-12px] size-9 rounded-full border-2 border-white bg-violet-400" />
            <span className="size-9 rounded-full border-2 border-white bg-violet-200" />
          </div>
        </div>
      </div>
    </div>
  );
}
