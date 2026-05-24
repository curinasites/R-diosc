import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Rádio Online SC - Rádios de Santa Catarina ao Vivo",
  description:
    "Ouça as melhores rádios de Santa Catarina ao vivo. Rádio Jaraguá, 105 FM, Rádio Clube, CBN Floripa, Atlântida SC e mais. 100% gratuito e sem login.",
  keywords: [
    "rádio online",
    "Santa Catarina",
    "rádio ao vivo",
    "Jaraguá do Sul",
    "Florianópolis",
    "Blumenau",
    "Joinville",
    "Itajaí",
  ],
  authors: [{ name: "Francisco Curina" }],
  icons: {
    icon: "📻",
  },
  openGraph: {
    title: "Rádio Online SC",
    description: "As melhores rádios de Santa Catarina ao vivo 📻",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
