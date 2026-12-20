import { useMemo, useState } from 'react';
import {
  Activity,
  AlertCircle,
  AlertTriangle,
  BarChart3,
  CheckCircle2,
  Clock,
  Info,
  LogOut,
  Menu,
  Search,
  TrendingDown,
  Users,
  X,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  MOCK_ALERTS,
  MOCK_COMPLIANCE_DATA,
  MOCK_PAIN_TREND,
  MOCK_PATIENTS,
} from '../data/mockData';

// Uyarı şiddetine göre renk ve etiket ayarları (kırmızı / sarı / mavi)
const ALERT_STYLES = {
  critical: {
    container: 'bg-red-50 border-red-200',
    iconBox: 'bg-red-100 text-red-600',
    badge: 'bg-red-600 text-white',
    label: 'Kritik Uyarı',
    Icon: AlertCircle,
  },
  warning: {
    container: 'bg-amber-50 border-amber-200',
    iconBox: 'bg-amber-100 text-amber-600',
    badge: 'bg-amber-500 text-white',
    label: 'Dikkat / Uyarı',
    Icon: AlertTriangle,
  },
  info: {
    container: 'bg-blue-50 border-blue-200',
    iconBox: 'bg-blue-100 text-blue-600',
    badge: 'bg-blue-600 text-white',
    label: 'Klinik Öneri',
    Icon: Info,
  },
};

const GENDER_LABELS = {
  male: 'Erkek',
  female: 'Kadın',
  other: 'Diğer',
};

