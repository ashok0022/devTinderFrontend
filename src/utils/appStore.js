import { configureStore } from "@reduxjs/toolkit";
import connectionsReducer from "./connectionsSlice";
import feedReducer from "./feedSlice";
import userReducer from "./userSlice";

const appStore = configureStore({
  reducer: {
    connections: connectionsReducer,
    feed: feedReducer,
    user: userReducer,
  },
});

export default appStore;
