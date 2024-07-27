import { useEffect } from "react";
import GeneralForm from "./GeneralForm";
import PeopleForm from "./PeopleForm";
import TodoForm from "./TodoForm";
import PageHero from "../../components/PageHero";
import BudgetForm from "./BudgetForm.tsx";
import DeleteTrip from "./components/DeleteTrip.tsx";

// React component for Trip Details page
const TripDetailsApp = (): JSX.Element => {


  /** Set Page Title To "Trip Details" */
  useEffect(() => {
    document.title = "Trip Details";
  }, []);

  return (
        <>
            <PageHero>
                Trip Details
            </PageHero>
            <GeneralForm />
            <BudgetForm />
            <PeopleForm />
            <TodoForm />
            <DeleteTrip />
        </>
    );
}


export default TripDetailsApp;
