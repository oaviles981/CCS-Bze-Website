// Dark mode: follows the visitor's device until they pick with the button.
// Loaded in <head> so a dark page never flashes white first.
(function () {
  var root = document.documentElement;
  var device = window.matchMedia('(prefers-color-scheme: dark)');
  var choice = null;
  try { choice = localStorage.getItem('theme'); } catch (e) {}

  var icons = {
    dark: '<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z"/>',
    light: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4"/>'
  };
  var button;

  function current() {
    return choice === 'dark' || choice === 'light' ? choice : (device.matches ? 'dark' : 'light');
  }

  function apply() {
    var theme = current();
    root.setAttribute('data-theme', theme);
    if (!button) return;
    var other = theme === 'dark' ? 'light' : 'dark';
    var label = other === 'dark' ? 'Dark mode' : 'Light mode';
    button.setAttribute('aria-label', 'Switch to ' + label.toLowerCase());
    button.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true">' + icons[other] + '</svg><span>' + label + '</span>';
  }

  apply();
  if (device.addEventListener) device.addEventListener('change', apply);

  document.addEventListener('DOMContentLoaded', function () {
    var nav = document.querySelector('.site-nav');
    if (!nav) return;
    button = document.createElement('button');
    button.type = 'button';
    button.className = 'theme-toggle';
    button.addEventListener('click', function () {
      choice = current() === 'dark' ? 'light' : 'dark';
      try { localStorage.setItem('theme', choice); } catch (e) {}
      apply();
    });
    nav.appendChild(button);
    apply();
  });
})();
