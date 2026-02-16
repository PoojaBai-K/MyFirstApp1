import { View, Text, StyleSheet, ScrollView } from "react-native";

const ALL_CATEGORIES = [
  { name: "Fruits & Vegetables", icon: "🥕" },
  { name: "Dairy & Breakfast", icon: "🥛" },
  { name: "Snacks & Munchies", icon: "🍿" },
  { name: "Beverages", icon: "🥤" },
  { name: "Personal Care", icon: "🧴" },
  { name: "Household", icon: "🧹" },
  { name: "Electronics", icon: "🎧" },
  { name: "Fashion", icon: "👕" },
];

export default function Categories() {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>All Categories</Text>

      <View style={styles.grid}>
        {ALL_CATEGORIES.map((item) => (
          <View key={item.name} style={styles.card}>
            <Text style={styles.icon}>{item.icon}</Text>
            <Text style={styles.text}>{item.name}</Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F4DFFF",
    padding: 16,
  },
  title: {
    fontSize: 22,
    fontWeight: "900",
    marginBottom: 16,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
  },
  card: {
    width: "50%",
    padding: 16,
    alignItems: "center",
  },
  icon: {
    fontSize: 36,
  },
  text: {
    marginTop: 8,
    fontSize: 14,
    fontWeight: "600",
    textAlign: "center",
  },
});
