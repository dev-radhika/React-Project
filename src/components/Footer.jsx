import { Link } from "react-router-dom";
import { FaPhoneAlt, FaEnvelope, FaFacebookF, FaInstagram, FaTwitter, FaLinkedinIn } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-gray-700 text-white mt-16">
      <div className="max-w-7xl mx-auto px-8 py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

  
        <div>
          <h2 className="text-2xl font-bold mb-4">HOTEL BOOKING</h2>
          <p className="text-gray-300 leading-7">
            We provide the best luxury hotels with premium facilities and
            excellent customer service for your perfect stay.
          </p>
        </div>

        
        <div>
          <h2 className="text-2xl font-bold mb-4">Useful Links</h2>

          <ul className="space-y-2 text-gray-300">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/hotels">Hotels</Link></li>
            <li><Link to="/wishlist">Wishlist</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        
        <div>
          <h2 className="text-2xl font-bold mb-4">Address</h2>

          <p className="text-gray-300">
            123 Hotel Street
            <br />
            New Delhi, India
            <br />
            110001
          </p>
        </div>

        
        <div>
          <h2 className="text-2xl font-bold mb-4">Contact Us</h2>

          <p className="flex items-center gap-2 mb-3">
            <FaPhoneAlt />
            +91 9876543210
          </p>

          <p className="flex items-center gap-2 mb-5">
            <FaEnvelope />
            hotelbooking@gmail.com
          </p>

          <div className="flex gap-4 text-2xl">
            <FaFacebookF className="cursor-pointer hover:text-blue-400" />
            <FaInstagram className="cursor-pointer hover:text-pink-400" />
            <FaTwitter className="cursor-pointer hover:text-sky-400" />
            <FaLinkedinIn className="cursor-pointer hover:text-blue-500" />
          </div>
        </div>

      </div>

      <div className="border-t border-gray-500 text-center py-4 text-gray-300">
        © 2025 Hotel Booking. All Rights Reserved.
      </div>
    </footer>
  );
}