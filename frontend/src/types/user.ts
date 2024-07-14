import { BasicTrip } from "./trip";


export interface BasicUser {
    name: string;
    email: string;
    /** UUID */
    id: string;
    profilePicture: string;
}

export interface User extends BasicUser {
    /** Array of Basic Trip Interface */
    trips: BasicTrip[];
    /** Array of POI or Area IDs */
    saved_poi_area: string[];
    /** Array of POI or Area IDs */
    liked_poi_area: string[];
}