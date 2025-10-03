import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

const customIcon = new L.Icon({
  iconUrl: "https://cdn-icons-png.flaticon.com/512/854/854878.png",
  iconSize: [30, 30],
});

export default function MapView() {
  const markers = [
    { id: 1, name: "Reykjavik", position: [64.1355, -21.8954] },
    { id: 2, name: "Golden Circle", position: [64.255, -21.129] },
    { id: 3, name: "Blue Lagoon", position: [63.8804, -22.4495] },
  ];

  return (
    <MapContainer
      center={[64.9631, -19.0208]} // Iceland center
      zoom={6}
      style={{ height: "400px", width: "100%", borderRadius: "1rem" }}
    >
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution="&copy; OpenStreetMap contributors"
      />
      {markers.map((m) => (
        <Marker key={m.id} position={m.position} icon={customIcon}>
          <Popup>{m.name}</Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
