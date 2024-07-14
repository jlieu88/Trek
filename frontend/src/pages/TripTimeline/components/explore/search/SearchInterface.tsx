import { Container, ScrollAreaAutosize } from "@mantine/core";
import SuggestionItemCard from "../cards/SuggestionItemCard";
import { AttributionControl, FullscreenControl, Map, Marker } from 'react-map-gl';
import 'mapbox-gl/dist/mapbox-gl.css';
// import mapboxgl from "mapbox-gl";
// import { SearchBox } from "@mapbox/search-js-react";
import { ar2, p0, p1, p10, p2, p3, p4, p5, p6, p7, p8, p9 } from "@trek-types/examples/destinationExamples";
import { Destination } from "@trek-types/destination";
import { Draggable, Droppable } from "@hello-pangea/dnd";
import classes from '../DndList.module.css';
import cx from 'clsx';
import { useListState } from "@mantine/hooks";
import { IconPin } from "@tabler/icons-react";

const SearchInterface = () => {


    /**
     * @todo Importing Examples - Should be Redux Store
     */
    const suggestedDestinations: Destination[] = [p0, p1, p2, p3, p4, p5, p6, p7, p8, p9, p10, ar2];
    const [state, /*handlers*/] = useListState(suggestedDestinations);

    const destinationCards = state.map((destination, index) => {
        return (
            <Draggable draggableId={destination._id} index={index} key={destination._id}>
                {(provided, snapshot) => (
                    <div
                        className={cx(classes.item, { [classes.itemDragging]: snapshot.isDragging })}
                        {...provided.draggableProps}
                        {...provided.dragHandleProps}
                        ref={provided.innerRef}
                    >
                        <SuggestionItemCard destination={destination} isWishlist={false} />
                    </div>
                )}
            </Draggable>
        );
    });



    return (
        <>

            {/** Map Area */}
            <Container pt={25} h={"60%"}>
                <Map
                    reuseMaps
                    mapboxAccessToken={import.meta.env.VITE_MAPBOX_ACCESS_TOKEN}
                    initialViewState={{
                        longitude: -123.1207,
                        latitude: 49.2827,
                        zoom: 14
                    }}
                    style={{ width: "100%", height: "100%" }}
                    mapStyle="mapbox://styles/mapbox/streets-v9"
                    attributionControl={false}
                >


                    <Marker longitude={-123.1207} latitude={49.2827} anchor="bottom" >
                        <IconPin style={{ width: "30px", height: "30px" }} />
                    </Marker>
                    <AttributionControl customAttribution="Trek" />


                    <FullscreenControl />
                </Map>

            </Container>

            {/** Suggestion Area */}

            <ScrollAreaAutosize mah={"40%"} px={20} pt={20}>

                {/* <Stack>
                    <DestinationTripItemCard />
                    <SuggestionItemCard destination={p0} isWishlist={false} />
                </Stack> */}

                <Droppable droppableId="search" direction="vertical">
                    {(provided) => (
                        <div {...provided.droppableProps} ref={provided.innerRef}>
                            {destinationCards}
                            {provided.placeholder}
                        </div>
                    )}
                </Droppable>
            </ScrollAreaAutosize>
        </>
    )

}

export default SearchInterface;