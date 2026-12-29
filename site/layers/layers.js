var wms_layers = [];

var format_Culverts_0 = new ol.format.GeoJSON();
var features_Culverts_0 = format_Culverts_0.readFeatures(json_Culverts_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Culverts_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Culverts_0.addFeatures(features_Culverts_0);
var lyr_Culverts_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Culverts_0, 
                style: style_Culverts_0,
                popuplayertitle: 'Culverts',
                interactive: true,
                title: '<img src="styles/legend/Culverts_0.png" /> Culverts'
            });
var format_SandiaHeightsParcelsDevelopmentUnitsParcels_1 = new ol.format.GeoJSON();
var features_SandiaHeightsParcelsDevelopmentUnitsParcels_1 = format_SandiaHeightsParcelsDevelopmentUnitsParcels_1.readFeatures(json_SandiaHeightsParcelsDevelopmentUnitsParcels_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SandiaHeightsParcelsDevelopmentUnitsParcels_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SandiaHeightsParcelsDevelopmentUnitsParcels_1.addFeatures(features_SandiaHeightsParcelsDevelopmentUnitsParcels_1);
var lyr_SandiaHeightsParcelsDevelopmentUnitsParcels_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SandiaHeightsParcelsDevelopmentUnitsParcels_1, 
                style: style_SandiaHeightsParcelsDevelopmentUnitsParcels_1,
                popuplayertitle: 'Sandia Heights Parcels - Development Units Parcels',
                interactive: true,
    title: 'Sandia Heights Parcels - Development Units Parcels<br />\
    <img src="styles/legend/SandiaHeightsParcelsDevelopmentUnitsParcels_1_0.png" /> <br />\
    <img src="styles/legend/SandiaHeightsParcelsDevelopmentUnitsParcels_1_1.png" /> Church<br />\
    <img src="styles/legend/SandiaHeightsParcelsDevelopmentUnitsParcels_1_2.png" /> Little Cloud Park<br />\
    <img src="styles/legend/SandiaHeightsParcelsDevelopmentUnitsParcels_1_3.png" /> W.L. Jackson Park<br />\
    <img src="styles/legend/SandiaHeightsParcelsDevelopmentUnitsParcels_1_4.png" /> North 1<br />\
    <img src="styles/legend/SandiaHeightsParcelsDevelopmentUnitsParcels_1_5.png" /> North 2<br />\
    <img src="styles/legend/SandiaHeightsParcelsDevelopmentUnitsParcels_1_6.png" /> South 2 North Tramway Estates<br />\
    <img src="styles/legend/SandiaHeightsParcelsDevelopmentUnitsParcels_1_7.png" /> North 3<br />\
    <img src="styles/legend/SandiaHeightsParcelsDevelopmentUnitsParcels_1_8.png" /> Sandia Heights North<br />\
    <img src="styles/legend/SandiaHeightsParcelsDevelopmentUnitsParcels_1_9.png" /> South 1<br />\
    <img src="styles/legend/SandiaHeightsParcelsDevelopmentUnitsParcels_1_10.png" /> South 2<br />\
    <img src="styles/legend/SandiaHeightsParcelsDevelopmentUnitsParcels_1_11.png" /> South 3<br />\
    <img src="styles/legend/SandiaHeightsParcelsDevelopmentUnitsParcels_1_12.png" /> South 4<br />\
    <img src="styles/legend/SandiaHeightsParcelsDevelopmentUnitsParcels_1_13.png" /> South 5<br />\
    <img src="styles/legend/SandiaHeightsParcelsDevelopmentUnitsParcels_1_14.png" /> South 6<br />\
    <img src="styles/legend/SandiaHeightsParcelsDevelopmentUnitsParcels_1_15.png" /> South 7<br />\
    <img src="styles/legend/SandiaHeightsParcelsDevelopmentUnitsParcels_1_16.png" /> South 7 Chamisa Park<br />\
    <img src="styles/legend/SandiaHeightsParcelsDevelopmentUnitsParcels_1_17.png" /> South 7 HOA1<br />\
    <img src="styles/legend/SandiaHeightsParcelsDevelopmentUnitsParcels_1_18.png" /> South 7 HOA2<br />\
    <img src="styles/legend/SandiaHeightsParcelsDevelopmentUnitsParcels_1_19.png" /> South 7 HOA3<br />\
    <img src="styles/legend/SandiaHeightsParcelsDevelopmentUnitsParcels_1_20.png" /> South 7CC Cedar Canyon<br />\
    <img src="styles/legend/SandiaHeightsParcelsDevelopmentUnitsParcels_1_21.png" /> South 8<br />\
    <img src="styles/legend/SandiaHeightsParcelsDevelopmentUnitsParcels_1_22.png" /> South 8C<br />\
    <img src="styles/legend/SandiaHeightsParcelsDevelopmentUnitsParcels_1_23.png" /> South 8 Hawks Landing<br />\
    <img src="styles/legend/SandiaHeightsParcelsDevelopmentUnitsParcels_1_24.png" /> South 9<br />\
    <img src="styles/legend/SandiaHeightsParcelsDevelopmentUnitsParcels_1_25.png" /> South 10<br />\
    <img src="styles/legend/SandiaHeightsParcelsDevelopmentUnitsParcels_1_26.png" /> South 11<br />\
    <img src="styles/legend/SandiaHeightsParcelsDevelopmentUnitsParcels_1_27.png" /> South 12<br />\
    <img src="styles/legend/SandiaHeightsParcelsDevelopmentUnitsParcels_1_28.png" /> South 14<br />\
    <img src="styles/legend/SandiaHeightsParcelsDevelopmentUnitsParcels_1_29.png" /> South 15<br />\
    <img src="styles/legend/SandiaHeightsParcelsDevelopmentUnitsParcels_1_30.png" /> South 16<br />\
    <img src="styles/legend/SandiaHeightsParcelsDevelopmentUnitsParcels_1_31.png" /> South 16 Red Rada<br />\
    <img src="styles/legend/SandiaHeightsParcelsDevelopmentUnitsParcels_1_32.png" /> South 17<br />\
    <img src="styles/legend/SandiaHeightsParcelsDevelopmentUnitsParcels_1_33.png" /> South 18<br />\
    <img src="styles/legend/SandiaHeightsParcelsDevelopmentUnitsParcels_1_34.png" /> South 19<br />\
    <img src="styles/legend/SandiaHeightsParcelsDevelopmentUnitsParcels_1_35.png" /> South 20<br />\
    <img src="styles/legend/SandiaHeightsParcelsDevelopmentUnitsParcels_1_36.png" /> South 21<br />\
    <img src="styles/legend/SandiaHeightsParcelsDevelopmentUnitsParcels_1_37.png" /> South 23<br />\
    <img src="styles/legend/SandiaHeightsParcelsDevelopmentUnitsParcels_1_38.png" /> South 24<br />\
    <img src="styles/legend/SandiaHeightsParcelsDevelopmentUnitsParcels_1_39.png" /> South 25<br />\
    <img src="styles/legend/SandiaHeightsParcelsDevelopmentUnitsParcels_1_40.png" /> South 26<br />\
    <img src="styles/legend/SandiaHeightsParcelsDevelopmentUnitsParcels_1_41.png" /> South 27<br />\
    <img src="styles/legend/SandiaHeightsParcelsDevelopmentUnitsParcels_1_42.png" /> South 27B<br />\
    <img src="styles/legend/SandiaHeightsParcelsDevelopmentUnitsParcels_1_43.png" /> South 27C<br />\
    <img src="styles/legend/SandiaHeightsParcelsDevelopmentUnitsParcels_1_44.png" /> South 28<br />\
    <img src="styles/legend/SandiaHeightsParcelsDevelopmentUnitsParcels_1_45.png" /> South 28B<br />\
    <img src="styles/legend/SandiaHeightsParcelsDevelopmentUnitsParcels_1_46.png" /> South 28C<br />' });
