import type { Metadata } from "next";
import { caseStudies } from "@/content/case-studies";
import { CaseStudyEntries } from "@/components/work/CaseStudyEntries";

export const metadata: Metadata = { title: "Work" };

const supportingExperience = [
  {
    title: "UBC student programme",
    description:
      "As Senior Collegia Advisor, I led seven advisors supporting commuting students. New operating guidelines halved programme delivery time, and participation rose 93% across 28 programmes serving 280 students.",
  },
  {
    title: "Trulioo",
    description:
      "Learning and development co-op. I used employee performance data and 21 feedback surveys to prioritise content for a 240-module learning hub; course completion rose 181% and software adoption 75%.",
  },
  {
    title: "Association for Empowerment of Persons with Disabilities",
    description:
      "Behavioural research with 30 people with disabilities, applying ideas such as loss aversion, the intention–action gap and learned helplessness to disaster-risk communication and livelihood support. I also secured $4K+ across five funding proposals.",
  },
  {
    title: "University Canada West",
    description:
      "I redesigned academic-integrity audit and reporting workflows across 2,000+ cases, improving processing efficiency by 30% and tripling reporting throughput.",
  },
];

export default function WorkPage() {
  return (
    <>
      <section className="collection-intro" aria-labelledby="work-title">
        <h1 id="work-title">Work</h1>
        <p>
          Research and analytics at Decision Lab, and the experience that came before it.
        </p>
      </section>

      <CaseStudyEntries studies={caseStudies.filter((study) => study.category === "professional")} label="Professional work" />
      <p className="collection-note">Client details are anonymised to respect confidentiality, except the published BritCham education report.</p>

      <section className="supporting-experience" aria-labelledby="supporting-title">
        <div className="section-heading">
          <p className="eyebrow">Supporting experience</p>
          <h2 id="supporting-title">Earlier experience</h2>
        </div>
        <div className="supporting-grid">
          {supportingExperience.map((item) => (
            <article key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
