import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { ThemeApplier } from "@/components/novest/ThemeApplier";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Novest — Le copilote de l'investisseur BRVM",
  description:
    "Tableau de bord d'aide à la décision pour investir à la Bourse Régionale des Valeurs Mobilières (BRVM) : signaux, portefeuille, simulateur, dividendes et pédagogie.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${inter.variable} ${jetbrainsMono.variable} h-full`}
    >
      <body className="min-h-full flex flex-col bg-surface text-ink font-sans antialiased">
        <ThemeApplier />
        {children}
        <Toaster />
      </body>
    </html>
  );
}
