import { useEffect, useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import Animated, { useAnimatedStyle, useSharedValue, withRepeat, withTiming } from "react-native-reanimated";
import { Ionicons } from "@expo/vector-icons";
import { orderTimeline } from "@/src/data/twiggy";
import { twiggyTheme } from "@/src/theme/twiggy";

export default function TrackingScreen() {
  const router = useRouter();
  const [step, setStep] = useState(2);
  const bikeX = useSharedValue(0);

  useEffect(() => {
    bikeX.value = withRepeat(withTiming(230, { duration: 2600 }), -1, false);
    const timer = setInterval(() => setStep((prev) => (prev < orderTimeline.length - 1 ? prev + 1 : prev)), 2400);
    return () => clearInterval(timer);
  }, [bikeX]);

  const bikeStyle = useAnimatedStyle(() => ({ transform: [{ translateX: bikeX.value }] }));

  return (
    <SafeAreaView style={styles.safeArea} edges={["top"]}>
      <View style={styles.container}>
        <View style={styles.headerRow}>
          <Pressable onPress={() => router.back()}><Ionicons name="arrow-back" size={22} color={twiggyTheme.colors.text} /></Pressable>
          <Text style={styles.title}>Order tracking</Text>
          <View style={{ width: 22 }} />
        </View>
        <View style={styles.mapCard}>
          <View style={styles.routeLine} />
          <Animated.View style={[styles.bikeDot, bikeStyle]} />
          <View style={styles.statusPill}><Text style={styles.statusText}>{step < 2 ? "Preparing" : step < 4 ? "Out for delivery" : "Delivered"}</Text></View>
          <Text style={styles.eta}>Arriving in 8 mins</Text>
        </View>
        <View style={styles.timelineCard}>
          {orderTimeline.map((label, index) => <View key={label} style={styles.timelineRow}><View style={[styles.timelineDot, index <= step && styles.timelineDotActive]} /><Text style={[styles.timelineLabel, index <= step && styles.timelineLabelActive]}>{label}</Text></View>)}
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: twiggyTheme.colors.background },
  container: { flex: 1, backgroundColor: twiggyTheme.colors.background, padding: 16 },
  headerRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 20 },
  title: { fontSize: 24, fontWeight: "800", color: twiggyTheme.colors.text },
  mapCard: { height: 260, borderRadius: 28, backgroundColor: "#EAF2FF", overflow: "hidden", padding: 18, justifyContent: "center" },
  routeLine: { height: 6, backgroundColor: "#C7D7FE", borderRadius: 999, marginHorizontal: 20 },
  bikeDot: { position: "absolute", left: 20, top: "50%", marginTop: -10, width: 20, height: 20, borderRadius: 10, backgroundColor: twiggyTheme.colors.brand },
  statusPill: { position: "absolute", top: 18, left: 18, borderRadius: 999, backgroundColor: "#FFFFFF", paddingHorizontal: 12, paddingVertical: 8 },
  statusText: { color: twiggyTheme.colors.text, fontWeight: "800", fontSize: 12 },
  eta: { position: "absolute", bottom: 18, left: 18, color: twiggyTheme.colors.text, fontWeight: "800", fontSize: 18 },
  timelineCard: { marginTop: 18, backgroundColor: twiggyTheme.colors.surface, borderRadius: 24, padding: 18, borderWidth: 1, borderColor: twiggyTheme.colors.border },
  timelineRow: { flexDirection: "row", alignItems: "center", marginBottom: 14 },
  timelineDot: { width: 14, height: 14, borderRadius: 7, backgroundColor: "#D0D5DD", marginRight: 12 },
  timelineDotActive: { backgroundColor: twiggyTheme.colors.brand },
  timelineLabel: { color: twiggyTheme.colors.textMuted, fontWeight: "600" },
  timelineLabelActive: { color: twiggyTheme.colors.text, fontWeight: "800" },
});
