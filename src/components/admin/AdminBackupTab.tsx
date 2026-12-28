import { useState } from 'react';
import { Check, Download, RotateCcw, Upload } from 'lucide-react';
import { useStoreData, type StoreBackupPayload } from '../../context/StoreDataContext';

export function AdminBackupTab() {
  const { exportBackup, importBackup, resetCatalogToDefaults } = useStoreData();
  const [message, setMessage] = useState<string | null>(null);

  const handleDownloadBackup = () => {
    const payload = exportBackup();
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `cicek-mahal-yedek-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setMessage('Tüm ürünler, kargo ayarları ve müşteri kayıtları JSON olarak indirildi.');
  };

  const handleImportBackup = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text) as Partial<StoreBackupPayload>;
      importBackup(parsed);
      setMessage('Yedek dosyası başarıyla geri yüklendi.');
    } catch {
      setMessage('Geçersiz JSON yedek dosyası.');
    } finally {
      event.target.value = '';
    }
  };

  return (
    <div className="space-y-4">
      {message && (
        <div className="flex items-center gap-2 rounded-2xl border border-[#CBE0D1] bg-[#EDF7F0] px-4 py-3 text-sm font-medium text-[#1E5C36]">
          <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
          {message}
        </div>
      )}

      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-2xl border border-[#E8E2D9] bg-white p-5">
          <h3 className="text-sm font-bold text-[#1F241F]">JSON Yedek İndir</h3>
          <p className="mt-1.5 text-xs leading-relaxed text-[#5E645E]">
            Tüm ürün açıklamalarını, fotoğrafları, kurye ücretlerini ve müşteri/sipariş
            kayıtlarını tek bir JSON dosyası olarak bilgisayarınıza yedekleyin.
          </p>
          <button
            type="button"
            onClick={handleDownloadBackup}
            className="mt-4 inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#234233] px-4 py-2 text-xs font-semibold text-white hover:bg-[#193125]"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            Yedeği İndir
          </button>
        </div>

        <div className="rounded-2xl border border-[#E8E2D9] bg-white p-5">
          <h3 className="text-sm font-bold text-[#1F241F]">Yedekten Geri Yükle</h3>
          <p className="mt-1.5 text-xs leading-relaxed text-[#5E645E]">
            Daha önce aldığınız JSON yedek dosyasını seçerek ürün, kargo ve müşteri
            verilerinizi başka bir tarayıcıya veya bilgisayara aktarın.
          </p>
          <label className="mt-4 inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#234233] px-4 py-2 text-xs font-semibold text-[#234233] hover:bg-[#EEF3EE]">
            <Upload className="h-3.5 w-3.5" aria-hidden="true" />
            JSON Dosyası Seç
            <input
              type="file"
              accept="application/json"
              onChange={handleImportBackup}
              className="hidden"
            />
          </label>
        </div>

        <div className="rounded-2xl border border-[#F0D5D3] bg-[#FDF8F8] p-5">
          <h3 className="text-sm font-bold text-[#9C352E]">Varsayılan Kataloğa Sıfırla</h3>
          <p className="mt-1.5 text-xs leading-relaxed text-[#6E4D4A]">
            Ürün, kurye ve mağaza ayarlarını ilk kurulumdaki varsayılan 22 ürünlük kataloğa
            geri döndürür (müşteri kayıtları silinmez).
          </p>
          <button
            type="button"
            onClick={() => {
              if (
                window.confirm(
                  'Ürün ve kargo ayarlarını varsayılana sıfırlamak istediğinize emin misiniz?',
                )
              ) {
                resetCatalogToDefaults();
                setMessage('Ürünler ve kargo ayarları varsayılan değerlere sıfırlandı.');
              }
            }}
            className="mt-4 inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#B4443C] px-4 py-2 text-xs font-semibold text-white hover:bg-[#96362F]"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Varsayılana Sıfırla
          </button>
        </div>
      </div>
    </div>
  );
}
