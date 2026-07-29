import Link from "next/link";
import { getFeaturedProducts } from "@/lib/products";
import { getCategories } from "@/lib/categories";
import ProductCard from "@/components/ProductCard";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import PageHero from "@/components/ui/PageHero";
import CategoryIcon from "@/components/ui/CategoryIcon";
import { ShieldIcon, PackageIcon, PhoneIcon } from "@/components/ui/Icons";

const TRUST_POINTS = [
  { icon: ShieldIcon, label: "Certified Safe", body: "Meets electrical safety standards" },
  { icon: PackageIcon, label: "Quality Built", body: "Tested for everyday durability" },
  { icon: PhoneIcon, label: "Real Support", body: "Help whenever you need it" },
];

export default async function HomePage() {
  const featured = getFeaturedProducts(8);
  const categories = await getCategories();

  return (
    <div>
      <PageHero
        eyebrow="Trusted Electrical Essentials"
        title={
          <>
            Power your home with <span className="text-amber-300">Zuniq</span>
          </>
        }
        description="Switches, sockets, wiring accessories and safety essentials built for everyday reliability — backed by quality you can trust."
        image="/hero/all-products.png"
      >
        <div className="flex flex-wrap items-center gap-4">
          <Button href="/products" variant="accent" size="lg">
            Shop All Products
          </Button>
          <div className="flex gap-6 text-sm text-blue-100">
            {TRUST_POINTS.map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-2">
                <Icon className="h-4 w-4 text-amber-300" />
                {label}
              </div>
            ))}
          </div>
        </div>
      </PageHero>

      <section className="mx-auto max-w-6xl px-4 py-14">
        <span className="text-xs font-semibold uppercase tracking-wide text-blue-700">
          Browse
        </span>
        <h2 className="mb-6 mt-1 text-2xl font-bold text-gray-900">Shop by Category</h2>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {categories.map((c) => (
            <Link key={c.slug} href={`/products?category=${c.slug}`} className="group">
              <Card className="flex flex-col items-center gap-3 text-center hover:-translate-y-1">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-blue-50 to-amber-50 transition-transform duration-200 group-hover:scale-110">
                  <CategoryIcon slug={c.slug} icon={c.icon} className="h-8 w-8 text-3xl" />
                </span>
                <span className="flex min-h-10 items-center text-sm font-medium leading-tight text-gray-700">
                  {c.name}
                </span>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl pb-20 pl-4 pr-20 lg:px-4">
        <div className="mb-6 flex items-end justify-between">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wide text-blue-700">
              Bestsellers
            </span>
            <h2 className="mt-1 text-2xl font-bold text-gray-900">Top Rated Products</h2>
          </div>
          <Link href="/products" className="hidden text-sm font-semibold text-blue-800 hover:underline sm:block">
            View all →
          </Link>
        </div>
        {featured.length === 0 ? (
          <p className="text-gray-500">No products yet.</p>
        ) : (
          <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
            {featured.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
