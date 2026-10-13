/*******************************************************************************
 CODE4NATURE | NATURE-BASED CLIMATE RESILIENCE (NBCR)
 Urban Flood Resilience Dashboard | Hyderabad, India

 Features:
 1. Nature-inspired dashboard styling
 2. AHP hazard, vulnerability, and feasibility weights
 3. Macro-component weights
 4. Weight validation and normalization controls
 5. Min-max normalized NBCR index
 6. Map layers, legend, and Google Drive exports
 7. Direct GeoTIFF downloads for all 4 layers

 IMPORTANT:
 - Check that all asset paths exist and are accessible.
 - Exports are created in the Tasks tab and can be started manually.
*******************************************************************************/


// ============================================================================
// 1. STUDY AREA AND MAP
// ============================================================================

// Use the 12Km buffer asset directly as the Area of Interest
var aoi = ee.FeatureCollection('projects/code4nature/assets/Hyderabad_Buffer_12Km').geometry();

Map.centerObject(aoi, 12);
Map.setOptions('HYBRID');


// ============================================================================
// 2. DESIGN THEME
// ============================================================================

var theme = {
  forest: '#163A32',
  green: '#2E6B50',
  teal: '#2A7F75',
  lightGreen: '#E7F0E8',
  ivory: '#F6F5EF',
  white: '#FFFFFF',
  text: '#253B35',
  muted: '#718078',
  border: '#DCE4DC',
  success: '#277A4B',
  danger: '#B93838',
  amber: '#D99A35'
};


// ============================================================================
// 3. AHP DEFAULT WEIGHTS
// ============================================================================

// Macro component weights

var macroWeights = {
  'AHP1_Hazard': 0.45,
  'AHP2_Vulnerability': 0.30,
  'AHP3_Feasibility': 0.25
};


// AHP 1: Hazard

var ahp1_config = {
  'HZD_PRC_Depth': 0.126278,
  'HZD_ROF_Direct': 0.177099,
  'HZD_FLA_Log': 0.150768,
  'HZD_FLD_Dist': 0.150768,
  'HZD_WBD_Dist': 0.067221,
  'HZD_MSI_Depth': 0.177099,
  'HZD_TWI': 0.150768
};


// AHP 2: Vulnerability

var ahp2_config = {
  'VUL_POP_Den': 0.167109,
  'VUL_SLM_Dist': 0.167109,
  'VUL_PHC_Dist': 0.055682,
  'VUL_HSP_Dist': 0.078908,
  'VUL_SCH_Dist': 0.055682,
  'VUL_ROD_Dist': 0.099110,
  'VUL_RLW_Dist': 0.047737,
  'VUL_PCI': 0.055682,
  'VUL_GDP': 0.055682,
  'VUL_LST': 0.118186,
  'VUL_RDRLWY_KDE': 0.099110
};


// AHP 3: Feasibility

var ahp3_config = {
  'FSB_OPS_Dist': 0.147379,
  'FSB_PRK_Dist': 0.117076,
  'FSB_DRN_Dist': 0.182564,
  'FSB_PRV_Mask': 0.206373,
  'FSB_SLP_Flt': 0.164045,
  'FSB_HSG': 0.182564
};


// ============================================================================
// 4. USER INTERFACE
// ============================================================================

var mainPanel = ui.Panel({
  layout: ui.Panel.Layout.flow('vertical'),
  style: {
    width: '400px', // Increased width slightly to fit the larger fonts
    padding: '16px',
    backgroundColor: theme.ivory
  }
});

ui.root.insert(0, mainPanel);


// ---------------------------------------------------------------------------
// Header
// ---------------------------------------------------------------------------

var headerPanel = ui.Panel({
  layout: ui.Panel.Layout.flow('vertical'),
  style: {
    backgroundColor: theme.forest,
    padding: '16px',
    margin: '0 0 14px 0'
  }
});

headerPanel.add(ui.Label('CODE4NATURE', {
  fontSize: '13px',
  fontWeight: 'bold',
  color: '#A9D9BD',
  backgroundColor: theme.forest,
  margin: '0 0 8px 0'
}));

