// Bu dosyayı Google Colab notebook'u (masallarin_dili.ipynb) üretir. Elle değiştirmeyin.
const ANALIZ = {
  "toplam": {
    "masal": 8,
    "kelime": 2069,
    "farkli": 653,
    "eski": 30
  },
  "enSik": [
    {
      "kelime": "dev",
      "adet": 39,
      "masal_sayisi": 3
    },
    {
      "kelime": "padişah",
      "adet": 24,
      "masal_sayisi": 5
    },
    {
      "kelime": "ev",
      "adet": 15,
      "masal_sayisi": 5
    },
    {
      "kelime": "baş",
      "adet": 13,
      "masal_sayisi": 5
    },
    {
      "kelime": "saç",
      "adet": 12,
      "masal_sayisi": 3
    },
    {
      "kelime": "yaş",
      "adet": 11,
      "masal_sayisi": 5
    },
    {
      "kelime": "altın",
      "adet": 11,
      "masal_sayisi": 3
    },
    {
      "kelime": "elma",
      "adet": 11,
      "masal_sayisi": 4
    },
    {
      "kelime": "kadın",
      "adet": 11,
      "masal_sayisi": 3
    },
    {
      "kelime": "çocuk",
      "adet": 10,
      "masal_sayisi": 4
    },
    {
      "kelime": "kardeş",
      "adet": 10,
      "masal_sayisi": 3
    },
    {
      "kelime": "taş",
      "adet": 10,
      "masal_sayisi": 4
    }
  ],
  "motifler": [
    "Saray",
    "Dev ve canavar",
    "Altın ve para",
    "Elma ve bahçe",
    "Hayvanlar",
    "Üç, yedi, kırk",
    "Aile"
  ],
  "masallar": {
    "keloglan": {
      "kelime": 404,
      "farkli": 196,
      "cumleUzunlugu": 10.4,
      "cesitlilik": 74,
      "mis": 100,
      "anahtar": [
        "dev",
        "yorgan",
        "at",
        "demir",
        "padişah",
        "para"
      ],
      "motif": [
        7,
        25,
        11,
        3,
        8,
        4,
        8
      ],
      "yakin": "tepegoz",
      "ortak": [
        "dev",
        "ev",
        "taş"
      ],
      "eski": {
        "kalbur": "kalbur",
        "orak": "orak",
        "çengel": "çengel",
        "buzağısını": "buzağı",
        "buzağı": "buzağı",
        "buzağıyı": "buzağı",
        "ahıra": "ahır",
        "muradına": "murat"
      }
    },
    "nasreddin": {
      "kelime": 360,
      "farkli": 179,
      "cumleUzunlugu": 12.9,
      "cesitlilik": 73,
      "mis": 96,
      "anahtar": [
        "komşu",
        "küp",
        "eşek",
        "pencere",
        "ev",
        "ayak"
      ],
      "motif": [
        0,
        0,
        3,
        0,
        6,
        0,
        4
      ],
      "yakin": "altin-sacli-kiz",
      "ortak": [
        "saç",
        "altın",
        "anne"
      ],
      "eski": {
        "küp": "küp",
        "küpte": "küp",
        "kerametin": "keramet",
        "baldızının": "baldız",
        "çırak": "çırak",
        "nalbant": "nalbant"
      }
    },
    "tepegoz": {
      "kelime": 242,
      "farkli": 158,
      "cumleUzunlugu": 10.1,
      "cesitlilik": 77,
      "mis": 92,
      "anahtar": [
        "dev",
        "göz",
        "oba",
        "yiğit",
        "ok",
        "cesaret"
      ],
      "motif": [
        0,
        14,
        0,
        0,
        1,
        1,
        4
      ],
      "yakin": "keloglan",
      "ortak": [
        "dev",
        "ev",
        "taş"
      ],
      "eski": {
        "yiğit": "yiğit",
        "obayı": "oba",
        "yiğitleri": "yiğit",
        "yiğitmiş": "yiğit",
        "obanın": "oba",
        "topuzunu": "topuz",
        "obaya": "oba"
      }
    },
    "tahir-zuhre": {
      "kelime": 201,
      "farkli": 131,
      "cumleUzunlugu": 9.1,
      "cesitlilik": 75,
      "mis": 100,
      "anahtar": [
        "padişah",
        "mezar",
        "sevgili",
        "beddua",
        "derviş",
        "düğün"
      ],
      "motif": [
        12,
        0,
        0,
        3,
        1,
        1,
        7
      ],
      "yakin": "uc-elma",
      "ortak": [
        "padişah",
        "elma",
        "gül"
      ],
      "eski": {
        "veziri": "vezir",
        "derviş": "derviş",
        "dervişin": "derviş",
        "zindanına": "zindan",
        "zindanın": "zindan",
        "köşkünün": "köşk",
        "muhafızlar": "muhafız",
        "beddua": "beddua",
        "bedduanın": "beddua",
        "hançerlemiş": "hançer"
      }
    },
    "uc-elma": {
      "kelime": 139,
      "farkli": 85,
      "cumleUzunlugu": 9.9,
      "cesitlilik": 67,
      "mis": 71,
      "anahtar": [
        "elma",
        "bahçe",
        "padişah",
        "ağaç",
        "filiz",
        "dil"
      ],
      "motif": [
        5,
        0,
        0,
        16,
        0,
        4,
        5
      ],
      "yakin": "tahir-zuhre",
      "ortak": [
        "padişah",
        "elma",
        "gül"
      ],
      "eski": {
        "muradı": "murat"
      }
    },
    "zumruduanka": {
      "kelime": 295,
      "farkli": 143,
      "cumleUzunlugu": 9.8,
      "cesitlilik": 71,
      "mis": 97,
      "anahtar": [
        "şehzade",
        "dev",
        "kuyu",
        "ip",
        "koyun",
        "kuş"
      ],
      "motif": [
        15,
        10,
        0,
        7,
        11,
        7,
        15
      ],
      "yakin": "keloglan",
      "ortak": [
        "dev",
        "kardeş",
        "padişah"
      ],
      "eski": {
        "şehzade": "şehzade",
        "ejderha": "ejderha",
        "ejderhayı": "ejderha",
        "mıhlamış": "mıhlamak",
        "tulum": "tulum",
        "muradına": "murat"
      }
    },
    "altin-sacli-kiz": {
      "kelime": 240,
      "farkli": 142,
      "cumleUzunlugu": 12.6,
      "cesitlilik": 73,
      "mis": 95,
      "anahtar": [
        "saç",
        "kadın",
        "anne",
        "çiçek",
        "altın",
        "tel"
      ],
      "motif": [
        2,
        1,
        5,
        7,
        0,
        1,
        8
      ],
      "yakin": "uc-elma",
      "ortak": [
        "kadın",
        "çiçek",
        "bahçe"
      ],
      "eski": {
        "mendilde": "mendil",
        "nalbantın": "nalbant",
        "nalbant": "nalbant",
        "vezir": "vezir"
      }
    },
    "karagoz": {
      "kelime": 188,
      "farkli": 114,
      "cumleUzunlugu": 13.4,
      "cesitlilik": 71,
      "mis": 7,
      "anahtar": [
        "şiir",
        "bahşiş",
        "perde",
        "çocuk",
        "bayram",
        "dalgın"
      ],
      "motif": [
        0,
        0,
        6,
        0,
        0,
        0,
        8
      ],
      "yakin": "nasreddin",
      "ortak": [
        "arkadaş",
        "adam",
        "ev"
      ],
      "eski": {
        "gazeli": "gazel",
        "bahşiş": "bahşiş",
        "bahşişi": "bahşiş",
        "vezin": "vezin",
        "kafiye": "kafiye"
      }
    }
  }
};
