import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function ItemDetailScreen({ route }) {
  const { item } = route.params;
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{item.title}</Text>
      <Text style={styles.desc}>{item.description}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { fontSize: 20, fontWeight: 'bold', marginBottom: 8 },
  desc: { fontSize: 16 }
});
