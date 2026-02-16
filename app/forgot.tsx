import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import { useRouter } from "expo-router";

const COLORS = {
  primary: "#FF2E63",
  lightPink: "#FFE6EE",
  textDark: "#2B2B2B",
  textMuted: "#6B7280",
  border: "#F3D1DA",
};

export default function Forgot() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Reset Password 🔐</Text>
      <Text style={styles.sub}>We’ll send you a reset link</Text>

      <TextInput placeholder="Enter your email" style={styles.input} />

      <TouchableOpacity style={styles.button}>
        <Text style={styles.btnText}>Send Reset Link</Text>
      </TouchableOpacity>

      <Text style={styles.link} onPress={() => router.back()}>
        Back to Login
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.lightPink,
    padding: 24,
    justifyContent: "center",
  },
  heading: {
    fontSize: 26,
    fontWeight: "800",
    color: COLORS.textDark,
  },
  sub: {
    marginBottom: 22,
    marginTop: 6,
    color: COLORS.textMuted,
  },
  input: {
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 16,
    borderRadius: 14,
    marginBottom: 16,
  },
  button: {
    backgroundColor: COLORS.primary,
    padding: 18,
    borderRadius: 16,
  },
  btnText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "700",
  },
  link: {
    textAlign: "center",
    marginTop: 22,
    color: COLORS.primary,
    fontWeight: "600",
  },
});
