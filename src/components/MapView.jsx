import React from "react";
import "leaflet/dist/leaflet.css";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";

const MapView = (props) => {
  const allLocation = props.states.map((loc) => ({
    lat: loc.latitude,
    lng: loc.longitude,
    compName: loc.companyName,
  }));
  return (
    <MapContainer
      center={[-25.2744, 133.7751]}
      zoom={4}
      style={{ height: "100%", width: "100%" }}
      scrollWheelZoom={false}
    >
      <TileLayer
        //   attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {allLocation.map((loc, index) => (
        <Marker key={index} position={[loc.lat, loc.lng]}>
          <Popup>{loc.compName}</Popup>
        </Marker>
      ))}
    </MapContainer>
  );
};

export default MapView;
