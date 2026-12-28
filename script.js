// Dilden Dile: Türk Masalları Derlemesi, sayfanın işlevleri
// Veriler başka dosyalardan gelir: MASALLAR (masallar.js), ANALIZ (analiz.js), API işlevleri (api.js)

const $ = id => document.getElementById(id);
let secili = 0;
let boyut = 1.2;     // rem
let grup = "Hepsi";  // seçili tür süzgeci
let donus = null;    // masala hangi kitaplık sayfasından gelindi (yoksa ana sayfa)

// Kitaplığım: favoriler, okuma yüzdesi ve bitirilenler tarayıcıda (localStorage) saklanır.
// İlk açılışta kitaplık boş görünmesin diye birkaç örnek kayıt konur.
const ORNEK = {
  fav:["Tahir ile Zühre","Keloğlan ve Dev"],
  ilerleme:{"Tepegöz":50,"Zümrüdüanka":75,"Altın Saçlı Kız":30},
  bitti:["Nasreddin Hoca Fıkraları","Karagöz ile Hacivat"]
};
let durum = null;
try{ durum = JSON.parse(localStorage.getItem("masalDurum")); }catch(e){}
if(!durum) durum = JSON.parse(JSON.stringify(ORNEK));
function kaydet(){ try{ localStorage.setItem("masalDurum", JSON.stringify(durum)); }catch(e){} }

// Kapak resmi
function resimHtml(m){
  return '<img src="' + m.gorsel + '" alt="">';
}

// 1) Ana sayfa: her masal için bir kapak.
const kartlar = MASALLAR.map((m, i) => {
  const b = document.createElement("button");
  b.className = "kart " + (i % 2 === 0 ? "siyah" : "petrol");
  b.innerHTML = '<em class="rozet" hidden>Favori</em>' + resimHtml(m) +
                '<span><strong>' + m.baslik + '</strong><small>' + m.tur + '</small></span>';
  b.onclick = () => { donus = null; masalAc(i); };
  $("raf").appendChild(b);
  return b;
});

// 2) Tür süzgeci ve favori rozeti
function suz(){
  MASALLAR.forEach((m, i) => {
    kartlar[i].querySelector(".rozet").hidden = !durum.fav.includes(m.baslik);
    kartlar[i].hidden = !(grup === "Hepsi" || m.grup === grup);
  });
}
["Hepsi", ...new Set(MASALLAR.map(m => m.grup))].forEach(ad => {
  const b = document.createElement("button");
  b.textContent = ad;
  if(ad === grup) b.className = "aktif";
  b.onclick = () => {
    grup = ad;
    document.querySelectorAll("#turler button").forEach(x => x.className = (x === b ? "aktif" : ""));
    suz();
  };
  $("turler").appendChild(b);
});

// 3) Kitaplığım: devam ettiklerim, bitirdiklerim, favorilerim
const BASLIKLAR = {devam:"Devam ettiklerim", bitti:"Bitirdiklerim", fav:"Favorilerim"};
function devamAdlari(){ return Object.keys(durum.ilerleme).filter(a => !durum.bitti.includes(a)); }
function liste(tur){ return tur === "devam" ? devamAdlari() : tur === "bitti" ? durum.bitti : durum.fav; }
function kitapCiz(){                     // soldaki düğmelerin yanındaki sayıları güncelle
  $("nDevam").textContent = devamAdlari().length;
  $("nBitti").textContent = durum.bitti.length;
  $("nFav").textContent = durum.fav.length;
  suz();
}

