import { LuEllipsisVertical } from "react-icons/lu";

import Button from "@/components/ui/Button/Button";
import Table from "@/components/ui/Table/Table";

import type { Column } from "@/components/ui/Table/Table.types";
import type { Product } from "@/features/products/types";

function ProductsTable({ products }: { products: Product[] }) {
  const columns: Column<Product>[] = [
    {
      id: "image",
      header: "",
      cell: (product) => <img src={product.thumbnail} alt="" height={70} />,
    },
    {
      id: "id",
      header: "Id",
      cell: (product) => String(product.id).padStart(3, "0"),
    },
    { id: "title", header: "Title", cell: (product) => product.title },
    { id: "brand", header: "Brand", cell: (product) => product.brand ?? "—" },
    { id: "price", header: "Price", cell: (product) => `$${product.price}` },
    {
      id: "actions",
      header: "",
      cell: (product) => (
        <Button
          type="button"
          variant="ghost"
          aria-label={`Actions for ${product.title}`}
        >
          <LuEllipsisVertical size={18} />
        </Button>
      ),
    },
  ];

  return <Table data={products} columns={columns} />;
}

export default ProductsTable;
