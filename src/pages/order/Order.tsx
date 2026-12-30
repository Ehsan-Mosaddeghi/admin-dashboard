import { formatCurrency, formatDate } from "@/utils";
import styles from "./Order.module.scss";
import { useOrder } from "@/features/orders/hooks/useOrder";
import PageHeader from "@/components/ui/PageHeader/PageHeader";
import OrderStatusBadge from "@/features/orders/components/OrderStatusBadge/OrdersStatusBadge";
import Card from "@/components/ui/Card/Card";

function Order() {
  const { order, isPending, error } = useOrder();

  if (isPending)
    return <p className={styles["order-details__message"]}>Loading order...</p>;

  const shortId = (id: string) => `${id.slice(0, 8)}…${id.slice(-4)}`;

  return (
    <div>
      <PageHeader
        title={`Order #${order.order_number}`}
        description={shortId(order.id)}
      >
        <OrderStatusBadge status={order.status} />
      </PageHeader>

      <div className={styles["order-summary"]}>
        <Card>
          <span className={styles["order-summary__label"]}>Total</span>
          <span className={styles["order-summary__value"]}>
            {formatCurrency(order.total)}
          </span>
        </Card>
        <Card>
          <span className={styles["order-summary__label"]}>Items</span>
          <span className={styles["order-summary__value"]}>
            {order.order_items.reduce((n: number, i) => n + i.quantity, 0)}
          </span>
        </Card>
        <Card>
          <span className={styles["order-summary__label"]}>Created</span>
          <span className={styles["order-summary__value"]}>
            {formatDate(order.created_at)}
          </span>
        </Card>
        <Card>
          <span className={styles["order-summary__label"]}>Last update</span>
          <span className={styles["order-summary__value"]}>
            {formatDate(order.updated_at)}
          </span>
        </Card>
      </div>

      <div className={styles["order-detail"]}>
        <section className={styles["order-detail__panel"]}>
          <h2 className={styles["order-detail__panel-title"]}>Items</h2>
          <div className={styles["order-table__wrapper"]}>
            <table className={styles["order-table"]}>
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Unit price</th>
                  <th>Qty</th>
                  <th>Amount</th>
                </tr>
              </thead>
              <tbody>
                {order.order_items.map((item) => (
                  <tr key={item.id}>
                    <td>
                      <div className={styles["order-table__product"]}>
                        <span className={styles["order-table__product-name"]}>
                          {item.product_name}
                        </span>
                        <span className={styles["order-table__product-id"]}>
                          {shortId(item.product_id)}
                        </span>
                      </div>
                    </td>
                    <td>{formatCurrency(item.unit_price)}</td>
                    <td>×{item.quantity}</td>
                    <td>{formatCurrency(item.unit_price * item.quantity)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* ---------- Totals ---------- */}
          <div className={styles["order-totals"]}>
            <div
              className={`${styles["order-totals__row"]} ${styles["order-totals__row--grand"]}`}
            >
              <span>Total</span>
              <span>{formatCurrency(order.total)}</span>
            </div>
          </div>
        </section>

        <aside className={styles["order-detail__panel"]}>
          <h2 className={styles["order-detail__panel-title"]}>Customer</h2>
          <div className={styles["order-customer__row"]}>
            <span className={styles["order-customer__label"]}>Customer ID</span>
            <span className={styles["order-customer__value--copyable"]}>
              {shortId(order.customer_id)}
            </span>
          </div>
          <div className={styles["order-customer__row"]}>
            <span className={styles["order-customer__label"]}>Status</span>
            <OrderStatusBadge status={order.status} />
          </div>
          <div className={styles["order-customer__row"]}>
            <span className={styles["order-customer__label"]}>Placed on</span>
            <span>{formatDate(order.created_at)}</span>
          </div>
        </aside>
      </div>
    </div>
  );
}

export default Order;
