import type { Metadata } from "next";
import { Bebas_Neue, Barlow_Condensed, DM_Sans } from "next/font/google";
import "./globals.css";

const bebasNeue = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const barlowCondensed = Barlow_Condensed({
  weight: ["400", "600", "700", "900"],
  subsets: ["latin"],
  variable: "--font-subhead",
  display: "swap",
});

const dmSans = DM_Sans({
  weight: ["300", "400", "500"],
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Never Die Skateboarding | Ride or Die",
  description:
    "Tablas, ropa y calzado para los que nunca paran. La tienda del crew que se niega a morir. Skateboarding, música y cultura urbana.",
  keywords: [
    "skateboarding",
    "tablas",
    "skate shop",
    "Never Die",
    "ropa skate",
    "calzado skate",
  ],
  icons: {
    icon: "/logo.png",
    apple: "/logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${bebasNeue.variable} ${barlowCondensed.variable} ${dmSans.variable}`}
    >
      <body className="flex flex-col min-h-screen">{children}</body>
    </html>
  );
}
