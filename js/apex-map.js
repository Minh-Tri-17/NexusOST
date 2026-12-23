/* 
  Nexus ERP + HRM - ApexMaps Global Location & Distribution Component Logic
*/

function initApexMap() {
  const container = document.getElementById("map") || document.getElementById("chartApexMap");
  if (!container) return;

  if (typeof ApexMaps === "undefined") {
    console.warn("ApexMaps library is not loaded.");
    return;
  }

  // Clear existing content to prevent duplicate rendering
  container.innerHTML = "";

  // Your data. `joinBy: 'name'` matches each row to a country by its name; any
  // country without a row is drawn in the null colour. A dozen rows here; pass
  // your full dataset the same way.
  const data = [
    { name: "United States of America", value: 63 },
    { name: "Canada", value: 41 },
    { name: "Brazil", value: 72 },
    { name: "Argentina", value: 38 },
    { name: "United Kingdom", value: 84 },
    { name: "France", value: 77 },
    { name: "Germany", value: 69 },
    { name: "Nigeria", value: 55 },
    { name: "Egypt", value: 48 },
    { name: "India", value: 66 },
    { name: "China", value: 71 },
    { name: "Japan", value: 80 },
    { name: "Australia", value: 59 },
    { name: "Russia", value: 44 },
  ];

  const isDark = document.documentElement.getAttribute("data-theme") === "dark";
  const isMulti = document.documentElement.getAttribute("data-palette") === "multi";

  const sphereFill = isMulti
    ? isDark
      ? "#131722"
      : "#f5f7fc"
    : isDark
      ? "#121110"
      : "#f7f5f3";

  const noDataColor = isMulti
    ? isDark
      ? "#252b3b"
      : "#e8edf4"
    : isDark
      ? "#262320"
      : "#ebe5e1";

  const outlineColor = isDark ? (isMulti ? "#131722" : "#121110") : "#ffffff";

  const scaleColors = isMulti
    ? isDark
      ? ["#1e3a5f", "#25548a", "#3b82f6", "#60a5fa", "#93c5fd"]
      : ["#e3eef9", "#aed1e7", "#5ba3d0", "#1c6bb0", "#08306b"]
    : isDark
      ? ["#453730", "#6b4d3f", "#94664d", "#bd8d68", "#dfc09a"]
      : ["#eadbd5", "#d4b3a6", "#b27d69", "#804538", "#4d201d"];

  // Two keys in, a publishable map out: a geometry pack and a joined series are
  // the whole requirement. Everything after `series` is one editorial option.
  const map = new ApexMaps(container, {
    chart: { height: 560 },
    theme: {
      dark: isDark,
      noData: noDataColor,
      outline: outlineColor,
      basemap: noDataColor,
      basemapOutline: outlineColor,
    },
    geo: {
      map: "world/countries@110m",
      // Crop to the inhabited world so the data is not stranded in the top third.
      view: { fit: [-180, -58, 180, 84], padding: 10 },
      // The faintest water plane, so land sits inside a map instead of floating.
      sphere: { show: true, fill: sphereFill, stroke: "transparent" },
    },
    series: [
      {
        name: "Index",
        joinBy: "name",
        data,
        scale: {
          type: "quantile",
          classes: 5,
          palette: scaleColors,
          nullColor: noDataColor,
        },
        stroke: { color: outlineColor, width: 0.6, opacity: 1 },
      },
    ],
    legend: {
      title: "Composite index",
      align: "center",
      style: "palette",
      marker: true,
    },
    dataLabels: {
      enabled: true,
      // Label only the larger features; at world scale, naming all 177 is texture.
      minFeatureArea: 700,
      formatter: ({ name }) => name,
      style: {
        fontSize: 11,
        fontWeight: 600,
        color: isDark ? "#f5f1ec" : "#1f1715",
        halo: true,
        haloWidth: isDark ? 2.2 : 2.6,
        haloColor: isDark ? "#121110" : "#ffffff",
      },
    },
  });

  map.render();
  window.apexGlobalMapInstance = map;
}

// Expose on window object
window.initApexMap = initApexMap;
