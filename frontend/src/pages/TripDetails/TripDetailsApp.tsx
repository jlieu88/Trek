import {useContext, useEffect} from "react";
import GeneralForm from "./GeneralForm";
import PeopleForm from "./PeopleForm";
import TodoForm from "./TodoForm";
import PageHero from "../../components/PageHero";
import BudgetForm from "./BudgetForm.tsx";
import DeleteTrip from "./components/DeleteTrip.tsx";
import {useAuth0} from "@auth0/auth0-react";
import {useDispatch, useSelector} from "react-redux";
import {Trip} from "@trek-types/trip.ts";
import {getTripAsync} from "../../redux/trips/thunks.ts";
import {useParams} from "react-router-dom";
import {AppDispatch} from "../../redux/store.ts";
import {UserContext} from "../../App.tsx";
import {SpaceProvider, SpacesProvider} from "@ably/spaces/react";
import {nanoid} from "@reduxjs/toolkit";
import {Realtime} from "ably";
import Spaces from "@ably/spaces";
import AvatarStack from "@components/ably/components/AvatarStack.tsx";
import classes from "./Forms.module.css";
import {Box} from "@mantine/core";
import {getSpaceNameFromUrl} from "@components/ably/utils/helpers.ts";
import {clearRequested} from "../../redux/users/reducers.ts";
import {getUserBySubAsync} from "../../redux/users/thunks.ts";

// console.log("ably stuff");
/** Ably variables */
const client = new Realtime({
    clientId: nanoid(),
    key: import.meta.env.VITE_ABLY_KEY,
});
const spaces = new Spaces(client);
const spaceName = getSpaceNameFromUrl();

// React component for Trip Details page
const TripDetailsApp = (): JSX.Element => {
    const {isAuthenticated} = useAuth0();
    const tripUUID = useParams().uuid as string;
    const dispatch = useDispatch<AppDispatch>();
    const userContext = useContext(UserContext);

    /** Set Page Title To "Trip Details" */
    useEffect(() => {
        document.title = "Trip Details";
    }, []);

    useEffect(() => {
        if (tripUUID) {
            dispatch(getTripAsync({ uuid: tripUUID, token: userContext.token }));
        }
    }, [dispatch, userContext, isAuthenticated]);
    const trip = useSelector((state: {trip: {current: Trip}}) => state.trip.current);
    useEffect(() => {
        dispatch(clearRequested());
        if (trip.members === undefined) return;
        for (const sub of trip.members) {
            if(sub && sub !== trip.owner) {
                dispatch(getUserBySubAsync(sub));
            }
        }
    }, [dispatch, trip.members]);

    if (trip.owner != "" && isAuthenticated) {
        return (
            // <>
            <SpacesProvider client={spaces}>
                 <SpaceProvider name={spaceName}>
                    <PageHero>
                        Trip Details
                    </PageHero>
                    <Box className={classes.spacer}>
                        <AvatarStack name={userContext.name}  styling={''}/>
                    </Box>
                    <GeneralForm/>
                    <BudgetForm/>
                    <PeopleForm/>
                    <TodoForm/>
                    <DeleteTrip/>
                 </SpaceProvider>
            </SpacesProvider>
            // </>
        );
    } else {
        return (
            <div className="flex h-screen items-center justify-center text-center text-7xl font-bold text-red-800">
                Either you are not authenticated, or this trip is private!
            </div>
        )
    }
}


export default TripDetailsApp;
