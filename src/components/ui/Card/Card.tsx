import type { CardProps } from "@/components/ui/Card/Card.types";
import styles from "./Card.module.scss";
import clsx from "clsx";

function Card({ children, ...props }: CardProps) {
  return (
    <div className={clsx(styles.card, props.className)} {...props}>
      {children}
    </div>
  );
}

export default Card;
