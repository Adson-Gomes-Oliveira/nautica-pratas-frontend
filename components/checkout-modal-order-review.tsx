"use client";

import { CartItem } from "@/store/cart-store";
import { Button } from "./ui/button";
import { CardHeader, CardTitle, CardContent } from "./ui/card";
import Image from "next/image";

interface Props {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  items: any[];
  total: number;
  addItem: (item: CartItem) => void;
  removeItem: (itemId: string) => void;
}

export default function CheckoutModalOrderReview({ items, total, addItem, removeItem }: Props) {
    return (
        <>
        <CardHeader>
            <CardTitle className="text-xl font-bold">Resumo do pedido</CardTitle>
        </CardHeader>
            <CardContent>
            <ul className="space-y-4">
                {items.map((item) => (
                <li key={item.id} className="flex flex-col gap-2 border-b pb-2">
                    <div className="flex justify-between">
                    <span className="font-medium">{item.name}</span>
                    <span className="font-semibold">
                        R${((item.price * item.quantity) / 100).toFixed(2)}
                    </span>
                    </div>
                    <div className="bg-gray-100 flex justify-center">

                    <Image src={item.imageUrl as string} alt={item.name} width={250} height={250}/>
                    </div>
                    <div className="flex items-center gap-2">
                    <Button
                        variant="outline"
                        size="icon"
                        onClick={() => removeItem(item.id)}
                    >
                        –
                    </Button>
                    <span className="font-semibold">{item.quantity}</span>
                    <Button
                        variant="outline"
                        size="icon"
                        onClick={() => addItem({ ...item, quantity: 1 })}
                    >
                        +
                    </Button>
                    </div>
                </li>
                ))}
            </ul>
            <div className="mt-4 pt-2 text-lg font-semibold">
                Total: R${(total / 100).toFixed(2)}
            </div>
            </CardContent>
        </>
    )
}