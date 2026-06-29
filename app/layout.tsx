import type { Metadata } from "next";
import "./globals.css";
import { business } from "@/lib/brand";

export const metadata: Metadata = {
  title: `${business.displayName} | Tarjeta de fidelidad`,
  description: "Tarjeta digital de sellos para clientes de Tortas No Sé."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
