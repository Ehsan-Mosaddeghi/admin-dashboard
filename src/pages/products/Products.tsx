import { useEffect, useState } from "react";

import PageHeader from "@/components/ui/PageHeader/PageHeader";
import ProductsTable from "@/features/products/components/ProductsTable/ProductsTable";
import Button from "@/components/ui/Button/Button";
import CreateProductForm from "@/features/products/components/CreateProductForm/CreateProductForm";
import Modal from "@/components/ui/Modal/Modal";

function Products() {
  const [products, setProducts] = useState([]);
  const [showModal, setShowModal] = useState(false);

  const handleCloseModal = () => {
    setShowModal(false);
  };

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
        <Button size="md" variant="outline" onClick={() => setShowModal(true)}>
          Add New Product
        </Button>
      </PageHeader>
      <ProductsTable products={products} />

      <Modal title="New Product" isOpen={showModal} onClose={handleCloseModal}>
        <CreateProductForm onClose={handleCloseModal} />
      </Modal>
    </>
  );
}

export default Products;
