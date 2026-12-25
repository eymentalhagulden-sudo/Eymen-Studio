// Sitenin asistanı. Hazır cevaplarla çalışır: internete bir şey göndermez, ücreti ve anahtarı yoktur.
// Yeni cevap eklemek için BILGI listesine satır ekleyin. Fiyat değişirse buradaki yazıları da güncelleyin.
(function () {
  'use strict';
  var KOK = document.currentScript.src.replace(/js\/asistan\.js.*$/, '');
  var en = function () { return document.documentElement.lang === 'en'; };
  var sec = function (x) { return typeof x === 'string' ? x : x[en() ? 1 : 0]; };

  /* k: aranan sözcük başlangıçları (Türkçe harfsiz), c: cevap [TR, EN], l: bağlantılar, d: sonraki öneriler */
  var BILGI = {
    fiyat: { k: ['fiyat', 'ucret', 'kac para', 'kac tl', 'kaca', 'ne kadar tut', 'maliyet', 'butce', 'paket', 'pahali', 'price', 'cost', 'how much', 'package'],
      s: ['Fiyatlar ne kadar?', 'What are the prices?'],
      c: ['Üç paket var:\n• Başlangıç, 1.500 TL: tek sayfa\n• Gelişmiş, 4.500 TL: 3-4 sayfa, galeri, form\n• Premium, 10.000 TL: veritabanı, yönetim paneli, 3 ay destek\nAlan adı ve hosting ayrıdır.', 'There are three packages:\n• Starter, 1,500 TL: single page\n• Advanced, 4,500 TL: 3-4 pages, gallery, form\n• Premium, 10,000 TL: database, admin panel, 3 months of support\nDomain and hosting are separate.'],
      l: [[['Paketleri gör', 'See packages'], '#paketler'], [['Fiyat hesapla', 'Calculate price'], '#hesaplayici']], d: ['paketsec', 'odeme', 'hosting'] },
    sure: { k: ['sure', 'kac gun', 'ne zaman', 'teslim', 'hizli', 'acil', 'yetis', 'how long', 'delivery', 'when', 'days', 'urgent'],
      s: ['Kaç günde biter?', 'How long does it take?'],
      c: ['Başlangıç ve Gelişmiş paketlerde ortalama 3-5 iş günü. Premium projelerde kapsam netleşince takvim veriyorum. Metin ve fotoğraflarınız hazırsa iş hızlanır.', 'Starter and Advanced take 3-5 business days on average. For Premium I share a schedule once the scope is clear. Having your text and photos ready speeds things up.'],
      l: [[['Hazırlık listesi', 'Preparation checklist (Turkish)'], 'rehber/hazirlik-listesi.html']], d: ['hazirlik', 'surec'] },
    hosting: { k: ['hosting', 'alan ad', 'domain', 'barindir', 'sunucu', 'ssl', 'https', 'guvenli degil', 'not secure'],
      s: ['Alan adı ve hosting dahil mi?', 'Are domain and hosting included?'],
      c: ['Hayır, ikisi ayrı ücretlendirilir. Uygun sağlayıcıları önerir, kurulumda yardımcı olurum. Hesapların sizin adınıza açılması önemli, böylece adresiniz hep sizde kalır.', 'No, both are charged separately. I recommend suitable providers and help with the setup. The accounts should be in your name so the address always stays yours.'],
      l: [[['Alan adı ve hosting rehberi', 'Domain and hosting guide (Turkish)'], 'rehber/alan-adi-hosting.html'], [['"Güvenli değil" uyarısı', '"Not secure" warning (Turkish)'], 'rehber/guvenli-degil-uyarisi.html']], d: ['fiyat', 'guncelleme'] },
    odeme: { k: ['odeme', 'on odeme', 'kapora', 'taksit', 'havale', 'kart', 'payment', 'pay ', 'deposit', 'installment'],
      s: ['Ödeme nasıl?', 'How do I pay?'],
      c: ['Projeye başlarken ön ödeme, teslimde kalan tutar alınır. Oranı ve yöntemi teklifte birlikte netleştiririz. Bu sohbete kart ya da banka bilgisi yazmayın.', 'A deposit is paid at the start and the rest on delivery. We settle the split and the method in the quote. Please do not type card or bank details here.'], d: ['fiyat', 'teklif'] },
    google: { k: ['google', 'seo', 'arama', 'ust sira', 'birinci', 'harita', 'cikmiyor', 'bulunm', 'search', 'rank', 'maps'],
      s: ["Google'da çıkar mıyım?", 'Will I show up on Google?'],
      c: ["Siteyi Google'ın kolay okuyacağı şekilde hazırlıyorum: doğru başlıklar, açıklamalar, hızlı ve mobil yapı. Ama kimse birinci sırayı garanti edemez, ben de etmem. Mahalle işletmeleri için Google İşletme Profili de çok önemli.", 'I build the site so Google can read it easily: proper titles, descriptions, fast mobile pages. Nobody can guarantee first place, and I do not. For local businesses a Google Business Profile matters a lot too.'],
      l: [[['SEO rehberi', 'SEO guide (Turkish)'], 'rehber/seo-temelleri.html'], [['Google İşletme Profili', 'Google Business Profile (Turkish)'], 'rehber/google-isletme-profili.html']], d: ['kontrol', 'fiyat'] },
    ornek: { k: ['ornek', 'demo', 'portfolyo', 'referans', 'yaptigin', 'calismalar', 'example', 'sample', 'portfolio', 'reference'],
      s: ['Örnek site göster', 'Show me samples'],
      c: ['Yedi örnek siteyi gerçekten gezebilirsiniz: butik otel, kafe, ocakbaşı, berber, oto servis, danışmanlık ve kişisel portfolyo. İçlerindeki işletmeler kurgudur.', 'You can really browse seven sample sites: boutique hotel, café, grill restaurant, barber, car service, consulting and personal portfolio. The businesses in them are fictional.'],
      l: [[['Örnekleri gez', 'Browse samples'], '#portfolyo']], d: ['paketsec', 'fiyat'] },
    restoran: { k: ['kafe', 'cafe', 'restoran', 'lokanta', 'kebap', 'pastane', 'firin', 'menu', 'qr', 'restaurant', 'bakery', 'coffee'],
      s: ['Kafem / restoranım var', 'I run a café / restaurant'],
      c: ['Kafe ve restoranlar için menü, konum, çalışma saatleri ve rezervasyon isteği formu olan bir site iyi olur. Menü sayfasının adresinden masalara QR kod da yapılabilir. İki örneğe bakın:', 'For cafés and restaurants, a site with menu, location, hours and a reservation request form works well. The menu page address can also become a QR code for tables. Two samples:'],
      l: [[['Ocakbaşı örneği', 'Grill restaurant sample'], 'demolar/ocakbasi.html'], [['Kafe örneği', 'Café sample'], 'demolar/kafe.html']], d: ['paketsec', 'fiyat'] },
    otel: { k: ['otel', 'hotel', 'pansiyon', 'konaklama', 'bungalov', 'apart', 'rezervasyon', 'guest house', 'hostel', 'booking'],
      s: ['Otelim / pansiyonum var', 'I run a hotel'],
      c: ['Oteller için odalar, fiyatlar ve tarih seçilen bir müsaitlik formu olan site iyi olur. Misafir size doğrudan yazar. Boş odaları kendiliğinden takip eden sistem ise veritabanı ister, o Premium pakete girer.', 'For hotels, a site with rooms, prices and an availability form with dates works well, so guests write to you directly. A system that tracks free rooms needs a database, which is in the Premium package.'],
      l: [[['Butik otel örneği', 'Boutique hotel sample'], 'demolar/otel.html']], d: ['paketsec', 'fiyat'] },
    randevu: { k: ['berber', 'kuafor', 'guzellik', 'randevu', 'klinik', 'salon', 'barber', 'hair', 'beauty', 'appointment', 'clinic'],
      s: ['Randevuyla çalışıyorum', 'I work by appointment'],
      c: ['Randevuyla çalışanlar için hizmet, fiyat ve saat seçilen bir istek formu hazırlanabilir. Dolu saatleri kendiliğinden takip eden gerçek bir randevu sistemi ise veritabanı ister, o Premium pakete girer.', 'If you work by appointment, a request form with service, price and time can be built. A real booking system that tracks taken slots needs a database, which is in the Premium package.'],
      l: [[['Berber örneği', 'Barber sample'], 'demolar/berber.html']], d: ['paketsec', 'fiyat'] },
    servis: { k: ['oto', 'tamir', 'servis', 'usta', 'nakliy', 'elektrik', 'tesisat', 'mechanic', 'repair', 'plumb', 'garage'],
      s: ['Servis / tamir işim var', 'I run a repair service'],
      c: ['Servis işlerinde müşteri çoğu zaman hemen aramak ister. O yüzden telefon, konum ve verdiğiniz hizmetler ilk ekranda olmalı.', 'For repair services, customers usually want to call right away, so phone, location and services should be on the first screen.'],
      l: [[['Oto servis örneği', 'Car service sample'], 'demolar/oto-servis.html']], d: ['paketsec', 'fiyat'] },
    eticaret: { k: ['e-ticaret', 'eticaret', 'e ticaret', 'online satis', 'internetten sat', 'sepet', 'magaza', 'sanal pos', 'ecommerce', 'e-commerce', 'online store', 'shop'],
      s: ['İnternetten satış yapmak istiyorum', 'I want to sell online'],
      c: ['Hazır paketlerde kartla ödeme alan bir mağaza yok. Ne satacağınızı ve kaç ürün olduğunu yazın, yapılıp yapılamayacağını ve fiyatını dürüstçe söyleyeyim.', 'The standard packages do not include a store that takes card payments. Tell me what you sell and how many products you have, and I will say honestly whether I can do it and for how much.'], d: ['teklif', 'fiyat'] },
    guncelleme: { k: ['guncelle', 'degistir', 'bakim', 'destek', 'sonradan', 'panel', 'update', 'maintenance', 'support', 'edit'],
      s: ['Sonradan değiştirebilir miyim?', 'Can I update it later?'],
      c: ['Evet. Teslimde temel güncelleme adımlarını gösteriyorum, isterseniz aylık bakım desteği de alabilirsiniz. İçeriği kendiniz panelden değiştirmek isterseniz Premium pakette yönetim paneli var.', 'Yes. I show you the basic update steps at delivery, and monthly maintenance is available. If you want to edit content from a panel yourself, the Premium package has one.'], d: ['fiyat', 'teklif'] },
    yenileme: { k: ['yenile', 'eski site', 'sitem var', 'mevcut site', 'sitem bozuk', 'acilmiyor', 'redesign', 'existing site', 'old site', 'broken'],
      s: ['Eski sitem var', 'I already have a site'],
      c: ['Eski sitenizi yenileyebilirim. Önce 8 soruluk site kontrolünü yapın, nelerin eksik olduğu ortaya çıksın. Sonucu tek tuşla teklif formuna ekleyebilirsiniz.', 'I can renew your existing site. First take the 8-question site check to see what is missing. You can add the result to the quote form with one tap.'],
      l: [[['Sitemi kontrol et', 'Check my site'], '#kontrol']], d: ['fiyat', 'teklif'] },
    kontrol: { k: ['kontrol', 'puan', 'test', 'eksik', 'analiz', 'check', 'score', 'audit'],
      s: ['Sitemi kontrol et', 'Check my site'],
      c: ['8 kısa soruyla sitenizin temel eksiklerini görebilirsiniz. Yaklaşık bir dakika sürer.', 'Eight short questions show the basic gaps in your site. It takes about a minute.'],
      l: [[['Kontrole başla', 'Start the check'], '#kontrol']], d: ['fiyat', 'google'] },
    hazirlik: { k: ['hazirla', 'gerekli', 'lazim', 'logo', 'fotograf', 'icerik', 'metin', 'prepare', 'do i need', 'photo', 'content'],
      s: ['Ne hazırlamalıyım?', 'What should I prepare?'],
      c: ['İşinizi anlatan birkaç cümle, varsa logonuz ve beğendiğiniz iki üç site başlamak için yeterli. Ayrıntılar işaretlenebilir listede.', 'A few sentences about your business, your logo if you have one, and two or three sites you like are enough to start. The checklist has the details.'],
      l: [[['Hazırlık listesi', 'Checklist (Turkish)'], 'rehber/hazirlik-listesi.html']], d: ['surec', 'teklif'] },
    surec: { k: ['surec', 'nasil calis', 'asama', 'adim', 'nasil baslar', 'process', 'steps', 'how do we', 'how does it work'],
      s: ['Süreç nasıl işliyor?', 'How does it work?'],
      c: ['Dört adım: görüşüyoruz, sabit fiyatlı teklif veriyorum, taslağı onayınıza sunuyorum, siteyi yayına alıp kullanımını gösteriyorum.', 'Four steps: we talk, I send a fixed-price quote, you approve the draft, then I launch the site and show you how to use it.'],
      l: [[['Süreci gör', 'See the process'], '#surec']], d: ['sure', 'odeme'] },
    kim: { k: ['kimsin', 'kim yap', 'robot', 'yapay zeka', 'gercek', 'insan mi', 'who are', 'are you', 'human', 'bot'],
      s: ['Sen kimsin?', 'Who are you?'],
      c: ['Ben Eymen Studio sitesinin otomatik asistanıyım. İnsan değilim, yapay zekâ da değilim; sık sorulan sorulara hazır cevap veririm. Siteleri ise Eymen yapar.', 'I am the automatic assistant of the Eymen Studio site. I am not a person, nor an AI; I give prepared answers to common questions. Eymen builds the websites.'], d: ['fiyat', 'teklif'] },
    gizlilik: { k: ['gizlilik', 'kvkk', 'verilerim', 'kisisel veri', 'kayded', 'cerez', 'privacy', 'cookie', 'my data'],
      s: ['Yazdıklarım kaydediliyor mu?', 'Is this recorded?'],
      c: ['Hayır. Buraya yazdıklarınız hiçbir yere gönderilmez ve sayfayı kapatınca silinir.', 'No. What you type here is not sent anywhere and disappears when you close the page.'],
      l: [[['Gizlilik sayfası', 'Privacy page (Turkish)'], 'gizlilik.html']], d: ['fiyat', 'teklif'] },
    teklif: { k: ['teklif', 'iletisim', 'telefon', 'whatsapp', 'mail', 'eposta', 'e-posta', 'ulas', 'konusal', 'konusmak', 'konusabil', 'gorus', 'basla', 'yaptirmak', 'site ist', 'quote', 'contact', 'phone', 'email', 'talk', 'hire'],
      s: ['Teklif almak istiyorum', 'I want a quote'],
      c: ["Teklif formunu doldurun, mesajınız e-posta uygulamanızda hazır açılsın. Göndermeden önce son bir kez okuyabilirsiniz.", 'Fill in the quote form and your message opens ready in your email app. You can read it once more before sending.'],
      l: [[['Teklif formu', 'Quote form'], '#iletisim']], d: ['paketsec', 'hazirlik'] },
    selam: { k: ['merhaba', 'selam', 'slm', 'gunaydin', 'iyi aksam', 'iyi gun', 'hello', 'hi ', 'hey'],
      c: ['Merhaba! Size nasıl yardımcı olabilirim? Bir soru yazın ya da aşağıdan seçin.', 'Hello! How can I help? Type a question or pick one below.'], d: ['paketsec', 'fiyat', 'ornek', 'kontrol'] },
    tesekkur: { k: ['tesekkur', 'sagol', 'sag ol', 'eyvallah', 'tamamdir', 'thank', 'thx'],
      c: ['Rica ederim. Başka bir sorunuz olursa buradayım.', 'You are welcome. I am here if you have another question.'], d: ['teklif', 'ornek'] },
    paketsec: { k: ['hangi paket', 'hangisi', 'oner', 'tavsiye', 'karar ver', 'which package', 'recommend', 'suggest'],
      s: ['Bana paket öner', 'Suggest a package'] }
  };

  /* Süreli indirim (js/indirim.js): asistan da sitedeki fiyatı söylesin */
  if (window.ES && ES.indirimVar) {
    BILGI.fiyat.c[0] = BILGI.fiyat.c[0].replace('1.500 TL', '1.200 TL').replace('4.500 TL', '3.600 TL').replace('10.000 TL', '8.000 TL') + '\nFiyatlara 10 Ocak\'a kadar geçerli %20 indirim uygulandı.';
    BILGI.fiyat.c[1] = BILGI.fiyat.c[1].replace('1,500 TL', '1,200 TL').replace('4,500 TL', '3,600 TL').replace('10,000 TL', '8,000 TL') + '\nPrices include the 20% discount valid until 10 January.';
  }

  /* Paket önerme soruları */
  var ADIMLAR = [
    { a: 'is', s: ['Ne tür bir işiniz var?', 'What kind of business do you have?'],
      o: [['kafe', ['Kafe / restoran', 'Café / restaurant']], ['randevulu', ['Berber, salon, klinik', 'Barber, salon, clinic']], ['servis', ['Servis / tamir', 'Repair service']], ['ofis', ['Ofis / danışmanlık', 'Office / consulting']], ['kisisel', ['Kişisel site', 'Personal site']], ['diger', ['Başka bir iş', 'Something else']]] },
    { a: 'ihtiyac', s: ['Sitede en çok neye ihtiyacınız var?', 'What do you need most on the site?'],
      o: [['tanitim', ['Adres, telefon, kısa tanıtım', 'Address, phone, short intro']], ['form', ['Galeri ve istek formu', 'Gallery and request form']], ['panel', ['Kendim güncelleyeceğim panel', 'A panel I can update myself']]] },
    { a: 'sayfa', s: ['Kaç sayfa düşünüyorsunuz?', 'How many pages do you have in mind?'],
      o: [['1', ['Tek sayfa yeter', 'One page is enough']], ['4', ['3-4 sayfa', '3-4 pages']], ['?', ['Bilmiyorum', 'Not sure']]] }
  ];
  var PAKET = {
    baslangic: { ad: ['Başlangıç (1.500 TL)', 'Starter (1,500 TL)'], n: ['Kısa bir tanıtım ve iletişim bilgisi için tek sayfa yeterli. Fazlasına para vermeyin.', 'One page is enough for a short intro and contact details. No need to pay for more.'] },
    gelismis: { ad: ['Gelişmiş (4.500 TL)', 'Advanced (4,500 TL)'], n: ['Birden fazla sayfa, galeri ve form bu pakette birlikte geliyor.', 'Several pages, a gallery and a form come together in this package.'] },
    premium: { ad: ['Premium (10.000 TL)', 'Premium (10,000 TL)'], n: ['İçeriği kendiniz panelden değiştirmek için veritabanı ve yönetim paneli gerekir. Bunlar yalnızca bu pakette var.', 'Editing content yourself needs a database and an admin panel. Only this package has them.'] }
  };

  if (window.ES && ES.indirimVar) {
    PAKET.baslangic.ad = ['Başlangıç (1.200 TL)', 'Starter (1,200 TL)'];
    PAKET.gelismis.ad = ['Gelişmiş (3.600 TL)', 'Advanced (3,600 TL)'];
    PAKET.premium.ad = ['Premium (8.000 TL)', 'Premium (8,000 TL)'];
  }

  /* ---- Metin eşleştirme ---- */
  function sade(s) {
    return ' ' + s.toLocaleLowerCase('tr').replace(/ı/g, 'i').normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9\- ]+/g, ' ').replace(/\s+/g, ' ').trim() + ' ';
  }
  function bul(yazi) {
    var y = sade(yazi), en1 = null, enPuan = 0;
    Object.keys(BILGI).forEach(function (id) {
      var p = 0;
      BILGI[id].k.forEach(function (k) { if (y.indexOf(' ' + k) >= 0) p += 1 + k.trim().length / 10; });
      if (id === 'selam' || id === 'tesekkur') p *= 0.4; // "Selam, fiyat ne?" sorusunda asıl konu kazansın
      if (p > enPuan) { enPuan = p; en1 = id; }
    });
    return en1;
  }

  /* ---- Arayüz ---- */
  function el(ad, sinif, yazi) {
    var e = document.createElement(ad);
    if (sinif) e.className = sinif;
    if (yazi) e.textContent = yazi;
    return e;
  }
  var ac = el('button', 'as-ac'), kutu = el('section', 'as-kutu'), bas = el('div', 'as-bas'), baslik = el('strong'), alt = el('small');
  var kapat = el('button', 'as-kapat', '×'), akis = el('div', 'as-akis'), oneri = el('div', 'as-oneri'), form = el('form', 'as-form');
  var giris = el('input'), yolla = el('button', '', '→');
  ac.type = kapat.type = 'button';
  ac.setAttribute('aria-expanded', 'false'); ac.setAttribute('aria-controls', 'asistan');
  kutu.id = 'asistan'; kutu.hidden = true;
  akis.setAttribute('role', 'log'); akis.tabIndex = 0;
  giris.type = 'text'; giris.maxLength = 300; giris.autocomplete = 'off'; giris.enterKeyHint = 'send';
  var ust = el('div'); ust.append(baslik, alt); bas.append(ust, kapat);
  form.append(giris, yolla); kutu.append(bas, akis, oneri, form);
  document.body.append(ac, kutu);

  function etiketle() {
    ac.textContent = en() ? 'Ask a question' : 'Soru sor';
    baslik.textContent = en() ? 'Assistant' : 'Asistan';
    alt.textContent = en() ? 'Automatic, prepared answers' : 'Otomatik, hazır cevaplar';
    kutu.setAttribute('aria-label', en() ? 'Automatic assistant' : 'Otomatik asistan');
    akis.setAttribute('aria-label', en() ? 'Conversation' : 'Sohbet');
    kapat.setAttribute('aria-label', en() ? 'Close assistant' : 'Asistanı kapat');
    giris.placeholder = en() ? 'Type your question' : 'Sorunuzu yazın';
    giris.setAttribute('aria-label', giris.placeholder);
    yolla.setAttribute('aria-label', en() ? 'Send' : 'Gönder');
  }
  function adres(h) {
    if (h.charAt(0) !== '#') return KOK + h;
    return document.querySelector(h) ? h : KOK + 'index.html' + h;
  }
  function balon(kim, yazi, baglar) {
    var b = el('div', 'as-balon ' + kim);
    b.append(el('p', '', yazi));
    if (baglar) {
      var s = el('div', 'as-bag');
      baglar.forEach(function (x) { var a = el('a', '', sec(x[0])); a.href = adres(x[1]); s.append(a); });
      b.append(s);
    }
    akis.append(b);
    akis.scrollTop = kim === 'ben' ? akis.scrollHeight : b.offsetTop - akis.offsetTop - 12;
  }
  function dugmeler(liste) {
    oneri.textContent = '';
    liste.forEach(function (x) {
      var b = el('button', 'chip', x[0]);
      b.type = 'button';
      b.addEventListener('click', function () { x[1](); giris.focus({ preventScroll: true }); });
      oneri.append(b);
    });
  }
  function onerilen(idler) {
    dugmeler(idler.map(function (id) {
      return [sec(BILGI[id].s), function () { balon('ben', sec(BILGI[id].s)); cevapla(id); }];
    }));
  }

  var sihir = null, sonIdler = [], sonSorular = [];
  function cevapla(id) {
    if (id === 'paketsec') { sihir = { i: 0 }; return sor(); }
    sihir = null;
    balon('bot', sec(BILGI[id].c), BILGI[id].l);
    onerilen(sonIdler = BILGI[id].d);
  }
  function sor() {
    var a = ADIMLAR[sihir.i];
    balon('bot', sec(a.s));
    dugmeler(a.o.map(function (o) { return [sec(o[1]), function () { sec2(a, o); }]; }));
  }
  function sec2(a, o) {
    balon('ben', sec(o[1]));
    sihir[a.a] = o;
    if (++sihir.i < ADIMLAR.length) return sor();
    var ih = sihir.ihtiyac[0], p = ih === 'panel' ? 'premium' : ih === 'tanitim' && sihir.sayfa[0] !== '4' ? 'baslangic' : 'gelismis';
    var ozet = en()
      ? 'My business: ' + sec(sihir.is[1]) + '. What I need most: ' + sec(sihir.ihtiyac[1]) + '. Pages: ' + sec(sihir.sayfa[1]) + '.'
      : 'İşim: ' + sec(sihir.is[1]) + '. En çok ihtiyacım olan: ' + sec(sihir.ihtiyac[1]) + '. Sayfa: ' + sec(sihir.sayfa[1]) + '.';
    sihir = null;
    balon('bot', (en() ? 'My suggestion: ' : 'Önerim: ') + sec(PAKET[p].ad) + '\n' + sec(PAKET[p].n));
    dugmeler([
      [en() ? 'Request a quote with this' : 'Bununla teklif iste', function () { formaGit({ paket: p, mesaj: ozet }); }],
      [en() ? 'Start over' : 'Baştan seç', function () { cevapla('paketsec'); }],
      [sec(BILGI.fiyat.s), function () { balon('ben', sec(BILGI.fiyat.s)); cevapla('fiyat'); }]
    ]);
  }
  function formaGit(veri) {
    ayarla(false);
    if (window.ES && ES.formDoldur) return ES.formDoldur(veri);
    try { sessionStorage.setItem('es-form', JSON.stringify(veri)); } catch (e) {}
    location.href = KOK + 'index.html#iletisim';
  }
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var y = giris.value.trim();
    if (!y) return;
    giris.value = '';
    balon('ben', y);
    var id = bul(y);
    if (id) return cevapla(id);
    sihir = null;
    sonSorular.push(y);
    balon('bot', en() ? 'I do not have a prepared answer for that. I can put your question into the form so Eymen can answer it.' : 'Buna hazır bir cevabım yok. İsterseniz sorunuzu forma yazayım, Eymen cevaplasın.');
    dugmeler([
      [en() ? 'Put it in the form' : 'Sorumu forma yaz', function () { formaGit({ mesaj: sonSorular.join('\n') }); sonSorular = []; }],
      [sec(BILGI.fiyat.s), function () { balon('ben', sec(BILGI.fiyat.s)); cevapla('fiyat'); }],
      [sec(BILGI.paketsec.s), function () { balon('ben', sec(BILGI.paketsec.s)); cevapla('paketsec'); }]
    ]);
  });

  function basla() { akis.textContent = ''; sihir = null; cevapla('selam'); }
  function ayarla(acik) {
    kutu.hidden = !acik;
    ac.hidden = acik;
    ac.setAttribute('aria-expanded', String(acik));
    if (acik) { if (!akis.childElementCount) basla(); giris.focus({ preventScroll: true }); }
  }
  ac.addEventListener('click', function () { ayarla(true); });
  kapat.addEventListener('click', function () { ayarla(false); ac.focus(); });
  kutu.addEventListener('keydown', function (e) { if (e.key === 'Escape') { ayarla(false); ac.focus(); } });
  // Küçük ekranda bağlantıya basınca sohbet, gidilen bölümü kapatmasın.
  akis.addEventListener('click', function (e) { if (e.target.closest('a') && innerWidth < 700) ayarla(false); });
  // Dil değişince sohbeti yeni dilde başlat.
  new MutationObserver(function () { etiketle(); if (akis.childElementCount) basla(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  document.addEventListener('click', function (e) { if (e.target.closest('[data-asistan]')) ayarla(true); });
  etiketle();
  window.ES = window.ES || {};
  ES.asistanBul = bul;
})();
