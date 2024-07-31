import { User as Auth0User } from "@auth0/auth0-react";
import { User } from "@trek-types/user.ts";
import { BasicTrip, Trip } from "@trek-types/trip.ts";
import { tripApi } from "../redux/services/tripApi";

export interface State {
    [tripApi.reducerPath]: ReturnType<typeof tripApi.reducer>,
    trip: {
        current: Trip,
        basicUUIDS: string[],
        basicTrips: BasicTrip[],
        status: string,
    },
    user: {
        self: User,
        requestedUsers: User[],
        // settings:
    }
    auth: AuthState
}

interface AuthState {
    token: string | null;
    user: Auth0User
}