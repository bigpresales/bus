const map = L.map('map').setView([44.7722, 17.1910], 13);
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  attribution: '© OpenStreetMap',
}).addTo(map);
L.marker([44.7722, 17.1910]).addTo(map)
  .bindPopup('Centar Banja Luke')
  .openPopup();
