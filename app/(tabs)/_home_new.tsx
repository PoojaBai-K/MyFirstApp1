import { Ionicons, MaterialIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  Dimensions,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Animated, { FadeInDown, FadeInRight } from "react-native-reanimated";
import FloatingCart from "../../components/FloatingCart";
import { useAuth } from "../../context/AuthContext";
import { useCart } from "../../context/CartContext";

const { width } = Dimensions.get("window");
const HERO_CARD_WIDTH = width - 44;

const HERO_BANNERS = [
  {
    id: "hero-1",
    title: "Up to 60% OFF",
    subtitle: "On burgers, biryani and bowls",
    caption: "FREE delivery on orders above Rs 149",
    image:
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=900&q=80",
    accent: "#FF5A1F",
  },
  {
    id: "hero-2",
    title: "Late Night Cravings",
    subtitle: "Pizza, wraps and desserts till 2 AM",
    caption: "Extra 20% OFF for premium members",
    image:
      "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=900&q=80",
    accent: "#E11D48",
  },
  {
    id: "hero-3",
    title: "Breakfast in 15 mins",
    subtitle: "Idli, dosa, chai and filter coffee",
    caption: "Freshly made from top-rated kitchens",
    image:
      "https://images.unsplash.com/photo-1482049016688-2d3e1b311543?auto=format&fit=crop&w=900&q=80",
    accent: "#F59E0B",
  },
];

const QUICK_ACTIONS = [
  { id: "qa-1", icon: "flash-outline", title: "Quick", subtitle: "10 mins" },
  { id: "qa-2", icon: "pricetags-outline", title: "Offers", subtitle: "Daily" },
  { id: "qa-3", icon: "star-outline", title: "Top Rated", subtitle: "4.5+" },
  { id: "qa-4", icon: "restaurant-outline", title: "Pure Veg", subtitle: "Fresh" },
];

const FOOD_CATEGORIES = [
  { id: "cat-1", label: "Biryani", title: "Biryani" },
  { id: "cat-2", label: "Pizza", title: "Pizza" },
  { id: "cat-3", label: "Burgers", title: "Burgers" },
  { id: "cat-4", label: "Healthy", title: "Healthy" },
  { id: "cat-5", label: "Shakes", title: "Shakes" },
  { id: "cat-6", label: "Noodles", title: "Noodles" },
  { id: "cat-7", label: "Desserts", title: "Desserts" },
  { id: "cat-8", label: "Wraps", title: "Wraps" },
  { id: "cat-9", label: "Sushi", title: "Sushi" },
  { id: "cat-10", label: "Cafe", title: "Cafe" },
  { id: "cat-11", label: "Thali", title: "Thali" },
  { id: "cat-12", label: "Sandwich", title: "Sandwich" },
];

const CUISINES = [
  "North Indian",
  "South Indian",
  "Chinese",
  "Italian",
  "Arabian",
  "Bakery",
  "Street Food",
  "Healthy",
  "Desserts",
  "Cafe",
];

const FEATURED_RESTAURANTS = [
  {
    id: "rest-1",
    name: "Mehfil Biryani House",
    image:
      "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=900&q=80",
    rating: "4.5",
    time: "18-23 mins",
    cuisine: "Biryani, Kebabs, Mughlai",
    offer: "50% OFF up to Rs 120",
    tag: "Bestseller",
  },
  {
    id: "rest-2",
    name: "Crust & Melt Pizza",
    image:
      "https://images.unsplash.com/photo-1593504049359-74330189a345?auto=format&fit=crop&w=900&q=80",
    rating: "4.4",
    time: "20-25 mins",
    cuisine: "Pizza, Pasta, Garlic Bread",
    offer: "FREE garlic bread combo",
    tag: "Party Special",
  },
  {
    id: "rest-3",
    name: "Cafe Cocoa Corner",
    image:
      "https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=900&q=80",
    rating: "4.7",
    time: "15-20 mins",
    cuisine: "Cafe, Desserts, Coffee",
    offer: "Buy 1 get 1 on cold coffee",
    tag: "Trending",
  },
];

const DEAL_CARDS = [
  {
    id: "deal-1",
    title: "Mega Meal Deal",
    subtitle: "Combo meals starting at Rs 129",
    bg: "#FFF1E8",
    badge: "Hot Deal",
  },
  {
    id: "deal-2",
    title: "Free Delivery Fest",
    subtitle: "Across 140+ restaurants near you",
    bg: "#FFE4E6",
    badge: "Today Only",
  },
  {
    id: "deal-3",
    title: "Healthy Picks",
    subtitle: "Salads, bowls and protein plates",
    bg: "#EAFBF1",
    badge: "Fresh",
  },
];

const DISHES = [
  {
    id: "dish-1",
    name: "Chicken Dum Biryani",
    restaurant: "Mehfil Biryani House",
    price: 229,
    rating: "4.6",
    description: "Long-grain basmati, juicy chicken and mirchi ka salan",
    image:
      "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&w=900&q=80",
    badge: "Most Loved",
  },
  {
    id: "dish-2",
    name: "Cheese Burst Pizza",
    restaurant: "Crust & Melt Pizza",
    price: 319,
    rating: "4.4",
    description: "Loaded mozzarella, roasted veggies and spicy drizzle",
    image:
      "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=900&q=80",
    badge: "New Launch",
  },
  {
    id: "dish-3",
    name: "Peri Peri Burger",
    restaurant: "Smash Stack Burgers",
    price: 189,
    rating: "4.3",
    description: "Crispy patty, peri mayo and seasoned fries",
    image:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=80",
    badge: "Fast Delivery",
  },
  {
    id: "dish-4",
    name: "Chocolate Brownie Shake",
    restaurant: "Cafe Cocoa Corner",
    price: 159,
    rating: "4.8",
    description: "Rich cocoa shake topped with brownie chunks",
    image:
      "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=900&q=80",
    badge: "Sweet Tooth",
  },
  {
    id: "dish-5",
    name: "Masala Dosa Combo",
    restaurant: "Mylapore Tiffin",
    price: 149,
    rating: "4.5",
    description: "Masala dosa with chutneys, sambar and filter coffee",
    image:
      "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=900&q=80",
    badge: "Breakfast",
  },
  {
    id: "dish-6",
    name: "Veg Hakka Noodles",
    restaurant: "Wok Express",
    price: 179,
    rating: "4.2",
    description: "Wok-tossed noodles with crunchy vegetables",
    image:
      "https://images.unsplash.com/photo-1617622141573-4f53694f5b65?auto=format&fit=crop&w=900&q=80",
    badge: "Office Lunch",
  },
];

const CURATED_COLLECTIONS = [
  {
    id: "collection-1",
    title: "Top rated in your area",
    subtitle: "Handpicked kitchens with 4.5+ ratings",
  },
  {
    id: "collection-2",
    title: "Budget meals under Rs 199",
    subtitle: "Meals, combos and snacks that feel worth it",
  },
  {
    id: "collection-3",
    title: "Late night delivery",
    subtitle: "Open now and serving till midnight or later",
  },
];

export default function Home() {
  const router = useRouter();
  const { user } = useAuth();
  const { addToCart } = useCart();
  const [query, setQuery] = useState("");
  const bannerRef = useRef<ScrollView>(null);
  const bannerIndexRef = useRef(0);

  useEffect(() => {
    const timer = setInterval(() => {
      bannerIndexRef.current = (bannerIndexRef.current + 1) % HERO_BANNERS.length;
      bannerRef.current?.scrollTo({
        x: bannerIndexRef.current * HERO_CARD_WIDTH,
        animated: true,
      });
    }, 3200);

    return () => clearInterval(timer);
  }, []);

  const filteredDishes = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    if (!normalizedQuery) {
      return DISHES;
    }

    return DISHES.filter((dish) => {
      return (
        dish.name.toLowerCase().includes(normalizedQuery) ||
        dish.restaurant.toLowerCase().includes(normalizedQuery)
      );
    });
  }, [query]);

  const handleOpenDish = (dish: (typeof DISHES)[number]) => {
    router.push({
      pathname: "/product",
      params: {
        name: dish.name,
        price: `Rs ${dish.price}`,
      },
    });
  };

  const handleAddDish = (dish: (typeof DISHES)[number]) => {
    addToCart({
      id: dish.id,
      name: dish.name,
      price: dish.price,
      emoji: "meal",
    });
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={["top"]}>
      <View style={styles.page}>
        <ScrollView
          style={styles.container}
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.headerCard}>
            <View style={styles.headerTopRow}>
              <View style={styles.locationWrap}>
                <View style={styles.locationIcon}>
                  <Ionicons name="location" size={16} color="#FF5A1F" />
                </View>
                <View>
                  <Text style={styles.deliveryLabel}>Delivering to</Text>
                  <Text style={styles.locationText}>Current Location, Chennai</Text>
                </View>
              </View>

              <Pressable
                style={styles.profileChip}
                onPress={() => router.push("/(tabs)/profile")}
              >
                <Text style={styles.profileInitial}>
                  {user?.name?.[0]?.toUpperCase() ?? "U"}
                </Text>
              </Pressable>
            </View>

            <View style={styles.metaRow}>
              <View>
                <Text style={styles.greeting}>Hungry, {user?.name ?? "Foodie"}?</Text>
                <Text style={styles.subGreeting}>
                  240+ restaurants are live near you right now
                </Text>
              </View>
              <View style={styles.timePill}>
                <Ionicons name="flash" size={13} color="#FF5A1F" />
                <Text style={styles.timePillText}>10 mins</Text>
              </View>
            </View>

            <View style={styles.searchBar}>
              <Ionicons name="search" size={18} color="#6B7280" />
              <TextInput
                value={query}
                onChangeText={setQuery}
                placeholder="Search for biryani, pizza, cakes, coffee..."
                placeholderTextColor="#9CA3AF"
                style={styles.searchInput}
              />
              <MaterialIcons name="tune" size={18} color="#111827" />
            </View>
          </View>

          <View style={styles.quickActionRow}>
            {QUICK_ACTIONS.map((item, index) => (
              <Animated.View
                key={item.id}
                entering={FadeInDown.delay(80 * index)}
                style={styles.quickActionCard}
              >
                <Ionicons name={item.icon as any} size={19} color="#FF5A1F" />
                <Text style={styles.quickActionTitle}>{item.title}</Text>
                <Text style={styles.quickActionSub}>{item.subtitle}</Text>
              </Animated.View>
            ))}
          </View>

          <View style={styles.sectionSpacing}>
            <View style={styles.sectionRow}>
              <Text style={styles.sectionTitle}>Exclusive offers for you</Text>
              <Text style={styles.sectionLink}>See all</Text>
            </View>

            <ScrollView
              ref={bannerRef}
              horizontal
              pagingEnabled
              showsHorizontalScrollIndicator={false}
              decelerationRate="fast"
              snapToInterval={HERO_CARD_WIDTH}
            >
              {HERO_BANNERS.map((banner, index) => (
                <Animated.View
                  key={banner.id}
                  entering={FadeInRight.delay(90 * index)}
                  style={styles.heroCard}
                >
                  <Image source={{ uri: banner.image }} style={styles.heroImage} />
                  <View
                    style={[
                      styles.heroOverlay,
                      { backgroundColor: `${banner.accent}C8` },
                    ]}
                  />
                  <View style={styles.heroContent}>
                    <Text style={styles.heroTitle}>{banner.title}</Text>
                    <Text style={styles.heroSubtitle}>{banner.subtitle}</Text>
                    <View style={styles.heroPill}>
                      <Text style={styles.heroPillText}>{banner.caption}</Text>
                    </View>
                  </View>
                </Animated.View>
              ))}
            </ScrollView>
          </View>

          <View style={styles.sectionSpacing}>
            <View style={styles.sectionRow}>
              <Text style={styles.sectionTitle}>What&apos;s on your mind?</Text>
              <Pressable onPress={() => router.push("/(tabs)/categories")}>
                <Text style={styles.sectionLink}>Browse</Text>
              </Pressable>
            </View>

            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              {FOOD_CATEGORIES.map((category) => (
                <Pressable
                  key={category.id}
                  style={styles.categoryBubble}
                  onPress={() =>
                    setQuery(category.title === "Healthy" ? "salad" : category.title)
                  }
                >
                  <Text style={styles.categoryEmoji}>{category.label}</Text>
                  <Text style={styles.categoryLabel}>{category.title}</Text>
                </Pressable>
              ))}
            </ScrollView>
          </View>

          <View style={styles.sectionSpacing}>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              {CUISINES.map((cuisine) => (
                <View key={cuisine} style={styles.cuisinePill}>
                  <Text style={styles.cuisinePillText}>{cuisine}</Text>
                </View>
              ))}
            </ScrollView>
          </View>

          <View style={styles.dealRow}>
            {DEAL_CARDS.map((deal) => (
              <View key={deal.id} style={[styles.dealCard, { backgroundColor: deal.bg }]}>
                <Text style={styles.dealBadge}>{deal.badge}</Text>
                <Text style={styles.dealTitle}>{deal.title}</Text>
                <Text style={styles.dealSubtitle}>{deal.subtitle}</Text>
              </View>
            ))}
          </View>

          <View style={styles.sectionSpacing}>
            <View style={styles.sectionRow}>
              <Text style={styles.sectionTitle}>Top restaurants to explore</Text>
              <Text style={styles.sectionLink}>View more</Text>
            </View>

            {FEATURED_RESTAURANTS.map((restaurant, index) => (
              <Animated.View
                key={restaurant.id}
                entering={FadeInDown.delay(100 * index)}
                style={styles.restaurantCard}
              >
                <Image source={{ uri: restaurant.image }} style={styles.restaurantImage} />
                <View style={styles.restaurantTag}>
                  <Text style={styles.restaurantTagText}>{restaurant.tag}</Text>
                </View>
                <View style={styles.restaurantBody}>
                  <View style={styles.restaurantHeader}>
                    <Text style={styles.restaurantName}>{restaurant.name}</Text>
                    <View style={styles.ratingChip}>
                      <Ionicons name="star" size={12} color="#fff" />
                      <Text style={styles.ratingText}>{restaurant.rating}</Text>
                    </View>
                  </View>
                  <Text style={styles.restaurantCuisine}>{restaurant.cuisine}</Text>
                  <View style={styles.restaurantFooter}>
                    <Text style={styles.restaurantTime}>{restaurant.time}</Text>
                    <Text style={styles.restaurantOffer}>{restaurant.offer}</Text>
                  </View>
                </View>
              </Animated.View>
            ))}
          </View>

          <View style={styles.sectionSpacing}>
            <View style={styles.sectionRow}>
              <Text style={styles.sectionTitle}>Recommended dishes near you</Text>
              <Text style={styles.sectionLink}>{filteredDishes.length} items</Text>
            </View>

            {filteredDishes.map((dish, index) => (
              <Animated.View
                key={dish.id}
                entering={FadeInDown.delay(80 * index)}
                style={styles.dishCard}
              >
                <Image source={{ uri: dish.image }} style={styles.dishImage} />

                <View style={styles.dishContent}>
                  <View style={styles.dishTopRow}>
                    <Text style={styles.dishBadge}>{dish.badge}</Text>
                    <Text style={styles.dishRating}>* {dish.rating}</Text>
                  </View>

                  <Text style={styles.dishName}>{dish.name}</Text>
                  <Text style={styles.dishRestaurant}>{dish.restaurant}</Text>
                  <Text style={styles.dishDescription}>{dish.description}</Text>

                  <View style={styles.dishBottomRow}>
                    <View>
                      <Text style={styles.dishPrice}>Rs {dish.price}</Text>
                      <Text style={styles.dishEta}>Delivers in 18-24 mins</Text>
                    </View>

                    <View style={styles.dishActions}>
                      <Pressable style={styles.viewButton} onPress={() => handleOpenDish(dish)}>
                        <Text style={styles.viewButtonText}>View</Text>
                      </Pressable>
                      <Pressable style={styles.addButton} onPress={() => handleAddDish(dish)}>
                        <Text style={styles.addButtonText}>ADD</Text>
                      </Pressable>
                    </View>
                  </View>
                </View>
              </Animated.View>
            ))}
          </View>

          <View style={styles.sectionSpacing}>
            <View style={styles.sectionRow}>
              <Text style={styles.sectionTitle}>More to explore</Text>
              <Text style={styles.sectionLink}>Curated</Text>
            </View>

            {CURATED_COLLECTIONS.map((collection) => (
              <View key={collection.id} style={styles.collectionCard}>
                <Text style={styles.collectionTitle}>{collection.title}</Text>
                <Text style={styles.collectionSubtitle}>{collection.subtitle}</Text>
                <Pressable style={styles.collectionButton}>
                  <Text style={styles.collectionButtonText}>Explore now</Text>
                </Pressable>
              </View>
            ))}
          </View>

          <View style={styles.footerCard}>
            <Text style={styles.footerTitle}>Still exploring?</Text>
            <Text style={styles.footerText}>
              Scroll back up to search, browse cuisines, and discover more cards,
              offers and restaurants around your location.
            </Text>
          </View>
        </ScrollView>

        <FloatingCart />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#FFF7F1",
  },
  page: {
    flex: 1,
    backgroundColor: "#FFF7F1",
  },
  container: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 16,
    paddingBottom: 110,
  },
  headerCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 28,
    padding: 18,
    marginTop: 6,
    shadowColor: "#1F2937",
    shadowOpacity: 0.08,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 10 },
    elevation: 6,
  },
  headerTopRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  locationWrap: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  locationIcon: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: "#FFF1E8",
    alignItems: "center",
    justifyContent: "center",
  },
  deliveryLabel: {
    fontSize: 12,
    color: "#6B7280",
    fontWeight: "600",
  },
  locationText: {
    fontSize: 16,
    color: "#111827",
    fontWeight: "800",
  },
  profileChip: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: "#111827",
    alignItems: "center",
    justifyContent: "center",
  },
  profileInitial: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "800",
  },
  metaRow: {
    marginTop: 18,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  greeting: {
    fontSize: 24,
    fontWeight: "900",
    color: "#111827",
  },
  subGreeting: {
    fontSize: 13,
    color: "#6B7280",
    marginTop: 4,
    maxWidth: width * 0.6,
  },
  timePill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    borderRadius: 20,
    backgroundColor: "#FFF4EC",
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  timePillText: {
    color: "#9A3412",
    fontWeight: "800",
  },
  searchBar: {
    marginTop: 18,
    borderRadius: 18,
    backgroundColor: "#F9FAFB",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    paddingHorizontal: 14,
    height: 54,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: "#111827",
  },
  quickActionRow: {
    marginTop: 18,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  quickActionCard: {
    width: "23%",
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    paddingVertical: 14,
    alignItems: "center",
  },
  quickActionTitle: {
    marginTop: 8,
    fontSize: 12,
    fontWeight: "800",
    color: "#111827",
  },
  quickActionSub: {
    marginTop: 2,
    fontSize: 11,
    color: "#6B7280",
  },
  sectionSpacing: {
    marginTop: 24,
  },
  sectionRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 14,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "900",
    color: "#111827",
    maxWidth: "70%",
  },
  sectionLink: {
    fontSize: 13,
    color: "#FF5A1F",
    fontWeight: "800",
  },
  heroCard: {
    width: HERO_CARD_WIDTH,
    height: 188,
    marginRight: 12,
    borderRadius: 28,
    overflow: "hidden",
    justifyContent: "flex-end",
  },
  heroImage: {
    ...StyleSheet.absoluteFillObject,
  },
  heroOverlay: {
    ...StyleSheet.absoluteFillObject,
  },
  heroContent: {
    padding: 18,
  },
  heroTitle: {
    color: "#fff",
    fontSize: 28,
    fontWeight: "900",
  },
  heroSubtitle: {
    color: "#fff",
    fontSize: 15,
    fontWeight: "700",
    marginTop: 4,
  },
  heroPill: {
    alignSelf: "flex-start",
    marginTop: 12,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 16,
    backgroundColor: "rgba(255,255,255,0.18)",
  },
  heroPillText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "700",
  },
  categoryBubble: {
    width: 88,
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    paddingVertical: 14,
    paddingHorizontal: 8,
    alignItems: "center",
    marginRight: 12,
  },
  categoryEmoji: {
    fontSize: 13,
    fontWeight: "800",
    color: "#111827",
    textAlign: "center",
  },
  categoryLabel: {
    marginTop: 8,
    fontSize: 12,
    color: "#1F2937",
    fontWeight: "800",
    textAlign: "center",
  },
  cuisinePill: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 999,
    backgroundColor: "#FFE7D9",
    marginRight: 10,
  },
  cuisinePillText: {
    fontSize: 13,
    fontWeight: "700",
    color: "#9A3412",
  },
  dealRow: {
    marginTop: 24,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  dealCard: {
    width: "31.5%",
    borderRadius: 22,
    padding: 14,
    minHeight: 132,
  },
  dealBadge: {
    fontSize: 11,
    color: "#111827",
    fontWeight: "800",
  },
  dealTitle: {
    marginTop: 10,
    fontSize: 17,
    lineHeight: 22,
    fontWeight: "900",
    color: "#111827",
  },
  dealSubtitle: {
    marginTop: 8,
    fontSize: 12,
    color: "#4B5563",
    lineHeight: 18,
  },
  restaurantCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 26,
    overflow: "hidden",
    marginBottom: 16,
  },
  restaurantImage: {
    width: "100%",
    height: 190,
  },
  restaurantTag: {
    position: "absolute",
    top: 14,
    left: 14,
    backgroundColor: "rgba(17,24,39,0.82)",
    borderRadius: 14,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  restaurantTagText: {
    color: "#fff",
    fontSize: 11,
    fontWeight: "800",
  },
  restaurantBody: {
    padding: 16,
  },
  restaurantHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  restaurantName: {
    flex: 1,
    fontSize: 18,
    fontWeight: "900",
    color: "#111827",
    marginRight: 10,
  },
  ratingChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: "#15803D",
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 5,
  },
  ratingText: {
    color: "#fff",
    fontWeight: "800",
    fontSize: 12,
  },
  restaurantCuisine: {
    marginTop: 8,
    fontSize: 13,
    color: "#6B7280",
  },
  restaurantFooter: {
    marginTop: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  restaurantTime: {
    fontSize: 13,
    fontWeight: "800",
    color: "#111827",
  },
  restaurantOffer: {
    color: "#FF5A1F",
    fontSize: 12,
    fontWeight: "800",
    maxWidth: "55%",
    textAlign: "right",
  },
  dishCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    overflow: "hidden",
    marginBottom: 16,
  },
  dishImage: {
    width: "100%",
    height: 180,
  },
  dishContent: {
    padding: 16,
  },
  dishTopRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  dishBadge: {
    fontSize: 11,
    color: "#FF5A1F",
    fontWeight: "900",
  },
  dishRating: {
    fontSize: 12,
    color: "#15803D",
    fontWeight: "800",
  },
  dishName: {
    marginTop: 8,
    fontSize: 19,
    fontWeight: "900",
    color: "#111827",
  },
  dishRestaurant: {
    marginTop: 4,
    fontSize: 13,
    color: "#374151",
    fontWeight: "700",
  },
  dishDescription: {
    marginTop: 8,
    fontSize: 13,
    color: "#6B7280",
    lineHeight: 18,
  },
  dishBottomRow: {
    marginTop: 16,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  dishPrice: {
    fontSize: 18,
    fontWeight: "900",
    color: "#111827",
  },
  dishEta: {
    marginTop: 3,
    fontSize: 12,
    color: "#6B7280",
  },
  dishActions: {
    flexDirection: "row",
    gap: 8,
  },
  viewButton: {
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: "#FFFFFF",
  },
  viewButtonText: {
    color: "#111827",
    fontWeight: "800",
  },
  addButton: {
    borderRadius: 12,
    paddingHorizontal: 18,
    paddingVertical: 10,
    backgroundColor: "#FF5A1F",
  },
  addButtonText: {
    color: "#fff",
    fontWeight: "900",
  },
  collectionCard: {
    backgroundColor: "#111827",
    borderRadius: 24,
    padding: 18,
    marginBottom: 14,
  },
  collectionTitle: {
    fontSize: 18,
    fontWeight: "900",
    color: "#fff",
  },
  collectionSubtitle: {
    marginTop: 8,
    color: "#D1D5DB",
    lineHeight: 20,
  },
  collectionButton: {
    alignSelf: "flex-start",
    marginTop: 14,
    backgroundColor: "#FF5A1F",
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  collectionButtonText: {
    color: "#fff",
    fontWeight: "800",
  },
  footerCard: {
    marginTop: 8,
    backgroundColor: "#FFE7D9",
    borderRadius: 24,
    padding: 18,
  },
  footerTitle: {
    fontSize: 18,
    fontWeight: "900",
    color: "#9A3412",
  },
  footerText: {
    marginTop: 8,
    fontSize: 13,
    lineHeight: 20,
    color: "#7C2D12",
  },
});
