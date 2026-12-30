import type { Order } from "@/features/orders/types";
import supabase from "@/lib/supabase";

export const getOrders = async () => {
  const { data, error } = await supabase
    .from("orders")
    .select("*, customers(full_name)")
    .order("created_at", { ascending: false });

  if (error) throw error;
  return data;
};

export const getOrder = async (id?: string) => {
  const { data, error } = await supabase
    .from("orders")
    .select("*, order_items(*)")
    .eq("id", id)
    .single();

  if (error) throw error;
  return data;
};

export const updateOrder = async (
  params: Omit<Order, "id" | "created_at">,
  id: string,
) => {
  const { data, error } = await supabase
    .from("orders")
    .update({ ...params })
    .eq("id", id)
    .select();

  if (error) throw error;
  return data;
};

export const deleteOrder = async (id: string) => {
  const { error } = await supabase.from("orders").delete().eq("id", id);

  if (error) throw error;
};

export const cancelOrder = async (id: string) => {
  const { error } = await supabase
    .from("orders")
    .update({ status: "cancelled" })
    .eq("id", id)
    .select()
    .single();

  if (error) throw error;
};
