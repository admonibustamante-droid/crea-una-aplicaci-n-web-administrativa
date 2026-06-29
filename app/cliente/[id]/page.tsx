import { notFound } from "next/navigation";
import { getCustomerUrl } from "@/lib/brand";
import { getSupabaseAdmin } from "@/lib/supabaseAdmin";
import type { Customer } from "@/lib/types";
import CustomerCard from "./CustomerCard";

export const dynamic = "force-dynamic";

async function getCustomer(code: string): Promise<Customer | null> {
  const supabase = getSupabaseAdmin();
  const { data } = await supabase
    .from("customers")
    .select("*")
    .eq("customer_code", decodeURIComponent(code).toUpperCase())
    .single();

  return data ?? null;
}

export default async function ClientePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const customer = await getCustomer(id);

  if (!customer) notFound();

  return <CustomerCard customer={customer} cardUrl={getCustomerUrl(customer.customer_code)} />;
}
