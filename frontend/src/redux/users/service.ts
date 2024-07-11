const API_URL = 'http://localhost:3000/api/v1/';

const getAuthdUser = async() => {
    console.log("jere");
    const response = await fetch(`${API_URL}users`, {
        method: 'GET'
    });
    console.log("authd res");
    // console.log(response.json());
    return response.json();
}

const getUserSettings = async() => {
    const response = await fetch(`${API_URL}users/settings`, {
        method: 'GET'
    });
    return response.json();
}

export default {
    getAuthdUser,
    getUserSettings
}
