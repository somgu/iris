import { Section } from "../ui/Section";

export function ContactPage() {
  return (
    <Section labelledBy="contact-title">
      <p className="text-sm font-bold text-violet-500">Contact</p>
      <h1 className="mt-4 text-4xl font-black" id="contact-title">연락처</h1>
      <a className="mt-6 inline-flex rounded-2xl bg-violet-500 px-6 py-3 font-bold text-white focus:outline-none focus:ring-2 focus:ring-violet-500 focus:ring-offset-2" href="mailto:hello@example.com">hello@example.com</a>
    </Section>
  );
}
