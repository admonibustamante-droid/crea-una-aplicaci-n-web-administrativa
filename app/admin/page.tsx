"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Gift, Minus, Plus, Search, ShieldCheck } from "lucide-react";
import type { Customer, Transaction } from "@/lib/types";
import { LoadingButton } from "@/components/LoadingButton";
import { StampGrid } from "@/components/StampGrid";

const labels: Record<string, string> = {
  stamp_added: "Sello agregado",
  stamp_removed: "Sello retirado",
  reward_redeemed: "Premio canjeado"
};

export default function AdminPage() {
  const [password, setPassword] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [query, setQuery] = useState("");
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [selected, setSelected] = useState<Customer | null>(null);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [actionLoading, setActionLoading] = useState("");

  const selectedStatus = useMemo(() => {
    if (!selected) return "";
    if (selected.rewards_available > 0 || selected.stamps >= 8) return "Premio disponible: 1 torta gratis";
    return `Te faltan ${8 - selected.stamps} sellos`;
  }, [selected]);

  useEffect(() => {
    const savedPassword = window.localStorage.getItem("tns-admin-password");
    if (savedPassword) {
      setPassword(savedPassword);
      setIsLoggedIn(true);
    }
  }, []);

  useEffect(() => {
    if (isLoggedIn) {
      void searchCustomers("");
    }
  }, [isLoggedIn]);

  async function searchCustomers(nextQuery = query) {
    setLoading(true);
    setError("");
    const response = await fetch("/api/admin/search", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-admin-password": password
      },
      body: JSON.stringify({ query: nextQuery })
    });

    const payload = await response.json();
    setLoading(false);

    if (!response.ok) {
      setError(payload.error || "No se pudo buscar.");
      if (response.status === 401) {
        setIsLoggedIn(false);
        window.localStorage.removeItem("tns-admin-password");
      }
      return;
    }

    setCustomers(payload.customers);
    setSelected(payload.customers[0] ?? null);
    setTransactions(payload.transactions);
  }

  async function loadTransactions(customer: Customer) {
    setSelected(customer);
    const response = await fetch(`/api/admin/transactions/${customer.id}`, {
      headers: { "x-admin-password": password }
    });
    const payload = await response.json();
    if (response.ok) setTransactions(payload.transactions);
  }

  async function mutate(action: "add" | "remove" | "redeem") {
    if (!selected) return;
    setActionLoading(action);
    setError("");

    const response = await fetch("/api/admin/stamp", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-admin-password": password
      },
      body: JSON.stringify({ customerId: selected.id, action })
    });

    const payload = await response.json();
    setActionLoading("");

    if (!response.ok) {
      setError(payload.error || "No se pudo actualizar.");
      return;
    }

    setSelected(payload.customer);
    setTransactions(payload.transactions);
    setCustomers((current) =>
      current.map((customer) => (customer.id === payload.customer.id ? payload.customer : customer))
    );
  }

  function onLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    window.localStorage.setItem("tns-admin-password", password);
    setIsLoggedIn(true);
  }

  function onSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void searchCustomers();
  }

  if (!isLoggedIn) {
    return (
      <main className="min-h-screen px-5 py-5">
        <section className="mx-auto w-full max-w-md">
          <Link href="/" className="inline-flex items-center gap-2 text-sm font-bold text-brand-cream/75">
            <ArrowLeft size={18} /> Inicio
          </Link>

          <form onSubmit={onLogin} className="mt-8 rounded-lg border border-brand-mustard/35 bg-black/60 p-5 shadow-glow">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-brand-mustard text-black">
                <ShieldCheck size={24} />
              </div>
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.2em] text-brand-mustard">Admin</p>
                <h1 className="font-display text-3xl font-black uppercase text-brand-cream">Acceso</h1>
              </div>
            </div>
            <label className="mt-6 block">
              <span className="text-sm font-bold text-brand-cream">Contraseña</span>
              <input
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                type="password"
                className="mt-2 min-h-12 w-full rounded-lg bg-brand-cream px-4 font-bold text-black outline-none"
                required
              />
            </label>
            <LoadingButton className="mt-5 w-full bg-brand-mustard text-black" type="submit">
              Entrar
            </LoadingButton>
          </form>
        </section>
      </main>
    );
  }

  return (
    <main className="min-h-screen px-4 py-5">
      <section className="mx-auto w-full max-w-5xl">
        <div className="flex items-center justify-between gap-3">
          <Link href="/" className="inline-flex items-center gap-2 text-sm font-bold text-brand-cream/75">
            <ArrowLeft size={18} /> Inicio
          </Link>
          <button
            onClick={() => {
              window.localStorage.removeItem("tns-admin-password");
              setIsLoggedIn(false);
            }}
            className="rounded-lg border border-brand-cream/20 px-3 py-2 text-sm font-bold text-brand-cream/75"
          >
            Salir
          </button>
        </div>

        <header className="mt-5">
          <p className="text-sm font-bold uppercase tracking-[0.24em] text-brand-mustard">Tortas No Sé</p>
          <h1 className="font-display text-4xl font-black uppercase leading-none text-brand-cream">Panel admin</h1>
        </header>

        <form onSubmit={onSearch} className="mt-5 flex gap-2">
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Nombre, WhatsApp o ID"
            className="min-h-12 min-w-0 flex-1 rounded-lg bg-brand-cream px-4 font-bold text-black outline-none"
          />
          <button className="flex min-h-12 w-12 items-center justify-center rounded-lg bg-brand-mustard text-black">
            <Search size={20} />
          </button>
        </form>

        {error && <p className="mt-3 rounded-lg bg-brand-red/25 px-4 py-3 text-sm font-bold text-brand-cream">{error}</p>}

        <div className="mt-5 grid gap-4 lg:grid-cols-[19rem_1fr]">
          <aside className="space-y-2">
            {loading && <p className="rounded-lg bg-brand-cream/10 p-4 font-bold text-brand-cream">Buscando...</p>}
            {!loading && customers.length === 0 && (
              <p className="rounded-lg bg-brand-cream/10 p-4 font-bold text-brand-cream/70">Sin clientes.</p>
            )}
            {customers.map((customer) => (
              <button
                key={customer.id}
                onClick={() => loadTransactions(customer)}
                className={`w-full rounded-lg border p-4 text-left ${
                  selected?.id === customer.id
                    ? "border-brand-mustard bg-brand-mustard text-black"
                    : "border-brand-cream/15 bg-brand-cream/5 text-brand-cream"
                }`}
              >
                <p className="font-display text-xl font-black uppercase leading-none">{customer.name}</p>
                <p className="mt-2 text-sm font-bold">{customer.customer_code} · {customer.phone}</p>
                <p className="mt-1 text-sm font-bold">Sellos: {customer.stamps}/8</p>
              </button>
            ))}
          </aside>

          <section className="rounded-lg border border-brand-mustard/35 bg-black/55 p-4 shadow-glow">
            {selected ? (
              <>
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <p className="text-sm font-bold uppercase tracking-[0.18em] text-brand-mustard">
                      {selected.customer_code}
                    </p>
                    <h2 className="font-display text-3xl font-black uppercase text-brand-cream">{selected.name}</h2>
                    <p className="mt-1 font-bold text-brand-cream/70">{selected.phone}</p>
                  </div>
                  <Link
                    href={`/cliente/${selected.customer_code}`}
                    className="inline-flex min-h-10 items-center justify-center rounded-lg border border-brand-cream/20 px-4 text-sm font-black uppercase text-brand-cream"
                  >
                    Ver tarjeta
                  </Link>
                </div>

                <div className="mt-5">
                  <StampGrid stamps={selected.stamps} />
                </div>

                <p className="mt-4 rounded-lg bg-brand-cream p-4 font-display text-2xl font-black uppercase leading-none text-black">
                  {selectedStatus}
                </p>

                <div className="mt-4 grid grid-cols-3 gap-2">
                  <LoadingButton
                    loading={actionLoading === "add"}
                    onClick={() => mutate("add")}
                    className="flex items-center justify-center gap-2 bg-brand-mustard text-black"
                  >
                    <Plus size={18} /> 1
                  </LoadingButton>
                  <LoadingButton
                    loading={actionLoading === "remove"}
                    onClick={() => mutate("remove")}
                    className="flex items-center justify-center gap-2 border border-brand-cream/20 text-brand-cream"
                  >
                    <Minus size={18} /> 1
                  </LoadingButton>
                  <LoadingButton
                    loading={actionLoading === "redeem"}
                    onClick={() => mutate("redeem")}
                    className="flex items-center justify-center gap-2 bg-brand-red text-brand-cream"
                  >
                    <Gift size={18} /> Canje
                  </LoadingButton>
                </div>

                <div className="mt-6">
                  <h3 className="font-display text-2xl font-black uppercase text-brand-cream">Historial</h3>
                  <div className="mt-3 space-y-2">
                    {transactions.length === 0 && (
                      <p className="rounded-lg bg-brand-cream/10 p-3 text-sm font-bold text-brand-cream/70">
                        Sin movimientos.
                      </p>
                    )}
                    {transactions.map((transaction) => (
                      <div key={transaction.id} className="rounded-lg bg-brand-cream/10 p-3">
                        <p className="font-black text-brand-cream">{labels[transaction.type] ?? transaction.type}</p>
                        <p className="mt-1 text-sm text-brand-cream/70">{transaction.notes}</p>
                        <p className="mt-1 text-xs font-bold text-brand-mustard">
                          {new Date(transaction.created_at).toLocaleString("es-MX")}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            ) : (
              <p className="p-6 text-center font-bold text-brand-cream/70">Selecciona un cliente.</p>
            )}
          </section>
        </div>
      </section>
    </main>
  );
}