var format_SHCBblocks_2 = new ol.format.GeoJSON();
var features_SHCBblocks_2 = format_SHCBblocks_2.readFeatures(json_SHCBblocks_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SHCBblocks_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SHCBblocks_2.addFeatures(features_SHCBblocks_2);
var lyr_SHCBblocks_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SHCBblocks_2, 
                style: style_SHCBblocks_2,
                popuplayertitle: 'SH CB blocks',
                interactive: true,
                title: '<img src="styles/legend/SHCBblocks_2.png" /> SH CB blocks'
            });
var format_SandiaHeightsParcelsCountyZoning_3 = new ol.format.GeoJSON();
var features_SandiaHeightsParcelsCountyZoning_3 = format_SandiaHeightsParcelsCountyZoning_3.readFeatures(json_SandiaHeightsParcelsCountyZoning_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SandiaHeightsParcelsCountyZoning_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SandiaHeightsParcelsCountyZoning_3.addFeatures(features_SandiaHeightsParcelsCountyZoning_3);
var lyr_SandiaHeightsParcelsCountyZoning_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SandiaHeightsParcelsCountyZoning_3, 
                style: style_SandiaHeightsParcelsCountyZoning_3,
                popuplayertitle: 'Sandia Heights Parcels - County Zoning',
                interactive: true,
    title: 'Sandia Heights Parcels - County Zoning<br />\
    <img src="styles/legend/SandiaHeightsParcelsCountyZoning_3_0.png" /> APARTMENT ZONE (R-2)<br />\
    <img src="styles/legend/SandiaHeightsParcelsCountyZoning_3_1.png" /> NEIGHBORHOOD COMMERCIAL ZONE (C-1)<br />\
    <img src="styles/legend/SandiaHeightsParcelsCountyZoning_3_2.png" /> RURAL AGRICULTURAL - 1-ACRE MINIMUM ZONE (A-1)<br />\
    <img src="styles/legend/SandiaHeightsParcelsCountyZoning_3_3.png" /> SINGLE FAMILY RESIDENTIAL ZONE (R-1)<br />\
    <img src="styles/legend/SandiaHeightsParcelsCountyZoning_3_4.png" /> <br />' });
