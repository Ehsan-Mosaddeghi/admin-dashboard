import Input from "@/components/ui/Input/Input";
import styles from "./CreateProductForm.module.scss";
import Button from "@/components/ui/Button/Button";

type CreateProductFormProps = {
  onClose: () => void;
};

function CreateProductForm({ onClose }: CreateProductFormProps) {
  return (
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

      <div className={styles["form__btn-container"]}>
        <Button size="md" variant="destructive" onClick={onClose}>
          Cancel
        </Button>
        <Button size="md" variant="primary">
          Submit
        </Button>
      </div>
    </form>
  );
}

export default CreateProductForm;
