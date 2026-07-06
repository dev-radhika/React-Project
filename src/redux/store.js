import { configureStore } from "@reduxjs/toolkit";
import wishlistReducer from "./wishlistSlice";
import bookingReducer from "./bookingSlice";

export const store = configureStore({
  reducer: {
    wishlist: wishlistReducer,
    booking: bookingReducer,
  },
});