import { LuEllipsisVertical } from "react-icons/lu";

import type { Order } from "@/features/orders/types";
import type { Column } from "@/components/ui/Table/Table.types";
import Table from "@/components/ui/Table/Table";
import OrderStatusBadge from "@/features/orders/components/OrderStatusBadge/OrdersStatusBadge";
import RowActions from "@/components/ui/RowActions/RowActions";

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
      cell: () => (
        <RowActions
          icon={<LuEllipsisVertical size={18} />}
          actions={[
            { label: "Details", onClick: () => console.log("detail clicked") },
            { label: "Delete", onClick: () => console.log("delete clicked") },
          ]}
        />
      ),
    },
  ];

  return <Table columns={columns} data={orders} emptyText="No orders yet." />;
}

export default OrdersTable;
