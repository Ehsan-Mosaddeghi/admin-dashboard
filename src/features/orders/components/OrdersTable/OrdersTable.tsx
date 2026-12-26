import { LuEllipsisVertical } from "react-icons/lu";

import type { Order } from "@/features/orders/types";
import type { Column } from "@/components/ui/Table/Table.types";
import Button from "@/components/ui/Button/Button";
import Table from "@/components/ui/Table/Table";
import OrderStatusBadge from "@/features/orders/components/OrderStatusbBadge/OrdersStatusBadge";

function OrdersTable({ orders }: { orders: Order[] | null }) {
  const columns: Column<Order>[] = [
    {
      id: "orderId",
      header: "ID",
      cell: (order) => order.id.split("-", 1).concat("..."),
    },
    {
      id: "customer",
      header: "Customer",
      cell: (order) => order.customers.full_name,
    },
    {
      id: "total",
      header: "Total",
      cell: (order) => `$${order.total}`,
    },
    {
      id: "status",
      header: "Status",
      cell: (order) => <OrderStatusBadge status={order.status} />,
    },
    {
      id: "date",
      header: "Date",
      cell: (order) => new Date(order.created_at).toLocaleDateString(),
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

  return <Table columns={columns} data={orders} emptyText="No orders yet." />;
}

export default OrdersTable;
