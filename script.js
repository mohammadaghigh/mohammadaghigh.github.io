// Career chart: place each bar on a shared time axis.
(function () {
  var today = new Date();
  var now = today.getFullYear() + today.getMonth() / 12;
  var start = 2006;
  var step = 5;
  var span = now - start;

  document.querySelectorAll('#chart li').forEach(function (row) {
    var from = parseFloat(row.dataset.from);
    var to = row.dataset.to === 'now' ? now : parseFloat(row.dataset.to);
    var bar = row.querySelector('.bar');
    bar.style.setProperty('--x', (from - start) / span * 100 + '%');
    bar.style.setProperty('--w', (to - from) / span * 100 + '%');
  });

  document.getElementById('chart').style.setProperty('--ticks', span / step);

  var axis = document.getElementById('axis');
  for (var year = start; year < now - 1; year += step) {
    var label = document.createElement('span');
    label.textContent = year;
    label.style.left = (year - start) / span * 100 + '%';
    axis.appendChild(label);
  }
})();

// Cross-filter: choosing an area fades everything on the page that is not about it.
(function () {
  var filters = document.getElementById('filters');
  var status = document.getElementById('status');
  var buttons = filters.querySelectorAll('button');
  var items = document.querySelectorAll('[data-tags]');

  function count(selector, area) {
    return Array.prototype.filter.call(document.querySelectorAll(selector), function (el) {
      return el.dataset.tags.split(' ').indexOf(area) !== -1;
    }).length;
  }

  function plural(n, word) {
    return n + ' ' + word + (n === 1 ? '' : 's');
  }

  function apply(button) {
    var area = button.dataset.filter;
    buttons.forEach(function (b) {
      b.setAttribute('aria-pressed', String(b === button));
    });
    items.forEach(function (el) {
      var match = area === 'all' || el.dataset.tags.split(' ').indexOf(area) !== -1;
      el.classList.toggle('dim', !match);
    });
    status.textContent = area === 'all'
      ? 'Choose an area to highlight it across the whole page.'
      : button.textContent + ': ' + plural(count('#chart li', area), 'role') +
        ' and ' + plural(count('.project', area), 'project') + ' highlighted on this page.';
  }

  filters.addEventListener('click', function (event) {
    var button = event.target.closest('button');
    if (button) apply(button);
  });

  filters.hidden = false;
  apply(buttons[0]);
})();
