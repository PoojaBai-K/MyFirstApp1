import { View, Text, StyleSheet, TouchableOpacity } from "react-native";

const PINK = "#FF2F6D";
const BG = "#FFE6EF";

export default function Profile() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>My Profile</Text>

      {["My Orders", "Saved Addresses", "Payments", "Settings", "Logout"].map(
        (item) => (
          <TouchableOpacity key={item} style={styles.item}>
            <Text style={styles.text}>{item}</Text>
          </TouchableOpacity>
        )
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: BG, padding: 16 },
  title: { fontSize: 22, fontWeight: "900", marginBottom: 16 },
  item: {
    backgroundColor: "#fff",
    padding: 14,
    borderRadius: 12,
    marginBottom: 10,
  },
  text: { fontSize: 16, fontWeight: "600", color: PINK },
});
