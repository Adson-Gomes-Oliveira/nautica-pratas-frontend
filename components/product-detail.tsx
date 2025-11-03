"use client";

import Image from "next/image";
import { Button } from "./ui/button";
import { useCartStore } from "@/store/cart-store";
import { Carousel } from "./carousel";
import Link from "next/link";

interface Props {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  product: any;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  products: any[];
}

export const ProductDetail = ({ product, products }: Props) => {
  const { items, addItem, removeItem } = useCartStore();
  const price = product.price;
  const cartItem = items.find((item) => item.id === product.productId);
  const quantity = cartItem ? cartItem.quantity : 0;

  const onAddItem = () => {
    addItem({
      id: product.productId,
      name: product.name,
      price: price as number,
      imageUrl: product.picture ? product.picture : null,
      quantity: 1,
    });
  };

  return (
    <div className="container flex flex-col">
      <div className="container mx-auto px-4 py-8 flex flex-col md:flex-row gap-8 items-center">
        {product.picture && product.picture && (
          <div className="relative h-96 w-full md:w-1/2 rounded-lg overflow-hidden">
            <Image
              src={product.picture}
              alt={product.name}
              layout="fill"
              objectFit="cover"
              className="transition duration-300 hover:opacity-90"
            />
          </div>
        )}
        <div className="md:w-1/2">
          <h1 className="text-3xl font-bold mb-4">{product.name}</h1>
          {product.description && (
            <p className="text-gray-700 mb-4">{product.description}</p>
          )}
          {price && price && (
            <p className="text-lg font-semibold text-gray-900 mb-2">
              R${(price / 100).toFixed(2)}<br />
            </p>
          )}
          <div className="flex items-center space-x-4">
            <Button variant="outline" onClick={() => removeItem(product.productId)}>
              –
            </Button>
            <span className="text-lg font-semibold">{quantity}</span>
            <Button onClick={onAddItem}>+</Button>
          </div>
          <Link href="/checkout">
            <Button className="bg-black w-full h-12 text-white font-semibold mt-4 border rounded-sm cursor-pointer">Ir para o carrinho</Button>
          </Link>
        </div>
      </div>
      <Carousel products={products} />
    </div>
  );
};