// Düğmeye basınca yeni bir sayfa açılır: ana sayfa gibi kapaklar, altında okuma durumu
function kitapSayfasiAc(tur){
  $("anasayfa").hidden = true;
  $("okuma").hidden = true;
  $("kitapSayfa").hidden = false;
  $("kitapBaslik").textContent = BASLIKLAR[tur];
  const raf = $("kitapRaf");
  raf.innerHTML = "";
  const adlar = liste(tur);
  if(!adlar.length) raf.innerHTML = '<p class="bosyazi">Burada henüz masal yok.</p>';
  adlar.forEach(ad => {
    const i = MASALLAR.findIndex(m => m.baslik === ad);
    if(i < 0) return;
    const m = MASALLAR[i];
    const bitti = durum.bitti.includes(ad);
    const y = bitti ? 100 : Math.min(100, Math.max(0, Math.round(Number(durum.ilerleme[ad]) || 0)));
    let yazi = "%" + y + " okundu, %" + (100 - y) + " kaldı";
    if(bitti) yazi = "Bitirdin, %100 tamamlandı";
    else if(tur === "fav" && !(ad in durum.ilerleme)) yazi = "Henüz başlamadın";

    const kutu = document.createElement("div");
    kutu.className = "kutu";
    const b = document.createElement("button");
    b.className = "kart " + (i % 2 === 0 ? "siyah" : "petrol");
    b.title = m.baslik;                                   // üzerine gelince ad görünür
    b.setAttribute("aria-label", m.baslik);
    b.innerHTML = resimHtml(m);
    b.onclick = () => { donus = tur; masalAc(i); };
    const alt = document.createElement("div");
    alt.className = "durum";
    alt.innerHTML = '<div class="cubuk"><i style="width:' + y + '%"></i></div>' + yazi;
    kutu.appendChild(b);
    kutu.appendChild(alt);
    raf.appendChild(kutu);
  });
  window.scrollTo(0, 0);
}
document.querySelectorAll(".kitapdugme").forEach(b => b.onclick = () => kitapSayfasiAc(b.dataset.tur));
$("kitapGeri").onclick = () => {
  $("kitapSayfa").hidden = true;
  $("anasayfa").hidden = false;
  window.scrollTo(0, 0);
};

// 4) Masalı okuma sayfasında göster
function masalAc(i){
  secili = i;
  const m = MASALLAR[i];
  $("anasayfa").hidden = true;
  $("kitapSayfa").hidden = true;
  $("okuma").hidden = false;
  $("geri").textContent = donus ? "Geri" : "Ana sayfa";   // "dil": Masalların Dili sayfasından gelindi
  $("dil").hidden = true;
  sozlukKapat();
  $("resim").src = m.gorsel;
  $("baslik").textContent = m.baslik;
  $("tur").textContent = m.tur;
  $("metin").innerHTML = "";
  const gorulen = new Set();                         // her eski kelime masalda bir kez işaretlenir
  m.metin.split("\n\n").forEach(par => {            // boş satırla ayrılan her bölüm bir paragraf
    const baslikMi = par.startsWith("# ");               // "# " ile başlayan bölüm alt başlık olur
    const p = document.createElement(baslikMi ? "h3" : "p");
    if(baslikMi) p.textContent = par.slice(2);
    else kelimeleriBagla(p, par, ANALIZ.masallar[m.id].eski, gorulen);
    $("metin").appendChild(p);
  });
  $("kaynak").textContent = m.kaynak ? "Kaynak: " + m.kaynak : "";
  const kelime = m.metin.split(/\s+/).length;          // okuma süresi tahmini
  $("sure").textContent = "Yaklaşık " + Math.max(1, Math.round(kelime / 180)) + " dk okuma";
  if(!durum.bitti.includes(m.baslik) && !(m.baslik in durum.ilerleme)){
    durum.ilerleme[m.baslik] = 5;                      // açılınca "devam ettiklerim"e girer
    kaydet();
  }
  masalDiliCiz(m);                                   // metin analizi bölümü
  masalinArdiCiz(m);                                 // Vikipedi API bölümü
  kitapCiz(); butonlariGuncelle();
  if("speechSynthesis" in window){ speechSynthesis.cancel(); $("dinle").textContent = "Dinle"; }
  $("onceki").hidden = (i === 0);
  $("sonraki").hidden = (i === MASALLAR.length - 1);
  window.scrollTo(0, 0);
}

// 5) Okuma yüzdesi: sayfa kaydırıldıkça artar, sona gelince masal "bitirdiklerim"e geçer
window.addEventListener("scroll", () => {
  if($("okuma").hidden) return;
  const ad = MASALLAR[secili].baslik;
  if(durum.bitti.includes(ad)) return;
  const kutu = $("metin").getBoundingClientRect();   // yalnızca masal metni ölçülür, alttaki bölümler sayılmaz
  const y = Math.max(0, Math.min(100, Math.round((window.innerHeight - kutu.top) / kutu.height * 100)));
  if(y > (durum.ilerleme[ad] || 0)){
    if(y >= 97){ okudumDegistir(); return; }
    durum.ilerleme[ad] = y; kaydet(); kitapCiz();
  }
});

