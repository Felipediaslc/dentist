import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import Header from "@/Components/layout/Header";
import "./globals.css";
import type { ReactNode } from "react";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://dentist-sable-phi.vercel.app"),

  title: {
    default: "Idea Odont | Odontologia Integrada",
    template: "%s | Idea Odont",
  },

  description:
    "A Idea Odont oferece atendimento odontológico integrado, com cuidado humanizado, tecnologia e tratamentos personalizados para a saúde e estética do seu sorriso.",

  applicationName: "Idea Odont",

  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: "Idea Odont",
    title: "Idea Odont | Odontologia Integrada",
    description:
      "Cuidado humanizado, tecnologia e tratamentos odontológicos personalizados para transformar seu sorriso.",
    url: "https://dentist-sable-phi.vercel.app",
  },

  twitter: {
    card: "summary_large_image",
    title: "Idea Odont | Odontologia Integrada",
    description:
      "Cuidado humanizado, tecnologia e tratamentos odontológicos personalizados para transformar seu sorriso.",
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html
      lang="pt-BR"
      className={`${jakarta.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col font-sans">
        <Header />
        {children}
      </body>
    </html>
  );
}