import {useContext, useEffect} from "react";
import GeneralForm from "./GeneralForm";
import PeopleForm from "./PeopleForm";
import TodoForm from "./TodoForm";
import PageHero from "../../components/PageHero";
import BudgetForm from "./BudgetForm.tsx";
import DeleteTrip from "./components/DeleteTrip.tsx";
import AvatarStack from "@components/ably/components/AvatarStack.tsx";
import {useDispatch, useSelector} from "react-redux";
import { useParams } from "react-router-dom";
import { selectTrip } from "../../redux/selector/tripSelector.ts";
import {AppDispatch} from "../../redux/store.ts";
import {UserContext} from "../../App.tsx";
import {getTripAsync} from "../../redux/trips/thunks.ts";
import {Trip} from "@trek-types/trip.ts";

// React component for Trip Details page
const TripDetailsApp = (): JSX.Element => {

    const dispatch = useDispatch<AppDispatch>();
    const tripUUID = useParams().uuid as string;
    const userContext = useContext(UserContext);
    const token = userContext.token;

    /** Set Page Title To "Trip Details" */
    useEffect(() => {
        document.title = "Trip Details";
    }, []);

    const trip: Trip = useSelector(selectTrip(tripUUID));

    useEffect(() => {
        if (trip && trip._id === tripUUID) {
            return;
        }
        dispatch(getTripAsync({uuid: tripUUID, token: token}));
    }, [dispatch, token]);



    if (trip) {
        return (
            <>
                <PageHero>
                    Trip Details
                    <AvatarStack />
                </PageHero>
                <GeneralForm />
                <BudgetForm />
                <PeopleForm />
                <TodoForm />
                <DeleteTrip />
            </>
        );
    } else {
        return (
            <></>
        )
    }
}


export default TripDetailsApp;
