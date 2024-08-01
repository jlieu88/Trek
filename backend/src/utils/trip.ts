import { tripModel } from "../routes/mongodb/schemas/tripModel";
import * as Y from 'yjs';

export async function fetchTripItemsFromDatabase(roomId: string): Promise<Y.Doc> {
    const trip = await tripModel.findById(roomId);
    // console.log(JSON.stringify(trip.trip_items));
    if (trip && trip.trip_items) {
        // Convert trip_items to a Yjs-compatible format (Uint8Array)
        // console.log("A");
        const ydoc = new Y.Doc();
        // console.log("B");
        const yArray = ydoc.getArray('items');
        // console.log("C");
        const tripItemsWithoutNotes = trip.trip_items.map((item: any) => {
            return {
                _id: item._id,
                key: item.key,
                item_id: item.item_id,
                item_type: item.item_type,
                date: item.date,
                budget: item.budget,
            }
        });

        // console.log(JSON.stringify(tripItemsWithoutNotes));

        yArray.insert(0, JSON.parse(JSON.stringify(tripItemsWithoutNotes))); // Insert trip items into the Yjs array
        // console.log("Fetched trip items from database. Nice!");
        return ydoc;
    }
    throw new Error("Trip not found in database!");
}

export const pushTripItemsToDatabase = async (roomId: string, ydoc: Y.Doc) => {
    const yArray = ydoc.getArray('items');
    const tripItems = yArray.toArray();
    const tripItemsDeserialized = deserializeTripItems(tripItems);

    await tripModel.findByIdAndUpdate(roomId, { trip_items: tripItemsDeserialized }, { upsert: true });
}

export const deserializeTripItems = (tripItems: any[]): any[] => {
    return tripItems.map((item) => {
        const newItem = { ...item };

        if (item.date) {
            newItem.date = {};
            if (item.date.start) {
                newItem.date.start = new Date(item.date.start);
            }
            if (item.date.end) {
                newItem.date.end = new Date(item.date.end);
            }
        }

        return newItem;
    });
}