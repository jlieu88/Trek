import { Box, ScrollArea } from "@mantine/core";
import EditorSidebar from "../../components/EditorSidebar";
import classes from "./TripOverviewApp.module.css";
 
const TripOverviewApp = () => {
  return (
    <Box style={{height: "100vh"}}>
      {/* TODO: Add navbar component when ready */}
      <Box className={classes.leftBox}>
        <EditorSidebar showImage={false} />
      </Box>

      <Box className={classes.rightBox}>
        <ScrollArea type="scroll" h={"100%"}>
          <PageBanner />
          
        </ScrollArea>
      </Box>
    </Box>
  );
}

// React component for page header at top of screen
const PageBanner = () : JSX.Element => {
  return (
    <Box className={classes.pageBanner}>
      Trip Overview
    </Box>
  );
}

export default TripOverviewApp;
