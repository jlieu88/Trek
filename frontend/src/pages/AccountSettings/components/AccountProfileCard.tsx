import { Avatar, Text, Group, Card } from '@mantine/core';
import { IconAt, IconUser } from '@tabler/icons-react';
import classes from './UserInfoIcons.module.css';
import {useDispatch, useSelector} from "react-redux";
import {useEffect} from "react";
import {getAuthdUserAsync} from "../../../redux/users/thunks.ts";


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

export function AccountProfileCard() {
    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(getAuthdUserAsync());
    }, []);

    const profile = useSelector((state: {user: {self: user}}) => state.user.self);
    // console.log(profile);
    return (
        <div>
            <Card withBorder radius="md" p="xl" className={classes.card}>
                <Group wrap="nowrap">
                    <Avatar
                        src={profile.image && profile.image.picture}
                        size={120}
                        radius={120}
                        mx="auto"
                    />
                    <div>
                        <Text fz="xs" tt="uppercase" fw={700} c="dimmed">
                            User Account
                        </Text>

                        <Text fz="lg" fw={500} className={classes.name}>
                            {profile.name}
                        </Text>

                        <Group wrap="nowrap" gap={10} mt={5}>
                            <IconUser stroke={1.5} size="1rem" className={classes.icon} />
                            <Text fz="xs" c="dimmed">
                                {profile.username}
                            </Text>
                        </Group>

                        <Group wrap="nowrap" gap={10} mt={3}>
                            <IconAt stroke={1.5} size="1rem" className={classes.icon} />
                            <Text fz="xs" c="dimmed">
                                {profile.email}
                            </Text>
                        </Group>


                    </div>
                </Group>
            </Card>
        </div>
    );
}
