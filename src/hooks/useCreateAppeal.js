import { useState } from "react";
import axios from "axios";

const BASE_LAT = 51.1605;
const BASE_LNG = 71.4704;

// небольшой диапазон вокруг точки
const getRandomCoords = () => {
  const latOffset = (Math.random() - 0.5) * 0.02; // примерно ±0.01
  const lngOffset = (Math.random() - 0.5) * 0.02; // примерно ±0.01

  return {
    lat: Number((BASE_LAT + latOffset).toFixed(6)),
    lng: Number((BASE_LNG + lngOffset).toFixed(6)),
  };
};

const useCreateAppeal = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const createAppeal = async (values) => {
    try {
      setLoading(true);
      setError(null);

      const { lat, lng } = getRandomCoords();

      const payload = {
        category: values.category,
        address: values.address,
        description: values.description,
        latitude: lat,
        longitude: lng,
      };

      const response = await axios.post(
        "http://localhost:4200/report/new_report",
        payload,
      );

      return response.data;
    } catch (err) {
      setError(err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return {
    createAppeal,
    loading,
    error,
  };
};

export default useCreateAppeal;
