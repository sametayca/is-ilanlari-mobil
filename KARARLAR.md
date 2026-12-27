# Karar kaydı

## Temel kararlar

### 1. Telefonda yalnızca favoriler saklanıyor, ama ilanın kopyasıyla birlikte

**Karar:** AsyncStorage'da her favori için ilanın kendisi (`job`) ve yayından kaldırılıp kaldırılmadığı (`isClosed`) tutuluyor. İlan listesi, arama sonuçları ve şehirler saklanmıyor. → `src/store/favorites.ts`

**Neden:** Favorilerin bağlantı yokken de görünmesi gerekiyor. Yalnızca `id` saklasaydım kartı çizmek için API'ye ihtiyacım olurdu. Ayrıca API kapanan bir ilan için yalnızca 410 döndürüyor, başlığını bile vermiyor; kopya olmadan kullanıcıya hangi ilanın kapandığını söyleyemezdim.

**Alternatif:** Yalnızca `id` listesi saklamak ya da bütün sorgu önbelleğini telefona yazmak. Favoriler küçük bir liste olduğu için SQLite'a gerek görmedim.

**Bedeli:** Kopya eskiyebilir. Bunu Favoriler ekranı her açıldığında güncelleyerek azaltıyorum. Liste cevabında açıklama bulunmadığından, listeden eklenen bir favorinin açıklaması detay bir kez alınana kadar telefonda yer almaz.

### 2. API verisi TanStack Query'de, favoriler Zustand'da

**Karar:** Sunucudan gelen her şeyi TanStack Query, favorileri küçük bir Zustand deposu yönetiyor.

**Neden:** Bu iki verinin sahibi farklı: ilanlar sunucuya, favoriler telefona ait. Sayfalama, iptal, yeniden deneme ve yükleniyor/hata durumlarını elle yazmak bu projedeki en hata üretebilecek kısım olurdu. Favorilerde ise her kart yalnızca kendi ilanının durumunu dinliyor; bir kalbe dokununca yüklü yüzlerce kart yeniden çizilmiyor.

**Alternatif:** `useEffect` + `useState` ile kendi veri katmanım; favoriler için React Context. Context'te her favori değişikliği onu dinleyen bütün kartları yeniden çizerdi.

**Bedeli:** İki kütüphane ve iki ayrı durum yeri var. Aralarındaki tek bağlantı `src/hooks/jobDetailQuery.ts`: gelen detay favorideki kopyayı da güncelliyor.

### 3. "Son yazılan arama" sorgu anahtarıyla güvenceye alınıyor

**Karar:** Arama metni ve şehir sorgu anahtarının parçası. Yazma bittikten 400 ms sonra istek atılıyor, vazgeçilen istek iptal ediliyor. Yazma sürerken önceki aramanın sonuçları yerine "Aranıyor…" görünüyor. → `src/hooks/useJobs.ts`, `src/app/(tabs)/index.tsx`

**Neden:** Örnek API 1–2 harfli aramalara bilerek 2,5 saniyede cevap veriyor. "mo" yazıp "mobil"e devam eden kullanıcıda eski cevap yenisinden sonra gelebiliyor. Yalnızca gecikme (debounce) koymak bunu çözmez, sadece seyrekleştirir. Anahtar farklı olunca geç gelen cevap ekrandaki aramanın yerine geçemiyor.

**Alternatif:** Her isteğe sıra numarası verip eskileri yok saymak ya da aramayı klavyedeki "Ara" tuşuna bağlamak.

**Bedeli:** Kullanıcı yazarken liste kısa süreliğine kayboluyor. Eski sonuçları göstermektense bunu seçtim.

### 4. Hata türleri ayrı; yalnızca sunucu hatası sessizce yeniden deneniyor

**Karar:** API katmanı dört hata türü üretiyor: `network`, `server`, `closed`, `notFound`. Yalnızca `server` en fazla iki kez, 500 ms arayla yeniden deneniyor. İstekler 10 saniyede zaman aşımına uğruyor. → `src/api/client.ts`, `src/api/queryClient.ts`

**Neden:** API yaklaşık her 10 istekten birinde 500 dönüyor. İki yeniden denemeyle kullanıcının hata görme olasılığı kabaca %10'dan %0,1'e iniyor. Bağlantı yokken yeniden denemek ise sadece mesajı geciktirir; 410 ve 404 zaten kesin cevaptır.

**Alternatif:** Her hatayı aynı şekilde denemek ya da hiç denemeyip her 500'de "Tekrar dene" göstermek.

