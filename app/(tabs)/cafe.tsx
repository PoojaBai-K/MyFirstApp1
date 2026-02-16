import { View, Text, StyleSheet } from "react-native";

export default function Cafe() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Cafe ☕</Text>
      <Text style={styles.text}>Coffee • Desserts • Snacks</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFE4EC",
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontSize: 22,
    fontWeight: "900",
  },
  text: {
    marginTop: 8,
    color: "#6B7280",
  },
});
