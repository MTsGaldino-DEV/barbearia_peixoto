import type { Metadata, Viewport } from "next";
import { Archivo, Fraunces, Mrs_Saint_Delafield } from "next/font/google";
import { IconSprite } from "@/components/icons";
import "./globals.css";

/*
  Letras do logo: "BARBEARIA" em serifa pesada de letreiro antigo (Fraunces no peso máximo) e "Peixoto" em
  cursiva fina (Mrs Saint Delafield). Archivo segura o texto corrido.
*/
const sans = Archivo({ variable: "--font-archivo", subsets: ["latin"], display: "swap" });
const display = Fraunces({ variable: "--font-fraunces", subsets: ["latin"], display: "swap" });
const script = Mrs_Saint_Delafield({ variable: "--font-delafield", weight: "400", subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  title: "Barbearia Peixoto · Links",
  description:
    "Barbearia no Centro de Governador Valadares/MG desde 1999. Corte, barba e barboterapia. Agende seu horário online.",
  icons: { icon: "/images/peixoto-logo.webp" },
};

export const viewport: Viewport = { themeColor: "#0b0b0c" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`${sans.variable} ${display.variable} ${script.variable}`}>
      <body>
        <IconSprite />
        {children}
      </body>
    </html>
  );
}
