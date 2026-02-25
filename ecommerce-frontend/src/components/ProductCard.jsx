export default function ProductCard({ product, addToCart }) {
  return (
    <div className="product-card">
      <img src={product.image} />
      <h4>{product.nombre}</h4>
      <p>${product.precio}</p>
      <button onClick={() => addToCart(product)}>
        Agregar
      </button>
    </div>
  );
}
