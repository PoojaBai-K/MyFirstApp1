import { useMemo, useState } from "react";
import { Modal, Pressable, ScrollView, StyleSheet, Text, View, Image } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { categories, restaurants } from "@/src/data/twiggy";
import { twiggyTheme } from "@/src/theme/twiggy";
import { formatCurrency } from "@/src/utils/currency";

export default function CategoryScreen() {
  const router = useRouter();
  const { slug } = useLocalSearchParams<{ slug: string }>();
  const category = categories.find((item) => item.slug === slug) ?? categories[0];
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [showFilters, setShowFilters] = useState(false);
  const [minRating, setMinRating] = useState(4.2);
  const [vegOnly, setVegOnly] = useState(false);
  const [priceCap, setPriceCap] = useState(400);
  const [fastOnly, setFastOnly] = useState(false);

  const items = useMemo(() => {
    return restaurants
      .filter((restaurant) => restaurant.categories.includes(category.slug))
      .filter((restaurant) => (fastOnly ? parseInt(restaurant.deliveryTime, 10) <= 20 : true))
      .flatMap((restaurant) =>
        restaurant.menu
          .filter((item) => item.rating >= minRating)
          .filter((item) => (vegOnly ? item.veg : true))
          .filter((item) => item.price <= priceCap)
          .map((item) => ({ ...item, restaurantName: restaurant.name }))
      );
  }, [category.slug, fastOnly, minRating, priceCap, vegOnly]);

  return (
    <SafeAreaView style={styles.safeArea} edges={["top"]}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <View style={styles.headerRow}>
          <Pressable onPress={() => router.back()}><Ionicons name="arrow-back" size={22} color={twiggyTheme.colors.text} /></Pressable>
          <Pressable style={styles.filterButton} onPress={() => setShowFilters(true)}><Ionicons name="options-outline" size={18} color={twiggyTheme.colors.text} /></Pressable>
        </View>

        <View style={[styles.heroCard, { backgroundColor: category.color }]}>
          <Text style={styles.heroTitle}>{category.name}</Text>
          <Text style={styles.heroSubtitle}>Switch layouts, filter smartly and browse like a real delivery app.</Text>
          <Image source={{ uri: category.hero }} style={styles.heroImage} />
        </View>

        <View style={styles.toolbar}>
          <Text style={styles.resultCount}>{items.length} items</Text>
          <View style={styles.toggleWrap}>
            <Pressable style={[styles.toggleButton, viewMode === "grid" && styles.toggleActive]} onPress={() => setViewMode("grid")}><Ionicons name="grid-outline" size={16} color={viewMode === "grid" ? "#fff" : twiggyTheme.colors.text} /></Pressable>
            <Pressable style={[styles.toggleButton, viewMode === "list" && styles.toggleActive]} onPress={() => setViewMode("list")}><Ionicons name="list-outline" size={16} color={viewMode === "list" ? "#fff" : twiggyTheme.colors.text} /></Pressable>
          </View>
        </View>

        <View style={viewMode === "grid" ? styles.gridWrap : styles.listWrap}>
          {items.map((item) => (
            <Pressable key={item.id} style={viewMode === "grid" ? styles.gridCard : styles.listCard} onPress={() => router.push({ pathname: "/product", params: { itemId: item.id } })}>
              <Image source={{ uri: item.image }} style={viewMode === "grid" ? styles.gridImage : styles.listImage} />
              <View style={styles.cardBody}>
                <Text style={styles.cardRestaurant}>{item.restaurantName}</Text>
                <Text style={styles.cardTitle}>{item.name}</Text>
                <Text style={styles.cardMeta}>Rating {item.rating}  •  {formatCurrency(item.price)}</Text>
              </View>
            </Pressable>
          ))}
        </View>
      </ScrollView>

      <Modal animationType="slide" transparent visible={showFilters}>
        <View style={styles.modalBackdrop}>
          <View style={styles.modalSheet}>
            <Text style={styles.sheetTitle}>Filters</Text>
            <Text style={styles.sheetLabel}>Minimum rating</Text>
            {[4.0, 4.2, 4.5].map((value) => (
              <Pressable key={value} style={[styles.sheetOption, minRating === value && styles.sheetOptionActive]} onPress={() => setMinRating(value)}><Text style={[styles.sheetOptionText, minRating === value && styles.sheetOptionTextActive]}>{value}+</Text></Pressable>
            ))}
            <Text style={styles.sheetLabel}>Price cap</Text>
            {[200, 300, 400].map((value) => (
              <Pressable key={value} style={[styles.sheetOption, priceCap === value && styles.sheetOptionActive]} onPress={() => setPriceCap(value)}><Text style={[styles.sheetOptionText, priceCap === value && styles.sheetOptionTextActive]}>Under {formatCurrency(value)}</Text></Pressable>
            ))}
            <Text style={styles.sheetLabel}>Quick toggles</Text>
            <Pressable style={[styles.sheetOption, vegOnly && styles.sheetOptionActive]} onPress={() => setVegOnly((prev) => !prev)}><Text style={[styles.sheetOptionText, vegOnly && styles.sheetOptionTextActive]}>Veg only</Text></Pressable>
            <Pressable style={[styles.sheetOption, fastOnly && styles.sheetOptionActive]} onPress={() => setFastOnly((prev) => !prev)}><Text style={[styles.sheetOptionText, fastOnly && styles.sheetOptionTextActive]}>Delivery under 20 min</Text></Pressable>
            <Pressable style={styles.applySheetButton} onPress={() => setShowFilters(false)}><Text style={styles.applySheetText}>Apply filters</Text></Pressable>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: twiggyTheme.colors.background },
  container: { flex: 1, backgroundColor: twiggyTheme.colors.background, padding: 16 },
  headerRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 16 },
  filterButton: { width: 42, height: 42, borderRadius: 16, backgroundColor: twiggyTheme.colors.surface, alignItems: "center", justifyContent: "center" },
  heroCard: { borderRadius: 28, padding: 18 },
  heroTitle: { fontSize: 28, fontWeight: "800", color: twiggyTheme.colors.text },
  heroSubtitle: { marginTop: 8, color: twiggyTheme.colors.textMuted, lineHeight: 20 },
  heroImage: { width: "100%", height: 180, borderRadius: 22, marginTop: 16 },
  toolbar: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginTop: 20, marginBottom: 14 },
  resultCount: { fontSize: 16, fontWeight: "800", color: twiggyTheme.colors.text },
  toggleWrap: { flexDirection: "row", backgroundColor: twiggyTheme.colors.surface, borderRadius: 16, padding: 4 },
  toggleButton: { width: 40, height: 40, borderRadius: 12, alignItems: "center", justifyContent: "center" },
  toggleActive: { backgroundColor: twiggyTheme.colors.brand },
  gridWrap: { flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between" },
  listWrap: {},
  gridCard: { width: "48%", backgroundColor: twiggyTheme.colors.surface, borderRadius: 22, overflow: "hidden", marginBottom: 14, borderWidth: 1, borderColor: twiggyTheme.colors.border },
  listCard: { backgroundColor: twiggyTheme.colors.surface, borderRadius: 22, overflow: "hidden", marginBottom: 14, borderWidth: 1, borderColor: twiggyTheme.colors.border, flexDirection: "row" },
  gridImage: { width: "100%", height: 120 },
  listImage: { width: 110, height: 110 },
  cardBody: { padding: 12, flex: 1 },
  cardRestaurant: { color: twiggyTheme.colors.brandDeep, fontSize: 11, fontWeight: "800", textTransform: "uppercase" },
  cardTitle: { color: twiggyTheme.colors.text, fontSize: 15, fontWeight: "800", marginTop: 4 },
  cardMeta: { color: twiggyTheme.colors.textMuted, marginTop: 6 },
  modalBackdrop: { flex: 1, backgroundColor: twiggyTheme.colors.overlay, justifyContent: "flex-end" },
  modalSheet: { backgroundColor: twiggyTheme.colors.surface, borderTopLeftRadius: 30, borderTopRightRadius: 30, padding: 24 },
  sheetTitle: { fontSize: 22, fontWeight: "800", color: twiggyTheme.colors.text },
  sheetLabel: { marginTop: 18, marginBottom: 10, color: twiggyTheme.colors.textMuted },
  sheetOption: { padding: 16, borderRadius: 18, backgroundColor: twiggyTheme.colors.surfaceMuted, marginBottom: 10 },
  sheetOptionActive: { backgroundColor: twiggyTheme.colors.brandSoft },
  sheetOptionText: { color: twiggyTheme.colors.text, fontWeight: "700" },
  sheetOptionTextActive: { color: twiggyTheme.colors.brandDeep },
  applySheetButton: { marginTop: 12, backgroundColor: twiggyTheme.colors.dark, borderRadius: 18, padding: 18, alignItems: "center" },
  applySheetText: { color: "#fff", fontWeight: "800" },
});
