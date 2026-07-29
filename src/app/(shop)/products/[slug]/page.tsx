import { notFound } from "next/navigation";
import { getProductBySlug, getAllProductSlugs } from "@/lib/products";
import { getCategoryMap, categoryLabelFromMap } from "@/lib/categories";
import AddToCartBox from "@/components/AddToCartBox";
import Card from "@/components/ui/Card";

export function generateStaticParams() {
  return getAllProductSlugs().map((slug) => ({ slug }));
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const product = getProductBySlug(slug);
  if (!product) notFound();

  const discount = Math.round(((product.mrp - product.price) / product.mrp) * 100);
  const categoryMap = await getCategoryMap();

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <div className="grid gap-10 md:grid-cols-2">
        <div className="relative flex aspect-square items-center justify-center rounded-3xl bg-gradient-to-br from-blue-50 to-amber-50 shadow-inner">
          {discount > 0 && (
            <span className="absolute left-4 top-4 rounded-full bg-amber-500 px-3 py-1 text-xs font-bold text-blue-950 shadow-lg shadow-amber-500/30">
              {discount}% OFF
            </span>
          )}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={product.image} alt={product.name} className="h-full w-full object-contain p-10" />
        </div>

        <Card className="flex flex-col gap-3">
          <span className="w-fit rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-blue-800">
            {categoryLabelFromMap(product.category, categoryMap)}
          </span>
          <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">{product.name}</h1>
          <div className="flex items-center gap-1 text-sm text-amber-600">
            ★ {product.rating.toFixed(1)} rating
          </div>

          <div className="flex items-baseline gap-3">
            <span className="text-3xl font-extrabold text-gray-900">
              ₹{product.price.toLocaleString("en-IN")}
            </span>
            {discount > 0 && (
              <>
                <span className="text-lg text-gray-400 line-through">
                  ₹{product.mrp.toLocaleString("en-IN")}
                </span>
                <span className="font-semibold text-green-600">{discount}% off</span>
              </>
            )}
          </div>

          <p className="text-gray-600">{product.description}</p>

          <div className="pt-2">
            <AddToCartBox product={product} />
          </div>

          {Object.keys(product.specs).length > 0 && (
            <div className="mt-6 overflow-hidden rounded-2xl border border-black/10">
              <h2 className="bg-blue-50/70 px-4 py-2 font-semibold text-gray-800">
                Specifications
              </h2>
              <dl className="divide-y divide-black/5 bg-white/60">
                {Object.entries(product.specs).map(([key, value]) => (
                  <div key={key} className="flex px-4 py-2.5 text-sm">
                    <dt className="w-40 text-gray-500">{key}</dt>
                    <dd className="font-medium text-gray-800">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
