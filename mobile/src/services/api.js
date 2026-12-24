//Her istekte AsyncStorage içindeki token'ı okuyup Authorization: Bearer <token> başlığını otomatik ekler.
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Fiziksel telefonda (Expo Go) test ederken localhost yerine bilgisayarının IPv4 adresini yaz.
export const BASE_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
});

api.interceptors.request.use(
  async (config) => {
    const token = await AsyncStorage.getItem('userToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default api;
