# Agenda Berdua
Agenda harian untuk zavi dan ryuga. Keduanya bisa saling membaca, tetapi hanya bisa mengubah agenda sendiri.

## 1. Firebase
1. Buat project di https://console.firebase.google.com
2. Authentication > Sign-in method > aktifkan **Email/Password**.
3. Authentication > Users > Add user (password bebas, minimal 6 karakter):
   - `zavi@agenda.local`
   - `ryuga@agenda.local`
4. Authentication > Settings > User actions: matikan **Enable create (sign-up)**.
5. Firestore Database > Create database > production mode.
6. Tab Rules: tempel isi `firestore.rules`, lalu Publish.
7. Project settings > Your apps > Web: salin config ke `firebase-config.js`.

Saat login cukup ketik `zavi` atau `ryuga`.

## 2. GitHub
    git init
    git add .
    git commit -m "agenda berdua"
    git branch -M main
    git remote add origin https://github.com/USERNAME/agenda-berdua.git
    git push -u origin main

## 3. Vercel
Add New > Project > import repo > Framework Preset: **Other** > Deploy (tanpa build command).

## Coba di komputer
    npx serve .

## Keamanan tambahan (wajib dikerjakan di Firebase/Google)
1. **Rules**: tempel ulang `firestore.rules` terbaru dan Publish.
2. **App Check**: Firebase Console > App Check > daftarkan app web dengan reCAPTCHA v3, salin site key ke `appCheckSiteKey` di `firebase-config.js`. Uji dulu beberapa hari dalam mode *Unenforced*, lalu **Enforce** untuk Firestore dan Authentication.
3. **Batasi API key**: Google Cloud Console > APIs & Services > Credentials > Browser key > *Website restrictions*, isi domain Vercel kamu (dan domain kustom jika ada).
4. **Password kuat**: minimal 16 karakter, unik, dari password manager.
5. **Matikan sign-up** di Authentication > Settings > User actions (jika belum).
6. **Budget alert**: Google Cloud Billing > Budgets, supaya penyalahgunaan terdeteksi cepat.
7. Aktifkan 2FA pada akun GitHub, Vercel, dan Google yang mengelola project ini.
8. Header keamanan (CSP, HSTS, dll.) sudah diatur otomatis lewat `vercel.json`.
Login memakai sesi tab: menutup tab/browser otomatis keluar.
