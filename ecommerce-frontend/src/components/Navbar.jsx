import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import { useNavigate } from 'react-router-dom';


export default function Navbar() {
  const { user, logout } = useAuth();
  const { cart } = useCart();
  const navigate = useNavigate();

   const manejarRedireccion = () => {
    navigate('/cart'); 
  };

  return (
    <nav className="navbar">
      <h2>🛒 E-commerce</h2>
      <div>
        <button onClick={manejarRedireccion}>Carrito ({cart.length})</button>
        {user ? (
          <button onClick={logout}>Salir</button>
        ) : (
          <span>Login</span>
        )}
      </div>
    </nav>
  );
}
