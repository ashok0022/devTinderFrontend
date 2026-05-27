import { createSlice } from "@reduxjs/toolkit";

const requestsSlice = createSlice({
  name: "requests",
  initialState: null,
  reducers: {
    addRequestsReceived: (state, action) => {
      return action.payload;
    },
    removeRequestsReceived: () => {
      return null;
    },
    removeRequestFromReceived: (state, action) => {
      if (!state) {
        return state;
      }

      return state.filter((request) => request._id !== action.payload);
    },
  },
});

export const {
  addRequestsReceived,
  removeRequestsReceived,
  removeRequestFromReceived,
} = requestsSlice.actions;
export default requestsSlice.reducer;