var format_SandiaHeightsParcelsSolarPanels_4 = new ol.format.GeoJSON();
var features_SandiaHeightsParcelsSolarPanels_4 = format_SandiaHeightsParcelsSolarPanels_4.readFeatures(json_SandiaHeightsParcelsSolarPanels_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SandiaHeightsParcelsSolarPanels_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SandiaHeightsParcelsSolarPanels_4.addFeatures(features_SandiaHeightsParcelsSolarPanels_4);
var lyr_SandiaHeightsParcelsSolarPanels_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SandiaHeightsParcelsSolarPanels_4, 
                style: style_SandiaHeightsParcelsSolarPanels_4,
                popuplayertitle: 'Sandia Heights Parcels - Solar Panels',
                interactive: true,
    title: 'Sandia Heights Parcels - Solar Panels<br />\
    <img src="styles/legend/SandiaHeightsParcelsSolarPanels_4_0.png" /> <br />\
    <img src="styles/legend/SandiaHeightsParcelsSolarPanels_4_1.png" /> Solar Panels Present<br />' });
var format_SandiaHeightsParcelsResidentialParcels_5 = new ol.format.GeoJSON();
var features_SandiaHeightsParcelsResidentialParcels_5 = format_SandiaHeightsParcelsResidentialParcels_5.readFeatures(json_SandiaHeightsParcelsResidentialParcels_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SandiaHeightsParcelsResidentialParcels_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SandiaHeightsParcelsResidentialParcels_5.addFeatures(features_SandiaHeightsParcelsResidentialParcels_5);
var lyr_SandiaHeightsParcelsResidentialParcels_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SandiaHeightsParcelsResidentialParcels_5, 
                style: style_SandiaHeightsParcelsResidentialParcels_5,
                popuplayertitle: 'Sandia Heights Parcels - Residential Parcels',
                interactive: true,
    title: 'Sandia Heights Parcels - Residential Parcels<br />\
    <img src="styles/legend/SandiaHeightsParcelsResidentialParcels_5_0.png" /> non-residential<br />\
    <img src="styles/legend/SandiaHeightsParcelsResidentialParcels_5_1.png" /> residential<br />\
    <img src="styles/legend/SandiaHeightsParcelsResidentialParcels_5_2.png" /> <br />' });
var format_SandiaHeightsParcelsUndevelopedParcels_6 = new ol.format.GeoJSON();
var features_SandiaHeightsParcelsUndevelopedParcels_6 = format_SandiaHeightsParcelsUndevelopedParcels_6.readFeatures(json_SandiaHeightsParcelsUndevelopedParcels_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SandiaHeightsParcelsUndevelopedParcels_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SandiaHeightsParcelsUndevelopedParcels_6.addFeatures(features_SandiaHeightsParcelsUndevelopedParcels_6);
var lyr_SandiaHeightsParcelsUndevelopedParcels_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SandiaHeightsParcelsUndevelopedParcels_6, 
                style: style_SandiaHeightsParcelsUndevelopedParcels_6,
                popuplayertitle: 'Sandia Heights Parcels - Undeveloped Parcels',
                interactive: true,
    title: 'Sandia Heights Parcels - Undeveloped Parcels<br />\
    <img src="styles/legend/SandiaHeightsParcelsUndevelopedParcels_6_0.png" /> developed<br />\
    <img src="styles/legend/SandiaHeightsParcelsUndevelopedParcels_6_1.png" /> undeveloped<br />\
    <img src="styles/legend/SandiaHeightsParcelsUndevelopedParcels_6_2.png" /> <br />' });
