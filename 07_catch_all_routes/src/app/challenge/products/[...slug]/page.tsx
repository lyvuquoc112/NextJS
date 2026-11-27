import React, { Suspense } from "react";

interface ProductProps {
  params: Promise<{ slug: string[] }>;
}

const ProductContent = async ({ params }: ProductProps) => {
  const { slug } = await params;
  return (
    <div>
      <h1>Product Id: {slug.join(",")}</h1>
      <br />
      URL:Segement
      <ul>
        {slug.map((id, index) => (
          <li key={index}>{id}</li>
        ))}
      </ul>
    </div>
  );
};

const Product = async ({ params }: ProductProps) => {
  return (
    <Suspense fallback={<div>Loading product...</div>}>
      <ProductContent params={params} />
    </Suspense>
  );
};

export default Product;
