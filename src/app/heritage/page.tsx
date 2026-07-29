import type { Metadata } from "next";
import AppointmentCTA from "@/components/AppointmentCTA";
import HeritageSection from "@/components/HeritageSection";
import PageIntro from "@/components/PageIntro";

export const metadata: Metadata = {
  title: "系譜",
  description: "時ノ匠が影響を受ける日本工芸、精密加工、静謐なデザイン思想をご紹介します。",
};

export default function HeritagePage() {
  return (
    <>
      <PageIntro
        eyebrow="Heritage"
        title="工芸の余白と、計測の厳しさ。"
        lead="時ノ匠の時計づくりは、漆、金属研磨、和紙、庭園の配置、精密測定の現場から着想を得ています。過去をなぞるのではなく、腕時計として今日使える形へ翻訳します。"
      />
      <HeritageSection />
      <section className="section-shell">
        <div className="legal-card reveal-panel">
          <h2>銀座アトリエの考え方</h2>
          <p className="mt-4">
            アトリエでは、時計を展示品として並べるだけではなく、光の下での見え方、袖口との関係、巻き上げの感触を確認していただきます。小さな違和感を見逃さないことが、長く愛用できる一本につながると考えているためです。
          </p>
          <p className="mt-4">
            限定本数を絞る理由は希少性の演出だけではありません。調整、研磨、検査に必要な時間を守り、修理体制まで含めた品質を維持するための上限です。
          </p>
        </div>
      </section>
      <AppointmentCTA />
    </>
  );
}
