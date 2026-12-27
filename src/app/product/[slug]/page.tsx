import type { Metadata } from "next";
import { initialProducts } from "@/data/products";
import { formatNaira } from "@/lib/format";
import { ProductDetail } from "@/components/ProductDetail";

export function generateStaticParams() {
  return initialProducts.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  return params.then(({ slug }) => {
    const product = initialProducts.find((p) => p.slug === slug);
    if (!product) return { title: "Product Not Found" };
    return {
      title: product.name,
      description: product.description,
      openGraph: {
        title: `${product.name} — ${formatNaira(product.price)}`,
        description: product.description,
        images: [product.images[0]],
      },
    };
  });
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = initialProducts.find((p) => p.slug === slug);
  const jsonLd = product
    ? {
        "@context": "https://schema.org",
        "@type": "Product",
        name: product.name,
        image: product.images,
        description: product.description,
        brand: { "@type": "Brand", name: "Clarenhub Store" },
        offers: {
          "@type": "Offer",
          priceCurrency: "NGN",
          price: product.price,
          availability:
            product.stock > 0
              ? "https://schema.org/InStock"
              : "https://schema.org/OutOfStock",
        },
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: product.rating,
          reviewCount: product.reviewCount,
        },
      }
    : null;

  return (
    <>
      {jsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      )}
      <ProductDetail slug={slug} />
    </>
  );
}
