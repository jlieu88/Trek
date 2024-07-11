import {createSlice} from "@reduxjs/toolkit";
import {getAuthdUserAsync, getUserSettingsAsync} from "./thunks.ts";

const INITIAL_STATE = {
    self: {},
    settings: {},
    error: null
};

const usersSlice = createSlice({
    name: 'users',
    initialState: INITIAL_STATE,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(getAuthdUserAsync.fulfilled, (state, action) => {
                console.log("wahoo")
                state.self = action.payload;
            })
            .addCase(getAuthdUserAsync.typePrefix, (state, action) => {
                console.log(action);
            })
            .addCase(getUserSettingsAsync.fulfilled, (state, action) => {
                state.settings = action.payload;
            })
    }
});

export default usersSlice.reducer;
