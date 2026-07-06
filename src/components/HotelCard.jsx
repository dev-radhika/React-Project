import { useDispatch, useSelector } from "react-redux";
import { addToWishlist } from "../redux/wishlistSlice";
import { addBooking } from "../redux/bookingSlice";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

export default function HotelCard({ hotel }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const wishlist = useSelector((state) => state.wishlist.items);
  const bookings = useSelector((state) => state.booking.bookedHotels);

  function handleWishlist() {
    const exists = wishlist.find((item) => item.id === hotel.id);

    if (exists) {
      toast.warning("Hotel already in Wishlist!");
    } else {
      dispatch(addToWishlist(hotel));
      toast.success("Hotel added to Wishlist!");
    }
  }

  function handleBooking() {
    const booked = bookings.find((item) => item.id === hotel.id);

    if (booked) {
      toast.error("Hotel already booked!");
    } else {
      dispatch(addBooking(hotel));
      toast.success("Hotel booked successfully!");
    }
  }

  return (
    <div
      style={{
        width: "300px",
        border: "1px solid lightgray",
        borderRadius: "10px",
        padding: "15px",
        margin: "15px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.2)",
      }}
    >
      <img
        src={hotel.thumbnail}
        alt={hotel.name}
        onClick={() => navigate(`/hotel/${hotel.id}`, { state: { hotel } })}
        style={{
          width: "100%",
          height: "200px",
          objectFit: "cover",
          borderRadius: "8px",
          cursor: "pointer",
        }}
      />

      <h2>{hotel.name}</h2>

      <p>{hotel.description?.slice(0, 80)}...</p>

      <p><b>📍</b> {hotel.location}</p>

      <p><b>⭐</b> {hotel.rating}</p>

      <p><b>₹</b> {hotel.price}</p>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginTop: "15px",
        }}
      >
        <button
          onClick={handleWishlist}
          style={{
            backgroundColor: "orange",
            color: "white",
            border: "none",
            padding: "10px",
            cursor: "pointer",
            borderRadius: "5px",
          }}
        >
          Wishlist
        </button>

        <button
          onClick={handleBooking}
          style={{
            backgroundColor: "green",
            color: "white",
            border: "none",
            padding: "10px",
            cursor: "pointer",
            borderRadius: "5px",
          }}
        >
          Book Now
        </button>
      </div>
    </div>
  );
}