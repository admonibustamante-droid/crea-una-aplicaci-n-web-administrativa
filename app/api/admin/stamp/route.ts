import { NextResponse } from "next/server";
import { assertAdmin } from "@/app/api/admin/_auth";
import { getSupabaseAdmin } from "@/lib/supabaseAdmin";
import type { TransactionType } from "@/lib/types";

type Action = "add" | "remove" | "redeem";

const notes: Record<Action, string> = {
  add: "Sello agregado por compra.",
  remove: "Sello retirado manualmente.",
  redeem: "Premio canjeado: 1 torta gratis."
};

const transactionTypes: Record<Action, TransactionType> = {
  add: "stamp_added",
  remove: "stamp_removed",
  redeem: "reward_redeemed"
};

export async function POST(request: Request) {
  const authError = assertAdmin(request);
  if (authError) return authError;

  const body = await request.json().catch(() => ({}));
  const customerId = typeof body.customerId === "string" ? body.customerId : "";
  const action = body.action as Action;

  if (!customerId || !["add", "remove", "redeem"].includes(action)) {
    return NextResponse.json({ error: "Solicitud inválida." }, { status: 400 });
  }

  const supabase = getSupabaseAdmin();
  const { data: customer, error: customerError } = await supabase
    .from("customers")
    .select("*")
    .eq("id", customerId)
    .single();

  if (customerError || !customer) {
    return NextResponse.json({ error: "Cliente no encontrado." }, { status: 404 });
  }

  let nextStamps = customer.stamps as number;
  let nextRewards = customer.rewards_available as number;

  if (action === "add") {
    if (nextRewards > 0 || nextStamps >= 8) {
      nextStamps = 8;
      nextRewards = Math.max(nextRewards, 1);
    } else {
      nextStamps += 1;
      if (nextStamps >= 8) nextRewards = 1;
    }
  }

  if (action === "remove") {
    nextStamps = Math.max(0, nextStamps - 1);
    if (nextStamps < 8) nextRewards = 0;
  }

  if (action === "redeem") {
    if (nextRewards < 1 && nextStamps < 8) {
      return NextResponse.json({ error: "El cliente aún no tiene premio disponible." }, { status: 400 });
    }
    nextStamps = 0;
    nextRewards = 0;
  }

  const { data: updatedCustomer, error: updateError } = await supabase
    .from("customers")
    .update({
      stamps: nextStamps,
      rewards_available: nextRewards,
      updated_at: new Date().toISOString()
    })
    .eq("id", customerId)
    .select("*")
    .single();

  if (updateError) {
    return NextResponse.json({ error: updateError.message }, { status: 500 });
  }

  await supabase.from("transactions").insert({
    customer_id: customerId,
    type: transactionTypes[action],
    notes: notes[action]
  });

  const { data: transactions } = await supabase
    .from("transactions")
    .select("*")
    .eq("customer_id", customerId)
    .order("created_at", { ascending: false })
    .limit(50);

  return NextResponse.json({ customer: updatedCustomer, transactions: transactions ?? [] });
}
