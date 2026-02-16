import { useRouter } from "expo-router";
import { Pressable, StyleSheet, Text } from "react-native";
import { useCart } from "../context/CartContext";

export default function FloatingCart() {
  const { items, total } = useCart();
  const router = useRouter();

  if (items.length === 0) return null;

  return (
    <Pressable style={styles.bar} onPress={() => router.push("/(tabs)/cart")}>
      <Text style={styles.text}>
        {items.length} items • ₹{total}
      </Text>
      <Text style={styles.view}>View Cart</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  bar: {
    position: "absolute",
    bottom: 16,
    left: 16,
    right: 16,
    backgroundColor: "#16a34a",
    borderRadius: 14,
    padding: 16,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  text: { color: "#fff", fontWeight: "700" },
  view: { color: "#fff", fontWeight: "700" },
});
