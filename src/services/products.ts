import type { Product } from "@/features/products/types";
import supabase from "@/lib/supabase";

export const getProducts = async () => {
  const { data, error } = await supabase
    .from("products")
    .select("*, categories(name)");

  if (error) throw error;
  return data;
};

export const getProduct = async (id: string) => {
  const { data, error } = await supabase
    .from("products")
    .select("*")
    .eq("id", id)
    .single();

  if (error) throw error;
  return data;
};

export const createProduct = async (
  params: Omit<Product, "id" | "created_at">,
) => {
  const { data, error } = await supabase
    .from("products")
    .insert([{ ...params }])
    .single();

  if (error) throw error;

  return data;
};

export const updateProduct = async (
  params: Omit<Product, "id" | "created_at">,
  id: string,
) => {
  const { data, error } = await supabase
    .from("products")
    .update({ ...params })
    .eq("id", id)
    .single();

  if (error) throw error;

  return data;
};

export const deleteProduct = async (id: string) => {
  const { error } = await supabase.from("products").delete().eq("id", id);

  if (error) throw error;
};
