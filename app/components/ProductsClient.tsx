"use client";

import { useState } from "react";
import { ProductCard } from "./ProductCard";
import { SortSelect } from "./SortSelect";
import { Product } from "../types/products";
import { SortOption } from "../types/sort";

interface Props {
  products: Product[];
}

export const ProductsClient = ({ products }: Props) => {
  const [sort, setSort] = useState<SortOption>("price_asc");

  const sortedProducts = [...products].sort((a, b) => {
    switch (sort) {
      case "price_asc":
        return a.price - b.price;

      case "price_desc":
        return b.price - a.price;

      default:
        return 0;
    }
  });

  return (
    <div className="m-10">
      <div className="mb-6">
        <SortSelect value={sort} onChange={setSort} />
      </div>

      <div className="flex flex-wrap gap-4">
        {sortedProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};
