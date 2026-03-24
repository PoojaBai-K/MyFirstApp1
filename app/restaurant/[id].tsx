import { useState } from "react";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import Animated, { Extrapolation, interpolate, useAnimatedScrollHandler, useAnimatedStyle, useSharedValue } from "react-native-reanimated";
import { getRestaurantById } from "@/src/data/twiggy";
import { useFavorites } from "@/context/FavoritesContext";
import { twiggyTheme } from "@/src/theme/twiggy";
import { formatCurrency } from "@/src/utils/currency";

export default function RestaurantScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const restaurant = getRestaurantById(id);
  const [activeTab, setActiveTab] = useState("Starters");
  const scrollY = useSharedValue(0);
  const { isFavorite, toggleFavorite } = useFavorites();

  const scrollHandler = useAnimatedScrollHandler({ onScroll: (event) => { scrollY.value = event.contentOffset.y; } });
  const heroStyle = useAnimatedStyle(() => ({ transform: [{ translateY: interpolate(scrollY.value, [-100, 0, 140], [-30, 0, 40], Extrapolation.CLAMP) }], height: interpolate(scrollY.value, [-100, 0], [340, 280], Extrapolation.CLAMP) }));

  if (!restaurant) {
    return <SafeAreaView style={styles.safeArea}><View style={styles.center}><Text style={styles.missing}>Restaurant not found</Text></View></SafeAreaView>;
  }

  const sections = Array.from(new Set(restaurant.menu.map((item) => item.section)));
  const visibleMenu = restaurant.menu.filter((item) => item.section === activeTab);

  return (
    <SafeAreaView style={styles.safeArea} edges={["top"]}>
      <Animated.ScrollView style={styles.container} showsVerticalScrollIndicator={false} onScroll={scrollHandler} scrollEventThrottle={16} stickyHeaderIndices={[2]}>
        <Animated.View style={[styles.heroWrap, heroStyle]}>
          <Image source={{ uri: restaurant.image }} style={styles.heroImage} />
          <Pressable style={styles.backButton} onPress={() => router.back()}><Ionicons name="arrow-back" size={20} color="#fff" /></Pressable>
          <Pressable style={styles.favoriteButton} onPress={() => toggleFavorite(restaurant.id)}><Ionicons name={isFavorite(restaurant.id) ? "heart" : "heart-outline"} size={20} color={isFavorite(restaurant.id) ? twiggyTheme.colors.danger : "#fff"} /></Pressable>
        </Animated.View>
        <View style={styles.infoCard}>
          <Text style={styles.name}>{restaurant.name}</Text>
          <Text style={styles.meta}>{restaurant.cuisine}</Text>
          <Text style={styles.meta}>{restaurant.rating} rating  •  {restaurant.deliveryTime}  •  {restaurant.priceForTwo}</Text>
          <Text style={styles.offer}>{restaurant.offer}</Text>
          <View style={styles.chipsRow}>{restaurant.tags.map((tag) => <View key={tag} style={styles.chip}><Text style={styles.chipText}>{tag}</Text></View>)}</View>
        </View>
        <View style={styles.tabBar}>{sections.map((section) => <Pressable key={section} style={[styles.tabPill, activeTab === section && styles.tabPillActive]} onPress={() => setActiveTab(section)}><Text style={[styles.tabLabel, activeTab === section && styles.tabLabelActive]}>{section}</Text></Pressable>)}</View>
        <View style={styles.menuWrap}>{visibleMenu.map((item) => (
          <Pressable key={item.id} style={styles.menuCard} onPress={() => router.push({ pathname: "/product", params: { itemId: item.id } })}>
            <View style={styles.menuBody}>
              <Text style={styles.menuTop}>{item.veg ? "VEG" : "NON VEG"}  •  {item.spice}</Text>
              <Text style={styles.menuName}>{item.name}</Text>
              <Text style={styles.menuDesc}>{item.description}</Text>
              <Text style={styles.menuPrice}>{formatCurrency(item.price)}</Text>
              <Pressable style={({ pressed }) => [styles.addButton, pressed && styles.addButtonPressed]} onPress={() => router.push({ pathname: "/product", params: { itemId: item.id } })}><Text style={styles.addText}>Add to cart</Text></Pressable>
            </View>
            <Image source={{ uri: item.image }} style={styles.menuImage} />
          </Pressable>
        ))}</View>
        <View style={styles.reviewBlock}>
          <Text style={styles.reviewTitle}>Reviews</Text>
          {restaurant.reviews.map((review) => <View key={review.user} style={styles.reviewCard}><Text style={styles.reviewUser}>{review.user}</Text><Text style={styles.reviewMeta}>Rating {review.rating}</Text><Text style={styles.reviewText}>{review.comment}</Text></View>)}
        </View>
      </Animated.ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: twiggyTheme.colors.background },
  container: { flex: 1, backgroundColor: twiggyTheme.colors.background },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
  missing: { color: twiggyTheme.colors.text, fontSize: 18, fontWeight: "800" },
  heroWrap: { height: 280, overflow: "hidden" },
  heroImage: { width: "100%", height: "100%" },
  backButton: { position: "absolute", top: 16, left: 16, width: 42, height: 42, borderRadius: 16, backgroundColor: "rgba(0,0,0,0.28)", alignItems: "center", justifyContent: "center" },
  favoriteButton: { position: "absolute", top: 16, right: 16, width: 42, height: 42, borderRadius: 16, backgroundColor: "rgba(0,0,0,0.28)", alignItems: "center", justifyContent: "center" },
  infoCard: { marginTop: -24, backgroundColor: twiggyTheme.colors.surface, borderTopLeftRadius: 28, borderTopRightRadius: 28, padding: 20 },
  name: { fontSize: 28, fontWeight: "800", color: twiggyTheme.colors.text },
  meta: { color: twiggyTheme.colors.textMuted, marginTop: 8, lineHeight: 20 },
  offer: { color: twiggyTheme.colors.brandDeep, marginTop: 12, fontWeight: "800" },
  chipsRow: { flexDirection: "row", flexWrap: "wrap", marginTop: 14 },
  chip: { backgroundColor: twiggyTheme.colors.surfaceMuted, borderRadius: 999, paddingHorizontal: 10, paddingVertical: 6, marginRight: 8, marginBottom: 8 },
  chipText: { color: twiggyTheme.colors.textMuted, fontSize: 11, fontWeight: "700" },
  tabBar: { flexDirection: "row", backgroundColor: twiggyTheme.colors.background, paddingHorizontal: 16, paddingVertical: 12 },
  tabPill: { paddingHorizontal: 14, paddingVertical: 10, borderRadius: 999, backgroundColor: twiggyTheme.colors.surface, marginRight: 10 },
  tabPillActive: { backgroundColor: twiggyTheme.colors.brand },
  tabLabel: { color: twiggyTheme.colors.text, fontWeight: "700" },
  tabLabelActive: { color: "#fff" },
  menuWrap: { padding: 16, paddingTop: 8 },
  menuCard: { backgroundColor: twiggyTheme.colors.surface, borderRadius: 24, padding: 14, marginBottom: 14, flexDirection: "row", borderWidth: 1, borderColor: twiggyTheme.colors.border },
  menuBody: { flex: 1, paddingRight: 12 },
  menuTop: { color: twiggyTheme.colors.brandDeep, fontWeight: "800", fontSize: 11, textTransform: "uppercase" },
  menuName: { color: twiggyTheme.colors.text, fontSize: 18, fontWeight: "800", marginTop: 6 },
  menuDesc: { color: twiggyTheme.colors.textMuted, marginTop: 8, lineHeight: 20 },
  menuPrice: { color: twiggyTheme.colors.text, fontWeight: "800", marginTop: 10 },
  menuImage: { width: 120, height: 120, borderRadius: 20 },
  addButton: { marginTop: 12, alignSelf: "flex-start", paddingHorizontal: 14, paddingVertical: 10, backgroundColor: twiggyTheme.colors.brandSoft, borderRadius: 14 },
  addButtonPressed: { transform: [{ scale: 1.06 }] },
  addText: { color: twiggyTheme.colors.brandDeep, fontWeight: "800" },
  reviewBlock: { paddingHorizontal: 16, paddingBottom: 34 },
  reviewTitle: { color: twiggyTheme.colors.text, fontSize: 20, fontWeight: "800", marginBottom: 12 },
  reviewCard: { backgroundColor: twiggyTheme.colors.surface, borderRadius: 20, padding: 14, marginBottom: 12, borderWidth: 1, borderColor: twiggyTheme.colors.border },
  reviewUser: { color: twiggyTheme.colors.text, fontWeight: "800" },
  reviewMeta: { color: twiggyTheme.colors.brandDeep, marginTop: 6, fontSize: 12, fontWeight: "700" },
  reviewText: { color: twiggyTheme.colors.textMuted, marginTop: 8, lineHeight: 20 },
});
