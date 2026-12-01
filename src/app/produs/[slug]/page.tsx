import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import MetaViewContent from "@/components/MetaViewContent";
import { getServerProductCatalog } from "@/lib/server-product-catalog";
import { getProductPriceValue, getProductSlug } from "@/lib/product-slug";
import ProductDetailActions from "@/components/ProductDetailActions";

type PageProps = { params: Promise<{ slug: string }> };

async function findProduct(slug: string) {
  const products = await getServerProductCatalog();
  return products.find((product) => getProductSlug(product) === slug) ?? null;
}

export async function generateStaticParams() {
  const products = await getServerProductCatalog();
  return products.map((product) => ({ slug: getProductSlug(product) }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await findProduct(slug);
  if (!product) return { title: "Produs negăsit" };

  const canonical = `https://gustulegeei.ro/produs/${getProductSlug(product)}`;
  return {
    title: product.name,
    description: product.description,
    alternates: { canonical },
    openGraph: {
      title: product.name,
      description: product.description,
      url: canonical,
      siteName: "gustulegeei.ro",
      locale: "ro_RO",
      type: "website",
      images: [{ url: product.image, alt: product.name }],
    },
  };
}

export const revalidate = 300;

export default async function ProductPage({ params }: PageProps) {
  const { slug } = await params;
  const product = await findProduct(slug);
  if (!product) notFound();

  const priceValue = getProductPriceValue(product.price);

  return (
    <>
      <Navbar />
      <main className="section">
        <div className="container">
          <nav aria-label="Navigare" style={{ marginBottom: 24, color: "var(--muted)", fontSize: 14 }}>
            <Link href="/">Acasă</Link> / <Link href="/#produse">Produse</Link> / {product.name}
          </nav>
          <div className="product-detail">
            <div className="product-detail-image-wrap">
              <img className="product-detail-image" src={product.image} alt={product.name} />
            </div>
            <div className="product-detail-content">
              <div className="product-cat">{product.category}</div>
              <h1>{product.name}</h1>
              <p>{product.description}</p>
              <div className="price">{product.price}</div>
              <ProductDetailActions productId={product.id} />
              <p className="product-detail-note">Prețul și disponibilitatea se confirmă la plasarea comenzii.</p>
              <Link href="/#produse" className="product-back-link">← Înapoi la toate produsele</Link>
            </div>
          </div>
        </div>
      </main>
      <MetaViewContent
        productId={product.id}
        name={product.name}
        category={product.category}
        price={priceValue}
      />
    </>
  );
}
