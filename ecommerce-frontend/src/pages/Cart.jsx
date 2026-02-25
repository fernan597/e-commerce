import { useCart } from "../context/CartContext";

export default function Cart() {
  const { cart, removeFromCart } = useCart();
  
  const total = cart.reduce((cont, item) => {
  return cont + (item.precio * item.cantidad);
  }, 0);

  return (
    <div className="cart">
  <h2>Carrito</h2>

  {cart.map(item => (
    <div className="cart-item" key={item.id}>
      <span>{item.nombre}</span>
      <span>${item.precio}</span>
      <span>{item.cantidad}</span>
      <button onClick={() => removeFromCart(item.idProducto)}>-</button>
    </div>
  ))}
  <h3>Total: ${total}</h3>
</div>
  );
}
