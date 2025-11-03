import Image from "next/image";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Carousel } from "@/components/carousel";
// import products from "@/temp-db/products.json";
import { ProductsAPI } from "@/api/Products";
import { AxiosResponse } from "axios";

export default async function Home() {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const products = await ProductsAPI() as AxiosResponse<any[]>;
  console.log(products.data);

  return (
    <div>
      <section className="rounded bg-neutral-100 py-8 sm:py-12">
        <div className="mx-auto grid grid-cols-1 items-center justify-items-center gap-8 px-8 sm:px-16 md:grid-cols-2">
          <div className="max-w-md space-y-4">
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
              Naútica Pratas
            </h2>
            <p className="text-neutral-600">
              Joalheria | Prata 925
            </p>
            <Button
              asChild
              variant="default"
              className="inline-flex items-center justify-center rounded-full px-6 py-3 bg-black text-white"
            >
              <Link
                href="/products"
                className="inline-flex items-center justify-center rounded-full px-6 py-3"
              >
                Veja todos os produtos
              </Link>
            </Button>
          </div>
          <Image
            alt="Hero Image"
            src={products.data[0].picture}
            className="rounded"
            width={450}
            height={450}
          />
        </div>
      </section>
      <section className="py-8">
        <Carousel products={products.data} />
      </section>
    </div>
  );
}
