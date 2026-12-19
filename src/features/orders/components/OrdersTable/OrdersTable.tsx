import Table from "@/components/ui/Table/Table";

import type { Order } from "@/features/orders/types";
import type { Column } from "@/components/ui/Table/Table.types";
import Button from "@/components/ui/Button/Button";
import { LuEllipsisVertical } from "react-icons/lu";

function OrdersTable({ orders }: { orders: Order[] }) {
  const columns: Column<Order>[] = [
    {
      id: "orderId",
      header: "Order Id",
      cell: (order) => order.id,
    },
    {
      id: "userId",
      header: "User Id",
      cell: (order) => order.userId,
    },
    {
      id: "totalProducts",
      header: "Total Products",
      cell: (order) => order.totalProducts,
    },
    {
      id: "totalPrice",
      header: "Total Price",
      cell: (order) => `$${order.total}`,
    },
    {
      id: "discountedTotalPrice",
      header: "Discounted Total Price",
      cell: (order) => `$${order.discountedTotal}`,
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
