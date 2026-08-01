import type { Metadata } from "next";
import AppointmentCTA from "@/components/AppointmentCTA";
import FAQSection from "@/components/FAQSection";
import PageIntro from "@/components/PageIntro";

export const metadata: Metadata = {
  title: "FAQ",
  description: "時ノ匠の購入方法、保証、メンテナンス、限定生産に関するよくある質問です。",
};

export default function FAQPage() {
  return (
    <>
      <PageIntro
        eyebrow="よくあるご質問"
        title="ご来店、オーダー、整備への疑問に答えます。"
        lead="予約制販売、保証、メンテナンス、限定本数について、初回のお問い合わせで多い内容をまとめました。"
      />
      <FAQSection />
      <AppointmentCTA />
    </>
  );
}
