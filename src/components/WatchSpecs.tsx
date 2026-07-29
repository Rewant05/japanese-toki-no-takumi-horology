import { collections, type WatchCollection } from "@/lib/siteData";

type WatchSpecsProps = {
  items?: WatchCollection[];
  title?: string;
  lead?: string;
};

const specLabels = [
  ["caseDiameter", "ケース径"],
  ["movementType", "ムーブメント"],
  ["powerReserve", "パワーリザーブ"],
  ["crystal", "風防"],
  ["waterResistance", "防水"],
  ["strap", "ストラップ"],
  ["caseMaterial", "ケース素材"],
] as const;

export default function WatchSpecs({
  items = collections,
  title = "仕様に宿る、設計思想。",
  lead = "数値は機能のためだけでなく、腕元での佇まい、巻き心地、長く使うための整備性まで含めて決めています。",
}: WatchSpecsProps) {
  return (
    <section className="section-shell" aria-labelledby="specs-title">
      <div className="section-heading">
        <p className="micro-label">Watch Specifications</p>
        <h2 id="specs-title">{title}</h2>
        <p>{lead}</p>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        {items.map((watch) => (
          <article key={watch.slug} className="spec-card reveal-panel">
            <div className="flex flex-col gap-2 border-b border-white/10 pb-5 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.24em] text-steel">{watch.nameEn}</p>
                <h3 className="mt-2 text-3xl font-semibold text-ivory">{watch.nameJa}</h3>
              </div>
              <p className="text-sm text-gold">{watch.limited}</p>
            </div>
            <dl className="mt-5 grid gap-3">
              {specLabels.map(([key, label]) => (
                <div key={key} className="spec-row">
                  <dt>{label}</dt>
                  <dd>{watch.specs[key]}</dd>
                </div>
              ))}
            </dl>
          </article>
        ))}
      </div>
    </section>
  );
}
