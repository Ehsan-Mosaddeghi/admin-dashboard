export type Order = {
  id: string;
  customer_id: string;
  total: number;
  status: OrderStatus;
  created_at: string;
  order_number: number;
  customers: { full_name: string };
};

export type OrderStatus =
  | "pending"
  | "processing"
  | "shipped"
  | "delivered"
  | "cancelled"
  | "refunded";
