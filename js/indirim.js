// Süreli paket indirimi. Yeni kampanya için tarihi ve oranı değiştirin; tarih geçince normal fiyatlar kendiliğinden döner.
(function () {
  'use strict';
  var BITIS = Date.parse('2027-01-11T00:00:00+03:00'), ORAN = 0.2;
  ES.indirimVar = Date.now() < BITIS;
  ES.paketFiyat = function (n) { return ES.indirimVar ? Math.round(n * (1 - ORAN)) : n; };
})();
