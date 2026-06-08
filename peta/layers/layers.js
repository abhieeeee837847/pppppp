var wms_layers = [];


        var lyr_ESRISatellite_0 = new ol.layer.Tile({
            'title': 'ESRI Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'
            })
        });
var lyr_IDWCLIP_1 = new ol.layer.Image({
        opacity: 1,
        
    title: 'IDW CLIP<br />\
    <img src="styles/legend/IDWCLIP_1_0.png" /> -3,69<br />\
    <img src="styles/legend/IDWCLIP_1_1.png" /> -1,65<br />\
    <img src="styles/legend/IDWCLIP_1_2.png" /> 0,40<br />\
    <img src="styles/legend/IDWCLIP_1_3.png" /> 2,44<br />\
    <img src="styles/legend/IDWCLIP_1_4.png" /> 4,49<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/IDWCLIP_1.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [12555414.369665, -813801.078458, 12556994.440882, -811951.616484]
        })
    });
var format_JalanITSClip_2 = new ol.format.GeoJSON();
var features_JalanITSClip_2 = format_JalanITSClip_2.readFeatures(json_JalanITSClip_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JalanITSClip_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JalanITSClip_2.addFeatures(features_JalanITSClip_2);
var lyr_JalanITSClip_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JalanITSClip_2, 
                style: style_JalanITSClip_2,
                popuplayertitle: 'Jalan ITS Clip',
                interactive: false,
                title: '<img src="styles/legend/JalanITSClip_2.png" /> Jalan ITS Clip'
            });
var format_Titik_3 = new ol.format.GeoJSON();
var features_Titik_3 = format_Titik_3.readFeatures(json_Titik_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Titik_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Titik_3.addFeatures(features_Titik_3);
var lyr_Titik_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Titik_3, 
                style: style_Titik_3,
                popuplayertitle: 'Titik',
                interactive: true,
    title: 'Titik<br />\
    <img src="styles/legend/Titik_3_0.png" /> titik aman<br />\
    <img src="styles/legend/Titik_3_1.png" /> titik rawan<br />' });
var group_group1 = new ol.layer.Group({
                                layers: [lyr_JalanITSClip_2,lyr_Titik_3,],
                                fold: 'open',
                                title: 'group1'});
var group_IDW = new ol.layer.Group({
                                layers: [lyr_IDWCLIP_1,],
                                fold: 'open',
                                title: 'IDW'});
var group_datamentah = new ol.layer.Group({
                                layers: [lyr_ESRISatellite_0,],
                                fold: 'open',
                                title: 'data mentah'});

lyr_ESRISatellite_0.setVisible(true);lyr_IDWCLIP_1.setVisible(true);lyr_JalanITSClip_2.setVisible(true);lyr_Titik_3.setVisible(true);
var layersList = [group_datamentah,group_IDW,group_group1];
lyr_JalanITSClip_2.set('fieldAliases', {'fid': 'fid', 'osm_id': 'osm_id', 'name': 'name', 'highway': 'highway', 'waterway': 'waterway', 'aerialway': 'aerialway', 'barrier': 'barrier', 'man_made': 'man_made', 'railway': 'railway', 'z_order': 'z_order', 'other_tags': 'other_tags', });
lyr_Titik_3.set('fieldAliases', {'fid': 'fid', 'session': 'session', 'session_id': 'session_id', 'Histori': 'Histori', 'Homogen/He': 'Homogen/He', 'Terpantau': 'Terpantau', 'Penerangan': 'Penerangan', 'Aksesibilitas Pejalan Kaki': 'Aksesibilitas Pejalan Kaki', 'Aksesibili Kendaraan': 'Aksesibili Kendaraan', 'Fasilitas Keamanan': 'Fasilitas Keamanan', 'Keramaian': 'Keramaian', 'Kecemasan': 'Kecemasan', 'Sinyal': 'Sinyal', 'layer': 'layer', 'Rata-rata': 'Rata-rata', });
lyr_JalanITSClip_2.set('fieldImages', {'fid': 'TextEdit', 'osm_id': 'TextEdit', 'name': 'TextEdit', 'highway': 'TextEdit', 'waterway': 'TextEdit', 'aerialway': 'TextEdit', 'barrier': 'TextEdit', 'man_made': 'TextEdit', 'railway': 'TextEdit', 'z_order': 'TextEdit', 'other_tags': 'TextEdit', });
lyr_Titik_3.set('fieldImages', {'fid': 'TextEdit', 'session': 'TextEdit', 'session_id': 'TextEdit', 'Histori': 'TextEdit', 'Homogen/He': 'TextEdit', 'Terpantau': 'TextEdit', 'Penerangan': 'TextEdit', 'Aksesibilitas Pejalan Kaki': 'TextEdit', 'Aksesibili Kendaraan': 'TextEdit', 'Fasilitas Keamanan': 'TextEdit', 'Keramaian': 'TextEdit', 'Kecemasan': 'TextEdit', 'Sinyal': 'TextEdit', 'layer': 'TextEdit', 'Rata-rata': 'TextEdit', });
lyr_JalanITSClip_2.set('fieldLabels', {'fid': 'no label', 'osm_id': 'no label', 'name': 'no label', 'highway': 'no label', 'waterway': 'no label', 'aerialway': 'no label', 'barrier': 'no label', 'man_made': 'no label', 'railway': 'no label', 'z_order': 'no label', 'other_tags': 'no label', });
lyr_Titik_3.set('fieldLabels', {'fid': 'hidden field', 'session': 'hidden field', 'session_id': 'hidden field', 'Histori': 'inline label - always visible', 'Homogen/He': 'inline label - always visible', 'Terpantau': 'inline label - always visible', 'Penerangan': 'inline label - always visible', 'Aksesibilitas Pejalan Kaki': 'inline label - always visible', 'Aksesibili Kendaraan': 'inline label - always visible', 'Fasilitas Keamanan': 'inline label - always visible', 'Keramaian': 'inline label - always visible', 'Kecemasan': 'inline label - always visible', 'Sinyal': 'inline label - always visible', 'layer': 'hidden field', 'Rata-rata': 'inline label - always visible', });
lyr_Titik_3.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});