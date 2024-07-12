import {createAsyncThunk} from "@reduxjs/toolkit";
import {userActions} from "./actionTypes.ts";
import UsersService from "./service.ts";

interface settings {
    accountLimitedDeals: boolean,
    accountNewsletterNotifications: boolean,
    privateAccount: boolean
}
interface user {
    name: string,
    username: string,
    interests: string[],
    trips: [],
    image: {
        picture: string,
    },
    links: {type: string, url: string}[],
    settings: settings,
    description: string,
    email: string
}
export const getAuthdUserAsync = createAsyncThunk(
    userActions.GET_AUTHD_USER,
    async () => {
        // console.log("about");
        return await UsersService.getAuthdUser();
    }
)

export const getUserSettingsAsync = createAsyncThunk(
    userActions.GET_SETTINGS,
    async () => {
        return await UsersService.getUserSettings();
    }
)

export const putUserAsync = createAsyncThunk(
    userActions.PUT_USER,
    async (user: user) => {
        return await UsersService.putUser(user);
    }
)

export const putUserSettingsAsync = createAsyncThunk(
    userActions.PUT_SETTINGS,
    async (payload: {username: string, settings: settings}) => {
        console.log(payload.settings);
        return await UsersService.putUserSettings(payload.username, payload.settings);
    }
)
