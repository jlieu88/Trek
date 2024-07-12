const API_URL = 'http://localhost:3000/api/v1/';

interface settings {
    accountLimitedDeals: boolean,
    accountNewsletterNotifications: boolean,
    privateAccount: boolean
}
interface user {
    name: string,
    username: string,
    interests: string[],
    trips: [],
    image: {
        picture: string,
    },
    links: {type: string, url: string}[],
    settings: settings,
    description: string,
    email: string
}
const getAuthdUser = async() => {
    // console.log("jere");
    const response = await fetch(`${API_URL}users`, {
        method: 'GET'
    });
    // console.log("authd res");
    // console.log(response.json());
    return response.json();
}

const getUserSettings = async() => {
    const response = await fetch(`${API_URL}users/settings`, {
        method: 'GET'
    });
    return response.json();
}

const putUser = async(user: user) => {
    // console.log(user);
    // console.log("service^");
    const response = await fetch(`${API_URL}users/${user.username}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(user)
    });
    return await response.json();
}

const putUserSettings = async(username: string, settings: settings) => {
    console.log(settings);
    const response = await fetch(`${API_URL}users/${username}/settings`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(settings)
    });
    return await response.json();
}

export default {
    getAuthdUser,
    getUserSettings,
    putUser,
    putUserSettings
}
