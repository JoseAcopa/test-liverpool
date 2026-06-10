import { getProducts } from "./services/api.products";
import { ProductsClient } from "./components/ProductsClient";

export default async function Home() {
  const products = await getProducts();

  return <ProductsClient products={products} />;
}
