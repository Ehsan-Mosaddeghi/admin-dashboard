import Badge from "@/components/ui/Badge/Badge";
import type { BadgeProps } from "@/components/ui/Badge/Badge.types";
import type { OrderStatus } from "@/features/orders/types";

function OrderStatusBadge({ status }: { status: OrderStatus }) {
  const statusTone: Record<OrderStatus, BadgeProps["variant"]> = {
    pending: "warning",
    processing: "primary",
    shipped: "info",
    delivered: "success",
    cancelled: "destructive",
    refunded: "neutral",
  };
  return (
    <Badge variant={statusTone[status] || "primary"} size="md">
      {status}
    </Badge>
  );
}

export default OrderStatusBadge;
