import {
  createContext,
  useContext,
  useState,
  type ComponentProps,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import { Slot } from "@radix-ui/react-slot";
import { LuX } from "react-icons/lu";

import Button from "@/components/ui/Button/Button";
import styles from "./Modal.module.scss";
import type {
  ModalContextValue,
  OpenProps,
  WindowProps,
} from "@/components/ui/Modal/Modal.types";
import { useOutsideClick } from "@/hooks/useOutsideClick";

const ModalContext = createContext<ModalContextValue | null>(null);

function useModal() {
  const context = useContext(ModalContext);
  if (!context) throw new Error("Modal parts must be used inside <Modal>");
  return context;
}

function Modal({ children }: { children: ReactNode }) {
  const [openName, setOpenName] = useState("");
  const close = () => setOpenName("");

  return (
    <ModalContext.Provider value={{ openName, setOpenName, close }}>
      {children}
    </ModalContext.Provider>
  );
}

function Open({ opens, ...props }: OpenProps) {
  const { setOpenName } = useModal();

  return <Slot {...props} onClick={() => setOpenName(opens)} />;
}

function Close({ ...props }: ComponentProps<typeof Slot>) {
  const { close } = useModal();

  return <Slot {...props} onClick={() => close()} />;
}

function Window({ children, name }: WindowProps) {
  const { openName, close } = useModal();

  const ref = useOutsideClick(close);

  if (name !== openName) return null;

  return createPortal(
    <div className={styles.overlay}>
      <div className={styles.modal} ref={ref}>
        {children}
      </div>
    </div>,
    document.body,
  );
}

function Header({ children }: { children: ReactNode }) {
  const { close } = useModal();

  return (
    <div className={styles.modal__header}>
      <h2 className="heading-secondary">{children}</h2>
      <Button onClick={close} variant="ghost" size="icon-sm" aria-label="Close">
        <LuX size={20} />
      </Button>
    </div>
  );
}

function Body({ children }: { children: ReactNode }) {
  return <div className={styles.modal__content}>{children}</div>;
}

function Footer({ children }: { children: ReactNode }) {
  return <div className={styles.modal__footer}>{children}</div>;
}

Modal.Open = Open;
Modal.Close = Close;
Modal.Window = Window;
Modal.Header = Header;
Modal.Body = Body;
Modal.Footer = Footer;

export default Modal;
