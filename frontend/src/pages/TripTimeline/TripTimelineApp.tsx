import {useEffect} from "react";
import { Grid, GridCol, Title, Text, Flex, rem, Button } from "@mantine/core";
import { DragDropContext, OnDragEndResponder } from "@hello-pangea/dnd";
import { IconCalendarEvent } from "@tabler/icons-react";
import ExploreArea from "./components/explore/ExploreArea";
import ItineraryArea from "./components/itinerary/ItineraryArea";
import { useAuth0 } from "@auth0/auth0-react";
import { useParams } from "react-router-dom";
import { useDispatch } from "react-redux";
import { AppDispatch } from "../../redux/store.ts";
import { getTripAsync } from "../../redux/trips/thunks.ts";
import { useSocket } from "../../hooks/UseSocket.ts";
import * as Y from 'yjs';

const TripTimelineApp = () => {

  /** Set Page Title To "Trip Timeline" */
  useEffect(() => {
    document.title = "Trip Timeline";
  }, []);

  const { isAuthenticated, getAccessTokenSilently } = useAuth0();
  const tripUUID = useParams().uuid as string;
  const dispatch = useDispatch<AppDispatch>();
  // const trip = useSelector((state: { trip: { current: Trip } }) => state.trip.current);
  const { socket, itemList, handler, yarray, ydoc } = useSocket();

  useEffect(() => {
    console.log("itemList: ", JSON.stringify(itemList));
  }, [itemList]);

  useEffect(() => {
    let token = null;
    (async () => {
      token = await getAccessTokenSilently();
    })()
    if (isAuthenticated && token) {
      dispatch(getTripAsync({ uuid: tripUUID, token: token }));
    }
  }, [dispatch, isAuthenticated]);

  // const [selectedDate, setSelectedDate] = useState<Date | null>(null);

  const handleDragEnd: OnDragEndResponder = (result) => {
    const { source, destination, draggableId } = result;
    console.log("source", source);
    console.log("destination", destination);

    if (!destination) {
      return;
    }

    // If move is not re-ordering -> return
    if (source.droppableId === destination.droppableId &&
      source.index === destination.index) {
      return;
    }

    // If move is within the same list (timeline), reorder that list
    if (source.droppableId === destination.droppableId && destination.droppableId === "timeline") {

      // optimistic update
      if (handler) {
        handler.reorder({ from: source.index, to: destination.index });
      }

      // Reorder the Yjs array according to the drag-and-drop operation
      // Reorder the Yjs array according to the drag-and-drop operation
      const item = yarray.get(source.index);
      yarray.delete(source.index, 1);
      yarray.insert(destination.index, [item]);

      // Emit the updated state to the server
      if (socket) {
        socket.emit('updateList', Y.encodeStateAsUpdate(ydoc));
      }

      return;
    }

    // If move is from the search interface to the timeline, add the item to the timeline
    // as a tripItem, not a destination
    if (source.droppableId === "search" && destination.droppableId === "timeline") {

      if (socket) {
        const tripCurrency = 'CAD' // trip.currency - hardcoded for now;
        socket.emit('addItem', draggableId, destination.index, tripCurrency);
      }

      return;
    }

    return;
  }

  const noVerticalScrollStyle: React.CSSProperties = {
    overflowY: 'hidden',
    overflowX: 'hidden',
  };

  // if (trip.owner != "") {

  return (
    <>

      <div style={noVerticalScrollStyle}>



        <DragDropContext onDragEnd={handleDragEnd}>

          <div style={{ height: "calc(100vh)" }}>


            <Grid m={0} style={{ position: "relative", top: "0.5em" }} h={"calc(100vh)"}>

              <Grid.Col p={0} visibleFrom="xs" span={{ base: 4, lg: 3.5, xl: 3 }} h={"calc(100vh)"}>

                {/* <Paper shadow="xl" h={"100%"} withBorder p={0}> */}
                <div className="w-[calc(100%)] z-30 leading-10 font-bold p-4" style={{ background: "linear-gradient(to left, #ecf5fd, #d1fae5)" }}>
                  <Flex justify={"flex-start"} align={"center"} gap="md">
                    <Title order={3} ml={10}>Trip Itinerary</Title>
                    <Button variant="transparent">
                      <IconCalendarEvent style={{ color: "grey", width: rem(20), height: rem(20) }} /> <Text ml={5} fw="700" c="dimmed" size="sm">8/7/2024</Text>
                    </Button>
                  </Flex>
                </div>

                <ItineraryArea tripItems={itemList} />

              </Grid.Col>

              <GridCol span={"auto"} p={0} h={"100%"} bg={'#FAFAFA'} >
                <ExploreArea />
              </GridCol>
            </Grid>
          </div>

        </DragDropContext>


      </div>
    </>
  )
  // } else {
  //   return (
  //     <div className="flex h-screen items-center justify-center text-center text-7xl font-bold text-red-800">Either
  //       you are not authenticated, or this trip is private!</div>
  //   )
  // }
}

export default TripTimelineApp;
