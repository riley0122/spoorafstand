import "leaflet/dist/leaflet.css";

import L from "leaflet";
import { GeoJSON, CircleMarker } from "leaflet";

const map = L.map("map").setView([52.08973840060877, 5.109234851048291], 7);

L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
  attribution: "&copy; OpenStreetMap contributors",
  minZoom: 7
}).addTo(map);

import stationData from "/public/data/stations.geojson" with { type: 'json' }

const geojsonMarkerOptions = {
	radius: 8,
	fillColor: "#6f009e",
	color: "#000",
	weight: 1,
	opacity: 1,
	fillOpacity: 0.4
};

new GeoJSON(stationData, {
	pointToLayer(feature, latlng) {
		return new CircleMarker(latlng, geojsonMarkerOptions);
	}
}).addTo(map);

import trackData from "/public/data/trace.geojson" with { type: 'json' }

console.log(trackData);

new GeoJSON(trackData.features[0], {
    style: { color: '#000', opacity: 0.25, weight: 10, lineCap: 'round', lineJoin: 'round' }
}).addTo(map);
