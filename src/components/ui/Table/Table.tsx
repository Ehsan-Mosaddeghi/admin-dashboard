import type { TableProps } from "./Table.types";
import styles from "./Table.module.scss";

function Table<T extends { id: number | string }>({
  data,
  isPending,
  columns,
  emptyText = "No data yet.",
}: TableProps<T>) {
  const renderedHeaders = columns.map((column) => {
    return (
      <th key={column.id} className={styles["table__header-cell"]}>
        {column.header}
      </th>
    );
  });

  const renderedRows = data?.map((row) => {
    return (
      <tr key={row.id} className={styles.table__row}>
        {columns.map((column) => {
          return (
            <td key={column.id} className={styles.table__cell}>
              {column.cell(row)}
            </td>
          );
        })}
      </tr>
    );
  });
  return (
    <div className={styles.table__container}>
      <table className={styles.table}>
        <thead className={styles.table__head}>
          <tr className={styles["table__header-row"]}>{renderedHeaders}</tr>
        </thead>

        <tbody className={styles.table__body}>
          {isPending ? (
            <tr>
              <td colSpan={columns.length} className={styles.table__empty}>
                Loading...
              </td>
            </tr>
          ) : data?.length ? (
            renderedRows
          ) : (
            <tr>
              <td colSpan={columns.length} className={styles.table__empty}>
                {emptyText}
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default Table;
