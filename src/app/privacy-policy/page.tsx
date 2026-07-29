import type { Metadata } from "next";
import PageIntro from "@/components/PageIntro";

export const metadata: Metadata = {
  title: "プライバシーポリシー",
  description: "時ノ匠の個人情報の取り扱いについて。",
};

const sections = [
  {
    title: "1. 取得する情報",
    body: "当サイトでは、お問い合わせ、来店予約、修理相談、ニュースレター登録の際に、氏名、メールアドレス、電話番号、住所、希望モデル、購入履歴、修理履歴、腕周りなどの情報を取得する場合があります。",
  },
  {
    title: "2. 利用目的",
    body: "取得した情報は、予約調整、商品および修理に関するご案内、本人確認、保証対応、アフターサービス、重要なお知らせ、サービス改善のために利用します。目的を超えて利用する場合は、あらかじめ同意をいただきます。",
  },
  {
    title: "3. 第三者提供",
    body: "法令に基づく場合、配送、決済、修理、保証管理に必要な委託先へ提供する場合を除き、本人の同意なく個人情報を第三者へ提供しません。委託先には適切な管理を求めます。",
  },
  {
    title: "4. 安全管理",
    body: "個人情報への不正アクセス、紛失、改ざん、漏えいを防ぐため、アクセス権限の管理、通信の保護、保存期間の見直し、担当者教育を行います。",
  },
  {
    title: "5. 開示・訂正・削除",
    body: "本人から個人情報の開示、訂正、利用停止、削除の請求があった場合、本人確認を行ったうえで、法令に従い合理的な範囲で対応します。",
  },
  {
    title: "6. Cookie 等の利用",
    body: "当サイトでは閲覧状況の把握や表示改善のため Cookie を利用する場合があります。ブラウザ設定により Cookie を無効にできますが、一部機能が利用できない場合があります。",
  },
  {
    title: "7. お問い合わせ窓口",
    body: "個人情報の取り扱いに関するお問い合わせは、concierge@tokinotakumi.jp までご連絡ください。受付後、内容を確認し、原則として 10 営業日以内に回答します。",
  },
];

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageIntro
        eyebrow="Privacy Policy"
        title="個人情報の取り扱いについて。"
        lead="時ノ匠は、お客様の信頼を時計づくりと同じ精度で守るため、取得する情報と利用目的を明確にします。"
      />
      <section className="section-shell">
        <div className="mx-auto grid max-w-4xl gap-4">
          {sections.map((section) => (
            <article key={section.title} className="legal-card reveal-panel">
              <h2>{section.title}</h2>
              <p className="mt-4">{section.body}</p>
            </article>
          ))}
          <p className="text-sm text-steel">制定日: 2026 年 7 月 29 日</p>
        </div>
      </section>
    </>
  );
}
