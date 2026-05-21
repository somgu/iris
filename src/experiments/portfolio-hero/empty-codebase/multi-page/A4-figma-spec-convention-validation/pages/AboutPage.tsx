import { Section } from "../ui/Section";

export function AboutPage() {
  return (
    <Section labelledBy="about-title">
      <p className="text-sm font-bold text-violet-500">About</p>
      <h1 className="mt-4 text-4xl font-black" id="about-title">자기소개</h1>
      <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-500">제품의 목적과 사용자의 흐름을 이해하고 구현 품질로 연결하는 개발자입니다.</p>
    </Section>
  );
}
