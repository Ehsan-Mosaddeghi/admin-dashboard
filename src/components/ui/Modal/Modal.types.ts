import type { Slot } from "@radix-ui/react-slot";
import type { ComponentProps, ReactElement } from "react";

export type ModalContextValue = {
  openName: string;
  setOpenName: (name: string) => void;
  close: () => void;
};

export type OpenProps = ComponentProps<typeof Slot> & { opens: string };

export type WindowProps = {
  name: string;
  children: ReactElement<{ onCloseModal?: () => void }>;
};
