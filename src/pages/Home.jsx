import { useState } from "react";
import { useNavigate } from "react-router-dom";
import hero from "../assets/home.png";
import "./Home.css";

export default function Home() {
  const navigate = useNavigate();

  const [location, setLocation] = useState("");
  const [email, setEmail] = useState("");
  const [room, setRoom] = useState("");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState(1);

  function handleSearch() {
    navigate(`/hotels?location=${location}`);
  }

  return (
    <>
      <section
        className="hero-section"
        style={{ backgroundImage: `url(${hero})` }}
      >
        <div className="overlay">

          <h1>Find Your Dream Hotel</h1>

          <p>Book Luxury Hotels at the Best Prices</p>

          {/* Search */}
          <div className="search-container">
            <input
              type="text"
              placeholder="Search by Location"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
            />

            <button onClick={handleSearch}>
              Search
            </button>
          </div>

          <button
            className="explore-btn"
            onClick={() => navigate("/hotels")}
          >
            Explore Hotels
          </button>
        </div>

        {/* Booking Card */}
        <div className="booking-card">

          <div className="booking-field">
            <label>Email</label>
            <input
              type="email"
              placeholder="Enter Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="booking-field">
            <label>Room Type</label>
            <select
              value={room}
              onChange={(e) => setRoom(e.target.value)}
            >
              <option value="">Select Room</option>
              <option>Single</option>
              <option>Double</option>
              <option>Deluxe</option>
              <option>Suite</option>
            </select>
          </div>

          <div className="booking-field">
            <label>Check-in</label>
            <input
              type="date"
              value={checkIn}
              onChange={(e) => setCheckIn(e.target.value)}
            />
          </div>

          <div className="booking-field">
            <label>Check-out</label>
            <input
              type="date"
              value={checkOut}
              onChange={(e) => setCheckOut(e.target.value)}
            />
          </div>

          <div className="booking-field">
            <label>Guests</label>
            <input
              type="number"
              min="1"
              value={guests}
              onChange={(e) => setGuests(e.target.value)}
            />
          </div>

          <button className="book-btn">
            BOOK NOW
          </button>

        </div>
      </section>
    </>
  );
}