headerPanel.add(ui.Label(
  'Nature-Based Climate',
  {
    fontSize: '22px',
    fontWeight: 'bold',
    color: theme.white,
    backgroundColor: theme.forest,
    margin: '0 0 2px 0'
  }
));

headerPanel.add(ui.Label(
  'Resilience Dashboard',
  {
    fontSize: '20px',
    color: '#D8E9DF',
    backgroundColor: theme.forest,
    margin: '0 0 12px 0'
  }
));

headerPanel.add(ui.Label(
  'URBAN FLOOD RESILIENCE | HYDERABAD',
  {
    fontSize: '11px',
    color: '#C2D7CB',
    backgroundColor: theme.forest,
    margin: '0'
  }
));

mainPanel.add(headerPanel);


// ---------------------------------------------------------------------------
// Introduction
// ---------------------------------------------------------------------------

mainPanel.add(ui.Label('Analysis controls', {
  fontSize: '18px',
  fontWeight: 'bold',
  color: theme.forest,
  backgroundColor: theme.ivory,
  margin: '4px 0 5px 0'
}));

mainPanel.add(ui.Label(
  'Adjust the relative importance of hazard, vulnerability, and feasibility ' +
  'criteria to explore alternative resilience scenarios.',
  {
    fontSize: '14px',
    color: theme.muted,
    backgroundColor: theme.ivory,
    whiteSpace: 'normal',
    margin: '0 0 12px 0'
  }
));


// ---------------------------------------------------------------------------
// Weight summaries
// ---------------------------------------------------------------------------

var summaryPanel = ui.Panel({
  layout: ui.Panel.Layout.flow('horizontal'),
  style: {
    backgroundColor: theme.ivory,
    stretch: 'horizontal',
    margin: '0 0 14px 0'
  }
});

function createSummaryCard(title, value, background) {
  var card = ui.Panel({
    layout: ui.Panel.Layout.flow('vertical'),
    style: {
      backgroundColor: background,
      padding: '10px',
      margin: '0 5px 0 0',
      stretch: 'horizontal'
    }
  });

  card.add(ui.Label(title, {
    fontSize: '12px',
    color: theme.muted,
    backgroundColor: background,
    margin: '0 0 5px 0'
  }));

  var valueLabel = ui.Label(value, {
    fontSize: '22px',
    fontWeight: 'bold',
    color: theme.forest,
    backgroundColor: background,
    margin: '0'
  });

  card.add(valueLabel);

  return {
    panel: card,
    label: valueLabel
  };
}

var hazardSummary = createSummaryCard(
  'HAZARD',
  '45%',
  theme.white
);

var vulnerabilitySummary = createSummaryCard(
  'VULNERABILITY',
  '30%',
  theme.white
);

var feasibilitySummary = createSummaryCard(
  'FEASIBILITY',
  '25%',
  theme.white
);

summaryPanel.add(hazardSummary.panel);
summaryPanel.add(vulnerabilitySummary.panel);
summaryPanel.add(feasibilitySummary.panel);

mainPanel.add(summaryPanel);


// ============================================================================
// 5. WEIGHT SLIDERS AND CATEGORY PANELS
// ============================================================================

var sliders = {};
var validationLabels = {};
var runButtons = [];

var categoryConfigs = [
  {
    title: '01  Hazard assessment',
    config: ahp1_config,
    prefix: 'HZD'
  },
  {
    title: '02  Vulnerability assessment',
    config: ahp2_config,
    prefix: 'VUL'
  },
  {
    title: '03  Feasibility assessment',
    config: ahp3_config,
    prefix: 'FSB'
  },
  {
    title: '04  Macro component weights',
    config: macroWeights,
    prefix: 'MACRO'
  }
];


// Make technical names easier to read.

