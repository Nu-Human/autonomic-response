// Opens the menu and its sections on phones and tablets.
(function () {
  var nav = document.getElementById('menu'), open = document.getElementById('open');
  open.addEventListener('click', function () { open.setAttribute('aria-expanded', nav.classList.toggle('on')); });
  nav.querySelectorAll('.has > button').forEach(function (b) {
    b.addEventListener('click', function () { b.setAttribute('aria-expanded', b.parentNode.classList.toggle('on')); });
  });
})();
