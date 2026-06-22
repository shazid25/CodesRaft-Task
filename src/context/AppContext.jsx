import { createContext, useContext, useState, useCallback, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { dummyProducts } from "../data/products";
import toast from "react-hot-toast";

export const AppContext = createContext(null);

export const AppContextProvider = ({ children }) => {
  const navigate = useNavigate();
  const [products] = useState(dummyProducts);
  const [cartItems, setCartItems] = useState({});
  const [searchQuery, setSearchQuery] = useState("");

  const addToCart = useCallback((itemId) => {
    setCartItems((prev) => {
      const cart = { ...prev };
      cart[itemId] = (cart[itemId] || 0) + 1;
      return cart;
    });
    toast.success("Added to cart");
  }, []);

  const updateCartItem = useCallback((itemId, quantity) => {
    setCartItems((prev) => {
      const cart = { ...prev };
      if (quantity <= 0) {
        delete cart[itemId];
      } else {
        cart[itemId] = quantity;
      }
      return cart;
    });
  }, []);

  const removeFromCart = useCallback((itemId) => {
    setCartItems((prev) => {
      const cart = { ...prev };
      if (cart[itemId]) {
        cart[itemId] -= 1;
        if (cart[itemId] <= 0) {
          delete cart[itemId];
        }
      }
      return cart;
    });
    toast.success("Removed from cart");
  }, []);

  const deleteFromCart = useCallback((itemId) => {
    setCartItems((prev) => {
      const cart = { ...prev };
      delete cart[itemId];
      return cart;
    });
    toast.success("Item removed");
  }, []);

  const clearCart = useCallback(() => {
    setCartItems({});
  }, []);

  const cartCount = useMemo(() => {
    return Object.values(cartItems).reduce((sum, qty) => sum + qty, 0);
  }, [cartItems]);

  const totalCartAmount = useMemo(() => {
    let total = 0;
    for (const id in cartItems) {
      const product = products.find((p) => p._id === id);
      if (product && cartItems[id] > 0) {
        total += cartItems[id] * product.offerPrice;
      }
    }
    return Math.round(total * 100) / 100;
  }, [cartItems, products]);

  const value = useMemo(
    () => ({
      navigate,
      products,
      cartItems,
      addToCart,
      updateCartItem,
      removeFromCart,
      deleteFromCart,
      clearCart,
      searchQuery,
      setSearchQuery,
      cartCount,
      totalCartAmount,
    }),
    [
      navigate,
      products,
      cartItems,
      addToCart,
      updateCartItem,
      removeFromCart,
      deleteFromCart,
      clearCart,
      searchQuery,
      setSearchQuery,
      cartCount,
      totalCartAmount,
    ]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useAppContext = () => {
  return useContext(AppContext);
};
