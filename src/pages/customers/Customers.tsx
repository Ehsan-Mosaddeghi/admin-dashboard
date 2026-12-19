import PageHeader from "@/components/ui/PageHeader/PageHeader";
import CustomersTable from "@/features/customers/components/CustomersTable.tsx/CustomersTable";
import { useEffect, useState } from "react";

function Customers() {
  const [customers, setCustomers] = useState([]);

  useEffect(() => {
    const init = async () => {
      const res = await fetch("https://dummyjson.com/users");
      const json = await res.json();
      setCustomers(json.users);
    };
    init();
  }, []);

  return (
    <>
      <PageHeader title="Customers List" />
      <CustomersTable customers={customers} />
    </>
  );
}

export default Customers;
