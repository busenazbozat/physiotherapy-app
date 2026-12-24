import React, { useContext } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { AuthContext } from '../context/AuthContext';

const GENDER_LABELS = { female: 'Kadın', male: 'Erkek', other: 'Diğer' };

export default function ProfileScreen() {
  const { user, logout } = useContext(AuthContext);

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.name}>{user?.fullName || 'Hasta'}</Text>
        <Text style={styles.username}>@{user?.username}</Text>

        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Yaş</Text>
          <Text style={styles.infoValue}>{user?.age ?? '-'} yaş</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Boy</Text>
          <Text style={styles.infoValue}>{user?.height ?? '-'} cm</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Kilo</Text>
          <Text style={styles.infoValue}>{user?.weight ?? '-'} kg</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Cinsiyet</Text>
          <Text style={styles.infoValue}>{GENDER_LABELS[user?.gender] || '-'}</Text>
        </View>
      </View>

      <TouchableOpacity style={styles.logoutBtn} onPress={logout}>
        <Text style={styles.logoutText}>Çıkış Yap</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F0F9FF', padding: 20 },
  card: { backgroundColor: '#FFFFFF', borderRadius: 16, padding: 20, marginBottom: 24 },
  name: { fontSize: 22, fontWeight: '700', color: '#0077B6' },
  username: { fontSize: 15, color: '#64748B', marginBottom: 20 },
  infoRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: '#E2E8F0' },
  infoLabel: { fontSize: 16, fontWeight: '600', color: '#475569' },
  infoValue: { fontSize: 16, fontWeight: '700', color: '#0F172A' },
  logoutBtn: { backgroundColor: '#DC2626', paddingVertical: 16, borderRadius: 12, alignItems: 'center' },
  logoutText: { color: '#FFFFFF', fontSize: 17, fontWeight: '700' },
});