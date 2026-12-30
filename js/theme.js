// Runs before the page paints, so the saved theme never flashes.
(function () {
  var root = document.documentElement;

  function saved() {
    try { return localStorage.getItem('theme'); } catch (e) { return null; }
  }

  function apply(theme) {
    root.setAttribute('data-theme', theme);
    document.querySelector('meta[name="theme-color"]').content = theme === 'dark' ? '#0a0a0b' : '#fcfbfd';
    var btn = document.querySelector('.theme-btn');
    if (btn) btn.setAttribute('aria-label', 'Switch to ' + (theme === 'dark' ? 'light' : 'dark') + ' theme');
  }

  function current() {
    return saved() === 'light' ? 'light' : 'dark';
  }

  apply(current());

  document.addEventListener('DOMContentLoaded', function () {
    apply(current());
    document.querySelector('.theme-btn').addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      try { localStorage.setItem('theme', next); } catch (e) {}
      apply(next);
    });
  });
})();
