import { useSelector, useDispatch } from "react-redux";
import { removeFromWishlist } from "../redux/wishlistSlice";
import { toast } from "react-toastify";


export default function Wishlist() {
  const dispatch = useDispatch();

  const wishlist = useSelector((state) => state.wishlist.items);

  function handleRemove(id) {
    dispatch(removeFromWishlist(id));
    toast.success("Hotel removed from Wishlist");
  }

  if (wishlist.length === 0) {
    return (
      <div style={{ textAlign: "center", marginTop: "50px" }}>
        <h2>Your Wishlist is Empty </h2>
      </div>
    );
  }

  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        gap: "20px",
        padding: "20px",
      }}
    >
      {wishlist.map((hotel) => (
        <div
          key={hotel.id}
          style={{
            width: "300px",
            border: "1px solid #ddd",
            borderRadius: "10px",
            padding: "15px",
            boxShadow: "0 2px 8px rgba(0,0,0,0.2)",
          }}
        >
          <img
            src={hotel.thumbnail}
            alt={hotel.name}
            style={{
              width: "100%",
              height: "200px",
              objectFit: "cover",
              borderRadius: "10px",
            }}
          />

          <h2>{hotel.name}</h2>

          <p>
            <b>📍</b> {hotel.location}
          </p>

          <p>
            <b>💰</b> ₹{hotel.price}
          </p>

          <button
            onClick={() => handleRemove(hotel.id)}
            style={{
              width: "100%",
              padding: "10px",
              backgroundColor: "red",
              color: "white",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer",
            }}
          >
            Remove
          </button>
        </div>
      ))}
    </div>
  );
}

