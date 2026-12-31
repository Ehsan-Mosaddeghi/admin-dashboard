import Input from "@/components/ui/Input/Input";
import styles from "./CreateProductForm.module.scss";
import Button from "@/components/ui/Button/Button";
import Modal from "@/components/ui/Modal/Modal";

type CreateProductFormProps = {
  onCloseModal?: () => void;
};

function CreateProductForm({ onCloseModal }: CreateProductFormProps) {
  return (
    <>
      <Modal.Header>New Product</Modal.Header>

      <Modal.Body>
        <form className={styles.form__container}>
          <Input
            id="name"
            placeholder="Write product name"
            label="Product Name"
          />
          <Input
            id="category"
            placeholder="Write product category"
            label="Product category"
          />
          <Input
            id="description"
            placeholder="lorem lasdpasd asdlaspdpokaks asdqw"
            label="Product Description"
          />
          <Input id="price" placeholder="$0.00" label="Product Price" />

          <Input id="sku" placeholder="HM-001" label="Product SKU" />
          <Input id="stock" placeholder="150" label="Product Stock" />
          <Modal.Footer>
            <Button
              type="button"
              size="md"
              variant="destructive"
              onClick={onCloseModal}
            >
              Cancel
            </Button>
            <Button size="md" variant="primary">
              Submit
            </Button>
          </Modal.Footer>
        </form>
      </Modal.Body>
    </>
  );
}

export default CreateProductForm;
