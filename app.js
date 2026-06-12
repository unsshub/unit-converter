(function() {
  'use strict';

  var state = {
    activeTab: 'quick',
    tabData: {}
  };

  var defaults = {
    length:      { from: 'm', to: 'ft' },
    weight:      { from: 'kg', to: 'lb' },
    volume:      { from: 'L', to: 'galUS' },
    temperature: { from: 'C', to: 'F' },
    area:        { from: 'm2', to: 'ft2' },
    currency:    { from: 'USD', to: 'EUR' },
    time:        { from: 's', to: 'min' },
    speed:       { from: 'km/h', to: 'mph' }
  };

  Object.keys(defaults).forEach(function(key) {
    state.tabData[key] = { from: defaults[key].from, to: defaults[key].to, value: '' };
  });
  state.tabData.quick = { value: '' };

  var $ = function(id) { return document.getElementById(id); };
  var panel = $('converter-panel');
  var tabs = document.querySelectorAll('.tab');
  var currencyFetching = false;

  function switchTab(tabId) {
    state.activeTab = tabId;
    tabs.forEach(function(t) {
      var isActive = t.getAttribute('data-tab') === tabId;
      t.classList.toggle('is-active', isActive);
      t.setAttribute('aria-selected', isActive);
    });
    render();
  }

  tabs.forEach(function(tab) {
    tab.addEventListener('click', function() {
      switchTab(tab.getAttribute('data-tab'));
    });
  });

  function render() {
    if (state.activeTab === 'quick') {
      renderQuickConvert();
    } else {
      renderConverter(state.activeTab);
    }
  }

  function renderQuickConvert() {
    var html = '<div class="quick-grid">';
    QUICK_PAIRS.forEach(function(pair, i) {
      var fromU = pair[0], toU = pair[1], cat = pair[2];
      var fromName = getUnitName(cat, fromU, 'en');
      var toName = getUnitName(cat, toU, 'en');
      var val = state.tabData.quick['v' + i] || '';
      var result = convert(val, fromU, toU, cat);
      var formatted = formatResult(result);
      html += '<div class="quick-row">';
      html += '  <div class="quick-label">' + fromName + ' → ' + toName + '</div>';
      html += '  <div class="quick-fields">';
      html += '    <input type="text" inputmode="decimal" class="quick-input" data-idx="' + i + '" value="' + val + '" placeholder="0" aria-label="' + fromName + '">';
      html += '    <span class="quick-result">' + formatted + '</span>';
      html += '  </div>';
      html += '</div>';
    });
    html += '</div>';
    panel.innerHTML = html;

    panel.querySelectorAll('.quick-input').forEach(function(input) {
      input.addEventListener('input', function() {
        var idx = parseInt(this.getAttribute('data-idx'), 10);
        state.tabData.quick['v' + idx] = this.value;
        var pair = QUICK_PAIRS[idx];
        var result = convert(this.value, pair[0], pair[1], pair[2]);
        var next = this.parentElement.querySelector('.quick-result');
        if (next) next.textContent = formatResult(result);
      });
    });
  }

  function renderConverter(category) {
    var catData = CONVERSION_DATA[category];
    var tabState = state.tabData[category];
    var units = getUnitKeys(category);
    var fromVal = tabState.from || defaults[category].from;
    var toVal = tabState.to || defaults[category].to;
    var inputVal = tabState.value || '';

    function unitOptions(selected) {
      return units.map(function(u) {
        var name = getUnitName(category, u, 'en');
        return '<option value="' + u + '"' + (u === selected ? ' selected' : '') + '>' + name + '</option>';
      }).join('');
    }

    var result = convert(inputVal, fromVal, toVal, category);
    var formatted = formatResult(result);

    var html = '<div class="converter-card">';
    html += '  <div class="converter-row">';
    html += '    <label class="converter-label" for="from-select">From</label>';
    html += '    <select id="from-select" class="unit-select">' + unitOptions(fromVal) + '</select>';
    html += '  </div>';
    html += '  <div class="converter-row">';
    html += '    <label class="converter-label" for="to-select">To</label>';
    html += '    <select id="to-select" class="unit-select">' + unitOptions(toVal) + '</select>';
    html += '    <button class="swap-btn" id="swap-btn" aria-label="Swap units">⇄</button>';
    html += '  </div>';
    html += '  <div class="converter-input-group">';
    html += '    <input type="text" inputmode="decimal" id="value-input" class="value-input" value="' + inputVal + '" placeholder="Enter value">';
    html += '    <div class="result-display" id="result-display">' + formatted + '</div>';
    html += '  </div>';
    html += '</div>';

    if (category === 'currency') {
      html += '<div id="currency-status" class="currency-status"></div>';
    }

    panel.innerHTML = html;

    function updateResult() {
      var vi = $('value-input');
      var fs = $('from-select');
      var ts = $('to-select');
      var rd = $('result-display');
      if (!vi || !fs || !ts || !rd) return;
      tabState.value = vi.value;
      tabState.from = fs.value;
      tabState.to = ts.value;
      var r = convert(vi.value, fs.value, ts.value, category);
      rd.textContent = formatResult(r);
    }

    var vi = $('value-input');
    var fs = $('from-select');
    var ts = $('to-select');
    var sb = $('swap-btn');
    if (vi) vi.addEventListener('input', updateResult);
    if (fs) fs.addEventListener('change', updateResult);
    if (ts) ts.addEventListener('change', updateResult);
    if (sb) sb.addEventListener('click', function() {
      var fromSel = $('from-select');
      var toSel = $('to-select');
      if (!fromSel || !toSel) return;
      var tmp = fromSel.value;
      fromSel.value = toSel.value;
      toSel.value = tmp;
      updateResult();
    });

    if (category === 'currency') initCurrency();
  }

  function initCurrency() {
    var statusEl = $('currency-status');
    var fromSel = $('from-select');
    var toSel = $('to-select');
    if (!statusEl || !fromSel || !toSel) return;

    if (currencyFetching) return;
    currencyFetching = true;

    if (!CONVERSION_DATA.currency.rates) {
      fromSel.disabled = true;
      toSel.disabled = true;
      statusEl.textContent = 'Loading exchange rates...';
    }

    fetchCurrencyRates().then(function() {
      currencyFetching = false;
      fromSel.disabled = false;
      toSel.disabled = false;
      statusEl.textContent = '';
      if (CONVERSION_DATA.currency.lastUpdated) {
        statusEl.textContent = 'Last updated: ' + CONVERSION_DATA.currency.lastUpdated;
      }
      var vi = $('value-input');
      if (vi && vi.value) {
        var result = convert(vi.value, fromSel.value, toSel.value, 'currency');
        var rd = $('result-display');
        if (rd) rd.textContent = formatResult(result);
      }
    }).catch(function() {
      currencyFetching = false;
      if (CONVERSION_DATA.currency.rates) {
        fromSel.disabled = false;
        toSel.disabled = false;
        statusEl.textContent = 'Could not update rates \u2014 using last available';
      } else {
        statusEl.textContent = 'Could not load rates. Check your connection.';
      }
    });
  }

  getCachedRates();
  switchTab('quick');
})();
