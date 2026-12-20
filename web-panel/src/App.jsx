import { useEffect, useState } from 'react';
import RecoveryBanner from './components/RecoveryBanner';
import AuthPage from './pages/AuthPage';
import DashboardPage from './pages/DashboardPage';

export default function App() {
  const [user, setUser] = useState(null);
  const [isDemo, setIsDemo] = useState(false);
  const [recoveryCode, setRecoveryCode] = useState('');

  // Sayfa yenilendiğinde localStorage'daki token'ı kontrol et
  useEffect(() => {
    const savedToken = localStorage.getItem('token');
    const savedUser = localStorage.getItem('user');

    if (savedToken) {
      try {
        setUser(savedUser ? JSON.parse(savedUser) : { username: 'fizyoterapist' });
      } catch {
        setUser({ username: 'fizyoterapist' });
      }
    }
  }, []);

  function handleAuthSuccess(loggedInUser) {
    setIsDemo(false);
    setUser(loggedInUser);
  }

  function handleDemoEnter() {
    // Demo önizleme localStorage'a sahte token yazmaz; gerçek oturumu kirletmez
    setIsDemo(true);
    setUser({
      fullName: 'Fzt. Demo Kullanıcı',
      username: 'demo.fzt',
      role: 'physiotherapist',
    });
  }

  function handleLogout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setIsDemo(false);
    setUser(null);
  }

  return (
    <div className="min-h-screen flex flex-col">
      {/* Kayıt başarılı olunca ekranın en üstünde siyah/sarı uyarı bandı */}
      <RecoveryBanner
        recoveryCode={recoveryCode}
        onClose={() => setRecoveryCode('')}
      />

      {user ? (
        <DashboardPage user={user} isDemo={isDemo} onLogout={handleLogout} />
      ) : (
        <AuthPage
          onAuthSuccess={handleAuthSuccess}
          onRecoveryCode={(code) => setRecoveryCode(code)}
          onDemoEnter={handleDemoEnter}
        />
      )}
    </div>
  );
}