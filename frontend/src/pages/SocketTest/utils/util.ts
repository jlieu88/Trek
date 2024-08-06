// import { useState, useEffect, useRef } from "react";
// import { TripItemWithoutIndex } from "../YjsSocketTestApp";
// import { useLazyGetDestinationQuery } from '../../../redux/services/payloadApi';
// import { Destination } from "@trek-types/destination";

// export type TripItemWithDestination = { tripItem: TripItemWithoutIndex; destination: Destination | null | undefined };

// export const useFetchMultipleDestinations = (tripItems: TripItemWithoutIndex[]) => {
//     const [destinationPairs, setDestinationPairs] = useState<TripItemWithDestination[]>([]);
//     const [error, setError] = useState(null);
//     const [isLoading, setIsLoading] = useState(true);
//     const [trigger] = useLazyGetDestinationQuery();
//     // local cache to store the fetched destinations by item_id
//     const cacheRef = useRef<Map<string, Destination | null>>(new Map());

//     useEffect(() => {
//         if (tripItems.length > 0) {
//             setIsLoading(true);
//             Promise.all(tripItems.map(async (item) => {
//                 if (cacheRef.current.has(item.item_id)) {
//                     return { tripItem: item, destination: cacheRef.current.get(item.item_id) };
//                 } else {
//                     try {
//                         const destination = await trigger(item.item_id).unwrap();
//                         cacheRef.current.set(item.item_id, destination);
//                         if (!destination) {
//                             return { tripItem: item, destination: null };
//                         } else {
//                             return { tripItem: item, destination };
//                         }
//                     } catch (fetchError) {
//                         return { tripItem: item, destination: null }; // or handle the error differently
//                     }
//                 }
//             }))
//                 .then(pairs => setDestinationPairs(pairs))
//                 .catch(setError)
//                 .finally(() => setIsLoading(false));
//         }
//     }, [tripItems, trigger]);

//     return { destinationPairs, isLoading, error };
// };

// export interface SerializedTripItem {
//     item_id: string;
//     start_time: string;
//     end_time: string;
// }

// export const deserializeTripItems = (tripItems: SerializedTripItem[]): TripItemWithoutIndex[] => {

//     return tripItems.map((item) => {
//         return {
//             ...item,
//             start_time: new Date(item.start_time),
//             end_time: new Date(item.end_time),
//         } as TripItemWithoutIndex;
//     });

// };