var format_AgencyProperties_7 = new ol.format.GeoJSON();
var features_AgencyProperties_7 = format_AgencyProperties_7.readFeatures(json_AgencyProperties_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_AgencyProperties_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_AgencyProperties_7.addFeatures(features_AgencyProperties_7);
var lyr_AgencyProperties_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_AgencyProperties_7, 
                style: style_AgencyProperties_7,
                popuplayertitle: 'Agency Properties',
                interactive: true,
                title: '<img src="styles/legend/AgencyProperties_7.png" /> Agency Properties'
            });
var format_SandiaHeightsDevelopmentUnitsBoundaries_8 = new ol.format.GeoJSON();
var features_SandiaHeightsDevelopmentUnitsBoundaries_8 = format_SandiaHeightsDevelopmentUnitsBoundaries_8.readFeatures(json_SandiaHeightsDevelopmentUnitsBoundaries_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SandiaHeightsDevelopmentUnitsBoundaries_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SandiaHeightsDevelopmentUnitsBoundaries_8.addFeatures(features_SandiaHeightsDevelopmentUnitsBoundaries_8);
var lyr_SandiaHeightsDevelopmentUnitsBoundaries_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SandiaHeightsDevelopmentUnitsBoundaries_8, 
                style: style_SandiaHeightsDevelopmentUnitsBoundaries_8,
                popuplayertitle: 'Sandia Heights Development Units Boundaries',
                interactive: true,
                title: '<img src="styles/legend/SandiaHeightsDevelopmentUnitsBoundaries_8.png" /> Sandia Heights Development Units Boundaries'
            });
var format_RoadsandStreets_9 = new ol.format.GeoJSON();
var features_RoadsandStreets_9 = format_RoadsandStreets_9.readFeatures(json_RoadsandStreets_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_RoadsandStreets_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_RoadsandStreets_9.addFeatures(features_RoadsandStreets_9);
var lyr_RoadsandStreets_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_RoadsandStreets_9, 
                style: style_RoadsandStreets_9,
                popuplayertitle: 'Roads and Streets',
                interactive: true,
    title: 'Roads and Streets<br />\
    <img src="styles/legend/RoadsandStreets_9_0.png" /> StreetSignSearch<br />\
    <img src="styles/legend/RoadsandStreets_9_1.png" /> <br />\
    <img src="styles/legend/RoadsandStreets_9_2.png" /> Big Horn<br />\
    <img src="styles/legend/RoadsandStreets_9_3.png" /> White Oaks<br />\
    <img src="styles/legend/RoadsandStreets_9_4.png" /> Big Horn Spur<br />' });
var format_RoadsandStreetsSpeedLimits_10 = new ol.format.GeoJSON();
var features_RoadsandStreetsSpeedLimits_10 = format_RoadsandStreetsSpeedLimits_10.readFeatures(json_RoadsandStreetsSpeedLimits_10, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_RoadsandStreetsSpeedLimits_10 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_RoadsandStreetsSpeedLimits_10.addFeatures(features_RoadsandStreetsSpeedLimits_10);
var lyr_RoadsandStreetsSpeedLimits_10 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_RoadsandStreetsSpeedLimits_10, 
                style: style_RoadsandStreetsSpeedLimits_10,
                popuplayertitle: 'Roads and Streets - Speed Limits',
                interactive: true,
    title: 'Roads and Streets - Speed Limits<br />\
    <img src="styles/legend/RoadsandStreetsSpeedLimits_10_0.png" /> 15<br />\
    <img src="styles/legend/RoadsandStreetsSpeedLimits_10_1.png" /> 20<br />\
    <img src="styles/legend/RoadsandStreetsSpeedLimits_10_2.png" /> 25<br />\
    <img src="styles/legend/RoadsandStreetsSpeedLimits_10_3.png" /> 30<br />\
    <img src="styles/legend/RoadsandStreetsSpeedLimits_10_4.png" /> 35<br />\
    <img src="styles/legend/RoadsandStreetsSpeedLimits_10_5.png" /> 45<br />\
    <img src="styles/legend/RoadsandStreetsSpeedLimits_10_6.png" /> 50<br />\
    <img src="styles/legend/RoadsandStreetsSpeedLimits_10_7.png" /> unknown<br />\
    <img src="styles/legend/RoadsandStreetsSpeedLimits_10_8.png" /> <br />' });
