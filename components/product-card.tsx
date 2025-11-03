import Link from "next/link";

import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import Image from "next/image";
import { Button } from "./ui/button";

interface Props {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  product: any;
}

export const ProductCard = ({ product }: Props) => {
  const price = product.price;

  return (
    <Link href={`/products/necklaces/${product.product_id}`} className="block h-full">
      <Card className="group hover:shadow-2xl transition duration-300 py-0 h-full flex flex-col border-gray-300 gap-0">
        {product.picture && product.picture && (
          <div className="relative h-60 w-full">
            <Image
              src={product.picture}
              alt={product.name}
              layout="fill"
              objectFit="cover"
              className="group-hover:opacity-90 transition-opacity duration-300 rounded-t-lg"
            />
          </div>
        )}
        <CardHeader className="p-4">
          <CardTitle className="text-xl font-bold text-gray-800">
            {product.name}
          </CardTitle>
        </CardHeader>
        <CardContent className="p-4 flex-grow flex flex-col justify-between">
          {product.description && (
            <p className="text-gray-600 text-sm mb-2">{product.description}</p>
          )}
          {price && price && (
            <p className="text-lg font-semibold text-gray-900">
              R${(price / 100).toFixed(2)}
            </p>
          )}
          <Button className="mt-4 bg-black text-white">Veja mais detalhes</Button>
        </CardContent>
      </Card>
    </Link>
  );
};
