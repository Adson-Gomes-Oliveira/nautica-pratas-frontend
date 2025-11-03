"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useCartStore } from "@/store/cart-store";
import { checkoutAction } from "./checkout-action";
import CheckoutModalOrderReview from "@/components/checkout-modal-order-review";
import { useState } from "react";
import CheckoutModalOrderInfo from "@/components/checkout-modal-order-info";

export default function CheckoutPage() {
  const [ buyer, setBuyer ] = useState({
    email: '',
    name: '',
    cep: '',
    address: ''
  });

  const [ modal, setModal ] = useState('items');

  const { items, removeItem, addItem } = useCartStore();
  const total = items.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const changeModalOnClick = (e: any) => {
    if (modal === 'items')
      e.preventDefault();

    setModal('infos')
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const changeModalOnClickBack = (e: any) => {
    if (modal === 'info')
      e.preventDefault();

    setModal('items')
  }

  // if (items.length === 0) {
  //   return (
  //     <div className="container mx-auto px-4 py-8 text-center">
  //       <h1 className="text-3xl font-bold mb-4">Your Cart is Empty</h1>
  //     </div>
  //   );
  // }

  return (
    <div className="flex flex-col">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8 text-center">Carrinho de compras</h1>
        <Card className="max-w-md mx-auto mb-8">
          {
            modal === 'items'
              ? <CheckoutModalOrderReview items={items} addItem={addItem} removeItem={removeItem} total={total} />
              : <CheckoutModalOrderInfo buyer={buyer} setBuyer={setBuyer} />
          }
        </Card>
        <form action={checkoutAction} className={items.length === 0 ? "max-w-md mx-auto mb-40" : "max-w-md mx-auto mb-15"}>
          <input type="hidden" name="items" value={JSON.stringify(items)} />
          <Button variant="default" className="w-full cursor-pointer" disabled={items.length === 0} onClick={(e) => changeModalOnClick(e)}>
            { modal === 'items' ? 'Continuar' : 'Continuar para Pagamento'}
          </Button>
          {
            modal === 'infos'
            && (<Button variant="default" className="w-full mt-2 bg-gray-700 cursor-pointer" disabled={items.length === 0} onClick={(e) => changeModalOnClickBack(e)}>
            Voltar para o carrinho
          </Button>)
          }
        </form>
      </div>
    </div>
  );
}
