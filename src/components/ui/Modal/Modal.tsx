import { createPortal } from "react-dom";

import styles from "./Modal.module.scss";

import type { ModalProps } from "@/components/ui/Modal/Modal.types";
import Button from "@/components/ui/Button/Button";
import { LuX } from "react-icons/lu";

function Modal({ title, children, onClose, isOpen }: ModalProps) {
  if (!isOpen) return null;

  return createPortal(
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <div className={styles.modal__header}>
          <h2 className="heading-secondary">{title}</h2>
          <Button onClick={onClose} variant="ghost">
            <LuX size={20} />
          </Button>
        </div>

        <div className={styles.modal__content}>{children}</div>
      </div>
    </div>,
    document.body,
  );
}

export default Modal;
