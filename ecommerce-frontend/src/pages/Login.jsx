import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom"; // 1. Importar el hook

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate(); // 2. Inicializar la función de navegación

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    
    if (!email || !password) {
      setError("Completá todos los campos");
      return;
    }

    try{
      const response = await fetch("http://localhost/e-commerce/ecommerce-backend/login.php",{
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({email, password}),
      });

      const data = await response.json();

      if (data.success) {
        // Si PHP dice que todo ok, usamos la función del context
        login({
          email: data.email,
          name: data.name,
          token: data.token 
        });
        navigate("/");
      } else {
      setError(data.message || "Credenciales incorrectas");
      }
    } catch (err) {
      setError("Error de conexión con el servidor");
    }
    
    
    
  };



  return (
    <div className="login">
      <h2>Iniciar sesión</h2>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Contraseña"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button type="submit">Entrar</button>
      </form>
    </div>
  );
}
