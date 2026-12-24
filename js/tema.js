// Sayfa çizilmeden önce çalışır: kayıtlı temayı uygular, böylece renk "zıplaması" olmaz.
(function () {
  var root = document.documentElement;
  root.classList.add('js');
  var t = null;
  try { t = localStorage.getItem('es-tema'); } catch (e) {}
  if (t === 'light') root.dataset.theme = 'light';
})();
