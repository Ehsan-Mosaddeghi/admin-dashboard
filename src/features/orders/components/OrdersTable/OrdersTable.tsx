import Table from "@/components/ui/Table/Table";

import type { Order } from "@/features/orders/types";
import type { Column } from "@/components/ui/Table/Table.types";
import Button from "@/components/ui/Button/Button";
import { LuEllipsisVertical } from "react-icons/lu";

function OrdersTable({ orders }: { orders: Order[] | null }) {
  const columns: Column<Order>[] = [
    {
      id: "orderId",
      header: "Order Id",
      cell: (order) => order.id,
    },
    {
      id: "customerId",
      header: "Customer Id",
      cell: (order) => order.customer_id,
    },
    {
      id: "totalProducts",
      header: "Total Products",
      cell: (order) => order.order_number,
    },
    {
      id: "totalPrice",
      header: "Total Price",
      cell: (order) => `$${order.total}`,
    },
    {
      id: "status",
      header: "Status",
      cell: (order) => `${order.status}`,
    },
    {
      id: "actions",
      header: "",
      cell: (order) => (
        <Button
          type="button"
          variant="ghost"
          aria-label={`Actions for Order${order.id}`}
        >
          <LuEllipsisVertical size={18} />
        </Button>
      ),
    },
  ];

  return <Table columns={columns} data={orders} />;
}

export default OrdersTable;
