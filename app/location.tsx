import { View, Text, StyleSheet, Pressable, Alert } from "react-native";
import { useRouter } from "expo-router";
import * as Location from "expo-location";
import { twiggyTheme, cardShadow } from "@/src/theme/twiggy";

export default function LocationScreen() {
  const router = useRouter();

  const requestLocation = async () => {
    const { status } = await Location.requestForegroundPermissionsAsync();

    if (status !== "granted") {
      Alert.alert("Location Required", "Please enable location to continue");
      return;
    }

    router.replace("/(tabs)");
  };

  return (
    <View style={styles.container}>
      <View style={styles.pinWrap}>
        <Text style={styles.icon}>+</Text>
      </View>
      <Text style={styles.sub}>
        Location unlocks faster ETAs, better restaurant discovery and cleaner delivery estimates.
      </Text>
      <Text style={styles.title}>Enable precise delivery for Twiggy</Text>

      <View style={styles.card}>
        <Pressable style={styles.primaryBtn} onPress={requestLocation}>
          <Text style={styles.primaryText}>Use my Current Location</Text>
          <Text style={styles.enable}>Enable</Text>
        </Pressable>

        <Pressable style={styles.secondaryBtn} onPress={() => router.replace("/(tabs)")}>
          <Text style={styles.secondaryText}>Enter address manually instead</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: twiggyTheme.colors.background,
    justifyContent: "center",
    padding: 24,
  },
  pinWrap: {
    width: 94,
    height: 94,
    borderRadius: 32,
    alignSelf: "center",
    marginBottom: 24,
    backgroundColor: twiggyTheme.colors.brandSoft,
    alignItems: "center",
    justifyContent: "center",
  },
  icon: {
    fontSize: 48,
    color: twiggyTheme.colors.brand,
    fontWeight: "300",
  },
  title: {
    fontSize: 28,
    fontWeight: "800",
    textAlign: "center",
    color: twiggyTheme.colors.text,
    marginTop: 8,
  },
  sub: {
    textAlign: "center",
    color: twiggyTheme.colors.textMuted,
    fontSize: 15,
    lineHeight: 22,
  },
  card: {
    marginTop: 30,
    backgroundColor: twiggyTheme.colors.surface,
    borderRadius: 24,
    padding: 18,
    borderWidth: 1,
    borderColor: twiggyTheme.colors.border,
    ...cardShadow,
  },
  primaryBtn: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: twiggyTheme.colors.brandSoft,
    padding: 14,
    borderRadius: 18,
  },
  primaryText: {
    fontSize: 15,
    fontWeight: "700",
    color: twiggyTheme.colors.text,
  },
  enable: {
    backgroundColor: twiggyTheme.colors.brand,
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
    color: twiggyTheme.colors.success,
    fontWeight: "600",
    textAlign: "center",
  },
});
