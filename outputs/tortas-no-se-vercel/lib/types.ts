export type Customer = {
  id: string;
  customer_code: string;
  name: string;
  phone: string;
  stamps: number;
  rewards_available: number;
  created_at: string;
  updated_at: string;
};

export type TransactionType = "stamp_added" | "stamp_removed" | "reward_redeemed";

export type Transaction = {
  id: string;
  customer_id: string;
  type: TransactionType;
  notes: string | null;
  created_at: string;
};
