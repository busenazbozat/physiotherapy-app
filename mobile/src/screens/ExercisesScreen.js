//Alt menü sekmeleri
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function ExercisesScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Bugünkü Egzersizlerim</Text>
      <Text style={styles.subtitle}>Fizyoterapistinizin atadığı egzersizler burada listelenecek.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F0F9FF', justifyContent: 'center', alignItems: 'center', padding: 20 },
  title: { fontSize: 22, fontWeight: '700', color: '#0077B6', marginBottom: 8 },
  subtitle: { fontSize: 15, color: '#475569', textAlign: 'center' },
});