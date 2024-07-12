import { Card, Group, Switch, Text } from '@mantine/core';
import classes from './SwitchesCard.module.css';
import {useDispatch, useSelector} from "react-redux";
import {useEffect, useState} from "react";
import {getUserSettingsAsync, putUserSettingsAsync} from "../../../redux/users/thunks.ts";

interface user {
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
interface settings {
    accountLimitedDeals: boolean,
    accountNewsletterNotifications: boolean
}
const EmailNotificationToggles = () => {
    const dispatch = useDispatch();
    useEffect(() => {
        dispatch(getUserSettingsAsync());
    }, []);
    const account = useSelector((state: {user: {settings: settings}}) => state.user.settings);
    console.log(account);
    console.log(account.accountLimitedDeals);
    console.log(account.accountNewsletterNotifications);
    const username = useSelector((state: {user: {self: user}}) => state.user.self.username);
    const [data, setData] = useState([
        {
            title: 'Limited Time Travel Deals',
            description: 'Be the first to know limited time travel deals!',
            state: account.accountLimitedDeals
        },
        {
            title: 'Travel Newsletter',
            description: 'Recommendations for best travel tips by us and the community.',
            state: account.accountNewsletterNotifications
        },
    ]);
    console.log(data);
    useEffect(() => {
       setData([
           {
               title: 'Limited Time Travel Deals',
               description: 'Be the first to know limited time travel deals!',
               state: account.accountLimitedDeals
           },
           {
               title: 'Travel Newsletter',
               description: 'Recommendations for best travel tips by us and the community.',
               state: account.accountNewsletterNotifications
           },
       ]);
    }, [account]);

    function handleSwitchChange(index: number) {
        const newSettings = {
            accountLimitedDeals: data[0].state,
            accountNewsletterNotifications: data[1].state
        }
        if (index === 0) {
            newSettings.accountLimitedDeals = !newSettings.accountLimitedDeals;
        } else if (index === 1) {
            newSettings.accountNewsletterNotifications = !newSettings.accountNewsletterNotifications;
        }
        setData([
            {
                title: 'Limited Time Travel Deals',
                description: 'Be the first to know limited time travel deals!',
                state: newSettings.accountLimitedDeals
            },
            {
                title: 'Travel Newsletter',
                description: 'Recommendations for best travel tips by us and the community.',
                state: newSettings.accountNewsletterNotifications
            },
        ]); // need this for responsiveness

        dispatch(putUserSettingsAsync({username: username, settings: newSettings}));
    }

    const items = data.map((item, index) => {
        console.log(item);
        return (
            <Group justify="space-between" className={classes.item} wrap="nowrap" gap="xl" key={item.title}>
                <div>
                    <Text>{item.title}</Text>
                    <Text size="xs" c="dimmed">
                        {item.description}
                    </Text>
                </div>
                <Switch checked={item.state} onLabel="ON" offLabel="OFF" className={classes.switch}
                        onChange={() => handleSwitchChange(index)} size="lg"/>
            </Group>
        );
    });


    return (<>
        <Card withBorder radius="md" p="xl" className={classes.card}>
            <Text fz="lg" className={classes.title} fw={500}>
                Email Notification Settings
            </Text>
            <Text fz="xs" c="dimmed" mt={3} mb="xl">
                Choose what notifications you want to receive by email
            </Text>
            {items}
        </Card>
    </>);
}

export default EmailNotificationToggles;
