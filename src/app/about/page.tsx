import type { Metadata } from "next";
import AppointmentCTA from "@/components/AppointmentCTA";
import HeritageSection from "@/components/HeritageSection";
import PageIntro from "@/components/PageIntro";

export const metadata: Metadata = {
  title: "ブランドについて",
  description: "時ノ匠の設計思想、工房の姿勢、精密時計づくりへの考え方をご紹介します。",
};

const principles = [
  ["Measure", "測る", "美しさを感覚だけに任せず、ケース径、針長、重量配分、歩度を記録しながら整えます。"],
  ["Refine", "削る", "装飾を足すより、稜線と余白を磨く。腕元で静かに残る存在感を目指します。"],
  ["Maintain", "継ぐ", "分解掃除と部品供給を前提に、長く整備できる構造を設計の中心に置きます。"],
];

export default function AboutPage() {
  return (
    <>
      <PageIntro
        eyebrow="About"
        title="精度と余白、そのあいだにある日本の時計。"
        lead="時ノ匠は、機械式時計を単なる装身具ではなく、日々の所作を整える精密な道具として考える架空の高級時計ブランドです。"
      />
      <HeritageSection />
      <section className="section-shell">
        <div className="grid gap-4 md:grid-cols-3">
          {principles.map(([label, title, text]) => (
            <article key={label} className="principle-card reveal-panel">
              <span>{label}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>
      <AppointmentCTA />
    </>
  );
}
