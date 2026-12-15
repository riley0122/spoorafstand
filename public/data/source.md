# Spoorwegen data source

Spoorwegen informatie wordt opgehaald vanaf [pdok](https://service.pdok.nl/prorail/spoorwegen/atom/spoorwegen.xml) als een [gpkg bestand](https://service.pdok.nl/prorail/spoorwegen/atom/downloads/spoorwegen.gpkg). Dit wordt daarna omgezet naar een geojson bestand door middel van [ogr2ogr](https://gdal.org/en/stable/programs/ogr2ogr.html) vanuit de [gdal toolkit](https://gdal.org/en/stable/download.html).

```sh
ogr2ogr -f "GeoJSON" -t_srs EPSG:4326 stations.geojson spoorwegen.gpkg station
ogr2ogr -f "GeoJSON" -t_srs EPSG:4326 trace.geojson spoorwegen.gpkg trace
```