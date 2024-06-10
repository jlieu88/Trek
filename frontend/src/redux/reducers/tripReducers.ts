import {
    ADD_TODO_LIST,
    ADD_TRIP_BUDGET,
    ADD_TRIP_DATE_RANGE,
    ADD_TRIP_DESTINATION,
    ADD_TRIP_NAME,
    ADD_TRIP_TRAVELLER,
    UPDATE_TRIP_IMAGE_STORE
} from "../actions/actionTypes.ts";
import {TripActionTypes} from "../actions/TripActionTypes.ts";

const tripInitialState = {
    tripName: '',
    tripDestination: '',
    tripDateRange: '',
    tripBudget: { low: '', high: '' },
    tripImageStore: [],
    tripTravellers: [],
    tripTodoList: [],
}

const tripReducers = (state = tripInitialState, action: TripActionTypes) => {
    switch(action.type) {
        case ADD_TRIP_NAME: {
            return { ...state, tripName: action.payload };
        }
        case ADD_TRIP_DESTINATION: {
            return { ...state, tripDestination: action.payload };
        }
        case ADD_TRIP_DATE_RANGE: {
            return { ...state, tripDateRange: action.payload };
        }
        case ADD_TRIP_BUDGET: {
            return { ...state, tripBudget: { low: action.payload.low, high: action.payload.high }}
        }
        case UPDATE_TRIP_IMAGE_STORE: {
            return { ...state, tripImageStore: [...state.tripImageStore, action.payload] };
        }
        case ADD_TRIP_TRAVELLER: {
            return { ...state, tripTravellers: [...state.tripTravellers, action.payload] };
        }
        case ADD_TODO_LIST: {
            return { ...state, tripTodoList: [...state.tripTodoList, action.payload] };
        }
        default:
            return state;
    }
}

export default tripReducers;