import { useEffect, useState } from "react";
import { useCart } from "../context/CartContext";
import { apiFetch } from "../services/api";
import ProductCard from "../components/ProductCard";

export default function Home() {
  const [products, setProducts] = useState([]);
  const { addToCart } = useCart();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(()=>{
    const fetchData = async () => {
    try {
        const res = await fetch("http://localhost/e-commerce/ecommerce-backend/productos.php");
       
      if (!res.ok) {
        throw new Error("Network response was not ok");
      }
       const data = await res.json();
      setProducts(data);
    } catch (err) {
        setError(err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

   if (loading) {
    return <p>Loading...</p>;
  }

  if (error) {
    return <p>{error.message}</p>;
  }

  return (
    <div className="products">
       
      {products.map(p => (
        <ProductCard
          key={p.id}
          product={p}
          addToCart={addToCart}
        />
    ))}
    
    </div>
    
  );
}
