import "leaflet/dist/leaflet.css";

import L from "leaflet";

const map = L.map("map").setView([52.08973840060877, 5.109234851048291], 7);

L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
  attribution: "&copy; OpenStreetMap contributors",
  minZoom: 7
}).addTo(map);
