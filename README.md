# İş İlanları

İş ilanlarını listeleyen, aratan ve favorilere eklemeyi sağlayan React Native uygulaması. Intellium mobil staj vaka çalışması için geliştirildi.

- İlan listesi: kaydırdıkça yükleme, aşağı çekerek yenileme
- Metinle arama ve şehir filtresi, birlikte
- İlan detayı ve yayından kaldırılan ilan uyarısı
- Telefonda saklanan, bağlantı yokken de açılan favoriler

Kararların nedenleri: [KARARLAR.md](KARARLAR.md)

## Gereksinimler

- Node.js 22.13 veya üzeri
- Bilgisayarla aynı Wi-Fi'da bir Android telefon ve SDK 58 destekli [Expo Go](https://expo.dev/go) (veya Android emülatörü)

## Kurulum

```
git clone https://github.com/sametayca/is-ilanlari-mobil.git
cd is-ilanlari-mobil
npm install
```

## Çalıştırma

İki ayrı terminal gerekir.

1. Örnek API:

   ```
   npm run api
   ```

2. Uygulama:

   ```
   npm start
   ```

   Terminaldeki QR kodunu Expo Go ile okut. Emülatör kullanıyorsan `a` tuşuna bas.

Uygulama API adresini kendisi bulur. Expo Go "SDK sürümü uyumsuz" derse telefondaki sürüm eskidir; [expo.dev/go](https://expo.dev/go) adresinden SDK 58 sürümünü kur.

**Telefon bağlanamıyorsa** güvenlik duvarında Node.js'e yerel ağ izni ver. API başka bir adresteyse `.env.local` dosyasına yaz ve uygulamayı yeniden başlat:

```
EXPO_PUBLIC_API_URL=http://192.168.1.10:3000
```

### Durumları denemek

| Durum | Nasıl? |
| --- | --- |
| Hatasız API | `npm run api -- --hata=0` |
| Her istekte hata | `npm run api -- --hata=100` |
| Bağlantı yok | API'yi `Ctrl + C` ile durdur |
| İlan yayından kalktı | `node -e "fetch('http://localhost:3000/api/jobs/12/close',{method:'POST'})"` |

## Testler

```
npm test
npm run typecheck
npm run lint
```

Testler şu davranışları doğrular: geç gelen eski arama cevabı son aramayı ezmez, arama ve şehir birlikte gönderilir, favoriler uygulama yeniden açılınca geri gelir, bağlantı yokken görünür ve kapanan ilan işaretlenir.

## Klasör yapısı

```
api/          Vaka ile verilen örnek API (değiştirilmedi)
src/app/      Ekranlar (Expo Router; dosya yolu = ekran adresi)
src/api/      API istekleri, tipler ve hata türleri
src/hooks/    Sayfalama, arama gecikmesi, favori denetimi
src/store/    Telefonda saklanan favoriler
src/components/  Ortak arayüz parçaları
__tests__/    Otomatik testler
```

## Denenen ortam ve ekran kaydı

Uygulama gerçek bir Android telefonda, Expo Go (SDK 58) ile denendi. iOS'ta denenmedi.

Ekran kaydı buraya eklenecek.
