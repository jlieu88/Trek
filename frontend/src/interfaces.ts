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

export type {Settings, User}
