import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const montserrat = localFont({ src: "./fonts/montserrat-variable.ttf", variable: "--font-montserrat", weight: "100 900", display: "swap" });

export const metadata: Metadata = {
  title: {
    default: "Website Resmi Desa Dirgahayu | Kecamatan Kadipaten, Kabupaten Tasikmalaya",
    template: "%s | Desa Dirgahayu",
  },
  description:
    "Portal informasi resmi Desa Dirgahayu, Kecamatan Kadipaten, Kabupaten Tasikmalaya, Jawa Barat.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id">
      <body className={montserrat.variable}>{children}</body>
    </html>
  );
}
