import { ProductInfo } from "@/app/components/ProductInfo";
import { getProductById } from "@/app/services/api.products";

interface PageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function ProductPage({ params }: PageProps) {
  const { id } = await params;

  const product = await getProductById(id);

  return (
    <div className="flex">
      <ProductInfo product={product} />
    </div>
  );
}
