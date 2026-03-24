import { useEffect, useState } from "react";
import { Pressable, StyleSheet, Text, View, TextInput } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import Animated, { useAnimatedStyle, useSharedValue, withRepeat, withTiming } from "react-native-reanimated";
import { Ionicons } from "@expo/vector-icons";
import { twiggyTheme } from "@/src/theme/twiggy";

export default function AddressScreen() {
  const router = useRouter();
  const pulse = useSharedValue(1);
  const [address, setAddress] = useState("12, Lake View Road, Perungudi, Chennai");

  useEffect(() => {
    pulse.value = withRepeat(withTiming(1.18, { duration: 900 }), -1, true);
  }, [pulse]);

  const pulseStyle = useAnimatedStyle(() => ({ transform: [{ scale: pulse.value }], opacity: 2 - pulse.value }));

  return (
    <SafeAreaView style={styles.safeArea} edges={["top"]}>
      <View style={styles.container}>
        <View style={styles.headerRow}>
          <Pressable onPress={() => router.back()}><Ionicons name="arrow-back" size={22} color={twiggyTheme.colors.text} /></Pressable>
          <Text style={styles.title}>Address</Text>
          <View style={{ width: 22 }} />
        </View>
        <View style={styles.mapCard}>
          <Animated.View style={[styles.mapPulse, pulseStyle]} />
          <View style={styles.routeLine} />
          <View style={styles.mapPin} />
          <Text style={styles.mapLabel}>Delivery zone preview</Text>
        </View>
        <View style={styles.addressCard}>
          <Text style={styles.addressTitle}>Address details</Text>
          <TextInput value={address} onChangeText={setAddress} style={styles.addressInput} />
          <Text style={styles.addressHint}>Leave at the door • Ring once</Text>
          <Pressable style={styles.gpsButton}><Text style={styles.gpsText}>Use GPS current location</Text></Pressable>
        </View>
        <Pressable style={styles.primaryButton} onPress={() => router.push("/tracking")}><Text style={styles.primaryText}>Confirm and track order</Text></Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: twiggyTheme.colors.background },
  container: { flex: 1, backgroundColor: twiggyTheme.colors.background, padding: 16 },
  headerRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 20 },
  title: { fontSize: 24, fontWeight: "800", color: twiggyTheme.colors.text },
  mapCard: { height: 280, borderRadius: 28, backgroundColor: "#D9F1E6", overflow: "hidden", alignItems: "center", justifyContent: "center" },
  mapPulse: { width: 110, height: 110, borderRadius: 55, backgroundColor: "rgba(249, 115, 22, 0.16)", position: "absolute" },
  routeLine: { position: "absolute", width: 180, height: 4, borderRadius: 999, backgroundColor: "rgba(16,24,40,0.12)" },
  mapPin: { width: 20, height: 20, borderRadius: 10, backgroundColor: twiggyTheme.colors.brand },
  mapLabel: { position: "absolute", bottom: 18, left: 18, color: twiggyTheme.colors.text, fontWeight: "700" },
  addressCard: { marginTop: 18, backgroundColor: twiggyTheme.colors.surface, borderRadius: 24, padding: 18, borderWidth: 1, borderColor: twiggyTheme.colors.border },
  addressTitle: { color: twiggyTheme.colors.text, fontSize: 18, fontWeight: "800" },
  addressInput: { marginTop: 10, borderRadius: 16, backgroundColor: twiggyTheme.colors.surfaceMuted, paddingHorizontal: 14, paddingVertical: 14, color: twiggyTheme.colors.text },
  addressHint: { marginTop: 12, color: twiggyTheme.colors.brandDeep, fontWeight: "700" },
  gpsButton: { marginTop: 14, alignSelf: "flex-start", backgroundColor: twiggyTheme.colors.brandSoft, borderRadius: 14, paddingHorizontal: 14, paddingVertical: 10 },
  gpsText: { color: twiggyTheme.colors.brandDeep, fontWeight: "800" },
  primaryButton: { marginTop: 22, backgroundColor: twiggyTheme.colors.dark, borderRadius: 20, padding: 18, alignItems: "center" },
  primaryText: { color: "#fff", fontWeight: "800", fontSize: 16 },
});
