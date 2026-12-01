/* Legend filters and address search use the existing public features. */
(function () {
  'use strict';
  function categoryKey(feature, config, ruleMatches) {
    if (config.kind === 'rules') {
      for (var i = 0; i < config.rules.length; i++) if (ruleMatches(config.rules[i], feature)) return 'rule:' + i;
      return 'none';
    }
    var value = feature.get(config.field);
    var text = value === null || value === undefined ? 'default' : String(value);
    return config.values.indexOf(text) >= 0 ? 'value:' + text : 'other';
  }
  function installLegend(layer, legend) {
    var config = layer.get('shhaCategories');
    if (!config) return;
    var matchesRule = function (name, feature) { return window[name]({ feature: feature, variables: {} }); };
    var classify = function (feature) { return categoryKey(feature, config, matchesRule); };
    var counts = new Map();
    layer.getSource().getFeatures().forEach(function (feature) {
      var key = classify(feature); counts.set(key, (counts.get(key) || 0) + 1);
    });
    var entries = Array.from(legend.querySelectorAll('img')).map(function (image, index) {
      var label = ''; var node = image.nextSibling;
      while (node && node.nodeName !== 'BR' && node.nodeName !== 'IMG') { label += node.textContent; node = node.nextSibling; }
      return { image: image.cloneNode(true), label: label.trim(), index: index };
    });
    if (config.kind === 'field') {
      var unused = config.values.slice();
      entries.forEach(function (entry) {
        if (!entry.label) { entry.key = 'other'; return; }
        var index = unused.indexOf(entry.label);
        if (index >= 0) { entry.key = 'value:' + entry.label; unused.splice(index, 1); }
      });
      entries.forEach(function (entry) {
        if (!entry.key) {
          if (!unused.length) throw new Error('Legend category does not match the exported styles.');
          entry.key = 'value:' + unused.shift();
        }
      });
      if (counts.has('other') && !entries.some(function (entry) { return entry.key === 'other'; })) entries.push({ key: 'other', label: 'Other / unclassified' });
    } else entries.forEach(function (entry) { entry.key = 'rule:' + entry.index; });
    var selected = new Map(entries.map(function (entry) { return [entry.key, true]; }));
    var allows = function (feature) { return selected.get(classify(feature)) === true; };
    var style = layer.getStyleFunction();
    layer.setStyle(function (feature, resolution) { return allows(feature) ? style(feature, resolution) : []; });
    var title = layer.get('popuplayertitle');
    legend.replaceChildren();
    var actions = document.createElement('div'); actions.className = 'legend-actions';
    ['All', 'None'].forEach(function (text) {
      var button = document.createElement('button'); button.type = 'button'; button.textContent = text;
      button.setAttribute('aria-label', text + ' categories in ' + title);
      button.addEventListener('click', function () {
        selected.forEach(function (_, key) { selected.set(key, text === 'All'); });
        legend.querySelectorAll('input').forEach(function (input) { input.checked = text === 'All'; });
        layer.changed();
      }); actions.appendChild(button);
    }); legend.appendChild(actions);
    entries.forEach(function (entry) {
      var label = document.createElement('label'); label.className = 'legend-category';
      var checkbox = document.createElement('input'); checkbox.type = 'checkbox'; checkbox.checked = true;
      checkbox.dataset.categoryKey = entry.key;
      var text = entry.label || (entry.key === 'other' ? 'Other / unclassified' : 'Unlabeled category');
      checkbox.setAttribute('aria-label', text);
      checkbox.addEventListener('change', function () { selected.set(entry.key, checkbox.checked); layer.changed(); });
      label.appendChild(checkbox); if (entry.image) label.appendChild(entry.image);
      var caption = document.createElement('span'); caption.textContent = text; label.appendChild(caption);
      var count = document.createElement('span'); count.className = 'category-count'; count.textContent = counts.get(entry.key) || 0; label.appendChild(count);
      legend.appendChild(label);
    });
  }
  function installLocator(map) {
    var source = new ol.source.Vector();
    map.addLayer(new ol.layer.Vector({ source: source, displayInLayerSwitcher: false, zIndex: 1000,
      style: new ol.style.Style({ stroke: new ol.style.Stroke({ color: '#00d5ff', width: 4 }), fill: new ol.style.Fill({ color: 'rgba(0,180,230,.12)' }), image: new ol.style.Circle({ radius: 9, fill: new ol.style.Fill({ color: '#00d5ff' }), stroke: new ol.style.Stroke({ color: '#14394d', width: 2 }) }) }) }));
    document.getElementById('map-fit').addEventListener('click', function () { source.clear(); });
    return function (features) {
      source.clear();
      source.addFeatures(features.map(function (feature) { return feature.clone(); }));
      map.getView().fit(source.getExtent(), { padding: [36, 32, 36, 32], maxZoom: 19, duration: 200 });
    };
  }
  function addressTokens(text) {
    var aliases = {
      avenue: 'ave', av: 'ave', boulevard: 'blvd', circle: 'cir', court: 'ct', drive: 'dr',
      lane: 'ln', la: 'ln', place: 'pl', road: 'rd', street: 'st', terrace: 'ter', northeast: 'ne'
    };
    return (text.toLowerCase().replace(/\./g, '').replace(/[^a-z0-9]+/g, ' ')
      .replace(/\b(?:apt|apartment|unit)\s+(?=[a-z0-9]+\s*$)/, '').match(/[a-z0-9]+/g) || [])
      .map(function (word) { return Object.hasOwn(aliases, word) ? aliases[word] : word; });
  }
  function indexAddresses(features) {
    var addresses = new Map();
    features.forEach(function (feature) {
      var label = String(feature.get('ADDRESS') || '').trim().replace(/\s+/g, ' ');
      var words = addressTokens(label);
      if (words.length < 2 || !/^[1-9]/.test(words[0]) || !feature.getGeometry()) return;
      var key = words.join(' ');
      if (!addresses.has(key)) {
        var withoutQuadrant = words.filter(function (word) { return !/^(ne|nw|se|sw)$/.test(word); });
        addresses.set(key, { label: label, variants: [words, withoutQuadrant, words.slice(1), withoutQuadrant.slice(1)], features: [] });
      }
      addresses.get(key).features.push(feature);
    });
    return Array.from(addresses.values());
  }
  function matchAddresses(index, query) {
    var words = addressTokens(query);
    if (!words.length) return [];
    return index.map(function (address) {
      var score = 0;
      address.variants.forEach(function (variant) {
        if (words.length > variant.length) return;
        var matches = words.every(function (word, i) {
          return i === words.length - 1 ? variant[i].startsWith(word) : variant[i] === word;
        });
        if (!matches) return;
        var complete = variant[words.length - 1] === words[words.length - 1];
        score = Math.max(score, complete ? (words.length === variant.length ? 3 : 2) : 1);
      });
      return { address: address, score: score };
    }).filter(function (result) { return result.score > 0; }).sort(function (a, b) {
      return b.score - a.score || a.address.label.localeCompare(b.address.label, 'en', { numeric: true });
    }).map(function (result) { return result.address; });
  }
  function installAddressSearch(form, features, locate) {
    var index = indexAddresses(features);
    var input = form.querySelector('input');
    var results = form.querySelector('.address-results');
    var status = form.querySelector('[role="status"]');
    var summary = results.querySelector('p');
    var list = form.querySelector('ul');
    var resultLimit = 8;
    function hide() { results.hidden = true; }
    function select(address) {
      input.value = address.label;
      input.focus();
      hide();
      status.textContent = 'Located ' + address.label + '.';
      locate(address.features);
    }
    function show(chooseSingle) {
      var query = input.value.trim();
      if (!query) { hide(); status.textContent = ''; return; }
      var matches = matchAddresses(index, query);
      if (chooseSingle && matches.length === 1) { select(matches[0]); return; }
      list.replaceChildren();
      matches.slice(0, resultLimit).forEach(function (address) {
        var item = document.createElement('li');
        var button = document.createElement('button');
        button.type = 'button';
        button.textContent = address.label;
        button.addEventListener('click', function () { select(address); });
        item.appendChild(button);
        list.appendChild(item);
      });
      summary.textContent = matches.length === 0 ? 'No addresses found in the neighborhood map.' :
        matches.length > resultLimit ? 'Showing ' + resultLimit + ' of ' + matches.length + ' matches. Keep typing to narrow your search.' :
        matches.length === 1 ? '1 matching address' : matches.length + ' matching addresses';
      status.textContent = summary.textContent;
      results.hidden = false;
    }
    input.addEventListener('input', function () { show(false); });
    form.addEventListener('submit', function (event) { event.preventDefault(); show(true); });
    form.addEventListener('focusout', function (event) {
      if (event.relatedTarget && !form.contains(event.relatedTarget)) hide();
    });
    document.addEventListener('pointerdown', function (event) { if (!form.contains(event.target)) hide(); });
    form.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && !results.hidden) {
        event.preventDefault();
        event.stopPropagation();
        input.focus();
        hide();
      }
      if (event.key === 'ArrowDown' && event.target === input) {
        if (results.hidden) show(false);
        var first = list.querySelector('button');
        if (first && !results.hidden) { event.preventDefault(); first.focus(); }
      }
    });
    document.getElementById('map-fit').addEventListener('click', function () {
      input.value = ''; status.textContent = ''; hide();
    });
  }
  window.ShhaLayerTools = {
    categoryKey: categoryKey, installLegend: installLegend,
    installLocator: installLocator, installAddressSearch: installAddressSearch,
    indexAddresses: indexAddresses, matchAddresses: matchAddresses
  };
})();
