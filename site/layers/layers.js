var wms_layers = [];

var format_Culvertsculverts_0 = new ol.format.GeoJSON();
var features_Culvertsculverts_0 = format_Culvertsculverts_0.readFeatures(json_Culvertsculverts_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Culvertsculverts_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Culvertsculverts_0.addFeatures(features_Culvertsculverts_0);
var lyr_Culvertsculverts_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Culvertsculverts_0, 
                style: style_Culvertsculverts_0,
                popuplayertitle: 'Culverts — culverts',
                interactive: true,
                title: '<img src="styles/legend/Culvertsculverts_0.png" /> Culverts — culverts'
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
    <img src="styles/legend/SandiaHeightsParcelsCountyZoning_3_0.png" /> SINGLE FAMILY RESIDENTIAL ZONE<br />\
    <img src="styles/legend/SandiaHeightsParcelsCountyZoning_3_1.png" /> APARTMENT ZONE<br />\
    <img src="styles/legend/SandiaHeightsParcelsCountyZoning_3_2.png" /> NEIGHBORHOOD COMMERCIAL ZONE<br />\
    <img src="styles/legend/SandiaHeightsParcelsCountyZoning_3_3.png" /> RURAL AGRICULTURAL - 1-ACRE MINIMUM ZONE<br />\
    <img src="styles/legend/SandiaHeightsParcelsCountyZoning_3_4.png" /> <br />' });
var format_SandiaHeightsParcelsResidentialParcels_4 = new ol.format.GeoJSON();
var features_SandiaHeightsParcelsResidentialParcels_4 = format_SandiaHeightsParcelsResidentialParcels_4.readFeatures(json_SandiaHeightsParcelsResidentialParcels_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SandiaHeightsParcelsResidentialParcels_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SandiaHeightsParcelsResidentialParcels_4.addFeatures(features_SandiaHeightsParcelsResidentialParcels_4);
var lyr_SandiaHeightsParcelsResidentialParcels_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SandiaHeightsParcelsResidentialParcels_4, 
                style: style_SandiaHeightsParcelsResidentialParcels_4,
                popuplayertitle: 'Sandia Heights Parcels - Residential Parcels',
                interactive: true,
    title: 'Sandia Heights Parcels - Residential Parcels<br />\
    <img src="styles/legend/SandiaHeightsParcelsResidentialParcels_4_0.png" /> non-residential<br />\
    <img src="styles/legend/SandiaHeightsParcelsResidentialParcels_4_1.png" /> residential<br />\
    <img src="styles/legend/SandiaHeightsParcelsResidentialParcels_4_2.png" /> <br />' });
var format_SandiaHeightsParcelsUndevelopedParcels_5 = new ol.format.GeoJSON();
var features_SandiaHeightsParcelsUndevelopedParcels_5 = format_SandiaHeightsParcelsUndevelopedParcels_5.readFeatures(json_SandiaHeightsParcelsUndevelopedParcels_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SandiaHeightsParcelsUndevelopedParcels_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SandiaHeightsParcelsUndevelopedParcels_5.addFeatures(features_SandiaHeightsParcelsUndevelopedParcels_5);
var lyr_SandiaHeightsParcelsUndevelopedParcels_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SandiaHeightsParcelsUndevelopedParcels_5, 
                style: style_SandiaHeightsParcelsUndevelopedParcels_5,
                popuplayertitle: 'Sandia Heights Parcels - Undeveloped Parcels',
                interactive: true,
    title: 'Sandia Heights Parcels - Undeveloped Parcels<br />\
    <img src="styles/legend/SandiaHeightsParcelsUndevelopedParcels_5_0.png" /> developed<br />\
    <img src="styles/legend/SandiaHeightsParcelsUndevelopedParcels_5_1.png" /> undeveloped<br />\
    <img src="styles/legend/SandiaHeightsParcelsUndevelopedParcels_5_2.png" /> <br />' });
var format_SandiaHeightsParcelsAgencyProperties_6 = new ol.format.GeoJSON();
var features_SandiaHeightsParcelsAgencyProperties_6 = format_SandiaHeightsParcelsAgencyProperties_6.readFeatures(json_SandiaHeightsParcelsAgencyProperties_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SandiaHeightsParcelsAgencyProperties_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SandiaHeightsParcelsAgencyProperties_6.addFeatures(features_SandiaHeightsParcelsAgencyProperties_6);
var lyr_SandiaHeightsParcelsAgencyProperties_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SandiaHeightsParcelsAgencyProperties_6, 
                style: style_SandiaHeightsParcelsAgencyProperties_6,
                popuplayertitle: 'Sandia Heights Parcels - Agency Properties',
                interactive: true,
                title: '<img src="styles/legend/SandiaHeightsParcelsAgencyProperties_6.png" /> Sandia Heights Parcels - Agency Properties'
            });
var format_SandiaHeightsDevelopmentUnitsBoundaries_7 = new ol.format.GeoJSON();
var features_SandiaHeightsDevelopmentUnitsBoundaries_7 = format_SandiaHeightsDevelopmentUnitsBoundaries_7.readFeatures(json_SandiaHeightsDevelopmentUnitsBoundaries_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SandiaHeightsDevelopmentUnitsBoundaries_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SandiaHeightsDevelopmentUnitsBoundaries_7.addFeatures(features_SandiaHeightsDevelopmentUnitsBoundaries_7);
var lyr_SandiaHeightsDevelopmentUnitsBoundaries_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SandiaHeightsDevelopmentUnitsBoundaries_7, 
                style: style_SandiaHeightsDevelopmentUnitsBoundaries_7,
                popuplayertitle: 'Sandia Heights Development Units Boundaries',
                interactive: true,
                title: '<img src="styles/legend/SandiaHeightsDevelopmentUnitsBoundaries_7.png" /> Sandia Heights Development Units Boundaries'
            });
