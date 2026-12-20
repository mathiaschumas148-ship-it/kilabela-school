// Menyu ya simu
  var btn = document.getElementById('menyu-btn');
  var menyu = document.getElementById('menyu');
  btn.addEventListener('click', function () {
    var wazi = menyu.classList.toggle('wazi');
    btn.setAttribute('aria-expanded', wazi);
  });
  menyu.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') { menyu.classList.remove('wazi'); btn.setAttribute('aria-expanded', false); }
  });
  // Mwaka wa hakimiliki otomatiki
  document.getElementById('mwaka').textContent = new Date().getFullYear();