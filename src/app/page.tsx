import Link from "next/link";
import AppointmentCTA from "@/components/AppointmentCTA";
import CollectionShowcase from "@/components/CollectionShowcase";
import CraftsmanshipTimeline from "@/components/CraftsmanshipTimeline";
import HeritageSection from "@/components/HeritageSection";
import HeroWatchAnimation from "@/components/HeroWatchAnimation";
import MovementBreakdown from "@/components/MovementBreakdown";
import WatchSpecs from "@/components/WatchSpecs";
import { collections } from "@/lib/siteData";

export default function Home() {
  return (
    <>
      <section className="page-shell hero-grid">
        <div className="hero-copy">
          <p className="hero-kicker">Japanese Precision Horology</p>
          <h1 className="hero-title">静けさを、秒で削り出す。</h1>
          <p className="hero-lead">
            時ノ匠 / Toki no Takumi は、日本の手仕事と精密工学を重ねる機械式時計ブランド。限定生産、手組みムーブメント、予約制のコンサルテーションで、長く受け継がれる一本を仕立てます。
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/collections" className="btn-gold justify-center">
              コレクションを見る
            </Link>
            <Link href="/movement" className="btn-ghost justify-center">
              機構を知る
            </Link>
          </div>
          <div className="hero-stat-grid" aria-label="ブランドの特徴">
            <div className="hero-stat">
              <strong>0.1mm</strong>
              <span>針長と植字位置の調整単位</span>
            </div>
            <div className="hero-stat">
              <strong>15 days</strong>
              <span>全個体の歩度検査期間</span>
            </div>
            <div className="hero-stat">
              <strong>88-150</strong>
              <span>各モデルの年間または限定生産数</span>
            </div>
          </div>
        </div>
        <HeroWatchAnimation />
      </section>

      <CollectionShowcase />
      <MovementBreakdown />
      <CraftsmanshipTimeline />
      <HeritageSection />
      <WatchSpecs items={collections.slice(0, 3)} title="代表作の仕様。" lead="月影、雪輪、黒曜は、時ノ匠の美意識と機械設計を象徴する三本です。" />
      <AppointmentCTA />
    </>
  );
}
