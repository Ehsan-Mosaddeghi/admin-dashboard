import { useEffect, useState } from "react";

import PageHeader from "@/components/ui/PageHeader/PageHeader";
import ProductsTable from "@/features/products/components/ProductsTable/ProductsTable";

function Products() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const init = async () => {
      const res = await fetch("https://dummyjson.com/products");
      const json = await res.json();
      console.log(json);
      setProducts(json.products);
    };
    init();
  }, []);

  return (
    <>
      <PageHeader
        title="Products"
        description="Here you can show products, delete and edit them"
      />
      <ProductsTable products={products} />
    </>
  );
}

export default Products;
