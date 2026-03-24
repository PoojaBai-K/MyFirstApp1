import { useEffect, useMemo, useRef, useState } from "react";
import { Dimensions, Image, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import Animated, { FadeInDown, FadeInRight, useAnimatedScrollHandler, useAnimatedStyle, useSharedValue, interpolate, Extrapolation } from "react-native-reanimated";
import { useCart } from "@/context/CartContext";
import { useFavorites } from "@/context/FavoritesContext";
import { animatedSearchPhrases, categories, promoBanners, restaurants, allMenuItems } from "@/src/data/twiggy";
import { twiggyTheme, cardShadow } from "@/src/theme/twiggy";
import { formatCurrency } from "@/src/utils/currency";

const { width } = Dimensions.get("window");
const BANNER_WIDTH = width - 48;

export default function HomeScreen() {
  const router = useRouter();
  const { itemCount } = useCart();
  const { isFavorite, toggleFavorite } = useFavorites();
  const [placeholderIndex, setPlaceholderIndex] = useState(0);
  const [bannerIndex, setBannerIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const bannerRef = useRef<ScrollView>(null);
  const scrollY = useSharedValue(0);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 900);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => setPlaceholderIndex((prev) => (prev + 1) % animatedSearchPhrases.length), 1800);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setBannerIndex((prev) => {
        const next = (prev + 1) % promoBanners.length;
        bannerRef.current?.scrollTo({ x: next * (BANNER_WIDTH + 14), animated: true });
        return next;
      });
    }, 2800);
    return () => clearInterval(timer);
  }, []);

  const nearbyRestaurants = restaurants.slice(0, 3);
  const featuredItems = useMemo(() => allMenuItems.slice(0, 6), []);

  const scrollHandler = useAnimatedScrollHandler({ onScroll: (event) => { scrollY.value = event.contentOffset.y; } });
  const headerStyle = useAnimatedStyle(() => ({
    transform: [{ scale: interpolate(scrollY.value, [0, 120], [1, 0.94], Extrapolation.CLAMP) }],
    paddingTop: interpolate(scrollY.value, [0, 120], [18, 8], Extrapolation.CLAMP),
  }));

  return (
    <SafeAreaView style={styles.safeArea} edges={["top"]}>
      <Animated.View style={[styles.headerShell, headerStyle]}>
        <View>
          <Text style={styles.headerCaption}>Delivering to</Text>
          <View style={styles.locationRow}>
            <Text style={styles.locationText}>Perungudi, Chennai</Text>
            <Ionicons name="chevron-down" size={18} color={twiggyTheme.colors.text} />
          </View>
        </View>
        <Pressable onPress={() => router.push("/(tabs)/profile")} style={styles.profileButton}>
          <Ionicons name="person-outline" size={20} color={twiggyTheme.colors.text} />
        </Pressable>
      </Animated.View>

      <Animated.ScrollView style={styles.container} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false} onScroll={scrollHandler} scrollEventThrottle={16}>
        <Pressable style={styles.searchBar} onPress={() => router.push("/(tabs)/search")}>
          <Ionicons name="search" size={18} color={twiggyTheme.colors.textMuted} />
          <TextInput editable={false} pointerEvents="none" placeholder={animatedSearchPhrases[placeholderIndex]} placeholderTextColor={twiggyTheme.colors.textMuted} style={styles.searchInput} />
          <Ionicons name="options-outline" size={18} color={twiggyTheme.colors.brand} />
        </Pressable>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.categoriesRow}>
          {categories.map((category, index) => (
            <Animated.View entering={FadeInRight.delay(index * 80)} key={category.id}>
              <Pressable style={({ pressed }) => [styles.categoryPill, { backgroundColor: category.color }, pressed && styles.scalePress]} onPress={() => router.push(`/category/${category.slug}`)}>
                <Ionicons name={category.icon as keyof typeof Ionicons.glyphMap} size={20} color={twiggyTheme.colors.text} />
                <Text style={styles.categoryLabel}>{category.name}</Text>
              </Pressable>
            </Animated.View>
          ))}
        </ScrollView>

        <View style={styles.sectionRow}><Text style={styles.sectionTitle}>Hot offers</Text><Text style={styles.sectionLink}>Auto curated</Text></View>
        <ScrollView ref={bannerRef} horizontal decelerationRate="fast" snapToInterval={BANNER_WIDTH + 14} showsHorizontalScrollIndicator={false} contentContainerStyle={styles.bannerRow} onMomentumScrollEnd={(event) => setBannerIndex(Math.round(event.nativeEvent.contentOffset.x / (BANNER_WIDTH + 14)))}>
          {promoBanners.map((banner) => (
            <Pressable key={banner.id} style={styles.bannerCard}>
              <Image source={{ uri: banner.image }} style={styles.bannerImage} />
              <View style={styles.bannerOverlay}><Text style={styles.bannerTitle}>{banner.title}</Text><Text style={styles.bannerSubtitle}>{banner.subtitle}</Text></View>
            </Pressable>
          ))}
        </ScrollView>
        <View style={styles.dotRow}>{promoBanners.map((banner, index) => <View key={banner.id} style={[styles.dot, bannerIndex === index && styles.dotActive]} />)}</View>

        <View style={styles.sectionRow}><View><Text style={styles.sectionTitle}>Nearby restaurants</Text><Text style={styles.sectionSubtitle}>Sorted by taste, speed and rating</Text></View><Text style={styles.sectionLink}>See all</Text></View>
        {loading ? Array.from({ length: 3 }).map((_, index) => <View key={index} style={styles.skeletonCard} />) : nearbyRestaurants.map((restaurant, index) => (
          <Animated.View entering={FadeInDown.delay(index * 100)} key={restaurant.id}>
            <Pressable style={styles.restaurantCard} onPress={() => router.push(`/restaurant/${restaurant.id}`)}>
              <Image source={{ uri: restaurant.image }} style={styles.restaurantImage} />
              <Pressable style={styles.favoriteButton} onPress={() => toggleFavorite(restaurant.id)}>
                <Ionicons name={isFavorite(restaurant.id) ? "heart" : "heart-outline"} size={18} color={isFavorite(restaurant.id) ? twiggyTheme.colors.danger : "#fff"} />
              </Pressable>
              <View style={styles.restaurantBody}>
                <View style={styles.restaurantTopRow}>
                  <Text style={styles.restaurantName}>{restaurant.name}</Text>
                  <View style={styles.ratingBadge}><Ionicons name="star" size={12} color="#fff" /><Text style={styles.ratingText}>{restaurant.rating}</Text></View>
                </View>
                <Text style={styles.restaurantMeta}>{restaurant.cuisine}</Text>
                <Text style={styles.restaurantMeta}>{restaurant.deliveryTime}  •  {restaurant.priceForTwo}</Text>
                <Text style={styles.offerText}>{restaurant.offer}</Text>
                <View style={styles.tagRow}>{restaurant.tags.map((tag) => <View key={tag} style={styles.tagPill}><Text style={styles.tagText}>{tag}</Text></View>)}</View>
              </View>
            </Pressable>
          </Animated.View>
        ))}

        <View style={styles.sectionRow}><View><Text style={styles.sectionTitle}>All products</Text><Text style={styles.sectionSubtitle}>Scroll through dishes and add from anywhere</Text></View></View>
        <View style={styles.productGrid}>{featuredItems.map((item, index) => (
          <Animated.View entering={FadeInDown.delay(index * 80)} key={item.id} style={styles.productCard}>
            <Image source={{ uri: item.image }} style={styles.productImage} />
            <Text style={styles.productRestaurant}>{item.restaurantName}</Text>
            <Text style={styles.productName}>{item.name}</Text>
            <Text numberOfLines={2} style={styles.productDesc}>{item.description}</Text>
            <View style={styles.productBottom}>
              <Text style={styles.productPrice}>{formatCurrency(item.price)}</Text>
              <Pressable style={({ pressed }) => [styles.addMiniButton, pressed && styles.scalePress]} onPress={() => router.push({ pathname: "/product", params: { itemId: item.id } })}>
                <Text style={styles.addMiniText}>ADD</Text>
              </Pressable>
            </View>
          </Animated.View>
        ))}</View>
        <View style={{ height: 100 }} />
      </Animated.ScrollView>

      {itemCount > 0 ? <Pressable style={styles.floatingCart} onPress={() => router.push("/(tabs)/cart")}><Text style={styles.floatingCartText}>{itemCount} items in cart</Text><Ionicons name="arrow-forward" size={18} color="#fff" /></Pressable> : null}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: twiggyTheme.colors.background },
  container: { flex: 1, backgroundColor: twiggyTheme.colors.background },
  content: { paddingTop: 94, paddingHorizontal: 16, paddingBottom: 24 },
  headerShell: { position: "absolute", top: 0, left: 0, right: 0, zIndex: 20, flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingHorizontal: 16, paddingBottom: 14, backgroundColor: twiggyTheme.colors.background },
  headerCaption: { fontSize: 12, color: twiggyTheme.colors.textMuted, marginBottom: 4 },
  locationRow: { flexDirection: "row", alignItems: "center" },
  locationText: { fontSize: 22, fontWeight: "800", color: twiggyTheme.colors.text, marginRight: 4 },
  profileButton: { width: 44, height: 44, borderRadius: 18, backgroundColor: twiggyTheme.colors.surface, alignItems: "center", justifyContent: "center", borderWidth: 1, borderColor: twiggyTheme.colors.border },
  searchBar: { backgroundColor: twiggyTheme.colors.surface, borderRadius: 20, borderWidth: 1, borderColor: twiggyTheme.colors.border, paddingHorizontal: 14, flexDirection: "row", alignItems: "center", marginBottom: 18, ...cardShadow },
  searchInput: { flex: 1, height: 52, marginHorizontal: 10, color: twiggyTheme.colors.text },
  categoriesRow: { paddingBottom: 6 },
  categoryPill: { width: 92, borderRadius: 24, paddingVertical: 16, paddingHorizontal: 10, alignItems: "center", marginRight: 12 },
  categoryLabel: { fontSize: 13, fontWeight: "700", color: twiggyTheme.colors.text, marginTop: 6 },
  scalePress: { transform: [{ scale: 0.97 }] },
  sectionRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginTop: 20, marginBottom: 14 },
  sectionTitle: { fontSize: 22, fontWeight: "800", color: twiggyTheme.colors.text },
  sectionSubtitle: { fontSize: 13, color: twiggyTheme.colors.textMuted, marginTop: 4 },
  sectionLink: { color: twiggyTheme.colors.brandDeep, fontWeight: "700" },
  bannerRow: { paddingBottom: 8 },
  bannerCard: { width: BANNER_WIDTH, height: 188, borderRadius: 28, overflow: "hidden", marginRight: 14, backgroundColor: twiggyTheme.colors.surface },
  bannerImage: { width: "100%", height: "100%" },
  bannerOverlay: { position: "absolute", left: 18, right: 18, bottom: 18 },
  bannerTitle: { color: "#fff", fontSize: 26, fontWeight: "900" },
  bannerSubtitle: { color: "rgba(255,255,255,0.92)", marginTop: 6, fontSize: 14 },
  dotRow: { flexDirection: "row", marginTop: 12 },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: "#D0D5DD", marginRight: 8 },
  dotActive: { width: 24, backgroundColor: twiggyTheme.colors.brand },
  skeletonCard: { height: 120, borderRadius: 24, marginBottom: 14, backgroundColor: "#EAECEF" },
  restaurantCard: { backgroundColor: twiggyTheme.colors.surface, borderRadius: 28, overflow: "hidden", marginBottom: 16, borderWidth: 1, borderColor: twiggyTheme.colors.border, ...cardShadow },
  restaurantImage: { width: "100%", height: 180 },
  favoriteButton: { position: "absolute", top: 14, right: 14, zIndex: 2, width: 38, height: 38, borderRadius: 14, backgroundColor: "rgba(15,23,42,0.28)", alignItems: "center", justifyContent: "center" },
  restaurantBody: { padding: 16 },
  restaurantTopRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  restaurantName: { flex: 1, color: twiggyTheme.colors.text, fontSize: 18, fontWeight: "800", marginRight: 10 },
  ratingBadge: { flexDirection: "row", alignItems: "center", backgroundColor: twiggyTheme.colors.success, borderRadius: 999, paddingHorizontal: 8, paddingVertical: 4 },
  ratingText: { color: "#fff", fontWeight: "700", fontSize: 12, marginLeft: 4 },
  restaurantMeta: { color: twiggyTheme.colors.textMuted, marginTop: 6, fontSize: 13 },
  offerText: { color: twiggyTheme.colors.brandDeep, marginTop: 10, fontWeight: "700" },
  tagRow: { flexDirection: "row", flexWrap: "wrap", marginTop: 10 },
  tagPill: { backgroundColor: twiggyTheme.colors.surfaceMuted, borderRadius: 999, paddingHorizontal: 10, paddingVertical: 6, marginRight: 8, marginBottom: 8 },
  tagText: { color: twiggyTheme.colors.textMuted, fontSize: 11, fontWeight: "700" },
  productGrid: { flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between" },
  productCard: { width: "48%", backgroundColor: twiggyTheme.colors.surface, borderRadius: 24, padding: 12, marginBottom: 14, borderWidth: 1, borderColor: twiggyTheme.colors.border },
  productImage: { width: "100%", height: 112, borderRadius: 18, marginBottom: 10 },
  productRestaurant: { color: twiggyTheme.colors.brandDeep, fontSize: 11, fontWeight: "800", textTransform: "uppercase" },
  productName: { color: twiggyTheme.colors.text, fontSize: 15, fontWeight: "800", marginTop: 6 },
  productDesc: { color: twiggyTheme.colors.textMuted, fontSize: 12, marginTop: 6, lineHeight: 18, minHeight: 36 },
  productBottom: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginTop: 12 },
  productPrice: { color: twiggyTheme.colors.text, fontWeight: "800" },
  addMiniButton: { backgroundColor: twiggyTheme.colors.brandSoft, borderRadius: 14, paddingHorizontal: 12, paddingVertical: 8 },
  addMiniText: { color: twiggyTheme.colors.brandDeep, fontWeight: "800" },
  floatingCart: { position: "absolute", left: 16, right: 16, bottom: 14, borderRadius: 20, backgroundColor: twiggyTheme.colors.dark, paddingHorizontal: 18, paddingVertical: 16, flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  floatingCartText: { color: "#fff", fontWeight: "800", fontSize: 15 },
});
