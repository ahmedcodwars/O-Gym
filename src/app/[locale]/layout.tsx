import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { notFound } from "next/navigation";
import { Inter, Cairo } from "next/font/google";
import Footer from "@/components/layouts/Footer";
import Navbar from "@/components/layouts/Navbar";
import "./globals.css";
import { WhatsAppButton } from "@/components/layouts/WahtsAppBtn";

export function generateStaticParams() {
  return [{ locale: "en" }, { locale: "ar" }];
}
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  variable: "--font-cairo",
  display: "swap",
});

export const metadata: Metadata = {
  title: "O GYM",
  description: "Modern gym website built with Next.js",
};

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!routing.locales.includes(locale as "en" | "ar")) {
    notFound();
  }
  const messages = await getMessages();
  const fontClass = locale === "ar" ? cairo.variable : inter.variable;
  return (
    <html lang={locale} dir={locale === "ar" ? "rtl" : "ltr"}>
      <body className={`${fontClass} bg-[#121212] text-white antialiased`}>
        <NextIntlClientProvider locale={locale} messages={messages}>
          <Navbar />
          <main className="mt-20">{children}</main>
          <WhatsAppButton />
          <Footer />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
