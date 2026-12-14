# Podly

Bilim podcast'lerini listeleyen bir React Native + Expo uygulaması.

## Ödev bilgileri

| | |
|---|---|
| Öğrenci no | G221210020 |
| Ders | BSM447 Mobil Uygulama Geliştirme |
| Konu | K27 · Podcast ve Sesli Kitap (iTunes Search API) |
| Varyant | a · Bilim podcast'leri: `https://itunes.apple.com/search?limit=25&term=science&entity=podcast` |
| Ek kural | 6 · 10'ar 10'ar gösterme |
| Kalıcılık | AsyncStorage |

## Ekranlar ve özellikler

**Liste**
- Açılışta 25 bilim podcast'i iTunes Search API'den çekilir. Yüklenirken "Yükleniyor…" gösterilir, veriler alınamazsa "Bağlantı yok, veriler alınamadı." mesajı ve "Tekrar dene" düğmesi çıkar.
- Arama kutusu podcast adına göre filtreler (büyük/küçük harf fark etmez).
- Tür çipleri ("Tümü" ve verideki türler, alfabetik) listeyi türe göre filtreler.
- Her satırda kapak görseli, podcast adı ve yapımcı vardır. Satıra dokununca Detay açılır.
- **Kural 6:** İlk 10 kayıt gösterilir. 10 kayıt daha eklemenin iki yolu vardır; hangisinin kullanılacağı Ayarlar'daki "Kaydırınca yükle" anahtarıyla seçilir:
  - Kapalı (varsayılan): listenin sonunda "Daha fazla" düğmesi çıkar, her basışta 10 kayıt eklenir. Gizli kayıt kalmayınca düğme kaybolur.
  - Açık: düğme yoktur, listenin sonuna yaklaşınca 10 kayıt otomatik eklenir.
  - Arama metni veya seçili tür değişince liste tekrar ilk 10 kayda döner.

**Detay**
- Büyük kapak görseli, podcast adı ve yapımcı.
- Simgeli bilgi satırları: tür, bölüm sayısı ve son bölümün tarihi ("x gün önce").
- "Apple Podcasts'ta aç" düğmesi podcast'in Apple Podcasts sayfasını açar.
- "Kaydet" / "Kaydedilenlerden çıkar" düğmesi podcast'i kaydedilenlere ekler veya çıkarır.

**Kaydedilenler**
- Kaydedilen podcast'ler kaydedilme sırasıyla listelenir. Dokununca Detay açılır.
- Liste boşsa "Henüz kayıt yok" yazar.

**Ayarlar**
- "Kaydırınca yükle" anahtarı (yukarıdaki kural 6 açıklamasına bakın). Altındaki gri metin seçili modu açıklar.
- "Kaynaklar" bölümünde veri ve simge kaynakları yer alır. Uygulama simgesi satırına dokununca Flaticon sayfası açılır.

**Kalıcılık (AsyncStorage)**
- `saved-podcasts`: kaydedilen podcast'lerin listesi, `JSON.stringify` ile JSON metni olarak saklanır.
- `load-on-scroll`: yükleme modu, `'true'` veya `'false'` metni olarak saklanır.
- İkisi de uygulama açılırken okunur ve her değişiklikte hemen yazılır. Uygulama kapatılıp açıldığında kayıtlar ve ayar korunur.

## Ekran görüntüleri

<table>
  <tr>
    <td align="center"><img src="docs/media/app-list.png" width="250" alt="Liste ekranı"><br>Liste</td>
    <td align="center"><img src="docs/media/app-details.png" width="250" alt="Detay ekranı"><br>Detay</td>
  </tr>
  <tr>
    <td align="center"><img src="docs/media/app-saved.png" width="250" alt="Kaydedilenler ekranı"><br>Kaydedilenler</td>
    <td align="center"><img src="docs/media/app-settings.png" width="250" alt="Ayarlar ekranı"><br>Ayarlar</td>
  </tr>
</table>

## APK ve ekran kaydı

- APK: https://github.com/ayhan-dalkiran/bsm447-odev-g221210020/releases/download/v1.0.0/podly-v1.0.0.apk
- Ekran kaydı: https://github.com/ayhan-dalkiran/bsm447-odev-g221210020/releases/download/v1.0.0/app-recording-full.mp4

## Çalıştırma

Uygulama Expo SDK 58 kullanır.

```bash
cd src
npm install
npx expo start
```

Terminalde çıkan QR kodu telefondaki Expo Go uygulamasıyla okutun.

## Kullanılan teknolojiler

- Expo SDK 58, React Native 0.88, React 19, TypeScript
- React Navigation 7 (alt sekmeler ve native stack)
- @react-native-async-storage/async-storage
- @expo/vector-icons (Ionicons)

## Kaynaklar

- Podcast verileri: iTunes Search API (Apple)
- Simgeler: Ionicons (@expo/vector-icons)
- Uygulama simgesi: [Microphone icons created by Magnific - Flaticon](https://www.flaticon.com/free-icons/microphone)

Orijinal simge dosyası `external-assets/app-icon/` klasöründedir.
