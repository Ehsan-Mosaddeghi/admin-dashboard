import {
  LuLayoutDashboard,
  LuPackage,
  LuShoppingCart,
  LuUsers,
} from "react-icons/lu";

import styles from "./Sidebar.module.scss";
import Link from "@/components/ui/Link/Link";
import { NavLink } from "react-router";

function Sidebar() {
  const menuItems = [
    {
      label: "Dashboard",
      to: "/dashboard",
      icon: <LuLayoutDashboard size={20} className={styles.sidebar__icon} />,
    },
    {
      label: "Products",
      to: "/products",
      icon: <LuPackage size={20} className={styles.sidebar__icon} />,
    },
    {
      label: "Orders",
      to: "/orders",
      icon: <LuShoppingCart size={20} className={styles.sidebar__icon} />,
    },
    {
      label: "Customers",
      to: "/customers",
      icon: <LuUsers size={20} className={styles.sidebar__icon} />,
    },
  ];

  const renderedItems = menuItems.map((item) => {
    return (
      <li className={styles.sidebar__item} key={item.label}>
        <Link to={item.to} variant="ghost" className={styles.sidebar__link}>
          {item.icon}
          <span>{item.label}</span>
        </Link>
      </li>
    );
  });

  return (
    <div className={styles.sidebar__container}>
      <NavLink to="/" className={styles.sidebar__logo}>
        <span>LOGO</span>
      </NavLink>

      <ul className={styles.sidebar__list}>{renderedItems}</ul>
    </div>
  );
}

export default Sidebar;
