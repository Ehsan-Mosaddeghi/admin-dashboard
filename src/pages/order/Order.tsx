import PageHeader from "@/components/ui/PageHeader/PageHeader";
import { useOrder } from "@/features/orders/hooks/useOrder";

function Order() {
  const { order } = useOrder();

  return <PageHeader title={`Order: ${order?.id}`} />;
}

export default Order;
