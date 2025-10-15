import { useEffect, useState } from "react";
import { api } from "./api/api";
import HouseCard from "./HouseCard";
import Header from "./components/Header";

// 1. House tipi yarat ve export et (diğer dosyalarda kullanmak için)
export type House = {
  id: number;
  name: string;
  subtitle: string;
  price: string;
  duration: string;
  images: string[];
};

const Houses = () => {
  const [houses, setHouses] = useState<House[]>([]);

  useEffect(() => {
    api.get("/houses").then((res) => setHouses(res.data));
  }, []);

  return (
    <div className="bg-gray-800/50 backdrop-blur-md rounded-lg shadow-2xl border border-purple-500/30 bg-gray-950">
      <Header />
      {houses.map((house) => (
        <HouseCard house={house} />
      ))}
    </div>
  );
};

export default Houses;