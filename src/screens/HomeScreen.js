import React, { useContext } from 'react';
import { View, FlatList, TouchableOpacity, Button, StyleSheet } from 'react-native';
import { ItemsContext } from '../../App';
import ItemCard from '../components/ItemCard';

export default function HomeScreen({ navigation }) {
  const { items } = useContext(ItemsContext);

  return (
    <View style={styles.container}>
      <FlatList
        data={items}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity onPress={() => navigation.navigate('Détail', { item })}>
            <ItemCard item={item} />
          </TouchableOpacity>
        )}
      />
      <View style={styles.button}>
        <Button title="Ajouter un item" onPress={() => navigation.navigate('Ajouter')} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  button: { position: 'absolute', right: 16, bottom: 24 }
});
