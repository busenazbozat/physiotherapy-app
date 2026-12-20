import { useState } from 'react';
import { AlertTriangle, Check, Copy, X } from 'lucide-react';

export default function RecoveryBanner({ recoveryCode, onClose }) {
  const [copied, setCopied] = useState(false);

  if (!recoveryCode) return null;

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(recoveryCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Eski veya kısıtlı ortamlarda kullanıcı kodu elle seçip kopyalayabilir
    }
  }

  return (
    <div
      role="alert"
      className="sticky top-0 z-50 w-full bg-neutral-950 text-yellow-300 border-b-4 border-yellow-400 shadow-lg"
    >
      <div className="max-w-6xl mx-auto px-4 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="p-2 rounded-lg bg-yellow-400 text-neutral-950 shrink-0">
            <AlertTriangle className="w-5 h-5" />
          </div>
          <div>
            <p className="text-sm font-extrabold tracking-wide text-yellow-400 uppercase">
              HESAP KURTARMA KODUNUZ - NOT EDİN
            </p>
            <p className="text-xs text-yellow-100/90 mt-1">
              Bu sistemde e-posta doğrulaması yoktur. Şifrenizi unutursanız hesabınıza
              yalnızca bu kod ile erişebilirsiniz. Güvenli bir yere kaydedin.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <code className="px-4 py-2 rounded-lg bg-yellow-400 text-neutral-950 font-mono text-base font-bold tracking-widest select-all">
            {recoveryCode}
          </code>

          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-yellow-300 border border-yellow-400/50 text-sm font-medium transition cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4" />
                Kopyalandı
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                Kopyala
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1 px-3 py-2 rounded-lg bg-yellow-400/15 hover:bg-yellow-400/25 text-yellow-200 text-sm font-medium transition cursor-pointer"
            title="Not ettim, uyarıyı kapat"
          >
            <X className="w-4 h-4" />
            Not ettim, kapat
          </button>
        </div>
      </div>
    </div>
  );
}