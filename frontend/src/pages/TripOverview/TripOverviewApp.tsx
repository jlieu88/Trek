import { Box, ScrollArea } from "@mantine/core";
import EditorSidebar from "../../components/EditorSidebar";
import classes from "./TripOverviewApp.module.css";

const TripOverviewApp = () => {
  return (
    <ScrollArea type="scroll" h={"100%"}>
      <PageBanner />
    </ScrollArea>
  );
}

// React component for page header at top of screen
const PageBanner = (): JSX.Element => {
  return (
    <Box className={classes.pageBanner}>
      Trip Overview
    </Box>
  );
}

export default TripOverviewApp;
