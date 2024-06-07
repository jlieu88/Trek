import { useEffect } from "react";
import { Box, ScrollArea } from '@mantine/core';
import EditorSidebar from "../../components/EditorSidebar";
import classes from './TripDetailsApp.module.css'

// React component for Trip Details page
const TripDetailsApp = () : JSX.Element => {  
  // Setting the title of the page
	useEffect(() => {
		document.title = "Trip Details";
	}, []);

  return (
    <>
      <div style={{position: "relative", height: "100vh"}}>
        {/* TODO: Add navbar component when ready */}
        <Box className={classes.leftBox}>
          <EditorSidebar showImage={true} />
        </Box>

        <Box className={classes.rightBox}>
          <ScrollArea type="scroll">
            <PageBanner />
          </ScrollArea>
        </Box>
      </div>
    </>
  );
}

// React component for page header at top of screen
const PageBanner = () : JSX.Element => {
  return (
    <Box className={classes.pageBanner}>
      HELLO
    </Box>
  );
}

export default TripDetailsApp;
