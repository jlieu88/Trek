const API_URL = 'http://localhost:3000/api/v1/';
const getTrips = async() => {
    const response = await fetch(`${API_URL}trips`, {
        method: 'GET'
    });
    return response.json();
};

const getTrip = async(uuid: string) => {
    const response = await fetch(`${API_URL}trips/uuid/${uuid}`, {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json'
        },
    });
    return await response.json();
}

// const put

export default {
    getTrips,
    getTrip
}
