import type { SkillItem } from "../data/content";

type SkillListProps = {
  items: SkillItem[];
};

export function SkillList({ items }: SkillListProps) {
  return (
    <ul aria-label="주요 기술 역량" className="flex flex-wrap gap-3 pt-4">
      {items.map((item) => (
        <li className="inline-flex items-center gap-2 rounded-2xl border border-violet-100 bg-white px-4 py-2 text-sm font-bold text-slate-600 shadow-xl shadow-violet-500/10" key={item.label}>
          <span aria-hidden="true" className="text-violet-500">
            {item.symbol}
          </span>
          {item.label}
        </li>
      ))}
    </ul>
  );
}
