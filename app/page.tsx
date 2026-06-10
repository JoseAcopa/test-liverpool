import { ProductCard } from "./components/ProductCard";
import { getProducts } from "./services/api.products";


export default async function Home() {
  const products = await getProducts();

  return (
    <div className="flex items-center gap-4 m-10">
      {
        products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))
      }
    </div>
  );
}
