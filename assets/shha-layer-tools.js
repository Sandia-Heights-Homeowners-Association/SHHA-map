/* Legend filters and address search use the existing public features. */
(function () {
  'use strict';
  function categoryKey(feature, config, ruleMatches) {
    if (config.kind === 'rules') {
      for (var i = 0; i < config.rules.length; i++) if (ruleMatches(config.rules[i], feature)) return 'rule:' + i;
      return config.unlabeledKey || 'none';
    }
    var value = feature.get(config.field);
    var text = value === null || value === undefined ? 'default' : String(value);
    return config.values.indexOf(text) >= 0 ? 'value:' + text : 'other';
  }
  function installSigns(layer) {
    var title = layer.get('popuplayertitle');
    if (title !== 'Road Signs' && title !== 'Street Name Signs') return;
    var street = title === 'Street Name Signs';
    var field = street ? 'Street_Name_Present' : 'Name';
    var styles = new Map();
    var rows = [];
    function text(y, size, caption, color) {
      return '<text x="24" y="' + y + '" text-anchor="middle" font-family="Arial,sans-serif" font-weight="bold" font-size="' + size + '" fill="' + (color || '#141b21') + '">' + caption + '</text>';
    }
    function add(value, caption, shape, size) {
      var svg = '<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 48 48">' + shape + '</svg>';
      var src = 'data:image/svg+xml,' + encodeURIComponent(svg);
      styles.set(value, new ol.style.Style({ image: new ol.style.Icon({ src: src, scale: size / 48 }) }));
      rows.push('<img class="sign-icon" src="' + src + '" alt=""> ' + caption);
    }
    var diamond = '<path d="M24 1L47 24 24 47 1 24Z" fill="#ffcf33" stroke="#171b20" stroke-width="1.5"/>';
    if (street) {
      var post = '<path d="M24 6V46" stroke="#263d45" stroke-width="5"/>';
      var blades = '<g fill="#087849" stroke="white" stroke-width="1.5"><rect x="2" y="5" width="38" height="13" rx="2"/><rect x="8" y="19" width="38" height="13" rx="2"/></g><path d="M8 12H34M14 26H40" stroke="white" stroke-width="2"/>';
      add('0', 'No street name signs', post + '<circle cx="24" cy="18" r="16" fill="#c72828" stroke="white" stroke-width="2"/><path d="M15 18H33" stroke="white" stroke-width="5"/>', 32);
      add('2', 'Two street name signs', post + blades, 32);
    } else {
      ['10','15','20','25','30','35'].forEach(function (speed) {
        add(speed, speed + ' mph', '<rect x="6" y="2" width="36" height="44" rx="4" fill="white" stroke="black" stroke-width="2"/>' + text(13, 8, 'SPEED') + text(21, 8, 'LIMIT') + text(41, 21, speed), 32);
      });
      add('DEAD END', 'Dead end', diamond + text(23, 10, 'DEAD') + text(33, 10, 'END'), 40);
      add('Double Arrow', 'Double arrow', diamond + '<path d="M7 24L17 15V21H31V15L41 24 31 33V27H17V33Z"/>', 34);
      add('NO OUTLET', 'NO OUTLET', diamond + text(21, 10, 'NO') + text(30, 8, 'OUTLET'), 44);
      add('NP', 'No parking', '<circle cx="24" cy="24" r="21" fill="white" stroke="#c92128" stroke-width="4"/>' + text(35, 31, 'P') + '<path d="M9 9L39 39" stroke="#c92128" stroke-width="4"/>', 28);
      add('STOP', 'Stop', '<path d="M15 2H33L46 15V33L33 46H15L2 33V15Z" fill="#c92128" stroke="white" stroke-width="2"/>' + text(29, 14, 'STOP', 'white'), 30);
      add('TRAFFIC LIGHT', 'Traffic light', '<rect x="12" y="1" width="24" height="46" rx="6" fill="#18232b" stroke="white" stroke-width="1.5"/><circle cx="24" cy="11" r="5.5" fill="#ff3838"/><circle cx="24" cy="24" r="5.5" fill="#ffce23"/><circle cx="24" cy="37" r="5.5" fill="#21ce70"/>', 40);
    }
    var values = Array.from(styles.keys());
    add('', 'Other / unclassified', diamond + text(31, 21, '?'), 26);
    layer.set('title', title + '<br>' + rows.join('<br>'));
    layer.set('shhaCategories', { kind: 'field', field: field, values: values, signKeys: values.concat('') });
    layer.setStyle(function (feature) {
      return styles.get(String(feature.get(field))) || styles.get('');
    });
  }
  function installLegend(layer, legend) {
    var config = layer.get('shhaCategories');
    if (!config) return;
    var entries = Array.from(legend.querySelectorAll('img')).map(function (image, index) {
      var label = ''; var node = image.nextSibling;
      while (node && node.nodeName !== 'BR' && node.nodeName !== 'IMG') { label += node.textContent; node = node.nextSibling; }
      return { image: image.cloneNode(true), label: label.trim(), index: index };
    });
    // The exported blank hydrant rule returns null and supplies no symbol.
    // Give unmatched points the yellow legend marker after testing all rules.
    var hydrantMarker;
    if (layer.get('popuplayertitle') === 'Fire Hydrants' && config.kind === 'rules' &&
        entries.length && !entries[0].label) {
      config = Object.assign({}, config, { unlabeledKey: 'rule:0' });
      hydrantMarker = [new ol.style.Style({ image: new ol.style.Circle({
        radius: 6, fill: new ol.style.Fill({ color: '#fffa02' }),
        stroke: new ol.style.Stroke({ color: '#000', width: 1.52 })
      }) })];
    }
    var matchesRule = function (name, feature) { return window[name]({ feature: feature, variables: {} }); };
    var classify = function (feature) { return categoryKey(feature, config, matchesRule); };
    var counts = new Map();
    layer.getSource().getFeatures().forEach(function (feature) {
      var key = classify(feature); counts.set(key, (counts.get(key) || 0) + 1);
    });
    if (config.signKeys) {
      entries.forEach(function (entry, i) {
        entry.key = config.signKeys[i] ? 'value:' + config.signKeys[i] : 'other';
      });
    } else if (config.kind === 'field') {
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
    layer.setStyle(function (feature, resolution) {
      if (!allows(feature)) return [];
      var symbols = style(feature, resolution);
      return hydrantMarker && Array.isArray(symbols) && !symbols.length ? hydrantMarker : symbols;
    });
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
    categoryKey: categoryKey, installLegend: installLegend, installSigns: installSigns,
    installLocator: installLocator, installAddressSearch: installAddressSearch,
    indexAddresses: indexAddresses, matchAddresses: matchAddresses
  };
})();
