//Kayıt başarılı olduğunda dönen FZY-XXXX-XXXX kodunu ekranın en üstünde dikkat çekici uyarı kutusunda gösterir.
import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, Alert, ActivityIndicator
} from 'react-native';
import api from '../services/api';

const GENDERS = [
  { label: 'Kadın', value: 'female' },
  { label: 'Erkek', value: 'male' },
  { label: 'Diğer', value: 'other' },
];

export default function RegisterScreen({ navigation }) {
  const [form, setForm] = useState({
    fullName: '',
    username: '',
    password: '',
    age: '',
    height: '',
    weight: '',
    gender: 'female',
  });
  const [recoveryCode, setRecoveryCode] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const updateField = (key, value) => setForm((prev) => ({ ...prev, [key]: value }));

  const handleRegister = async () => {
    if (!form.fullName || !form.username || !form.password || !form.age || !form.height || !form.weight) {
      Alert.alert('Eksik Bilgi', 'Lütfen tüm alanları doldurun.');
      return;
    }

    setSubmitting(true);
    try {
      const payload = {
        fullName: form.fullName.trim(),
        username: form.username.trim(),
        password: form.password,
        role: 'patient', // Sözleşme gereği sabit
        age: Number(form.age),
        height: Number(form.height),
        weight: Number(form.weight),
        gender: form.gender,
      };

      const res = await api.post('/auth/register', payload);
      if (res.data?.success) {
        const code = res.data.data?.recoveryCode || res.data.data?.user?.recoveryCode;
        setRecoveryCode(code || 'FZY-0000-0000');
      } else {
        Alert.alert('Kayıt Başarısız', res.data?.message || 'Bir hata oluştu.');
      }
    } catch (err) {
      Alert.alert('Hata', err.response?.data?.message || 'Sunucuya bağlanılamadı.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {recoveryCode && (
        <View style={styles.recoveryBox}>
          <Text style={styles.recoveryTitle}>HESAP KURTARMA KODUNUZ - NOT EDİN</Text>
          <Text style={styles.recoveryCode}>{recoveryCode}</Text>
          <Text style={styles.recoveryDesc}>
            Şifrenizi unutursanız hesabınıza sadece bu kod ile erişebilirsiniz. Lütfen güvenli bir yere yazın.
          </Text>
          <TouchableOpacity style={styles.goLoginBtn} onPress={() => navigation.navigate('Login')}>
            <Text style={styles.goLoginText}>Kodu Not Ettim, Giriş Yap</Text>
          </TouchableOpacity>
        </View>
      )}

      <View style={styles.card}>
        <Text style={styles.header}>Hasta Kayıt Formu</Text>

        <Text style={styles.label}>Ad Soyad</Text>
        <TextInput style={styles.input} placeholder="Örn: Ayşe Yılmaz" value={form.fullName} onChangeText={(v) => updateField('fullName', v)} />

        <Text style={styles.label}>Kullanıcı Adı</Text>
        <TextInput style={styles.input} placeholder="Örn: ayse_yilmaz" autoCapitalize="none" value={form.username} onChangeText={(v) => updateField('username', v)} />

        <Text style={styles.label}>Şifre</Text>
        <TextInput style={styles.input} placeholder="En az 6 karakter" secureTextEntry value={form.password} onChangeText={(v) => updateField('password', v)} />

        <View style={styles.row}>
          <View style={styles.third}>
            <Text style={styles.label}>Yaş</Text>
            <TextInput style={styles.input} placeholder="45" keyboardType="numeric" value={form.age} onChangeText={(v) => updateField('age', v)} />
          </View>
          <View style={styles.third}>
            <Text style={styles.label}>Boy (cm)</Text>
            <TextInput style={styles.input} placeholder="168" keyboardType="numeric" value={form.height} onChangeText={(v) => updateField('height', v)} />
          </View>
          <View style={styles.third}>
            <Text style={styles.label}>Kilo (kg)</Text>
            <TextInput style={styles.input} placeholder="65" keyboardType="numeric" value={form.weight} onChangeText={(v) => updateField('weight', v)} />
          </View>
        </View>

        <Text style={styles.label}>Cinsiyet</Text>
        <View style={styles.row}>
          {GENDERS.map((g) => (
            <TouchableOpacity
              key={g.value}
              style={[styles.genderBtn, form.gender === g.value && styles.genderBtnActive]}
              onPress={() => updateField('gender', g.value)}
            >
              <Text style={[styles.genderText, form.gender === g.value && styles.genderTextActive]}>{g.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity style={styles.primaryBtn} onPress={handleRegister} disabled={submitting}>
          {submitting ? <ActivityIndicator color="#FFF" /> : <Text style={styles.primaryBtnText}>Kayıt Ol</Text>}
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, backgroundColor: '#F0F9FF', padding: 20 },
  recoveryBox: { backgroundColor: '#FEF3C7', borderWidth: 2, borderColor: '#D97706', borderRadius: 14, padding: 18, marginBottom: 20, alignItems: 'center' },
  recoveryTitle: { fontSize: 15, fontWeight: '800', color: '#92400E', textAlign: 'center', marginBottom: 8 },
  recoveryCode: { fontSize: 26, fontWeight: '900', color: '#B45309', letterSpacing: 2, marginVertical: 6 },
  recoveryDesc: { fontSize: 14, color: '#78350F', textAlign: 'center', marginBottom: 14 },
  goLoginBtn: { backgroundColor: '#D97706', paddingVertical: 12, paddingHorizontal: 20, borderRadius: 10 },
  goLoginText: { color: '#FFFFFF', fontWeight: '700', fontSize: 15 },
  card: { backgroundColor: '#FFFFFF', borderRadius: 16, padding: 20 },
  header: { fontSize: 22, fontWeight: '700', color: '#0077B6', marginBottom: 16, textAlign: 'center' },
  label: { fontSize: 15, fontWeight: '600', color: '#1E293B', marginBottom: 6 },
  input: { backgroundColor: '#F8FAFC', borderWidth: 1, borderColor: '#CBD5E1', borderRadius: 10, padding: 14, fontSize: 16, marginBottom: 14 },
  row: { flexDirection: 'row', gap: 10, marginBottom: 10 },
  third: { flex: 1 },
  genderBtn: { flex: 1, paddingVertical: 12, borderRadius: 10, borderWidth: 1.5, borderColor: '#CBD5E1', alignItems: 'center', marginBottom: 16 },
  genderBtnActive: { backgroundColor: '#0077B6', borderColor: '#0077B6' },
  genderText: { fontSize: 15, fontWeight: '600', color: '#475569' },
  genderTextActive: { color: '#FFFFFF' },
  primaryBtn: { backgroundColor: '#0077B6', paddingVertical: 16, borderRadius: 12, alignItems: 'center' },
  primaryBtnText: { color: '#FFFFFF', fontSize: 18, fontWeight: '700' },
});