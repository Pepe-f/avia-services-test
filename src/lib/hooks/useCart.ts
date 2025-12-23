import { useState } from 'react';
import type { Service } from '../../shared/types';

interface UseCartReturn {
  cartItems: Service[];
  addToCart: (service: Service) => void;
  removeFromCart: (serviceId: string) => void;
  clearCart: () => void;
  totalPrice: number;
  isInCart: (serviceId: string) => boolean;
}

export const useCart = (): UseCartReturn => {
  const [cartItems, setCartItems] = useState<Service[]>([]);

  const addToCart = (service: Service) => {
    setCartItems((prevItems) => [...prevItems, service]);
  };

  const removeFromCart = (serviceId: string) => {
    setCartItems((prevItems) =>
      prevItems.filter((item) => item.id !== serviceId)
    );
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const totalPrice = cartItems.reduce((sum, item) => sum + item.price, 0);

  const isInCart = (serviceId: string) => {
    return cartItems.some((item) => item.id === serviceId);
  };

  return {
    cartItems,
    addToCart,
    removeFromCart,
    clearCart,
    totalPrice,
    isInCart,
  };
};
