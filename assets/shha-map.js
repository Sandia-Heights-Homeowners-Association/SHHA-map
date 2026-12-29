/* Public map controls; reapplied after every qgis2web export. */
(function () {
  var target = document.getElementById('map');
  if (!target || typeof map === 'undefined' || typeof ol === 'undefined') return;
  target.setAttribute('aria-label', 'Interactive Sandia Heights neighborhood map');
  var overlays = layersList.slice();
  // qgis2web uses either a hyphen or a dash between group and layer names.
  var parcelLayer = overlays.find(function (layer) {
    return /^Sandia Heights Parcels [-–—] Development Units Parcels$/.test(layer.get('popuplayertitle'));
  });
  if (parcelLayer) overlays.forEach(function (layer) {
    layer.setVisible(layer === parcelLayer || layer.get('popuplayertitle') === 'Sandia Heights Development Units Boundaries');
  });
  var extent = ol.extent.createEmpty();
  var areaLayers = overlays.filter(function (layer) {
    var source = layer.getSource();
    var feature = source && source.getFeatures && source.getFeatures()[0];
    return feature && /Polygon/.test(feature.getGeometry().getType());
  });
  overlays.forEach(function (layer) {
    var source = layer.getSource();
    if (layer.getVisible() && source && typeof source.getExtent === 'function') ol.extent.extend(extent, source.getExtent());
    if (source && source.setAttributions) source.setAttributions('<a href="https://sandiahomeowners.org" target="_blank" rel="noopener">SHHA neighborhood layers</a>');
  });
  if (ol.extent.isEmpty(extent)) areaLayers.forEach(function (layer) { ol.extent.extend(extent, layer.getSource().getExtent()); });
  var streetSource = new ol.source.OSM({
    url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png', maxZoom: 19, crossOrigin: 'anonymous',
    attributions: '© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap contributors</a>'
  });
  var streetLayer = new ol.layer.Tile({ source: streetSource, preload: 0, visible: true, displayInLayerSwitcher: false });
  streetLayer.set('shhaBasemap', true);
  map.getLayers().insertAt(0, streetLayer);
  var imagerySource = new ol.source.XYZ({
    url: 'https://basemap.nationalmap.gov/arcgis/rest/services/USGSImageryOnly/MapServer/tile/{z}/{y}/{x}',
    // This neighborhood has cached imagery through level 16; closer views upscale it.
    maxZoom: 16, crossOrigin: 'anonymous',
    attributions: '<a href="https://www.usgs.gov/the-national-map-data-delivery" target="_blank" rel="noopener">USDA, USGS The National Map aerial imagery</a>'
  });
  var imageryLayer = new ol.layer.Tile({ source: imagerySource, preload: 0, visible: false, displayInLayerSwitcher: false });
  imageryLayer.set('shhaBasemap', true);
  map.getLayers().insertAt(0, imageryLayer);
  var toolbar = document.createElement('header');
  toolbar.className = 'map-toolbar';
  toolbar.innerHTML = '<div class="map-brand"><img src="shha-map.svg" alt="" width="30" height="30">' +
    '<div><h1>Sandia Heights</h1><p>Neighborhood map</p></div></div>' +
    '<form class="address-search" role="search" aria-label="Neighborhood addresses" hidden>' +
    '<input type="search" aria-label="Search by address" placeholder="Search by address" autocomplete="off" spellcheck="false" maxlength="120" required>' +
    '<button type="submit">Search</button><span class="address-announcement" role="status"></span>' +
    '<div class="address-results" hidden><p></p><ul aria-label="Matching addresses"></ul></div></form>' +
    '<div class="map-actions">' +
    '<button type="button" id="map-layers" aria-expanded="false" aria-controls="map-layer-panel">Layers</button>' +
    '<button type="button" id="map-view-toggle" aria-expanded="false" aria-controls="map-view-controls">View</button>' +
    '<div id="map-view-controls" class="map-view-controls">' +
    '<button type="button" id="map-fit">Fit neighborhood</button>' +
    '<label class="background-control">Background <select id="map-background"><option value="streets">OpenStreetMap</option><option value="imagery">Satellite / aerial</option><option value="plain">Plain</option></select></label>' +
    '<label class="opacity-control" for="map-opacity">Area opacity <input id="map-opacity" type="range" min="0" max="100" value="55"><output id="map-opacity-value" for="map-opacity">55%</output></label>' +
    '</div></div>';
  target.parentNode.insertBefore(toolbar, target);
  document.body.classList.add('has-map-toolbar');
  var panel = document.createElement('aside');
  panel.id = 'map-layer-panel'; panel.className = 'map-layer-panel'; panel.setAttribute('aria-label', 'Neighborhood layers'); panel.hidden = true;
  panel.innerHTML = '<div class="layer-panel-heading"><h2>Neighborhood layers</h2><button type="button" aria-label="Close layers">×</button></div>' +
    '<p class="layer-panel-help">Choose layers, then open a legend to select individual categories.</p>';
  var layerButton = document.getElementById('map-layers');
  layerButton.after(panel);
  var viewButton = document.getElementById('map-view-toggle');
  var viewControls = document.getElementById('map-view-controls');
  var compactToolbar = window.matchMedia('(max-width: 640px)');
  var tip = document.createElement('aside');
  tip.className = 'map-tip';
  tip.setAttribute('aria-label', 'Map tips');
  tip.innerHTML = '<button type="button" aria-label="Dismiss map tips">×</button>' +
    '<strong>Explore the map</strong>' +
    '<p>Open <b>Layers</b> for more details, including speed limits, fire hydrants and trees.</p>' +
    '<p>Use <span class="tip-mobile"><b>View</b> → </span><b>Background</b> to switch from OpenStreetMap to <b>Satellite / aerial</b>.</p>';
  toolbar.after(tip);
  function dismissTip() { tip.remove(); }
  tip.querySelector('button').addEventListener('click', function () {
    dismissTip();
    layerButton.focus();
  });
  document.getElementById('map-background').addEventListener('change', dismissTip);
  var openButton = null;
  function togglePanel(button) {
    if (button) dismissTip();
    openButton = button === openButton ? null : button;
    panel.hidden = openButton !== layerButton;
    layerButton.setAttribute('aria-expanded', String(!panel.hidden));
    viewButton.setAttribute('aria-expanded', String(openButton === viewButton));
  }
  function closePanel(restoreFocus) {
    var button = openButton;
    togglePanel(null);
    if (restoreFocus && button) button.focus();
  }
  layerButton.addEventListener('click', function () { togglePanel(layerButton); });
  viewButton.addEventListener('click', function () { togglePanel(viewButton); });
  panel.querySelector('button').addEventListener('click', function () { closePanel(true); });
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && openButton) closePanel(true);
    else if (event.key === 'Escape' && tip.isConnected) dismissTip();
  });
  document.addEventListener('pointerdown', function (event) {
    if (!compactToolbar.matches || !openButton) return;
    var activePanel = openButton === layerButton ? panel : viewControls;
    if (!openButton.contains(event.target) && !activePanel.contains(event.target)) closePanel(false);
  });
  compactToolbar.addEventListener('change', function () {
    if (openButton === viewButton) closePanel(false);
  });
  if (typeof layerSwitcher !== 'undefined') map.removeControl(layerSwitcher);
  // Group the menu independently of the OpenLayers drawing order.
  var groups = {
    'Parcels & Boundaries': ['Agency Properties', 'Census Blocks', 'County Zoning', 'Development Unit Boundaries',
      'Development Units Parcels', 'Property Maintenance', 'Residential Parcels', 'Undeveloped Parcels'],
    'Infrastructure': ['Culverts', 'Fire Hydrants', 'Unmaintained Areas'],
    'Roads & Signs': ['Road Signs', 'Roads and Streets', 'Speed Limits', 'Street Name Signs'],
    'Other': [],
    'Community & Environment': ['Book Exchanges', 'Solar Panels', 'Swimming Pools', 'Trees']
  };
  var groupOrder = Object.keys(groups);
  var labels = {
    'Culverts — culverts': 'Culverts', 'SH CB blocks': 'Census Blocks',
    'SH Unmaintained Areas': 'Unmaintained Areas', 'BookExchanges': 'Book Exchanges',
    'Sandia Heights Development Units Boundaries': 'Development Unit Boundaries',
    'Roads and Streets - Speed Limits': 'Speed Limits'
  };
  var ordered = overlays.map(function (layer) {
    var title = layer.get('popuplayertitle') || 'Map layer';
    var name = labels[title] || title.replace(/^Sandia Heights Parcels [-–—] /, '');
    var group = groupOrder.find(function (key) { return groups[key].includes(name); }) || 'Other';
    return { layer: layer, name: name, group: group };
  }).sort(function (a, b) { return groupOrder.indexOf(a.group) - groupOrder.indexOf(b.group) || a.name.localeCompare(b.name); });
  var section;
  var locate = ShhaLayerTools.installLocator(map);
  if (parcelLayer) {
    var searchForm = toolbar.querySelector('.address-search');
    ShhaLayerTools.installAddressSearch(searchForm, parcelLayer.getSource().getFeatures(), locate);
    searchForm.hidden = false;
    if (typeof controlGeocoder !== 'undefined') map.removeControl(controlGeocoder);
    if (typeof geocoderLayer !== 'undefined') map.removeLayer(geocoderLayer);
  }
  ordered.forEach(function (entry, index) {
    var layer = entry.layer;
    if (!index || ordered[index - 1].group !== entry.group) {
      section = document.createElement('section');
      var heading = document.createElement('h3');
      heading.textContent = entry.group;
      section.appendChild(heading);
      panel.appendChild(section);
    }
    ShhaLayerTools.installSigns(layer);
    var row = document.createElement('div'); row.className = 'map-layer-row';
    var label = document.createElement('label');
    var checkbox = document.createElement('input'); checkbox.type = 'checkbox'; checkbox.id = 'map-layer-' + index; checkbox.checked = layer.getVisible();

    label.appendChild(checkbox); label.appendChild(document.createTextNode(entry.name));
    checkbox.addEventListener('change', function () { layer.setVisible(checkbox.checked); });
    layer.on('change:visible', function () { checkbox.checked = layer.getVisible(); });
    row.appendChild(label);
    var title = layer.get('title') || ''; var legendStart = title.search(/<br\s*\/?\s*>/i);
    if (legendStart !== -1) {
      var details = document.createElement('details'); var summary = document.createElement('summary'); summary.textContent = 'Legend'; details.appendChild(summary);
      var legend = document.createElement('div'); legend.className = 'map-legend';
      // Preserve the same generated legend HTML previously shown by qgis2web.
      legend.innerHTML = title.slice(legendStart).replace(/^<br\s*\/?\s*>/i, ''); details.appendChild(legend); row.appendChild(details);
      ShhaLayerTools.installLegend(layer, legend);
    }
    section.appendChild(row);
  });
  var opacity = document.getElementById('map-opacity');
  function applyOpacity() {
    areaLayers.forEach(function (layer) { layer.setOpacity(Number(opacity.value) / 100); });
    document.getElementById('map-opacity-value').textContent = opacity.value + '%';
  }
  opacity.addEventListener('input', applyOpacity); applyOpacity();
  document.getElementById('map-background').addEventListener('change', function (event) {
    streetLayer.setVisible(event.target.value === 'streets'); imageryLayer.setVisible(event.target.value === 'imagery');
  });
  var status = document.createElement('div'); status.className = 'map-background-status'; status.setAttribute('role', 'status'); status.hidden = true;
  status.textContent = 'Selected background is unavailable. Try another background or choose Plain.'; target.parentNode.appendChild(status);
  [[streetSource, streetLayer], [imagerySource, imageryLayer]].forEach(function (background) {
    background[0].on('tileloaderror', function () { status.hidden = !background[1].getVisible(); });
    background[0].on('tileloadend', function () { if (background[1].getVisible()) status.hidden = true; });
    background[1].on('change:visible', function () { status.hidden = true; });
  });
  function updateSize() {
    document.documentElement.style.setProperty('--map-toolbar-height', toolbar.getBoundingClientRect().height + 'px'); map.updateSize();
  }
  function fitNeighborhood(animate) {
    updateSize(); if (!ol.extent.isEmpty(extent)) map.getView().fit(extent, { padding: [30, 34, 42, 34], duration: animate ? 200 : 0 });
  }
  document.getElementById('map-fit').addEventListener('click', function () {
    if (openButton === viewButton) closePanel(true);
    fitNeighborhood(true);
  });
  window.addEventListener('resize', updateSize);
  if (typeof ResizeObserver !== 'undefined') new ResizeObserver(updateSize).observe(toolbar);
  updateSize(); fitNeighborhood(false);
})();
