import PageHeader from "@/components/ui/PageHeader/PageHeader";
import OrdersTable from "@/features/orders/components/OrdersTable/OrdersTable";
import { useEffect, useState } from "react";

function Orders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const init = async () => {
      const res = await fetch("https://dummyjson.com/carts");
      const json = await res.json();
      console.log(json);
      setOrders(json.carts);
    };
    init();
  }, []);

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
