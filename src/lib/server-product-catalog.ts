import { products as demoProducts } from "@/data/products";
import type { Product } from "@/data/products";
import { getSupabaseAdmin } from "@/lib/supabase-admin";

export async function getServerProductCatalog(): Promise<Product[]> {
  const supabase = getSupabaseAdmin();
  if (!supabase) return demoProducts;

  const { data, error } = await supabase
    .from("products")
    .select("id,name,category,price,description,image,active")
    .eq("active", true)
    .order("id");

  if (error || !data?.length) return demoProducts;

  return data.map((product: {
    id: number;
    name: string;
    category: string;
    price: number | string;
    description: string;
    image: string;
  }) => ({
    ...product,
    price: typeof product.price === "number" || /^\d+(\.\d+)?$/.test(String(product.price))
      ? `${Number(product.price).toFixed(2).replace(".", ",")} lei`
      : String(product.price),
  }));
}
