// Small progressive enhancement: filter buttons on the portfolio table.
document.addEventListener('DOMContentLoaded', function () {
  var buttons = document.querySelectorAll('[data-filter]');
  if (!buttons.length) return;
  buttons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var f = btn.getAttribute('data-filter');
      buttons.forEach(function (b) { b.classList.toggle('is-on', b === btn); });
      document.querySelectorAll('[data-status]').forEach(function (row) {
        row.hidden = !(f === 'all' || row.getAttribute('data-status') === f);
      });
    });
  });
});
