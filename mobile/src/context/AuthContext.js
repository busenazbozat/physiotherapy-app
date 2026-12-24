//Kullanıcı bilgilerini, JWT token'ı ve KVKK onay durumunu uygulama genelinde yönetir.
import React, { createContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import api from '../services/api';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadStoredAuth = async () => {
      try {
        const storedToken = await AsyncStorage.getItem('userToken');
        const storedUser = await AsyncStorage.getItem('userData');
        if (storedToken && storedUser) {
          setToken(storedToken);
          setUser(JSON.parse(storedUser));
        }
      } catch (e) {
        console.error('Oturum yüklenemedi:', e);
      } finally {
        setLoading(false);
      }
    };
    loadStoredAuth();
  }, []);

  const login = async (username, password) => {
    const res = await api.post('/auth/login', { username, password });
    // Sözleşme formatı: { success, data: { token, user }, message }
    if (res.data?.success) {
      const { token: newToken, user: userData } = res.data.data;
      await AsyncStorage.setItem('userToken', newToken);
      await AsyncStorage.setItem('userData', JSON.stringify(userData));
      setToken(newToken);
      setUser(userData);
    }
    return res.data;
  };

  const approveKvkk = async () => {
    // Backend'de KVKK onay endpoint'i hazır olduğunda burası sunucuyu da günceller
    try {
      await api.patch('/auth/kvkk-approve', { kvkkApproved: true });
    } catch (e) {
      // Backend henüz bu endpoint'i açmadıysa lokal akışı bloklamamak için devam eder
      console.log('KVKK sunucu güncellemesi atlandı/bekleniyor.');
    }
    const updatedUser = { ...user, kvkkApproved: true };
    await AsyncStorage.setItem('userData', JSON.stringify(updatedUser));
    setUser(updatedUser);
  };

  const logout = async () => {
    await AsyncStorage.removeItem('userToken');
    await AsyncStorage.removeItem('userData');
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, token, loading, login, logout, approveKvkk }}>
      {children}
    </AuthContext.Provider>
  );
};