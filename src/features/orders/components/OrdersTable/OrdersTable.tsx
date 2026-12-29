import type { Order } from "@/features/orders/types";
import type { Column } from "@/components/ui/Table/Table.types";
import Table from "@/components/ui/Table/Table";
import OrderStatusBadge from "@/features/orders/components/OrderStatusBadge/OrdersStatusBadge";
import OrderActions from "@/features/orders/components/OrderActions/OrderActions";
import { useOrders } from "@/features/orders/hooks/useOrders";
import Link from "@/components/ui/Link/Link";

function OrdersTable({ orders }: { orders?: Order[] | null }) {
  const { isPending } = useOrders();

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
      cell: (order) => <OrderActions order={order} />,
    },
    {
      id: "detail",
      header: "",
      cell: (order) => (
        <Link variant="default" to={`/orders/${order.id}`}>
          Detail
        </Link>
      ),
    },
  ];

  return (
    <Table
      columns={columns}
      data={orders}
      isPending={isPending}
      emptyText="No orders yet."
    />
  );
}

export default OrdersTable;
