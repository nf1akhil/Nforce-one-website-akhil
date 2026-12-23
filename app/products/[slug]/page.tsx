import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ContactCTA from "@/components/ContactCTA";
import ProductView from "@/components/ProductView";
import { PRODUCTS, getProduct } from "@/components/products";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const product = getProduct(params.slug);
  if (!product) return { title: "Product | NForce One" };
  return {
    title: `${product.name} | NForce One`,
    description: product.tagline,
  };
}

export default function ProductPage({
  params,
}: {
  params: { slug: string };
}) {
  const product = getProduct(params.slug);
  if (!product) notFound();

  return (
    <main className="relative min-h-screen w-full overflow-x-clip bg-paper">
      <Navbar />
      <ProductView product={product} />
      <ContactCTA
        secondary={{ label: "Explore Our Capabilities", href: "/capabilities" }}
      />
      <Footer />
    </main>
  );
}
