import { Pressable, ScrollView, StyleSheet, Text, TextInput, View, Image } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useCart } from "@/context/CartContext";
import { twiggyTheme } from "@/src/theme/twiggy";
import { formatCurrency } from "@/src/utils/currency";

export default function CartScreen() {
  const router = useRouter();
  const { items, subtotal, deliveryFee, total, increaseQty, decreaseQty } = useCart();

  return (
    <SafeAreaView style={styles.safeArea} edges={["top"]}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Cart</Text>
        <Text style={styles.subtitle}>Review items, adjust quantity and move to address.</Text>

        {items.length === 0 ? (
          <View style={styles.emptyCard}>
            <Text style={styles.emptyTitle}>Your cart is feeling light</Text>
            <Text style={styles.emptyCopy}>Add dishes from Home, Search or a restaurant menu to get started.</Text>
          </View>
        ) : (
          items.map((item) => (
            <View key={item.id} style={styles.itemCard}>
              <Image source={{ uri: item.image }} style={styles.itemImage} />
              <View style={styles.itemBody}>
                <Text style={styles.itemRestaurant}>{item.restaurantName}</Text>
                <Text style={styles.itemName}>{item.name}</Text>
                <Text style={styles.itemPrice}>{formatCurrency(item.price)}</Text>
              </View>
              <View style={styles.qtyWrap}>
                <Pressable style={styles.qtyButton} onPress={() => decreaseQty(item.id)}>
                  <Ionicons name="remove" size={16} color={twiggyTheme.colors.text} />
                </Pressable>
                <Text style={styles.qtyText}>{item.quantity}</Text>
                <Pressable style={styles.qtyButton} onPress={() => increaseQty(item.id)}>
                  <Ionicons name="add" size={16} color={twiggyTheme.colors.text} />
                </Pressable>
              </View>
            </View>
          ))
        )}

        <View style={styles.couponCard}>
          <Text style={styles.sectionTitle}>Coupon code</Text>
          <View style={styles.couponRow}>
            <TextInput placeholder="Enter code" placeholderTextColor={twiggyTheme.colors.textMuted} style={styles.couponInput} />
            <Pressable style={styles.applyButton}><Text style={styles.applyText}>Apply</Text></Pressable>
          </View>
        </View>

        <View style={styles.billCard}>
          <Text style={styles.sectionTitle}>Bill details</Text>
          <View style={styles.billRow}><Text style={styles.billLabel}>Subtotal</Text><Text style={styles.billValue}>{formatCurrency(subtotal)}</Text></View>
          <View style={styles.billRow}><Text style={styles.billLabel}>Delivery fee</Text><Text style={styles.billValue}>{deliveryFee === 0 ? "Free" : formatCurrency(deliveryFee)}</Text></View>
          <View style={styles.billRow}><Text style={styles.billLabel}>Taxes and charges</Text><Text style={styles.billValue}>{formatCurrency(Math.round(subtotal * 0.05))}</Text></View>
          <View style={[styles.billRow, styles.billTotal]}><Text style={styles.totalLabel}>To pay</Text><Text style={styles.totalValue}>{formatCurrency(total + Math.round(subtotal * 0.05))}</Text></View>
        </View>

        <Pressable style={[styles.checkoutButton, items.length === 0 && styles.checkoutDisabled]} onPress={() => items.length > 0 && router.push("/address")}>
          <Text style={styles.checkoutText}>Proceed to address</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: twiggyTheme.colors.background },
  container: { flex: 1, backgroundColor: twiggyTheme.colors.background, padding: 16 },
  title: { fontSize: 28, fontWeight: "800", color: twiggyTheme.colors.text },
  subtitle: { marginTop: 8, marginBottom: 18, color: twiggyTheme.colors.textMuted, lineHeight: 20 },
  emptyCard: { backgroundColor: twiggyTheme.colors.surface, borderRadius: 26, padding: 20, borderWidth: 1, borderColor: twiggyTheme.colors.border },
  emptyTitle: { fontSize: 20, fontWeight: "800", color: twiggyTheme.colors.text },
  emptyCopy: { marginTop: 8, color: twiggyTheme.colors.textMuted, lineHeight: 20 },
  itemCard: { backgroundColor: twiggyTheme.colors.surface, borderRadius: 24, padding: 12, borderWidth: 1, borderColor: twiggyTheme.colors.border, flexDirection: "row", alignItems: "center", marginBottom: 12 },
  itemImage: { width: 80, height: 80, borderRadius: 18 },
  itemBody: { flex: 1, marginHorizontal: 12 },
  itemRestaurant: { fontSize: 11, fontWeight: "800", color: twiggyTheme.colors.brandDeep, textTransform: "uppercase" },
  itemName: { fontSize: 15, fontWeight: "800", color: twiggyTheme.colors.text, marginTop: 4 },
  itemPrice: { marginTop: 6, color: twiggyTheme.colors.textMuted, fontWeight: "700" },
  qtyWrap: { alignItems: "center" },
  qtyButton: { width: 34, height: 34, borderRadius: 12, backgroundColor: twiggyTheme.colors.brandSoft, alignItems: "center", justifyContent: "center" },
  qtyText: { marginVertical: 8, fontWeight: "800", color: twiggyTheme.colors.text },
  couponCard: { marginTop: 18, backgroundColor: twiggyTheme.colors.surface, borderRadius: 24, padding: 18, borderWidth: 1, borderColor: twiggyTheme.colors.border },
  sectionTitle: { fontSize: 18, fontWeight: "800", color: twiggyTheme.colors.text, marginBottom: 12 },
  couponRow: { flexDirection: "row", alignItems: "center" },
  couponInput: { flex: 1, height: 48, backgroundColor: twiggyTheme.colors.surfaceMuted, borderRadius: 16, paddingHorizontal: 14, color: twiggyTheme.colors.text },
  applyButton: { marginLeft: 10, backgroundColor: twiggyTheme.colors.brand, borderRadius: 16, paddingHorizontal: 16, paddingVertical: 14 },
  applyText: { color: "#fff", fontWeight: "800" },
  billCard: { marginTop: 18, backgroundColor: twiggyTheme.colors.surface, borderRadius: 24, padding: 18, borderWidth: 1, borderColor: twiggyTheme.colors.border },
  billRow: { flexDirection: "row", justifyContent: "space-between", marginBottom: 12 },
  billLabel: { color: twiggyTheme.colors.textMuted },
  billValue: { color: twiggyTheme.colors.text, fontWeight: "700" },
  billTotal: { marginTop: 6, paddingTop: 12, borderTopWidth: 1, borderTopColor: twiggyTheme.colors.border },
  totalLabel: { color: twiggyTheme.colors.text, fontWeight: "800" },
  totalValue: { color: twiggyTheme.colors.text, fontWeight: "900" },
  checkoutButton: { marginTop: 22, marginBottom: 24, backgroundColor: twiggyTheme.colors.dark, borderRadius: 20, padding: 18, alignItems: "center" },
  checkoutDisabled: { opacity: 0.45 },
  checkoutText: { color: "#fff", fontSize: 16, fontWeight: "800" },
});
