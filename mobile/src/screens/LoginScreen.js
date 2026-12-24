//E-posta alanı yoktur; sadece username ve password ile çalışır.
import React, { useState, useContext } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ActivityIndicator, KeyboardAvoidingView, Platform
} from 'react-native';
import { AuthContext } from '../context/AuthContext';

export default function LoginScreen({ navigation }) {
  const { login } = useContext(AuthContext);
  const [role, setRole] = useState('patient');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleLogin = async () => {
    if (!username.trim() || !password.trim()) {
      Alert.alert('Eksik Bilgi', 'Lütfen kullanıcı adı ve şifrenizi girin.');
      return;
    }

    setSubmitting(true);
    try {
      const result = await login(username.trim(), password);
      if (!result?.success) {
        Alert.alert('Giriş Başarısız', result?.message || 'Bilgilerinizi kontrol edin.');
      }
    } catch (err) {
      const msg = err.response?.data?.message || 'Sunucuya bağlanılamadı.';
      Alert.alert('Hata', msg);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <View style={styles.card}>
        <Text style={styles.title}>Fizyoterapi Takip</Text>
        <Text style={styles.subtitle}>Ev Egzersiz Uyum Uygulaması</Text>

        {/* Rol Seçimi */}
        <View style={styles.roleRow}>
          <TouchableOpacity
            style={[styles.roleBtn, role === 'patient' && styles.roleBtnActive]}
            onPress={() => setRole('patient')}
          >
            <Text style={[styles.roleText, role === 'patient' && styles.roleTextActive]}>Hasta</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.roleBtn, role === 'physiotherapist' && styles.roleBtnActive]}
            onPress={() => setRole('physiotherapist')}
          >
            <Text style={[styles.roleText, role === 'physiotherapist' && styles.roleTextActive]}>Fizyoterapist</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.label}>Kullanıcı Adı</Text>
        <TextInput
          style={styles.input}
          placeholder="Kullanıcı adınızı girin"
          autoCapitalize="none"
          value={username}
          onChangeText={setUsername}
        />

        <Text style={styles.label}>Şifre</Text>
        <TextInput
          style={styles.input}
          placeholder="Şifrenizi girin"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />

        <TouchableOpacity style={styles.primaryBtn} onPress={handleLogin} disabled={submitting}>
          {submitting ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <Text style={styles.primaryBtnText}>Giriş Yap</Text>
          )}
        </TouchableOpacity>

        <TouchableOpacity style={styles.linkBtn} onPress={() => navigation.navigate('ForgotPassword')}>
          <Text style={styles.linkText}>Şifremi Unuttum (Kurtarma Kodu ile)</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.secondaryBtn} onPress={() => navigation.navigate('Register')}>
          <Text style={styles.secondaryBtnText}>Yeni Hasta Kaydı Oluştur</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F0F9FF', justifyContent: 'center', padding: 20 },
  card: { backgroundColor: '#FFFFFF', borderRadius: 16, padding: 24, elevation: 3, shadowColor: '#000', shadowOpacity: 0.08, shadowRadius: 8 },
  title: { fontSize: 26, fontWeight: '700', color: '#0077B6', textAlign: 'center' },
  subtitle: { fontSize: 14, color: '#64748B', textAlign: 'center', marginBottom: 20 },
  roleRow: { flexDirection: 'row', gap: 10, marginBottom: 20 },
  roleBtn: { flex: 1, paddingVertical: 12, borderRadius: 10, borderWidth: 1.5, borderColor: '#CBD5E1', alignItems: 'center' },
  roleBtnActive: { backgroundColor: '#0077B6', borderColor: '#0077B6' },
  roleText: { fontSize: 15, fontWeight: '600', color: '#475569' },
  roleTextActive: { color: '#FFFFFF' },
  label: { fontSize: 15, fontWeight: '600', color: '#1E293B', marginBottom: 6 },
  input: { backgroundColor: '#F8FAFC', borderWidth: 1, borderColor: '#CBD5E1', borderRadius: 10, padding: 14, fontSize: 16, marginBottom: 16 },
  primaryBtn: { backgroundColor: '#0077B6', paddingVertical: 16, borderRadius: 12, alignItems: 'center', marginTop: 4 },
  primaryBtnText: { color: '#FFFFFF', fontSize: 18, fontWeight: '700' },
  linkBtn: { marginTop: 16, alignItems: 'center' },
  linkText: { color: '#0284C7', fontSize: 15, fontWeight: '600' },
  secondaryBtn: { marginTop: 16, paddingVertical: 14, borderRadius: 12, borderWidth: 1.5, borderColor: '#0077B6', alignItems: 'center' },
  secondaryBtnText: { color: '#0077B6', fontSize: 16, fontWeight: '700' },
});