import { useEffect, useState } from "react";

export default function useGeolocation() {
  const [location, setLocation] = useState(null);
  const [geoErrorState, setGeoErrorState] = useState(null);

  useEffect(() => {
    if (!navigator.geolocation) {
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLocation({
          lat: pos.coords.latitude,
          lon: pos.coords.longitude,
        });
      },
      (err) => setGeoErrorState(err.message),
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 }
    );
  }, []);

  return {
    location,
    geoError: !navigator.geolocation ? "Geolocation is not supported by this browser." : geoErrorState,
  };
}