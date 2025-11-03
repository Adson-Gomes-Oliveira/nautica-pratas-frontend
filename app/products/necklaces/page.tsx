import { ProductsByCategoryAPI } from "@/api/Products";
import { ProductList } from "@/components/product-list";
import { AxiosResponse } from "axios";

export default async function ProductsPage() {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const products = await ProductsByCategoryAPI('corrente') as AxiosResponse<any[]>;

  return (
    <div className="pb-8">
      <h1 className="text-3xl font-bold leading-none tracking-tight text-foreground text-center mb-8">
        Correntes
      </h1>
      <ProductList products={products.data} />
    </div>
  );
}
