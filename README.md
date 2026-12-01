# FinLens – Visualisasi & Analisis Keuangan + AI

## Deploy ke Vercel
1. Upload folder ini ke GitHub, lalu **Import Project** di vercel.com (Framework: Other). Atau jalankan `npx vercel` di folder ini.
2. Buka **Settings → Environment Variables**, tambahkan `ANTHROPIC_API_KEY` (dari console.anthropic.com).
3. **Redeploy**. Tab "Asisten AI" langsung bisa dipakai.

## Fitur
- Input transaksi manual, import/export CSV (`date,type,category,amount,note`; type = income/expense)
- Ringkasan: pemasukan, pengeluaran, arus kas bersih, savings rate, rata-rata bulanan
- Grafik: arus kas bulanan, saldo kumulatif, komposisi kategori, top pengeluaran
- Insight otomatis (tanpa AI) + Asisten AI yang membaca data Anda
- Data tersimpan di browser (localStorage); hanya ringkasan dikirim ke AI saat Anda bertanya

Tanpa API key, semua fitur tetap jalan kecuali chat AI.
