import { Section } from "../ui/Section";

export function AboutPage() {
  return (
    <Section labelledBy="about-title">
      <p className="text-sm font-bold text-violet-500">About</p>
      <h1 className="mt-4 text-4xl font-black" id="about-title">자기소개</h1>
      <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-500">기능과 화면을 사용자 흐름으로 연결하고, 구현 결과를 장기적으로 관리 가능한 코드로 남기는 데 집중합니다.</p>
    </Section>
  );
}
