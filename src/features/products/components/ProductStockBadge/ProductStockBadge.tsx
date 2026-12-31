import Badge from "@/components/ui/Badge/Badge";

function getStockStatus(stock: number) {
  if (stock === 0)
    return { label: "Out of stock", variant: "destructive" } as const;
  if (stock < 10)
    return { label: `Low stock: ${stock}`, variant: "warning" } as const;
  return { label: `In stock: ${stock}`, variant: "success" } as const;
}

function ProductStockBadge({ stock }: { stock: number }) {
  const { label, variant } = getStockStatus(stock);

  return (
    <Badge variant={variant} size="sm">
      {label}
    </Badge>
  );
}

export default ProductStockBadge;
