import "leaflet/dist/leaflet.css";

import L from "leaflet";
import { $ } from "jquery";

import stationData from "/public/data/stations.geojson" with { type: 'json' }
import trackData from "/public/data/trace.geojson" with { type: 'json' }

import { showStationData, showTrackData } from "./renderData.js";

const map = L.map("map").setView([52.08973840060877, 5.109234851048291], 7);

L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
  attribution: "&copy; OpenStreetMap contributors",
  minZoom: 7
}).addTo(map);

$("#selectedButtons").hide();
showTrackData(trackData, map);
showStationData(stationData, map);

$("#calculate").click(() => {
    const from = $("#fromInput").val();
    const to = $("#toInput").val();

    if (from === to) {return alert("Distance: 0km");}
});
