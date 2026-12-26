// import type { Product } from "@/features/products/types";

export type Order = {
  id: string;
  customer_id: string;
  total: number;
  status: string;
  created_at: string;
  order_number: number;
  customers: { full_name: string };
};
