import { useEffect, useMemo, useState } from 'react';
import { Container, } from '@mantine/core';
import { useSelector } from "react-redux";
import { useParams } from 'react-router-dom';
import MapboxTripMap from "./components/MapboxTripMap.tsx";
import { useSocket } from "../../hooks/UseSocket.ts";
import { useFetchMultipleDestinations } from "../../hooks/TripItem.tsx";
import { Marker } from "mapbox-gl";
import TripItemInfo from "./components/TripItemInfo.tsx";
import { TripItem } from "@trek-types/trip-item/tripItem.ts";
import { selectTrip } from '../../redux/selector/tripSelector.ts';


const TripMapApp = () => {

  const tripUUID = useParams().uuid as string;
  const trip = useSelector(selectTrip(tripUUID));


  const { itemList } = useSocket();

  const { destinationPairs, isLoading } = useFetchMultipleDestinations(itemList);
  const [markers, setMarkers] = useState<Array<{ marker: Marker, key: string }>>([]);

  const [selectedTripItem, setSelectedTripItem] = useState<TripItem>();
  useEffect(() => {
    console.log("Considering destination pairs");
    if (destinationPairs[0] && destinationPairs[0].tripItem && destinationPairs[0].tripItem.key) {
      console.log("We have a selected trip item!");
      console.log(destinationPairs[0].tripItem);
      setSelectedTripItem(destinationPairs[0].tripItem);
    }
  }, [destinationPairs]);

  function tripItemCallback(key: string) {
    const item = destinationPairs.filter((elt) => elt.tripItem.key === key);
    if (item.length === 1) {
      setSelectedTripItem(item[0].tripItem);
    }
  }

  useEffect(() => {
    if (!isLoading) {
      const tempMarkers = [];
      for (const destPair of destinationPairs) {
        const dest = destPair.destination;
        if (dest) {
          tempMarkers.push({
            marker: new Marker().setLngLat(dest.geometry as unknown as [number, number]),
            key: destPair.tripItem.key
          });
        }
      }

      setMarkers(tempMarkers);
    }
  }, [destinationPairs, isLoading]);




  /** Set Page Title To "Map" */
  useEffect(() => {
    document.title = "Map";
  });

  const tripMap = useMemo(() => <MapboxTripMap markers={markers} callback={tripItemCallback} />, [markers]);


  if (trip) {
    return (
      <>
        <div className="flex flex-col">
          <Container h={500} className={"w-full"}>
            {tripMap}
          </Container>

          {
            selectedTripItem &&
            <TripItemInfo selected={selectedTripItem} />
          }

        </div>
      </>
    )
  } else {
    return (
      <></>
    )
  }

}

export default TripMapApp;