// 6) Favori ve "Okudum" düğmeleri
function butonlariGuncelle(){
  const ad = MASALLAR[secili].baslik;
  $("favori").textContent = durum.fav.includes(ad) ? "Favoriden çıkar" : "Favorilere ekle";
  $("okudum").textContent = durum.bitti.includes(ad) ? "Okundu (geri al)" : "Okudum";
}
$("favori").onclick = () => {
  const ad = MASALLAR[secili].baslik;
  durum.fav = durum.fav.includes(ad) ? durum.fav.filter(x => x !== ad) : [...durum.fav, ad];
  kaydet(); kitapCiz(); butonlariGuncelle();
};
function okudumDegistir(){
  const ad = MASALLAR[secili].baslik;
  if(durum.bitti.includes(ad)){ durum.bitti = durum.bitti.filter(x => x !== ad); durum.ilerleme[ad] = 5; }
  else { durum.bitti.push(ad); delete durum.ilerleme[ad]; }
  kaydet(); kitapCiz(); butonlariGuncelle();
}
$("okudum").onclick = okudumDegistir;

// 7) Gezinme: ana sayfa, önceki/sonraki, rastgele masal, klavye okları
$("geri").onclick = () => {
  if("speechSynthesis" in window) speechSynthesis.cancel();
  $("okuma").hidden = true;
  sozlukKapat();
  if(donus === "dil") dilSayfasiAc();
  else if(donus){ kitapSayfasiAc(donus); }
  else { $("anasayfa").hidden = false; window.scrollTo(0, 0); }
};
$("onceki").onclick = () => masalAc(secili - 1);
$("sonraki").onclick = () => masalAc(secili + 1);
document.addEventListener("keydown", e => {
  if(e.key === "Escape") sozlukKapat();
  if($("okuma").hidden) return;
  if(e.key === "ArrowRight" && secili < MASALLAR.length - 1) masalAc(secili + 1);
  if(e.key === "ArrowLeft" && secili > 0) masalAc(secili - 1);
});
$("rastgele").onclick = () => { donus = null; masalAc(Math.floor(Math.random() * MASALLAR.length)); };

// 8) Yazı boyutu
function boyutDegistir(fark){
  boyut = Math.min(1.8, Math.max(1, boyut + fark));
  document.documentElement.style.setProperty("--boyut", boyut + "rem");
}
$("buyut").onclick = () => boyutDegistir(0.1);
$("kucult").onclick = () => boyutDegistir(-0.1);

// 9) Gece modu (sağ üst köşe), seçim hatırlanır
function geceYaz(){
  const gece = document.body.classList.contains("gece");
  $("gece").textContent = gece ? "Gündüz" : "Gece";
  try{ localStorage.setItem("gece", gece ? "1" : "0"); }catch(e){}
}
$("gece").onclick = () => { document.body.classList.toggle("gece"); geceYaz(); };
try{ if(localStorage.getItem("gece") === "1") document.body.classList.add("gece"); }catch(e){}
geceYaz();

// 10) Sesli okuma
if(!("speechSynthesis" in window)) $("dinle").hidden = true;
$("dinle").onclick = () => {
  if(speechSynthesis.speaking){ speechSynthesis.cancel(); $("dinle").textContent = "Dinle"; return; }
  const u = new SpeechSynthesisUtterance(MASALLAR[secili].metin);
  u.lang = "tr-TR";
  u.onend = () => { $("dinle").textContent = "Dinle"; };
  speechSynthesis.speak(u);
  $("dinle").textContent = "Durdur";
};

/* ===================== FİNAL EKLERİ ===================== */

// 11) Eski kelimeleri tıklanabilir yap. Hangi kelimelerin eski olduğu analizden (ANALIZ...eski) gelir.
function kelimeleriBagla(p, yazi, eski, gorulen){
  yazi.split(/([a-zçğıöşüâîû]+)/i).forEach(parca => {
    const kelime = eski[parca.toLocaleLowerCase("tr")];
    if(kelime && !gorulen.has(kelime)){
      gorulen.add(kelime);
      const b = document.createElement("button");
      b.className = "eskikelime";
      b.textContent = parca;
      b.onclick = () => sozlukAc(kelime, b);
      p.appendChild(b);
    } else p.appendChild(document.createTextNode(parca));
  });
}

