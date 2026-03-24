import { createContext, useContext, useMemo, useState, ReactNode } from "react";

export type CartItem = {
  id: string;
  name: string;
  price: number;
  image: string;
  restaurantName: string;
  quantity: number;
};

type CartContextType = {
  items: CartItem[];
  itemCount: number;
  subtotal: number;
  deliveryFee: number;
  total: number;
  addToCart: (item: Omit<CartItem, "quantity">, quantity?: number) => void;
  increaseQty: (id: string) => void;
  decreaseQty: (id: string) => void;
  clearCart: () => void;
};

const CartContext = createContext<CartContextType | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);

  const addToCart = (item: Omit<CartItem, "quantity">, quantity = 1) => {
    setItems((prev) => {
      const existing = prev.find((entry) => entry.id === item.id);

      if (existing) {
        return prev.map((entry) =>
          entry.id === item.id
            ? { ...entry, quantity: entry.quantity + quantity }
            : entry
        );
      }

      return [...prev, { ...item, quantity }];
    });
  };

  const increaseQty = (id: string) => {
    setItems((prev) =>
      prev.map((entry) =>
        entry.id === id ? { ...entry, quantity: entry.quantity + 1 } : entry
      )
    );
  };

  const decreaseQty = (id: string) => {
    setItems((prev) =>
      prev
        .map((entry) =>
          entry.id === id
            ? { ...entry, quantity: Math.max(0, entry.quantity - 1) }
            : entry
        )
        .filter((entry) => entry.quantity > 0)
    );
  };

  const clearCart = () => setItems([]);

  const { itemCount, subtotal, deliveryFee, total } = useMemo(() => {
    const nextSubtotal = items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );
    const nextItemCount = items.reduce((sum, item) => sum + item.quantity, 0);
    const nextDeliveryFee = nextSubtotal > 499 || nextSubtotal === 0 ? 0 : 39;

    return {
      itemCount: nextItemCount,
      subtotal: nextSubtotal,
      deliveryFee: nextDeliveryFee,
      total: nextSubtotal + nextDeliveryFee,
    };
  }, [items]);

  return (
    <CartContext.Provider
      value={{
        items,
        itemCount,
        subtotal,
        deliveryFee,
        total,
        addToCart,
        increaseQty,
        decreaseQty,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);

  if (!ctx) {
    throw new Error("useCart must be used inside CartProvider");
  }

  return ctx;
}
