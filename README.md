# fatmatutumlu.com

Fatma Tutumlu'nun yakın çağ tarihi üzerine yazılarının yayımlandığı site.
Site [Eleventy](https://www.11ty.dev/) ile derlenir; `main` dalına yapılan her değişiklikten sonra GitHub Actions siteyi otomatik olarak yayınlar (1–2 dakika).

> Bu depo yalnızca **fatmatutumlu.com** içindir. mehmethilmitutumlu.com ayrı bir depodadır (`Hilmitutumlu/mehmethilmitutumlu.com`); ikisini karıştırmayın.

## Yazı eklemek: kolay yol (web paneli)

1. <https://app.pagescms.org> adresine gidin ve **GitHub hesabıyla giriş yapın**.
2. `Hilmitutumlu/fatmatutumlu.com` deposunu seçin.
3. Soldaki **Yazılar** bölümünde **Add an entry** ile yeni yazı açın.
4. Başlık, yayın tarihi ve kategoriyi doldurun, yazıyı **Yazı** alanına yazın (kalın, italik, başlık, alıntı, liste, görsel ekleme düğmeleri var).
5. **Save** ile kaydedin. Birkaç dakika içinde sitede görünür.

- Yazıyı henüz yayımlamak istemiyorsanız **Taslak** kutusunu işaretleyin.
- Hakkımda sayfasının metni de aynı panelde, **Hakkımda sayfası** bölümündedir.
- Panelden yüklenen görseller `src/assets/gorseller/yazilar/` klasörüne gider; site derlenirken otomatik olarak küçültülür.

## Yazı eklemek: GitHub üzerinden

1. Depoda `src/yazilar/` klasörünü açın.
2. **Add file → Create new file** seçin.
3. Dosya adını tarih ve kısa başlıkla verin: `2026-12-05-tanzimat-fermani.md`
   (Adres `/yazilar/tanzimat-fermani/` olur.)
4. İçeriği şöyle yazın:

   ```markdown
   ---
   title: Tanzimat Fermanı ve Osmanlı'da yenileşme
   date: 2026-12-05
   kategori: Osmanlı Tarihi
   ---

   Yazının ilk paragrafı. (İlk harf sayfada süslü büyük harf olarak görünür.)

   İkinci paragraf. Paragraflar arasında bir boş satır bırakın.

   > Belgeden ya da kitaptan alıntılar için satırın başına > koyun.

   ## Ara başlık

   Dipnot eklemek için metnin içine [^1] yazın.

   [^1]: Kaynak: Yazar, *Eser Adı*, Yayınevi, Yıl, s. 12.
   ```

5. **Commit changes** ile kaydedin.

Bir yazıyı yayımlamadan saklamak için başlığın altına `taslak: true` satırını ekleyin.

## Sitede neyi nerede değiştirirsiniz

- `src/_data/site.json`: site adı, slogan, açıklama
- `src/_data/zaman.json`: ana sayfadaki "Yakın Çağ'dan Kilometre Taşları" çizelgesi
- `src/_data/gorseller.json`: süs levhaları (19. yüzyıl ve 1925 tarihli kamu malı gravürler, Wikimedia Commons)
- `src/hakkimda.md`: Hakkımda sayfası
- `src/index.njk`: ana sayfa
- `src/assets/css/site.css`: renkler ve görünüm (gül kurusu & sepya)
- `src/_includes/partials/ikonlar.njk`: elle çizilmiş kelebek, arı, böcek, yusufçuk, gül ve defne çizimleri

## Alan adı

`fatmatutumlu.com` Wix'te kayıtlıdır; DNS kayıtları GitHub Pages'e yönlendirilmiştir:

| Tür   | Ad  | Değer                   |
|-------|-----|-------------------------|
| A     | @   | 185.199.108.153         |
| A     | @   | 185.199.109.153         |
| A     | @   | 185.199.110.153         |
| A     | @   | 185.199.111.153         |
| CNAME | www | hilmitutumlu.github.io  |

## Bilgisayarda çalıştırmak

```bash
npm install
npm run serve   # http://localhost:8080
```
