import { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Switch, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { profileSections } from "@/src/data/twiggy";
import { twiggyTheme } from "@/src/theme/twiggy";

export default function ProfileScreen() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <SafeAreaView style={styles.safeArea} edges={["top"]}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <View style={styles.heroCard}>
          <Text style={styles.name}>Aarav Sharma</Text>
          <Text style={styles.email}>aarav@twiggy.app</Text>
          <View style={styles.statsRow}>
            <View style={styles.statPill}><Text style={styles.statValue}>28</Text><Text style={styles.statLabel}>Orders</Text></View>
            <View style={styles.statPill}><Text style={styles.statValue}>11</Text><Text style={styles.statLabel}>Favorites</Text></View>
            <View style={styles.statPill}><Text style={styles.statValue}>4.8</Text><Text style={styles.statLabel}>Avg rating</Text></View>
          </View>
        </View>

        <View style={styles.toggleCard}>
          <View>
            <Text style={styles.toggleTitle}>Dark mode</Text>
            <Text style={styles.toggleCopy}>UI ready state for future theming.</Text>
          </View>
          <Switch value={darkMode} onValueChange={setDarkMode} trackColor={{ true: twiggyTheme.colors.brand, false: "#CBD5E1" }} />
        </View>

        <View style={styles.sectionCard}>
          {profileSections.map((item) => (
            <Pressable key={item} style={styles.rowItem}>
              <Text style={styles.rowText}>{item}</Text>
              <Ionicons name="chevron-forward" size={18} color={twiggyTheme.colors.textMuted} />
            </Pressable>
          ))}
        </View>

        <View style={styles.sectionCard}>
          <Text style={styles.historyTitle}>Recent activity</Text>
          <View style={styles.historyItem}><Text style={styles.historyName}>Chicken Dum Biryani</Text><Text style={styles.historyMeta}>Delivered in 22 min</Text></View>
          <View style={styles.historyItem}><Text style={styles.historyName}>Farmhouse Burst Pizza</Text><Text style={styles.historyMeta}>Delivered in 26 min</Text></View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: twiggyTheme.colors.background },
  container: { flex: 1, backgroundColor: twiggyTheme.colors.background, padding: 16 },
  heroCard: { backgroundColor: twiggyTheme.colors.dark, borderRadius: 30, padding: 22 },
  name: { color: "#fff", fontSize: 28, fontWeight: "800" },
  email: { color: "rgba(255,255,255,0.76)", marginTop: 8 },
  statsRow: { flexDirection: "row", marginTop: 18, justifyContent: "space-between" },
  statPill: { flex: 1, backgroundColor: "rgba(255,255,255,0.08)", borderRadius: 20, padding: 14, marginRight: 10 },
  statValue: { color: "#fff", fontSize: 18, fontWeight: "800" },
  statLabel: { color: "rgba(255,255,255,0.7)", marginTop: 4, fontSize: 12 },
  toggleCard: { marginTop: 18, backgroundColor: twiggyTheme.colors.surface, borderRadius: 24, padding: 18, borderWidth: 1, borderColor: twiggyTheme.colors.border, flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  toggleTitle: { color: twiggyTheme.colors.text, fontWeight: "800", fontSize: 18 },
  toggleCopy: { marginTop: 6, color: twiggyTheme.colors.textMuted },
  sectionCard: { marginTop: 18, backgroundColor: twiggyTheme.colors.surface, borderRadius: 24, padding: 10, borderWidth: 1, borderColor: twiggyTheme.colors.border },
  rowItem: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingHorizontal: 10, paddingVertical: 14 },
  rowText: { color: twiggyTheme.colors.text, fontSize: 15, fontWeight: "700" },
  historyTitle: { fontSize: 18, fontWeight: "800", color: twiggyTheme.colors.text, paddingHorizontal: 10, paddingTop: 8, paddingBottom: 10 },
  historyItem: { paddingHorizontal: 10, paddingVertical: 12 },
  historyName: { color: twiggyTheme.colors.text, fontWeight: "700" },
  historyMeta: { color: twiggyTheme.colors.textMuted, marginTop: 6 },
});
