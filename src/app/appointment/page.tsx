import type { Metadata } from "next";
import ContactSection from "@/components/ContactSection";
import FAQSection from "@/components/FAQSection";
import PageIntro from "@/components/PageIntro";

export const metadata: Metadata = {
  title: "来店予約",
  description: "時ノ匠 銀座アトリエの予約制コンサルテーションをご案内します。",
};

export default function AppointmentPage() {
  return (
    <>
      <PageIntro
        eyebrow="Appointment"
        title="時計を選ぶ時間も、設計の一部です。"
        lead="初回相談は約 75 分。ご希望のモデル、装用シーン、腕周り、納期、保証、メンテナンス計画まで、時計師が一つずつ確認します。"
      />
      <ContactSection mode="appointment" />
      <FAQSection />
    </>
  );
}
