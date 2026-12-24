import React, { useState, useContext } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AuthContext } from '../context/AuthContext';

export default function KvkkScreen() {
  const { approveKvkk } = useContext(AuthContext);
  const [checked, setChecked] = useState(false);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>KVKK Aydınlatma ve Onay Metni</Text>

      <ScrollView style={styles.textBox}>
        <Text style={styles.bodyText}>
          Bu uygulama, TÜBİTAK 2209-A kapsamında yürütülen fizyoterapi ev egzersiz uyum çalışması için geliştirilmiştir.
          {'\n\n'}
          Uygulama içerisinde paylaştığınız yaş, boy, kilo, cinsiyet, egzersiz tamamlama durumu ile ağrı ve zorluk skorlarınız yalnızca tedavinizi takip eden fizyoterapistinizle paylaşılacak ve anonimleştirilerek akademik değerlendirmede kullanılacaktır.
          {'\n\n'}
          Kişisel verileriniz üçüncü taraflarla paylaşılmaz. İstediğiniz zaman çalışmadan ayrılma ve verilerinizin silinmesini talep etme hakkına sahipsiniz.
        </Text>
      </ScrollView>

      <TouchableOpacity style={styles.checkRow} onPress={() => setChecked(!checked)} activeOpacity={0.7}>
        <Ionicons
          name={checked ? 'checkbox' : 'square-outline'}
          size={30}
          color={checked ? '#0077B6' : '#64748B'}
        />
        <Text style={styles.checkLabel}>Okudum, Onaylıyorum</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.continueBtn, !checked && styles.continueBtnDisabled]}
        disabled={!checked}
        onPress={approveKvkk}
      >
        <Text style={styles.continueBtnText}>Ana Sayfaya Geç</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F0F9FF', padding: 20, paddingTop: 50 },
  title: { fontSize: 22, fontWeight: '700', color: '#0077B6', textAlign: 'center', marginBottom: 16 },
  textBox: { flex: 1, backgroundColor: '#FFFFFF', borderRadius: 14, padding: 18, borderWidth: 1, borderColor: '#CBD5E1', marginBottom: 20 },
  bodyText: { fontSize: 16, lineHeight: 24, color: '#334155' },
  checkRow: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 20, paddingVertical: 8 },
  checkLabel: { fontSize: 17, fontWeight: '700', color: '#0F172A' },
  continueBtn: { backgroundColor: '#0077B6', paddingVertical: 18, borderRadius: 12, alignItems: 'center' },
  continueBtnDisabled: { backgroundColor: '#94A3B8' },
  continueBtnText: { color: '#FFFFFF', fontSize: 18, fontWeight: '700' },
});