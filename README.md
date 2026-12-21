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
