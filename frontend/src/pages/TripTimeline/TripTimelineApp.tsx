import { Container } from "@mantine/core";
import PageHero from "../../components/PageHero";
import { TimelineCards } from "./components/timeline/TimelineCards";
import { TimelineDatePicker } from "./TimelineDatePicker";


const TripTimelineApp = () => {
  return (
    <>
      <PageHero>
        Trip Timeline
      </PageHero>



      <Container ml="lg" maw="500px">
        <TimelineDatePicker />
        <TimelineCards />
      </Container>
    </>
  )
}

export default TripTimelineApp;
