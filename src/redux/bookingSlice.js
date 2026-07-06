import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  bookedHotels: [],
};

const bookingSlice = createSlice({
  name: "booking",

  initialState,

  reducers: {
    addBooking: (state, action) => {
      const hotel = action.payload;

      const alreadyBooked = state.bookedHotels.find(
        (item) => item.id === hotel.id
      );

      if (!alreadyBooked) {
        state.bookedHotels.push(hotel);
      }
    },

    removeBooking: (state, action) => {
      state.bookedHotels = state.bookedHotels.filter(
        (hotel) => hotel.id !== action.payload
      );
    },

    clearBookings: (state) => {
      state.bookedHotels = [];
    },
  },
});

export const {
  addBooking,
  removeBooking,
  clearBookings,
} = bookingSlice.actions;

export default bookingSlice.reducer;