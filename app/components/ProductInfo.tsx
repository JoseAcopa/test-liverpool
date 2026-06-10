import Image from "next/image"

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

export const ProductInfo = ({product}: Product) => {
  return (
    <div className="flex flex-row gap-4">
        <Image
            src={product.image}
            alt={product.title}
            width={100}
            height={100}
        />
        <p className="text-[#cdcdcd] text-bold">{ product.title.slice(0, 20) }</p>
        <p className="text-[#cdcdcd] text-semibold">{ product.description.slice(0, 20) }</p>
        <p className="text-[red]">${ product.price }</p>
    </div>
  )
}
