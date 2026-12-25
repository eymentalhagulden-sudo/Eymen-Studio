// Ana sayfa: dil, portfolyo filtresi, hesaplayıcı, teklif formu, SSS araması.
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var $$ = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };
  var MAIL = 'eymentalhagulden@gmail.com';
  // WhatsApp düğmesi için numaranızı ülke koduyla, boşluksuz yazın. Örnek: '905XXXXXXXXX'. Boşken düğme görünmez.
  var WHATSAPP = '';
  var en = false;
  function t(s) { return en && CEVIRI[s] ? CEVIRI[s] : s; }
  function para(n) { return n.toLocaleString(en ? 'en-US' : 'tr-TR') + ' TL'; }

  /* ---- Dil ---- */
  var nodes = [], attrs = [];
  var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (w.nextNode()) {
    var n = w.currentNode;
    if (n.nodeValue.trim() && !n.parentNode.closest('script,style,[data-noi18n]')) nodes.push({ n: n, tr: n.nodeValue });
  }
  ['aria-label', 'placeholder', 'alt'].forEach(function (a) {
    $$('[' + a + ']').forEach(function (el) {
      if (!el.closest('[data-noi18n]')) attrs.push({ el: el, a: a, tr: el.getAttribute(a) });
    });
  });
  var sayilar = $$('.stats strong[data-target]');
  function sayiYaz(el, n) { el.textContent = (en ? el.dataset.en : el.dataset.tr).replace('{n}', n); }

  function dilAyarla(yeni) {
    en = yeni;
    document.documentElement.lang = en ? 'en' : 'tr';
    $('lang').textContent = en ? 'TR' : 'EN';
    $('lang').setAttribute('aria-label', en ? 'Türkçeye geç' : 'Switch to English');
    nodes.forEach(function (x) { var k = x.tr.trim(); x.n.nodeValue = x.tr.replace(k, function () { return t(k); }); });
    attrs.forEach(function (x) { x.el.setAttribute(x.a, t(x.tr)); });
    sayilar.forEach(function (s) { sayiYaz(s, s.dataset.target); });
    ekler.forEach(function (c) { c.parentNode.querySelector('b').textContent = '+' + para(Number(c.dataset.price)); });
    ['ad', 'ulasim', 'mesaj'].forEach(function (id) { hata(id, ''); });
    $('status').textContent = '';
    fiyatYaz();
    hesapla();
    kontrolYaz();
  }

  /* ---- Paket fiyatları (indirim süresince eski ve yeni fiyat birlikte) ---- */
  var PAKETLER = { baslangic: ['Başlangıç', 1500], gelismis: ['Gelişmiş', 4500], premium: ['Premium', 10000] };
  function fiyatYaz() {
    $$('[data-fiyat]').forEach(function (el) {
      var n = Number(el.dataset.fiyat);
      el.textContent = '';
      if (ES.indirimVar) {
        var eski = document.createElement('del'), oku = document.createElement('span');
        oku.className = 'sr'; oku.textContent = t('Eski fiyat') + ': ';
        eski.append(oku, para(n)); el.append(eski, ' ');
      }
      el.append(para(ES.paketFiyat(n)));
    });
    $$('[data-baslangic]').forEach(function (el) { el.textContent = para(ES.paketFiyat(1500)); });
    Object.keys(PAKETLER).forEach(function (k) {
      $('paket').querySelector('[value=' + k + ']').textContent = t(PAKETLER[k][0]) + ' (' + para(ES.paketFiyat(PAKETLER[k][1])) + ')';
    });
    $('calcNot').hidden = !ES.indirimVar;
    $('calcNot').textContent = t('Yılbaşı indirimi hazır paketlerde geçerlidir: {a}, {b} ve {c}.')
      .replace('{a}', para(ES.paketFiyat(1500))).replace('{b}', para(ES.paketFiyat(4500))).replace('{c}', para(ES.paketFiyat(10000)));
  }

  /* ---- Hesaplayıcı ---- */
  var ucretler = { baslangic: 1500, gelismis: ES.paketFiyat(4500) };
  var ekler = $$('.addon');
  function secim() {
    var sayfa = Number($('pages').value);
    var secili = ekler.filter(function (c) { return c.checked; });
    var toplam = ucretler.baslangic + (sayfa - 1) * 500;
    secili.forEach(function (c) { toplam += Number(c.dataset.price); });
    return { sayfa: sayfa, secili: secili, toplam: toplam };
  }
  function hesapla() {
    var s = secim(), ipucu;
    var ozel = s.secili.some(function (c) { return c.value === 'veritabani' || c.value === 'panel'; });
    var fark = ucretler.gelismis - s.toplam;
    if (ozel) ipucu = t('Destek ve 3D arayüz de isterseniz Premium pakete bakın.');
    else if (s.toplam === ucretler.baslangic) ipucu = t('Bu seçim Başlangıç paketine denk geliyor.');
    else if (fark < 0) ipucu = t('Gelişmiş paket bu seçimin tamamını kapsıyor ve {x} daha uygun.').replace('{x}', para(-fark));
    else if (fark > 0 && fark <= 1000) ipucu = t('{x} ekleyerek Gelişmiş pakete geçebilir; 3-4 sayfa, galeri, form ve animasyonun tamamını alabilirsiniz.').replace('{x}', para(fark));
    else ipucu = t('İhtiyacınıza göre hesaplanmış özel seçim.');
    $('total').textContent = para(s.toplam);
    $('tip').textContent = ipucu;
  }
  $('pages').addEventListener('change', hesapla);
  ekler.forEach(function (c) { c.addEventListener('change', hesapla); });
  $('calcQuote').addEventListener('click', function () { $('paket').value = 'hesap'; });
  $$('[data-plan]').forEach(function (a) { a.addEventListener('click', function () { $('paket').value = a.dataset.plan; }); });

  /* ---- Teklif formu (Netlify Forms; gönderilemezse ziyaretçinin e-posta uygulamasını açar) ---- */
  function hata(id, m) {
    $(id + '-err').textContent = m;
    if (m) $(id).setAttribute('aria-invalid', 'true'); else $(id).removeAttribute('aria-invalid');
  }
  function gecerli() {
    var a = $('ad').value.trim(), u = $('ulasim').value.trim(), m = $('mesaj').value.trim();
    hata('ad', a ? '' : t('Lütfen adınızı yazın.'));
    hata('ulasim', u ? '' : t('Size dönebilmem için telefon veya e-posta yazın.'));
    hata('mesaj', m ? '' : t('Lütfen istediğiniz siteyi kısaca anlatın.'));
    if (!a) $('ad').focus(); else if (!u) $('ulasim').focus(); else if (!m) $('mesaj').focus();
    return !!(a && u && m);
  }
  function metin() {
    var p = $('paket'), satir = [t('Ad') + ': ' + $('ad').value.trim(), t('Telefon veya e-posta') + ': ' + $('ulasim').value.trim()];
    if ($('isletme').value.trim()) satir.push(t('İşletme') + ': ' + $('isletme').value.trim());
    if (p.value === 'hesap') {
      var s = secim();
      var liste = [t(s.sayfa + ' sayfa')].concat(s.secili.map(function (c) { return c.nextElementSibling.textContent; }));
      satir.push(t('Seçim') + ': ' + liste.join(', ') + ' (' + t('Tahmini fiyat') + ': ' + para(s.toplam) + ')');
    } else satir.push(t('Paket') + ': ' + p.options[p.selectedIndex].textContent);
    return satir.join('\n') + '\n\n' + $('mesaj').value.trim();
  }
  ['ad', 'ulasim', 'mesaj'].forEach(function (id) {
    $(id).addEventListener('input', function () { if ($(id).value.trim()) hata(id, ''); });
  });
  $('quote').addEventListener('submit', function (e) {
    e.preventDefault();
    if (!gecerli()) { $('status').textContent = ''; return; }
    if (location.protocol === 'file:' || /\.github\.io$/.test(location.hostname)) return epostaAc();
    $('ozet').value = metin();
    $('gonder').disabled = true;
    $('status').textContent = t('Gönderiliyor...');
    fetch('/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams(new FormData($('quote'))).toString()
    }).then(function (r) {
      if (!r.ok) throw new Error(r.status);
      $('quote').reset();
      $('status').textContent = t('Mesajınız ulaştı, teşekkürler. En kısa sürede döneceğim.');
    }).catch(epostaAc).then(function () { $('gonder').disabled = false; });
  });
  function epostaAc() {
    $('status').textContent = t('E-posta uygulamanız açılıyor. Açılmazsa “Mesajı Kopyala” ile kopyalayıp elle gönderebilirsiniz.');
    location.href = 'mailto:' + MAIL + '?subject=' + encodeURIComponent(t('Web Sitesi Teklifi')) +
      '&body=' + encodeURIComponent(metin().replace(/\r?\n/g, '\r\n'));
  }
  if (WHATSAPP) {
    $('wa').href = 'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent('Merhaba, web sitesi için yazıyorum.');
    $('wa').hidden = false;
  }
  function kopyala(s, tamam) {
    var son = function (ok) { $('status').textContent = t(ok ? tamam : 'Kopyalanamadı. Metni elle seçip kopyalayın.'); };
    if (!navigator.clipboard) return son(false);
    navigator.clipboard.writeText(s).then(function () { son(true); }, function () { son(false); });
  }
  $('copyMsg').addEventListener('click', function () { if (gecerli()) kopyala(metin(), 'Mesaj kopyalandı.'); });
  $('copyMail').addEventListener('click', function () { kopyala(MAIL, 'Adres kopyalandı.'); });

  /* ---- Başka bölümlerden formu doldurma (asistan, site kontrolü) ---- */
  ES.formDoldur = function (veri) {
    if (veri.paket) $('paket').value = veri.paket;
    // Ziyaretçinin yazdığını silme, altına ekle.
    var eski = $('mesaj').value.trim();
    if (veri.mesaj && eski.indexOf(veri.mesaj) < 0) $('mesaj').value = (eski ? eski + '\n\n' : '') + veri.mesaj;
    hata('mesaj', '');
    $('status').textContent = t('Bilgiler forma eklendi. Adınızı ve size ulaşabileceğim bir bilgiyi yazıp gönderin.');
    $('iletisim').scrollIntoView();
    $('ad').focus({ preventScroll: true });
  };

  /* ---- Site kontrolü ---- */
  var ONERI = [
    "SSL sertifikası kurulmalı ve http adresi https adresine yönlenmeli.",
    "Sayfalar telefon ekranına göre yeniden düzenlenmeli.",
    "Büyük fotoğraflar küçültülmeli, gereksiz eklentiler kaldırılmalı.",
    "Telefon numarası dokununca arayan bir bağlantı olmalı.",
    "Bilgiler güncellenmeli ve Google'daki bilgilerle aynı olmalı.",
    "Sayfa başlıkları düzeltilmeli, site Search Console'a eklenmeli.",
    "Paylaşım görseli ve açıklaması eklenmeli.",
    "Alan adı hesabının sizin adınıza olduğu doğrulanmalı."
  ];
  function kontrolEksik() {
    return ONERI.filter(function (_, i) { var c = $('kontrolForm').querySelector('[name=k' + i + ']:checked'); return c && c.value !== '0'; });
  }
  function kontrolYaz() {
    var n = $('kontrolForm').querySelectorAll('input:checked').length, bitti = n === ONERI.length, eksik = kontrolEksik();
    $('kPuan').textContent = bitti ? (n - eksik.length) + ' / ' + n : '';
    $('kYorum').textContent = !n ? t('Soruları cevapladıkça sonuç burada görünecek.')
      : !bitti ? t('{x} soruyu cevapladınız, {y} soru kaldı.').replace('{x}', n).replace('{y}', ONERI.length - n)
      : t(!eksik.length ? 'Temel konularda eksik görünmüyor. Bilgileri güncel tutmaya devam edin.'
        : eksik.length <= 3 ? 'Birkaç düzeltmeyle toparlanır. Şunlara bakın:' : 'Siteniz müşteri kaçırıyor olabilir. Önce şunlara bakın:');
    $('kListe').textContent = '';
    if (bitti) eksik.forEach(function (x) { var li = document.createElement('li'); li.textContent = t(x); $('kListe').appendChild(li); });
    $('kTeklif').textContent = t('Eksikleri teklif formuna ekle');
    $('kTeklif').hidden = !(bitti && eksik.length);
  }
  $('kontrolForm').addEventListener('change', kontrolYaz);
  $('kontrolForm').addEventListener('submit', function (e) { e.preventDefault(); });
  $('kTeklif').addEventListener('click', function (e) {
    e.preventDefault();
    ES.formDoldur({ mesaj: t('Site kontrolü sonucum') + ' (' + $('kPuan').textContent + '):\n' + kontrolEksik().map(function (x) { return '- ' + t(x); }).join('\n') });
  });

  /* ---- Portfolyo filtresi ---- */
  $$('.chip[data-filter]').forEach(function (b) {
    b.addEventListener('click', function () {
      $$('.chip[data-filter]').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      $$('.work').forEach(function (k) { k.hidden = b.dataset.filter !== 'hepsi' && k.dataset.cat !== b.dataset.filter; });
    });
  });

  /* ---- Önce / sonra karşılaştırması ---- */
  $('farkAyar').addEventListener('input', function () { $('farkKutu').style.setProperty('--k', this.value + '%'); });

  /* ---- SSS araması ---- */
  var sorular = $$('#sss details');
  $('faqSearch').addEventListener('input', function () {
    var yerel = en ? 'en' : 'tr', q = this.value.trim().toLocaleLowerCase(yerel), kac = 0;
    sorular.forEach(function (d) {
      d.hidden = d.textContent.toLocaleLowerCase(yerel).indexOf(q) < 0;
      if (!d.hidden) kac++;
    });
    $('faqEmpty').hidden = kac > 0;
  });

  /* ---- Menüde bulunulan bölümü işaretle ---- */
  var baglar = $$('#menu a');
  var bolum = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      baglar.forEach(function (a) {
        var bu = a.getAttribute('href') === '#' + e.target.id;
        a.classList.toggle('active', bu);
        if (bu) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
      });
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  $$('main section[id], #ust').forEach(function (s) { bolum.observe(s); });

  /* ---- Hareketler: yalnızca fare varsa ve ziyaretçi hareketi kapatmadıysa ---- */
  if (!ES.sakin) {
    if (matchMedia('(hover: hover)').matches) {
      addEventListener('mousemove', function (e) {
        $('cursor').style.transform = 'translate(' + e.clientX + 'px,' + e.clientY + 'px)';
      }, { passive: true });
      $$('.feat,.plan').forEach(function (c) {
        c.addEventListener('mousemove', function (e) {
          var r = c.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
          c.style.setProperty('--x', x + 'px');
          c.style.setProperty('--y', y + 'px');
          c.style.transform = 'perspective(900px) rotateX(' + (0.5 - y / r.height) * 6 + 'deg) rotateY(' + (x / r.width - 0.5) * 7 + 'deg)';
        });
        c.addEventListener('mouseleave', function () { c.style.transform = ''; });
      });
    }
    var sayac = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        var el = e.target, hedef = Number(el.dataset.target), bas = performance.now();
        sayac.unobserve(el);
        requestAnimationFrame(function adim(z) {
          var o = Math.max(0, Math.min(1, (z - bas) / 1200));
          sayiYaz(el, Math.round(hedef * (1 - Math.pow(1 - o, 3))));
          if (o < 1) requestAnimationFrame(adim);
        });
      });
    }, { threshold: 0.5 });
    sayilar.forEach(function (s) { sayac.observe(s); });
  }

  $('lang').addEventListener('click', function () { dilAyarla(!en); ES.yaz('es-dil', en ? 'en' : 'tr'); });
  if (ES.oku('es-dil') === 'en') dilAyarla(true); else { fiyatYaz(); hesapla(); kontrolYaz(); }
  // Rehber sayfasındaki asistandan gelindiyse formu doldur.
  try {
    var gelen = JSON.parse(sessionStorage.getItem('es-form'));
    sessionStorage.removeItem('es-form');
    if (gelen) ES.formDoldur(gelen);
  } catch (e) {}
})();
