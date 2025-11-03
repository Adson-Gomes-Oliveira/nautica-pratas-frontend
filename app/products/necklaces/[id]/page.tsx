import { ProductsAPI, ProductsByIDAPI } from "@/api/Products";
import { ProductDetail } from "@/components/product-detail";
import { AxiosResponse } from "axios";

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const product = await ProductsByIDAPI(id) as AxiosResponse<any>;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const products = await ProductsAPI() as AxiosResponse<any[]>;

  return <ProductDetail product={product.data} products={products.data} />;
}
