// The front page's room-code box: sends a phone to its room on the voting
// server. Material's instant navigation swaps pages without reloading, so
// the form is found again on each page change.
(function () {
  var SERVER = 'https://join.nutria.rigascg.com/';
  var LETTERS = 'ABCDEFGHJKLMNPQRSTUVWXYZ';

  function isCode(code) {
    return code.length === 4 && code.split('').every(function (c) {
      return LETTERS.indexOf(c) >= 0;
    });
  }

  function attach() {
    var form = document.querySelector('form[data-join]');
    if (!form || form.dataset.ready) return;
    form.dataset.ready = '1';
    var input = form.querySelector('input');
    var error = form.querySelector('.nutria-join__error');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var code = input.value.trim().toUpperCase();
      if (isCode(code)) {
        window.location.href = SERVER + code;
      } else {
        error.hidden = false;
        input.focus();
      }
    });
    input.addEventListener('input', function () { error.hidden = true; });
  }

  if (window.document$) {
    window.document$.subscribe(attach);
  } else {
    document.addEventListener('DOMContentLoaded', attach);
  }
})();
