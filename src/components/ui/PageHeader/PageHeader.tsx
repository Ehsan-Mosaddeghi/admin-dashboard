import type { ReactNode } from "react";
import { LuArrowLeft } from "react-icons/lu";

import styles from "./PageHeader.module.scss";
import Button from "@/components/ui/Button/Button";
import { useNavigate } from "react-router";

interface PageHeaderProps {
  title: string;
  description?: string;
  children?: ReactNode;
}

function PageHeader({ title, description, children }: PageHeaderProps) {
  const navigate = useNavigate();

  return (
    <div className={`${styles.header} u-margin-bottom-md`}>
      <div className={styles["content-box"]}>
        <Button variant="ghost" size="sm" onClick={() => navigate(-1)}>
          <LuArrowLeft size={18} />
        </Button>
        <div>
          <h1 className="heading-primary">{title}</h1>
          <p className="paragraph">{description}</p>
        </div>
      </div>

      {children && <div className="">{children}</div>}
    </div>
  );
}

export default PageHeader;
