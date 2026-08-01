import Link from "next/link";

const footerLinks = [
  { href: "/collections", label: "コレクション" },
  { href: "/craftsmanship", label: "匠の技" },
  { href: "/movement", label: "ムーブメント" },
  { href: "/appointment", label: "来店予約" },
  { href: "/privacy-policy", label: "プライバシーポリシー" },
  { href: "/terms-and-conditions", label: "利用規約" },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#050609]">
      <div className="page-shell py-12 sm:py-14">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_1.4fr_0.8fr]">
          <div>
            <Link href="/" className="inline-flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center border border-gold/50 bg-gold/10 text-lg font-semibold text-gold">
                匠
              </span>
              <span>
                <span className="block text-lg font-semibold tracking-refined text-ivory">時ノ匠</span>
                <span className="block text-[0.64rem] tracking-[0.2em] text-steel">
                  銀座 アトリエ
                </span>
              </span>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-7 text-ivory/60">
              機械式時計の精度と、日本の手仕事の余白をひとつに。時ノ匠は予約制でご相談を承る架空の高級時計工房です。
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {footerLinks.map((link) => (
              <Link key={link.href} href={link.href} className="footer-link">
                {link.label}
              </Link>
            ))}
          </div>

          <div className="text-sm leading-7 text-ivory/60">
            <p className="text-ivory">銀座アトリエ</p>
            <p>東京都中央区銀座 6-8-18</p>
            <p>完全予約制 11:00-19:00</p>
            <p className="mt-4">concierge@tokinotakumi.jp</p>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-steel sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 時ノ匠 All rights reserved.</p>
          <p>日本製 高級精密機械式時計</p>
        </div>
      </div>
    </footer>
  );
}