var format_RoadsandStreets_8 = new ol.format.GeoJSON();
var features_RoadsandStreets_8 = format_RoadsandStreets_8.readFeatures(json_RoadsandStreets_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_RoadsandStreets_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_RoadsandStreets_8.addFeatures(features_RoadsandStreets_8);
var lyr_RoadsandStreets_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_RoadsandStreets_8, 
                style: style_RoadsandStreets_8,
                popuplayertitle: 'Roads and Streets',
                interactive: true,
    title: 'Roads and Streets<br />\
    <img src="styles/legend/RoadsandStreets_8_0.png" /> StreetSignSearch<br />\
    <img src="styles/legend/RoadsandStreets_8_1.png" /> <br />\
    <img src="styles/legend/RoadsandStreets_8_2.png" /> Big Horn<br />\
    <img src="styles/legend/RoadsandStreets_8_3.png" /> White Oaks<br />\
    <img src="styles/legend/RoadsandStreets_8_4.png" /> Big Horn Spur<br />' });
var format_RoadsandStreetsSpeedLimits_9 = new ol.format.GeoJSON();
var features_RoadsandStreetsSpeedLimits_9 = format_RoadsandStreetsSpeedLimits_9.readFeatures(json_RoadsandStreetsSpeedLimits_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_RoadsandStreetsSpeedLimits_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_RoadsandStreetsSpeedLimits_9.addFeatures(features_RoadsandStreetsSpeedLimits_9);
var lyr_RoadsandStreetsSpeedLimits_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_RoadsandStreetsSpeedLimits_9, 
                style: style_RoadsandStreetsSpeedLimits_9,
                popuplayertitle: 'Roads and Streets - Speed Limits',
                interactive: true,
    title: 'Roads and Streets - Speed Limits<br />\
    <img src="styles/legend/RoadsandStreetsSpeedLimits_9_0.png" /> 15<br />\
    <img src="styles/legend/RoadsandStreetsSpeedLimits_9_1.png" /> 20<br />\
    <img src="styles/legend/RoadsandStreetsSpeedLimits_9_2.png" /> 25<br />\
    <img src="styles/legend/RoadsandStreetsSpeedLimits_9_3.png" /> 30<br />\
    <img src="styles/legend/RoadsandStreetsSpeedLimits_9_4.png" /> <br />\
    <img src="styles/legend/RoadsandStreetsSpeedLimits_9_5.png" /> 45<br />\
    <img src="styles/legend/RoadsandStreetsSpeedLimits_9_6.png" /> 50<br />\
    <img src="styles/legend/RoadsandStreetsSpeedLimits_9_7.png" /> unknown<br />\
    <img src="styles/legend/RoadsandStreetsSpeedLimits_9_8.png" /> <br />' });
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
    <img src="styles/legend/FireHydrants_13_0.png" /> <br />\
    <img src="styles/legend/FireHydrants_13_1.png" /> No Marker<br />' });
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
    <img src="styles/legend/RoadSigns_15_no_outlet.svg" /> NO OUTLET<br />\
    <img src="styles/legend/RoadSigns_15_no_outlet.svg" /> No OUTLET<br />' });
var format_StreetNameSigns_16 = new ol.format.GeoJSON();
var features_StreetNameSigns_16 = format_StreetNameSigns_16.readFeatures(json_StreetNameSigns_16, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_StreetNameSigns_16 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_StreetNameSigns_16.addFeatures(features_StreetNameSigns_16);
var lyr_StreetNameSigns_16 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_StreetNameSigns_16, 
                style: style_StreetNameSigns_16,
                popuplayertitle: 'Street Name Signs',
                interactive: true,
    title: 'Street Name Signs<br />\
    <img src="styles/legend/StreetNameSigns_16_0.png" /> 0<br />\
    <img src="styles/legend/StreetNameSigns_16_1.png" /> 2<br />\
    <img src="styles/legend/StreetNameSigns_16_2.png" /> <br />' });

