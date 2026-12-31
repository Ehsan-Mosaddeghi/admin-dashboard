export type Product = {
  category_id: string;
  description: string | null;
  id: string;
  name: string;
  categories: { name: string };
  price: number;
  sku: string;
  stock: number;
  image_url: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
};
