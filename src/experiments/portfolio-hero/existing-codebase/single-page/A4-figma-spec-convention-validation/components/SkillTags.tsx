import type { SkillTag } from "../data/content";

type SkillTagsProps = {
  skills: readonly SkillTag[];
};

export function SkillTags({ skills }: SkillTagsProps) {
  return (
    <ul aria-label="기술 태그" className="flex flex-wrap gap-3">
      {skills.map((skill) => (
        <li className="inline-flex items-center gap-2 rounded-2xl border border-violet-100 bg-white px-4 py-2 text-sm font-bold text-slate-600 shadow-xl shadow-violet-500/10" key={skill.label}>
          <span aria-hidden="true" className="text-violet-500">{skill.marker}</span>
          {skill.label}
        </li>
      ))}
    </ul>
  );
}
