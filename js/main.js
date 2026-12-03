// Mobile menu toggle
(function () {
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.textContent = open ? 'Close' : 'Menu';
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('open')) {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.textContent = 'Menu';
        toggle.focus();
      }
    });
  }

  // Footer year
  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();

  // Pre-select a service on the quote form when arriving from a "Get a Free Quote" button
  // e.g. contact.html?service=sod
  var select = document.getElementById('service');
  if (select) {
    var wanted = new URLSearchParams(window.location.search).get('service');
    if (wanted) {
      for (var i = 0; i < select.options.length; i++) {
        if (select.options[i].dataset.key === wanted) { select.selectedIndex = i; break; }
      }
    }
  }

  // Photo upload: keep total size reasonable so form submissions don't fail
  var files = document.getElementById('photos');
  var fileMsg = document.getElementById('photos-msg');
  if (files && fileMsg) {
    files.addEventListener('change', function () {
      var total = 0;
      for (var i = 0; i < files.files.length; i++) total += files.files[i].size;
      var mb = total / (1024 * 1024);
      if (files.files.length > 5 || mb > 8) {
        fileMsg.textContent = 'Please choose up to 5 photos, 8 MB total (you picked ' + files.files.length + ', ' + mb.toFixed(1) + ' MB).';
        files.setCustomValidity('Too many or too large');
      } else {
        fileMsg.textContent = files.files.length ? files.files.length + ' photo(s) attached.' : '';
        files.setCustomValidity('');
      }
    });
  }
})();
