import {createAsyncThunk} from "@reduxjs/toolkit";
import {tripActions} from "./actionTypes.ts";
import TripsService from "./service.ts";
import {Trip} from "@trek-types/trip.ts";

export const getTripsAsync = createAsyncThunk(
    tripActions.GET_TRIPS,
    async ({token}: {token: string}) => {
        return await TripsService.getTrips({token});
    }
);

export const getTripAsync = createAsyncThunk(
    tripActions.GET_TRIP,
  async ({ uuid, token }: {uuid: string, token: string}) => {
    return await TripsService.getTrip({ uuid, token });
    }
)

export const getMapAsync = createAsyncThunk(
    tripActions.GET_TRIP_MAP,
  async ({ uuid, token }: { uuid: string, token: string }) => {
    return await TripsService.getMap({ uuid, token });
    }
)

export const putTripAsync = createAsyncThunk(
    tripActions.PUT_TRIP,
    async(payload: {uuid: string, trip: Trip}) => {
        // console.log(payload.trip);
        return await TripsService.putTrip(payload.uuid, payload.trip);
    }
)

export const populateTripUsersAsync = createAsyncThunk(
    tripActions.POPULATE_TRIP_USERS,
    async(payload: {userSub: string, tripUUID: string}) => {
        return await TripsService.populateTripUsers(payload.userSub, payload.tripUUID);
    }
)

export const deleteTripAsync = createAsyncThunk(
tripActions.DELETE_TRIP,
    async (uuid: string) => {
    return await TripsService.deleteTrip(uuid);
    }
)

// export const getPhotoAsync = createAsyncThunk(
//     tripActions.GET_PICTURE,
//     async(payload: {s3Key: string, tripUUID: string}) => {
//         return await TripsService.getPhoto(payload.s3Key, payload.tripUUID);
//     }
// )
