import { useEffect } from "react";
import { Box, ScrollArea } from '@mantine/core';
import EditorSidebar from "../../components/EditorSidebar";
import classes from './TripDetailsApp.module.css'
import GeneralForm from "./GeneralForm";

// React component for Trip Details page
const TripDetailsApp = () : JSX.Element => {  
  // Setting the title of the page
	useEffect(() => {
		document.title = "Trip Details";
	}, []);

  return (
    <>
      <Box style={{height: "100vh"}}>
        {/* TODO: Add navbar component when ready */}
        <Box className={classes.leftBox}>
          <EditorSidebar showImage={true} />
        </Box>

        <Box className={classes.rightBox}>
          <ScrollArea type="scroll">
            <PageBanner />
            <GeneralForm />
          </ScrollArea>
        </Box>
      </Box>
    </>
  );
}

// React component for page header at top of screen
const PageBanner = () : JSX.Element => {
  return (
    <Box className={classes.pageBanner}>
      Trip Details
    </Box>
  );
}

export default TripDetailsApp;
