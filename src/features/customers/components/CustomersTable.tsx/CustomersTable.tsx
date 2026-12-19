import Table from "@/components/ui/Table/Table";
import type { Column } from "@/components/ui/Table/Table.types";
import type { Customer } from "@/features/customers/types";

function CustomersTable({ customers }: { customers: Customer[] }) {
  const columns: Column<Customer>[] = [
    {
      id: "image",
      header: "",
      cell: (user) => <img src={user.image} alt={user.firstName} height={40} />,
    },
    {
      id: "id",
      header: "ID",
      cell: (user) => user.id,
    },
    {
      id: "name",
      header: "Name",
      cell: (user) => `${user.firstName} ${user.lastName}`,
    },
    {
      id: "email",
      header: "Email",
      cell: (user) => user.email,
    },
    {
      id: "city",
      header: "City",
      cell: (user) => user.address.city,
    },
    {
      id: "address",
      header: "Address",
      cell: (user) => user.address.address,
    },
    {
      id: "role",
      header: "Role",
      cell: (user) => user.role,
    },
  ];

  return <Table columns={columns} data={customers} />;
}

export default CustomersTable;
