import type { Product } from "@/data/products";

export function slugifyProductName(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\\u0300-\\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function getProductSlug(product: Pick<Product, "id" | "name">) {
  return `${slugifyProductName(product.name)}-${product.id}`;
}

export function getProductPriceValue(price: string | number) {
  if (typeof price === "number") return price;
  const parsed = Number(price.replace(/[^0-9,.-]/g, "").replace(",", "."));
  return Number.isFinite(parsed) ? parsed : 0;
}
