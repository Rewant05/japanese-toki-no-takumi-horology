import { faqs } from "@/lib/siteData";

export default function FAQSection() {
  return (
    <section className="section-shell" aria-labelledby="faq-title">
      <div className="section-heading">
        <p className="micro-label">よくあるご質問</p>
        <h2 id="faq-title">よくあるご質問</h2>
        <p>ご予約、納期、保証、メンテナンスについて、初回相談前によくいただく内容をまとめています。</p>
      </div>

      <div className="mx-auto grid max-w-4xl gap-3">
        {faqs.map((faq) => (
          <details key={faq.question} className="faq-item reveal-panel">
            <summary>{faq.question}</summary>
            <p>{faq.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
