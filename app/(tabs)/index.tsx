import React, { useState, useEffect, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  TextInput,
} from "react-native";

import { useRouter } from "expo-router";
import Animated, { FadeInUp } from "react-native-reanimated";

/* =======================
   LOCAL BANNERS
======================= */
import Banner1 from "../../assets/banners/banner1.jpg";
import Banner2 from "../../assets/banners/banner2.jpg";

const BANNERS = [Banner1, Banner2];

/* =======================
   CUISINES (TOP PILLS)
======================= */
const CUISINES = [
  "Biryani",
  "Pizza",
  "Burgers",
  "Desserts",
  "Cafe",
  "Chinese",
  "Italian",
];

/* =======================
   FOOD DATA
======================= */
const FOODS = [
  { id: "1", name: "Chicken Biryani", price: "₹199" },
  { id: "2", name: "Paneer Tikka", price: "₹179" },
  { id: "3", name: "Pizza Combo", price: "₹249" },
  { id: "4", name: "Gulab Jamun", price: "₹99" },
  { id: "5", name: "Veg Burger", price: "₹129" },
  { id: "6", name: "French Fries", price: "₹89" },
];

/* =======================
   CATEGORY GRID (REAL PHOTOS)
======================= */
const CATEGORY_GRID = [
  {
    id: "c1",
    title: "Biryani",
    image:
      "https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a",
  },
  {
    id: "c2",
    title: "Pizza",
    image:
      "https://images.unsplash.com/photo-1548365328-9bdb8c4d77e4",
  },
  {
    id: "c3",
    title: "Desserts",
    image:
      "https://images.unsplash.com/photo-1551024601-bec78aea704b",
  },
  {
    id: "c4",
    title: "Chinese",
    image:
      "https://images.unsplash.com/photo-1585032226651-759b368d7246",
  },
];

export default function Home() {
  const router = useRouter();
  const [query, setQuery] = useState("");

  const filteredFoods = FOODS.filter((item) =>
    item.name.toLowerCase().includes(query.toLowerCase())
  );

  /* =======================
     AUTO SLIDING BANNERS
  ======================= */
  const bannerRef = useRef<ScrollView>(null);
  let index = 0;

  useEffect(() => {
    const timer = setInterval(() => {
      index = (index + 1) % BANNERS.length;
      bannerRef.current?.scrollTo({ x: index * 292, animated: true });
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* ================= HEADER ================= */}
      <View style={styles.header}>
        <View>
          <Text style={styles.time}>⚡ 9 minutes</Text>
          <Text style={styles.location}>Perungudi, Chennai</Text>
        </View>

        <TouchableOpacity onPress={() => router.push("/(tabs)/profile")}>
          <View style={styles.profile}>
            <Text style={{ fontSize: 18 }}>👤</Text>
          </View>
        </TouchableOpacity>
      </View>

      {/* ================= SEARCH ================= */}
      <View style={styles.searchBox}>
        <TextInput
          placeholder="Search biryani, pizza, desserts..."
          value={query}
          onChangeText={setQuery}
          style={styles.search}
        />
      </View>

      {/* ================= CUISINE PILLS ================= */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {CUISINES.map((item) => (
          <TouchableOpacity
            key={item}
            style={styles.cuisine}
            onPress={() =>
              router.push({ pathname: "/categories", params: { type: item } })
            }
          >
            <Text style={styles.cuisineText}>{item}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* ================= BANNERS ================= */}
      <ScrollView
        ref={bannerRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        style={{ marginVertical: 12 }}
      >
        {BANNERS.map((img, i) => (
          <Image key={i} source={img} style={styles.banner} />
        ))}
      </ScrollView>

      {/* ================= OFFER ================= */}
      <Animated.View entering={FadeInUp.delay(200)} style={styles.offer}>
        <Text style={styles.offerTitle}>🔥 FLAT 50% OFF</Text>
        <Text style={styles.offerSub}>On your first food order</Text>
      </Animated.View>

      {/* ================= POPULAR ================= */}
      <View style={styles.sectionRow}>
        <Text style={styles.section}>Popular Near You</Text>
        <TouchableOpacity onPress={() => router.push("/categories")}>
          <Text style={styles.viewAll}>View all</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.grid}>
        {filteredFoods.map((item) => (
          <Animated.View
            key={item.id}
            entering={FadeInUp.delay(300)}
            style={styles.card}
          >
            <Text style={styles.food}>{item.name}</Text>
            <Text style={styles.price}>{item.price}</Text>

            <TouchableOpacity
              style={styles.btn}
              onPress={() =>
                router.push({ pathname: "/product", params: item })
              }
            >
              <Text style={styles.btnText}>VIEW</Text>
            </TouchableOpacity>
          </Animated.View>
        ))}
      </View>

      {/* ================= CATEGORY GRID ================= */}
      <Text style={styles.section}>Explore Categories</Text>

      <View style={styles.categoryGrid}>
        {CATEGORY_GRID.map((cat) => (
          <TouchableOpacity
            key={cat.id}
            style={styles.categoryCard}
            onPress={() =>
              router.push({ pathname: "/categories", params: { type: cat.title } })
            }
          >
            <Image source={{ uri: cat.image }} style={styles.categoryImage} />
            <Text style={styles.categoryText}>{cat.title}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={{ height: 80 }} />
    </ScrollView>
  );
}

/* =======================
   STYLES – PINK THEME
======================= */
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FFE6ED", padding: 12 },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },

  time: { fontSize: 18, fontWeight: "900" },
  location: { fontSize: 12, color: "#374151" },

  profile: { backgroundColor: "#fff", padding: 8, borderRadius: 20 },

  searchBox: {
    backgroundColor: "#fff",
    borderRadius: 14,
    paddingHorizontal: 12,
    marginBottom: 12,
  },

  search: { height: 42, fontSize: 14 },

  cuisine: {
    backgroundColor: "#FF2F68",
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
    marginRight: 8,
  },

  cuisineText: { color: "#fff", fontWeight: "700", fontSize: 12 },

  banner: {
    width: 280,
    height: 140,
    borderRadius: 18,
    marginRight: 12,
  },

  offer: {
    backgroundColor: "#FF2F68",
    padding: 14,
    borderRadius: 18,
    marginVertical: 16,
  },

  offerTitle: { color: "#fff", fontSize: 18, fontWeight: "900" },
  offerSub: { color: "#fff" },

  sectionRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },

  section: { fontSize: 18, fontWeight: "900" },
  viewAll: { color: "#FF2F68", fontWeight: "700" },

  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },

  card: {
    width: "48%",
    backgroundColor: "#fff",
    borderRadius: 18,
    padding: 12,
    marginBottom: 12,
  },

  food: { fontWeight: "800" },
  price: { marginVertical: 6 },

  btn: {
    backgroundColor: "#FF2F68",
    paddingVertical: 6,
    borderRadius: 10,
  },

  btnText: { color: "#fff", textAlign: "center", fontWeight: "800" },

  categoryGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginTop: 10,
  },

  categoryCard: {
    width: "48%",
    backgroundColor: "#fff",
    borderRadius: 18,
    marginBottom: 12,
    overflow: "hidden",
  },

  categoryImage: { width: "100%", height: 110 },
  categoryText: {
    padding: 10,
    fontWeight: "800",
    textAlign: "center",
  },
});
