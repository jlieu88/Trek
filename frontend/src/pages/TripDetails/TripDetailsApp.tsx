import { useEffect } from "react";
import { Box, ScrollArea } from '@mantine/core';
import EditorSidebar from "../../components/EditorSidebar";
import classes from './TripDetailsApp.module.css'
import GeneralForm from "./GeneralForm";
import PeopleForm from "./PeopleForm";
import TodoForm from "./TodoForm";

// Props for the TripDetailsApp component
interface contextProps {
  // True if the user is creating an entirely new trip, instead of updating a pre-existing one
  isNewtrip?: boolean,
}

// React component for Trip Details page
const TripDetailsApp = (props: contextProps): JSX.Element => {
  // Setting the title of the page
  useEffect(() => {
    document.title = "Trip Details";
  }, []);

  return (
    <ScrollArea type="scroll" h={"100%"}>
      <PageBanner />
      <GeneralForm isNewtrip={props.isNewtrip} />
      <PeopleForm />
      <TodoForm />
    </ScrollArea>
  );
}

// React component for page header at top of screen
const PageBanner = (): JSX.Element => {
  return (
    <Box className={classes.pageBanner}>
      Trip Details
    </Box>
  );
}

export default TripDetailsApp;
