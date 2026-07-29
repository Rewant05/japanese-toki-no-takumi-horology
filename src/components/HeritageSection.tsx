import { atelierFacts } from "@/lib/siteData";

export default function HeritageSection() {
  return (
    <section className="section-shell" aria-labelledby="heritage-title">
      <div className="heritage-grid">
        <div className="reveal-panel">
          <p className="micro-label">Heritage</p>
          <h2 id="heritage-title" className="mt-4 text-balance text-4xl font-semibold leading-tight text-ivory sm:text-5xl">
            精密さは、静けさの中で育つ。
          </h2>
          <p className="mt-6 text-base leading-8 text-ivory/70">
            時ノ匠は、金属加工、漆、研磨、精密測定に携わる国内工房の技術を束ねる架空の銀座アトリエです。誇張された装飾よりも、手首で長く美しく見える寸法と、整備を続けられる構造を大切にしています。
          </p>
          <p className="mt-5 text-base leading-8 text-ivory/70">
            日本の工芸が持つ「余白」と、機械式時計が持つ「律動」。その二つが交わる一点を、一本ごとに探します。
          </p>
        </div>

        <div className="heritage-card reveal-panel">
          <div className="heritage-moon" aria-hidden="true" />
          <p className="text-sm uppercase tracking-[0.28em] text-steel">Atelier Notes</p>
          <ul className="mt-8 space-y-4">
            {atelierFacts.map((fact) => (
              <li key={fact} className="flex gap-3 text-sm leading-7 text-ivory/70">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                <span>{fact}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