**Bedeli:** Sunucu gerçekten bozuksa kullanıcı hatayı iki deneme kadar geç görüyor.

### 5. Liste için `FlatList`; yenileme ilk sayfaya dönüyor

**Karar:** React Native'in kendi `FlatList`'i, `memo` ile sarılmış kartlar ve 20'lik sayfalar. Aşağı çekince yalnızca ilk sayfa yeniden isteniyor. Liste kendiliğinden yenilenmiyor.

**Neden:** En fazla 500 kart var ve kartlarda görsel yok; `FlatList` yalnızca ekrana yakın kartları çiziyor. TanStack Query varsayılan olarak yüklü bütün sayfaları yeniden ister; 25 sayfada bu 25 ardışık istek ve %10 hata oranıyla neredeyse kesin bir hata demekti.

**Alternatif:** FlashList. Görselli veya binlerce kartlı bir listede ilk tercihim olurdu.

**Bedeli:** Yenileyince kullanıcı kaydırdığı sayfaları kaybediyor. Liste açıkken kapanan bir ilan, yenilenene kadar listede kalabiliyor; dokununca detay ekranı ilanın kapandığını söylüyor.

## Düşünme sorusu: Zeynep'in favorisi

**1. Ekranda ne görmeli?**

- **İnternet yokken:** İlanı kaydettiği haliyle ve üstte "Bağlantı yok. Kayıtlı favorilerini görüyorsun; ilanların durumu değişmiş olabilir." uyarısını. Telefon ilanın kapandığını bilemez; kapanmış gibi göstermek de güncelmiş gibi göstermek de yanlış olurdu.
- **İnternet varken:** İlan listede kalmalı ve "Yayından kaldırıldı" etiketi taşımalı. Kendiliğinden silinseydi Zeynep favorisinin neden kaybolduğunu anlayamazdı. Çıkarma kararı onundur.
- **Sonra yine internetsiz açarsa:** Etiket durmalı; bu bilgi artık telefonda kayıtlı.

**2. Hangi bilgileri saklardım?** İlanın kopyasını (başlık, şirket, şehir, çalışma şekli, tarih, maaş ve alınmışsa açıklama ile nitelikler) ve son bilinen `isClosed` bilgisini. 410 cevabı ilan bilgisi içermediği için kopya şart.

Bu davranış kodlandı: `src/hooks/useFavoriteSync.ts`, testi `__tests__/favorites-screen-test.tsx`.

## Ek özellikler

### Kapanan favorilerin işaretlenmesi

**Neden ekledim:** Düşünme sorusundaki durum gerçek bir kullanıcı sorunu; kapanmış ilanı açık sanmak kullanıcıya zaman kaybettirir.
**Ne kazandırdı:** Favoriler ekranı her açıldığında ilanların durumu denetleniyor.
**Bedeli:** API'de toplu sorgu olmadığı için her favoriye bir istek gidiyor. Favori sayısı çok artarsa toplu bir uç nokta gerekir.

### Favori detayının bağlantı yokken açılması

**Neden ekledim:** Denetim sırasında detay zaten geliyor; saklamak ek istek gerektirmiyor.
**Ne kazandırdı:** Kullanıcı favori ilanın açıklamasını internetsiz de okuyabiliyor.

### API adresinin kendiliğinden bulunması

**Neden ekledim:** Gerçek telefonda denemek için IP adresini koda yazmak gerekiyordu ve adres ağ değişince bozuluyor.
**Ne kazandırdı:** Adres Expo geliştirme sunucusundan türetiliyor; projeyi klonlayan biri ayar yapmadan çalıştırabiliyor. → `src/api/config.ts`
**Bedeli:** API ile Expo aynı bilgisayarda çalışmalı. Değilse `EXPO_PUBLIC_API_URL` verilmeli.

### GitHub Actions

**Neden ekledim:** "Temiz bilgisayarda çalışmalı" koşulunu yalnızca kendi bilgisayarımda deneyerek gösteremem.
**Ne kazandırdı:** Her push'ta temiz bir makinede kurulum, tip denetimi, lint ve testler çalışıyor.

## Bilerek yapmadıklarım

- **Listeyi çevrimdışı saklamak:** Eski ilanları güncelmiş gibi göstermemek için. Vaka da yalnızca favorileri istiyor.
- **Koyu tema ve animasyonlar:** Temel akışlara katkısı olmadığı için.
