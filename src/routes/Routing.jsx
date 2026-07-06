import { Routes, Route } from "react-router-dom";

import Home from "../pages/Home";
import Contact from "../pages/Contact";
import Wishlist from "../pages/Wishlist";
import Navbar from "../components/Navbar";
import Hotels from "../pages/Hotels";
import HotelDetails from "../pages/HotelDetails";

export default function Routing() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/hotels" element={<Hotels />} />
        <Route path="/hotels/:id" element={<HotelDetails />} />
        <Route path="/wishlist" element={<Wishlist />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </>
  );
}