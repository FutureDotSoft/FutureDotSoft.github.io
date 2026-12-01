// The address is not in the page source (against harvesting bots); it is put
// together only when the button is clicked.
document.querySelectorAll('button.reveal').forEach(function (b) {
  b.addEventListener('click', function () {
    var addr = ['tfos', 'todeR', 'utuf'].join('').split('').reverse().join('').toLowerCase() +
      String.fromCharCode(64) + ['gmail', 'com'].join('.');
    var a = document.createElement('a');
    a.href = 'mailto:' + addr;
    a.textContent = addr;
    b.replaceWith(a);
  });
});
