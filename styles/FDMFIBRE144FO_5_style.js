var size = 0;
var placement = 'point';

var style_FDMFIBRE144FO_5 = function(feature, resolution){
    var context = {
        feature: feature,
        variables: {}
    };
    
    var labelText = ""; 
    var value = feature.get("");
    var labelFont = "10px, sans-serif";
    var labelFill = "#000000";
    var bufferColor = "";
    var bufferWidth = 0;
    var textAlign = "left";
    var offsetX = 0;
    var offsetY = 0;
    var placement = 'line';
    if ("" !== null) {
        labelText = String("");
    }
    var style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({
            color: 'rgba(247,148,164,1.0)', 
            lineDash: [1, 8], /* Hapa inatengeneza vitone: [urefu wa dot, nafasi kati ya dot na dot] */ 
            lineCap: 'round', /* Hii inavifanya vitone viwe vya mviringo safi */ 
            lineJoin: 'round', 
            width: 4.5 /* Unene ulioboreshwa ili vitone vionekane vizuri */
        }),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];

    return style;
};