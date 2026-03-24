import { useMemo, useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import Animated, { FadeInDown, useAnimatedStyle, useSharedValue, withTiming } from "react-native-reanimated";
import { twiggyTheme, cardShadow } from "@/src/theme/twiggy";

function FloatingField({ label, value, onChangeText, keyboardType, secureTextEntry, icon }: { label: string; value: string; onChangeText: (value: string) => void; keyboardType?: "default" | "email-address" | "phone-pad" | "number-pad"; secureTextEntry?: boolean; icon: keyof typeof Ionicons.glyphMap; }) {
  const [focused, setFocused] = useState(false);
  const focusValue = useSharedValue(value ? 1 : 0);

  const labelStyle = useAnimatedStyle(() => ({
    top: withTiming(focusValue.value ? 9 : 18, { duration: 180 }),
    transform: [{ translateY: withTiming(focusValue.value ? -2 : 0, { duration: 180 }) }],
  }));

  return (
    <View style={styles.fieldWrap}>
      <Ionicons name={icon} size={18} color={focused ? twiggyTheme.colors.brand : twiggyTheme.colors.textMuted} style={styles.fieldIcon} />
      <Animated.Text style={[styles.floatingLabel, labelStyle]}>{label}</Animated.Text>
      <TextInput
        value={value}
        onChangeText={(next) => {
          focusValue.value = withTiming(next || focused ? 1 : 0, { duration: 180 });
          onChangeText(next);
        }}
        onFocus={() => {
          setFocused(true);
          focusValue.value = withTiming(1, { duration: 180 });
        }}
        onBlur={() => {
          setFocused(false);
          focusValue.value = withTiming(value ? 1 : 0, { duration: 180 });
        }}
        keyboardType={keyboardType}
        secureTextEntry={secureTextEntry}
        style={[styles.input, focused && styles.inputFocused]}
      />
    </View>
  );
}

export default function Login() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [otp, setOtp] = useState("");

  const isEnabled = useMemo(() => name.trim().length >= 2 && contact.trim().length >= 8 && otp.trim().length >= 4, [contact, name, otp]);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.hero}>
        <Text style={styles.kicker}>Twiggy access</Text>
        <Text style={styles.heading}>Log in with name, phone or email and verify with OTP.</Text>
        <Text style={styles.sub}>Smooth animated inputs, fake verification for now, real flow later.</Text>
      </View>

      <Animated.View entering={FadeInDown.delay(100)} style={styles.card}>
        <Text style={styles.sectionTitle}>Continue to delivery</Text>
        <Text style={styles.sectionCopy}>Use any mock details here. The UI stays clean and backend-free for now.</Text>
        <FloatingField label="Name" value={name} onChangeText={setName} icon="restaurant-outline" />
        <FloatingField label="Phone number or email" value={contact} onChangeText={setContact} keyboardType="email-address" icon="call-outline" />
        <FloatingField label="OTP verification" value={otp} onChangeText={setOtp} keyboardType="number-pad" secureTextEntry icon="shield-checkmark-outline" />
        <Pressable style={({ pressed }) => [styles.button, !isEnabled && styles.buttonDisabled, pressed && isEnabled && styles.buttonPressed]} onPress={() => isEnabled && router.replace("/location")} disabled={!isEnabled}>
          <Text style={styles.btnText}>Submit</Text>
        </Pressable>
        <View style={styles.metaRow}>
          <Text style={styles.metaPill}>OTP mock</Text>
          <Text style={styles.metaPill}>Floating labels</Text>
          <Text style={styles.metaPill}>Smooth focus</Text>
        </View>
      </Animated.View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: twiggyTheme.colors.background },
  content: { padding: 24, paddingTop: 88, paddingBottom: 40 },
  hero: { marginBottom: 24 },
  kicker: { color: twiggyTheme.colors.brandDeep, fontSize: 12, fontWeight: "800", letterSpacing: 1.2, textTransform: "uppercase", marginBottom: 12 },
  heading: { fontSize: 30, fontWeight: "800", color: twiggyTheme.colors.text, lineHeight: 38 },
  sub: { marginTop: 10, color: twiggyTheme.colors.textMuted, fontSize: 15, lineHeight: 22 },
  card: { backgroundColor: twiggyTheme.colors.surface, borderRadius: 28, padding: 22, borderWidth: 1, borderColor: twiggyTheme.colors.border, ...cardShadow },
  sectionTitle: { fontSize: 22, fontWeight: "800", color: twiggyTheme.colors.text },
  sectionCopy: { marginTop: 8, marginBottom: 18, color: twiggyTheme.colors.textMuted, lineHeight: 20 },
  fieldWrap: { position: "relative", marginBottom: 14 },
  fieldIcon: { position: "absolute", left: 16, top: 18, zIndex: 2 },
  floatingLabel: { position: "absolute", left: 46, zIndex: 2, color: twiggyTheme.colors.textMuted, fontSize: 12, fontWeight: "700" },
  input: { backgroundColor: twiggyTheme.colors.surfaceMuted, borderWidth: 1, borderColor: twiggyTheme.colors.border, paddingTop: 26, paddingBottom: 12, paddingHorizontal: 46, borderRadius: 18, color: twiggyTheme.colors.text },
  inputFocused: { borderColor: twiggyTheme.colors.brand, backgroundColor: "#FFF8F2" },
  button: { backgroundColor: twiggyTheme.colors.brand, padding: 18, borderRadius: 18, marginTop: 10 },
  buttonDisabled: { opacity: 0.45 },
  buttonPressed: { transform: [{ scale: 0.98 }] },
  btnText: { color: "#fff", textAlign: "center", fontWeight: "700", fontSize: 16 },
  metaRow: { flexDirection: "row", flexWrap: "wrap", marginTop: 16 },
  metaPill: { backgroundColor: twiggyTheme.colors.brandSoft, color: twiggyTheme.colors.brandDeep, paddingHorizontal: 12, paddingVertical: 8, borderRadius: 999, marginRight: 10, marginBottom: 10, fontWeight: "700", fontSize: 12 },
});
