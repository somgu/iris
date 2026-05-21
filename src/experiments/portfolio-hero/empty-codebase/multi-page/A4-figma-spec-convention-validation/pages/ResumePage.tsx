import { Section } from "../ui/Section";

export function ResumePage() {
  return (
    <Section labelledBy="resume-title">
      <p className="text-sm font-bold text-violet-500">Resume</p>
      <h1 className="mt-4 text-4xl font-black" id="resume-title">이력서</h1>
      <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-500">TODO(portfolio): 실제 이력서 다운로드 또는 상세 경력 페이지를 연결한다.</p>
    </Section>
  );
}
