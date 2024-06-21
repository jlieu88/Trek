import { useEffect } from "react";
import { Autocomplete, Container, Grid, GridCol, Title } from "@mantine/core";
import PageHero from "../../components/PageHero";
import { TimelineCards } from "./components/timeline/TimelineCards";
import { TimelineDatePicker } from "./components/timeline/TimelineDatePicker";
import { DestinationSuggestionDragArea } from "./components/explore/DestinationSuggestionDragArea";


const TripTimelineApp = () => {
  /** Set Page Title To "Trip Timeline" */
  useEffect(() => {
    document.title = "Trip Timeline";
  }, []);

  return (
    <>
      <PageHero>
        Trip Timeline
      </PageHero>

      <Grid style={{position: "relative", top: "0.5em"}}>
        <Grid.Col span={6}>
          <Container ml="lg" maw="500px">
            <TimelineDatePicker />
            <TimelineCards />
          </Container>
        </Grid.Col>
        <GridCol span={6} bg={'#F4FCE3'}>
          <Container ml="lg" maw="500px">
            <Title order={3} mt={"lg"}>Search and Explore</Title>
            <Autocomplete
              placeholder="Grouse Mountain"
              mb={"lg"}
            />
            <DestinationSuggestionDragArea />
          </Container>
        </GridCol>
      </Grid>
    </>
  )
}

export default TripTimelineApp;
