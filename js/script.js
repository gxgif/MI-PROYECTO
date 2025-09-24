/* ===== GOOGLE MAPS ===== */
function initMap() {
  const ubicacion = { lat: -12.055542, lng: -77.038163}; 

  const map = new google.maps.Map(document.getElementById("map"), {
    zoom: 15,
    center: ubicacion,
  });

  const marker = new google.maps.Marker({
    position: ubicacion,
    map: map,
    title: "Nuestra Empresa",
  });

  const infoWindow = new google.maps.InfoWindow({
    content: "<h5>Empresa Tech</h5><p>¡Aquí estamos, visítanos!</p>",
  });

  marker.addListener("click", () => {
    infoWindow.open(map, marker);
  });
}