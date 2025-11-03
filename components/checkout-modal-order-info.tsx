"use client";

import { SetStateAction, Dispatch } from "react";
import { CardHeader, CardTitle, CardContent } from "./ui/card";

interface Props {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    buyer: any;
    setBuyer: Dispatch<SetStateAction<{ email: string; name: string; cep: string; address: string }>>;
}

export default function CheckoutModalOrderInfo({ buyer, setBuyer }: Props) {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const handleInput = ({ target }: any) => {
        const { name, value } = target;

        setBuyer((prev: typeof buyer) => ({
            ...prev,
            [name]: value
        }))
    }

    return (
        <>
        <CardHeader>
            <CardTitle className="text-xl font-bold">Dados para rastreio da compra</CardTitle>
        </CardHeader>
            <CardContent>
                <div className=" flex flex-col max-w-md p-2">
                    <span className="mb-1">Email</span>
                    <input type="text" name="email" placeholder="Insira seu email" className="border p-2 mb-4" onChange={handleInput} value={buyer.email} />
                    <span className="mb-1">Nome</span>
                    <input type="text" name="name" placeholder="Insira seu nome" className="border p-2 mb-4" onChange={handleInput} value={buyer.name}  />
                    <span className="mb-1">Endereço</span>
                    <input type="text" name="address" placeholder="Insira o endereço para entrega" className="border p-2 mb-4" onChange={handleInput} value={buyer.address}  />
                    <span className="mb-1">CEP</span>
                    <input type="text" name="cep" placeholder="Insira o CEP para entrega" className="border p-2 mb-4" onChange={handleInput} value={buyer.cep}  />
                </div>
            </CardContent>
        </>
    )
}