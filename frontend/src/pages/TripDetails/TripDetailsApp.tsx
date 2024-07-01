import { useEffect } from "react";
import GeneralForm from "./GeneralForm";
import PeopleForm from "./PeopleForm";
import TodoForm from "./TodoForm";
import PageHero from "../../components/PageHero";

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
      <PeopleForm />
      <TodoForm />
    </>
  );
}


export default TripDetailsApp;
