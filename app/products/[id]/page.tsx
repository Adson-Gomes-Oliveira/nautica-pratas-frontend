import { ProductDetail } from "@/components/product-detail";
import products from "@/temp-db/products.json";

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = products.find((prod) => prod.product_id = id);

  const plainProduct = JSON.parse(JSON.stringify(product));
  return <ProductDetail product={plainProduct} />;
}
