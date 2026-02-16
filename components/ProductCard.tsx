import { Pressable, StyleSheet, Text, View } from "react-native";
import { useCart } from "../context/CartContext";

export default function ProductCard({ item }: any) {
  const { addToCart } = useCart();

  return (
    <View style={styles.card}>
      <Text style={styles.emoji}>{item.emoji}</Text>
      <Text style={styles.name}>{item.name}</Text>
      <Text style={styles.price}>₹{item.price}</Text>

      <Pressable style={styles.addBtn} onPress={() => addToCart(item)}>
        <Text style={styles.addText}>ADD</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 18,
    padding: 16,
    width: "47%",
    marginBottom: 14,
  },
  emoji: { fontSize: 40 },
  name: { fontWeight: "700", marginTop: 6 },
  price: { color: "#6b7280", marginBottom: 10 },
  addBtn: {
    borderWidth: 1,
    borderColor: "#16a34a",
    borderRadius: 10,
    paddingVertical: 6,
    alignItems: "center",
  },
  addText: { color: "#16a34a", fontWeight: "700" },
});
