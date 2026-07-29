import type { Metadata, Viewport } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://tokinotakumi.jp"),
  title: {
    default: "時ノ匠 / Toki no Takumi | Japanese Precision Horology",
    template: "%s | 時ノ匠",
  },
  description:
    "時ノ匠は、日本の手仕事と精密機械式ムーブメントを融合する架空の高級時計ブランドです。限定コレクションと予約制コンサルテーションをご案内します。",
  keywords: ["時ノ匠", "Toki no Takumi", "高級時計", "機械式時計", "日本工芸", "精密時計"],
  openGraph: {
    title: "時ノ匠 / Toki no Takumi",
    description: "日本の手仕事と精密機械式ムーブメントを融合する高級時計ブランド。",
    type: "website",
    locale: "ja_JP",
  },
  twitter: {
    card: "summary_large_image",
    title: "時ノ匠 / Toki no Takumi",
    description: "Japanese precision horology, hand assembled in Ginza.",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#08090d",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ja">
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
