/**
 * TSKB co-venture girişimleri.
 * Kaynak: "TSKB Co-Venture Tüm Girişimleri - Sheet1.csv" — görseller public/ventures/ altında.
 * Metinler Claude Design `girisimler-data.json` ile eşitlendi (27 girişim).
 */
export type FocusArea = "İklim" | "Sağlık" | "Eğitim" | "Afet Teknolojileri";

export type Founder = {
  name: string;
  role: string | null;
  linkedin: string | null;
  photo: string | null;
};

export type Venture = {
  slug: string;
  name: string;
  summary: string;
  website: string | null;
  focus: FocusArea[];
  logo: { src: string; width: number; height: number };
  founders: Founder[];
};

/** Filtre sırası tasarımdaki gibi */
export const focusAreas: FocusArea[] = ["İklim", "Sağlık", "Eğitim", "Afet Teknolojileri"];

export const ventures: Venture[] = [
  {
    "slug": "accurate-agriculture-industries",
    "name": "Accurate Agriculture Industries",
    "summary": "Yenilikçi dikey tarım konteynerleriyle şehir içi restoran ve otellere, yapay zeka destekli yönetimle yıl boyu taze ve düşük karbonlu ürün erişimi sunar.",
    "website": "https://www.accurateagri.com/",
    "focus": [
      "İklim"
    ],
    "logo": {
      "src": "/ventures/accurate-agriculture-industries-logo.webp",
      "width": 911,
      "height": 480
    },
    "founders": [
      {
        "name": "Kamil Koray Eryılmaz",
        "role": "Kurucu",
        "linkedin": "https://www.linkedin.com/in/kamil-koray-eryilmaz/",
        "photo": "/ventures/accurate-agriculture-industries-founder-1.webp"
      }
    ]
  },
  {
    "slug": "agrigo-ai",
    "name": "Agrigo.ai",
    "summary": "Agrigo.AI, küçük ve orta ölçekli çiftçilerin WhatsApp üzerinden yapay zeka destekli tarımsal danışmanlık ve karar desteğine kolayca erişmesini sağlayan dijital tarım asistanıdır.",
    "website": "https://www.agrigo.ai",
    "focus": [
      "İklim",
      "Eğitim"
    ],
    "logo": {
      "src": "/ventures/agrigo-ai-logo.webp",
      "width": 960,
      "height": 327
    },
    "founders": [
      {
        "name": "Tülin Akın",
        "role": "Kurucu Ortak",
        "linkedin": "https://www.linkedin.com/in/tulin-akin/",
        "photo": "/ventures/agrigo-ai-founder-1.webp"
      },
      {
        "name": "Coşkun Yıldırım",
        "role": "Kurucu Ortak",
        "linkedin": "https://www.linkedin.com/in/coskunyildirim/",
        "photo": "/ventures/agrigo-ai-founder-2.webp"
      }
    ]
  },
  {
    "slug": "amanos",
    "name": "Amanos",
    "summary": "Amanos, endüstriyel tesislerde atık ısıyı geri kazanarak enerji tüketimini ve karbon emisyonlarını azaltan yüksek verimli ısı pompası ve enerji geri kazanım teknolojileri geliştirir.",
    "website": "https://www.amanosmuhendislik.com/",
    "focus": [
      "İklim"
    ],
    "logo": {
      "src": "/ventures/amanos-logo.webp",
      "width": 960,
      "height": 321
    },
    "founders": [
      {
        "name": "Mustafa Ozan Öğüt",
        "role": "Kurucu",
        "linkedin": "https://www.linkedin.com/in/mustafaozanogut/",
        "photo": "/ventures/amanos-founder-1.webp"
      }
    ]
  },
  {
    "slug": "atak-ileri-malzeme-teknolojileri",
    "name": "ATAK İleri Malzeme Teknolojileri",
    "summary": "ATAK, endüstriyel atıkları yüksek katma değerli aktif karbona dönüştürerek hem atık yönetimine ve karbon azaltımına katkı sağlayan hem de Türkiye'nin aktif karbon ithalatına yerli alternatif geliştiren bir ileri malzeme girişimidir.",
    "website": "https://atakileri.com/",
    "focus": [
      "İklim"
    ],
    "logo": {
      "src": "/ventures/atak-ileri-malzeme-teknolojileri-logo.webp",
      "width": 633,
      "height": 480
    },
    "founders": [
      {
        "name": "Dr. Emine Yağmur",
        "role": "Kurucu ortak",
        "linkedin": "https://www.linkedin.com/in/emine-yagmur-7b076a41",
        "photo": "/ventures/atak-ileri-malzeme-teknolojileri-founder-1.webp"
      },
      {
        "name": "Dr. Yavuz Gökçe",
        "role": "Kurucu ortak",
        "linkedin": "https://www.linkedin.com/in/yavuz-g%C3%B6k%C3%A7e-3058762b7/",
        "photo": "/ventures/atak-ileri-malzeme-teknolojileri-founder-2.webp"
      },
      {
        "name": "Dr. Savaş Yağlıkçı",
        "role": "Kurucu ortak",
        "linkedin": "https://www.linkedin.com/in/savas-yaglikci/",
        "photo": "/ventures/atak-ileri-malzeme-teknolojileri-founder-3.webp"
      }
    ]
  },
  {
    "slug": "curikido",
    "name": "Curikido",
    "summary": "Curikido, 3–6 yaş çocukları için Montessori pedagojisi ve yapay zekayı birleştirerek kişiselleştirilmiş, etkileşimli ve güvenli bir erken çocukluk eğitim platformu geliştirir.",
    "website": "https://www.curikido.com",
    "focus": [
      "Eğitim"
    ],
    "logo": {
      "src": "/ventures/curikido-logo.webp",
      "width": 547,
      "height": 480
    },
    "founders": [
      {
        "name": "Utku Biçer",
        "role": "Kurucu Ortak",
        "linkedin": "https://www.linkedin.com/in/utku-bi%C3%A7er/",
        "photo": "/ventures/curikido-founder-1.webp"
      },
      {
        "name": "İrem Kuyubaşı",
        "role": "Kurucu Ortak",
        "linkedin": "https://www.linkedin.com/in/irem-kuyuba%C5%9F%C4%B1/",
        "photo": "/ventures/curikido-founder-2.webp"
      }
    ]
  },
  {
    "slug": "demoni",
    "name": "Demoni",
    "summary": "Çekirdek üretiminden kalan biyolojik atıkları biyoteknolojik yöntemlerle organik gübreye dönüştürür, döngüsel ekonomi ve iklim dostu tarım çözümleri sunar.",
    "website": "https://www.demoniagriculture.com/",
    "focus": [
      "İklim"
    ],
    "logo": {
      "src": "/ventures/demoni-logo.webp",
      "width": 474,
      "height": 480
    },
    "founders": [
      {
        "name": "Melike Kuyucaklıoğlu",
        "role": "Kurucu",
        "linkedin": "https://www.linkedin.com/in/melike-kuyucaklio%C4%9Flu-7810a8246/",
        "photo": "/ventures/demoni-founder-1.webp"
      }
    ]
  },
  {
    "slug": "ec-agritech-academy",
    "name": "Ec Agritech Academy",
    "summary": "EC AgriTech, sera ve topraksız tarımda sulama ve gübrelemeyi sensör verileri ve yapay zeka ile optimize ederek kaynak kullanımını azaltan akıllı otomasyon ve karar destek platformu geliştirir.",
    "website": "https://ecagri.tech/",
    "focus": [
      "İklim"
    ],
    "logo": {
      "src": "/ventures/ec-agritech-academy-logo.webp",
      "width": 497,
      "height": 480
    },
    "founders": [
      {
        "name": "Eser Çeliktopuz",
        "role": "Doç. Dr. / Kurucu",
        "linkedin": "https://www.linkedin.com/in/eser-celiktopuz-2446b1105/",
        "photo": "/ventures/ec-agritech-academy-founder-1.webp"
      },
      {
        "name": "Nisa Nur Hurç",
        "role": "Yazılım Mühendisi",
        "linkedin": "https://www.linkedin.com/in/nisa-nur-hurc/",
        "photo": "/ventures/ec-agritech-academy-founder-2.webp"
      },
      {
        "name": "Emre Çırak",
        "role": "Elektrik-Elektronik Mühendisi",
        "linkedin": "https://www.linkedin.com/in/emre-%C3%A7irak-a38668228/",
        "photo": "/ventures/ec-agritech-academy-founder-3.webp"
      }
    ]
  },
  {
    "slug": "ecocrate",
    "name": "Ecocrate",
    "summary": "Şeker pancarı ve kamışı atıklarından biyobozunur PLA tabanlı biyoplastik granüller üreterek fosil bazlı plastiklere yerli ve sürdürülebilir bir alternatif sunar.",
    "website": "https://www.linkedin.com/company/ecocrate/",
    "focus": [
      "İklim"
    ],
    "logo": {
      "src": "/ventures/ecocrate-logo.webp",
      "width": 480,
      "height": 480
    },
    "founders": [
      {
        "name": "Gülce Anlayışlı",
        "role": "Kurucu ortak",
        "linkedin": "https://www.linkedin.com/in/g%C3%BClce-anlay%C4%B1%C5%9Fl%C4%B1-b4b28b248",
        "photo": "/ventures/ecocrate-founder-1.webp"
      },
      {
        "name": "İlayda Şahinbaşoğlu",
        "role": "Kurucu Ortak",
        "linkedin": "https://www.linkedin.com/in/ilayda-sahinbasoglu-0324b11a9",
        "photo": "/ventures/ecocrate-founder-2.webp"
      }
    ]
  },
  {
    "slug": "ejder-drones",
    "name": "Ejder Drones",
    "summary": "5G destekli drone sistemiyle afetzedelerin konumunu tespit eder, geçici baz istasyonu göreviyle arama-kurtarma çalışmalarını hızlandırır.",
    "website": null,
    "focus": [
      "Afet Teknolojileri"
    ],
    "logo": {
      "src": "/ventures/ejder-drones-logo.webp",
      "width": 960,
      "height": 272
    },
    "founders": [
      {
        "name": "Engin Eralp",
        "role": "Kurucu Ortak",
        "linkedin": "https://www.linkedin.com/in/engin-eralp-6a534113a/",
        "photo": "/ventures/ejder-drones-founder-1.webp"
      }
    ]
  },
  {
    "slug": "far-better",
    "name": "Far Better",
    "summary": "Gen terapilerini hızlandıran, kemoterapiye alternatif bir yöntem sunan, hedef hücreleri otomatik olarak filtreleyip işleyen yenilikçi bir aferez cihazı (FAR) geliştirir.",
    "website": "https://www.farbetterbio.com/",
    "focus": [
      "Sağlık"
    ],
    "logo": {
      "src": "/ventures/far-better-logo.webp",
      "width": 450,
      "height": 480
    },
    "founders": [
      {
        "name": "Ceren Argül",
        "role": "Kurucu Ortak",
        "linkedin": "https://www.linkedin.com/in/ceren-arg%C3%BCl-b52381340/",
        "photo": "/ventures/far-better-founder-1.webp"
      },
      {
        "name": "Duru Güllü",
        "role": "Kurucu Ortak",
        "linkedin": "https://www.linkedin.com/in/durugullu/",
        "photo": "/ventures/far-better-founder-2.webp"
      },
      {
        "name": "Oğuzhan Argül",
        "role": "Kurucu Ortak",
        "linkedin": null,
        "photo": null
      }
    ]
  },
  {
    "slug": "greenshare",
    "name": "GreenShare",
    "summary": "GreenShare, yenilenebilir enerji projelerini küçük paylara bölerek bireysel ve kurumsal yatırımcıyı aynı platformda buluşturur.",
    "website": "https://greenshareus.com/",
    "focus": [
      "İklim"
    ],
    "logo": {
      "src": "/ventures/greenshare-logo.webp",
      "width": 469,
      "height": 480
    },
    "founders": [
      {
        "name": "Sabri Çiçek",
        "role": "Kurucu Ortak",
        "linkedin": "https://www.linkedin.com/in/sabri-cicekk/",
        "photo": "/ventures/greenshare-founder-1.webp"
      },
      {
        "name": "Yusuf Kaya",
        "role": null,
        "linkedin": "https://www.linkedin.com/in/yusuf-kaya-mu/",
        "photo": "/ventures/greenshare-founder-2.webp"
      }
    ]
  },
  {
    "slug": "hekimanne",
    "name": "Hekimanne",
    "summary": "Hekimanne, giyilebilir sağlık cihazı, ebeveyn mobil uygulaması ve hekim platformunu bir araya getirerek çocuk sağlığının sürekli ve bütüncül şekilde takip edilmesini sağlayan dijital sağlık ekosistemi geliştirir.",
    "website": "https://www.hekimanne.com.tr",
    "focus": [
      "Sağlık"
    ],
    "logo": {
      "src": "/ventures/hekimanne-logo.webp",
      "width": 960,
      "height": 287
    },
    "founders": [
      {
        "name": "Görkem Astarcıoğlu",
        "role": "Kurucu",
        "linkedin": "https://www.linkedin.com/in/drgorkemastarcioglu/",
        "photo": "/ventures/hekimanne-founder-1.webp"
      },
      {
        "name": "Tolga Ağım",
        "role": "CTO",
        "linkedin": "https://www.linkedin.com/in/ibrahim-tolga-a%C4%9Fim-27823731/",
        "photo": "/ventures/hekimanne-founder-2.webp"
      },
      {
        "name": "Cansu Yaman",
        "role": "Kalite Sorumlusu",
        "linkedin": "https://www.linkedin.com/in/cansu-yaman-274771177/",
        "photo": "/ventures/hekimanne-founder-3.webp"
      },
      {
        "name": "Gökçe Demirel",
        "role": "Satış Sorumlusu",
        "linkedin": "https://www.linkedin.com/in/g%C3%B6k%C3%A7e-demirel-a46b31121/",
        "photo": "/ventures/hekimanne-founder-4.webp"
      }
    ]
  },
  {
    "slug": "iltema",
    "name": "İltema",
    "summary": "İltema, karbon fiber tabanlı tekstil ısıtıcıları geliştirerek otomotivden ev tekstiline ve savunma sanayiine kadar farklı sektörler için enerji verimli elektrikli ısıtma çözümleri sunan bir Ar-Ge şirketidir.",
    "website": "https://www.iltema.com.tr",
    "focus": [
      "İklim"
    ],
    "logo": {
      "src": "/ventures/iltema-logo.webp",
      "width": 960,
      "height": 1050
    },
    "founders": [
      {
        "name": "Prof. Dr. Mustafa Erol",
        "role": "Kurucu Ortak",
        "linkedin": "https://www.linkedin.com/in/mustafa-erol-95765928/",
        "photo": "/ventures/iltema-founder-1.webp"
      },
      {
        "name": "Ayhan Prepol",
        "role": "ARGE Yöneticisi",
        "linkedin": "https://www.linkedin.com/in/ayhan-prepol-506838ba/",
        "photo": "/ventures/iltema-founder-2.webp"
      }
    ]
  },
  {
    "slug": "kaptin-kaptin",
    "name": "Kaptın Kaptın",
    "summary": "Kaptın Kaptın, işletmelerin kampanyalarını ve stok fazlası ürünlerini daha etkin değerlendirmelerini sağlayarak yeni müşterilere ulaşmalarını, tüketicilerin ise avantajlı fırsatlara erişmesini sağlayan dijital ticaret platformudur.",
    "website": "https://kaptinkaptin.com.tr",
    "focus": [
      "İklim"
    ],
    "logo": {
      "src": "/ventures/kaptin-kaptin-logo.webp",
      "width": 705,
      "height": 480
    },
    "founders": [
      {
        "name": "Ayşe Secde Gençler",
        "role": "Kurucu & CEO",
        "linkedin": "https://www.linkedin.com/in/ayse-secde-gencler/",
        "photo": "/ventures/kaptin-kaptin-founder-1.webp"
      },
      {
        "name": "Sena Türköz",
        "role": "Saha ve İş Geliştirme Koordinatörü",
        "linkedin": null,
        "photo": "/ventures/kaptin-kaptin-founder-2.webp"
      }
    ]
  },
  {
    "slug": "kitt-tarim-teknolojileri",
    "name": "Kitt Tarım Teknolojileri",
    "summary": "Endüstriyel kenevir odaklı izlenebilir - sözleşmeli tarım platformu geliştirir, çiftçilere garanti alım & veri desteği, sanayiye hammadde, gezegene karbon azaltımı sağlar.",
    "website": "https://kitt.tr/",
    "focus": [
      "İklim"
    ],
    "logo": {
      "src": "/ventures/kitt-tarim-teknolojileri-logo.webp",
      "width": 732,
      "height": 337
    },
    "founders": [
      {
        "name": "Emin Emre Sert",
        "role": "Kurucu",
        "linkedin": "https://www.linkedin.com/in/emin-emre-sert/",
        "photo": "/ventures/kitt-tarim-teknolojileri-founder-1.webp"
      },
      {
        "name": "Mevlana Halit Kafadar",
        "role": "Business Development",
        "linkedin": "https://www.linkedin.com/in/halitkafadar/",
        "photo": "/ventures/kitt-tarim-teknolojileri-founder-2.webp"
      },
      {
        "name": "Murathan Kınalı",
        "role": "Field Operations",
        "linkedin": "https://www.linkedin.com/in/murathan-k%C4%B1nal%C4%B1-90baa928b/",
        "photo": "/ventures/kitt-tarim-teknolojileri-founder-3.webp"
      }
    ]
  },
  {
    "slug": "mamosis",
    "name": "Mamosis",
    "summary": "Mamosis, hastanelerin mevcut mamografi sistemlerine entegre olarak görüntüleri yapay zekâ ile saniyeler içinde analiz eden ve radyologlara meme kanseri teşhisinde \"ikinci göz\" desteği sunan bir klinik karar destek platformudur.",
    "website": "https://mamosis.com",
    "focus": [
      "Sağlık"
    ],
    "logo": {
      "src": "/ventures/mamosis-logo.webp",
      "width": 960,
      "height": 205
    },
    "founders": [
      {
        "name": "Oğuzhan Çevik",
        "role": "Kurucu",
        "linkedin": "https://www.linkedin.com/in/cevikoguzhan/",
        "photo": "/ventures/mamosis-founder-1.webp"
      }
    ]
  },
  {
    "slug": "mapla",
    "name": "Mapla",
    "summary": "MAPLA, kayısı kabuğu atıklarını mevcut plastik üretim hatlarıyla uyumlu, sürdürülebilir biyokompozit hammaddelere dönüştürerek sanayinin fosil bazlı plastik kullanımını azaltmasını sağlayan bir malzeme teknolojisi girişimidir.",
    "website": "https://www.maplabiotech.com",
    "focus": [
      "İklim"
    ],
    "logo": {
      "src": "/ventures/mapla-logo.webp",
      "width": 499,
      "height": 480
    },
    "founders": [
      {
        "name": "Merve Canpolat",
        "role": "Kurucu",
        "linkedin": null,
        "photo": "/ventures/mapla-founder-1.webp"
      }
    ]
  },
  {
    "slug": "mol-e",
    "name": "Mol-e",
    "summary": "Mol-e, elektronik atıkların (e-atık) kayıtlı, izlenebilir ve çevre dostu bir şekilde geri dönüştürülmesini sağlayan yapay zeka destekli dijital bir çevre girişimdir.",
    "website": "https://mol-e.co/en",
    "focus": [
      "İklim"
    ],
    "logo": {
      "src": "/ventures/mol-e-logo.webp",
      "width": 960,
      "height": 414
    },
    "founders": [
      {
        "name": "Müge Baltacı",
        "role": "Kurucu",
        "linkedin": "https://www.linkedin.com/in/mugebaltaci/",
        "photo": "/ventures/mol-e-founder-1.webp"
      },
      {
        "name": "Hüma Celen",
        "role": "Business Development Manager",
        "linkedin": "https://www.linkedin.com/in/h%C3%BCma-celen-444268171/",
        "photo": "/ventures/mol-e-founder-2.webp"
      }
    ]
  },
  {
    "slug": "montek-teknoloji",
    "name": "Montek Teknoloji",
    "summary": "Aktif karbon ve antibiyotik entegreli hidrojel tabanlı yara örtüsüyle nemli iyileşme ortamını, koku kontrolünü ve antimikrobiyal etkiyi tek üründe birleştirerek ithal yara bakım ürünlerine yerli bir alternatif sunar.",
    "website": "https://www.montek.com.tr",
    "focus": [
      "Sağlık"
    ],
    "logo": {
      "src": "/ventures/montek-teknoloji-logo.webp",
      "width": 911,
      "height": 184
    },
    "founders": [
      {
        "name": "İlayda Tanrıkulu",
        "role": "Kurucu Ortak",
        "linkedin": "https://www.linkedin.com/in/ilaydatanrikulu/",
        "photo": "/ventures/montek-teknoloji-founder-1.webp"
      },
      {
        "name": "Miray Tümer",
        "role": "İş Geliştirme",
        "linkedin": "https://www.linkedin.com/in/miray-t%C3%BCmer-855a61336/",
        "photo": "/ventures/montek-teknoloji-founder-2.webp"
      }
    ]
  },
  {
    "slug": "motusmec-muhendislik-arastirma",
    "name": "Motusmec Mühendislik Araştırma",
    "summary": "Motusmec, mühendislik yapılarının deprem ve diğer dış etkilere karşı güvenliğini gerçek zamanlı izleyerek hasar durumunu ve kalan kullanım ömrünü otomatik analiz eden yapı sağlığı izleme teknolojisi geliştirir.",
    "website": "https://www.motusmec.com.tr",
    "focus": [
      "Afet Teknolojileri"
    ],
    "logo": {
      "src": "/ventures/motusmec-muhendislik-arastirma-logo.webp",
      "width": 960,
      "height": 184
    },
    "founders": [
      {
        "name": "Emre Aytulun",
        "role": "Ph.D., Teknik Müdür",
        "linkedin": "https://www.linkedin.com/in/emre-aytulun",
        "photo": "/ventures/motusmec-muhendislik-arastirma-founder-1.webp"
      }
    ]
  },
  {
    "slug": "neosensus-analytics",
    "name": "Neosensus Analytics",
    "summary": "Çocuk & ergen ruh sağlığı alanında erken tanıyı güçlendirerek, oyun tabanlı ölçüm araçları ve psikometrik testler ile erken uyarı ve yönlendirme önerileri sunar.",
    "website": "https://neosensus.com.tr/",
    "focus": [
      "Eğitim",
      "Sağlık"
    ],
    "logo": {
      "src": "/ventures/neosensus-analytics-logo.webp",
      "width": 960,
      "height": 253
    },
    "founders": [
      {
        "name": "Kerem Kuriş",
        "role": "Kurucu Ortak",
        "linkedin": "https://www.linkedin.com/in/kerem-kuri%C5%9F-410362171/",
        "photo": "/ventures/neosensus-analytics-founder-1.webp"
      },
      {
        "name": "Yusuf Kayra Şilen",
        "role": "Kurucu Ortak",
        "linkedin": "https://www.linkedin.com/in/yusuf-kayra-%C5%9Filen-0a054632b/",
        "photo": "/ventures/neosensus-analytics-founder-2.webp"
      }
    ]
  },
  {
    "slug": "noronest",
    "name": "Nöronest",
    "summary": "Erken-orta evre Alzheimer hastaları için EEG ve test skorlarına göre kişiselleştirilen bilişsel rehabilitasyon oyunları geliştirir, hastanın durumunu izler, raporlar sunar.",
    "website": "https://noronest.com/",
    "focus": [
      "Sağlık"
    ],
    "logo": {
      "src": "/ventures/noronest-logo.webp",
      "width": 483,
      "height": 480
    },
    "founders": [
      {
        "name": "Hatice Akbay",
        "role": "Kurucu Ortak",
        "linkedin": "https://www.linkedin.com/in/haticeakbay/",
        "photo": "/ventures/noronest-founder-1.webp"
      },
      {
        "name": "Bilge Akbay",
        "role": "Kurucu Ortak",
        "linkedin": "https://www.linkedin.com/in/bilge-akbay-65a617291",
        "photo": "/ventures/noronest-founder-2.webp"
      },
      {
        "name": "İrem Ayşe Kayacıoğlu",
        "role": "Kurucu Ortak/ CTO",
        "linkedin": "https://www.linkedin.com/in/irem-ay%C5%9Fe-kayac%C4%B1o%C4%9Flu-882b27170/",
        "photo": "/ventures/noronest-founder-3.webp"
      },
      {
        "name": "Utkucan Çopur",
        "role": "Game Developer",
        "linkedin": "https://www.linkedin.com/in/utkucan-%C3%A7opur-138887255",
        "photo": "/ventures/noronest-founder-4.webp"
      }
    ]
  },
  {
    "slug": "phoenix-enerji",
    "name": "Phoenix Enerji",
    "summary": "Phoenix Enerji, ağır sanayi tesislerinde atık ısıyı elektrik enerjisine dönüştürerek enerji maliyetlerini ve karbon emisyonlarını azaltan, özellikle yeşil hidrojen üretimini destekleyen patent tabanlı enerji teknolojileri geliştirir.",
    "website": "https://www.phoenixenerji.com",
    "focus": [
      "İklim"
    ],
    "logo": {
      "src": "/ventures/phoenix-enerji-logo.webp",
      "width": 960,
      "height": 223
    },
    "founders": [
      {
        "name": "Yusuf Furkan Ergür",
        "role": "Kurucu ve Teknoloji Lideri",
        "linkedin": "https://www.linkedin.com/in/yusuf-furkan-erg%C3%BCr-94a1896b/",
        "photo": "/ventures/phoenix-enerji-founder-1.webp"
      },
      {
        "name": "Hande Yıldırım",
        "role": "Ticari İşler ve Finans Lideri",
        "linkedin": "https://www.linkedin.com/in/hande-transferpricing/",
        "photo": "/ventures/phoenix-enerji-founder-2.webp"
      }
    ]
  },
  {
    "slug": "renewater",
    "name": "Renewater",
    "summary": "Atıksu içindeki azot ve fosforu su mercimeğiyle temizleyen, çıkan biyokütleyi yem & enerjiye dönüştürerek hem suyu arıtan hem de ekonomik değer üreten arıtma modeli sunar.",
    "website": "https://www.linkedin.com/company/rene-water/",
    "focus": [
      "İklim"
    ],
    "logo": {
      "src": "/ventures/renewater-logo.webp",
      "width": 960,
      "height": 159
    },
    "founders": [
      {
        "name": "Berre Şengül",
        "role": "Kurucu ve Ar-Ge",
        "linkedin": "https://www.linkedin.com/in/berre-%C5%9Feng%C3%BCl/",
        "photo": "/ventures/renewater-founder-1.webp"
      },
      {
        "name": "Yağmur Koca",
        "role": "İş Geliştirme ve İletişim",
        "linkedin": "https://www.linkedin.com/in/yagmurkoca",
        "photo": "/ventures/renewater-founder-2.webp"
      }
    ]
  },
  {
    "slug": "tahta",
    "name": "Tahta",
    "summary": "Tahta, LGS ve YKS öğrencilerine yapay zekâ destekli soru çözümü, eksik konu analizi ve kişiselleştirilmiş öğrenme desteği sunan bütünleşik bir sınav hazırlık platformudur.",
    "website": "https://www.tahtaapp.com",
    "focus": [
      "Eğitim"
    ],
    "logo": {
      "src": "/ventures/tahta-logo.webp",
      "width": 960,
      "height": 222
    },
    "founders": [
      {
        "name": "Umut Anıl Kanbay",
        "role": "Kurucu Ortak",
        "linkedin": "https://www.linkedin.com/in/umut-an%C4%B1l-kanbay-63514b195/",
        "photo": "/ventures/tahta-founder-1.webp"
      },
      {
        "name": "Alpaslan Beyazıt Osman",
        "role": "Kurucu Ortak",
        "linkedin": "https://www.linkedin.com/in/alpaslanbeyazitosman",
        "photo": "/ventures/tahta-founder-2.webp"
      },
      {
        "name": "Ulaş Erim Dokur",
        "role": "COO",
        "linkedin": "https://www.linkedin.com/in/ulasdokur/",
        "photo": "/ventures/tahta-founder-3.webp"
      }
    ]
  },
  {
    "slug": "teachfluence",
    "name": "Teachfluence",
    "summary": "Teachfluence, eğitimcilerin ve kurumların çevrim içi eğitimlerini web sitesi, ödeme, faturalama, e-posta ve topluluk yönetimi gibi tüm süreçlerle birlikte tek platform üzerinden oluşturup satmalarını sağlayan hepsi bir arada eğitim teknolojisi platformudur.",
    "website": "https://teachfluence.com",
    "focus": [
      "Eğitim"
    ],
    "logo": {
      "src": "/ventures/teachfluence-logo.webp",
      "width": 960,
      "height": 208
    },
    "founders": [
      {
        "name": "Ahmet Uysal",
        "role": "Kurucu",
        "linkedin": "https://www.linkedin.com/in/ahmet-uysal/",
        "photo": "/ventures/teachfluence-founder-1.webp"
      },
      {
        "name": "Melike Koçak Sarak",
        "role": "Head of Marketing",
        "linkedin": null,
        "photo": "/ventures/teachfluence-founder-2.webp"
      }
    ]
  },
  {
    "slug": "veriart",
    "name": "VeriArt",
    "summary": "Yaratıcı sektörlerin AI ile uyumlu ve güvenli üretim yapmasına destek olur, AI ile üretilen içeriklerin doğrulanabilirliğini ve telif haklarını korumayı hedefleyen teknolojiler geliştirir.",
    "website": "https://www.veriart.biz/",
    "focus": [
      "Eğitim"
    ],
    "logo": {
      "src": "/ventures/veriart-logo.webp",
      "width": 791,
      "height": 480
    },
    "founders": [
      {
        "name": "Aslı Töre",
        "role": "Kurucu Ortak",
        "linkedin": "https://www.linkedin.com/in/asl%C4%B1-t%C3%B6re-432763b3/",
        "photo": "/ventures/veriart-founder-1.webp"
      },
      {
        "name": "Oya Şahin",
        "role": "Kurucu Ortak",
        "linkedin": "https://www.linkedin.com/in/oya-sahin/",
        "photo": "/ventures/veriart-founder-2.webp"
      }
    ]
  }
];
