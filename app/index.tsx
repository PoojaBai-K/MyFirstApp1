import { View, Text, StyleSheet, Dimensions } from "react-native";
import { useEffect } from "react";
import { useRouter } from "expo-router";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  Easing,
} from "react-native-reanimated";

const { width } = Dimensions.get("window");

export default function Splash() {
  const router = useRouter();

  // Loader animation value
  const progress = useSharedValue(0);

  useEffect(() => {
    // Animate loader
    progress.value = withTiming(1, {
      duration: 1100,
      easing: Easing.linear,
    });

    // Navigate after short delay (Swiggy style)
    const timer = setTimeout(() => {
      router.replace("/login");
    }, 1300);

    return () => clearTimeout(timer);
  }, []);

  const loaderStyle = useAnimatedStyle(() => ({
    width: progress.value * (width - 64),
  }));

  return (
    <View style={styles.container}>
      {/* TOP WATERMARK BRAND TEXTURE */}
      <View style={styles.textureWrapper}>
        <Text style={styles.textureText}>FreshMart</Text>
        <Text style={styles.textureText}>FreshMart</Text>
        <Text style={styles.textureText}>FreshMart</Text>
      </View>

      {/* BOTTOM BRAND BLOCK (SWIGGY STYLE) */}
      <View style={styles.brand}>
        <View style={styles.logoRow}>
          <Text style={styles.logoIcon}>🍔</Text>
          <Text style={styles.title}>FreshMart</Text>
        </View>

        <Text style={styles.subtitle}>
          10 minutes to reach your door
        </Text>

        {/* LOADER */}
        <View style={styles.track}>
          <Animated.View style={[styles.bar, loaderStyle]} />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FF2E63", // Swiggy / brand pink
  },

  /* ===== TOP WATERMARK ===== */
  textureWrapper: {
    position: "absolute",
    top: 90,
    left: -40,
  },

  textureText: {
    fontSize: 96,
    fontWeight: "900",
    color: "rgba(255,255,255,0.06)",
    lineHeight: 100,
  },

  /* ===== BOTTOM BRAND ===== */
  brand: {
    position: "absolute",
    left: 32,
    bottom: 110,
  },

  logoRow: {
    flexDirection: "row",
    alignItems: "center",
  },

  logoIcon: {
    fontSize: 28,
    marginRight: 8,
  },

  title: {
    fontSize: 40,
    fontWeight: "900",
    color: "#FFFFFF",
    letterSpacing: -0.5,
  },

  subtitle: {
    marginTop: 8,
    fontSize: 15,
    color: "rgba(255,255,255,0.9)",
  },

  /* ===== LOADER ===== */
  track: {
    height: 2,
    width: width - 64,
    backgroundColor: "rgba(255,255,255,0.25)",
    marginTop: 22,
    overflow: "hidden",
  },

  bar: {
    height: 2,
    backgroundColor: "#FFFFFF",
  },
});
