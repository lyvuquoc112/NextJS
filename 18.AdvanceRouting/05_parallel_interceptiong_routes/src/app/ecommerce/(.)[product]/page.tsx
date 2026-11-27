import React from "react";
import products from "@/db/data";

const InterceptedProduct = async ({
  params,
}: {
  params: { product: string };
}) => {
  const { product } = await params;

  const findProduct = products.find((p) => p.id === +product);

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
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
