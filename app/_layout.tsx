import { Stack } from "expo-router";
import { CartProvider } from "../context/CartContext";
import { AuthProvider } from "../context/AuthContext";
import { FavoritesProvider } from "../context/FavoritesContext";

export default function RootLayout() {
  return (
    <AuthProvider>
      <FavoritesProvider>
        <CartProvider>
          <Stack screenOptions={{ headerShown: false }}>
            <Stack.Screen
              name="product"
              options={{ presentation: "modal", animation: "fade" }}
            />
            <Stack.Screen
              name="address"
              options={{ animation: "slide_from_right" }}
            />
            <Stack.Screen
              name="tracking"
              options={{ animation: "slide_from_right" }}
            />
          </Stack>
        </CartProvider>
      </FavoritesProvider>
    </AuthProvider>
  );
}
