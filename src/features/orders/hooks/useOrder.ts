import { getOrder } from "@/services/orders";
import { useQuery } from "@tanstack/react-query";
import { useParams } from "react-router";

export function useOrder() {
  const { orderId } = useParams();

  const {
    data: order,
    isPending,
    error,
  } = useQuery({
    queryKey: ["order", orderId],
    queryFn: () => getOrder(orderId),
  });

  return { order, isPending, error };
}
