import { ProductList } from "@/components/product-list";
import products from '@/temp-db/products.json';

export default async function ProductsPage() {
  return (
    <div className="pb-8">
      <h1 className="text-3xl font-bold leading-none tracking-tight text-foreground text-center mb-8">
        Outros Produtos
      </h1>
      <ProductList products={products} />
    </div>
  );
}
