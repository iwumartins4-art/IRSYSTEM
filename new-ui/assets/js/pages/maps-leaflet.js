/* maps-leaflet.js — auto-extracted from inline <script> blocks of maps-leaflet.html */
document.addEventListener('DOMContentLoaded', () => {
  if (typeof L !== 'undefined') {
    const map = L.map('leafletMap').setView([37.7749, -122.4194], 12);
    L.tileLayer('../../../%7bs%7d.tile.openstreetmap.org/%7bz%7d/%7bx%7d/%7by%7d.png', { attribution: '© OpenStreetMap' }).addTo(map);
    L.marker([37.7749, -122.4194]).addTo(map).bindPopup('Nyvora HQ').openPopup();
  }
});
