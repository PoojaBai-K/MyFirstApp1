import { Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { twiggyTheme } from "@/src/theme/twiggy";

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: twiggyTheme.colors.brand,
        tabBarInactiveTintColor: "#98A2B3",
        tabBarStyle: {
          height: 78,
          paddingTop: 8,
          paddingBottom: 12,
          backgroundColor: "#FFFFFF",
          borderTopColor: twiggyTheme.colors.border,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: "700",
        },
        tabBarIcon: ({ color, size, focused }) => {
          const iconMap: Record<string, keyof typeof Ionicons.glyphMap> = {
            index: focused ? "home" : "home-outline",
            search: focused ? "search" : "search-outline",
            cart: focused ? "bag" : "bag-outline",
            profile: focused ? "person" : "person-outline",
          };

          return <Ionicons name={iconMap[route.name] ?? "ellipse-outline"} size={size} color={color} />;
        },
      })}
    >
      <Tabs.Screen name="index" options={{ title: "Home" }} />
      <Tabs.Screen name="search" options={{ title: "Search" }} />
      <Tabs.Screen name="cart" options={{ title: "Cart" }} />
      <Tabs.Screen name="profile" options={{ title: "Profile" }} />
      <Tabs.Screen name="categories" options={{ href: null }} />
      <Tabs.Screen name="cafe" options={{ href: null }} />
      <Tabs.Screen name="explore" options={{ href: null }} />
      <Tabs.Screen name="trending" options={{ href: null }} />
      <Tabs.Screen name="_home_new" options={{ href: null }} />
    </Tabs>
  );
}
