// Backend API adresi. İleride .env dosyasında VITE_API_URL tanımlanırsa onu kullanır.
export const API_BASE_URL =
  import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Tüm API istekleri için ortak yardımcı fonksiyon
async function apiRequest(endpoint, options = {}) {
  const token = localStorage.getItem('token');

  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers,
  };

  let response;
  try {
    response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers,
    });
  } catch {
    throw new Error(
      'Backend sunucusuna (http://localhost:5000/api) ulaşılamadı. Sunucunun çalıştığından emin olun veya aşağıdaki Demo modunu deneyin.'
    );
  }

  // Sunucu JSON döndürmese bile uygulamanın çökmesini önler
  const payload = await response.json().catch(() => ({
    success: false,
    data: null,
    message: 'Sunucudan beklenmeyen bir yanıt alındı.',
  }));

  if (!response.ok || payload.success === false) {
    throw new Error(payload.message || `İstek başarısız (HTTP ${response.status}).`);
  }

  return payload; // Sözleşme formatı: { success, data, message }
}

// POST /api/auth/login -> { username, password }
export function loginUser({ username, password }) {
  return apiRequest('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ username, password }),
  });
}

// POST /api/auth/register -> { fullName, username, password, gender, role: 'physiotherapist' }
export function registerUser({ fullName, username, password, gender }) {
  return apiRequest('/auth/register', {
    method: 'POST',
    body: JSON.stringify({
      fullName,
      username,
      password,
      gender,
      role: 'physiotherapist', // Sözleşme gereği sabit
    }),
  });
}

// NOT: Sözleşmede kurtarma kodu ile şifre sıfırlama endpoint yolu açıkça yazmadığı için
// yaygın standart olan '/auth/reset-password' kullanıldı. Backend ekibi farklı bir yol
// (ör. '/auth/forgot-password') belirlediyse yalnızca aşağıdaki satırı güncelle.
export function resetPasswordWithCode({ username, recoveryCode, newPassword }) {
  return apiRequest('/auth/reset-password', {
    method: 'POST',
    body: JSON.stringify({ username, recoveryCode, newPassword }),
  });
}