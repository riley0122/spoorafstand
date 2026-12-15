export function showStationData() {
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
}

export function showTrackData() {
    new GeoJSON(trackData.features, {
        style: { color: '#000', opacity: 0.25, weight: 10, lineCap: 'round', lineJoin: 'round' }
    }).addTo(map);
}
