// qgis2web exported legend symbols but no Road Signs renderer.
var style_RoadSigns_15 = (function () {
  const labels = ['', '10', '15', '20', '25', '30', '35', 'NP', 'STOP', 'TRAFFIC LIGHT', 'DEAD END', 'Double Arrow', 'NO OUTLET', 'No OUTLET'];
  const signs = labels.map((label, index) => new ol.style.Style({
    image: new ol.style.Icon({ src: 'styles/legend/RoadSigns_15_' + (index < 12 ? index + '.png' : 'no_outlet.svg') })
  }));
  return function (feature) {
    const index = labels.indexOf(String(feature.get('Name') || ''));
    return signs[index] || signs[0];
  };
})();
