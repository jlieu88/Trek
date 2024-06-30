import {createAsyncThunk} from "@reduxjs/toolkit";
import {tripActions} from "./actionTypes.ts";
import TripsService from "./service.ts";

export const getTripsAsync = createAsyncThunk(
    tripActions.GET_TRIPS,
    async () => {
        return await TripsService.getTrips();
    }
);

export const getTripAsync = createAsyncThunk(
    tripActions.GET_TRIP,
    async (uuid: string) => {
        const tmp = await TripsService.getTrip(uuid);
        console.log(tmp);
        return tmp;
    }
)