lyr_Culvertsculverts_0.setVisible(true);lyr_SandiaHeightsParcelsDevelopmentUnitsParcels_1.setVisible(true);lyr_SHCBblocks_2.setVisible(true);lyr_SandiaHeightsParcelsCountyZoning_3.setVisible(true);lyr_SandiaHeightsParcelsResidentialParcels_4.setVisible(true);lyr_SandiaHeightsParcelsUndevelopedParcels_5.setVisible(true);lyr_SandiaHeightsParcelsAgencyProperties_6.setVisible(true);lyr_SandiaHeightsDevelopmentUnitsBoundaries_7.setVisible(false);lyr_RoadsandStreets_8.setVisible(false);lyr_RoadsandStreetsSpeedLimits_9.setVisible(true);lyr_BookExchanges_11.setVisible(true);lyr_SwimmingPools_12.setVisible(true);lyr_FireHydrants_13.setVisible(true);lyr_Trees_14.setVisible(true);lyr_RoadSigns_15.setVisible(true);lyr_StreetNameSigns_16.setVisible(true);
var layersList = [lyr_Culvertsculverts_0,lyr_SandiaHeightsParcelsDevelopmentUnitsParcels_1,lyr_SHCBblocks_2,lyr_SandiaHeightsParcelsCountyZoning_3,lyr_SandiaHeightsParcelsResidentialParcels_4,lyr_SandiaHeightsParcelsUndevelopedParcels_5,lyr_SandiaHeightsParcelsAgencyProperties_6,lyr_SandiaHeightsDevelopmentUnitsBoundaries_7,lyr_RoadsandStreets_8,lyr_RoadsandStreetsSpeedLimits_9,lyr_BookExchanges_11,lyr_SwimmingPools_12,lyr_FireHydrants_13,lyr_Trees_14,lyr_RoadSigns_15,lyr_StreetNameSigns_16];
lyr_Culvertsculverts_0.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr_SandiaHeightsParcelsDevelopmentUnitsParcels_1.set('fieldAliases', {'fid': 'fid', 'LOT': 'LOT', 'BLOCK': 'BLOCK', 'SUBDIVISIO': 'SUBDIVISIO', 'STREETNUMB': 'STREETNUMB', 'STREETNAME': 'STREETNAME', 'STREETDESI': 'STREETDESI', 'STREETQUAD': 'STREETQUAD', 'APARTMENT': 'APARTMENT', 'PIN': 'PIN', 'created_us': 'created_us', 'created_da': 'created_da', 'last_edite': 'last_edite', 'last_edi_1': 'last_edi_1', 'Jurisdicti': 'Jurisdicti', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', 'ADDRESS': 'ADDRESS', 'GISACRES': 'GISACRES', 'undeveloped_lots': 'undeveloped_lots', 'Property_Maintenance': 'Property_Maintenance', 'Development_Unit': 'Development_Unit', 'ZoningDesignation': 'ZoningDesignation', 'ZoningDescription': 'ZoningDescription', 'MapLayoutUnits': 'MapLayoutUnits', 'ProperStreetNumber': 'ProperStreetNumber', 'Number Solar Panels': 'Number Solar Panels', 'NST_Homes': 'NST_Homes', 'parcel_development': 'parcel_development', });
lyr_SHCBblocks_2.set('fieldAliases', {'fid': 'fid', 'fid_2': 'fid_2', 'North_South': 'North_South', 'fid_3': 'fid_3', 'STATEFP20': 'STATEFP20', 'COUNTYFP20': 'COUNTYFP20', 'TRACTCE20': 'TRACTCE20', 'BLOCKCE20': 'BLOCKCE20', 'GEOID20': 'GEOID20', 'GEOIDFQ20': 'GEOIDFQ20', 'NAME20': 'NAME20', 'MTFCC20': 'MTFCC20', 'UR20': 'UR20', 'UACE20': 'UACE20', 'FUNCSTAT20': 'FUNCSTAT20', 'ALAND20': 'ALAND20', 'AWATER20': 'AWATER20', 'INTPTLAT20': 'INTPTLAT20', 'INTPTLON20': 'INTPTLON20', 'HOUSING20': 'HOUSING20', 'POP20': 'POP20', });
lyr_SandiaHeightsParcelsCountyZoning_3.set('fieldAliases', {'fid': 'fid', 'LOT': 'LOT', 'BLOCK': 'BLOCK', 'SUBDIVISIO': 'SUBDIVISIO', 'STREETNUMB': 'STREETNUMB', 'STREETNAME': 'STREETNAME', 'STREETDESI': 'STREETDESI', 'STREETQUAD': 'STREETQUAD', 'APARTMENT': 'APARTMENT', 'PIN': 'PIN', 'created_us': 'created_us', 'created_da': 'created_da', 'last_edite': 'last_edite', 'last_edi_1': 'last_edi_1', 'Jurisdicti': 'Jurisdicti', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', 'ADDRESS': 'ADDRESS', 'GISACRES': 'GISACRES', 'undeveloped_lots': 'undeveloped_lots', 'Property_Maintenance': 'Property_Maintenance', 'Development_Unit': 'Development_Unit', 'ZoningDesignation': 'ZoningDesignation', 'ZoningDescription': 'ZoningDescription', 'MapLayoutUnits': 'MapLayoutUnits', 'ProperStreetNumber': 'ProperStreetNumber', 'Number Solar Panels': 'Number Solar Panels', 'NST_Homes': 'NST_Homes', 'parcel_development': 'parcel_development', });
lyr_SandiaHeightsParcelsResidentialParcels_4.set('fieldAliases', {'fid': 'fid', 'LOT': 'LOT', 'BLOCK': 'BLOCK', 'SUBDIVISIO': 'SUBDIVISIO', 'STREETNUMB': 'STREETNUMB', 'STREETNAME': 'STREETNAME', 'STREETDESI': 'STREETDESI', 'STREETQUAD': 'STREETQUAD', 'APARTMENT': 'APARTMENT', 'PIN': 'PIN', 'created_us': 'created_us', 'created_da': 'created_da', 'last_edite': 'last_edite', 'last_edi_1': 'last_edi_1', 'Jurisdicti': 'Jurisdicti', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', 'ADDRESS': 'ADDRESS', 'GISACRES': 'GISACRES', 'undeveloped_lots': 'undeveloped_lots', 'Property_Maintenance': 'Property_Maintenance', 'Development_Unit': 'Development_Unit', 'ZoningDesignation': 'ZoningDesignation', 'ZoningDescription': 'ZoningDescription', 'MapLayoutUnits': 'MapLayoutUnits', 'ProperStreetNumber': 'ProperStreetNumber', 'Number Solar Panels': 'Number Solar Panels', 'NST_Homes': 'NST_Homes', 'parcel_development': 'parcel_development', 'parcel_class': 'parcel_class', });
lyr_SandiaHeightsParcelsUndevelopedParcels_5.set('fieldAliases', {'fid': 'fid', 'LOT': 'LOT', 'BLOCK': 'BLOCK', 'SUBDIVISIO': 'SUBDIVISIO', 'STREETNUMB': 'STREETNUMB', 'STREETNAME': 'STREETNAME', 'STREETDESI': 'STREETDESI', 'STREETQUAD': 'STREETQUAD', 'APARTMENT': 'APARTMENT', 'PIN': 'PIN', 'created_us': 'created_us', 'created_da': 'created_da', 'last_edite': 'last_edite', 'last_edi_1': 'last_edi_1', 'Jurisdicti': 'Jurisdicti', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', 'ADDRESS': 'ADDRESS', 'GISACRES': 'GISACRES', 'undeveloped_lots': 'undeveloped_lots', 'Property_Maintenance': 'Property_Maintenance', 'Development_Unit': 'Development_Unit', 'ZoningDesignation': 'ZoningDesignation', 'ZoningDescription': 'ZoningDescription', 'MapLayoutUnits': 'MapLayoutUnits', 'ProperStreetNumber': 'ProperStreetNumber', 'Number Solar Panels': 'Number Solar Panels', 'NST_Homes': 'NST_Homes', 'parcel_development': 'parcel_development', });
lyr_SandiaHeightsParcelsAgencyProperties_6.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr_SandiaHeightsDevelopmentUnitsBoundaries_7.set('fieldAliases', {'fid': 'fid', 'LOT': 'LOT', 'BLOCK': 'BLOCK', 'SUBDIVISIO': 'SUBDIVISIO', 'STREETNUMB': 'STREETNUMB', 'STREETNAME': 'STREETNAME', 'STREETDESI': 'STREETDESI', 'STREETQUAD': 'STREETQUAD', 'APARTMENT': 'APARTMENT', 'PIN': 'PIN', 'created_us': 'created_us', 'created_da': 'created_da', 'last_edite': 'last_edite', 'last_edi_1': 'last_edi_1', 'Jurisdicti': 'Jurisdicti', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', 'ADDRESS': 'ADDRESS', 'GISACRES': 'GISACRES', 'undeveloped_lots': 'undeveloped_lots', 'Property_Maintenance': 'Property_Maintenance', 'Development_Unit': 'Development_Unit', 'MapLayoutUnits': 'MapLayoutUnits', });
lyr_RoadsandStreets_8.set('fieldAliases', {'fid': 'fid', 'FullName': 'FullName', 'StreetName': 'StreetName', 'StreetDesi': 'StreetDesi', 'StreetSuff': 'StreetSuff', 'FromStreet': 'FromStreet', 'ToStreet': 'ToStreet', 'AliasName': 'AliasName', 'Maintenanc': 'Maintenanc', 'Maintena_1': 'Maintena_1', 'StreetOwne': 'StreetOwne', 'StreetJuri': 'StreetJuri', 'SegmentCar': 'SegmentCar', 'SurfaceTyp': 'SurfaceTyp', 'SurfaceWid': 'SurfaceWid', 'ROWWidth': 'ROWWidth', 'PavementRS': 'PavementRS', 'SnowRemova': 'SnowRemova', 'Maintena_2': 'Maintena_2', 'Commission': 'Commission', 'MRCOGFunct': 'MRCOGFunct', 'StreetClas': 'StreetClas', 'YearBuilt': 'YearBuilt', 'AddDate': 'AddDate', 'DropDate': 'DropDate', 'GISAction': 'GISAction', 'GISMiles': 'GISMiles', 'ERPID': 'ERPID', 'SHAPE_Leng': 'SHAPE_Leng', 'ShowRoad': 'ShowRoad', 'MapLayoutUnits': 'MapLayoutUnits', 'Speed_Limit': 'Speed_Limit', 'Route_Color': 'Route_Color', });
lyr_RoadsandStreetsSpeedLimits_9.set('fieldAliases', {'fid': 'fid', 'FullName': 'FullName', 'StreetName': 'StreetName', 'StreetDesi': 'StreetDesi', 'StreetSuff': 'StreetSuff', 'FromStreet': 'FromStreet', 'ToStreet': 'ToStreet', 'AliasName': 'AliasName', 'Maintenanc': 'Maintenanc', 'Maintena_1': 'Maintena_1', 'StreetOwne': 'StreetOwne', 'StreetJuri': 'StreetJuri', 'SegmentCar': 'SegmentCar', 'SurfaceTyp': 'SurfaceTyp', 'SurfaceWid': 'SurfaceWid', 'ROWWidth': 'ROWWidth', 'PavementRS': 'PavementRS', 'SnowRemova': 'SnowRemova', 'Maintena_2': 'Maintena_2', 'Commission': 'Commission', 'MRCOGFunct': 'MRCOGFunct', 'StreetClas': 'StreetClas', 'YearBuilt': 'YearBuilt', 'AddDate': 'AddDate', 'DropDate': 'DropDate', 'GISAction': 'GISAction', 'GISMiles': 'GISMiles', 'ERPID': 'ERPID', 'SHAPE_Leng': 'SHAPE_Leng', 'ShowRoad': 'ShowRoad', 'MapLayoutUnits': 'MapLayoutUnits', 'Speed_Limit': 'Speed_Limit', });
lyr_BookExchanges_11.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'Book_Xchan': 'Book_Xchan', });
lyr_SwimmingPools_12.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr_FireHydrants_13.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', 'layer': 'layer', 'path': 'path', });
lyr_Trees_14.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', 'snippet': 'snippet', 'layer': 'layer', 'path': 'path', });
lyr_RoadSigns_15.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr_StreetNameSigns_16.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', 'Street_Name_Present': 'Street_Name_Present', });
lyr_Culvertsculverts_0.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'Name': 'TextEdit', 'description': 'TextEdit', 'timestamp': 'DateTime', 'begin': 'DateTime', 'end': 'DateTime', 'altitudeMode': 'TextEdit', 'tessellate': 'Range', 'extrude': 'Range', 'visibility': 'Range', 'drawOrder': 'Range', 'icon': 'TextEdit', });
lyr_SandiaHeightsParcelsDevelopmentUnitsParcels_1.set('fieldImages', {'fid': 'TextEdit', 'LOT': 'TextEdit', 'BLOCK': 'TextEdit', 'SUBDIVISIO': 'TextEdit', 'STREETNUMB': 'TextEdit', 'STREETNAME': 'TextEdit', 'STREETDESI': 'TextEdit', 'STREETQUAD': 'TextEdit', 'APARTMENT': 'TextEdit', 'PIN': 'TextEdit', 'created_us': 'TextEdit', 'created_da': 'DateTime', 'last_edite': 'TextEdit', 'last_edi_1': 'DateTime', 'Jurisdicti': 'TextEdit', 'Shape_Leng': 'TextEdit', 'Shape_Area': 'TextEdit', 'ADDRESS': 'TextEdit', 'GISACRES': 'TextEdit', 'undeveloped_lots': 'CheckBox', 'Property_Maintenance': 'TextEdit', 'Development_Unit': 'TextEdit', 'ZoningDesignation': 'TextEdit', 'ZoningDescription': 'TextEdit', 'MapLayoutUnits': 'TextEdit', 'ProperStreetNumber': 'TextEdit', 'Number Solar Panels': 'Range', 'NST_Homes': 'TextEdit', 'parcel_development': 'TextEdit', });
lyr_SHCBblocks_2.set('fieldImages', {'fid': 'TextEdit', 'fid_2': 'TextEdit', 'North_South': 'TextEdit', 'fid_3': 'TextEdit', 'STATEFP20': 'TextEdit', 'COUNTYFP20': 'TextEdit', 'TRACTCE20': 'TextEdit', 'BLOCKCE20': 'TextEdit', 'GEOID20': 'TextEdit', 'GEOIDFQ20': 'TextEdit', 'NAME20': 'TextEdit', 'MTFCC20': 'TextEdit', 'UR20': 'TextEdit', 'UACE20': 'TextEdit', 'FUNCSTAT20': 'TextEdit', 'ALAND20': 'TextEdit', 'AWATER20': 'TextEdit', 'INTPTLAT20': 'TextEdit', 'INTPTLON20': 'TextEdit', 'HOUSING20': 'TextEdit', 'POP20': 'TextEdit', });
lyr_SandiaHeightsParcelsCountyZoning_3.set('fieldImages', {'fid': 'TextEdit', 'LOT': 'TextEdit', 'BLOCK': 'TextEdit', 'SUBDIVISIO': 'TextEdit', 'STREETNUMB': 'TextEdit', 'STREETNAME': 'TextEdit', 'STREETDESI': 'TextEdit', 'STREETQUAD': 'TextEdit', 'APARTMENT': 'TextEdit', 'PIN': 'TextEdit', 'created_us': 'TextEdit', 'created_da': 'DateTime', 'last_edite': 'TextEdit', 'last_edi_1': 'DateTime', 'Jurisdicti': 'TextEdit', 'Shape_Leng': 'TextEdit', 'Shape_Area': 'TextEdit', 'ADDRESS': 'TextEdit', 'GISACRES': 'TextEdit', 'undeveloped_lots': 'CheckBox', 'Property_Maintenance': 'TextEdit', 'Development_Unit': 'TextEdit', 'ZoningDesignation': 'TextEdit', 'ZoningDescription': 'TextEdit', 'MapLayoutUnits': 'TextEdit', 'ProperStreetNumber': 'TextEdit', 'Number Solar Panels': 'Range', 'NST_Homes': 'TextEdit', 'parcel_development': 'TextEdit', });
lyr_SandiaHeightsParcelsResidentialParcels_4.set('fieldImages', {'fid': 'TextEdit', 'LOT': 'TextEdit', 'BLOCK': 'TextEdit', 'SUBDIVISIO': 'TextEdit', 'STREETNUMB': 'TextEdit', 'STREETNAME': 'TextEdit', 'STREETDESI': 'TextEdit', 'STREETQUAD': 'TextEdit', 'APARTMENT': 'TextEdit', 'PIN': 'TextEdit', 'created_us': 'TextEdit', 'created_da': 'DateTime', 'last_edite': 'TextEdit', 'last_edi_1': 'DateTime', 'Jurisdicti': 'TextEdit', 'Shape_Leng': 'TextEdit', 'Shape_Area': 'TextEdit', 'ADDRESS': 'TextEdit', 'GISACRES': 'TextEdit', 'undeveloped_lots': 'CheckBox', 'Property_Maintenance': 'TextEdit', 'Development_Unit': 'TextEdit', 'ZoningDesignation': 'TextEdit', 'ZoningDescription': 'TextEdit', 'MapLayoutUnits': 'TextEdit', 'ProperStreetNumber': 'TextEdit', 'Number Solar Panels': 'Range', 'NST_Homes': 'TextEdit', 'parcel_development': 'TextEdit', 'parcel_class': 'TextEdit', });
lyr_SandiaHeightsParcelsUndevelopedParcels_5.set('fieldImages', {'fid': 'TextEdit', 'LOT': 'TextEdit', 'BLOCK': 'TextEdit', 'SUBDIVISIO': 'TextEdit', 'STREETNUMB': 'TextEdit', 'STREETNAME': 'TextEdit', 'STREETDESI': 'TextEdit', 'STREETQUAD': 'TextEdit', 'APARTMENT': 'TextEdit', 'PIN': 'TextEdit', 'created_us': 'TextEdit', 'created_da': 'DateTime', 'last_edite': 'TextEdit', 'last_edi_1': 'DateTime', 'Jurisdicti': 'TextEdit', 'Shape_Leng': 'TextEdit', 'Shape_Area': 'TextEdit', 'ADDRESS': 'TextEdit', 'GISACRES': 'TextEdit', 'undeveloped_lots': 'CheckBox', 'Property_Maintenance': 'TextEdit', 'Development_Unit': 'TextEdit', 'ZoningDesignation': 'TextEdit', 'ZoningDescription': 'TextEdit', 'MapLayoutUnits': 'TextEdit', 'ProperStreetNumber': 'TextEdit', 'Number Solar Panels': 'Range', 'NST_Homes': 'TextEdit', 'parcel_development': 'TextEdit', });
lyr_SandiaHeightsParcelsAgencyProperties_6.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'Name': 'TextEdit', 'description': 'TextEdit', 'timestamp': 'DateTime', 'begin': 'DateTime', 'end': 'DateTime', 'altitudeMode': 'TextEdit', 'tessellate': 'Range', 'extrude': 'Range', 'visibility': 'Range', 'drawOrder': 'Range', 'icon': 'TextEdit', });
lyr_SandiaHeightsDevelopmentUnitsBoundaries_7.set('fieldImages', {'fid': 'TextEdit', 'LOT': 'TextEdit', 'BLOCK': 'TextEdit', 'SUBDIVISIO': 'TextEdit', 'STREETNUMB': 'TextEdit', 'STREETNAME': 'TextEdit', 'STREETDESI': 'TextEdit', 'STREETQUAD': 'TextEdit', 'APARTMENT': 'TextEdit', 'PIN': 'TextEdit', 'created_us': 'TextEdit', 'created_da': 'DateTime', 'last_edite': 'TextEdit', 'last_edi_1': 'DateTime', 'Jurisdicti': 'TextEdit', 'Shape_Leng': 'TextEdit', 'Shape_Area': 'TextEdit', 'ADDRESS': 'TextEdit', 'GISACRES': 'TextEdit', 'undeveloped_lots': 'CheckBox', 'Property_Maintenance': 'TextEdit', 'Development_Unit': 'TextEdit', 'MapLayoutUnits': 'TextEdit', });
lyr_RoadsandStreets_8.set('fieldImages', {'fid': 'TextEdit', 'FullName': 'TextEdit', 'StreetName': 'TextEdit', 'StreetDesi': 'TextEdit', 'StreetSuff': 'TextEdit', 'FromStreet': 'TextEdit', 'ToStreet': 'TextEdit', 'AliasName': 'TextEdit', 'Maintenanc': 'TextEdit', 'Maintena_1': 'TextEdit', 'StreetOwne': 'TextEdit', 'StreetJuri': 'TextEdit', 'SegmentCar': 'TextEdit', 'SurfaceTyp': 'TextEdit', 'SurfaceWid': 'Range', 'ROWWidth': 'Range', 'PavementRS': 'Range', 'SnowRemova': 'TextEdit', 'Maintena_2': 'TextEdit', 'Commission': 'TextEdit', 'MRCOGFunct': 'Range', 'StreetClas': 'TextEdit', 'YearBuilt': 'Range', 'AddDate': 'DateTime', 'DropDate': 'DateTime', 'GISAction': 'TextEdit', 'GISMiles': 'TextEdit', 'ERPID': 'TextEdit', 'SHAPE_Leng': 'TextEdit', 'ShowRoad': 'TextEdit', 'MapLayoutUnits': 'TextEdit', 'Speed_Limit': 'TextEdit', 'Route_Color': 'TextEdit', });
lyr_RoadsandStreetsSpeedLimits_9.set('fieldImages', {'fid': 'TextEdit', 'FullName': 'TextEdit', 'StreetName': 'TextEdit', 'StreetDesi': 'TextEdit', 'StreetSuff': 'TextEdit', 'FromStreet': 'TextEdit', 'ToStreet': 'TextEdit', 'AliasName': 'TextEdit', 'Maintenanc': 'TextEdit', 'Maintena_1': 'TextEdit', 'StreetOwne': 'TextEdit', 'StreetJuri': 'TextEdit', 'SegmentCar': 'TextEdit', 'SurfaceTyp': 'TextEdit', 'SurfaceWid': 'Range', 'ROWWidth': 'Range', 'PavementRS': 'Range', 'SnowRemova': 'TextEdit', 'Maintena_2': 'TextEdit', 'Commission': 'TextEdit', 'MRCOGFunct': 'Range', 'StreetClas': 'TextEdit', 'YearBuilt': 'Range', 'AddDate': 'DateTime', 'DropDate': 'DateTime', 'GISAction': 'TextEdit', 'GISMiles': 'TextEdit', 'ERPID': 'TextEdit', 'SHAPE_Leng': 'TextEdit', 'ShowRoad': 'TextEdit', 'MapLayoutUnits': 'TextEdit', 'Speed_Limit': 'TextEdit', });
lyr_BookExchanges_11.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'Book_Xchan': 'CheckBox', });
lyr_SwimmingPools_12.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'Name': 'TextEdit', 'description': 'TextEdit', 'timestamp': 'DateTime', 'begin': 'DateTime', 'end': 'DateTime', 'altitudeMode': 'TextEdit', 'tessellate': 'Range', 'extrude': 'Range', 'visibility': 'Range', 'drawOrder': 'Range', 'icon': 'TextEdit', });
lyr_FireHydrants_13.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'Name': 'TextEdit', 'description': 'TextEdit', 'timestamp': 'DateTime', 'begin': 'DateTime', 'end': 'DateTime', 'altitudeMode': 'TextEdit', 'tessellate': 'Range', 'extrude': 'Range', 'visibility': 'Range', 'drawOrder': 'Range', 'icon': 'TextEdit', 'layer': 'TextEdit', 'path': 'TextEdit', });
lyr_Trees_14.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'Name': 'TextEdit', 'description': 'TextEdit', 'timestamp': 'DateTime', 'begin': 'DateTime', 'end': 'DateTime', 'altitudeMode': 'TextEdit', 'tessellate': 'Range', 'extrude': 'Range', 'visibility': 'Range', 'drawOrder': 'Range', 'icon': 'TextEdit', 'snippet': 'TextEdit', 'layer': 'TextEdit', 'path': 'TextEdit', });
lyr_RoadSigns_15.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'Name': 'TextEdit', 'description': 'TextEdit', 'timestamp': 'DateTime', 'begin': 'DateTime', 'end': 'DateTime', 'altitudeMode': 'TextEdit', 'tessellate': 'Range', 'extrude': 'Range', 'visibility': 'Range', 'drawOrder': 'Range', 'icon': 'TextEdit', });
lyr_StreetNameSigns_16.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'Name': 'TextEdit', 'description': 'TextEdit', 'timestamp': 'DateTime', 'begin': 'DateTime', 'end': 'DateTime', 'altitudeMode': 'TextEdit', 'tessellate': 'Range', 'extrude': 'Range', 'visibility': 'Range', 'drawOrder': 'Range', 'icon': 'TextEdit', 'Street_Name_Present': 'Range', });
lyr_Culvertsculverts_0.set('fieldLabels', {'fid': 'no label', 'id': 'no label', 'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr_SandiaHeightsParcelsDevelopmentUnitsParcels_1.set('fieldLabels', {'fid': 'no label', 'LOT': 'no label', 'BLOCK': 'no label', 'SUBDIVISIO': 'no label', 'STREETNUMB': 'no label', 'STREETNAME': 'no label', 'STREETDESI': 'no label', 'STREETQUAD': 'no label', 'APARTMENT': 'no label', 'PIN': 'no label', 'created_us': 'no label', 'created_da': 'no label', 'last_edite': 'no label', 'last_edi_1': 'no label', 'Jurisdicti': 'no label', 'Shape_Leng': 'no label', 'Shape_Area': 'no label', 'ADDRESS': 'no label', 'GISACRES': 'no label', 'undeveloped_lots': 'no label', 'Property_Maintenance': 'no label', 'Development_Unit': 'no label', 'ZoningDesignation': 'no label', 'ZoningDescription': 'no label', 'MapLayoutUnits': 'no label', 'ProperStreetNumber': 'no label', 'Number Solar Panels': 'no label', 'NST_Homes': 'no label', 'parcel_development': 'no label', });
lyr_SHCBblocks_2.set('fieldLabels', {'fid': 'no label', 'fid_2': 'no label', 'North_South': 'no label', 'fid_3': 'no label', 'STATEFP20': 'no label', 'COUNTYFP20': 'no label', 'TRACTCE20': 'no label', 'BLOCKCE20': 'no label', 'GEOID20': 'no label', 'GEOIDFQ20': 'no label', 'NAME20': 'no label', 'MTFCC20': 'no label', 'UR20': 'no label', 'UACE20': 'no label', 'FUNCSTAT20': 'no label', 'ALAND20': 'no label', 'AWATER20': 'no label', 'INTPTLAT20': 'no label', 'INTPTLON20': 'no label', 'HOUSING20': 'no label', 'POP20': 'no label', });
lyr_SandiaHeightsParcelsCountyZoning_3.set('fieldLabels', {'fid': 'no label', 'LOT': 'no label', 'BLOCK': 'no label', 'SUBDIVISIO': 'no label', 'STREETNUMB': 'no label', 'STREETNAME': 'no label', 'STREETDESI': 'no label', 'STREETQUAD': 'no label', 'APARTMENT': 'no label', 'PIN': 'no label', 'created_us': 'no label', 'created_da': 'no label', 'last_edite': 'no label', 'last_edi_1': 'no label', 'Jurisdicti': 'no label', 'Shape_Leng': 'no label', 'Shape_Area': 'no label', 'ADDRESS': 'no label', 'GISACRES': 'no label', 'undeveloped_lots': 'no label', 'Property_Maintenance': 'no label', 'Development_Unit': 'no label', 'ZoningDesignation': 'no label', 'ZoningDescription': 'no label', 'MapLayoutUnits': 'no label', 'ProperStreetNumber': 'no label', 'Number Solar Panels': 'no label', 'NST_Homes': 'no label', 'parcel_development': 'no label', });
lyr_SandiaHeightsParcelsResidentialParcels_4.set('fieldLabels', {'fid': 'no label', 'LOT': 'no label', 'BLOCK': 'no label', 'SUBDIVISIO': 'no label', 'STREETNUMB': 'no label', 'STREETNAME': 'no label', 'STREETDESI': 'no label', 'STREETQUAD': 'no label', 'APARTMENT': 'no label', 'PIN': 'no label', 'created_us': 'no label', 'created_da': 'no label', 'last_edite': 'no label', 'last_edi_1': 'no label', 'Jurisdicti': 'no label', 'Shape_Leng': 'no label', 'Shape_Area': 'no label', 'ADDRESS': 'no label', 'GISACRES': 'no label', 'undeveloped_lots': 'no label', 'Property_Maintenance': 'no label', 'Development_Unit': 'no label', 'ZoningDesignation': 'no label', 'ZoningDescription': 'no label', 'MapLayoutUnits': 'no label', 'ProperStreetNumber': 'no label', 'Number Solar Panels': 'no label', 'NST_Homes': 'no label', 'parcel_development': 'no label', 'parcel_class': 'no label', });
lyr_SandiaHeightsParcelsUndevelopedParcels_5.set('fieldLabels', {'fid': 'no label', 'LOT': 'no label', 'BLOCK': 'no label', 'SUBDIVISIO': 'no label', 'STREETNUMB': 'no label', 'STREETNAME': 'no label', 'STREETDESI': 'no label', 'STREETQUAD': 'no label', 'APARTMENT': 'no label', 'PIN': 'no label', 'created_us': 'no label', 'created_da': 'no label', 'last_edite': 'no label', 'last_edi_1': 'no label', 'Jurisdicti': 'no label', 'Shape_Leng': 'no label', 'Shape_Area': 'no label', 'ADDRESS': 'no label', 'GISACRES': 'no label', 'undeveloped_lots': 'no label', 'Property_Maintenance': 'no label', 'Development_Unit': 'no label', 'ZoningDesignation': 'no label', 'ZoningDescription': 'no label', 'MapLayoutUnits': 'no label', 'ProperStreetNumber': 'no label', 'Number Solar Panels': 'no label', 'NST_Homes': 'no label', 'parcel_development': 'no label', });
lyr_SandiaHeightsParcelsAgencyProperties_6.set('fieldLabels', {'fid': 'no label', 'id': 'no label', 'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr_SandiaHeightsDevelopmentUnitsBoundaries_7.set('fieldLabels', {'fid': 'hidden field', 'LOT': 'hidden field', 'BLOCK': 'hidden field', 'SUBDIVISIO': 'hidden field', 'STREETNUMB': 'hidden field', 'STREETNAME': 'hidden field', 'STREETDESI': 'hidden field', 'STREETQUAD': 'hidden field', 'APARTMENT': 'hidden field', 'PIN': 'hidden field', 'created_us': 'hidden field', 'created_da': 'hidden field', 'last_edite': 'hidden field', 'last_edi_1': 'hidden field', 'Jurisdicti': 'hidden field', 'Shape_Leng': 'hidden field', 'Shape_Area': 'hidden field', 'ADDRESS': 'hidden field', 'GISACRES': 'hidden field', 'undeveloped_lots': 'hidden field', 'Property_Maintenance': 'hidden field', 'Development_Unit': 'inline label - visible with data', 'MapLayoutUnits': 'hidden field', });
lyr_RoadsandStreets_8.set('fieldLabels', {'fid': 'hidden field', 'FullName': 'inline label - visible with data', 'StreetName': 'hidden field', 'StreetDesi': 'hidden field', 'StreetSuff': 'hidden field', 'FromStreet': 'hidden field', 'ToStreet': 'hidden field', 'AliasName': 'hidden field', 'Maintenanc': 'hidden field', 'Maintena_1': 'hidden field', 'StreetOwne': 'inline label - visible with data', 'StreetJuri': 'hidden field', 'SegmentCar': 'hidden field', 'SurfaceTyp': 'hidden field', 'SurfaceWid': 'hidden field', 'ROWWidth': 'hidden field', 'PavementRS': 'hidden field', 'SnowRemova': 'hidden field', 'Maintena_2': 'hidden field', 'Commission': 'hidden field', 'MRCOGFunct': 'hidden field', 'StreetClas': 'hidden field', 'YearBuilt': 'hidden field', 'AddDate': 'hidden field', 'DropDate': 'hidden field', 'GISAction': 'hidden field', 'GISMiles': 'hidden field', 'ERPID': 'hidden field', 'SHAPE_Leng': 'hidden field', 'ShowRoad': 'hidden field', 'MapLayoutUnits': 'hidden field', 'Speed_Limit': 'no label', 'Route_Color': 'no label', });
lyr_RoadsandStreetsSpeedLimits_9.set('fieldLabels', {'fid': 'no label', 'FullName': 'no label', 'StreetName': 'no label', 'StreetDesi': 'no label', 'StreetSuff': 'no label', 'FromStreet': 'no label', 'ToStreet': 'no label', 'AliasName': 'no label', 'Maintenanc': 'no label', 'Maintena_1': 'no label', 'StreetOwne': 'no label', 'StreetJuri': 'no label', 'SegmentCar': 'no label', 'SurfaceTyp': 'no label', 'SurfaceWid': 'no label', 'ROWWidth': 'no label', 'PavementRS': 'no label', 'SnowRemova': 'no label', 'Maintena_2': 'no label', 'Commission': 'no label', 'MRCOGFunct': 'no label', 'StreetClas': 'no label', 'YearBuilt': 'no label', 'AddDate': 'no label', 'DropDate': 'no label', 'GISAction': 'no label', 'GISMiles': 'no label', 'ERPID': 'no label', 'SHAPE_Leng': 'no label', 'ShowRoad': 'no label', 'MapLayoutUnits': 'no label', 'Speed_Limit': 'no label', });
lyr_BookExchanges_11.set('fieldLabels', {'fid': 'no label', 'id': 'no label', 'Book_Xchan': 'no label', });
lyr_SwimmingPools_12.set('fieldLabels', {'fid': 'no label', 'id': 'no label', 'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr_FireHydrants_13.set('fieldLabels', {'fid': 'no label', 'id': 'no label', 'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', 'layer': 'no label', 'path': 'no label', });
lyr_Trees_14.set('fieldLabels', {'fid': 'no label', 'id': 'no label', 'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', 'snippet': 'no label', 'layer': 'no label', 'path': 'no label', });
lyr_RoadSigns_15.set('fieldLabels', {'fid': 'no label', 'id': 'no label', 'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr_StreetNameSigns_16.set('fieldLabels', {'fid': 'no label', 'id': 'no label', 'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', 'Street_Name_Present': 'no label', });
lyr_StreetNameSigns_16.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});
// Legend filter metadata derived from this export, not hand-maintained category lists.
lyr_FireHydrants_13.set('shhaCategories', {"kind":"rules","rules":["exp_FireHydrants_13rule0_eval_expression","exp_FireHydrants_13rule1_eval_expression"]});
lyr_RoadsandStreetsSpeedLimits_9.set('shhaCategories', {"kind":"field","field":"Speed_Limit","values":["15","20","25","30","35","45","50","-1"]});
lyr_RoadsandStreets_8.set('shhaCategories', {"kind":"field","field":"Route_Color","values":["StreetSignSearch","Big Horn","White Oaks","Big Horn Spur"]});
lyr_SandiaHeightsParcelsCountyZoning_3.set('shhaCategories', {"kind":"field","field":"ZoningDescription","values":["SINGLE FAMILY RESIDENTIAL ZONE","APARTMENT ZONE","NEIGHBORHOOD COMMERCIAL ZONE","RURAL AGRICULTURAL - 1-ACRE MINIMUM ZONE"]});
lyr_SandiaHeightsParcelsDevelopmentUnitsParcels_1.set('shhaCategories', {"kind":"field","field":"Development_Unit","values":["Church","Little Cloud Park","W.L. Jackson Park","North 1","North 2","South 2 North Tramway Estates","North 3","Sandia Heights North","South 1","South 2","South 3","South 4","South 5","South 6","South 7","South 7 Chamisa Park","South 7 HOA1","South 7 HOA2","South 7 HOA3","South 7CC Cedar Canyon","South 8","South 8C","South 8 Hawks Landing","South 9","South 10","South 11","South 12","South 14","South 15","South 16","South 16 Red Rada","South 17","South 18","South 19","South 20","South 21","South 23","South 24","South 25","South 26","South 27","South 27B","South 27C","South 28","South 28B","South 28C"]});
lyr_SandiaHeightsParcelsResidentialParcels_4.set('shhaCategories', {"kind":"field","field":"parcel_class","values":["non-residential","residential"]});
lyr_SandiaHeightsParcelsUndevelopedParcels_5.set('shhaCategories', {"kind":"field","field":"parcel_development","values":["developed","undeveloped"]});
lyr_StreetNameSigns_16.set('shhaCategories', {"kind":"field","field":"Street_Name_Present","values":["0","2"]});
lyr_Trees_14.set('shhaCategories', {"kind":"field","field":"Name","values":["DEAD","ELM","ELM NV","COTTONWOOD","COTTONWOOD NV","ASH","DESERT WILLOW","GAMBEL OAK","MOUNTAIN MAHOGANY"]});
