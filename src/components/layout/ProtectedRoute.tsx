import { useAuthStore } from "@/stores/authStore";
import type { ReactNode } from "react";
import { Navigate } from "react-router";

import styles from "./ProtectedRoute.module.scss";

function ProtectedRoute({ children }: { children: ReactNode }) {
  const session = useAuthStore((state) => state.session);
  const isLoading = useAuthStore((state) => state.isLoading);

  console.log(isLoading);

  if (isLoading)
    return (
      <div className={styles["page-loader"]} role="status" aria-label="Loading">
        <span className={styles["spinner"]} />
      </div>
    );

  if (!session) return <Navigate to="login" replace />;

  return children;
}

export default ProtectedRoute;
