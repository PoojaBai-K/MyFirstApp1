import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";
import { useState } from "react";
import { useRouter } from "expo-router";

const COLORS = {
  primary: "#FF2E63",
  lightPink: "#FFE6EE",
  textDark: "#2B2B2B",
  textMuted: "#6B7280",
  border: "#F3D1DA",
};

export default function Login() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    if (email === "test@123.com" && password === "123456") {
      router.replace("/location");

    } else {
      Alert.alert("Login Failed", "Invalid email or password");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Welcome Back 👋</Text>
      <Text style={styles.sub}>Login to continue shopping</Text>

      <TextInput
        placeholder="Email"
        placeholderTextColor={COLORS.textMuted}
        value={email}
        onChangeText={setEmail}
        style={styles.input}
      />

      <TextInput
        placeholder="Password"
        placeholderTextColor={COLORS.textMuted}
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        style={styles.input}
      />

      <TouchableOpacity style={styles.button} onPress={handleLogin}>
        <Text style={styles.btnText}>Login</Text>
      </TouchableOpacity>

      <Text style={styles.link} onPress={() => router.push("/forgot")}>
        Forgot Password?
      </Text>

      <Text style={styles.link} onPress={() => router.push("/signup")}>
        New user? Create account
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
    fontSize: 28,
    fontWeight: "800",
    color: COLORS.textDark,
  },
  sub: {
    marginTop: 6,
    marginBottom: 24,
    color: COLORS.textMuted,
  },
  input: {
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 16,
    borderRadius: 14,
    marginBottom: 14,
  },
  button: {
    backgroundColor: COLORS.primary,
    padding: 18,
    borderRadius: 16,
    marginTop: 10,
  },
  btnText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "700",
    fontSize: 16,
  },
  link: {
    textAlign: "center",
    marginTop: 18,
    color: COLORS.primary,
    fontWeight: "600",
  },
});
