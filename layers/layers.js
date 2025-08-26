var wms_layers = [];

var lyr_OpenStreetMap = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'baseLayer':'true',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
        

var lyr_NMBuildings = new ol.layer.Vector({
    title: '<div class="roller-switcher"></div> NMBuildings',
    source: new ol.source.Vector(), 
    declutter: false,
    style: style_NMBuildings,
    permalink: "NMBuildings",
    popuplayertitle: 'NM Buildings',
    creationdate: '2025-08-26 08:23:28',
    interactive: false,
});
function load_NMBuildings_data() {
    var format_NMBuildings = new ol.format.GeoJSON();
    var features_NMBuildings = format_NMBuildings.readFeatures(json_NMBuildings, 
    {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
    var jsonSource_NMBuildings = new ol.source.Vector({
    attributions: '<a class="legend"><img src="styles/legend/NMBuildings.png" /> <b>NM Buildings</b>'
    });
    lyr_NMBuildings.setSource(jsonSource_NMBuildings);
    lyr_NMBuildings.set(
    "title", '<img src="styles/legend/NMBuildings.png" /> NM Buildings'
    );
var featureCounter_NMBuildings = 1;
jsonSource_NMBuildings.on('addfeature', function (event) {
    var feature = event.feature;
    feature.set("idO", featureCounter_NMBuildings++);
    feature.set("layerObject", lyr_NMBuildings);
});        
jsonSource_NMBuildings.addFeatures(features_NMBuildings);
}


var lyr_NMOAs386387388 = new ol.layer.Vector({
    title: '<div class="roller-switcher"></div> NMOAs386387388',
    source: new ol.source.Vector(), 
    declutter: false,
    style: style_NMOAs386387388,
    permalink: "NMOAs386387388",
    popuplayertitle: 'NM OAs 386,387, 388',
    creationdate: '2025-08-26 08:23:28',
    interactive: false,
});
function load_NMOAs386387388_data() {
    var format_NMOAs386387388 = new ol.format.GeoJSON();
    var features_NMOAs386387388 = format_NMOAs386387388.readFeatures(json_NMOAs386387388, 
    {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
    var jsonSource_NMOAs386387388 = new ol.source.Vector({
    attributions: '<a class="legend"><img src="styles/legend/NMOAs386387388.png" /> <b>NM OAs 386,387, 388</b>'
    });
    lyr_NMOAs386387388.setSource(jsonSource_NMOAs386387388);
    lyr_NMOAs386387388.set(
    "title", '<img src="styles/legend/NMOAs386387388.png" /> NM OAs 386,387, 388'
    );
var featureCounter_NMOAs386387388 = 1;
jsonSource_NMOAs386387388.on('addfeature', function (event) {
    var feature = event.feature;
    feature.set("idO", featureCounter_NMOAs386387388++);
    feature.set("layerObject", lyr_NMOAs386387388);
});        
jsonSource_NMOAs386387388.addFeatures(features_NMOAs386387388);
}


// Funzione per caricare e aggiornare i layer uno alla volta
    // Array per i layer visibili/non visibili all'avvio (solo layer vettori e raster)
    var layersVisibleOnStart = [
        { layer: lyr_NMBuildings, source: 'NMBuildings' },
        { layer: lyr_NMOAs386387388, source: 'NMOAs386387388' }
    ];
    var layersHiddenOnStart = [
        
    ];
    // Funzione per caricare il JSON source
    function loadJSON(fileName) {
        return new Promise((resolve, reject) => {
            const script = document.createElement('script');
            script.src = `layers/${fileName}.js`; // Percorso del file
            script.onload = () => {
                resolve(fileName);  // Risolviamo la promise passando il nome del file
            };
            script.onerror = (e) => {
                console.error(`Errore nel caricamento di ${fileName}.js:`, e);
                reject(new Error(`Errore nel caricamento di ${fileName}.js`));
            };
            document.head.appendChild(script);
        });
    }
    // Carico i dati nei layer
    async function loadLayers() {
        try {
            // Carica prima i layer visibili all'avvio
            for (const { layer, source } of layersVisibleOnStart) {
                await loadJSON(source);
                // Inietta i dati del layer
                window[`load_${source}_data`]();
            }
            // Carica i layer non visibili all'avvio
            for (const { layer, source } of layersHiddenOnStart) {
                await loadJSON(source);
                // Inietta i dati del layer
                window[`load_${source}_data`]();
            }
            // Quando tutti i layer sono stati caricati e aggiornati, emetti 'layersLoaded'
            window.layersLoadedFlag = true;
            const layersLoaded = new Event('layersLoaded');
            document.dispatchEvent(layersLoaded);
        } catch (error) {
            console.error("Errore nel caricamento dei layer:", error);
            throw error;
        }
    }
    // Esegui il caricamento dei layer una volta che il DOM è pronto
    document.addEventListener("DOMContentLoaded", () => {
        loadLayers();  // Inizia il caricamento dei layer uno per volta
    });

var group_BOUNDARIES = new ol.layer.Group({
                                layers: [lyr_NMOAs386387388,],
                                openInLayerSwitcher: true,
                                title: 'BOUNDARIES'});
var group_INSPIRE = new ol.layer.Group({
                                layers: [],
                                openInLayerSwitcher: true,
                                title: 'INSPIRE'});
var group_NMAreaTopographyEtc = new ol.layer.Group({
                                layers: [],
                                openInLayerSwitcher: true,
                                title: 'NM Area Topography Etc'});
var group_BUILDINGS = new ol.layer.Group({
                                layers: [lyr_NMBuildings,],
                                openInLayerSwitcher: true,
                                title: 'BUILDINGS'});
var group_NMOS10kFiles = new ol.layer.Group({
                                layers: [],
                                openInLayerSwitcher: true,
                                title: 'NM OS 10k Files'});
var group_NMOS51kFiles = new ol.layer.Group({
                                layers: [],
                                openInLayerSwitcher: true,
                                title: 'NM OS-5 1k Files'});
var group_BaseMaps = new ol.layer.Group({
                                layers: [lyr_OpenStreetMap,],
                                openInLayerSwitcher: true,
                                title: 'Base Maps'});

lyr_OpenStreetMap.setVisible(true);lyr_NMBuildings.setVisible(true);lyr_NMOAs386387388.setVisible(true);
var layersList = [group_BaseMaps,group_BUILDINGS,group_BOUNDARIES];
lyr_NMBuildings.set('fieldAliases', {'gml_id': 'gml_id', 'fid': 'fid', 'osid': 'osid', 'versiondate': 'versiondate', 'versionavailablefromdate': 'versionavailablefromdate', 'versionavailabletodate': 'versionavailabletodate', 'changetype': 'changetype', 'geometry_area_m2': 'geometry_area_m2', 'geometry_updatedate': 'geometry_updatedate', 'theme': 'theme', 'description': 'description', 'description_updatedate': 'description_updatedate', 'physicalstate': 'physicalstate', 'physicalstate_updatedate': 'physicalstate_updatedate', 'buildingpartcount': 'buildingpartcount', 'isinsite': 'isinsite', 'primarysiteid': 'primarysiteid', 'containingsitecount': 'containingsitecount', 'mainbuildingid': 'mainbuildingid', 'mainbuildingid_ismainbuilding': 'mainbuildingid_ismainbuilding', 'mainbuildingid_updatedate': 'mainbuildingid_updatedate', 'buildinguse': 'buildinguse', 'buildinguse_oslandusetiera': 'buildinguse_oslandusetiera', 'buildinguse_addresscount_total': 'buildinguse_addresscount_total', 'buildinguse_addresscount_residential': 'buildinguse_addresscount_residential', 'buildinguse_addresscount_commercial': 'buildinguse_addresscount_commercial', 'buildinguse_addresscount_other': 'buildinguse_addresscount_other', 'buildinguse_updatedate': 'buildinguse_updatedate', 'connectivity': 'connectivity', 'connectivity_count': 'connectivity_count', 'connectivity_updatedate': 'connectivity_updatedate', 'constructionmaterial': 'constructionmaterial', 'constructionmaterial_evidencedate': 'constructionmaterial_evidencedate', 'constructionmaterial_updatedate': 'constructionmaterial_updatedate', 'constructionmaterial_source': 'constructionmaterial_source', 'constructionmaterial_capturemethod': 'constructionmaterial_capturemethod', 'constructionmaterial_thirdpartyprovenance': 'constructionmaterial_thirdpartyprovenance', 'buildingage_period': 'buildingage_period', 'buildingage_year': 'buildingage_year', 'buildingage_evidencedate': 'buildingage_evidencedate', 'buildingage_updatedate': 'buildingage_updatedate', 'buildingage_source': 'buildingage_source', 'buildingage_capturemethod': 'buildingage_capturemethod', 'buildingage_thirdpartyprovenance': 'buildingage_thirdpartyprovenance', 'basementpresence': 'basementpresence', 'basementpresence_selfcontained': 'basementpresence_selfcontained', 'basementpresence_evidencedate': 'basementpresence_evidencedate', 'basementpresence_updatedate': 'basementpresence_updatedate', 'basementpresence_source': 'basementpresence_source', 'basementpresence_capturemethod': 'basementpresence_capturemethod', 'basementpresence_thirdpartyprovenance': 'basementpresence_thirdpartyprovenance', 'numberoffloors': 'numberoffloors', 'numberoffloors_evidencedate': 'numberoffloors_evidencedate', 'numberoffloors_updatedate': 'numberoffloors_updatedate', 'numberoffloors_source': 'numberoffloors_source', 'numberoffloors_capturemethod': 'numberoffloors_capturemethod', 'height_absolutemin_m': 'height_absolutemin_m', 'height_absoluteroofbase_m': 'height_absoluteroofbase_m', 'height_absolutemax_m': 'height_absolutemax_m', 'height_relativeroofbase_m': 'height_relativeroofbase_m', 'height_relativemax_m': 'height_relativemax_m', 'height_confidencelevel': 'height_confidencelevel', 'height_evidencedate': 'height_evidencedate', 'height_updatedate': 'height_updatedate', 'roofmaterial_primarymaterial': 'roofmaterial_primarymaterial', 'roofmaterial_solarpanelpresence': 'roofmaterial_solarpanelpresence', 'roofmaterial_greenroofpresence': 'roofmaterial_greenroofpresence', 'roofmaterial_confidenceindicator': 'roofmaterial_confidenceindicator', 'roofmaterial_evidencedate': 'roofmaterial_evidencedate', 'roofmaterial_updatedate': 'roofmaterial_updatedate', 'roofmaterial_capturemethod': 'roofmaterial_capturemethod', 'roofshapeaspect_shape': 'roofshapeaspect_shape', 'roofshapeaspect_areapitched_m2': 'roofshapeaspect_areapitched_m2', 'roofshapeaspect_areaflat_m2': 'roofshapeaspect_areaflat_m2', 'roofshapeaspect_areafacingnorth_m2': 'roofshapeaspect_areafacingnorth_m2', 'roofshapeaspect_areafacingnortheast_m2': 'roofshapeaspect_areafacingnortheast_m2', 'roofshapeaspect_areafacingeast_m2': 'roofshapeaspect_areafacingeast_m2', 'roofshapeaspect_areafacingsoutheast_m2': 'roofshapeaspect_areafacingsoutheast_m2', 'roofshapeaspect_areafacingsouth_m2': 'roofshapeaspect_areafacingsouth_m2', 'roofshapeaspect_areafacingsouthwest_m2': 'roofshapeaspect_areafacingsouthwest_m2', 'roofshapeaspect_areafacingwest_m2': 'roofshapeaspect_areafacingwest_m2', 'roofshapeaspect_areafacingnorthwest_m2': 'roofshapeaspect_areafacingnorthwest_m2', 'roofshapeaspect_areaindeterminable_m2': 'roofshapeaspect_areaindeterminable_m2', 'roofshapeaspect_areatotal_m2': 'roofshapeaspect_areatotal_m2', 'roofshapeaspect_confidenceindicator': 'roofshapeaspect_confidenceindicator', 'roofshapeaspect_evidencedate': 'roofshapeaspect_evidencedate', 'roofshapeaspect_updatedate': 'roofshapeaspect_updatedate', 'roofshapeaspect_capturemethod': 'roofshapeaspect_capturemethod', });
lyr_NMOAs386387388.set('fieldAliases', {'FID': 'FID', 'OA21CD': 'OA21CD', 'LSOA21CD': 'LSOA21CD', 'LSOA21NM': 'LSOA21NM', 'LSOA21NMW': 'LSOA21NMW', 'BNG_E': 'BNG_E', 'BNG_N': 'BNG_N', 'LAT': 'LAT', 'LONG': 'LONG', 'GlobalID': 'GlobalID', });
lyr_NMBuildings.set('fieldImages', {'gml_id': 'TextEdit', 'fid': 'TextEdit', 'osid': 'TextEdit', 'versiondate': 'DateTime', 'versionavailablefromdate': 'DateTime', 'versionavailabletodate': 'DateTime', 'changetype': 'TextEdit', 'geometry_area_m2': 'TextEdit', 'geometry_updatedate': 'DateTime', 'theme': 'TextEdit', 'description': 'TextEdit', 'description_updatedate': 'DateTime', 'physicalstate': 'TextEdit', 'physicalstate_updatedate': 'DateTime', 'buildingpartcount': 'Range', 'isinsite': 'CheckBox', 'primarysiteid': 'TextEdit', 'containingsitecount': 'Range', 'mainbuildingid': 'TextEdit', 'mainbuildingid_ismainbuilding': 'TextEdit', 'mainbuildingid_updatedate': 'DateTime', 'buildinguse': 'TextEdit', 'buildinguse_oslandusetiera': 'TextEdit', 'buildinguse_addresscount_total': 'Range', 'buildinguse_addresscount_residential': 'Range', 'buildinguse_addresscount_commercial': 'Range', 'buildinguse_addresscount_other': 'Range', 'buildinguse_updatedate': 'DateTime', 'connectivity': 'TextEdit', 'connectivity_count': 'Range', 'connectivity_updatedate': 'DateTime', 'constructionmaterial': 'TextEdit', 'constructionmaterial_evidencedate': 'DateTime', 'constructionmaterial_updatedate': 'DateTime', 'constructionmaterial_source': 'TextEdit', 'constructionmaterial_capturemethod': 'TextEdit', 'constructionmaterial_thirdpartyprovenance': 'TextEdit', 'buildingage_period': 'TextEdit', 'buildingage_year': 'Range', 'buildingage_evidencedate': 'DateTime', 'buildingage_updatedate': 'DateTime', 'buildingage_source': 'TextEdit', 'buildingage_capturemethod': 'TextEdit', 'buildingage_thirdpartyprovenance': 'TextEdit', 'basementpresence': 'TextEdit', 'basementpresence_selfcontained': 'TextEdit', 'basementpresence_evidencedate': 'DateTime', 'basementpresence_updatedate': 'DateTime', 'basementpresence_source': 'TextEdit', 'basementpresence_capturemethod': 'TextEdit', 'basementpresence_thirdpartyprovenance': 'TextEdit', 'numberoffloors': 'Range', 'numberoffloors_evidencedate': 'DateTime', 'numberoffloors_updatedate': 'DateTime', 'numberoffloors_source': 'TextEdit', 'numberoffloors_capturemethod': 'TextEdit', 'height_absolutemin_m': 'TextEdit', 'height_absoluteroofbase_m': 'TextEdit', 'height_absolutemax_m': 'TextEdit', 'height_relativeroofbase_m': 'TextEdit', 'height_relativemax_m': 'TextEdit', 'height_confidencelevel': 'TextEdit', 'height_evidencedate': 'DateTime', 'height_updatedate': 'DateTime', 'roofmaterial_primarymaterial': 'TextEdit', 'roofmaterial_solarpanelpresence': 'TextEdit', 'roofmaterial_greenroofpresence': 'TextEdit', 'roofmaterial_confidenceindicator': 'TextEdit', 'roofmaterial_evidencedate': 'DateTime', 'roofmaterial_updatedate': 'DateTime', 'roofmaterial_capturemethod': 'TextEdit', 'roofshapeaspect_shape': 'TextEdit', 'roofshapeaspect_areapitched_m2': 'TextEdit', 'roofshapeaspect_areaflat_m2': 'TextEdit', 'roofshapeaspect_areafacingnorth_m2': 'TextEdit', 'roofshapeaspect_areafacingnortheast_m2': 'TextEdit', 'roofshapeaspect_areafacingeast_m2': 'TextEdit', 'roofshapeaspect_areafacingsoutheast_m2': 'TextEdit', 'roofshapeaspect_areafacingsouth_m2': 'TextEdit', 'roofshapeaspect_areafacingsouthwest_m2': 'TextEdit', 'roofshapeaspect_areafacingwest_m2': 'TextEdit', 'roofshapeaspect_areafacingnorthwest_m2': 'TextEdit', 'roofshapeaspect_areaindeterminable_m2': 'TextEdit', 'roofshapeaspect_areatotal_m2': 'TextEdit', 'roofshapeaspect_confidenceindicator': 'TextEdit', 'roofshapeaspect_evidencedate': 'DateTime', 'roofshapeaspect_updatedate': 'DateTime', 'roofshapeaspect_capturemethod': 'TextEdit', 'layerObject': 'Hidden', 'idO': 'Hidden'});
lyr_NMOAs386387388.set('fieldImages', {'FID': 'TextEdit', 'OA21CD': 'TextEdit', 'LSOA21CD': 'TextEdit', 'LSOA21NM': 'TextEdit', 'LSOA21NMW': 'TextEdit', 'BNG_E': 'Range', 'BNG_N': 'Range', 'LAT': 'TextEdit', 'LONG': 'TextEdit', 'GlobalID': 'TextEdit', 'layerObject': 'Hidden', 'idO': 'Hidden'});
lyr_NMBuildings.set('fieldLabels', {'gml_id': 'no label', 'fid': 'no label', 'osid': 'no label', 'versiondate': 'no label', 'versionavailablefromdate': 'no label', 'versionavailabletodate': 'no label', 'changetype': 'no label', 'geometry_area_m2': 'no label', 'geometry_updatedate': 'no label', 'theme': 'no label', 'description': 'no label', 'description_updatedate': 'no label', 'physicalstate': 'no label', 'physicalstate_updatedate': 'no label', 'buildingpartcount': 'no label', 'isinsite': 'no label', 'primarysiteid': 'no label', 'containingsitecount': 'no label', 'mainbuildingid': 'no label', 'mainbuildingid_ismainbuilding': 'no label', 'mainbuildingid_updatedate': 'no label', 'buildinguse': 'no label', 'buildinguse_oslandusetiera': 'no label', 'buildinguse_addresscount_total': 'no label', 'buildinguse_addresscount_residential': 'no label', 'buildinguse_addresscount_commercial': 'no label', 'buildinguse_addresscount_other': 'no label', 'buildinguse_updatedate': 'no label', 'connectivity': 'no label', 'connectivity_count': 'no label', 'connectivity_updatedate': 'no label', 'constructionmaterial': 'no label', 'constructionmaterial_evidencedate': 'no label', 'constructionmaterial_updatedate': 'no label', 'constructionmaterial_source': 'no label', 'constructionmaterial_capturemethod': 'no label', 'constructionmaterial_thirdpartyprovenance': 'no label', 'buildingage_period': 'no label', 'buildingage_year': 'no label', 'buildingage_evidencedate': 'no label', 'buildingage_updatedate': 'no label', 'buildingage_source': 'no label', 'buildingage_capturemethod': 'no label', 'buildingage_thirdpartyprovenance': 'no label', 'basementpresence': 'no label', 'basementpresence_selfcontained': 'no label', 'basementpresence_evidencedate': 'no label', 'basementpresence_updatedate': 'no label', 'basementpresence_source': 'no label', 'basementpresence_capturemethod': 'no label', 'basementpresence_thirdpartyprovenance': 'no label', 'numberoffloors': 'no label', 'numberoffloors_evidencedate': 'no label', 'numberoffloors_updatedate': 'no label', 'numberoffloors_source': 'no label', 'numberoffloors_capturemethod': 'no label', 'height_absolutemin_m': 'no label', 'height_absoluteroofbase_m': 'no label', 'height_absolutemax_m': 'no label', 'height_relativeroofbase_m': 'no label', 'height_relativemax_m': 'no label', 'height_confidencelevel': 'no label', 'height_evidencedate': 'no label', 'height_updatedate': 'no label', 'roofmaterial_primarymaterial': 'no label', 'roofmaterial_solarpanelpresence': 'no label', 'roofmaterial_greenroofpresence': 'no label', 'roofmaterial_confidenceindicator': 'no label', 'roofmaterial_evidencedate': 'no label', 'roofmaterial_updatedate': 'no label', 'roofmaterial_capturemethod': 'no label', 'roofshapeaspect_shape': 'no label', 'roofshapeaspect_areapitched_m2': 'no label', 'roofshapeaspect_areaflat_m2': 'no label', 'roofshapeaspect_areafacingnorth_m2': 'no label', 'roofshapeaspect_areafacingnortheast_m2': 'no label', 'roofshapeaspect_areafacingeast_m2': 'no label', 'roofshapeaspect_areafacingsoutheast_m2': 'no label', 'roofshapeaspect_areafacingsouth_m2': 'no label', 'roofshapeaspect_areafacingsouthwest_m2': 'no label', 'roofshapeaspect_areafacingwest_m2': 'no label', 'roofshapeaspect_areafacingnorthwest_m2': 'no label', 'roofshapeaspect_areaindeterminable_m2': 'no label', 'roofshapeaspect_areatotal_m2': 'no label', 'roofshapeaspect_confidenceindicator': 'no label', 'roofshapeaspect_evidencedate': 'no label', 'roofshapeaspect_updatedate': 'no label', 'roofshapeaspect_capturemethod': 'no label', });
lyr_NMOAs386387388.set('fieldLabels', {'FID': 'no label', 'OA21CD': 'no label', 'LSOA21CD': 'no label', 'LSOA21NM': 'no label', 'LSOA21NMW': 'no label', 'BNG_E': 'no label', 'BNG_N': 'no label', 'LAT': 'no label', 'LONG': 'no label', 'GlobalID': 'no label', });
lyr_NMOAs386387388.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});