# Dilden Dile: Türk Masalları Derlemesi

Medipol Üniversitesi, Görsel İletişim Tasarımı, **Programlamaya Giriş** dersi final projesi.

**Hazırlayan:** Rojin Esma Bacni
**Canlı sayfa:** https://rojinbacni1.github.io/Turk-Masallari/
**Metin analizi (Google Colab):** [masallarin_dili.ipynb](https://colab.research.google.com/github/rojinbacni1/Turk-Masallari/blob/main/masallarin_dili.ipynb)
**Final videosu:** https://youtu.be/9mA9SuWupec
**Vize videosu:** https://youtu.be/Gs1zI0n4LDw

## Proje nedir?

Türk halk anlatı geleneğinden seçilmiş **8 masalın** okunabildiği bir web sitesi. Vizede amaç masalları rahat okutmaktı. Finalde site okura bir adım daha attırıyor: masalın **dilini**, **eski kelimelerini** ve **kültürdeki yerini** de gösteriyor.

## Finalde ne eklendi, neden?

| Ekleme | Nereden geliyor? | Okura ne kazandırıyor? |
|---|---|---|
| **Masalların Dili** sayfası | Google Colab'deki metin analizi | Sekiz masalın ortak dünyasını tek bakışta gösterir |
| **Bu masalın dili** (her masalın altında) | Aynı analiz | Kelime portresi, anahtar kelimeler ve dili en yakın masal önerisi |
| **Tıklanabilir eski kelimeler** | Vikisözlük API | *Kalbur, nalbant, derviş* gibi kelimelerin anlamı masaldan çıkmadan açılır |
| **Masalın ardında** | Vikipedi API | Kahramanın kültürdeki yerini anlatır |
| Telefon düzeni ve canlı yayın | GitHub Pages | Vizede telefonda açılamayan sayfa artık bir bağlantıyla açılır |

## Parçalar birbirine nasıl bağlı?

```
masallar.js ──► Google Colab notebook'u ──► analiz.js + bulutlar/ ──► web sitesi
 (metinler)      (Python ile analiz)          (sonuçlar)                   │
     └────────────────────────────────────────────────────────────────────►│
                                    Vikisözlük ve Vikipedi API ◄──────────►│
```

Eski kelimeleri Colab'deki analiz bulur, site onları tıklanabilir yapar, anlamlarını API getirir.

## Metin analizi

Notebook: `masallarin_dili.ipynb`. Kullanılan kütüphaneler: pandas, NLTK, simplemma, scikit-learn, matplotlib, seaborn, plotly, wordcloud, Pillow.

1. **Temizleme ve kök bulma:** *devin, devi, devmiş* tek kelime (*dev*) sayılır.
2. **Kelime sıklığı:** en çok geçen kelime *dev* (39), en yaygınlardan biri *padişah* (24 kez, 5 masalda).
3. **Anahtar kelime çıkarımı:** TF-IDF.
4. **Karşılaştırma:** kosinüs benzerliği, motif haritası, -miş'li anlatım oranı, kelime çeşitliliği.
5. **Görselleştirme:** grafikler, ısı haritaları, etkileşimli grafik ve her masalın kendi simgesi biçiminde kelime bulutu.

Sonuçlar bu derlemedeki sekiz kısa metin için geçerlidir, bütün Türk masalları için genelleme değildir.

## API entegrasyonu

**Hangi API?** Vikisözlük ve Vikipedi'nin kullandığı **MediaWiki API**. Ücretsizdir, üyelik ya da anahtar istemez, Türkçe içerik verir ve başka sitelerden gelen isteklere izin verir.

**Nasıl çalışıyor?** (`api.js`)

1. Okur bir kelimeye tıklar.
2. JavaScript `fetch` ile API'ye sorar: `https://tr.wiktionary.org/w/api.php?action=query&prop=extracts&titles=kalbur&format=json&origin=*`
3. API, maddeyi JSON olarak gönderir.
4. Kod uzun maddeden yalnızca Türkçe anlam satırlarını ayıklar.
5. Anlam, sitenin parşömen fişinde kaynak bağlantısıyla görünür.

İnternet yoksa masallar okunmaya devam eder, yalnızca bu bölümlerde kısa bir uyarı çıkar.

## Dosyalar

| Dosya | Görevi |
|---|---|
| `index.html` | Sayfanın iskeleti |
| `style.css` | Renkler, yazı, düzen ve telefon uyumu |
| `script.js` | Sayfanın işlevleri |
| `api.js` | Vikisözlük ve Vikipedi bağlantısı |
| `masallar.js` | Masal metinleri ve kaynakları |
| `analiz.js` | Colab'in ürettiği analiz sonuçları |
| `bulutlar/` | Colab'in ürettiği kelime bulutları |
| `gorseller/` | Masal kapakları |
| `masallarin_dili.ipynb` | Metin analizi notebook'u |

## Tasarım kararları

- **Renkler:** Bordo zemin, altın ve krem vurgular, siyah ve petrol mavisi. Grafikler ve kelime bulutları da bu paletle çizildi.
- **Motif kilimi:** Motif tablosu bilerek hazır bir ısı haritası gibi değil, sitenin kilim şeridindeki baklava biçimiyle tasarlandı.
- **Simge biçimli bulutlar:** Tepegöz'ün gözü, Zümrüdüanka'nın kanatları, Tahir ile Zühre'nin iki gülü. Şekiller hazır görsel değil, koddan çizildi.
- **Okuma önce gelir:** Eski kelimeler yalnızca ilk geçtikleri yerde ince noktalı çizgiyle işaretlenir. Analiz ve bilgi bölümleri masal bittikten sonra gelir.

## Vizeden gelen işlevler

Tür süzgeci, rastgele masal, kitaplık (devam ettiklerim, bitirdiklerim, favorilerim), okuma ilerlemesi, yazı boyutu, gece modu, sesli okuma, okuma süresi, klavye okları. Veriler tarayıcıda (`localStorage`) saklanır. İlk açılışta kitaplık boş görünmesin diye birkaç örnek kayıt vardır.

## Masallar ve kaynaklar

Masallar aşağıdaki kaynaklara dayanılarak **kendi cümlelerimizle yeniden yazılmıştır**. Her masalın altında da kaynak satırı bulunur.

1. **Keloğlan ve Dev:** İSEV, "Keloğlan Masalları", "Dev ile Keloğlan", https://www.isev.org.tr/wp-content/uploads/2015/12/keloglan_isev.pdf (erişim: 2 Kasım 2026)
2. **Nasreddin Hoca Fıkraları** (1-10): Akşehir Belediyesi, http://aksehir.bel.tr/fikralar.pdf (erişim: 2 Kasım 2026)
3. **Tepegöz:** "Dede Korkut – Tepegöz", Masal Dünyası, https://masal-dunyasi.vercel.app/masallar/dede-korkut-tepegoz (erişim: 2 Kasım 2026)
4. **Tahir ile Zühre:** Derki, https://derki.net/tr/product/964/tahir-ile-zuhre (erişim: 2 Kasım 2026)
5. **Gökten Üç Elma Düştü:** "Gökten Düşen Üç Elma Masalı", Masal Oku, https://www.masaloku.net/gokten-dusen-uc-elma/ (erişim: 2 Kasım 2026)
6. **Zümrüdüanka:** Bahar Arvasi, "Zümrüdüanka Kuşu", Masal Dergisi, sayı 12, 2022, https://www.masaldergisi.com/sayilar/2022/sayi-12/zumruduanka-kusu/ (erişim: 2 Kasım 2026). Yazarın dayandığı kaynaklar: Tahir Alangu, Billur Köşk Masalları, YKY, 2022; Eflatun Cem Güney, Zümrütanka, Yelkovan Dizisi, 2007.
7. **Altın Saçlı Kız:** "Altın Saçlı Kız Masalı", Masal Oku, https://www.masaloku.net/altin-sacli-kiz-masali/ (erişim: 2 Kasım 2026)
8. **Karagöz ile Hacivat:** "Perde Gazeli", "Bayramlaşma Bayramı", "Kolay Şiir", Masal Oku, https://www.masaloku.net/kategori/karagoz-ve-hacivat/ (erişim: 2 Kasım 2026)

**API kaynakları:** Vikisözlük ve Vikipedi içerikleri CC BY-SA lisanslıdır, her alıntının altında bağlantısı bulunur.

## Yapay zekâ kullanımı

- **Kod:** Web sayfasının ve Colab notebook'unun kodu Claude (Anthropic) yardımıyla yazıldı.
- **Masal metinleri:** Kaynaklardaki hikâyeler Claude yardımıyla yeniden yazıldı.
- **Görseller:** Masal kapakları yapay zekâ ile üretildi. Kelime bulutları yapay zekâ görseli değildir, Python koduyla çizilir.
