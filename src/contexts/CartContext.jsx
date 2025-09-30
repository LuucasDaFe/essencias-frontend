import React, { createContext, useContext, useState, useEffect } from 'react';
import { cart as cartApi } from '../lib/api';

const CartContext = createContext();

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

export const CartProvider = ({ children }) => {
  const [cartData, setCartData] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchCart = async () => {
    try {
      setLoading(true);
      const data = await cartApi.get();
      setCartData(data);
    } catch (error) {
      console.error('Error fetching cart:', error);
    } finally {
      setLoading(false);
    }
  };

  const addToCart = async (productId, quantity = 1) => {
    try {
      const data = await cartApi.addItem(productId, quantity);
      setCartData(data);
      return { success: true };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.message || 'Erro ao adicionar ao carrinho'
      };
    }
  };

  const updateCartItem = async (itemId, quantity) => {
    try {
      const data = await cartApi.updateItem(itemId, quantity);
      setCartData(data);
      return { success: true };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.message || 'Erro ao atualizar item'
      };
    }
  };

  const removeFromCart = async (itemId) => {
    try {
      const data = await cartApi.removeItem(itemId);
      setCartData(data);
      return { success: true };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.message || 'Erro ao remover item'
      };
    }
  };

  const getCartItemsCount = () => {
    if (!cartData?.items) return 0;
    return cartData.items.reduce((total, item) => total + item.quantity, 0);
  };

  const getCartTotal = () => {
    return cartData?.total || 0;
  };

  useEffect(() => {
    fetchCart();
  }, []);

  const value = {
    cartData,
    loading,
    fetchCart,
    addToCart,
    updateCartItem,
    removeFromCart,
    getCartItemsCount,
    getCartTotal
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
};