var format_BookExchanges_11 = new ol.format.GeoJSON();
var features_BookExchanges_11 = format_BookExchanges_11.readFeatures(json_BookExchanges_11, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BookExchanges_11 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BookExchanges_11.addFeatures(features_BookExchanges_11);
var lyr_BookExchanges_11 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BookExchanges_11, 
                style: style_BookExchanges_11,
                popuplayertitle: 'Book Exchanges',
                interactive: true,
                title: '<img src="styles/legend/BookExchanges_11.png" /> Book Exchanges'
            });
var format_SwimmingPools_12 = new ol.format.GeoJSON();
var features_SwimmingPools_12 = format_SwimmingPools_12.readFeatures(json_SwimmingPools_12, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SwimmingPools_12 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SwimmingPools_12.addFeatures(features_SwimmingPools_12);
var lyr_SwimmingPools_12 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SwimmingPools_12, 
                style: style_SwimmingPools_12,
                popuplayertitle: 'Swimming Pools',
                interactive: true,
                title: '<img src="styles/legend/SwimmingPools_12.png" /> Swimming Pools'
            });
var format_FireHydrants_13 = new ol.format.GeoJSON();
var features_FireHydrants_13 = format_FireHydrants_13.readFeatures(json_FireHydrants_13, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_FireHydrants_13 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_FireHydrants_13.addFeatures(features_FireHydrants_13);
var lyr_FireHydrants_13 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_FireHydrants_13, 
                style: style_FireHydrants_13,
                popuplayertitle: 'Fire Hydrants',
                interactive: true,
    title: 'Fire Hydrants<br />\
    <img src="styles/legend/FireHydrants_13_0.png" /> Marker<br />\
    <img src="styles/legend/FireHydrants_13_1.png" /> No Marker<br />\
    <img src="styles/legend/FireHydrants_13_2.png" /> <br />' });
var format_Trees_14 = new ol.format.GeoJSON();
var features_Trees_14 = format_Trees_14.readFeatures(json_Trees_14, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Trees_14 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Trees_14.addFeatures(features_Trees_14);
var lyr_Trees_14 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Trees_14, 
                style: style_Trees_14,
                popuplayertitle: 'Trees',
                interactive: true,
    title: 'Trees<br />\
    <img src="styles/legend/Trees_14_0.png" /> DEAD<br />\
    <img src="styles/legend/Trees_14_1.png" /> ELM<br />\
    <img src="styles/legend/Trees_14_2.png" /> ELM NV<br />\
    <img src="styles/legend/Trees_14_3.png" /> COTTONWOOD<br />\
    <img src="styles/legend/Trees_14_4.png" /> COTTONWOOD NV<br />\
    <img src="styles/legend/Trees_14_5.png" /> ASH<br />\
    <img src="styles/legend/Trees_14_6.png" /> DESERT WILLOW<br />\
    <img src="styles/legend/Trees_14_7.png" /> GAMBEL OAK<br />\
    <img src="styles/legend/Trees_14_8.png" /> MOUNTAIN MAHOGANY<br />\
    <img src="styles/legend/Trees_14_9.png" /> <br />' });
var format_RoadSigns_15 = new ol.format.GeoJSON();
var features_RoadSigns_15 = format_RoadSigns_15.readFeatures(json_RoadSigns_15, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_RoadSigns_15 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_RoadSigns_15.addFeatures(features_RoadSigns_15);
var lyr_RoadSigns_15 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_RoadSigns_15, 
                style: style_RoadSigns_15,
                popuplayertitle: 'Road Signs',
                interactive: true,
    title: 'Road Signs<br />\
    <img src="styles/legend/RoadSigns_15_0.png" /> <br />\
    <img src="styles/legend/RoadSigns_15_1.png" /> 10<br />\
    <img src="styles/legend/RoadSigns_15_2.png" /> 15<br />\
    <img src="styles/legend/RoadSigns_15_3.png" /> 20<br />\
    <img src="styles/legend/RoadSigns_15_4.png" /> 25<br />\
    <img src="styles/legend/RoadSigns_15_5.png" /> 30<br />\
    <img src="styles/legend/RoadSigns_15_6.png" /> 35<br />\
    <img src="styles/legend/RoadSigns_15_7.png" /> NP<br />\
    <img src="styles/legend/RoadSigns_15_8.png" /> STOP<br />\
    <img src="styles/legend/RoadSigns_15_9.png" /> TRAFFIC LIGHT<br />\
    <img src="styles/legend/RoadSigns_15_10.png" /> DEAD END<br />\
    <img src="styles/legend/RoadSigns_15_11.png" /> Double Arrow<br />\
    NO OUTLET<br />\
    No OUTLET<br />' });

