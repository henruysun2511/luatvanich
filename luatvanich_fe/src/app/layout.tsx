import type { Metadata } from "next";
import {
  Be_Vietnam_Pro,
  Cormorant_Garamond,
  Noto_Serif_SC,
} from "next/font/google";
import { AppProviders } from "./providers";
import "./globals.css";

const beVietnamPro = Be_Vietnam_Pro({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-sans",
  display: "swap",
});

const cormorantGaramond = Cormorant_Garamond({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-royal",
  display: "swap",
});

const notoSerifSC = Noto_Serif_SC({
  weight: ["600", "700"],
  variable: "--font-hanzi",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://vanichlawhanoi.vn"),
  title: {
    default: "Luật Vạn Ích (Hà Nội) | 广西万益（河内）律师事务所",
    template: "%s | Luật Vạn Ích",
  },
  description:
    "Chi nhánh Văn phòng Luật sư Vạn Ích Quảng Tây tại Hà Nội (广西万益（河内）律师事务所) - Được Bộ Tư pháp cấp Giấy phép số 73/TP/ĐKHĐ-ĐN. Chuyên sâu tư vấn Đầu tư FDI, M&A Doanh nghiệp, Thương mại và Giải quyết tranh chấp song ngữ Việt - Trung.",
  icons: {
    icon: [
      { url: "/favicon.ico?v=2", sizes: "any" },
      { url: "/icon.png?v=2", type: "image/png", sizes: "512x512" },
      { url: "/images/brand/logo-w.svg?v=2", type: "image/svg+xml" },
    ],
    apple: [
      { url: "/apple-icon.png?v=2", sizes: "180x180", type: "image/png" },
    ],
  },
  openGraph: {
    title: "Luật Vạn Ích (Hà Nội) | 广西万益（河内）律师事务所",
    description:
      "Chi nhánh Văn phòng Luật sư Vạn Ích Quảng Tây tại Hà Nội - Dịch vụ tư vấn pháp lý và giải pháp đầu tư toàn diện Việt - Trung.",
    url: "/",
    siteName: "Luật Vạn Ích (Hà Nội)",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Logo và Con dấu Hoàng gia Luật Vạn Ích",
      },
    ],
    locale: "vi_VN",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="vi"
      suppressHydrationWarning
      className={`${beVietnamPro.variable} ${cormorantGaramond.variable} ${notoSerifSC.variable}`}
    >
      <body className="font-sans min-h-screen antialiased flex flex-col">
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