// 12) Sözlük fişi: kelimeyi Vikisözlük API'ye sorar, gelen anlamı gösterir
let sonDugme = null, sonKelime = "";
function yaziEkle(kutu, etiket, yazi, sinif){          // gelen veri HTML olarak değil düz yazı olarak eklenir
  const e = document.createElement(etiket);
  e.textContent = yazi;
  if(sinif) e.className = sinif;
  kutu.appendChild(e);
  return e;
}
function alintiEkle(kutu, once, ad, adres){
  const p = yaziEkle(kutu, "p", once, "alinti");
  const a = yaziEkle(p, "a", ad);
  a.href = adres; a.target = "_blank"; a.rel = "noopener";
}
async function sozlukAc(kelime, dugme){
  sozlukKapat();
  sonDugme = dugme; sonKelime = kelime;
  dugme.classList.add("acik");
  $("sozlukKelime").textContent = kelime;
  $("sozlukIcerik").textContent = "Sözlüğe bakılıyor…";
  $("sozluk").hidden = false;
  let sonuc = null, hata = false;
  try{ sonuc = await kelimeAnlami(kelime); }catch(e){ hata = true; }
  if(sonKelime !== kelime) return;                     // bu arada başka kelimeye tıklandıysa bekleyen yanıtı atla
  const kutu = $("sozlukIcerik");
  kutu.textContent = "";
  if(hata) yaziEkle(kutu, "p", "Sözlüğe ulaşılamadı. İnternet bağlantını kontrol edip yeniden dene.");
  else if(!sonuc) yaziEkle(kutu, "p", "Bu kelime Vikisözlük’te bulunamadı.");
  else {
    const ol = document.createElement(sonuc.anlamlar.length > 1 ? "ol" : "p");
    if(ol.tagName === "P") ol.textContent = sonuc.anlamlar[0];
    else sonuc.anlamlar.forEach(a => yaziEkle(ol, "li", a));
    kutu.appendChild(ol);
    alintiEkle(kutu, "Kaynak: ", "Vikisözlük (CC BY-SA)", sonuc.adres);
  }
}
function sozlukKapat(){
  $("sozluk").hidden = true;
  if(sonDugme) sonDugme.classList.remove("acik");
  sonDugme = null; sonKelime = "";
}
$("sozlukKapat").onclick = () => { const d = sonDugme; sozlukKapat(); if(d) d.focus({preventScroll:true}); };

// 13) "Masalın ardında": masalın ya da kahramanın kültürdeki yerini Vikipedi API'den getirir
async function masalinArdiCiz(m){
  const kutu = $("viki");
  kutu.textContent = "Vikipedi’den bilgi geliyor…";
  let bilgi = null, hata = false;
  try{ bilgi = await masalinArdi(m.vikipedi); }catch(e){ hata = true; }
  if(MASALLAR[secili] !== m) return;                   // okur başka masala geçtiyse eski yanıtı yazma
  kutu.textContent = "";
  if(!bilgi){
    yaziEkle(kutu, "p", hata ? "Vikipedi’ye ulaşılamadı. İnternet bağlantısı gelince masalı yeniden aç."
                             : "Bu masal için Vikipedi’de bilgi bulunamadı.");
    return;
  }
  if(bilgi.resim){
    const img = document.createElement("img");
    img.src = bilgi.resim; img.alt = bilgi.baslik;
    img.onerror = () => img.remove();
    kutu.appendChild(img);
  }
  if(m.vikiNot) yaziEkle(kutu, "p", m.vikiNot);
  yaziEkle(kutu, "p", bilgi.ozet);
  alintiEkle(kutu, "Kaynak: ", "Vikipedi, “" + bilgi.baslik + "” (CC BY-SA)", bilgi.adres);
}

// 14) "Bu masalın dili": Colab'deki analizin bu masala ait sonuçları
function masalDiliCiz(m){
  const a = ANALIZ.masallar[m.id];
  $("bulut").src = "bulutlar/" + m.id + ".png";
  $("bulut").alt = m.baslik + " kelime bulutu. Öne çıkanlar: " + a.anahtar.join(", ");
  $("dilOzet").textContent = a.kelime + " kelimede " + a.farkli + " farklı kök. Bir cümle ortalama " +
                             Math.round(a.cumleUzunlugu) + " kelime, cümlelerin %" + a.mis + "’" + ek(a.mis) + " ‑miş ile bitiyor.";
  $("anahtarlar").textContent = "";
  a.anahtar.forEach(k => {
    const b = yaziEkle($("anahtarlar"), "button", k, "cip");
    b.onclick = () => sozlukAc(k, b);
  });
  const j = MASALLAR.findIndex(x => x.id === a.yakin), y = MASALLAR[j];
  $("yakin").innerHTML = '<img src="' + y.gorsel + '" alt=""><span><span>Dili en yakın masal</span><strong>' + y.baslik +
                         '</strong><span>Ortak kelimeleri: ' + a.ortak.join(", ") + '</span></span>';
  $("yakin").onclick = () => masalAc(j);
}
function ek(sayi){                                     // yüzdenin sonuna gelen ek: %7'si, %92'si, %100'ü
  if(sayi === 100) return "ü";
  return ["ı","i","si","ü","ü","i","sı","si","i","u"][sayi % 10];
}

