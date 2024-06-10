import {
    ADD_PROFILE_BIO,
    ADD_PROFILE_CURRENT_LOCATION,
    ADD_PROFILE_HOME,
    ADD_PROFILE_INTEREST,
    ADD_PROFILE_NAME,
    ADD_PROFILE_PICTURE,
    ADD_PROFILE_SOCIAL_ACCOUNT,
    REMOVE_PROFILE_INTEREST,
} from "../actions/actionTypes.ts";

import {ProfileActionTypes} from "../actions/ProfileActionType.ts";

const initialProfileState = {
    profilePicture: '',
    profileName: '',
    profileHome: '',
    profileCurrentLocation: '',
    profileBio: '',
    profileInterests: [],
    socialAccounts: {
        Facebook: '',
        Instagram: '',
        Twitter: '',
        Youtube: '',
    },
}

const profileReducers = (state = initialProfileState, action: ProfileActionTypes) => {
    switch(action.type) {
        case ADD_PROFILE_PICTURE: {
            return { ...state, profilePicture: action.payload };
        }
        case ADD_PROFILE_NAME: {

            return { ...state, profileName: action.payload };
        }
        case ADD_PROFILE_HOME: {

            return { ...state, profileHome: action.payload };
        }
        case ADD_PROFILE_CURRENT_LOCATION: {

            return { ...state, profileCurrentLocation: action.payload };
        }
        case ADD_PROFILE_BIO: {

            return { ...state, profileBio: action.payload };
        }
        case ADD_PROFILE_INTEREST: {

            return { ...state, profileInterests: [...state.profileInterests, action.payload] };
        }
        case REMOVE_PROFILE_INTEREST: {
            return { ...state, profileInterests: state.profileInterests.filter(
                    interest => interest !== action.payload
                )};
        }
        case ADD_PROFILE_SOCIAL_ACCOUNT: {
            return { ...state, [action.payload.accountType]: action.payload.url };
        }
        default:
            return state;
    }
}

export default profileReducers;