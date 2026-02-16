import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';

export default function ProductDetails() {
  const { id } = useLocalSearchParams();
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Product #{id}</Text>
      <Text style={styles.desc}>Fresh & high quality grocery item</Text>

      <TouchableOpacity
        style={styles.btn}
        onPress={() => router.push('/(tabs)/cart')}
      >
        <Text style={{ color: '#fff', fontWeight: '700' }}>
          Add to Cart
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: 'center' },
  title: { fontSize: 26, fontWeight: '800' },
  desc: { marginTop: 10, color: '#6b7280' },
  btn: {
    marginTop: 30,
    backgroundColor: '#16a34a',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
});
