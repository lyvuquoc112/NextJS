"use client";

import products from "@/db/data";
import { useParams } from "next/navigation";

const InterceptedProduct = () => {
  const params = useParams<{ product: string }>();
  const productId = Number(params.product);
  const findProduct = products.find((product) => product.id === productId);

  if (!findProduct) {
    return null;
  }

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/80 z-50">
      <div className="bg-white p-8 rounded-lg shadow-lg text-center relative">
        <h1 className="text-3xl mb-4">{findProduct?.name}</h1>
        <img
          className="w-[40rem] mx-auto rounded-lg"
          src={findProduct?.image}
          alt={findProduct?.name}
        />
        <p className="text-2xl mt-4">Price: {findProduct?.price}</p>
      </div>
    </div>
  );
};

export default InterceptedProduct;
