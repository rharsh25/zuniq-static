import { CartProvider } from "@/context/CartContext";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GradientBackdrop from "@/components/ui/GradientBackdrop";
import FloatingContactButtons from "@/components/FloatingContactButtons";
import { getCategories } from "@/lib/categories";

export default async function ShopLayout({ children }: { children: React.ReactNode }) {
  const categories = await getCategories();

  return (
    <CartProvider>
      <div className="flex min-h-full flex-col">
        <GradientBackdrop />
        <Header categories={categories} />
        <main className="flex-1">{children}</main>
        <Footer categories={categories} />
        <FloatingContactButtons />
      </div>
    </CartProvider>
  );
}
