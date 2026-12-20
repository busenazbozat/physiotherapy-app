// Alert modeli ile uyumlu örnek uyarılar.
// NOT: Backend sözleşmesinde Alert.severity değerleri ['warning', 'critical'].
// Üçüncü (mavi) kart, FeedbackLog.appliedRuleMessage tabanlı bilgilendirme önerisini
// UI üzerinde göstermek için eklenmiştir.
export const MOCK_ALERTS = [
  {
    _id: 'alert-101',
    patientId: 'pat-001',
    patientName: 'Ahmet Yılmaz',
    message:
      'Diz fleksiyon egzersizinde üst üste 3 seansta ağrı skoru 8/10 olarak bildirildi. Alternatif düşük yük egzersize geçiş öneriliyor.',
    severity: 'critical',
    isResolved: false,
    createdAt: '2026-12-19T09:15:00.000Z',
  },
  {
    _id: 'alert-102',
    patientId: 'pat-002',
    patientName: 'Zeynep Kaya',
    message:
      'Bel stabilizasyon programında son 4 günde zorluk puanı 7/10 seviyesine yükseldi ve 1 seans atlandı.',
    severity: 'warning',
    isResolved: false,
    createdAt: '2026-12-19T07:40:00.000Z',
  },
  {
    _id: 'alert-103',
    patientId: 'pat-003',
    patientName: 'Mehmet Demir',
    message:
      'Kural Motoru Önerisi: Omuz abdüksiyon serisinde son 5 günde ağrı 2/10 altında kaldı. Set sayısı kademeli artırılabilir.',
    severity: 'info', // Yalnızca arayüz bilgilendirme kartı (FeedbackLog kaynaklı)
    isResolved: false,
    createdAt: '2026-12-18T18:20:00.000Z',
  },
];

// Ağrı Trendi Çizgi Grafiği (FeedbackLog.painScore: 0-10)
export const MOCK_PAIN_TREND = [
  { gun: 'Pzt', ortalamaAgri: 6.4, kritikGrup: 8.1 },
  { gun: 'Sal', ortalamaAgri: 5.9, kritikGrup: 7.8 },
  { gun: 'Çar', ortalamaAgri: 5.6, kritikGrup: 8.0 },
  { gun: 'Per', ortalamaAgri: 5.1, kritikGrup: 7.4 },
  { gun: 'Cum', ortalamaAgri: 4.8, kritikGrup: 6.9 },
  { gun: 'Cmt', ortalamaAgri: 4.5, kritikGrup: 6.5 },
  { gun: 'Paz', ortalamaAgri: 4.2, kritikGrup: 6.2 },
];

// Hasta Uyum Yüzdesi Sütun Grafiği (%)
export const MOCK_COMPLIANCE_DATA = [
  { patientName: 'Ahmet Y.', uyumYuzdesi: 52 },
  { patientName: 'Zeynep K.', uyumYuzdesi: 68 },
  { patientName: 'Mehmet D.', uyumYuzdesi: 94 },
  { patientName: 'Elif A.', uyumYuzdesi: 86 },
  { patientName: 'Can Ö.', uyumYuzdesi: 79 },
];

// User (role: 'patient') ve Exercise.targetArea sözleşmesiyle uyumlu örnek hastalar
export const MOCK_PATIENTS = [
  {
    _id: 'pat-001',
    fullName: 'Ahmet Yılmaz',
    username: 'ahmet.yilmaz',
    age: 48,
    height: 176,
    weight: 84,
    gender: 'male',
    kvkkApproved: true,
    targetArea: 'Diz',
    complianceRate: 52,
    lastPainScore: 8,
  },
  {
    _id: 'pat-002',
    fullName: 'Zeynep Kaya',
    username: 'zeynep.kaya',
    age: 35,
    height: 165,
    weight: 62,
    gender: 'female',
    kvkkApproved: true,
    targetArea: 'Bel',
    complianceRate: 68,
    lastPainScore: 6,
  },
  {
    _id: 'pat-003',
    fullName: 'Mehmet Demir',
    username: 'mehmet.demir',
    age: 29,
    height: 181,
    weight: 78,
    gender: 'male',
    kvkkApproved: true,
    targetArea: 'Omuz',
    complianceRate: 94,
    lastPainScore: 2,
  },
  {
    _id: 'pat-004',
    fullName: 'Elif Arslan',
    username: 'elif.arslan',
    age: 41,
    height: 168,
    weight: 66,
    gender: 'female',
    kvkkApproved: true,
    targetArea: 'Boyun',
    complianceRate: 86,
    lastPainScore: 3,
  },
  {
    _id: 'pat-005',
    fullName: 'Can Özkan',
    username: 'can.ozkan',
    age: 53,
    height: 174,
    weight: 81,
    gender: 'male',
    kvkkApproved: false,
    targetArea: 'Bel',
    complianceRate: 79,
    lastPainScore: 4,
  },
];