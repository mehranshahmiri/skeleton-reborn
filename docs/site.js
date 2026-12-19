// Documentation site only. Skeleton Reborn itself ships no JavaScript.
(function () {
  var root = document.documentElement;

  var toggle = document.getElementById('theme');
  function isDark() {
    return root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
  }
  function label() {
    var next = isDark() ? 'light' : 'dark';
    toggle.innerHTML = (next === 'light' ? '&#9728;' : '&#9790;') + '<span class="mode-text"> ' + (next === 'light' ? 'Light' : 'Dark') + ' mode</span>';
    toggle.setAttribute('aria-label', 'Switch to ' + next + ' mode');
    toggle.title = 'Switch to ' + next + ' mode';
  }
  try { var saved = localStorage.getItem('theme'); if (saved) root.dataset.theme = saved; } catch (e) {}
  toggle.hidden = false;
  label();
  toggle.addEventListener('click', function () {
    root.dataset.theme = isDark() ? 'light' : 'dark';
    try { localStorage.setItem('theme', root.dataset.theme); } catch (e) {}
    label();
  });

  document.querySelectorAll('.snippet').forEach(function (box) {
    if (!navigator.clipboard) return;
    var button = document.createElement('button');
    button.type = 'button';
    button.className = 'copy';
    button.textContent = 'Copy';
    button.addEventListener('click', function () {
      navigator.clipboard.writeText(box.querySelector('code').textContent).then(function () {
        button.textContent = 'Copied';
        setTimeout(function () { button.textContent = 'Copy'; }, 1500);
      });
    });
    box.appendChild(button);
  });

  // Accent picker: choose readable text for the chosen colour.
  function luminance(hex) {
    var c = [1, 3, 5].map(function (i) {
      var v = parseInt(hex.substr(i, 2), 16) / 255;
      return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
  }
  var picker = document.getElementById('accent');
  if (picker) picker.addEventListener('input', function (e) {
    var accent = e.target.value;
    var on = luminance(accent) > 0.179 ? '#111111' : '#ffffff';
    root.style.setProperty('--accent', accent);
    root.style.setProperty('--accent-hover', accent);
    root.style.setProperty('--on-accent', on);
    document.getElementById('themecss').textContent =
      ':root {\n  --accent: ' + accent + ';\n  --accent-hover: ' + accent + ';\n  --on-accent: ' + on + ';\n}';
  });
})();
