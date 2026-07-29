type ContactSectionProps = {
  mode?: "contact" | "appointment";
};

export default function ContactSection({ mode = "contact" }: ContactSectionProps) {
  const isAppointment = mode === "appointment";

  return (
    <section className="section-shell" aria-labelledby="contact-title">
      <div className="contact-grid">
        <div className="reveal-panel">
          <p className="micro-label">{isAppointment ? "Appointment" : "Contact"}</p>
          <h2 id="contact-title" className="mt-4 text-balance text-4xl font-semibold leading-tight text-ivory sm:text-5xl">
            {isAppointment ? "完全予約制の静かな相談室へ。" : "ご相談は、時計師の目線で承ります。"}
          </h2>
          <p className="mt-6 text-base leading-8 text-ivory/70">
            {isAppointment
              ? "装用感の確認、コレクション比較、ストラップ選定、納期のご相談まで、約 75 分の枠で丁寧にご案内します。"
              : "購入前のご質問、修理、保証、海外からのお問い合わせまで、内容を確認したうえで 2 営業日以内にご返信します。"}
          </p>

          <div className="mt-8 grid gap-4 text-sm text-ivory/70">
            <div className="info-line">
              <span>Atelier</span>
              <p>東京都中央区銀座 6-8-18 時ノ匠 銀座アトリエ</p>
            </div>
            <div className="info-line">
              <span>Hours</span>
              <p>11:00-19:00 / 水曜定休 / 完全予約制</p>
            </div>
            <div className="info-line">
              <span>Email</span>
              <p>concierge@tokinotakumi.jp</p>
            </div>
          </div>
        </div>

        <form
          className="contact-form reveal-panel"
          action="mailto:concierge@tokinotakumi.jp"
          method="post"
          encType="text/plain"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <label>
              お名前
              <input name="name" type="text" autoComplete="name" required placeholder="山田 太郎" />
            </label>
            <label>
              メールアドレス
              <input name="email" type="email" autoComplete="email" required placeholder="name@example.jp" />
            </label>
          </div>
          <label>
            ご希望内容
            <select name="interest" defaultValue={isAppointment ? "appointment" : "general"}>
              <option value="appointment">来店予約</option>
              <option value="collection">コレクション相談</option>
              <option value="maintenance">修理・メンテナンス</option>
              <option value="general">その他のお問い合わせ</option>
            </select>
          </label>
          <label>
            ご希望モデル
            <input name="model" type="text" placeholder="月影 / Tsukikage など" />
          </label>
          <label>
            メッセージ
            <textarea name="message" rows={5} placeholder="ご希望日時、腕周り、用途、気になる仕様をご記入ください。" />
          </label>
          <button className="btn-gold w-full justify-center" type="submit">
            送信内容をメールで作成
          </button>
          <p className="text-xs leading-6 text-steel">
            フォーム送信時にメールアプリが開きます。個人情報は返信とご予約手続きのために利用します。
          </p>
        </form>
      </div>
    </section>
  );
}
