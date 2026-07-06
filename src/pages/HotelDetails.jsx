import { useLocation, useParams } from "react-router-dom";

export default function HotelDetails() {
  const { id } = useParams();
  const { state } = useLocation();

  const hotel = state?.hotel;

  if (!hotel) {
    return (
      <div style={{ padding: "20px" }}>
        <h2>Hotel not found!</h2>
        <p>Hotel ID: {id}</p>
      </div>
    );
  }

  return (
    <div
      style={{
        maxWidth: "800px",
        margin: "30px auto",
        padding: "20px",
        border: "1px solid #ddd",
        borderRadius: "10px",
      }}
    >
      <img
        src={hotel.thumbnail}
        alt={hotel.name}
        style={{
          width: "100%",
          height: "400px",
          objectFit: "cover",
          borderRadius: "10px",
        }}
      />

      <h1>{hotel.name}</h1>

      <p>
        <strong>Location:</strong> {hotel.location}
      </p>

      <p>
        <strong>Price:</strong> ₹{hotel.price}
      </p>

      <p>
        <strong>Rating:</strong> ⭐ {hotel.rating}
      </p>

      <p>{hotel.description}</p>
    </div>
  );
}