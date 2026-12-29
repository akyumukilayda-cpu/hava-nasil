# Hava Nasıl? — Kampüsün Ruh Hali Hava Durumu

## 1. Proje Özeti
**Hava Nasıl?**, öğrencilerin anonim olarak günlük ruh hallerini hava durumu metaforuyla (Güneşli, Parçalı bulutlu, Bulutlu, Yağmurlu, Fırtınalı) oylayabildiği dinamik bir web uygulamasıdır. Verilen oylara göre kampüsün anlık "hava durumu" raporu, yağış (stres) olasılığı, güneşlenme oranı, haftalık/aylık grafikler ve seçilen tarih aralıkları için dönem analizi otomatik olarak hesaplanır. Arka plandaki gökyüzü animasyonu (güneş, bulutlar, yağmur, şimşek) kampüsün ortalama ruh haline göre dinamik olarak değişir.

- **Canlı Web Sitesi:** `https://...` *(Canlı URL'yi buraya yaz)*
- **Kaynak Kod Deposu:** `https://github.com/...` *(GitHub repo linkini buraya yaz)*

## 2. Teknoloji Yığını
- **Ön Yüz (Frontend):** HTML5, CSS3 (dinamik CSS değişkenleri ve `@property` geçişleri), Vanilla JavaScript, Canvas API (gökyüzü/hava durumu animasyonları)
- **Grafik Kütüphanesi:** Chart.js 4.4.1 (CDN üzerinden)
- **Tipografi:** Google Fonts (`Bricolage Grotesque`)
- **Arka Yüz (Backend):** Node.js, Express (`^4.21.0`)
- **Veritabanı:** SQLite (`better-sqlite3` `^11.5.0`)
- **Harici API / Anahtar:** Harici bir API anahtarı gerekmez; tüm veriler kendi SQLite veritabanında tutulur.

## 3. Gereksinimler
- **Node.js:** v18 veya üzeri (`"engines": { "node": ">=18" }`)
- **npm:** Node.js ile birlikte gelir
- **Modern web tarayıcısı** (Chart.js ve Google Fonts için internet bağlantısı önerilir)

## 4. Kurulum Adımları
Projeyi bilgisayarınıza indirdikten veya klonladıktan sonra proje kök dizininde aşağıdaki komutu çalıştırarak bağımlılıkları yükleyin:

```bash
npm install
