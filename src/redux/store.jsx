import { configureStore } from "@reduxjs/toolkit";
import applicationReducer from "./applicationSlice";

export default configureStore({
  reducer: {
    applications: applicationReducer
  }
});
