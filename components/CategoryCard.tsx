import { View, Text, StyleSheet } from 'react-native';

export default function CategoryCard({ item }: any) {
  return (
    <View style={styles.card}>
      <Text style={styles.emoji}>{item.emoji}</Text>
      <Text style={styles.text}>{item.title}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#dcfce7',
    padding: 16,
    borderRadius: 16,
    alignItems: 'center',
    marginRight: 12,
    width: 100,
  },
  emoji: { fontSize: 28 },
  text: { marginTop: 6, fontWeight: '700', color: '#14532d' },
});
