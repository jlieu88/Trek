import {useEffect} from "react";
import GeneralForm from "./GeneralForm";
import PeopleForm from "./PeopleForm";
import TodoForm from "./TodoForm";
import PageHero from "../../components/PageHero";
import BudgetForm from "./BudgetForm.tsx";
import DeleteTrip from "./components/DeleteTrip.tsx";
import AvatarStack from "@components/ably/components/AvatarStack.tsx";
import { useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { selectTrip } from "../../redux/selector/tripSelector.ts";

// React component for Trip Details page
const TripDetailsApp = (): JSX.Element => {

    const tripUUID = useParams().uuid as string;

    /** Set Page Title To "Trip Details" */
    useEffect(() => {
        document.title = "Trip Details";
    }, []);

    const trip = useSelector(selectTrip(tripUUID));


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
