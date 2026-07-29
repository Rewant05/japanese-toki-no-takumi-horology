import Link from "next/link";
import { collections } from "@/lib/siteData";

export default function CollectionShowcase() {
  return (
    <section className="section-shell" aria-labelledby="collections-title">
      <div className="section-heading">
        <p className="micro-label">Collections</p>
        <h2 id="collections-title">限定の時を、手の中へ。</h2>
        <p>
          量産ではなく、調整と仕上げに時間を預ける。五つのコレクションは、異なる日本の美意識と精度思想から生まれています。
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        {collections.map((watch, index) => (
          <article
            key={watch.slug}
            className="collection-card reveal-panel"
            style={{ "--accent": watch.accent, "--reveal-delay": `${index * 70}ms` } as React.CSSProperties}
          >
            <div className="mini-dial" aria-hidden="true">
              <span className="mini-dial-ring" />
              <span className="mini-dial-hand" />
              <span className="mini-dial-sub" />
            </div>
            <div className="mt-6">
              <p className="text-xs uppercase tracking-[0.24em] text-steel">{watch.nameEn}</p>
              <h3 className="mt-2 text-3xl font-semibold text-ivory">{watch.nameJa}</h3>
              <p className="mt-3 text-sm leading-7 text-ivory/70">{watch.tagline}</p>
            </div>
            <div className="mt-6 space-y-3 text-sm text-ivory/60">
              <div className="flex items-center justify-between gap-3 border-t border-white/10 pt-4">
                <span>Case</span>
                <span className="text-ivory">{watch.specs.caseDiameter}</span>
              </div>
              <div className="flex items-center justify-between gap-3">
                <span>Reserve</span>
                <span className="text-ivory">{watch.specs.powerReserve}</span>
              </div>
              <div className="flex items-center justify-between gap-3">
                <span>Edition</span>
                <span className="text-gold">{watch.limited}</span>
              </div>
            </div>
            <Link href="/appointment" className="mt-6 inline-flex text-sm text-gold transition hover:text-ivory">
              相談を予約する
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
