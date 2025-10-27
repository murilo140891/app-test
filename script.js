var map = L.map('map').setView([-23.5505, -46.6333], 13);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
}).addTo(map);

map.on('click', function(e) {
  L.marker(e.latlng).addTo(map)
    .bindPopup('Você clicou em: ' + e.latlng.toString())
    .openPopup();
});

function searchLocation() {
  var query = document.getElementById('search-input').value;
  fetch('https://nominatim.openstreetmap.org/search?format=json&q=' + query)
    .then(response => response.json())
    .then(data => {
      if (data.length > 0) {
        var lat = data[0].lat;
        var lon = data[0].lon;
        map.setView([lat, lon], 13);
        L.marker([lat, lon]).addTo(map);
      } else {
        alert('Localização não encontrada.');
      }
    });
}

function getCurrentLocation() {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(function(position) {
      var lat = position.coords.latitude;
      var lon = position.coords.longitude;
      map.setView([lat, lon], 13);
      L.marker([lat, lon]).addTo(map).bindPopup('Sua localização atual').openPopup();
    }, function() {
      alert('Não foi possível obter sua localização.');
    });
  } else {
    alert('Geolocalização não é suportada por este navegador.');
  }
}