import { useEffect, useState } from "react";
import MapView from "./components/MapView";
import AdDisplay from "./components/AdDisplay";
import { getDistance } from "./utils/geoUtils";
import axios from "axios";

function App() {
  const ORS_API_KEY = "eyJvcmciOiI1YjNjZTM1OTc4NTExMTAwMDFjZjYyNDgiLCJpZCI6IjI1ODQxMTdjYmJmYjQxZTBiZmE5ZTllN2JhZTc4NjljIiwiaCI6Im11cm11cjY0In0=";

  const geoFences = [
    {
      name: "Electronic City",
      lat: 12.8456,
      lng: 77.6603,
      radius: 4,
      ad: "/tech.mp4",
    },
    {
      name: "Koramangala",
      lat: 12.9352,
      lng: 77.6245,
      radius: 3,
      ad: "/coffee.mp4",
    },
    {
      name: "MG Road",
      lat: 12.9756,
      lng: 77.6050,
      radius: 3,
      ad: "/fashion.mp4",
    },
  ];

  const [routeCoordinates, setRouteCoordinates] = useState([]);
  const [vehiclePosition, setVehiclePosition] = useState(null);
  const [currentAd, setCurrentAd] = useState("/default.mp4");
  const [currentZone, setCurrentZone] = useState("Outside Zone");

  // 🔥 Fetch real road route
  useEffect(() => {
    const fetchRoute = async () => {
      const response = await axios.post(
        "https://api.openrouteservice.org/v2/directions/driving-car/geojson",
        {
          coordinates: [
            [77.6603, 12.8456], // Electronic City
            [77.6245, 12.9352], // Koramangala
            [77.6050, 12.9756], // MG Road
          ],
        },
        {
          headers: {
            Authorization: ORS_API_KEY,
            "Content-Type": "application/json",
          },
        }
      );

      const coords =
        response.data.features[0].geometry.coordinates;

      const formatted = coords.map((c) => ({
        lat: c[1],
        lng: c[0],
      }));

      setRouteCoordinates(formatted);
      setVehiclePosition(formatted[0]);
    };

    fetchRoute();
  }, []);

  // 🚗 Smooth animation along real route
  useEffect(() => {
    if (!routeCoordinates.length) return;

    let index = 0;

    const interval = setInterval(() => {
      if (index >= routeCoordinates.length) {
        index = 0;
      }

      setVehiclePosition(routeCoordinates[index]);
      index++;
    }, 80); // lower = slower

    return () => clearInterval(interval);
  }, [routeCoordinates]);

  // Geo detection
  useEffect(() => {
    if (!vehiclePosition) return;

    let matchedZone = null;

    geoFences.forEach((zone) => {
      const distance = getDistance(
        vehiclePosition.lat,
        vehiclePosition.lng,
        zone.lat,
        zone.lng
      );

      if (distance <= zone.radius) {
        matchedZone = zone;
      }
    });

    if (matchedZone) {
      setCurrentAd(matchedZone.ad);
      setCurrentZone(matchedZone.name);
    } else {
      setCurrentAd("/default.mp4");
      setCurrentZone("Outside Zone");
    }
  }, [vehiclePosition]);

  if (!vehiclePosition) return <div>Loading route...</div>;

  return (
    <div className="container">
      <MapView
        vehiclePosition={vehiclePosition}
        geoFences={geoFences}
        routeCoordinates={routeCoordinates}
      />
      <AdDisplay
        currentAd={currentAd}
        currentZone={currentZone}
        vehiclePosition={vehiclePosition}
      />
    </div>
  );
}

export default App;