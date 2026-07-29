import Link from "next/link";
import ZuniqLogo from "@/components/ZuniqLogo";
import { CategoryDTO } from "@/lib/categories";

export default function Footer({ categories }: { categories: CategoryDTO[] }) {
  return (
    <footer className="relative mt-20 overflow-hidden bg-gradient-to-b from-blue-950 to-blue-900 text-blue-100">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-amber-400/60 to-transparent" />

      <div className="mx-auto max-w-6xl px-4 py-12 text-sm">
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
          <div>
            <ZuniqLogo variant="light" className="mb-3" />
            <p className="text-blue-200/70">
              Reliable electrical goods for home and industry.
            </p>
          </div>
          <div>
            <h3 className="mb-3 font-semibold text-white">Shop</h3>
            <ul className="space-y-2 text-blue-200/70">
              {categories.map((c) => (
                <li key={c.slug}>
                  <Link
                    href={`/products?category=${c.slug}`}
                    className="inline-block transition hover:translate-x-0.5 hover:text-amber-300"
                  >
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="mb-3 font-semibold text-white">Support</h3>
            <ul className="space-y-2 text-blue-200/70">
              <li>
                <Link href="/contact" className="inline-block transition hover:translate-x-0.5 hover:text-amber-300">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/warranty" className="inline-block transition hover:translate-x-0.5 hover:text-amber-300">
                  Warranty
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="mb-3 font-semibold text-white">Company</h3>
            <ul className="space-y-2 text-blue-200/70">
              <li>
                <Link href="/about" className="inline-block transition hover:translate-x-0.5 hover:text-amber-300">
                  About Zuniq
                </Link>
              </li>
              <li>Careers</li>
            </ul>
          </div>
        </div>
        <p className="mt-10 border-t border-white/10 pt-6 text-blue-300/60">
          © {new Date().getFullYear()} Zuniq. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