function prettyName(key) {
  var names = {
    'HZD_PRC_Depth': 'Precipitation Flood depth',
    'HZD_ROF_Direct': 'SCS_Runoff',
    'HZD_FLA_Log': 'Flood Accumulation Log',
    'HZD_FLD_Dist': 'Historical Flood Location distance',
    'HZD_WBD_Dist': 'Water body distance',
    'HZD_MSI_Depth': 'Depth along Musi River',
    'HZD_TWI': 'Topographic wetness index',

    'VUL_POP_Den': 'Population density',
    'VUL_SLM_Dist': 'Slum distance',
    'VUL_PHC_Dist': 'Primary health centre distance',
    'VUL_HSP_Dist': 'Hospital distance',
    'VUL_SCH_Dist': 'School distance',
    'VUL_ROD_Dist': 'Road distance',
    'VUL_RLW_Dist': 'Railway distance',
    'VUL_PCI': 'Per Capita Income index',
    'VUL_GDP': 'GDP indicator',
    'VUL_LST': 'Land surface temperature',
    'VUL_RDRLWY_KDE': 'Road and railway density',

    'FSB_OPS_Dist': 'Open space distance',
    'FSB_PRK_Dist': 'Park distance',
    'FSB_DRN_Dist': 'Drainage distance',
    'FSB_PRV_Mask': 'Pervious land mask',
    'FSB_SLP_Flt': 'Suitable slope Less than 5 Degrees',
    'FSB_HSG': 'Hydrologic soil group',

    'AHP1_Hazard': 'Hazard',
    'AHP2_Vulnerability': 'Vulnerability',
    'AHP3_Feasibility': 'Feasibility'
  };

  return names[key] || key.replace(/_/g, ' ');
}


// Create a category panel.

function buildCategoryPanel(title, configObj, prefix) {

  var catPanel = ui.Panel({
    layout: ui.Panel.Layout.flow('vertical'),
    style: {
      backgroundColor: theme.white,
      border: '1px solid ' + theme.border,
      padding: '12px',
      margin: '0 0 12px 0',
      stretch: 'horizontal'
    }
  });

  catPanel.add(ui.Label(title, {
    fontSize: '16px',
    fontWeight: 'bold',
    color: theme.forest,
    backgroundColor: theme.white,
    margin: '0 0 8px 0'
  }));

  var statusLabel = ui.Label('Checking weights...', {
    fontSize: '13px',
    fontWeight: 'bold',
    color: theme.muted,
    backgroundColor: theme.white,
    margin: '0 0 10px 0'
  });

  validationLabels[prefix] = statusLabel;
  catPanel.add(statusLabel);

  Object.keys(configObj).forEach(function(key) {

    var initialWeight = configObj[key];

    var weightLabel = ui.Label(
      prettyName(key) + '  |  ' + initialWeight.toFixed(3),
      {
        fontSize: '13px',
        color: theme.text,
        backgroundColor: theme.white,
        margin: '5px 0 2px 0',
        whiteSpace: 'normal'
      }
    );

    var slider = ui.Slider({
      min: 0,
      max: 1,
      value: initialWeight,
      step: 0.001,
      style: {
        stretch: 'horizontal',
        margin: '0 0 5px 0'
      }
    });

    var sliderId = prefix + '_' + key;

    sliders[sliderId] = slider;

    slider.onChange(function() {
      weightLabel.setValue(
        prettyName(key) + '  |  ' +
        slider.getValue().toFixed(3)
      );

      validateWeights();
    });

    catPanel.add(weightLabel);
    catPanel.add(slider);
  });

  // Normalize the selected weights in this category.
  var normalizeButton = ui.Button({
    label: 'Normalize section weights',
    style: {
      stretch: 'horizontal',
      color: theme.forest,
      fontSize: '13px',
      margin: '8px 0 0 0'
    }
  });

  normalizeButton.onClick(function() {
    normalizeCategory(prefix, Object.keys(configObj));
  });

  catPanel.add(normalizeButton);

  return catPanel;
}


// Add all four sections.

categoryConfigs.forEach(function(category) {
  mainPanel.add(
    buildCategoryPanel(
      category.title,
      category.config,
      category.prefix
    )
  );
});


// ============================================================================
// 6. WEIGHT VALIDATION AND NORMALIZATION
// ============================================================================

