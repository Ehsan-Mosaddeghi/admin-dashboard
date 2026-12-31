import { getProducts } from "@/services/products";
import { useQuery } from "@tanstack/react-query";

export const useProducts = () => {
  const {
    data: products,
    isPending,
    error,
  } = useQuery({ queryKey: ["products"], queryFn: getProducts });

  return { products, isPending, error };
};