// 15) Masalların Dili sayfası
function dilSayfasiAc(){
  $("anasayfa").hidden = $("kitapSayfa").hidden = $("okuma").hidden = true;
  $("dil").hidden = false;
  window.scrollTo(0, 0);
}
$("dilAc").onclick = dilSayfasiAc;
$("dilGeri").onclick = () => { sozlukKapat(); $("dil").hidden = true; $("anasayfa").hidden = false; window.scrollTo(0, 0); };

function dilSayfasiCiz(){
  const t = ANALIZ.toplam, sayi = n => n.toLocaleString("tr-TR");
  $("davetSayi").textContent = sayi(t.kelime) + " kelime, " + ANALIZ.enSik[0].adet + " kez dev, " + ANALIZ.enSik[1].adet + " kez padişah var.";
  $("dilGiris").textContent = "Derlemedeki sekiz masalı " + sayi(t.kelime) + " kelimeye ayırıp saydık. Altından " + t.farkli +
                              " farklı kök, " + t.eski + " eski kelime ve ortak bir dünya çıktı: padişahlar, devler, elmalar ve yola düşen kahramanlar.";

  // a) En sık geçen kelimeler
  const enCok = ANALIZ.enSik[0].adet;
  ANALIZ.enSik.forEach(k => {
    const b = document.createElement("button");
    b.className = "satir";
    b.innerHTML = "<span>" + k.kelime + '</span><span class="iz"><i style="width:calc(var(--genis) * ' + (k.adet / enCok).toFixed(3) + ')"></i><small>' +
                  k.adet + " kez, " + k.masal_sayisi + " masalda</small></span>";
    b.onclick = () => sozlukAc(k.kelime, b);
    $("sikCubuk").appendChild(b);
  });

  // b) Motif kilimi: baklavanın alanı kelime sayısıyla orantılı
  const enBuyuk = Math.max(...MASALLAR.flatMap(m => ANALIZ.masallar[m.id].motif));
  let html = "<thead><tr><th></th>" + ANALIZ.motifler.map(x => '<th scope="col">' + x + "</th>").join("") + "</tr></thead><tbody>";
  MASALLAR.forEach(m => {
    html += '<tr><th scope="row">' + m.baslik + "</th>" + ANALIZ.masallar[m.id].motif.map((n, i) => {
      const r = Math.sqrt(n / enBuyuk) * 28;
      return '<td title="' + m.baslik + ", " + ANALIZ.motifler[i] + ": " + n + ' kez"><div class="' + (n < 7 ? "az" : "") + '">' +
        '<svg viewBox="-30 -30 60 60" aria-hidden="true"><path d="M0 -28L28 0L0 28L-28 0Z" fill="none" stroke="#d9b878" stroke-opacity=".28"/>' +
        '<path d="M0 ' + -r + "L" + r + " 0L0 " + r + "L" + -r + ' 0Z" fill="#d9b878"/></svg><b>' + n + "</b></div></td>";
    }).join("") + "</tr>";
  });
  $("kilimharita").innerHTML = html + "</tbody>";

  // c) -miş'li cümleler
  [...MASALLAR].sort((x, y) => ANALIZ.masallar[y.id].mis - ANALIZ.masallar[x.id].mis).forEach(m => {
    const v = ANALIZ.masallar[m.id].mis, d = document.createElement("div");
    d.className = "satir genisad";
    d.innerHTML = "<span>" + m.baslik + '</span><span class="iz"><i style="width:' + v * .85 + '%"></i><small>%' + v + "</small></span>";
    $("misCubuk").appendChild(d);
  });

  // d) Kelime bulutları
  MASALLAR.forEach((m, i) => {
    const b = document.createElement("button");
    b.innerHTML = '<img src="bulutlar/' + m.id + '.png" alt="" loading="lazy"><span>' + m.baslik + "</span>";
    b.onclick = () => { donus = "dil"; masalAc(i); };
    $("bulutlar").appendChild(b);
  });
}
dilSayfasiCiz();

kitapCiz();
