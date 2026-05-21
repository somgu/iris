import { Section } from "../ui/Section";

export function ResumePage() {
  return (
    <Section labelledBy="resume-title">
      <p className="text-sm font-bold text-violet-500">Resume</p>
      <h1 className="mt-4 text-4xl font-black" id="resume-title">이력서</h1>
      <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-500">TODO(portfolio): 실제 이력서 파일 또는 외부 이력서 URL을 연결한다.</p>
    </Section>
  );
}
