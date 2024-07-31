import {useContext, useEffect, useMemo, useState} from 'react';
import {Container, } from '@mantine/core';
import {useDispatch, useSelector} from "react-redux";
import {getTripAsync} from "../../redux/trips/thunks.ts";
import {Trip} from "@trek-types/trip.ts";
import {AppDispatch} from '../../redux/store.ts';
import { useAuth0 } from '@auth0/auth0-react';
import { UserContext } from '../../App.tsx';
import {useParams} from 'react-router-dom';
import MapboxTripMap from "./components/MapboxTripMap.tsx";
import {useSocket} from "../../hooks/UseSocket.ts";
import {useFetchMultipleDestinations} from "../../hooks/TripItem.tsx";
import {Marker} from "mapbox-gl";
import TripItemInfo from "./components/TripItemInfo.tsx";
import {TripItem} from "@trek-types/trip-item/tripItem.ts";


const TripMapApp = () => {

  const { isAuthenticated } = useAuth0();
  const userContext = useContext(UserContext);

  const dispatch = useDispatch<AppDispatch>();
  const tripUUID = useParams().uuid;

  useEffect(() => {
    if (isAuthenticated && tripUUID) {
      dispatch(getTripAsync({ uuid: tripUUID, token: userContext.token }));
    }
  }, [dispatch, isAuthenticated, userContext]);

  // const trip = useSelector((state: State) => state.trip);
  const trip = useSelector((state: {trip: {current: Trip}}) => state.trip.current);


  const {itemList} = useSocket();

  const { destinationPairs, isLoading }= useFetchMultipleDestinations(itemList);
  const [markers, setMarkers] = useState<Array<{marker: Marker, key: string}>>([]);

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


  if (trip.owner != "") {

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
        <div className="flex h-screen items-center justify-center text-center text-7xl font-bold text-red-800">
          Either you are not authenticated, or this trip is private!
        </div>
    )
  }

}

export default TripMapApp;
