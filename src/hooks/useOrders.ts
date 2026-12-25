import { useEffect, useState } from "react";
import { getOrders } from "@/services/orders";
import type { Order } from "@/features/orders/types";
import toast from "react-hot-toast";

export function useOrders() {
  const [orders, setOrders] = useState<Order[] | null>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    async function loadOrders() {
      try {
        const data = await getOrders();
        setOrders(data);
        setError(null);
      } catch (err) {
        console.error(err);
        setError("Could not load orders!");
        toast.error("Could not load orders!");
      } finally {
        setIsLoading(false);
      }
    }

    loadOrders();
  }, [reloadKey]);

  const refetch = () => {
    setError(null);
    setIsLoading(true);
    setReloadKey((key) => key + 1);
  };

  return { orders, isLoading, error, refetch };
}
