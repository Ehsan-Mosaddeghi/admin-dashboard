import PageHeader from "@/components/ui/PageHeader/PageHeader";
import ProductsTable from "@/features/products/components/ProductsTable/ProductsTable";
import Button from "@/components/ui/Button/Button";
import CreateProductForm from "@/features/products/components/CreateProductForm/CreateProductForm";
import Modal from "@/components/ui/Modal/Modal";
import { useProducts } from "@/features/products/hooks/useProducts";

function Products() {
  const { products } = useProducts();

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
          <Modal.Window name="product-form">
            <CreateProductForm />
          </Modal.Window>
        </Modal>
      </PageHeader>

      <ProductsTable products={products} />
    </>
  );
}

export default Products;
