import { View, Text, StyleSheet, Dimensions } from "react-native";
import { useEffect } from "react";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  Easing,
  FadeIn,
  FadeInDown,
} from "react-native-reanimated";
import { twiggyTheme } from "@/src/theme/twiggy";

const { width } = Dimensions.get("window");

const floatingIcons = [
  { icon: "pizza-outline", top: 164, left: 40, delay: 0 },
  { icon: "cafe-outline", top: 120, right: 46, delay: 120 },
  { icon: "ice-cream-outline", top: 300, left: 80, delay: 220 },
  { icon: "fast-food-outline", top: 260, right: 70, delay: 320 },
] as const;

export default function Splash() {
  const router = useRouter();
  const progress = useSharedValue(0);
  const logoScale = useSharedValue(0.8);

  useEffect(() => {
    progress.value = withTiming(1, {
      duration: 1600,
      easing: Easing.linear,
    });
    logoScale.value = withRepeat(
      withTiming(1, {
        duration: 880,
        easing: Easing.out(Easing.exp),
      }),
      1,
      false
    );

    const timer = setTimeout(() => {
      router.replace("/login");
    }, 2200);

    return () => clearTimeout(timer);
  }, [logoScale, progress, router]);

  const loaderStyle = useAnimatedStyle(() => ({
    width: progress.value * (width - 64),
  }));

  const logoStyle = useAnimatedStyle(() => ({
    transform: [{ scale: logoScale.value }],
    opacity: logoScale.value,
  }));

  return (
    <View style={styles.container}>
      <View style={styles.textureWrapper}>
        <Text style={styles.textureText}>TWIGGY</Text>
        <Text style={styles.textureText}>TWIGGY</Text>
        <Text style={styles.textureText}>TWIGGY</Text>
      </View>

      {floatingIcons.map((entry) => (
        <Animated.View
          entering={FadeInDown.delay(entry.delay).duration(600)}
          key={`${entry.icon}-${entry.top}`}
          style={[styles.floatBadge, entry]}
        >
          <Ionicons name={entry.icon} size={22} color="#fff" />
        </Animated.View>
      ))}

      <Animated.View entering={FadeIn.duration(500)} style={styles.topNote}>
        <Text style={styles.topCopy}>Food, offers, delivery and motion in one flow</Text>
      </Animated.View>

      <View style={styles.brand}>
        <Animated.View style={[styles.logoWrap, logoStyle]}>
          <View style={styles.logoMark}>
            <Ionicons name="flash" size={24} color="#fff" />
          </View>
          <Text style={styles.title}>Twiggy</Text>
        </Animated.View>
        <Text style={styles.subtitle}>Fresh cravings. Smart delivery. Better flow.</Text>
        <View style={styles.track}>
          <Animated.View style={[styles.bar, loaderStyle]} />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: twiggyTheme.colors.brand },
  textureWrapper: { position: "absolute", top: 88, left: -40 },
  textureText: { fontSize: 96, fontWeight: "900", color: "rgba(255,255,255,0.06)", lineHeight: 100 },
  floatBadge: {
    position: "absolute",
    width: 52,
    height: 52,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(255,255,255,0.16)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.18)",
  },
  topNote: { position: "absolute", top: 68, left: 24, right: 24 },
  topCopy: { color: "rgba(255,255,255,0.78)", fontSize: 13, letterSpacing: 1.2, textTransform: "uppercase" },
  brand: { position: "absolute", left: 32, right: 32, bottom: 104 },
  logoWrap: { flexDirection: "row", alignItems: "center" },
  logoMark: {
    width: 56,
    height: 56,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(255,255,255,0.18)",
    marginRight: 12,
  },
  title: { fontSize: 42, fontWeight: "900", color: "#FFFFFF", letterSpacing: -0.5 },
  subtitle: { marginTop: 8, fontSize: 15, color: "rgba(255,255,255,0.9)" },
  track: { height: 3, width: width - 64, backgroundColor: "rgba(255,255,255,0.25)", marginTop: 22, overflow: "hidden", borderRadius: 999 },
  bar: { height: 3, backgroundColor: "#FFFFFF" },
});
