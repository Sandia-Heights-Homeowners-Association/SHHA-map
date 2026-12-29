var size = 0;
var placement = 'point';
function categories_RoadsandStreets_9(feature, value, size, resolution, labelText,
                       labelFont, labelFill, bufferColor, bufferWidth,
                       placement, textAlign, offsetX, offsetY, overflow, repeat) {
    var valueStr = (value !== null && value !== undefined) ? value.toString() : 'default';
    switch(valueStr) {
        case 'StreetSignSearch':
            return [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(152,156,145,1.0)', lineDash: null, lineCap: 'round', lineJoin: 'round', width: 5.142666666666666}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth, textAlign, offsetX, offsetY, overflow, repeat)
    }),new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(239,81,213,1.0)', lineDash: null, lineCap: 'round', lineJoin: 'round', width: 4.253973333333334}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth, textAlign, offsetX, offsetY, overflow, repeat)
    })];
			break;
default:
            return [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(152,156,145,1.0)', lineDash: null, lineCap: 'round', lineJoin: 'round', width: 5.142666666666666}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth, textAlign, offsetX, offsetY, overflow, repeat)
    }),new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(255,255,255,1.0)', lineDash: null, lineCap: 'round', lineJoin: 'round', width: 4.253973333333334}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth, textAlign, offsetX, offsetY, overflow, repeat)
    })];
			break;

        case 'Big Horn':
            return [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(152,156,145,1.0)', lineDash: null, lineCap: 'round', lineJoin: 'round', width: 5.142666666666666}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth, textAlign, offsetX, offsetY, overflow, repeat)
    }),new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(49,146,238,1.0)', lineDash: null, lineCap: 'round', lineJoin: 'round', width: 4.253973333333334}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth, textAlign, offsetX, offsetY, overflow, repeat)
    })];
			break;

        case 'White Oaks':
            return [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(152,156,145,1.0)', lineDash: null, lineCap: 'round', lineJoin: 'round', width: 5.142666666666666}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth, textAlign, offsetX, offsetY, overflow, repeat)
    }),new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(255,127,0,1.0)', lineDash: null, lineCap: 'round', lineJoin: 'round', width: 4.253973333333334}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth, textAlign, offsetX, offsetY, overflow, repeat)
    })];
			break;

        case 'Big Horn Spur':
            return [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(152,156,145,1.0)', lineDash: null, lineCap: 'round', lineJoin: 'round', width: 5.142666666666666}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth, textAlign, offsetX, offsetY, overflow, repeat)
    }),new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(96,219,75,1.0)', lineDash: null, lineCap: 'round', lineJoin: 'round', width: 4.253973333333334}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth, textAlign, offsetX, offsetY, overflow, repeat)
    })];
			break;
    }};

var style_RoadsandStreets_9 = function(feature, resolution){
    var context = {
        feature: feature,
        variables: {}
    };
    
    var labelText = ""; 
    var value = feature.get("CASE WHEN \"fid\" IN (27493) THEN 'Big Horn Spur' WHEN \"fid\" IN (28336,28337,28410,28439,28440,28719,29361,37750) THEN 'Big Horn' WHEN \"fid\" IN (29444,29445,29817,29818,29819,29820,29828,29833,30516,30517,30715,31233,31234,31373,31374,31584,31585,32022,32219,32220) THEN 'StreetSignSearch' WHEN \"fid\" IN (30086,31080,31228) THEN 'White Oaks' ELSE NULL END");
    var labelFont = "7.800000000000001px \'Open Sans\', sans-serif";
    var labelFill = "#323232";
    var bufferColor = "";
    var bufferWidth = 0;
    var textAlign = 'left';
    var offsetX = 8;
    var offsetY = 3;
    var overflow = false;
    var repeat = 0;
    var placement = 'line';
    if (feature.get("FullName") !== null) {
        labelText = String(feature.get("FullName"));
    }
    
    var style = categories_RoadsandStreets_9(feature, value, size, resolution, labelText,
                          labelFont, labelFill, bufferColor,
                          bufferWidth, placement, textAlign, offsetX, offsetY, overflow, repeat);

    return style;
};
