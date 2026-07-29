import type { Metadata } from "next";
import PageIntro from "@/components/PageIntro";

export const metadata: Metadata = {
  title: "利用規約",
  description: "時ノ匠ウェブサイトおよび予約制サービスの利用条件です。",
};

const terms = [
  {
    title: "1. 適用範囲",
    body: "本規約は、時ノ匠が提供するウェブサイト、来店予約、オンライン相談、修理受付、その他関連サービスの利用に適用されます。",
  },
  {
    title: "2. 予約と購入",
    body: "掲載モデルは限定生産のため、在庫、仕様、納期は予約時点で変動する場合があります。購入契約は、見積内容、納期、支払条件、保証内容に同意いただいた時点で成立します。",
  },
  {
    title: "3. 表示内容",
    body: "当サイトの写真、色味、質感、寸法表示は可能な限り正確に掲載しますが、閲覧環境や手作業による個体差により実物と異なる場合があります。",
  },
  {
    title: "4. 価格と支払い",
    body: "価格は素材価格、為替、仕様変更により予告なく改定される場合があります。正式な価格は個別見積書に記載し、支払方法と期日を合わせてご案内します。",
  },
  {
    title: "5. キャンセルと仕様変更",
    body: "受注生産または限定品の性質上、製作開始後のキャンセル、返品、仕様変更は原則としてお受けできません。不具合が確認された場合は保証規定に従って対応します。",
  },
  {
    title: "6. 保証と修理",
    body: "正規購入品には購入日から 5 年間の保証が付帯します。落下、誤使用、磁気帯び、水没、非正規修理、自然消耗に起因する不具合は有償対応となる場合があります。",
  },
  {
    title: "7. 知的財産",
    body: "当サイトに掲載される文章、写真、図版、ロゴ、デザイン、商品名に関する権利は時ノ匠または正当な権利者に帰属します。無断転載、複製、商用利用を禁じます。",
  },
  {
    title: "8. 免責",
    body: "天災、通信障害、輸送遅延、部材調達の遅れ、その他当社の合理的管理を超える事由によりサービス提供が遅延または中断する場合があります。",
  },
];

export default function TermsPage() {
  return (
    <>
      <PageIntro
        eyebrow="Terms and Conditions"
        title="ご利用条件とご購入前の確認事項。"
        lead="時ノ匠のウェブサイト、予約制コンサルテーション、限定時計のご案内に関する基本条件を定めています。"
      />
      <section className="section-shell">
        <div className="mx-auto grid max-w-4xl gap-4">
          {terms.map((term) => (
            <article key={term.title} className="legal-card reveal-panel">
              <h2>{term.title}</h2>
              <p className="mt-4">{term.body}</p>
            </article>
          ))}
          <p className="text-sm text-steel">最終更新日: 2026 年 7 月 29 日</p>
        </div>
      </section>
    </>
  );
}
