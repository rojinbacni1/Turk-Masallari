// Dilden Dile: API bağlantısı
// Sayfa iki kaynaktan canlı bilgi alır. İkisi de MediaWiki API kullanır, ücretsizdir, üyelik ya da anahtar istemez:
//   1) Vikisözlük: masalda geçen eski kelimenin anlamı
//   2) Vikipedi:   masalın ya da kahramanın kültürdeki yeri

const VIKISOZLUK = "https://tr.wiktionary.org";
const VIKIPEDI   = "https://tr.wikipedia.org";
const bellek = {};                       // aynı şey ikinci kez istenirse yeniden indirilmez

// Verilen başlığın düz metnini API'den ister ve gelen JSON'daki sayfayı döndürür.
async function vikiGetir(site, baslik, ekler){
  const anahtar = site + baslik;
  if(bellek[anahtar]) return bellek[anahtar];
  const adres = site + "/w/api.php?" + new URLSearchParams({
    action:"query", format:"json", formatversion:"2",
    origin:"*",                          // başka bir siteden (bizim sayfamızdan) istek yapma izni
    prop:"extracts", explaintext:"1", redirects:"1",
    titles:baslik, ...ekler
  });
  const yanit = await fetch(adres);
  if(!yanit.ok) throw new Error("API yanıtı: " + yanit.status);
  const veri = await yanit.json();
  const sayfa = veri.query.pages[0];
  bellek[anahtar] = sayfa;
  return sayfa;
}

// Vikisözlük maddesi uzun bir metindir. İçinden yalnızca Türkçe anlam satırlarını ayıklar.
function anlamlariAyikla(metin, kelime){
  const TURLER = ["Ad", "Ön ad", "Eylem", "Belirteç", "Ünlem"];
  const anlamlar = [];
  let turkce = false, tur = "", ilkSatir = false, kucukBaslar = null;
  for(const ham of metin.split("\n")){
    const satir = ham.trim();
    if(!satir) continue;
    const b = satir.match(/^(=+)\s*(.+?)\s*=+$/);
    if(b){                                               // "== Türkçe ==", "=== Ad ===" gibi başlıklar
      if(b[1].length === 2) turkce = (b[2] === "Türkçe");
      else { tur = TURLER.includes(b[2]) ? b[2] : ""; ilkSatir = true; kucukBaslar = null; }
      continue;
    }
    if(!turkce || !tur) continue;
    if(ilkSatir){ ilkSatir = false; continue; }          // ilk satır kelimenin kendisidir
    if(satir.length < 4 || satir === kelime) continue;
    if(/^["“'‘:]|^(eş|zıt) anlaml|\s[-–]\s\p{Lu}/iu.test(satir)) continue;  // alıntı ve eş anlamlı satırları
    // Anlamlar küçük harfle ya da "(alan)" ile başlıyorsa, büyük harfle başlayan satırlar örnek cümledir.
    const buyuk = /^\p{Lu}/u.test(satir);
    if(kucukBaslar === null) kucukBaslar = !buyuk;
    if(kucukBaslar && buyuk) continue;
    anlamlar.push(satir.replace(/:$/, ""));
  }
  return anlamlar;
}

async function kelimeAnlami(kelime){
  const sayfa = await vikiGetir(VIKISOZLUK, kelime, {});
  if(sayfa.missing) return null;
  const anlamlar = anlamlariAyikla(sayfa.extract || "", sayfa.title).slice(0, 2);
  return anlamlar.length ? {
    anlamlar, adres: VIKISOZLUK + "/wiki/" + encodeURIComponent(sayfa.title)
  } : null;
}

// Uzun Vikipedi girişinden ilk birkaç cümleyi alır.
function ilkCumleler(metin, n){
  return metin.replace(/\s+/g, " ").trim().split(/(?<=[.!?])\s+(?=\p{Lu})/u).slice(0, n).join(" ");
}

async function masalinArdi(baslik){
  const sayfa = await vikiGetir(VIKIPEDI, baslik, {
    prop:"extracts|pageimages", exintro:"1", pithumbsize:"400"
  });
  if(sayfa.missing || !sayfa.extract) return null;
  return {
    baslik: sayfa.title,
    ozet: ilkCumleler(sayfa.extract, 3),
    resim: sayfa.thumbnail ? sayfa.thumbnail.source : null,
    adres: VIKIPEDI + "/wiki/" + encodeURIComponent(sayfa.title.replaceAll(" ", "_"))
  };
}
