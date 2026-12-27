/* Khmer Tech Hub — prototype interactions for the Stitch HTML reference.
   These handlers only demonstrate states. Real data, auth, and saving will
   be implemented in Next.js + Supabase later. */
(function () {
  var params = new URLSearchParams(window.location.search);
  var hash = window.location.hash.replace('#', '');

  function text(el) {
    return (el.textContent || '').replace(/\s+/g, ' ').trim();
  }

  function show(el, visible) {
    if (el) el.classList.toggle('hidden', !visible);
  }

  /* Placeholder links should not jump the page to the top. */
  Array.prototype.forEach.call(document.querySelectorAll('a[href="#"]'), function (a) {
    a.addEventListener('click', function (e) {
      e.preventDefault();
    });
  });

  /* Header search — filters the current prototype page live. */
  var searchForm = document.querySelector('[data-search-form]');
  var searchInput = document.querySelector('header input[name="q"]');
  if (searchForm) {
    searchForm.addEventListener('submit', function (e) {
      e.preventDefault();
    });
  }
  if (searchInput && params.get('q')) searchInput.value = params.get('q');

  /* ---------- Feed: category dropdown + search ---------- */
  var categorySelect = document.querySelector('[data-filter-category]');
  var feedPosts = Array.prototype.slice.call(document.querySelectorAll('article[data-category]'));

  if (feedPosts.length) {
    var selectedCategory = 'all';
    var feedEmpty = document.querySelector('[data-feed-empty]');

    function applyFeedFilters() {
      var query = searchInput ? searchInput.value.trim().toLowerCase() : '';
      var visible = 0;

      feedPosts.forEach(function (post) {
        var ok = selectedCategory === 'all' ||
          (post.getAttribute('data-category') || '').toLowerCase() === selectedCategory;
        if (ok && query) ok = text(post).toLowerCase().indexOf(query) !== -1;
        post.style.display = ok ? '' : 'none';
        if (ok) visible += 1;
      });

      show(feedEmpty, visible === 0);
    }

    if (categorySelect) {
      selectedCategory = categorySelect.value.toLowerCase();
      categorySelect.addEventListener('change', function () {
        selectedCategory = categorySelect.value.toLowerCase();
        applyFeedFilters();
      });
    }
    if (searchInput) searchInput.addEventListener('input', applyFeedFilters);
    applyFeedFilters();
  }

  /* Save is a visual state only; Supabase persistence comes later. */
  Array.prototype.forEach.call(document.querySelectorAll('.save-btn'), function (button) {
    button.addEventListener('click', function () {
      var saved = button.getAttribute('aria-pressed') === 'true';
      button.setAttribute('aria-pressed', saved ? 'false' : 'true');
      var label = button.querySelector('.save-text');
      if (label) label.textContent = saved ? 'Save' : 'Saved';
      button.classList.toggle('text-on-surface', !saved);
      button.classList.toggle('font-semibold', !saved);
    });
  });

  /* Prototype pagination control. */
  Array.prototype.forEach.call(document.querySelectorAll('[data-load-more]'), function (button) {
    button.addEventListener('click', function () {
      button.textContent = button.getAttribute('data-done-label') || 'No more items';
      button.disabled = true;
      button.style.opacity = '0.5';
      button.style.cursor = 'not-allowed';
    });
  });

  /* ---------- Hackathons: status tabs + selects + search ---------- */
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.filter-tab'));
  var hackathonCards = Array.prototype.slice.call(document.querySelectorAll('.hackathon-card'));
  var formatSelect = document.querySelector('[data-filter-format]');
  var costSelect = document.querySelector('[data-filter-free]');

  if (tabs.length && hackathonCards.length) {
    var activeStatus = hash || 'open';
    var validStatuses = tabs.map(function (tab) { return tab.getAttribute('data-filter'); });
    if (validStatuses.indexOf(activeStatus) === -1) activeStatus = 'open';

    var hackathonsEmpty = document.querySelector('[data-hackathons-empty]');

    function paintTabs() {
      tabs.forEach(function (tab) {
        var active = tab.getAttribute('data-filter') === activeStatus;
        tab.setAttribute('aria-pressed', active ? 'true' : 'false');
        tab.classList.toggle('text-on-surface', active);
        tab.classList.toggle('font-semibold', active);
        tab.classList.toggle('border-primary', active);
        tab.classList.toggle('text-on-surface-variant', !active);
        tab.classList.toggle('border-transparent', !active);
      });
    }

    function updateTabCounts() {
      tabs.forEach(function (tab) {
        var filter = tab.getAttribute('data-filter');
        var count = hackathonCards.filter(function (card) {
          return filter === 'all' || card.getAttribute('data-status') === filter;
        }).length;
        var countEl = document.querySelector('[data-tab-count="' + filter + '"]');
        if (countEl) countEl.textContent = String(count);
      });
    }

    function applyHackathonFilters() {
      var format = formatSelect ? formatSelect.value : 'any';
      var cost = costSelect ? costSelect.value : 'any';
      var query = searchInput ? searchInput.value.trim().toLowerCase() : '';
      var visible = 0;

      hackathonCards.forEach(function (card) {
        var ok = activeStatus === 'all' || card.getAttribute('data-status') === activeStatus;
        if (ok && format !== 'any') ok = card.getAttribute('data-format') === format;
        if (ok && cost !== 'any') ok = card.getAttribute('data-free') === cost;
        if (ok && query) ok = text(card).toLowerCase().indexOf(query) !== -1;
        card.style.display = ok ? '' : 'none';
        if (ok) visible += 1;
      });

      show(hackathonsEmpty, visible === 0);
    }

    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        activeStatus = tab.getAttribute('data-filter');
        if (history.replaceState) {
          history.replaceState(null, '', activeStatus === 'all'
            ? location.pathname + location.search
            : '#' + activeStatus);
        }
        paintTabs();
        applyHackathonFilters();
      });
    });

    if (formatSelect) formatSelect.addEventListener('change', applyHackathonFilters);
    if (costSelect) costSelect.addEventListener('change', applyHackathonFilters);
    if (searchInput) searchInput.addEventListener('input', applyHackathonFilters);

    paintTabs();
    updateTabCounts();
    applyHackathonFilters();
  }

  /* Header "Submit a hackathon" scrolls to the organiser card. */
  Array.prototype.forEach.call(document.querySelectorAll('[data-submit-hackathon]'), function (button) {
    button.addEventListener('click', function () {
      var card = document.getElementById('submit-event');
      if (card) {
        card.scrollIntoView({ behavior: 'smooth', block: 'center' });
      } else {
        window.location.href = 'hackathons.html#submit-event';
      }
    });
  });

  if (hash === 'submit-event') {
    var submitTarget = document.getElementById('submit-event');
    if (submitTarget) setTimeout(function () { submitTarget.scrollIntoView({ block: 'center' }); }, 60);
  }
})();
