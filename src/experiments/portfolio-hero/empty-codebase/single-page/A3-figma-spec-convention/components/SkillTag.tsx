type SkillTagProps = {
  children: string;
};

export function SkillTag({ children }: SkillTagProps) {
  return (
    <li className="rounded-2xl border border-violet-100 bg-white px-4 py-2 text-sm font-bold text-slate-600 shadow-xl shadow-violet-500/10">
      {children}
    </li>
  );
}
