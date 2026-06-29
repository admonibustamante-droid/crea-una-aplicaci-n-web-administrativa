import { NextResponse } from "next/server";
import { assertAdmin } from "@/app/api/admin/_auth";
import { getSupabaseAdmin } from "@/lib/supabaseAdmin";
import { cleanSearch, cleanText, normalizePhone } from "@/lib/validators";

export async function POST(request: Request) {
  const authError = assertAdmin(request);
  if (authError) return authError;

  const body = await request.json().catch(() => ({}));
  const query = typeof body.query === "string" ? cleanSearch(body.query) : "";
  const supabase = getSupabaseAdmin();

  let customersQuery = supabase
    .from("customers")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(25);

  if (query) {
    const phone = normalizePhone(query);
    customersQuery = customersQuery.or(
      `name.ilike.%${query}%,phone.ilike.%${phone || query}%,customer_code.ilike.%${query.toUpperCase()}%`
    );
  }

  const { data: customers, error } = await customersQuery;

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  const firstCustomerId = customers?.[0]?.id;
  const { data: transactions } = firstCustomerId
    ? await supabase
        .from("transactions")
        .select("*")
        .eq("customer_id", firstCustomerId)
        .order("created_at", { ascending: false })
        .limit(30)
    : { data: [] };

  return NextResponse.json({ customers: customers ?? [], transactions: transactions ?? [] });
}
