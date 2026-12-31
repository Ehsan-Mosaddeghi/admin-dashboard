import { LuEllipsisVertical } from "react-icons/lu";

import Button from "@/components/ui/Button/Button";
import Table from "@/components/ui/Table/Table";
import styles from "./ProductsTable.module.scss";

import type { Column } from "@/components/ui/Table/Table.types";
import type { Product } from "@/features/products/types";
import ProductStockBadge from "@/features/products/components/ProductStockBadge/ProductStockBadge";
import { formatCurrency } from "@/utils";
import { useProducts } from "@/features/products/hooks/useProducts";

function ProductsTable({ products }: { products?: Product[] }) {
  const { isPending } = useProducts();

  const columns: Column<Product>[] = [
    {
      id: "image",
      header: "",
      cell: (product) => (
        <img src={product.image_url} alt="" className={styles.table__img} />
      ),
    },
    {
      id: "sku",
      header: "Product",
      cell: (product) => product.sku,
    },
    { id: "title", header: "Title", cell: (product) => product.name },
    {
      id: "category",
      header: "Category",
      cell: (product) => product.categories.name,
    },
    {
      id: "brand",
      header: "Stock",
      cell: (product) => <ProductStockBadge stock={product.stock} />,
    },
    {
      id: "price",
      header: "Price",
      cell: (product) => formatCurrency(product.price),
    },
    {
      id: "actions",
      header: "",
      cell: (product) => (
        <Button type="button" variant="ghost" aria-label={`Actions for `}>
          <LuEllipsisVertical size={18} />
        </Button>
      ),
    },
  ];

  return <Table data={products} columns={columns} isPending={isPending} />;
}

export default ProductsTable;
