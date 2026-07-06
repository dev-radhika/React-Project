import { useState } from "react";
import Footer from "../components/Footer";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    alert("Thank you! We will contact you soon.");

    setFormData({
      name: "",
      email: "",
      message: "",
    });
  }

  return (
    <>
      <div className="min-h-screen bg-gray-100 py-10">

        <h1 className="text-4xl font-bold text-center mb-8">
          Contact Us
        </h1>

        <div className="max-w-xl mx-auto bg-white shadow-lg rounded-lg p-8">

          <form onSubmit={handleSubmit}>

            <label className="block font-semibold mb-2">
              Name
            </label>

            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your name"
              className="w-full border p-3 rounded-lg mb-4"
              required
            />

            <label className="block font-semibold mb-2">
              Email
            </label>

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              className="w-full border p-3 rounded-lg mb-4"
              required
            />

            <label className="block font-semibold mb-2">
              Message
            </label>

            <textarea
              rows="5"
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Write your message..."
              className="w-full border p-3 rounded-lg mb-6"
              required
            ></textarea>

            <button
              type="submit"
              className="w-full bg-blue-700 text-white py-3 rounded-lg hover:bg-blue-900"
            >
              Send Message
            </button>

          </form>

        </div>

      </div>

      <Footer />
    </>
  );
}