function normalizeCategory(prefix, keys) {

  var values = [];
  var total = 0;

  keys.forEach(function(key) {
    var value = sliders[prefix + '_' + key].getValue();

    values.push(value);
    total += value;
  });

  // If all weights are zero, assign equal weights.

  if (total === 0) {
    values = keys.map(function() {
      return 1 / keys.length;
    });
  } else {
    values = values.map(function(value) {
      return value / total;
    });
  }

  // Round to three decimals and assign the rounding remainder
  // to the final criterion so the sum is exactly 1.000.

  var roundedValues = [];
  var runningTotal = 0;

  for (var i = 0; i < values.length; i++) {

    if (i === values.length - 1) {
      roundedValues.push(
        Math.round((1 - runningTotal) * 1000) / 1000
      );
    } else {
      var rounded = Math.round(values[i] * 1000) / 1000;
      roundedValues.push(rounded);
      runningTotal += rounded;
    }
  }

  keys.forEach(function(key, i) {
    sliders[prefix + '_' + key].setValue(roundedValues[i], false);
  });

  validateWeights();
}


// Validate all sections.

function validateWeights() {

  var allValid = true;

  categoryConfigs.forEach(function(category) {

    var sum = 0;

    Object.keys(category.config).forEach(function(key) {
      sum += sliders[category.prefix + '_' + key].getValue();
    });

    var valid = Math.abs(sum - 1.0) < 0.001;

    if (valid) {

      validationLabels[category.prefix].setValue(
        'SUM: ' + sum.toFixed(3) + '  |  VALID'
      );

      validationLabels[category.prefix].style().set({
        color: theme.success
      });

    } else {

      validationLabels[category.prefix].setValue(
        'SUM: ' + sum.toFixed(3) + '  |  MUST EQUAL 1.000'
      );

      validationLabels[category.prefix].style().set({
        color: theme.danger
      });

      allValid = false;
    }
  });

  // Update the macro weight summary cards.

  hazardSummary.label.setValue(
    Math.round(sliders[
      'MACRO_AHP1_Hazard'
    ].getValue() * 100) + '%'
  );

  vulnerabilitySummary.label.setValue(
    Math.round(sliders[
      'MACRO_AHP2_Vulnerability'
    ].getValue() * 100) + '%'
  );

  feasibilitySummary.label.setValue(
    Math.round(sliders[
      'MACRO_AHP3_Feasibility'
    ].getValue() * 100) + '%'
  );

  runButtons.forEach(function(button) {
    button.setDisabled(!allValid);
  });

  return allValid;
}


// ============================================================================
// 7. MAP LEGEND
// ============================================================================

var legendPanel = ui.Panel({
  layout: ui.Panel.Layout.flow('vertical'),
  style: {
    backgroundColor: theme.white,
    border: '1px solid ' + theme.border,
    padding: '12px',
    margin: '0 0 12px 0',
    stretch: 'horizontal'
  }
});

legendPanel.add(ui.Label('Map interpretation', {
  fontSize: '16px',
  fontWeight: 'bold',
  color: theme.forest,
  backgroundColor: theme.white,
  margin: '0 0 8px 0'
}));

legendPanel.add(ui.Label(
  'Relative index values from 0 to 1',
  {
    fontSize: '13px',
    color: theme.muted,
    backgroundColor: theme.white,
    margin: '0 0 8px 0'
  }
));

var legendLabels = [
  '0.00  |  Low',
  '0.25  |  Lower-moderate',
  '0.50  |  Moderate',
  '0.75  |  Higher-moderate',
  '1.00  |  High'
];

// Inverted Palette (Green to Red) for Hazard, Vulnerability, and Index
var dangerPalette = [
  '#1a9641', // Green
  '#a6d96a',
  '#ffffbf',
  '#fdae61',
  '#d7191c'  // Red
];

// Standard Palette (Red to Green) for Feasibility
var feasibilityPalette = [
  '#d7191c', // Red
  '#fdae61',
  '#ffffbf',
  '#a6d96a',
  '#1a9641'  // Green
];

