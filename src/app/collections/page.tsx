import type { Metadata } from "next";
import AppointmentCTA from "@/components/AppointmentCTA";
import CollectionShowcase from "@/components/CollectionShowcase";
import PageIntro from "@/components/PageIntro";
import WatchSpecs from "@/components/WatchSpecs";

export const metadata: Metadata = {
  title: "コレクション",
  description: "月影、雪輪、黒曜、暁光、静刻。時ノ匠の限定機械式時計コレクションをご覧ください。",
};

export default function CollectionsPage() {
  return (
    <>
      <PageIntro
        eyebrow="Collections"
        title="五つの情景、五つの精度。"
        lead="月影、雪輪、黒曜、暁光、静刻。それぞれのモデルは、ダイヤルの質感、ムーブメントの性格、装用シーンまで異なる一本として設計されています。"
      />
      <CollectionShowcase />
      <WatchSpecs />
      <AppointmentCTA />
    </>
  );
}