export default function DashboardPage({ user, isDemo, onLogout }) {
  const [activeTab, setActiveTab] = useState('overview'); // 'overview' | 'patients'
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [alerts, setAlerts] = useState(MOCK_ALERTS);
  const [searchQuery, setSearchQuery] = useState('');

  // Örnek: "Çözüldü İşaretle" butonu şimdilik sadece arayüz state'ini günceller.
  // Backend hazır olunca burada PATCH /api/alerts/:id isteği çağrılacak.
  function handleToggleAlert(alertId) {
    setAlerts((prev) =>
      prev.map((item) =>
        item._id === alertId ? { ...item, isResolved: !item.isResolved } : item
      )
    );
  }

  const filteredPatients = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return MOCK_PATIENTS;
    return MOCK_PATIENTS.filter(
      (p) =>
        p.fullName.toLowerCase().includes(q) ||
        p.username.toLowerCase().includes(q) ||
        p.targetArea.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  const activeCriticalCount = alerts.filter(
    (a) => a.severity === 'critical' && !a.isResolved
  ).length;
  const averageCompliance = Math.round(
    MOCK_PATIENTS.reduce((sum, p) => sum + p.complianceRate, 0) /
      MOCK_PATIENTS.length
  );
  const latestPainScore =
    MOCK_PAIN_TREND[MOCK_PAIN_TREND.length - 1]?.ortalamaAgri ?? 0;

  const menuItems = [
    {
      id: 'overview',
      label: 'Genel Durum & Uyarılar',
      icon: Activity,
    },
    {
      id: 'patients',
      label: 'Hastalarım',
      icon: Users,
    },
  ];

  function selectTab(tabId) {
    setActiveTab(tabId);
    setMobileMenuOpen(false);
  }

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Mobil Arka Plan Perdesi */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-30 bg-slate-900/40 lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* Sol Menü (Sidebar) */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-68 bg-white border-r border-slate-200 flex flex-col justify-between transition-transform duration-200 lg:static lg:translate-x-0 ${
          mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div>
          <div className="h-16 px-5 border-b border-slate-200 flex items-center justify-between">
            <div className="flex items-center gap-2.5 text-blue-700 font-bold text-lg">
              <div className="w-9 h-9 rounded-xl bg-blue-600 text-white flex items-center justify-center">
                <Activity className="w-5 h-5" />
              </div>
              <span>FizyoTakip</span>
            </div>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className="lg:hidden p-1.5 text-slate-500 hover:text-slate-700 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <nav className="p-4 space-y-1.5">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => selectTab(item.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition cursor-pointer ${
                    isActive
                      ? 'bg-blue-600 text-white shadow-sm'
                      : 'text-slate-600 hover:bg-blue-50 hover:text-blue-700'
                  }`}
                >
                  <Icon className="w-5 h-5 shrink-0" />
                  <span className="text-left">{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="p-4 border-t border-slate-200">
          <div className="rounded-xl bg-blue-50 px-3.5 py-3 mb-3">
            <p className="text-xs text-blue-600 font-medium">Aktif Hesap</p>
            <p className="text-sm font-bold text-slate-900 truncate">
              {user?.fullName || user?.username || 'Fizyoterapist'}
            </p>
            <p className="text-xs text-slate-500 truncate">
              @{user?.username || 'demo'}
            </p>
          </div>

          <button
            type="button"
            onClick={onLogout}
            className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 hover:bg-red-50 hover:border-red-200 hover:text-red-600 text-slate-600 text-sm font-medium transition cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            Çıkış Yap
          </button>
        </div>
      </aside>

      {/* Sağ Ana İçerik */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Üst Çubuk */}
        <header className="h-16 bg-white border-b border-slate-200 px-4 sm:px-6 flex items-center justify-between gap-4 sticky top-0 z-20">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100 cursor-pointer"
              aria-label="Menüyü aç"
            >
              <Menu className="w-5 h-5" />
            </button>
            <h1 className="text-lg font-bold text-slate-900 truncate">
              {activeTab === 'overview'
                ? 'Genel Durum & Uyarılar'
                : 'Hastalarım'}
            </h1>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            {isDemo && (
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 border border-amber-200 text-xs font-semibold">
                Demo Önizleme (Mock Veri)
              </span>
            )}
            <span className="hidden sm:inline-flex items-center gap-1.5 text-xs text-slate-500">
              <Clock className="w-3.5 h-3.5" />
              Son güncelleme: Bugün
            </span>
          </div>
        </header>

        {/* Sayfa Gövdesi */}
        <main className="p-4 sm:p-6 lg:p-8 space-y-6 max-w-7xl w-full mx-auto">
          {activeTab === 'overview' && (
            <>
              {/* Özet İstatistik Kartları */}
              <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                <div className="bg-white rounded-2xl border border-slate-200 p-5 flex items-center justify-between shadow-sm">
                  <div>
                    <p className="text-xs font-medium text-slate-500">
                      Takipteki Hasta
                    </p>
                    <p className="text-2xl font-bold text-slate-900 mt-1">
                      {MOCK_PATIENTS.length}
                    </p>
                  </div>
                  <div className="w-11 h-11 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                    <Users className="w-5 h-5" />
                  </div>
                </div>

                <div className="bg-white rounded-2xl border border-slate-200 p-5 flex items-center justify-between shadow-sm">
                  <div>
                    <p className="text-xs font-medium text-slate-500">
                      Açık Kritik Uyarı
                    </p>
                    <p className="text-2xl font-bold text-red-600 mt-1">
                      {activeCriticalCount}
                    </p>
                  </div>
                  <div className="w-11 h-11 rounded-xl bg-red-50 text-red-600 flex items-center justify-center">
                    <AlertCircle className="w-5 h-5" />
                  </div>
                </div>

                <div className="bg-white rounded-2xl border border-slate-200 p-5 flex items-center justify-between shadow-sm">
                  <div>
                    <p className="text-xs font-medium text-slate-500">
                      Ortalama Egzersiz Uyumu
                    </p>
                    <p className="text-2xl font-bold text-sky-700 mt-1">
                      %{averageCompliance}
                    </p>
                  </div>
                  <div className="w-11 h-11 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center">
                    <BarChart3 className="w-5 h-5" />
                  </div>
                </div>

                <div className="bg-white rounded-2xl border border-slate-200 p-5 flex items-center justify-between shadow-sm">
                  <div>
                    <p className="text-xs font-medium text-slate-500">
                      Son Ort. Ağrı Skoru
                    </p>
                    <p className="text-2xl font-bold text-slate-900 mt-1">
                      {latestPainScore} / 10
                    </p>
                  </div>
                  <div className="w-11 h-11 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                    <TrendingDown className="w-5 h-5" />
                  </div>
                </div>
              </section>

              {/* Klinik Karar Destek Uyarı Kartları (Kırmızı / Sarı / Mavi) */}
              <section>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <h2 className="text-base font-bold text-slate-900">
                    Klinik Karar Destek Uyarıları
                  </h2>
                  <span className="text-xs text-slate-500">
                    Şimdilik mock data ile gösterilmektedir
                  </span>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                  {alerts.map((alert) => {
                    const style = ALERT_STYLES[alert.severity] || ALERT_STYLES.info;
                    const Icon = style.Icon;

                    return (
                      <div
                        key={alert._id}
                        className={`rounded-2xl border p-5 flex flex-col justify-between gap-4 transition ${
                          style.container
                        } ${alert.isResolved ? 'opacity-60' : ''}`}
                      >
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <div className="flex items-center gap-2.5">
                              <div
                                className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${style.iconBox}`}
                              >
                                <Icon className="w-5 h-5" />
                              </div>
                              <div>
                                <p className="font-bold text-sm text-slate-900">
                                  {alert.patientName}
                                </p>
                                <span
                                  className={`inline-block mt-0.5 text-[11px] font-semibold px-2 py-0.5 rounded-full ${style.badge}`}
                                >
                                  {style.label}
                                </span>
                              </div>
                            </div>
                          </div>

                          <p className="text-sm text-slate-700 mt-3 leading-relaxed">
                            {alert.message}
                          </p>
                        </div>

                        <div className="flex items-center justify-between gap-2 pt-3 border-t border-black/5">
                          <span className="text-xs text-slate-500">
                            {new Date(alert.createdAt).toLocaleDateString('tr-TR', {
                              day: '2-digit',
                              month: 'short',
                              hour: '2-digit',
                              minute: '2-digit',
                            })}
                          </span>

                          <button
                            type="button"
                            onClick={() => handleToggleAlert(alert._id)}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-slate-700 hover:text-blue-700 cursor-pointer"
                          >
                            <CheckCircle2 className="w-4 h-4" />
                            {alert.isResolved
                              ? 'Tekrar Aç'
                              : 'Çözüldü İşaretle'}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>

              {/* Recharts Grafikleri */}
              <section className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                {/* 1. Grafik: Ağrı Trendi Çizgi Grafiği */}
                <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-sm">
                  <div className="mb-4">
                    <h3 className="text-base font-bold text-slate-900">
                      Ağrı Trendi (Haftalık Çizgi Grafiği)
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                      FeedbackLog kayıtlarına göre 0–10 arası ortalama ağrı skoru
                    </p>
                  </div>

                  {/* ResponsiveContainer'ın üst kutusuna mutlaka sabit yükseklik (h-72) verilmelidir */}
                  <div className="h-72 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart
                        data={MOCK_PAIN_TREND}
                        margin={{ top: 10, right: 16, left: -16, bottom: 5 }}
                      >
                        <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                        <XAxis
                          dataKey="gun"
                          tick={{ fill: '#64748b', fontSize: 12 }}
                        />
                        <YAxis
                          domain={[0, 10]}
                          tick={{ fill: '#64748b', fontSize: 12 }}
                        />
                        <Tooltip
                          contentStyle={{
                            borderRadius: '12px',
                            border: '1px solid #e2e8f0',
                            fontSize: '12px',
                          }}
                        />
                        <Legend wrapperStyle={{ fontSize: '12px' }} />
                        <Line
                          type="monotone"
                          dataKey="ortalamaAgri"
                          name="Genel Ort. Ağrı"
                          stroke="#2563eb"
                          strokeWidth={3}
                          dot={{ r: 4 }}
                          activeDot={{ r: 6 }}
                        />
                        <Line
                          type="monotone"
                          dataKey="kritikGrup"
                          name="Kritik Hasta Grubu"
                          stroke="#dc2626"
                          strokeWidth={2.5}
                          strokeDasharray="5 5"
                          dot={{ r: 3 }}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* 2. Grafik: Hasta Uyum Yüzdesi Sütun Grafiği */}
                <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-sm">
                  <div className="mb-4">
                    <h3 className="text-base font-bold text-slate-900">
                      Hasta Uyum Yüzdesi (Sütun Grafiği)
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Atanan ev egzersizlerini tamamlama oranı (%0 – %100)
                    </p>
                  </div>

                  <div className="h-72 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart
                        data={MOCK_COMPLIANCE_DATA}
                        margin={{ top: 10, right: 16, left: -10, bottom: 5 }}
                      >
                        <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                        <XAxis
                          dataKey="patientName"
                          tick={{ fill: '#64748b', fontSize: 12 }}
                        />
                        <YAxis
                          domain={[0, 100]}
                          tickFormatter={(value) => `%${value}`}
                          tick={{ fill: '#64748b', fontSize: 12 }}
                        />
                        <Tooltip
                          formatter={(value) => [`%${value}`, 'Uyum Oranı']}
                          contentStyle={{
                            borderRadius: '12px',
                            border: '1px solid #e2e8f0',
                            fontSize: '12px',
                          }}
                        />
                        <Legend wrapperStyle={{ fontSize: '12px' }} />
                        <Bar
                          dataKey="uyumYuzdesi"
                          name="Uyum Yüzdesi"
                          fill="#0284c7"
                          radius={[8, 8, 0, 0]}
                          barSize={38}
                        />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </section>
            </>
          )}

          {/* HASTALARIM SEKMESİ (İSKELET) */}
          {activeTab === 'patients' && (
            <section className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="p-5 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div>
                  <h2 className="text-base font-bold text-slate-900">
                    Kayıtlı Hastalar (İskelet Görünüm)
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Backend hazır olduğunda User ve Exercise tablolarından canlı çekilecektir.
                  </p>
                </div>

                <div className="relative w-full sm:w-64">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="İsim veya bölge ara..."
                    className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="bg-slate-50 text-slate-500 text-xs uppercase border-b border-slate-200">
                    <tr>
                      <th className="px-5 py-3.5 font-semibold">Hasta</th>
                      <th className="px-5 py-3.5 font-semibold">Hedef Bölge</th>
                      <th className="px-5 py-3.5 font-semibold">
                        Yaş / Boy / Kilo
                      </th>
                      <th className="px-5 py-3.5 font-semibold">KVKK</th>
                      <th className="px-5 py-3.5 font-semibold">Uyum</th>
                      <th className="px-5 py-3.5 font-semibold">Son Ağrı</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredPatients.map((patient) => (
                      <tr key={patient._id} className="hover:bg-blue-50/40">
                        <td className="px-5 py-4">
                          <p className="font-semibold text-slate-900">
                            {patient.fullName}
                          </p>
                          <p className="text-xs text-slate-500">
                            @{patient.username} •{' '}
                            {GENDER_LABELS[patient.gender] || 'Belirtilmedi'}
                          </p>
                        </td>
                        <td className="px-5 py-4">
                          <span className="px-2.5 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-100 text-xs font-medium">
                            {patient.targetArea}
                          </span>
                        </td>
                        <td className="px-5 py-4 text-slate-600">
                          {patient.age} / {patient.height} cm / {patient.weight} kg
                        </td>
                        <td className="px-5 py-4">
                          <span
                            className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                              patient.kvkkApproved
                                ? 'bg-emerald-50 text-emerald-700'
                                : 'bg-amber-50 text-amber-700'
                            }`}
                          >
                            {patient.kvkkApproved ? 'Onaylı' : 'Bekliyor'}
                          </span>
                        </td>
                        <td className="px-5 py-4">
                          <div className="flex items-center gap-2 min-w-[120px]">
                            <div className="flex-1 h-2 bg-slate-200 rounded-full overflow-hidden">
                              <div
                                className="h-full bg-blue-600 rounded-full"
                                style={{ width: `${patient.complianceRate}%` }}
                              />
                            </div>
                            <span className="text-xs font-semibold text-slate-700">
                              %{patient.complianceRate}
                            </span>
                          </div>
                        </td>
                        <td className="px-5 py-4">
                          <span
                            className={`font-bold ${
                              patient.lastPainScore >= 7
                                ? 'text-red-600'
                                : patient.lastPainScore >= 5
                                ? 'text-amber-600'
                                : 'text-emerald-600'
                            }`}
                          >
                            {patient.lastPainScore}/10
                          </span>
                        </td>
                      </tr>
                    ))}

                    {filteredPatients.length === 0 && (
                      <tr>
                        <td
                          colSpan={6}
                          className="px-5 py-10 text-center text-slate-500"
                        >
                          Aramanızla eşleşen hasta bulunamadı.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </section>
          )}
        </main>
      </div>
    </div>
  );
}