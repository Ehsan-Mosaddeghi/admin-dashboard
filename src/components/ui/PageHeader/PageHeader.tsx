import { LuArrowLeft } from "react-icons/lu";
import { useNavigate } from "react-router";

import styles from "./PageHeader.module.scss";
import Button from "@/components/ui/Button/Button";

import type { PageHeaderProps } from "./PageHeader.types";

function PageHeader({ title, description, children }: PageHeaderProps) {
  const navigate = useNavigate();

  return (
    <div className={`${styles.header} u-margin-bottom-md`}>
      <div className={styles["content-box"]}>
        <Button variant="ghost" size="icon-sm" onClick={() => navigate(-1)}>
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
