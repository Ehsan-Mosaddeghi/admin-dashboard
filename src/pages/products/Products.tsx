import { useEffect, useState } from "react";

import PageHeader from "@/components/ui/PageHeader/PageHeader";
import ProductsTable from "@/features/products/components/ProductsTable/ProductsTable";
import Button from "@/components/ui/Button/Button";
import CreateProductForm from "@/features/products/components/CreateProductForm/CreateProductForm";
import Modal from "@/components/ui/Modal/Modal";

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
      >
        <Modal>
          <Modal.Open opens="product-form">
            <Button size="md" variant="outline">
              Add New Product
            </Button>
          </Modal.Open>
          <Modal.Window name="product-form" title="New Product">
            <CreateProductForm />
          </Modal.Window>
        </Modal>
      </PageHeader>

      <ProductsTable products={products} />
    </>
  );
}

export default Products;
