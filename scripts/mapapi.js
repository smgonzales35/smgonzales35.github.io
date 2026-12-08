// 1. Choose the location (Manitou Springs, Colorado)
var lat = 38.85944;
var lon = -104.91861;

// 2. Create the map (30 is the starting zoom level)
var map = L.map('map').setView([lat, lon], 30);

// 3. Display the map using Esri street-map tiles
L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}', {
    maxZoom: 19,
    attribution: 'Tiles &copy; Esri'
}).addTo(map);

// 4. Add a marker and a popup
L.marker([lat, lon]).addTo(map)
    .bindPopup('<b>Wildflower Bliss Lodge</b><br>Manitou Springs, Colorado');