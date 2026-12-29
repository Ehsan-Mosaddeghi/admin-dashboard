import { cancelOrder } from "@/services/orders";
import { useState } from "react";
import toast from "react-hot-toast";

export function useCancelOrder() {
  const [cancellingId, setCancellingId] = useState<string | null>(null);

  const cancel = async (id: string, onSuccess?: () => void) => {
    setCancellingId(id);

    try {
      await cancelOrder(id);
      toast.success("Order cancelled.");
      onSuccess?.();
      return true;
    } catch (err) {
      console.error(err);
      toast.error("Could not cancel order.");
      return false;
    } finally {
      setCancellingId(null);
    }
  };

  return { cancellingId, cancel };
}