function addLegendRamp(title, palette) {
  legendPanel.add(ui.Label(title, {
    fontSize: '13px',
    fontWeight: 'bold',
    color: theme.text,
    backgroundColor: theme.white,
    margin: '12px 0 4px 0'
  }));

  palette.forEach(function(color, index) {
    var row = ui.Panel({
      layout: ui.Panel.Layout.flow('horizontal'),
      style: {
        backgroundColor: theme.white,
        margin: '2px 0',
        stretch: 'horizontal'
      }
    });

    var swatch = ui.Label('', {
      backgroundColor: color,
      padding: '8px',
      margin: '0 8px 0 0'
    });

    var label = ui.Label(legendLabels[index], {
      fontSize: '13px',
      color: theme.text,
      backgroundColor: theme.white,
      margin: '3px 0'
    });

    row.add(swatch);
    row.add(label);
    legendPanel.add(row);
  });
}

// Add both legends to the panel
addLegendRamp('Hazard, Vulnerability & NBCR Index', dangerPalette);
addLegendRamp('Feasibility', feasibilityPalette);

mainPanel.add(legendPanel);


// ============================================================================
// 8. ANALYSIS STATUS AND MAIN BUTTONS
// ============================================================================

var statusPanel = ui.Panel({
  layout: ui.Panel.Layout.flow('vertical'),
  style: {
    backgroundColor: theme.lightGreen,
    padding: '10px',
    margin: '0 0 10px 0',
    stretch: 'horizontal'
  }
});

var statusLabel = ui.Label(
  'Ready. Validate the weights and run the analysis.',
  {
    fontSize: '13px',
    color: theme.forest,
    backgroundColor: theme.lightGreen,
    whiteSpace: 'normal',
    margin: '0'
  }
);

statusPanel.add(statusLabel);
mainPanel.add(statusPanel);


var runButton = ui.Button({
  label: 'RUN ANALYSIS',
  style: {
    stretch: 'horizontal',
    color: theme.green, 
    fontWeight: 'bold',
    fontSize: '16px',
    padding: '12px',
    margin: '0 0 8px 0'
  }
});

runButtons.push(runButton);
mainPanel.add(runButton);


// Download container (hidden until analysis completes)
var downloadContainer = ui.Panel({
  layout: ui.Panel.Layout.flow('vertical'),
  style: {
    backgroundColor: theme.ivory,
    margin: '0',
    shown: false
  }
});

var downloadBtn = ui.Button({
  label: 'Generate Download Links',
  style: {
    stretch: 'horizontal',
    color: theme.teal,
    fontSize: '14px',
    margin: '4px 0 0 0'
  }
});

var exportStatusLabel = ui.Label({
  value: 'Generates direct URLs to save all layer indices.',
  style: {
    fontSize: '13px',
    color: theme.muted,
    backgroundColor: theme.ivory,
    whiteSpace: 'normal',
    margin: '2px 0 8px 0'
  }
});

// A panel specifically to hold the dynamically generated download URLs
var linksPanel = ui.Panel({
  layout: ui.Panel.Layout.flow('vertical'),
  style: {
    backgroundColor: theme.ivory,
    margin: '0'
  }
});

downloadContainer.add(downloadBtn);
downloadContainer.add(exportStatusLabel);
downloadContainer.add(linksPanel);
mainPanel.add(downloadContainer);


// ============================================================================
// 9. COMPUTATION AND NORMALIZATION ENGINE
// ============================================================================

