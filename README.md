<div align="center">
  <h1>🚨 Skenario Satu Menit</h1>
  <p><strong>Aplikasi Simulasi Interaktif Kesiapsiagaan Bencana Berbasis AI & Data Real-Time BMKG</strong></p>
  <p><i>Submission for IDCamp 2025 Developer Challenge: "Small Apps for Big Preparedness"</i></p>
</div>

---

## 📖 Latar Belakang
Indonesia menduduki peringkat kedua negara paling rawan terhadap bencana alam di dunia dengan skor kerentanan mencapai **43,5%**. Membaca artikel evakuasi bencana seringkali terasa membosankan dan kurang melatih "refleks" pengambilan keputusan warga di saat kritis.

**Skenario Satu Menit** hadir sebagai solusi *Small Apps* yang revolusioner. Aplikasi ini menggabungkan kecerdasan buatan (*Generative AI*) dengan data *Real-Time* kebencanaan untuk mensimulasikan situasi gawat darurat yang menegangkan. Pengguna dipaksa mengambil keputusan krusial di bawah tekanan waktu (60 detik) untuk menguji dan melatih insting bertahan hidup mereka.

## ✨ Fitur Utama (Kenapa Aplikasi Ini Spesial?)

*   🤖 **Dynamic AI Engine (Gemini 2.5 Flash)**
    Setiap skenario bencana di-*generate* secara instan dan unik oleh Google Gemini AI. AI bertindak sebagai "Game Master" yang akan menghukum atau menyelamatkan pengguna berdasarkan pilihan logis mereka.
*   📡 **Live Sinkronisasi Data BMKG**
    Terintegrasi langsung dengan API publik BMKG. Pengguna dapat menekan satu tombol untuk menarik data Gempa Bumi sungguhan yang *baru saja terjadi* di Indonesia dan memainkannya sebagai target simulasi!
*   🫨 **Mekanik Rahasia "Foreshock"**
    Jika data gempa BMKG berskala kecil (< M 5.0), AI secara cerdas akan menjadikannya sebagai gempa pendahuluan (*Foreshock*), lalu mengejutkan pengguna dengan gempa *Megathrust* mematikan 10 detik kemudian demi menjaga tensi permainan dan akurasi sains.
*   📊 **Global Stats & History Gamification**
    Pantau *Tingkat Keselamatan* (Survivability Rate) dari seluruh history permainanmu. Dapatkan gelar keselamatan otomatis (seperti *Instruktur Keselamatan* atau *Warga Siaga*) berdasarkan persentase sukses evakuasimu. Data 100% aman tersimpan di *Local Storage* peramban.
*   🛡️ **Edukasi Taktis Kurikulum BNPB/BMKG**
    Di akhir setiap sesi (baik selamat maupun tewas), pengguna selalu diberikan *Survival Tip* resmi dari BNPB/BMKG sehingga elemen edukasi tetap menjadi prioritas utama.
*   📱 **Seamless UI & Responsiveness**
    Desain antarmuka *Neon Cyberpunk* bergaya *Glassmorphism* dengan animasi 60fps (*Framer Motion*), didesain sepenuhnya *Mobile-First*.

## 🛠️ Tech Stack
*   **Framework:** Next.js (App Router)
*   **Styling:** Tailwind CSS v4
*   **Animation:** Framer Motion (Hardware Accelerated)
*   **AI SDK:** `@google/genai` (Memanfaatkan model `gemini-2.5-flash`)
*   **API / Data:** REST API BMKG (`data.bmkg.go.id`)
*   **Data Persistence:** Browser Local Storage

## 🚀 Cara Instalasi & Menjalankan (Local Development)

Ikuti langkah-langkah di bawah ini untuk menjalankan aplikasi di mesin lokalmu:

1. **Clone repository ini:**
   ```bash
   git clone https://github.com/gilangages/skenario-satu-menit.git
   cd skenario-satu-menit
   ```

2. **Install semua dependensi:**
   ```bash
   npm install
   ```

3. **Atur Environment Variables:**
   Buat file bernama `.env` di *root* direktori proyek, lalu isi dengan Google Gemini API Key milikmu:
   ```env
   GEMINI_API_KEY=AIzaSy_masukkan_api_key_gemini_kamu_disini
   ```

4. **Jalankan Development Server:**
   ```bash
   npm run dev
   ```

5. **Akses Aplikasi:**
   Buka peramban internetmu dan kunjungi `http://localhost:3000`.

---

<div align="center">
  <p>Dibuat dengan 💻 dan ☕ untuk <strong>IDCamp 2025</strong></p>
</div>
