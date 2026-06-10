import Image from "next/image"
import Link from "next/link";

interface Props {
    id?: string;
    title: string;
    image: string;
    category: string;
    description: string;
    price: string;
}

interface Product {
    product: Props
}

export const ProductCard = ({product}: Product) => {
  return (
    <Link href={`/product/${product.id}`}>
        <Image
            src={product.image}
            alt={product.title}
            width={100}
            height={100}
        />
        <p className="text-[#cdcdcd] text-bold">{ product.title.slice(0, 20) }</p>
        <p className="text-[#cdcdcd] text-semibold">{ product.description.slice(0, 20) }</p>
        <p className="text-[red]">${ product.price }</p>
    </Link>
  )
}
