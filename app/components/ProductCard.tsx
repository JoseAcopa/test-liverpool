import Image from "next/image";
import Link from "next/link";
import { Product } from "../types/products";

interface ProductCardProps {
  product: Product;
}

export const ProductCard = ({product}: ProductCardProps) => {
  return (
    <Link
      href={`/product/${product.id}`}
      className="w-72 h-[420px] rounded-lg border p-4 bg-white shadow-sm hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 cursor-pointer flex flex-col items-center text-center"
    >
      <div className="w-full h-48 flex items-center justify-center">
        <Image
          src={product.image}
          alt={product.title}
          width={180}
          height={180}
          className="max-h-full object-contain"
        />
      </div>

      <h2 className="font-bold text-gray-700 mt-4 line-clamp-1">
        {product.title}
      </h2>

      <p className="text-sm text-gray-500 mt-2 line-clamp-3">
        {product.description}
      </p>

      <p className="text-red-500 font-semibold text-lg mt-auto">
        ${product.price}
      </p>
    </Link>
  );
};
