export type ProductDTO = {
  id: string;
  name: string;
  slug: string;
  category: string;
  description: string;
  price: number;
  mrp: number;
  image: string;
  stock: number;
  rating: number;
  specs: Record<string, string>;
};

export type CartItem = {
  productId: string;
  slug: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
};
