import type { Metadata, Viewport } from "next";
import { sora, spaceGrotesk, jetbrainsMono } from "@/lib/fonts";
import "./globals.css";

export const viewport: Viewport = {
  themeColor: "#0d1321",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://aptdev.com"),
  title: "aptdev | للأنظمة والحلول البرمجية والتحول الرقمي",
  description:
    "منصة aptdev الرائدة في تصميم وتطوير مواقع الويب وتطبيقات الجوال، تحليل البيانات، وهندسة الأنظمة المؤسسية والحلول الرقمية المتطورة.",
  keywords: [
    "aptdev",
    "تطوير مواقع",
    "تطبيقات جوال",
    "تحليل بيانات",
    "حلول برمجية",
    "أنظمة إدارية",
    "Next.js",
  ],
  authors: [{ name: "aptdev Team" }],
  openGraph: {
    title: "aptdev | للأنظمة والحلول الرقمية المتطورة",
    description:
      "شريكك التقني المعتمد لبناء المنصات الرقمية وتطبيقات الجوال المتقدمة.",
    url: "https://aptdev.com",
    siteName: "aptdev",
    locale: "ar_SA",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body
        className={`${sora.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} antialiased selection:bg-[#0069b0] selection:text-white bg-[#fcfeff] text-[#131423]`}
      >
        {children}
      </body>
    </html>
  );
}
