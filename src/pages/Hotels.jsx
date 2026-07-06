import { useEffect, useState } from "react";
import HotelCard from "../components/HotelCard";
import "./Hotels.css";

export default function Hotels() {
  const PAGE_SIZE = 33;

  const [page, setPage] = useState(1);
  const [hotels, setHotels] = useState([]);
  const [search, setSearch] = useState("");

  const TOTAL_HOTELS = 500;
  const no_of_pages = Math.ceil(TOTAL_HOTELS / PAGE_SIZE);

  useEffect(() => {
    fetchHotels();
  }, [page]);

  async function fetchHotels() {
    const response = await fetch(
      `https://demohotelsapi.pythonanywhere.com/hotels/?limit=${PAGE_SIZE}&skip=${(page - 1) * PAGE_SIZE}`
    );

    const data = await response.json();
    setHotels(data.data);
  }

  const filteredHotels = hotels.filter((hotel) =>
    hotel.location.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="hotel-page">

      <h1 className="title"></h1>

      <div className="search-box">
        <input style={{backgroundColor: "white", color: "black", alignItems: "center"}}
          placeholder=" Search by Location..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="hotel-container">
        {filteredHotels.map((hotel) => (
          <div className="card-shadow" key={hotel.id}>
            <HotelCard hotel={hotel} />
          </div>
        ))}
      </div>

      <div className="pagination">
        {Array.from({ length: no_of_pages }, (_, index) => (
          <button
            key={index}
            className={page === index + 1 ? "active" : ""}
            onClick={() => setPage(index + 1)}
          >
            {index + 1}
          </button>
        ))}
      </div>

    </div>
  );
}