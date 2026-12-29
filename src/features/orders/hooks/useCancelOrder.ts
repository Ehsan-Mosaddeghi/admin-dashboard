import { cancelOrder } from "@/services/orders";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";

export function useCancelOrder() {
  const queryClient = useQueryClient();

  const { mutate: cancelOrderFn, isPending: isCancelling } = useMutation({
    mutationFn: cancelOrder,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["orders"],
      });
      toast.success("Order cancelled.");
    },
    onError: (error) => toast.error(error.message),
  });

  return { cancelOrderFn, isCancelling };
}
