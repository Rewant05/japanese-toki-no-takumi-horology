import type { Metadata } from "next";
import AppointmentCTA from "@/components/AppointmentCTA";
import MovementBreakdown from "@/components/MovementBreakdown";
import PageIntro from "@/components/PageIntro";

export const metadata: Metadata = {
  title: "ムーブメント",
  description: "時ノ匠の機械式ムーブメント、香箱、輪列、テンプ、調整思想をご紹介します。",
};

const movementNotes = [
  ["Frequency", "毎時 28,800 振動を中心に、モデルごとの用途に合わせて脱進機を調整します。"],
  ["Reserve", "60 時間以上の実用的な持続時間を確保し、巻き終わりのトルク変化を抑えます。"],
  ["Regulation", "文字盤上、裏、竜頭上など複数姿勢で歩度を測定し、平均日差 -2 から +4 秒を目標にします。"],
  ["Service", "消耗部品の交換と分解掃除で性能を戻せるよう、独自部品の供給記録を管理します。"],
];

export default function MovementPage() {
  return (
    <>
      <PageIntro
        eyebrow="Movement"
        title="見えない摩擦を、一本ずつ減らす。"
        lead="時計の美しさは、外装だけでは完結しません。時ノ匠は、巻き心地、秒針の運び、長期整備性までをムーブメント設計の一部と捉えます。"
      />
      <MovementBreakdown />
      <section className="section-shell">
        <div className="grid gap-4 md:grid-cols-2">
          {movementNotes.map(([label, text]) => (
            <article key={label} className="principle-card reveal-panel">
              <span>{label}</span>
              <h3>{label}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>
      <AppointmentCTA />
    </>
  );
}
