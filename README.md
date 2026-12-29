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

`npm install`

*(Not: `better-sqlite3` yerel (native) bir modül olduğu için kurulum sırasında sistemde derleme araçları gerekebilir.)*

## 5. Ortam Değişkenleri
Proje kök dizinindeki `.env.example` dosyasında yer alan değişkenler isteğe bağlıdır; tanımlanmazlarsa varsayılan değerler kullanılır:

- `PORT`: Sunucunun dinleyeceği port numarası. Varsayılan: `3000`.
- `DB_PATH`: SQLite veritabanı dosyasının oluşturulacağı/okunacağı tam dosya yolu. Varsayılan: proje kök dizinindeki `./votes.db`.

## 6. Veritabanı Kurulumu
Ayrı bir migration veya manuel SQL çalıştırmaya gerek yoktur. Sunucu (`server.js`) ilk kez başlatıldığında `DB_PATH` (varsayılan `votes.db`) dosyasını otomatik oluşturur ve `votes` tablosunu kurar:

- **Tablo yapısı:** `votes` tablosunda `date` (TEXT), `uid` (TEXT), `slot` (INTEGER), `mood` (INTEGER) ve `ts` (INTEGER) sütunları yer alır.
- **Günde 1 oy kuralı:** Veritabanı seviyesinde `PRIMARY KEY (date, uid)` kısıtıyla zorlanır. Aynı tarayıcı kimliğiyle (`localStorage` içindeki `kmh_uid`) aynı gün içinde ikinci oy gönderilirse API `409 Conflict` döndürür.
- **Örnek veri (Demo):** Ayrı bir seed dosyası yoktur; ön yüz (`public/index.html`) veritabanında henüz **3 farklı günden az** gerçek oy bulunduğunda grafiklerin boş görünmemesi için istemci tarafında deterministik örnek veri gösterir. Gerçek oylar 3 farklı güne ulaştığında örnek veri otomatik olarak devre dışı kalır.

## 7. Çalıştırma
Geliştirme veya yerel ortamda uygulamayı başlatmak için proje kök dizininde aşağıdaki komutu çalıştırın:

`npm start`

Sunucu hazır olduğunda konsolda `Sunucu hazır` mesajı görünür ve uygulamaya tarayıcınızdan `http://localhost:3000` adresinden erişebilirsiniz.

### API Uç Noktaları
- `GET /api/votes?uid=<kullanici_kimligi>`: Son 31 güne ait oyları (`date`, `slot`, `mood`) ve kullanıcının bugünkü oyunu (`mine`) döndürür.
- `POST /api/vote`: Gövdede `{ "uid": "...", "mood": 1..5 }` kabul eder, İstanbul saat dilimine (`Europe/Istanbul`) göre tarih ve zaman dilimini (`0`: sabah, `1`: öğleden sonra, `2`: akşam) hesaplayıp kaydeder.

## 8. Build / Derleme
Proje doğrudan Node.js ve statik HTML/JS ile çalıştığı için ayrı bir derleme (build) adımı gerektirmez. Canlı ortamda da önce `npm install`, ardından `npm start` (veya `node server.js`) komutu ile ayağa kaldırılır.

## 9. Deploy
Uygulama Node.js destekleyen herhangi bir platformda (Render, Railway, Fly.io veya kendi sunucunuzda) çalıştırılabilir:

1. **Build komutu:** `npm install`
2. **Start komutu:** `npm start`
3. **Kalıcı veri:** Veri kaybı yaşanmaması için platformda bir disk/volume tanımlanmalı ve `DB_PATH` ortam değişkeni bu diskin yoluna (ör. `/data/votes.db`) ayarlanmalıdır.

## 10. Test
Projede otomatik test betiği (`npm test`) bulunmamaktadır. Doğrulama manuel olarak şu adımlarla yapılır:

1. `npm start` ile sunucuyu başlatıp `http://localhost:3000` adresini açın.
2. Bir ruh hali seçip oy verin; sayfa yenilendiğinde oyunuzun hatırlandığını ve butonların kilitlendiğini doğrulayın.
3. `GET /api/votes?uid=<id>` isteğiyle JSON yanıtını, aynı `uid` ile ikinci `POST /api/vote` isteğinde `409` yanıtı döndüğünü kontrol edin.
4. Haftalık / Aylık grafik sekmelerini ve Dönem Analizi tarih aralığını test edin.

## 11. Bilinen Sorunlar ve Kısıtlar
- **Anonim kimlik sınırlaması:** Kullanıcı girişi olmadığı için günde bir oy kuralı tarayıcıdaki `localStorage` kimliğine (`kmh_uid`) dayanır; farklı cihazdan, gizli sekmeden veya tarayıcı verisi silindiğinde tekrar oy verilebilir.
- **SQLite kalıcılığı:** Ücretsiz barındırma servislerinde dosya sistemi geçici (ephemeral) olabilir; sunucu yeniden başladığında kalıcı disk tanımlı değilse `votes.db` sıfırlanabilir.
- **Saat dilimi uyumu:** Arka yüz `Europe/Istanbul` saat dilimini esas alırken (`server.js`), SQL sorgusundaki `date('now','-31 day')` UTC bazlı çalışır; gece yarısı civarında küçük tarih farkı oluşabilir.
- **Çevrimdışı kullanım:** Chart.js ve Google Fonts CDN üzerinden yüklendiği için grafiklerin ve özel yazı tipinin görünmesi için internet bağlantısı gerekir.

## 12. Ekip ve İş Bölümü
- **İlayda Nur Akyumuk – Büyük Veri Analistliği:**
  - Ön yüz (HTML5, CSS3, JavaScript) arayüz tasarımı ve duyarlı (responsive) düzenin oluşturulması (`public/index.html`).
  - Canvas API ile dinamik gökyüzü/hava durumu animasyonlarının (güneş, bulut, yağmur, şimşek) ve renk geçişlerinin geliştirilmesi.
  - Chart.js ile haftalık/aylık ruh hali grafiklerinin, dönem analizi karşılaştırmalarının ve istemci tarafı örnek veri (demo) mekanizmasının kurgulanması.
  - `README.md` dokümantasyonunun hazırlanması ve canlı ortam/sunum kontrolü.
- **Eyüp Ali Can Yıldız – Büyük Veri Analistliği:**
  - Node.js ve Express tabanlı arka yüz sunucusunun ve REST API uç noktalarının (`GET /api/votes`, `POST /api/vote`) geliştirilmesi (`server.js`).
  - SQLite (`better-sqlite3`) veritabanı şemasının oluşturulması ve `PRIMARY KEY (date, uid)` ile günde tek oy kuralının kurgulanması.
  - İstanbul saat dilimine (`Europe/Istanbul`) göre tarih/zaman dilimi (sabah, öğleden sonra, akşam) hesaplamalarının ve girdi doğrulama kontrollerinin yapılması.
  - Manuel API/uç nokta testleri, `.env.example` yapılandırması ve canlıya alma (deploy) sürecinin takibi.
