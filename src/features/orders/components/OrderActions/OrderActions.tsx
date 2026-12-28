import * as Menu from "@radix-ui/react-dropdown-menu";
import { LuEllipsisVertical } from "react-icons/lu";

import Button from "@/components/ui/Button/Button";
import Modal from "@/components/ui/Modal/Modal";
import styles from "@/components/ui/RowActions/RowActions.module.scss";
import type { Order } from "@/features/orders/types";

export default function OrderActions({ order }: { order: Order }) {
  return (
    <div onClick={(e) => e.stopPropagation()}>
      <Modal>
        <Menu.Root>
          <Menu.Trigger asChild>
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              aria-label="Row actions"
            >
              <LuEllipsisVertical size={18} />
            </Button>
          </Menu.Trigger>

          <Menu.Portal>
            <Menu.Content className={styles.menu} align="end">
              <Menu.Item
                className={styles.menu__item}
                onSelect={() => console.log("details", order.id)}
              >
                Details
              </Menu.Item>

              <Modal.Open opens="delete">
                <Menu.Item className={styles.menu__item}>Delete</Menu.Item>
              </Modal.Open>
            </Menu.Content>
          </Menu.Portal>
        </Menu.Root>

        <Modal.Window name="delete">
          <Modal.Header>Delete order</Modal.Header>
          <Modal.Body>
            Delete the order with this ID: {order.id}?
            <Modal.Footer>
              <Modal.Close>
                <Button variant="ghost" size="md">
                  Cancel
                </Button>
              </Modal.Close>
              <Button variant="destructive" size="md">
                Delete
              </Button>
            </Modal.Footer>
          </Modal.Body>
        </Modal.Window>
      </Modal>
    </div>
  );
}
