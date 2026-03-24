import { useLocalSearchParams, useRouter } from "expo-router";
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { deliveryTheme } from "../../constants/deliveryTheme";
import { getCountryBySlug, getDishesByCountry } from "../../data/foodExperience";

export default function CountryPage() {
  const router = useRouter();
  const { slug } = useLocalSearchParams();
  const country = getCountryBySlug(slug);
  const items = country ? getDishesByCountry(country.slug) : [];

  if (!country) {
    return (
      <SafeAreaView style={styles.safeArea}><View style={styles.center}><Text style={styles.missing}>Cuisine not found</Text></View></SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea} edges={["top"]}>
      <ScrollView style={styles.container} contentContainerStyle={styles.content}>
        <Pressable style={styles.backButton} onPress={() => router.back()}><Text style={styles.backText}>Back</Text></Pressable>

        <View style={[styles.hero, { backgroundColor: country.color }]}>
          <Text style={[styles.heroCode, { color: country.accent }]}>{country.code}</Text>
          <Text style={styles.heroTitle}>{country.name} food</Text>
          <Text style={styles.heroSubtitle}>{country.tagline}</Text>
          <Image source={{ uri: country.heroImage }} style={styles.heroImage} />
        </View>

        <View style={styles.chipRow}>
          {country.specialties.map((specialty) => (
            <View key={specialty} style={styles.chip}><Text style={styles.chipText}>{specialty}</Text></View>
          ))}
        </View>

        {items.map((dish) => (
          <Pressable key={dish.id} style={styles.card} onPress={() => router.push({ pathname: "/product", params: { name: dish.name, price: `Rs ${dish.price}`, restaurant: dish.restaurant, image: dish.image, rating: dish.rating, badge: dish.badge, eta: dish.eta, description: dish.description } })}>
            <Image source={{ uri: dish.image }} style={styles.cardImage} />
            <View style={styles.cardBody}>
              <Text style={styles.cardBadge}>{dish.badge}</Text>
              <Text style={styles.cardTitle}>{dish.name}</Text>
              <Text style={styles.cardMeta}>{dish.restaurant}</Text>
            </View>
          </Pressable>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: deliveryTheme.colors.blush },
  container: { flex: 1, backgroundColor: deliveryTheme.colors.blush },
  content: { padding: 18, paddingBottom: 120 },
  center: { flex: 1, alignItems: "center", justifyContent: "center" },
  missing: { color: deliveryTheme.colors.text, fontSize: 20, fontWeight: "900" },
  backButton: { marginBottom: 14 },
  backText: { color: deliveryTheme.colors.brand, fontSize: 14, fontWeight: "800" },
  hero: { borderRadius: 30, padding: 18, marginBottom: 18 },
  heroCode: { fontSize: 12, fontWeight: "900" },
  heroTitle: { marginTop: 8, color: deliveryTheme.colors.text, fontSize: 28, fontWeight: "900" },
  heroSubtitle: { marginTop: 8, color: deliveryTheme.colors.textMuted, fontSize: 14, lineHeight: 20 },
  heroImage: { width: "100%", height: 190, borderRadius: 22, marginTop: 14 },
  chipRow: { flexDirection: "row", flexWrap: "wrap", marginBottom: 8 },
  chip: { backgroundColor: "#FFFFFF", borderRadius: 999, paddingHorizontal: 14, paddingVertical: 10, marginRight: 10, marginBottom: 10, borderWidth: 1, borderColor: deliveryTheme.colors.border },
  chipText: { color: deliveryTheme.colors.text, fontSize: 12, fontWeight: "700" },
  card: { backgroundColor: "#FFFFFF", borderRadius: 24, overflow: "hidden", marginBottom: 14, borderWidth: 1, borderColor: deliveryTheme.colors.border },
  cardImage: { width: "100%", height: 180 },
  cardBody: { padding: 16 },
  cardBadge: { color: deliveryTheme.colors.brand, fontSize: 11, fontWeight: "800" },
  cardTitle: { marginTop: 8, color: deliveryTheme.colors.text, fontSize: 18, fontWeight: "900" },
  cardMeta: { marginTop: 6, color: deliveryTheme.colors.textMuted, fontSize: 13 },
});
