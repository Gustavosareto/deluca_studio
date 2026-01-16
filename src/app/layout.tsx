import type { Metadata } from "next";
import { Montserrat, Outfit, Playfair_Display, Great_Vibes } from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

const greatVibes = Great_Vibes({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-vibes",
});

export const metadata: Metadata = {
  title: "Deluca Studio Beauty | Extensão de Cílios em Balneário Camboriú",
  description: "No Deluca Studio, transformamos sua beleza com sofisticação e profissionalismo. Especialistas em extensão de cílios, sobrancelhas e estética avançada.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <head>
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css"
          integrity="sha512-DTOQO9RWCH3ppGqcWaEA1BIZOC6xxalwEsw9c2QQeAIftl+Vegovlnee1c9QX4TctnWMn13TZye+giMm8e2LwA=="
          crossOrigin="anonymous"
          referrerPolicy="no-referrer"
        />
      </head>
      <body
        className={`${montserrat.variable} ${outfit.variable} ${playfair.variable} ${greatVibes.variable} antialiased font-outfit`}
      >
        {children}
      </body>
    </html>
  );
}
