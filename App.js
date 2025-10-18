import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Image 
          source={require('./assets/download.png')} 
          style={styles.logo}
          resizeMode="contain"
        />
        <Text style={styles.title}>EMSI MAARIF</Text>
      </View>
      
      <View style={styles.infoContainer}>
        <View style={styles.infoRow}>
          <Text style={styles.label}>Nom : </Text>
          <Text style={styles.value}>BENEBBOU</Text>
        </View>
        
        <View style={styles.infoRow}>
          <Text style={styles.label}>Prénom : </Text>
          <Text style={styles.value}>AHMED</Text>
        </View>
        
        <View style={styles.infoRow}>
          <Text style={styles.label}>Année universitaire : </Text>
          <Text style={styles.value}>2025/2026</Text>
        </View>
      </View>
    </View>
  );
}