function runAnalysis() {

  if (!validateWeights()) {
    statusLabel.setValue(
      'Please normalize each section before running the analysis.'
    );
    return;
  }

  runButton.setDisabled(true);
  runButton.setLabel('PREPARING ANALYSIS...');
  
  // Hide the download panel and clear out old links when re-running
  downloadContainer.style().set('shown', false);
  linksPanel.clear();
  exportStatusLabel.setValue('Generates direct URLs to save all layer indices.');
  exportStatusLabel.style().set('color', theme.muted);

  statusLabel.setValue(
    'Building the hazard, vulnerability, feasibility, and NBCR layers...'
  );

  try {

    // Construct a hard mask that perfectly aligns with the 12km AOI boundary
    // to strictly prevent the map calculation from escaping and rendering red.
    var masterMask = ee.Image.constant(1).clip(aoi).mask();


    // ---------------------------------------------------------
    // Weighted sub-criteria composite
    // ---------------------------------------------------------

    function computeDimension(configObj, prefix, folder) {

      var composite = ee.Image.constant(0);

      Object.keys(configObj).forEach(function(key) {

        var weight = sliders[prefix + '_' + key].getValue();

        // Preserve the original image mask but clip perfectly to the 12km AOI.
        var img = ee.Image(
          'projects/code4nature/assets/' + folder + '/' + key
        ).clip(aoi);

        composite = composite.add(img.multiply(weight));
      });

      return composite;
    }


    var ahp1_raw = computeDimension(
      ahp1_config,
      'HZD',
      'AHP1_HZD'
    ).updateMask(masterMask);


    var ahp2_raw = computeDimension(
      ahp2_config,
      'VUL',
      'AHP2_VUL'
    ).updateMask(masterMask);


    var ahp3_raw = computeDimension(
      ahp3_config,
      'FSB',
      'AHP3_FSB'
    ).updateMask(masterMask);


    // ---------------------------------------------------------
    // Min-max normalization
    // ---------------------------------------------------------

    function normalizeLayer(img, name) {

      var imgRenamed = img.rename('val');

      var stats = imgRenamed.reduceRegion({
        reducer: ee.Reducer.minMax(),
        geometry: aoi,
        scale: 100,
        maxPixels: 1e9,
        bestEffort: true
      });

      var minVal = ee.Number(stats.get('val_min'));
      var maxVal = ee.Number(stats.get('val_max'));

      var minImg = ee.Image.constant(minVal);
      var maxImg = ee.Image.constant(maxVal);

      var rangeImg = maxImg.subtract(minImg);

      // Prevent division by zero for a constant image.
      rangeImg = rangeImg.where(rangeImg.eq(0), 1);

      return imgRenamed
        .subtract(minImg)
        .divide(rangeImg)
        .rename(name)
        .updateMask(img.mask());
    }


    var ahp1 = normalizeLayer(ahp1_raw, 'AHP1');
    var ahp2 = normalizeLayer(ahp2_raw, 'AHP2');
    var ahp3 = normalizeLayer(ahp3_raw, 'AHP3');


    // ---------------------------------------------------------
    // Combine the three macro components
    // ---------------------------------------------------------

    var w1 = sliders['MACRO_AHP1_Hazard'].getValue();
    var w2 = sliders['MACRO_AHP2_Vulnerability'].getValue();
    var w3 = sliders['MACRO_AHP3_Feasibility'].getValue();

    var nbcr_raw = ahp1.multiply(w1)
      .add(ahp2.multiply(w2))
      .add(ahp3.multiply(w3))
      .rename('NBCR_raw');


    var nbcr_norm = normalizeLayer(nbcr_raw, 'NBCR');


    // ---------------------------------------------------------
    // Display results
    // ---------------------------------------------------------

    Map.layers().reset();

    var dangerPalette = [
      '#1a9641',
      '#a6d96a',
      '#ffffbf',
      '#fdae61',
      '#d7191c'
    ];

    var feasibilityPalette = [
      '#d7191c',
      '#fdae61',
      '#ffffbf',
      '#a6d96a',
      '#1a9641'
    ];

    Map.addLayer(
      ahp1,
      {min: 0, max: 1, palette: dangerPalette},
      '01 | Hazard index',
      false
    );

    Map.addLayer(
      ahp2,
      {min: 0, max: 1, palette: dangerPalette},
      '02 | Vulnerability index',
      false
    );

    Map.addLayer(
      ahp3,
      {min: 0, max: 1, palette: feasibilityPalette},
      '03 | Feasibility index',
      false
    );

    Map.addLayer(
      nbcr_norm,
      {min: 0, max: 1, palette: dangerPalette},
      '04 | NBCR composite index',
      true
    );


    // ---------------------------------------------------------
    // Google Drive exports
    // ---------------------------------------------------------

    Export.image.toDrive({
      image: ahp1,
      description: 'AHP1_Hazard_Map',
      folder: 'CODE4NATURE_NBCR',
      fileNamePrefix: 'AHP1_Hazard_Map',
      scale: 30,
      region: aoi,
      maxPixels: 1e13
    });

    Export.image.toDrive({
      image: ahp2,
      description: 'AHP2_Vulnerability_Map',
      folder: 'CODE4NATURE_NBCR',
      fileNamePrefix: 'AHP2_Vulnerability_Map',
      scale: 30,
      region: aoi,
      maxPixels: 1e13
    });

    Export.image.toDrive({
      image: ahp3,
      description: 'AHP3_Feasibility_Map',
      folder: 'CODE4NATURE_NBCR',
      fileNamePrefix: 'AHP3_Feasibility_Map',
      scale: 30,
      region: aoi,
      maxPixels: 1e13
    });

    Export.image.toDrive({
      image: nbcr_norm,
      description: 'NBCRPI_Master_Index',
      folder: 'CODE4NATURE_NBCR',
      fileNamePrefix: 'NBCRPI_Master_Index',
      scale: 30,
      region: aoi,
      maxPixels: 1e13
    });


    // ---------------------------------------------------------
    // Direct Download Configuration
    // ---------------------------------------------------------
    
    // Reveal the download container now that layers are calculated
    downloadContainer.style().set('shown', true);
    
    // Wire up the button using the computed variables
    downloadBtn.onClick(function() {
      exportStatusLabel.setValue('Generating URLs... (this may take a moment)');
      exportStatusLabel.style().set('color', theme.muted);
      linksPanel.clear(); // Clear out existing links if button is clicked multiple times
      
      var exportConfigs = [
        { img: ahp1, name: 'AHP1_Hazard_Map' },
        { img: ahp2, name: 'AHP2_Vulnerability_Map' },
        { img: ahp3, name: 'AHP3_Feasibility_Map' },
        { img: nbcr_norm, name: 'NBCRPI_Master_Index' }
      ];

      exportConfigs.forEach(function(config) {
        try {
          var url = config.img.getDownloadURL({
            name: config.name,
            scale: 30, // Note: if you hit file size limits during download, increase to 50 or 100
            region: aoi,
            format: 'GEO_TIFF'
          });
          
          var linkLabel = ui.Label({
            value: '✅ Download ' + config.name,
            targetUrl: url,
            style: {
              fontSize: '13px',
              color: theme.success,
              backgroundColor: theme.ivory,
              margin: '2px 0 4px 0'
            }
          });
          linksPanel.add(linkLabel);
          
        } catch (e) {
          var errorLabel = ui.Label({
            value: '❌ Error generating link for ' + config.name + '. (File may be too large. Use Tasks tab).',
            style: {
              fontSize: '13px',
              color: theme.danger,
              backgroundColor: theme.ivory,
              margin: '2px 0 4px 0'
            }
          });
          linksPanel.add(errorLabel);
        }
      });
      
      exportStatusLabel.setValue('Download links generated successfully.');
      exportStatusLabel.style().set('color', theme.success);
    });

    statusLabel.setValue(
      'Analysis prepared successfully. Generate direct download links below or run Tasks for Drive exports.'
    );

    runButton.setLabel('ANALYSIS PREPARED');

    print('CODE4NATURE | Analysis prepared.');
    print('Use the direct download links below the main menu, or open the Tasks tab for Drive exports.');

  } catch (error) {

    statusLabel.setValue(
      'Setup error: ' + error.message
    );

    print('NBCR setup error:', error);

  }

  runButton.setDisabled(false);
  runButton.setLabel('RUN ANALYSIS');
}


// ============================================================================
// 10. INITIALIZE THE DASHBOARD
// ============================================================================

runButton.onClick(runAnalysis);

validateWeights();

print('CODE4NATURE NBCR Dashboard initialized.');
print('Adjust the weights, normalize each section, then run the analysis.');