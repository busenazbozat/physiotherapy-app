/**
 * Adaptif Fizyoterapi Kural Motoru
 *
 * @param {Object} currentExercise - Exercise modeli ({ _id, title, sets, reps, difficultyLevel, alternativeExerciseId })
 * @param {Number|null} painScore - Hastanın bildirdiği ağrı skoru (0-10)
 * @param {Number|null} difficultyScore - Hastanın bildirdiği zorluk skoru (0-10)
 * @param {Array} recentLogs - Hastanın son FeedbackLog kayıtları ([{ painScore, createdAt, ... }])
 * @returns {{ action: string, message: string, alternativeExercise: string|null, createAlert: object|null }}
 */
function evaluateRules(currentExercise, painScore, difficultyScore, recentLogs = []) {
  const safePain = typeof painScore === 'number' ? painScore : 0;
  const safeDifficulty = typeof difficultyScore === 'number' ? difficultyScore : 0;

  // 1. Öncelikli eylemi if/else ile belirle
  let action = 'CONTINUE';

  if (safePain >= 7) {
    action = 'STOP_AND_REPLACE';
  } else if (safeDifficulty >= 8) {
    action = 'REDUCE_SETS';
  } else if (safePain >= 4 && safePain <= 6) {
    action = 'MONITOR_PAIN';
  }

  // 2. Belirlenen eyleme göre switch-case ile karar çıktısını oluştur
  let message = '';
  let alternativeExercise = null;
  let createAlert = null;

  switch (action) {
    case 'STOP_AND_REPLACE': {
      alternativeExercise = currentExercise?.alternativeExerciseId || null;
      message = alternativeExercise
        ? `Yüksek ağrı (${safePain}/10) bildirildi. "${currentExercise.title}" egzersizi durduruldu; daha hafif alternatif egzersize geçmeniz öneriliyor.`
        : `Yüksek ağrı (${safePain}/10) bildirildi. "${currentExercise.title}" egzersizini hemen durdurup dinlenin ve fizyoterapistinize bilgi verin.`;

      createAlert = {
        severity: 'warning',
        message: `"${currentExercise?.title || 'Egzersiz'}" sırasında yüksek ağrı (${safePain}/10) bildirildi.`,
      };
      break;
    }

    case 'REDUCE_SETS': {
      const currentSets = currentExercise?.sets || 3;
      const reducedSets = Math.max(1, currentSets - 1);
      message = `Yüksek zorluk (${safeDifficulty}/10) bildirildi. Bir sonraki çalışmada "${currentExercise.title}" set sayısı ${currentSets}'ten ${reducedSets}'e düşürüldü.`;
      break;
    }

    case 'MONITOR_PAIN': {
      message = `Orta düzey ağrı (${safePain}/10) kaydedildi. Egzersize kontrollü devam edebilir, ağrı artarsa durdurabilirsiniz.`;
      break;
    }

    case 'CONTINUE':
    default: {
      message = 'Harika gidiyorsunuz! Mevcut egzersiz programınıza aynı şekilde devam edebilirsiniz.';
      break;
    }
  }

  // 3. Son 2 gün (48 saat) içindeki yüksek ağrı geçmişini kontrol et
  const twoDaysAgo = new Date();
  twoDaysAgo.setDate(twoDaysAgo.getDate() - 2);

  const highPainLogsLast2Days = recentLogs.filter((log) => {
    const logDate = new Date(log.createdAt);
    return logDate >= twoDaysAgo && typeof log.painScore === 'number' && log.painScore >= 7;
  });

  // Mevcut bildirim + son 2 günde yüksek ağrı varsa kritik Alert üret
  if (safePain >= 7 && highPainLogsLast2Days.length >= 1) {
    createAlert = {
      severity: 'critical',
      message: `Hasta son 2 gün içinde tekrarlayan yüksek ağrı (${safePain}/10) bildirdi. Acil fizyoterapist değerlendirmesi önerilir.`,
    };
  } else if (highPainLogsLast2Days.length >= 2) {
    createAlert = {
      severity: 'critical',
      message: `Hasta son 2 günde birden fazla yüksek ağrı kaydı oluşturdu. Programın gözden geçirilmesi gerekiyor.`,
    };
  }

  return {
    action,
    message,
    alternativeExercise,
    createAlert,
  };
}

module.exports = { evaluateRules };