import LogoutButton from "@/components/ui/LogoutButton/LogoutButton";
import styles from "./Header.module.scss";

function Header() {
  return (
    <div className={styles.header}>
      <LogoutButton />
    </div>
  );
}

export default Header;
