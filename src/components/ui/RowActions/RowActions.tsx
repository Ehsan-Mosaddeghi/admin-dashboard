import * as Menu from "@radix-ui/react-dropdown-menu";
import styles from "./RowActions.module.scss";
import Button from "@/components/ui/Button/Button";
import type { RowActionsProps } from "@/components/ui/RowActions/RowActions.types";
import type { MouseEvent } from "react";

export default function RowActions({ icon, actions }: RowActionsProps) {
  const stop = (e: MouseEvent) => e.stopPropagation();

  return (
    <Menu.Root>
      <Menu.Trigger asChild>
        <Button type="button" variant="ghost" aria-label={`Row Action`}>
          {icon}
        </Button>
      </Menu.Trigger>

      <Menu.Portal>
        <Menu.Content className={styles.menu} align="end" onClick={stop}>
          {actions.map((action) => (
            <Menu.Item
              key={action.label}
              className={styles.menu__item}
              onSelect={action.onClick}
            >
              {action.label}
            </Menu.Item>
          ))}
        </Menu.Content>
      </Menu.Portal>
    </Menu.Root>
  );
}
