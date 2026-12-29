import { getOrders } from "@/services/orders";
import { useQuery } from "@tanstack/react-query";

export function useOrders() {
  const {
    isPending,
    data: orders,
    error,
  } = useQuery({
    queryKey: ["orders"],
    queryFn: getOrders,
  });

  return { isPending, orders, error };
}