lyr_Culverts_0.setVisible(true);lyr_SandiaHeightsParcelsDevelopmentUnitsParcels_1.setVisible(true);lyr_SHCBblocks_2.setVisible(true);lyr_SandiaHeightsParcelsCountyZoning_3.setVisible(true);lyr_SandiaHeightsParcelsSolarPanels_4.setVisible(true);lyr_SandiaHeightsParcelsResidentialParcels_5.setVisible(true);lyr_SandiaHeightsParcelsUndevelopedParcels_6.setVisible(true);lyr_AgencyProperties_7.setVisible(true);lyr_SandiaHeightsDevelopmentUnitsBoundaries_8.setVisible(true);lyr_RoadsandStreets_9.setVisible(true);lyr_RoadsandStreetsSpeedLimits_10.setVisible(true);lyr_BookExchanges_11.setVisible(true);lyr_SwimmingPools_12.setVisible(true);lyr_FireHydrants_13.setVisible(true);lyr_Trees_14.setVisible(true);lyr_RoadSigns_15.setVisible(true);
var layersList = [lyr_Culverts_0,lyr_SandiaHeightsParcelsDevelopmentUnitsParcels_1,lyr_SHCBblocks_2,lyr_SandiaHeightsParcelsCountyZoning_3,lyr_SandiaHeightsParcelsSolarPanels_4,lyr_SandiaHeightsParcelsResidentialParcels_5,lyr_SandiaHeightsParcelsUndevelopedParcels_6,lyr_AgencyProperties_7,lyr_SandiaHeightsDevelopmentUnitsBoundaries_8,lyr_RoadsandStreets_9,lyr_RoadsandStreetsSpeedLimits_10,lyr_BookExchanges_11,lyr_SwimmingPools_12,lyr_FireHydrants_13,lyr_Trees_14,lyr_RoadSigns_15];
lyr_Culverts_0.set('fieldAliases', {'fid': 'fid', 'Name': 'Name', });
lyr_SandiaHeightsParcelsDevelopmentUnitsParcels_1.set('fieldAliases', {'fid': 'fid', 'ADDRESS': 'ADDRESS', 'GISACRES': 'GISACRES', 'Development_Unit': 'Development_Unit', });
lyr_SHCBblocks_2.set('fieldAliases', {'fid': 'fid', 'North_South': 'North_South', 'STATEFP20': 'STATEFP20', 'COUNTYFP20': 'COUNTYFP20', 'TRACTCE20': 'TRACTCE20', 'BLOCKCE20': 'BLOCKCE20', 'NAME20': 'NAME20', 'MTFCC20': 'MTFCC20', 'HOUSING20': 'HOUSING20', 'POP20': 'POP20', });
lyr_SandiaHeightsParcelsCountyZoning_3.set('fieldAliases', {'fid': 'fid', 'ADDRESS': 'ADDRESS', 'Development_Unit': 'Development_Unit', 'ZoningDesignation': 'ZoningDesignation', 'ZoningDescription': 'ZoningDescription', });
lyr_SandiaHeightsParcelsSolarPanels_4.set('fieldAliases', {'fid': 'fid', 'ADDRESS': 'ADDRESS', 'Number Solar Panels': 'Number Solar Panels', });
lyr_SandiaHeightsParcelsResidentialParcels_5.set('fieldAliases', {'fid': 'fid', 'PIN': 'PIN', 'ADDRESS': 'ADDRESS', 'GISACRES': 'GISACRES', 'parcel_class': 'parcel_class', });
lyr_SandiaHeightsParcelsUndevelopedParcels_6.set('fieldAliases', {'fid': 'fid', 'PIN': 'PIN', 'ADDRESS': 'ADDRESS', 'GISACRES': 'GISACRES', 'parcel_development': 'parcel_development', });
lyr_AgencyProperties_7.set('fieldAliases', {'fid': 'fid', 'Name': 'Name', });
lyr_SandiaHeightsDevelopmentUnitsBoundaries_8.set('fieldAliases', {'fid': 'fid', 'Development_Unit': 'Development_Unit', });
lyr_RoadsandStreets_9.set('fieldAliases', {'fid': 'fid', 'FullName': 'FullName', 'GISMiles': 'GISMiles', 'SurfaceWid': 'SurfaceWid', 'ROWWidth': 'ROWWidth', });
lyr_RoadsandStreetsSpeedLimits_10.set('fieldAliases', {'fid': 'fid', 'FullName': 'FullName', 'Speed_Limit': 'Speed_Limit', });
lyr_BookExchanges_11.set('fieldAliases', {'fid': 'fid', 'Book_Xchan': 'Book_Xchan', });
lyr_SwimmingPools_12.set('fieldAliases', {'fid': 'fid', 'Name': 'Name', });
lyr_FireHydrants_13.set('fieldAliases', {'fid': 'fid', 'Name': 'Name', 'marked': 'marked', });
lyr_Trees_14.set('fieldAliases', {'fid': 'fid', 'Name': 'Name', });
lyr_RoadSigns_15.set('fieldAliases', {'fid': 'fid', 'Name': 'Name', });
lyr_Culverts_0.set('fieldImages', {'fid': '', 'Name': '', });
lyr_SandiaHeightsParcelsDevelopmentUnitsParcels_1.set('fieldImages', {'fid': '', 'ADDRESS': '', 'GISACRES': '', 'Development_Unit': '', });
lyr_SHCBblocks_2.set('fieldImages', {'fid': '', 'North_South': '', 'STATEFP20': '', 'COUNTYFP20': '', 'TRACTCE20': '', 'BLOCKCE20': '', 'NAME20': '', 'MTFCC20': '', 'HOUSING20': '', 'POP20': '', });
lyr_SandiaHeightsParcelsCountyZoning_3.set('fieldImages', {'fid': '', 'ADDRESS': '', 'Development_Unit': '', 'ZoningDesignation': '', 'ZoningDescription': '', });
lyr_SandiaHeightsParcelsSolarPanels_4.set('fieldImages', {'fid': '', 'ADDRESS': '', 'Number Solar Panels': '', });
lyr_SandiaHeightsParcelsResidentialParcels_5.set('fieldImages', {'fid': 'TextEdit', 'PIN': 'TextEdit', 'ADDRESS': 'TextEdit', 'GISACRES': 'TextEdit', 'parcel_class': 'TextEdit', });
lyr_SandiaHeightsParcelsUndevelopedParcels_6.set('fieldImages', {'fid': '', 'PIN': '', 'ADDRESS': '', 'GISACRES': '', 'parcel_development': '', });
lyr_AgencyProperties_7.set('fieldImages', {'fid': '', 'Name': '', });
lyr_SandiaHeightsDevelopmentUnitsBoundaries_8.set('fieldImages', {'fid': '', 'Development_Unit': '', });
lyr_RoadsandStreets_9.set('fieldImages', {'fid': '', 'FullName': '', 'GISMiles': '', 'SurfaceWid': '', 'ROWWidth': '', });
lyr_RoadsandStreetsSpeedLimits_10.set('fieldImages', {'fid': 'TextEdit', 'FullName': 'TextEdit', 'Speed_Limit': 'TextEdit', });
lyr_BookExchanges_11.set('fieldImages', {'fid': '', 'Book_Xchan': '', });
lyr_SwimmingPools_12.set('fieldImages', {'fid': '', 'Name': '', });
lyr_FireHydrants_13.set('fieldImages', {'fid': '', 'Name': '', 'marked': '', });
lyr_Trees_14.set('fieldImages', {'fid': '', 'Name': '', });
lyr_RoadSigns_15.set('fieldImages', {'fid': '', 'Name': '', });
lyr_Culverts_0.set('fieldLabels', {'fid': 'no label', 'Name': 'no label', });
lyr_SandiaHeightsParcelsDevelopmentUnitsParcels_1.set('fieldLabels', {'fid': 'no label', 'ADDRESS': 'no label', 'GISACRES': 'no label', 'Development_Unit': 'no label', });
lyr_SHCBblocks_2.set('fieldLabels', {'fid': 'no label', 'North_South': 'no label', 'STATEFP20': 'no label', 'COUNTYFP20': 'no label', 'TRACTCE20': 'no label', 'BLOCKCE20': 'no label', 'NAME20': 'no label', 'MTFCC20': 'no label', 'HOUSING20': 'no label', 'POP20': 'inline label - visible with data', });
lyr_SandiaHeightsParcelsCountyZoning_3.set('fieldLabels', {'fid': 'no label', 'ADDRESS': 'no label', 'Development_Unit': 'no label', 'ZoningDesignation': 'no label', 'ZoningDescription': 'no label', });
lyr_SandiaHeightsParcelsSolarPanels_4.set('fieldLabels', {'fid': 'no label', 'ADDRESS': 'no label', 'Number Solar Panels': 'inline label - visible with data', });
lyr_SandiaHeightsParcelsResidentialParcels_5.set('fieldLabels', {'fid': 'no label', 'PIN': 'no label', 'ADDRESS': 'no label', 'GISACRES': 'no label', 'parcel_class': 'no label', });
lyr_SandiaHeightsParcelsUndevelopedParcels_6.set('fieldLabels', {'fid': 'no label', 'PIN': 'no label', 'ADDRESS': 'no label', 'GISACRES': 'no label', 'parcel_development': 'no label', });
lyr_AgencyProperties_7.set('fieldLabels', {'fid': 'no label', 'Name': 'no label', });
lyr_SandiaHeightsDevelopmentUnitsBoundaries_8.set('fieldLabels', {'fid': 'no label', 'Development_Unit': 'no label', });
lyr_RoadsandStreets_9.set('fieldLabels', {'fid': 'no label', 'FullName': 'no label', 'GISMiles': 'no label', 'SurfaceWid': 'no label', 'ROWWidth': 'no label', });
lyr_RoadsandStreetsSpeedLimits_10.set('fieldLabels', {'fid': 'no label', 'FullName': 'no label', 'Speed_Limit': 'inline label - visible with data', });
lyr_BookExchanges_11.set('fieldLabels', {'fid': 'no label', 'Book_Xchan': 'no label', });
lyr_SwimmingPools_12.set('fieldLabels', {'fid': 'no label', 'Name': 'no label', });
lyr_FireHydrants_13.set('fieldLabels', {'fid': 'no label', 'Name': 'inline label - always visible', 'marked': 'no label', });
lyr_Trees_14.set('fieldLabels', {'fid': 'no label', 'Name': 'no label', });
lyr_RoadSigns_15.set('fieldLabels', {'fid': 'no label', 'Name': 'no label', });
lyr_RoadSigns_15.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});
// Legend filter metadata derived from this export, not hand-maintained category lists.
lyr_FireHydrants_13.set('shhaCategories', {"kind":"field","field":"marked","values":["Marker","No Marker"]});
lyr_RoadsandStreetsSpeedLimits_10.set('shhaCategories', {"kind":"field","field":"Speed_Limit","values":["15","20","25","30","35","45","50","-1"]});
lyr_SandiaHeightsParcelsCountyZoning_3.set('shhaCategories', {"kind":"field","field":"ZoningDescription","values":["APARTMENT ZONE (R-2)","NEIGHBORHOOD COMMERCIAL ZONE (C-1)","RURAL AGRICULTURAL - 1-ACRE MINIMUM ZONE (A-1)","SINGLE FAMILY RESIDENTIAL ZONE (R-1)"]});
lyr_SandiaHeightsParcelsDevelopmentUnitsParcels_1.set('shhaCategories', {"kind":"field","field":"Development_Unit","values":["Church","Little Cloud Park","W.L. Jackson Park","North 1","North 2","South 2 North Tramway Estates","North 3","Sandia Heights North","South 1","South 2","South 3","South 4","South 5","South 6","South 7","South 7 Chamisa Park","South 7 HOA1","South 7 HOA2","South 7 HOA3","South 7CC Cedar Canyon","South 8","South 8C","South 8 Hawks Landing","South 9","South 10","South 11","South 12","South 14","South 15","South 16","South 16 Red Rada","South 17","South 18","South 19","South 20","South 21","South 23","South 24","South 25","South 26","South 27","South 27B","South 27C","South 28","South 28B","South 28C"]});
lyr_SandiaHeightsParcelsResidentialParcels_5.set('shhaCategories', {"kind":"field","field":"parcel_class","values":["non-residential","residential"]});
lyr_SandiaHeightsParcelsSolarPanels_4.set('shhaCategories', {"kind":"rules","rules":["exp_SandiaHeightsParcelsSolarPanels_4rule0_eval_expression","exp_SandiaHeightsParcelsSolarPanels_4rule1_eval_expression"]});
lyr_SandiaHeightsParcelsUndevelopedParcels_6.set('shhaCategories', {"kind":"field","field":"parcel_development","values":["developed","undeveloped"]});
lyr_Trees_14.set('shhaCategories', {"kind":"field","field":"Name","values":["DEAD","ELM","ELM NV","COTTONWOOD","COTTONWOOD NV","ASH","DESERT WILLOW","GAMBEL OAK","MOUNTAIN MAHOGANY"]});
