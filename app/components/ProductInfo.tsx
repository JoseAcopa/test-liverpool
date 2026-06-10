import Image from "next/image";
import Link from "next/link";
import { Product } from "../types/products";

interface ProductProps {
  product: Product;
}

export const ProductInfo = ({ product }: ProductProps) => {
  return (
    <div className="flex justify-between items-center max-w-6xl mx-auto p-8 gap-10">
      <div className="flex flex-col flex-1">
        <h1 className="text-3xl font-bold text-gray-800">
          {product.title}
        </h1>

        <p className="mt-4 text-gray-600">
          {product.description}
        </p>

        <p className="mt-6 text-2xl font-semibold text-red-500">
          ${product.price}
        </p>

        <div className="flex gap-4 mt-8">
          <button
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Add to Cart
          </button>

          <Link
            href="/"
            className="border border-gray-300 px-6 py-3 rounded-lg hover:bg-gray-100 transition-colors"
          >
            Back to Products
          </Link>
        </div>
      </div>

      <div>
        <Image
          src={product.image}
          alt={product.title}
          width={350}
          height={350}
          className="object-contain"
        />
      </div>
    </div>
  );
};
