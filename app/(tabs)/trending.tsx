import { View, Text, StyleSheet } from "react-native";

export default function Trending() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Trending 🔥</Text>
      <Text style={styles.text}>Popular food & offers</Text>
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
