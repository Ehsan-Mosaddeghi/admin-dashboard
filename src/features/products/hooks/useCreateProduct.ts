import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";

import { createProduct } from "@/services/products";

export const useCreateProduct = () => {
  const queryClient = useQueryClient();

  const { mutate: createProductFn, isPending: isCreating } = useMutation({
    mutationFn: createProduct,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["products"],
      });
      toast.success("New product successfully created.");
    },
    onError: (err) => {
      toast.error(err.message);
    },
  });

  return { createProductFn, isCreating };
};
