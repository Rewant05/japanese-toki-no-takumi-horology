"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const navItems = [
  { href: "/about", label: "ブランド", en: "About" },
  { href: "/collections", label: "コレクション", en: "Collections" },
  { href: "/craftsmanship", label: "匠の技", en: "Craftsmanship" },
  { href: "/movement", label: "ムーブメント", en: "Movement" },
  { href: "/heritage", label: "系譜", en: "Heritage" },
  { href: "/faq", label: "FAQ", en: "FAQ" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-obsidian/80 backdrop-blur-xl">
      <nav className="page-shell flex h-20 items-center justify-between gap-4" aria-label="主要ナビゲーション">
        <Link href="/" className="group flex min-w-0 items-center gap-3" onClick={() => setIsOpen(false)}>
          <span className="grid h-11 w-11 shrink-0 place-items-center border border-gold/50 bg-gold/10 text-[1.35rem] font-semibold text-gold shadow-gold-soft">
            匠
          </span>
          <span className="min-w-0">
            <span className="block whitespace-nowrap text-lg font-semibold tracking-refined text-ivory">
              時ノ匠
            </span>
            <span className="block whitespace-nowrap text-[0.64rem] uppercase tracking-[0.28em] text-steel">
              Toki no Takumi
            </span>
          </span>
        </Link>

        <div className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-full px-4 py-2 text-sm transition ${
                  active ? "bg-gold/10 text-gold" : "text-ivory/75 hover:bg-white/10 hover:text-ivory"
                }`}
              >
                <span className="block leading-tight">{item.label}</span>
                <span className="block text-[0.58rem] uppercase tracking-[0.2em] text-steel">{item.en}</span>
              </Link>
            );
          })}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <Link href="/contact" className="text-sm text-ivory/70 transition hover:text-gold">
            お問い合わせ
          </Link>
          <Link href="/appointment" className="btn-gold">
            来店予約
          </Link>
        </div>

        <button
          className="hamburger lg:hidden"
          type="button"
          aria-label="メニューを開閉"
          aria-expanded={isOpen}
          onClick={() => setIsOpen((value) => !value)}
        >
          <span />
          <span />
          <span />
        </button>
      </nav>

      <div className={`mobile-panel lg:hidden ${isOpen ? "mobile-panel-open" : ""}`}>
        <div className="page-shell pb-6">
          <div className="grid gap-2 border-t border-white/10 pt-4">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center justify-between border-b border-white/10 py-3 text-ivory"
                onClick={() => setIsOpen(false)}
              >
                <span>{item.label}</span>
                <span className="text-xs uppercase tracking-[0.24em] text-steel">{item.en}</span>
              </Link>
            ))}
          </div>
          <div className="mt-5 grid grid-cols-2 gap-3">
            <Link href="/contact" className="btn-ghost justify-center" onClick={() => setIsOpen(false)}>
              相談する
            </Link>
            <Link href="/appointment" className="btn-gold justify-center" onClick={() => setIsOpen(false)}>
              来店予約
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
