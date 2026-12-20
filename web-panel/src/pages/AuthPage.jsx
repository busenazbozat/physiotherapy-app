import { useState } from 'react';
import {
  Activity,
  ArrowLeft,
  Eye,
  EyeOff,
  KeyRound,
  LogIn,
  ShieldCheck,
  UserPlus,
} from 'lucide-react';
import { loginUser, registerUser, resetPasswordWithCode } from '../services/api';

export default function AuthPage({ onAuthSuccess, onRecoveryCode, onDemoEnter }) {
  // Ekran modu: 'login' | 'register' | 'reset'
  const [mode, setMode] = useState('login');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  // Giriş formu alanları (e-posta yok)
  const [loginForm, setLoginForm] = useState({ username: '', password: '' });

  // Kayıt formu alanları (role sabit: 'physiotherapist')
  const [registerForm, setRegisterForm] = useState({
    fullName: '',
    username: '',
    password: '',
    gender: 'female',
  });

  // Şifremi unuttum (kurtarma kodu) formu
  const [resetForm, setResetForm] = useState({
    username: '',
    recoveryCode: '',
    newPassword: '',
  });

  function switchMode(nextMode) {
    setMode(nextMode);
    setErrorMsg('');
    setSuccessMsg('');
    setShowPassword(false);
  }

  async function handleLoginSubmit(e) {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');
    setLoading(true);

    try {
      const result = await loginUser({
        username: loginForm.username.trim(),
        password: loginForm.password,
      });

      // Backend'in { data: { token, user } } veya doğrudan { data: { token } } dönme ihtimaline karşı güvenli okuma
      const token =
        result.data?.token || (typeof result.data === 'string' ? result.data : null);

      if (!token) {
        throw new Error('Giriş başarılı göründü ancak sunucudan token bilgisi dönmedi.');
      }

      const userInfo = result.data?.user || {
        fullName: result.data?.fullName || loginForm.username.trim(),
        username: loginForm.username.trim(),
        role: result.data?.role || 'physiotherapist',
      };

      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(userInfo));
      onAuthSuccess(userInfo);
    } catch (err) {
      setErrorMsg(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleRegisterSubmit(e) {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');
    setLoading(true);

    try {
      const result = await registerUser({
        fullName: registerForm.fullName.trim(),
        username: registerForm.username.trim(),
        password: registerForm.password,
        gender: registerForm.gender,
      });

      // recoveryCode alanını güvenli oku ve ekranın en üstündeki siyah/sarı bandı tetikle
      const code = result.data?.recoveryCode || result.data?.user?.recoveryCode;
      if (code) {
        onRecoveryCode(code);
      }

      setLoginForm((prev) => ({ ...prev, username: registerForm.username.trim() }));
      setRegisterForm({ fullName: '', username: '', password: '', gender: 'female' });
      setMode('login');
      setSuccessMsg(
        code
          ? 'Kayıt başarılı! Ekranın en üstündeki kurtarma kodunu mutlaka not edip giriş yapabilirsiniz.'
          : result.message || 'Kayıt başarılı! Giriş yapabilirsiniz.'
      );
    } catch (err) {
      setErrorMsg(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleResetSubmit(e) {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');
    setLoading(true);

    try {
      const result = await resetPasswordWithCode({
        username: resetForm.username.trim(),
        recoveryCode: resetForm.recoveryCode.trim(),
        newPassword: resetForm.newPassword,
      });

      setLoginForm((prev) => ({ ...prev, username: resetForm.username.trim() }));
      setResetForm({ username: '', recoveryCode: '', newPassword: '' });
      setMode('login');
      setSuccessMsg(
        result.message || 'Şifreniz başarıyla güncellendi. Yeni şifrenizle giriş yapabilirsiniz.'
      );
    } catch (err) {
      setErrorMsg(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-sky-100 px-4 py-10">
      <div className="w-full max-w-5xl grid lg:grid-cols-2 bg-white rounded-3xl shadow-xl border border-blue-100 overflow-hidden">
        {/* Sol Medikal Tanıtım Paneli */}
        <div className="hidden lg:flex flex-col justify-between bg-gradient-to-br from-blue-700 via-blue-600 to-sky-600 text-white p-10">
          <div>
            <div className="inline-flex items-center gap-2.5 bg-white/15 backdrop-blur px-4 py-2 rounded-full text-sm font-semibold">
              <Activity className="w-5 h-5" />
              TÜBİTAK 2209-A
            </div>
            <h1 className="mt-8 text-3xl font-bold leading-tight">
              Fizyoterapi Ev Egzersiz Uyum Paneli
            </h1>
            <p className="mt-4 text-blue-100 leading-relaxed text-sm">
              Hastalarınızın ev egzersiz geri bildirimlerini, ağrı skorlarını ve klinik
              karar destek uyarılarını tek ekranda güvenle takip edin.
            </p>
          </div>

          <div className="space-y-4">
            <div className="flex items-start gap-3 bg-white/10 rounded-2xl p-4">
              <ShieldCheck className="w-6 h-6 text-sky-200 shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-sm">Gizlilik Odaklı Hesap Yapısı</p>
                <p className="text-xs text-blue-100 mt-0.5">
                  E-posta toplamadan yalnızca kullanıcı adı ve tek seferlik kurtarma kodu
                  ile güvenli erişim sağlanır.
                </p>
              </div>
            </div>
            <p className="text-xs text-blue-200">
              Yalnızca yetkili fizyoterapist hesapları içindir.
            </p>
          </div>
        </div>

        {/* Sağ Form Alanı */}
        <div className="p-7 sm:p-10 flex flex-col justify-center">
          <div className="flex lg:hidden items-center gap-2 text-blue-700 font-bold mb-6">
            <Activity className="w-6 h-6" />
            <span>FizyoTakip Paneli</span>
          </div>

          {mode !== 'reset' ? (
            <div className="grid grid-cols-2 p-1 bg-slate-100 rounded-xl mb-6">
              <button
                type="button"
                onClick={() => switchMode('login')}
                className={`flex items-center justify-center gap-2 py-2.5 text-sm font-semibold rounded-lg transition cursor-pointer ${
                  mode === 'login'
                    ? 'bg-white text-blue-700 shadow-sm'
                    : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                <LogIn className="w-4 h-4" />
                Giriş Yap
              </button>
              <button
                type="button"
                onClick={() => switchMode('register')}
                className={`flex items-center justify-center gap-2 py-2.5 text-sm font-semibold rounded-lg transition cursor-pointer ${
                  mode === 'register'
                    ? 'bg-white text-blue-700 shadow-sm'
                    : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                <UserPlus className="w-4 h-4" />
                Kayıt Ol
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => switchMode('login')}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-600 hover:text-blue-800 mb-5 cursor-pointer w-fit"
            >
              <ArrowLeft className="w-4 h-4" />
              Giriş ekranına dön
            </button>
          )}

          {/* Başlık */}
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-slate-900">
              {mode === 'login' && 'Fizyoterapist Girişi'}
              {mode === 'register' && 'Yeni Fizyoterapist Hesabı'}
              {mode === 'reset' && 'Şifremi Unuttum'}
            </h2>
            <p className="text-sm text-slate-500 mt-1">
              {mode === 'login' && 'Kullanıcı adınız ve şifrenizle panele erişin.'}
              {mode === 'register' &&
                'Bilgilerinizi girin; rol otomatik olarak fizyoterapist atanır.'}
              {mode === 'reset' &&
                'Kayıt sırasında verilen kurtarma kodunu kullanarak şifrenizi yenileyin.'}
            </p>
          </div>

          {/* Hata ve Başarı Mesajları */}
          {errorMsg && (
            <div className="mb-4 rounded-xl bg-red-50 border border-red-200 text-red-700 px-4 py-3 text-sm">
              {errorMsg}
            </div>
          )}
          {successMsg && (
            <div className="mb-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 px-4 py-3 text-sm">
              {successMsg}
            </div>
          )}

          {/* 1) GİRİŞ FORMU */}
          {mode === 'login' && (
            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">
                  Kullanıcı Adı
                </label>
                <input
                  type="text"
                  required
                  value={loginForm.username}
                  onChange={(e) =>
                    setLoginForm({ ...loginForm, username: e.target.value })
                  }
                  placeholder="orn: dr.ayse"
                  autoComplete="username"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">
                  Şifre
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={loginForm.password}
                    onChange={(e) =>
                      setLoginForm({ ...loginForm, password: e.target.value })
                    }
                    placeholder="••••••••"
                    autoComplete="current-password"
                    className="w-full px-4 py-2.5 pr-11 rounded-xl border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="absolute inset-y-0 right-0 px-3 text-slate-400 hover:text-slate-600 cursor-pointer"
                    aria-label="Şifreyi göster veya gizle"
                  >
                    {showPassword ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => switchMode('reset')}
                  className="inline-flex items-center gap-1 text-xs font-medium text-blue-600 hover:text-blue-800 cursor-pointer"
                >
                  <KeyRound className="w-3.5 h-3.5" />
                  Şifremi Unuttum (Kurtarma Kodu Kullan)
                </button>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 text-white font-semibold text-sm shadow-sm transition cursor-pointer"
              >
                {loading ? 'Giriş yapılıyor...' : 'Giriş Yap'}
              </button>
            </form>
          )}

          {/* 2) KAYIT FORMU */}
          {mode === 'register' && (
            <form onSubmit={handleRegisterSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">
                  Ad Soyad
                </label>
                <input
                  type="text"
                  required
                  value={registerForm.fullName}
                  onChange={(e) =>
                    setRegisterForm({ ...registerForm, fullName: e.target.value })
                  }
                  placeholder="orn: Fzt. Ayşe Demir"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">
                  Kullanıcı Adı
                </label>
                <input
                  type="text"
                  required
                  value={registerForm.username}
                  onChange={(e) =>
                    setRegisterForm({ ...registerForm, username: e.target.value })
                  }
                  placeholder="orn: ayse.demir"
                  autoComplete="username"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">
                    Şifre
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      minLength={6}
                      value={registerForm.password}
                      onChange={(e) =>
                        setRegisterForm({ ...registerForm, password: e.target.value })
                      }
                      placeholder="En az 6 karakter"
                      autoComplete="new-password"
                      className="w-full px-4 py-2.5 pr-10 rounded-xl border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      className="absolute inset-y-0 right-0 px-3 text-slate-400 hover:text-slate-600 cursor-pointer"
                      aria-label="Şifreyi göster veya gizle"
                    >
                      {showPassword ? (
                        <EyeOff className="w-4 h-4" />
                      ) : (
                        <Eye className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">
                    Cinsiyet
                  </label>
                  <select
                    value={registerForm.gender}
                    onChange={(e) =>
                      setRegisterForm({ ...registerForm, gender: e.target.value })
                    }
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
                  >
                    <option value="female">Kadın</option>
                    <option value="male">Erkek</option>
                    <option value="other">Diğer</option>
                  </select>
                </div>
              </div>

              <div className="rounded-xl bg-blue-50 border border-blue-100 px-3.5 py-2.5 text-xs text-blue-700">
                Hesap rolü otomatik olarak <strong>physiotherapist</strong> olarak
                gönderilir. Kayıt sonunda tek seferlik kurtarma kodunuz ekranın en
                üstünde gösterilecektir.
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 text-white font-semibold text-sm shadow-sm transition cursor-pointer"
              >
                {loading ? 'Kayıt oluşturuluyor...' : 'Fizyoterapist Kaydı Oluştur'}
              </button>
            </form>
          )}

          {/* 3) ŞİFREMİ UNUTTUM (KURTARMA KODU) FORMU */}
          {mode === 'reset' && (
            <form onSubmit={handleResetSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">
                  Kullanıcı Adı
                </label>
                <input
                  type="text"
                  required
                  value={resetForm.username}
                  onChange={(e) =>
                    setResetForm({ ...resetForm, username: e.target.value })
                  }
                  placeholder="orn: ayse.demir"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">
                  Hesap Kurtarma Kodu
                </label>
                <input
                  type="text"
                  required
                  value={resetForm.recoveryCode}
                  onChange={(e) =>
                    setResetForm({ ...resetForm, recoveryCode: e.target.value })
                  }
                  placeholder="Kayıtta verilen kod"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 bg-white font-mono tracking-wider focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">
                  Yeni Şifre
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    minLength={6}
                    value={resetForm.newPassword}
                    onChange={(e) =>
                      setResetForm({ ...resetForm, newPassword: e.target.value })
                    }
                    placeholder="En az 6 karakter"
                    className="w-full px-4 py-2.5 pr-10 rounded-xl border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="absolute inset-y-0 right-0 px-3 text-slate-400 hover:text-slate-600 cursor-pointer"
                    aria-label="Şifreyi göster veya gizle"
                  >
                    {showPassword ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 text-white font-semibold text-sm shadow-sm transition cursor-pointer"
              >
                {loading ? 'Şifre güncelleniyor...' : 'Şifreyi Sıfırla'}
              </button>
            </form>
          )}

          {/* Backend henüz açık değilken Dashboard tasarımını inceleme kısayolu */}
          <div className="mt-7 pt-5 border-t border-slate-100 text-center">
            <button
              type="button"
              onClick={onDemoEnter}
              className="text-xs font-medium text-slate-500 hover:text-blue-600 underline underline-offset-4 cursor-pointer"
            >
              Backend kapalı mı? Örnek (Demo) Dashboard&apos;u Önizle
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}