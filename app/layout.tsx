import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Al Nawras Steel ME | Precision Steel Engineering & Heavy Fabrication",
    template: "%s | Al Nawras Steel ME",
  },
  description:
    "ISO 9001, 14001 & 45001 certified steel fabrication, structural engineering, and turnkey manufacturing out of Sharjah, UAE.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600&family=Outfit:wght@400;500;600;700&family=Rubik:wght@400;500;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-industrial-black text-gray-100 font-sans antialiased selection:bg-[#C8202F] selection:text-white">
        {children}
      </body>
    </html>
  );
}
