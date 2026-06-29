"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { QRCodeSVG } from "qrcode.react";
import { ArrowLeft, Download, MessageCircle, Share2 } from "lucide-react";
import { business } from "@/lib/brand";
import type { Customer } from "@/lib/types";
import { Logo } from "@/components/Logo";
import { StampGrid } from "@/components/StampGrid";

export default function CustomerCard({ customer, cardUrl }: { customer: Customer; cardUrl: string }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState("");
  const missing = Math.max(0, 8 - customer.stamps);
  const hasReward = customer.rewards_available > 0 || customer.stamps >= 8;

  async function shareCard() {
    if (navigator.share) {
      await navigator.share({
        title: `Tarjeta ${business.displayName}`,
        text: `Mi tarjeta de fidelidad ${business.displayName}`,
        url: cardUrl
      });
      return;
    }
    await navigator.clipboard.writeText(cardUrl);
    setStatus("Liga copiada.");
  }

  async function downloadCard() {
    if (!cardRef.current) return;
    setStatus("Preparando imagen...");
    const html2canvas = (await import("html2canvas")).default;
    const canvas = await html2canvas(cardRef.current, {
      backgroundColor: "#000000",
      scale: 2
    });
    const link = document.createElement("a");
    link.download = `${customer.customer_code}-tortas-no-se.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
    setStatus("Tarjeta descargada.");
  }

  return (
    <main className="min-h-screen px-4 py-5">
      <section className="mx-auto w-full max-w-md">
        <Link href="/" className="inline-flex items-center gap-2 text-sm font-bold text-brand-cream/75">
          <ArrowLeft size={18} /> Inicio
        </Link>

        <div ref={cardRef} className="wallet-card mt-5 overflow-hidden rounded-lg p-5 shadow-glow">
          <div className="flex items-start justify-between gap-3">
            <Logo compact />
            <div className="rounded-lg bg-brand-red px-3 py-2 text-right">
              <p className="text-[10px] font-black uppercase tracking-[0.18em] text-brand-cream">ID</p>
              <p className="font-display text-xl font-black text-brand-cream">{customer.customer_code}</p>
            </div>
          </div>

          <div className="mt-5">
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-brand-mustard">{business.slogan}</p>
            <h1 className="mt-2 font-display text-4xl font-black uppercase leading-none text-brand-cream">
              {customer.name}
            </h1>
            <p className="mt-2 text-sm font-bold text-brand-cream/70">WhatsApp: {customer.phone}</p>
          </div>

          <div className="mt-6">
            <StampGrid stamps={customer.stamps} />
          </div>

          <div className="mt-6 rounded-lg bg-brand-cream p-4 text-black">
            <p className="font-display text-2xl font-black uppercase leading-none">
              {hasReward ? "Premio disponible" : `Te faltan ${missing} sellos`}
            </p>
            <p className="mt-2 text-sm font-black uppercase">
              {hasReward ? "1 torta gratis" : "Junta 8 sellos y recibe 1 torta gratis"}
            </p>
          </div>

          <div className="mt-5 grid grid-cols-[1fr_auto] items-center gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-mustard">QR dinámico</p>
              <p className="mt-1 text-sm text-brand-cream/70">Escanea para abrir esta tarjeta.</p>
            </div>
            <div className="rounded-lg bg-brand-cream p-2">
              <QRCodeSVG value={cardUrl} size={112} bgColor="#F2E7D1" fgColor="#000000" />
            </div>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3">
          <button
            onClick={shareCard}
            className="flex min-h-12 items-center justify-center gap-2 rounded-lg bg-brand-mustard px-3 font-black uppercase text-black"
          >
            <Share2 size={18} /> Compartir
          </button>
          <button
            onClick={downloadCard}
            className="flex min-h-12 items-center justify-center gap-2 rounded-lg border border-brand-cream/20 px-3 font-black uppercase text-brand-cream"
          >
            <Download size={18} /> Descargar
          </button>
        </div>

        <a
          href={business.whatsappUrl}
          className="mt-3 flex min-h-12 items-center justify-center gap-2 rounded-lg bg-brand-red px-4 font-black uppercase text-brand-cream"
        >
          <MessageCircle size={18} /> Pedir por WhatsApp
        </a>
        {status && <p className="mt-3 text-center text-sm font-bold text-brand-mustard">{status}</p>}
      </section>
    </main>
  );
}
