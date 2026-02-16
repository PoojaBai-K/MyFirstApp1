import { View, Text, StyleSheet } from "react-native";
import { useLocalSearchParams } from "expo-router";

export default function Product() {
  const { name, price } = useLocalSearchParams();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{name}</Text>
      <Text style={styles.price}>{price}</Text>
      <Text style={styles.desc}>
        Delicious food delivered hot & fresh in under 10 minutes 🚀
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FFE6ED", padding: 20 },
  title: { fontSize: 24, fontWeight: "900" },
  price: { fontSize: 18, marginVertical: 10 },
  desc: { fontSize: 14 },
});
