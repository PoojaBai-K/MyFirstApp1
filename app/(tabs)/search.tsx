import { useMemo, useState } from "react";
import { Image, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { allMenuItems, restaurants, searchSuggestions } from "@/src/data/twiggy";
import { twiggyTheme } from "@/src/theme/twiggy";
import { formatCurrency } from "@/src/utils/currency";

export default function SearchScreen() {
  const router = useRouter();
  const [query, setQuery] = useState("");

  const results = useMemo(() => {
    const value = query.trim().toLowerCase();
    if (!value) {
      return allMenuItems;
    }

    return allMenuItems.filter(
      (item) =>
        item.name.toLowerCase().includes(value) ||
        item.restaurantName.toLowerCase().includes(value) ||
        item.description.toLowerCase().includes(value)
    );
  }, [query]);

  return (
    <SafeAreaView style={styles.safeArea} edges={["top"]}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Search what you crave</Text>
        <Text style={styles.subtitle}>Instant mock results with dish and restaurant matching.</Text>

        <View style={styles.searchBar}>
          <Ionicons name="search" size={18} color={twiggyTheme.colors.textMuted} />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Search pizza, biryani, bowls..."
            placeholderTextColor={twiggyTheme.colors.textMuted}
            style={styles.searchInput}
          />
        </View>

        {!query ? (
          <View style={styles.suggestionWrap}>
            {searchSuggestions.map((item) => (
              <Pressable key={item} style={styles.suggestionPill} onPress={() => setQuery(item)}>
                <Text style={styles.suggestionText}>{item}</Text>
              </Pressable>
            ))}
          </View>
        ) : null}

        <Text style={styles.sectionTitle}>Restaurants</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.restaurantRow}>
          {restaurants.map((restaurant) => (
            <Pressable key={restaurant.id} style={styles.restaurantCard} onPress={() => router.push(`/restaurant/${restaurant.id}`)}>
              <Image source={{ uri: restaurant.image }} style={styles.restaurantImage} />
              <Text numberOfLines={1} style={styles.restaurantName}>{restaurant.name}</Text>
            </Pressable>
          ))}
        </ScrollView>

        <Text style={styles.sectionTitle}>Results</Text>
        {results.map((item) => (
          <Pressable key={item.id} style={styles.resultCard} onPress={() => router.push({ pathname: "/product", params: { itemId: item.id } })}>
            <Image source={{ uri: item.image }} style={styles.resultImage} />
            <View style={styles.resultBody}>
              <Text style={styles.resultRestaurant}>{item.restaurantName}</Text>
              <Text style={styles.resultName}>{item.name}</Text>
              <Text numberOfLines={2} style={styles.resultDesc}>{item.description}</Text>
            </View>
            <Text style={styles.resultPrice}>{formatCurrency(item.price)}</Text>
          </Pressable>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: twiggyTheme.colors.background },
  container: { flex: 1, backgroundColor: twiggyTheme.colors.background, padding: 16 },
  title: { fontSize: 28, fontWeight: "800", color: twiggyTheme.colors.text },
  subtitle: { fontSize: 14, color: twiggyTheme.colors.textMuted, marginTop: 8, marginBottom: 18 },
  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: twiggyTheme.colors.surface,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: twiggyTheme.colors.border,
    paddingHorizontal: 14,
  },
  searchInput: { flex: 1, height: 50, marginLeft: 10, color: twiggyTheme.colors.text },
  suggestionWrap: { flexDirection: "row", flexWrap: "wrap", marginTop: 16 },
  suggestionPill: {
    backgroundColor: twiggyTheme.colors.brandSoft,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 999,
    marginRight: 10,
    marginBottom: 10,
  },
  suggestionText: { color: twiggyTheme.colors.brandDeep, fontWeight: "700" },
  sectionTitle: { fontSize: 20, fontWeight: "800", color: twiggyTheme.colors.text, marginTop: 24, marginBottom: 14 },
  restaurantRow: { paddingBottom: 6 },
  restaurantCard: { width: 132, marginRight: 12 },
  restaurantImage: { width: 132, height: 132, borderRadius: 24 },
  restaurantName: { marginTop: 10, fontSize: 14, fontWeight: "700", color: twiggyTheme.colors.text },
  resultCard: {
    backgroundColor: twiggyTheme.colors.surface,
    borderRadius: 22,
    padding: 12,
    borderWidth: 1,
    borderColor: twiggyTheme.colors.border,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  resultImage: { width: 78, height: 78, borderRadius: 18 },
  resultBody: { flex: 1, marginHorizontal: 12 },
  resultRestaurant: { fontSize: 11, fontWeight: "800", color: twiggyTheme.colors.brandDeep, textTransform: "uppercase" },
  resultName: { color: twiggyTheme.colors.text, fontSize: 15, fontWeight: "800", marginTop: 4 },
  resultDesc: { marginTop: 4, color: twiggyTheme.colors.textMuted, fontSize: 12, lineHeight: 17 },
  resultPrice: { color: twiggyTheme.colors.text, fontWeight: "800" },
});
