import {createSlice} from "@reduxjs/toolkit";
import {getAuthdUserAsync, getUserAsync, getUserSettingsAsync, putUserAsync, putUserSettingsAsync} from "./thunks.ts";

const INITIAL_STATE = {
    self: {},
    settings: {},
    requestedUsers: new Array<string>(),
    error: null
};

const usersSlice = createSlice({
    name: 'users',
    initialState: INITIAL_STATE,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(getAuthdUserAsync.fulfilled, (state, action) => {
                // console.log("wahoo")
                state.self = action.payload;
            })
            .addCase(getUserSettingsAsync.fulfilled, (state, action) => {
                // console.log(action.payload);
                state.settings = action.payload;
            })
            .addCase(putUserSettingsAsync.fulfilled, (state, action) => {
                // console.log(action.payload);
                if (action.payload.accountLimitedDeals !== undefined && action.payload.accountNewsletterNotifications !== undefined)
                    state.settings = action.payload;
            })
            .addCase(putUserAsync.fulfilled, (state, action) => {
                state.self = action.payload;
            })
            .addCase(getUserAsync.fulfilled, (state, action) => {
                state.requestedUsers.push(action.payload);
            })
    }
});

export default usersSlice.reducer;
