import { MapContainer, TileLayer, Marker, Circle, Polyline } from "react-leaflet";
import L from "leaflet";

// Fix marker icon issue
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

export default function MapView({ vehiclePosition, geoFences, routeCoordinates }) {
  return (
    <div className="map-container">
      <MapContainer
        center={[12.9200, 77.6400]}
        zoom={11}
        style={{ height: "100%", width: "100%" }}
      >
        <TileLayer
          attribution='© OpenStreetMap contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {/* REAL ROUTE FROM API */}
        {routeCoordinates.length > 0 && (
          <Polyline
            positions={routeCoordinates.map((p) => [p.lat, p.lng])}
            color="red"
          />
        )}

        {/* GEO CIRCLES */}
        {geoFences.map((zone, index) => (
          <Circle
            key={index}
            center={[zone.lat, zone.lng]}
            radius={zone.radius * 1000}
            pathOptions={{ color: "blue", fillOpacity: 0.2 }}
          />
        ))}

        {/* MOVING VEHICLE */}
        {vehiclePosition && (
          <Marker position={[vehiclePosition.lat, vehiclePosition.lng]} />
        )}
      </MapContainer>
    </div>
  );
}