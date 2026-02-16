import { View, Text, StyleSheet, TouchableOpacity, Alert } from "react-native";
import { useRouter } from "expo-router";
import * as Location from "expo-location";

export default function LocationScreen() {
  const router = useRouter();

  const requestLocation = async () => {
    const { status } = await Location.requestForegroundPermissionsAsync();

    if (status !== "granted") {
      Alert.alert(
        "Location Required",
        "Please enable location to continue"
      );
      return;
    }

    // Location granted → go to Home
    router.replace("/(tabs)");
  };

  return (
    <View style={styles.container}>
      {/* ICON */}
      <Text style={styles.icon}>📍</Text>

      {/* TEXT */}
      <Text style={styles.title}>Your device location is off</Text>
      <Text style={styles.sub}>
        Enabling location helps us reach you quickly with accurate delivery
      </Text>

      {/* BUTTONS */}
      <View style={styles.card}>
        <TouchableOpacity style={styles.primaryBtn} onPress={requestLocation}>
          <Text style={styles.primaryText}>Use my Current Location</Text>
          <Text style={styles.enable}>Enable</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.secondaryBtn}>
          <Text style={styles.secondaryText}>
            Request address from friend
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F9FAFB",
    justifyContent: "center",
    padding: 24,
  },

  icon: {
    fontSize: 60,
    textAlign: "center",
    marginBottom: 20,
  },

  title: {
    fontSize: 22,
    fontWeight: "800",
    textAlign: "center",
    color: "#111827",
  },

  sub: {
    textAlign: "center",
    marginTop: 8,
    color: "#6B7280",
    fontSize: 14,
  },

  card: {
    marginTop: 30,
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 16,
    elevation: 3,
  },

  primaryBtn: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#FFE4EA",
    padding: 14,
    borderRadius: 14,
  },

  primaryText: {
    fontSize: 15,
    fontWeight: "700",
    color: "#111827",
  },

  enable: {
    backgroundColor: "#FF2E63",
    color: "#FFFFFF",
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 10,
    fontWeight: "700",
  },

  secondaryBtn: {
    padding: 14,
    marginTop: 10,
  },

  secondaryText: {
    fontSize: 15,
    color: "#16A34A",
    fontWeight: "600",
  },
});
