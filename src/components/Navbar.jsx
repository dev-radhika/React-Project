import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

export default function Navbar() {

  const wishlist = useSelector((state) => state.wishlist.items);
  const bookings = useSelector((state) => state.booking.bookedHotels);

  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        backgroundColor: "black",
        color: "white",
        padding: "15px 40px",
      }}
    >
      <h2 style={{ fontSize: "24px", fontWeight: "bold", fontFamily: "Arial, sans-serif" }}>YOUR STAY</h2>

      <div
        style={{
          display: "flex",
          gap: "25px",
          fontSize: "18px",
        }}
      >
        <Link
          to="/"
          style={{ color: "white", textDecoration: "none" }}
        >
          Home
        </Link>

        <Link
          to="/hotels"
          style={{ color: "white", textDecoration: "none" }}
        >
          Hotels
        </Link>

        <Link
          to="/wishlist"
          style={{ color: "white", textDecoration: "none" }}
        >
          Wishlist ({wishlist.length})
        </Link>

        <Link
          to="/contact"
          style={{ color: "white", textDecoration: "none" }}
        >
          Contact
        </Link>

        <span>
           Booked ({bookings.length})
        </span>
      </div>
    </nav>
  );
}