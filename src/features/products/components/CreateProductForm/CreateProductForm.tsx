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
            id="product-title"
            placeholder="Write product title"
            label="Product Title"
          />
          <Input
            id="product-brand"
            placeholder="Write product brand"
            label="Product Brand"
          />
          <Input id="product-price" placeholder="$00.0" label="Product Price" />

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
