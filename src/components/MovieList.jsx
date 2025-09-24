import { useEffect, useState } from "react";
import { getCars } from "../api-utils.js";

export default function MoviesList() {
  const [cars, setCars] = useState([]);

  useEffect(() => {
    getCars()
      .then((response) => {
        setCars(response.data.cars);
      })
      .catch((error) => {
        console.error("Помилка при завантаженні машин:", error);
      });
  }, []);
  return (
    <div>
      <p>Top 15 movies</p>
      <ul>
        {cars.map((car) => (
          <li key={car.id}>
            <img
              loading="lazy"
              src={car.img}
              alt={`Photo of ${car.brand} ${car.model}`}
              width={300}
            />
          </li>
        ))}
      </ul>
    </div>
  );
}
