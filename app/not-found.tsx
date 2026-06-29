import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center px-5 text-center">
      <div className="max-w-sm">
        <h1 className="font-display text-4xl font-black uppercase text-brand-cream">Tarjeta no encontrada</h1>
        <p className="mt-3 text-brand-cream/70">Revisa el ID del cliente o registra una nueva tarjeta.</p>
        <Link
          href="/registro"
          className="mt-6 inline-flex min-h-12 items-center justify-center rounded-lg bg-brand-mustard px-5 font-black uppercase text-black"
        >
          Registrar cliente
        </Link>
      </div>
    </main>
  );
}
