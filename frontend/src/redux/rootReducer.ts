import { combineReducers } from "redux";
import tripReducers from "./trips/reducers.ts";

const rootReducer = combineReducers({
    trip: tripReducers,
})

export default rootReducer;

