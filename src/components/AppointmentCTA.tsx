import Link from "next/link";

export default function AppointmentCTA() {
  return (
    <section className="section-shell">
      <div className="appointment-cta reveal-panel">
        <div>
          <p className="micro-label">Private Appointment</p>
          <h2 className="mt-4 text-balance text-4xl font-semibold leading-tight text-ivory sm:text-5xl">
            一本を選ぶ前に、時間の使い方を伺います。
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-8 text-ivory/70">
            ケース径、装用シーン、納期、刻印、メンテナンス計画まで、銀座アトリエまたはオンラインで時計師がご案内します。
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
          <Link href="/appointment" className="btn-gold justify-center">
            来店予約を申し込む
          </Link>
          <Link href="/contact" className="btn-ghost justify-center">
            先に相談する
          </Link>
        </div>
      </div>
    </section>
  );
}
