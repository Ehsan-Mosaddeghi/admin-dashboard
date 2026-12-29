import * as Menu from "@radix-ui/react-dropdown-menu";
import { LuEllipsisVertical } from "react-icons/lu";

import Button from "@/components/ui/Button/Button";
import Modal from "@/components/ui/Modal/Modal";
import styles from "./OrderActions.module.scss";
import type { Order } from "@/features/orders/types";
import clsx from "clsx";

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
                <Menu.Item
                  className={clsx(
                    styles.menu__item,
                    styles[`menu__item--destructive`],
                  )}
                >
                  Cancel Order
                </Menu.Item>
              </Modal.Open>
            </Menu.Content>
          </Menu.Portal>
        </Menu.Root>

        <Modal.Window name="delete">
          <Modal.Header>Cancel Order</Modal.Header>
          <Modal.Body>
            Cancel the order with this ID: {order.id}?
            <Modal.Footer>
              <Button variant="destructive" size="md">
                Cancel Order
              </Button>
            </Modal.Footer>
          </Modal.Body>
        </Modal.Window>
      </Modal>
    </div>
  );
}
