import Link from "next/link";
import { ArrowRight, MessageCircle, ShieldCheck } from "lucide-react";
import { business } from "@/lib/brand";

export default function Home() {
  return (
    <main className="min-h-screen px-5 py-6">
      <section className="mx-auto flex min-h-[calc(100vh-3rem)] w-full max-w-md flex-col justify-between">
        <div className="pt-6">
          <div className="brand-ring mx-auto flex h-32 w-32 items-center justify-center rounded-full text-center">
            <div>
              <p className="font-display text-3xl font-black uppercase leading-none text-brand-cream">Tortas</p>
              <p className="font-display text-2xl font-black uppercase leading-none text-brand-mustard">No Sé</p>
            </div>
          </div>

          <div className="mt-8 text-center">
            <p className="text-sm font-bold uppercase tracking-[0.28em] text-brand-mustard">{business.city}</p>
            <h1 className="mt-3 font-display text-5xl font-black uppercase leading-[0.9] text-brand-cream">
              Tarjeta de fidelidad
            </h1>
            <p className="mx-auto mt-4 max-w-xs text-lg font-semibold text-brand-cream/80">
              {business.slogan}. Junta 8 sellos y recibe 1 torta gratis.
            </p>
          </div>
        </div>

        <div className="space-y-3 pb-4">
          <Link
            href="/registro"
            className="flex min-h-14 items-center justify-center gap-2 rounded-lg bg-brand-mustard px-5 text-base font-black uppercase text-black"
          >
            Registrar cliente <ArrowRight size={20} />
          </Link>
          <a
            href={business.whatsappUrl}
            className="flex min-h-14 items-center justify-center gap-2 rounded-lg border border-brand-cream/25 px-5 text-base font-bold text-brand-cream"
          >
            <MessageCircle size={20} /> Pedir por WhatsApp
          </a>
          <Link
            href="/admin"
            className="flex min-h-12 items-center justify-center gap-2 rounded-lg bg-brand-cream/10 px-5 text-sm font-bold text-brand-cream/80"
          >
            <ShieldCheck size={18} /> Panel administrador
          </Link>
        </div>
      </section>
    </main>
  );
}
