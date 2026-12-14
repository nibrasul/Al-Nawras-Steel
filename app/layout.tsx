import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Al Nawras Steel ME | Precision Steel Engineering & Heavy Fabrication",
    template: "%s | Al Nawras Steel ME",
  },
  description:
    "ISO 9001, 14001 & 45001 certified steel fabrication, structural engineering, and heavy industrial manufacturing in Hamriyah Free Zone, Sharjah, UAE.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600&family=Outfit:wght@400;500;600;700&family=Rubik:wght@400;500;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-white text-[#1D2330] font-sans antialiased selection:bg-[#001F5B] selection:text-white">
        {children}
      </body>
    </html>
  );
}
