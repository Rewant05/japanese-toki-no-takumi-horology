import type { Metadata } from "next";
import AppointmentCTA from "@/components/AppointmentCTA";
import CraftsmanshipTimeline from "@/components/CraftsmanshipTimeline";
import PageIntro from "@/components/PageIntro";

export const metadata: Metadata = {
  title: "匠の技",
  description: "意匠設計、手組み、研磨、検査まで、時ノ匠のクラフツマンシップをご紹介します。",
};

const craftBlocks = [
  {
    label: "Dial",
    title: "文字盤の深度",
    text: "琺瑯、ラッカー、サンドブラスト、微細彫刻をモデルごとに使い分け、光が面で跳ねず、奥へ沈むような質感を整えます。",
  },
  {
    label: "Hands",
    title: "針と植字",
    text: "針の先端を目盛りの内側へわずかに収め、時刻が読みやすく、同時に余白を壊さない長さへ調整します。",
  },
  {
    label: "Finish",
    title: "面取りと研磨",
    text: "鏡面と筋目の境界に丸みを出しすぎず、光が一瞬だけ金属の角に残る状態まで手で追い込みます。",
  },
];

export default function CraftsmanshipPage() {
  return (
    <>
      <PageIntro
        eyebrow="Craftsmanship"
        title="手作業は、精度を曖昧にしないためにある。"
        lead="時ノ匠の工房では、手仕事を情緒ではなく精密調整の手段として扱います。測り、組み、観察し、必要な箇所だけを磨く。その繰り返しです。"
      />
      <section className="section-shell">
        <div className="grid gap-4 md:grid-cols-3">
          {craftBlocks.map((block) => (
            <article key={block.label} className="principle-card reveal-panel">
              <span>{block.label}</span>
              <h3>{block.title}</h3>
              <p>{block.text}</p>
            </article>
          ))}
        </div>
      </section>
      <CraftsmanshipTimeline />
      <AppointmentCTA />
    </>
  );
}
