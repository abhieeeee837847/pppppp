var wms_layers = [];


        var lyr_ESRISatellite_0 = new ol.layer.Tile({
            'title': 'ESRI Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'
            })
        });
var lyr_Analisis_Jalan_IDW_1 = new ol.layer.Image({
        opacity: 1,
        
    title: 'Analisis_Jalan_IDW<br />\
    <img src="styles/legend/Analisis_Jalan_IDW_1_0.png" /> -3,57<br />\
    <img src="styles/legend/Analisis_Jalan_IDW_1_1.png" /> -1,72<br />\
    <img src="styles/legend/Analisis_Jalan_IDW_1_2.png" /> 0,13<br />\
    <img src="styles/legend/Analisis_Jalan_IDW_1_3.png" /> 1,98<br />\
    <img src="styles/legend/Analisis_Jalan_IDW_1_4.png" /> 3,83<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/Analisis_Jalan_IDW_1.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [12555411.070355, -813802.197525, 12556977.783235, -811950.761702]
        })
    });
var group_group1 = new ol.layer.Group({
                                layers: [],
                                fold: 'open',
                                title: 'group1'});
var group_IDW = new ol.layer.Group({
                                layers: [],
                                fold: 'open',
                                title: 'IDW'});
var group_datamentah = new ol.layer.Group({
                                layers: [lyr_ESRISatellite_0,],
                                fold: 'open',
                                title: 'data mentah'});

lyr_ESRISatellite_0.setVisible(true);lyr_Analisis_Jalan_IDW_1.setVisible(true);
var layersList = [group_datamentah,lyr_Analisis_Jalan_IDW_1];
