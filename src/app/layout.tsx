import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const inter = localFont({ src: "./fonts/inter-latin.woff2", variable: "--font-inter", weight: "100 900", display: "swap" });
const plusJakarta = localFont({ src: "./fonts/plus-jakarta-sans-latin.woff2", variable: "--font-plus-jakarta", weight: "200 800", display: "swap" });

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
      <body className={`${inter.variable} ${plusJakarta.variable}`}>{children}</body>
    </html>
  );
}
