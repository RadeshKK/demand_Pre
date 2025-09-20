let map;

function initMap() {
    const bangalore = [12.9716, 77.5946];
    map = L.map('map').setView(bangalore, 12);
    
    // Make map globally accessible
    window.map = map;

    // Add OpenStreetMap tile layer
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(map);

    // Enable Real-Time Traffic Layer (placeholder for OpenStreetMap)
    // Note: OpenStreetMap doesn't have built-in traffic data
    // This would require integration with a separate traffic data provider

    // Load BBMP Wards GeoJSON (if available)
    // Note: This would need to be converted to work with Leaflet
    // map.data.loadGeoJson("BBMP.geojson");

    // Metro stations are no longer loaded by default
    // They can be toggled on/off using the "Load All Markers" button
}

// Toggle Traffic Layer ON/OFF (placeholder for OpenStreetMap)
function toggleTraffic() {
    // For OpenStreetMap, traffic data is not available
    // This would require integration with a separate traffic data provider
    alert("Traffic data is not available with OpenStreetMap. This feature would require a separate traffic data provider.");
}

// Auto-refresh function (placeholder)
function refreshTraffic() {
    // This would refresh traffic data if available
    console.log("Traffic refresh not available with OpenStreetMap");
}

// Ensure initMap is available globally
window.initMap = initMap;
window.toggleTraffic = toggleTraffic;

// Initialize map when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initMap();
});
