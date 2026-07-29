import type { Metadata } from "next";
import ContactSection from "@/components/ContactSection";
import FAQSection from "@/components/FAQSection";
import PageIntro from "@/components/PageIntro";

export const metadata: Metadata = {
  title: "お問い合わせ",
  description: "購入相談、修理、保証、海外からのお問い合わせはこちらからご連絡ください。",
};

export default function ContactPage() {
  return (
    <>
      <PageIntro
        eyebrow="Contact"
        title="ご質問の奥にある用途まで伺います。"
        lead="購入前のご相談からメンテナンスまで、時ノ匠のコンシェルジュが内容を確認し、最適な担当者へ引き継ぎます。"
      />
      <ContactSection />
      <FAQSection />
    </>
  );
}
