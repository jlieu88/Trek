import {createSlice} from "@reduxjs/toolkit";
import {getTripAsync, getTripsAsync, putTripAsync} from "./thunks.ts";

const INITIAL_STATE = {
    list: [],
    current: [],
    error: null
};

const tripsSlice = createSlice({
    name: 'trips',
    initialState: INITIAL_STATE,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(getTripsAsync.fulfilled, (state, action) => {
                state.list = action.payload;
            })
            .addCase(getTripAsync.fulfilled, (state, action) => {
                state.current = action.payload;
            })
            .addCase(putTripAsync.fulfilled, (state, action) => {
                state.current = action.payload;
            })
    }
});

export default tripsSlice.reducer;
