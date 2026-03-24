import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Redirect, useLocalSearchParams, useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from "react-native-reanimated";
import { useCart } from "@/context/CartContext";
import { getMenuItemById, restaurants } from "@/src/data/twiggy";
import { twiggyTheme } from "@/src/theme/twiggy";
import { formatCurrency } from "@/src/utils/currency";

export default function ProductScreen() {
  const router = useRouter();
  const { itemId } = useLocalSearchParams<{ itemId: string }>();
  const item = getMenuItemById(itemId);
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();
  const bounce = useSharedValue(1);
  const imageStyle = useAnimatedStyle(() => ({
    transform: [{ scale: bounce.value }],
  }));

  if (!item) {
    return <Redirect href="/" />;
  }

  const restaurant = restaurants.find((entry) => entry.id === item.restaurantId);

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.overlayTop} />
      <Animated.Image source={{ uri: item.image }} style={[styles.heroImage, imageStyle]} />
      <Pressable style={styles.closeButton} onPress={() => router.back()}>
        <Ionicons name="close" size={20} color="#fff" />
      </Pressable>
      <View style={styles.sheet}>
        <Text style={styles.restaurantName}>{item.restaurantName}</Text>
        <Text style={styles.title}>{item.name}</Text>
        <Text style={styles.description}>{item.description}</Text>
        <Text style={styles.meta}>Rating {item.rating} - {item.spice} spice - {item.veg ? "Veg" : "Non Veg"}</Text>
        <View style={styles.qtyRow}>
          <Text style={styles.qtyLabel}>Quantity</Text>
          <View style={styles.qtyWrap}>
            <Pressable style={styles.qtyButton} onPress={() => setQuantity((prev) => Math.max(1, prev - 1))}>
              <Ionicons name="remove" size={16} color={twiggyTheme.colors.text} />
            </Pressable>
            <Text style={styles.qtyValue}>{quantity}</Text>
            <Pressable style={styles.qtyButton} onPress={() => setQuantity((prev) => prev + 1)}>
              <Ionicons name="add" size={16} color={twiggyTheme.colors.text} />
            </Pressable>
          </View>
        </View>
        <View style={styles.totalRow}>
          <View>
            <Text style={styles.totalCaption}>Total</Text>
            <Text style={styles.totalValue}>{formatCurrency(item.price * quantity)}</Text>
          </View>
          <Pressable
            style={styles.cartButton}
            onPress={() => {
              bounce.value = withSpring(1.06, { damping: 8 }, () => {
                bounce.value = withSpring(1);
              });
              addToCart(
                {
                  id: item.id,
                  name: item.name,
                  price: item.price,
                  image: item.image,
                  restaurantName: restaurant?.name ?? item.restaurantName,
                },
                quantity
              );
              router.replace("/(tabs)/cart");
            }}
          >
            <Text style={styles.cartText}>Add to cart</Text>
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: twiggyTheme.colors.overlay },
  overlayTop: { position: "absolute", top: 0, left: 0, right: 0, height: 260, backgroundColor: twiggyTheme.colors.overlay },
  heroImage: { width: "100%", height: 320 },
  closeButton: { position: "absolute", top: 54, right: 20, width: 42, height: 42, borderRadius: 16, backgroundColor: "rgba(0,0,0,0.28)", alignItems: "center", justifyContent: "center" },
  sheet: { flex: 1, backgroundColor: twiggyTheme.colors.surface, marginTop: -34, borderTopLeftRadius: 30, borderTopRightRadius: 30, padding: 22 },
  restaurantName: { color: twiggyTheme.colors.brandDeep, fontSize: 12, fontWeight: "800", textTransform: "uppercase" },
  title: { color: twiggyTheme.colors.text, fontSize: 30, fontWeight: "800", marginTop: 8 },
  description: { color: twiggyTheme.colors.textMuted, marginTop: 10, lineHeight: 22 },
  meta: { color: twiggyTheme.colors.textMuted, marginTop: 12 },
  qtyRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginTop: 26 },
  qtyLabel: { color: twiggyTheme.colors.text, fontSize: 18, fontWeight: "800" },
  qtyWrap: { flexDirection: "row", alignItems: "center" },
  qtyButton: { width: 38, height: 38, borderRadius: 14, backgroundColor: twiggyTheme.colors.brandSoft, alignItems: "center", justifyContent: "center" },
  qtyValue: { marginHorizontal: 16, fontSize: 18, fontWeight: "800", color: twiggyTheme.colors.text },
  totalRow: { marginTop: 28, flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  totalCaption: { color: twiggyTheme.colors.textMuted },
  totalValue: { color: twiggyTheme.colors.text, fontWeight: "900", fontSize: 26, marginTop: 4 },
  cartButton: { backgroundColor: twiggyTheme.colors.dark, borderRadius: 18, paddingHorizontal: 22, paddingVertical: 16 },
  cartText: { color: "#fff", fontWeight: "800" },
});
