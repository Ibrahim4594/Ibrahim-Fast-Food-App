import React, { createContext, useContext, useState, useCallback, ReactNode } from "react";
import { CartItem, FoodItem, FoodOption, FoodAddon, Order } from "@/data/mockData";
import * as Haptics from "expo-haptics";

interface CartContextType {
  items: CartItem[];
  orders: Order[];
  addToCart: (
    foodItem: FoodItem,
    quantity: number,
    selectedOption?: FoodOption,
    selectedAddons?: FoodAddon[]
  ) => void;
  removeFromCart: (itemId: string) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  clearCart: () => void;
  getCartTotal: () => number;
  getItemCount: () => number;
  placeOrder: (restaurantName: string) => void;
  reorder: (order: Order) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);

  const calculateItemPrice = (
    foodItem: FoodItem,
    quantity: number,
    selectedOption?: FoodOption,
    selectedAddons: FoodAddon[] = []
  ): number => {
    let price = foodItem.basePrice;
    if (selectedOption) {
      price += selectedOption.price;
    }
    selectedAddons.forEach((addon) => {
      price += addon.price;
    });
    return price * quantity;
  };

  const addToCart = useCallback(
    (
      foodItem: FoodItem,
      quantity: number,
      selectedOption?: FoodOption,
      selectedAddons: FoodAddon[] = []
    ) => {
      const totalPrice = calculateItemPrice(foodItem, quantity, selectedOption, selectedAddons);
      const newItem: CartItem = {
        id: `${foodItem.id}-${Date.now()}`,
        foodItem,
        quantity,
        selectedOption,
        selectedAddons,
        totalPrice,
      };
      setItems((prev) => [...prev, newItem]);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    },
    []
  );

  const removeFromCart = useCallback((itemId: string) => {
    setItems((prev) => prev.filter((item) => item.id !== itemId));
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  }, []);

  const updateQuantity = useCallback((itemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(itemId);
      return;
    }
    setItems((prev) =>
      prev.map((item) => {
        if (item.id === itemId) {
          const newTotal = calculateItemPrice(
            item.foodItem,
            quantity,
            item.selectedOption,
            item.selectedAddons
          );
          return { ...item, quantity, totalPrice: newTotal };
        }
        return item;
      })
    );
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  }, [removeFromCart]);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const getCartTotal = useCallback(() => {
    return items.reduce((sum, item) => sum + item.totalPrice, 0);
  }, [items]);

  const getItemCount = useCallback(() => {
    return items.reduce((sum, item) => sum + item.quantity, 0);
  }, [items]);

  const placeOrder = useCallback(
    (restaurantName: string) => {
      if (items.length === 0) return;

      const newOrder: Order = {
        id: `order-${Date.now()}`,
        restaurantName,
        items: [...items],
        totalPrice: getCartTotal(),
        status: "in_progress",
        date: new Date().toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric",
        }),
        orderNumber: `#${Math.floor(1000 + Math.random() * 9000)}`,
      };

      setOrders((prev) => [newOrder, ...prev]);
      clearCart();
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    },
    [items, getCartTotal, clearCart]
  );

  const reorder = useCallback(
    (order: Order) => {
      const newItems: CartItem[] = order.items.map((item) => ({
        ...item,
        id: `${item.foodItem.id}-${Date.now()}-${Math.random()}`,
      }));
      setItems(newItems);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    },
    []
  );

  return (
    <CartContext.Provider
      value={{
        items,
        orders,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        getCartTotal,
        getItemCount,
        placeOrder,
        reorder,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
