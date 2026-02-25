import { createContext, useContext, useState } from "react";

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
   setCart(prev => {
    const existe = prev.find(p => p.idProducto === product.idProducto);

    if (existe) {
      return prev.map(p =>
        p.idProducto === product.idProducto
          ? { ...p, cantidad: p.cantidad + 1 }
          : p
      );
    }

    return [...prev, { ...product, cantidad: 1 }];
  });
  };

  const removeFromCart = (id) => {
    setCart(prev => {
    const producto = prev.find(p => p.idProducto === id);

    if(producto.cantidad > 1){
      
        return prev.map(p =>
        p.idProducto === id
          ? { ...p, cantidad: p.cantidad - 1 }
          : p
      );
    }

    return  prev.filter(p => p.idProducto != id);
      
    });
    
  };

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
