import { timelineSteps } from "@/lib/siteData";

export default function CraftsmanshipTimeline() {
  return (
    <section className="section-shell" aria-labelledby="timeline-title">
      <div className="section-heading">
        <p className="micro-label">Craftsmanship Timeline</p>
        <h2 id="timeline-title">完成までの五つの呼吸。</h2>
        <p>
          デザインから最終検査まで、工程を急がせないこと。時ノ匠の品質は、手を止めて観察する時間から生まれます。
        </p>
      </div>

      <ol className="timeline" aria-label="時計制作工程">
        {timelineSteps.map((step, index) => (
          <li key={step.label} className="timeline-item reveal-panel" style={{ "--reveal-delay": `${index * 80}ms` } as React.CSSProperties}>
            <div className="timeline-index">{String(index + 1).padStart(2, "0")}</div>
            <div>
              <p className="text-xs uppercase tracking-[0.24em] text-gold">{step.label}</p>
              <h3 className="mt-2 text-2xl font-semibold text-ivory">{step.title}</h3>
              <p className="mt-3 text-sm leading-7 text-ivory/60">{step.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
