import {createAsyncThunk} from "@reduxjs/toolkit";
import {userActions} from "./actionTypes.ts";
import UsersService from "./service.ts";

export const getAuthdUserAsync = createAsyncThunk(
    userActions.GET_AUTHD_USER,
    async () => {
        console.log("about");
        return await UsersService.getAuthdUser();
    }
)

export const getUserSettingsAsync = createAsyncThunk(
    userActions.GET_SETTINGS,
    async () => {
        return await UsersService.getUserSettings();
    }
)
