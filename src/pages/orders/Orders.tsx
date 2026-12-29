import PageHeader from "@/components/ui/PageHeader/PageHeader";
import OrdersTable from "@/features/orders/components/OrdersTable/OrdersTable";
import { useOrders } from "@/features/orders/hooks/useOrders";

function Orders() {
  const { orders } = useOrders();

  return (
    <>
      <PageHeader
        title="Orders list"
        description="You can see all orders here and see detail of an order."
      />
      <OrdersTable orders={orders} />
    </>
  );
}

export default Orders;
