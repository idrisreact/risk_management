import { useMemo } from "react";
import { Product } from "../../types/product";

const formatPrice = (price: number) => {
  const formattedPrice = new Intl.NumberFormat("en-GB", {
    currency: "GBP",
    style: "currency",
  }).format(price);

  return formattedPrice;
};
export const ProductList = ({ products }: { products: Product[] }) => {
  const sorted = useMemo(
    () => [...products].sort((a, b) => a.price - b.price),
    [products]
  );

  return (
    <ul>
      {sorted.length ? (
        sorted.map((product) => (
          <li key={product.id}>
            {product.title} - {formatPrice(product.price)}
          </li>
        ))
      ) : (
        <h1>No products available</h1>
      )}
    </ul>
  );
};
