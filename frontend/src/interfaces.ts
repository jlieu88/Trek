interface Settings {
    [key: string]: boolean;
    accountLimitedDeals: boolean,
    accountNewsletterNotifications: boolean
    privateAccount: boolean
}
interface User {
    _id: string,
    name: string,
    username: string,
    interests: string[],
    image: {
        picture: string,
        _id: string
    },
    links: {
        type: string,
        url: string
    }[],
    description: string,
    currentlyAt: string,
    home: string,
    email: string
}

interface Trip {
    _id: string,
    name: string,
    desc: string,
    destination: string,
    notes: string,
    budget: {low: number, high: number},
    date: {start: number, end: number},
    todo: string[],
    url: string,
    owner: string,
    members: string[],
    private: boolean,
    expenditures: [],
    image: {
       source: string,
       _id: string,
    },
    destinations: {
        title: string,
        address: string,
        date: {start: number, end: number},
        transportation: {
            type: string,
            distance: number,
            time: number,
            cost: number
        }
    }[] // TODO define destinations
}

export type {Settings, User, Trip}
