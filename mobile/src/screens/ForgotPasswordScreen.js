import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ActivityIndicator } from 'react-native';
import api from '../services/api';

export default function ForgotPasswordScreen({ navigation }) {
  const [username, setUsername] = useState('');
  const [recoveryCode, setRecoveryCode] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleReset = async () => {
    if (!username.trim() || !recoveryCode.trim() || !newPassword.trim()) {
      Alert.alert('Eksik Bilgi', 'Lütfen tüm alanları doldurun.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await api.post('/auth/reset-password', {
        username: username.trim(),
        recoveryCode: recoveryCode.trim().toUpperCase(),
        newPassword,
      });

      if (res.data?.success) {
        Alert.alert('Başarılı', 'Şifreniz güncellendi. Yeni şifrenizle giriş yapabilirsiniz.', [
          { text: 'Giriş Ekranına Dön', onPress: () => navigation.navigate('Login') },
        ]);
      } else {
        Alert.alert('İşlem Başarısız', res.data?.message || 'Kurtarma kodu hatalı.');
      }
    } catch (err) {
      Alert.alert('Hata', err.response?.data?.message || 'Sunucuya bağlanılamadı.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Şifre Sıfırlama</Text>
        <Text style={styles.desc}>Kayıt olurken verilen kurtarma kodunuzu girerek yeni şifre belirleyin.</Text>

        <Text style={styles.label}>Kullanıcı Adı</Text>
        <TextInput style={styles.input} placeholder="Kullanıcı adınız" autoCapitalize="none" value={username} onChangeText={setUsername} />

        <Text style={styles.label}>Kurtarma Kodu</Text>
        <TextInput style={styles.input} placeholder="FZY-XXXX-XXXX" autoCapitalize="characters" value={recoveryCode} onChangeText={setRecoveryCode} />

        <Text style={styles.label}>Yeni Şifre</Text>
        <TextInput style={styles.input} placeholder="Yeni şifreniz" secureTextEntry value={newPassword} onChangeText={setNewPassword} />

        <TouchableOpacity style={styles.primaryBtn} onPress={handleReset} disabled={submitting}>
          {submitting ? <ActivityIndicator color="#FFF" /> : <Text style={styles.primaryBtnText}>Şifreyi Güncelle</Text>}
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F0F9FF', justifyContent: 'center', padding: 20 },
  card: { backgroundColor: '#FFFFFF', borderRadius: 16, padding: 24 },
  title: { fontSize: 22, fontWeight: '700', color: '#0077B6', textAlign: 'center', marginBottom: 8 },
  desc: { fontSize: 14, color: '#64748B', textAlign: 'center', marginBottom: 20 },
  label: { fontSize: 15, fontWeight: '600', color: '#1E293B', marginBottom: 6 },
  input: { backgroundColor: '#F8FAFC', borderWidth: 1, borderColor: '#CBD5E1', borderRadius: 10, padding: 14, fontSize: 16, marginBottom: 16 },
  primaryBtn: { backgroundColor: '#0077B6', paddingVertical: 16, borderRadius: 12, alignItems: 'center' },
  primaryBtnText: { color: '#FFFFFF', fontSize: 18, fontWeight: '700' },
});