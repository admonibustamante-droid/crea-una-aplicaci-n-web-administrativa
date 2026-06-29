"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, MessageCircle, UserPlus } from "lucide-react";
import { business } from "@/lib/brand";
import { LoadingButton } from "@/components/LoadingButton";
import { Logo } from "@/components/Logo";

export default function RegistroPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setLoading(true);

    const response = await fetch("/api/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, phone })
    });

    const payload = await response.json();
    setLoading(false);

    if (!response.ok) {
      setError(payload.error || "No se pudo registrar al cliente.");
      return;
    }

    router.push(`/cliente/${payload.customer.customer_code}`);
  }

  return (
    <main className="min-h-screen px-5 py-5">
      <section className="mx-auto w-full max-w-md">
        <Link href="/" className="inline-flex items-center gap-2 text-sm font-bold text-brand-cream/75">
          <ArrowLeft size={18} /> Inicio
        </Link>

        <div className="mt-7">
          <Logo />
        </div>

        <div className="mt-7 rounded-lg border border-brand-mustard/35 bg-black/55 p-5 shadow-glow">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-brand-mustard">Registro</p>
          <h1 className="mt-2 font-display text-4xl font-black uppercase leading-none text-brand-cream">
            Nueva tarjeta
          </h1>
          <p className="mt-3 text-sm leading-6 text-brand-cream/70">
            La fecha de registro se guarda automáticamente al crear el folio.
          </p>

          <form className="mt-6 space-y-4" onSubmit={onSubmit}>
            <label className="block">
              <span className="text-sm font-bold text-brand-cream">Nombre</span>
              <input
                value={name}
                onChange={(event) => setName(event.target.value)}
                className="mt-2 min-h-12 w-full rounded-lg border border-brand-cream/20 bg-brand-cream px-4 text-base font-bold text-black outline-none focus:border-brand-mustard"
                placeholder="Nombre del cliente"
                required
              />
            </label>

            <label className="block">
              <span className="text-sm font-bold text-brand-cream">Teléfono / WhatsApp</span>
              <input
                value={phone}
                onChange={(event) => setPhone(event.target.value)}
                className="mt-2 min-h-12 w-full rounded-lg border border-brand-cream/20 bg-brand-cream px-4 text-base font-bold text-black outline-none focus:border-brand-mustard"
                inputMode="tel"
                placeholder="9996441712"
                required
              />
            </label>

            {error && <p className="rounded-lg bg-brand-red/20 px-4 py-3 text-sm font-bold text-brand-cream">{error}</p>}

            <LoadingButton
              loading={loading}
              className="flex w-full items-center justify-center gap-2 bg-brand-mustard text-black"
              type="submit"
            >
              <UserPlus size={20} /> Crear tarjeta
            </LoadingButton>
          </form>
        </div>

        <a
          href={business.whatsappUrl}
          className="mt-4 flex min-h-12 items-center justify-center gap-2 rounded-lg border border-brand-cream/20 px-4 font-bold text-brand-cream"
        >
          <MessageCircle size={18} /> WhatsApp pedidos
        </a>
      </section>
    </main>
  );
}
