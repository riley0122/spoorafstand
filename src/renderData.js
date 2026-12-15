import { GeoJSON, CircleMarker } from "leaflet";
import { $ } from "jQuery";

export function showStationData(stationData, map) {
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
            let marker = new CircleMarker(latlng, geojsonMarkerOptions);
            marker.addEventListener("click", () => {
                const naam = feature.properties.naam;
                $("#selectedButtons").show();
                $("#selectedName").text(`Station ${naam}`);

                $("#SetFrom").off("click");
                $("#SetFrom").click(() => {
                    $("#fromInput").val(naam);
                });

                $("#SetTo").off("click");
                $("#SetTo").click(() => {
                    $("#toInput").val(naam);
                })
            });
            return marker;
        }
    }).addTo(map);
}

export function showTrackData(trackData, map) {
    new GeoJSON(trackData.features, {
        style: { color: '#e26200', opacity: 0.4, weight: 4, lineCap: 'round', lineJoin: 'round' }
    }).addTo(map);
}
