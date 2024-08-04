import { Box, Button, Divider, Grid, Modal, TagsInput, TextInput, Title } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import classes from "./Forms.module.css";
import ProfileBanner from "./ProfileBanner.tsx";
import { useDispatch, useSelector } from "react-redux";
import { Trip } from "@trek-types/trip.ts";
import { BasicUser, User } from "@trek-types/user.ts";
import { useContext, useEffect, useState } from "react";
import UsersService from "../../../redux/users/service.ts";
import { AppDispatch } from "../../../redux/store.ts";
import { putTripAsync } from "../../../redux/trips/thunks.ts";
import { UserContext } from "../../../App.tsx";
import { useParams } from "react-router-dom";
import { selectTrip } from "../../../redux/selector/tripSelector.ts";

// React component for listing all the people already in the trip, and for adding more if necessary
const PeopleForm = (): JSX.Element => {
    const tripUUID = useParams().uuid || "";
    const nonOwnerUsers: BasicUser[] = (useSelector(selectTrip(tripUUID))?.nonOwnerUsers || []) as User[];
    const ownerUser: BasicUser = (useSelector(selectTrip(tripUUID))?.ownerUser) as User;
    const [companions, setCompanions] = useState<User[]>([]);
    const members = [...nonOwnerUsers, ownerUser];

    const fetchCompanions = async () => {
        const companionsData = await Promise.all(members.map(async member => {
            return await UsersService.getUserBySub(member.sub);
        }));
        setCompanions(companionsData);
    };

    useEffect(() => {
        fetchCompanions();
    }, [nonOwnerUsers, ownerUser]);

    useEffect(() => {
        setCards(
            companions.map((user, index) => (
                <Grid.Col span={4} key={index}>
                    <ProfileBanner
                        imgSrc={user.image}
                        username={user.username}
                        contact={user.email}
                        funfact={user.description}
                    />
                </Grid.Col>
            ))
        );
    }, [companions]);

    const [cards, setCards] = useState<JSX.Element[]>([]);

    return (
        <>
            <Title order={3}>Trip Companions</Title>
            <Divider my="md" />
            <Grid className={classes.memberSpacer}>
                {cards}
                <Grid.Col span={4}>
                    <ShareTripModal onUpdate={fetchCompanions} />
                </Grid.Col>
            </Grid>
        </>
    );
};

// React component for a button with an "add" symbol
const ShareTripModal = ({ onUpdate }: { onUpdate: () => void }): JSX.Element => {
    const tripUUID = useParams().uuid as string;
    const dispatch = useDispatch<AppDispatch>();
    const token = useContext(UserContext).token;

    const trip = useSelector((state: { trip: { current: Trip } }) => state.trip.current);
    const [usernames, setUsernames] = useState(trip.nonOwnerUsers?.map(user => user.username) || []);
    const [opened, { open, close }] = useDisclosure(false);

    useEffect(() => {
        const newUsernames = trip.nonOwnerUsers
            ?.filter(user => user.sub !== trip.owner)
            .map(user => user.username) || [];
        setUsernames(newUsernames);
    }, [trip.nonOwnerUsers, trip.owner]);

    const handleMemberEdit = (newMembers: string[]) => {
        setUsernames(newMembers);
    };

    const handleSubmit = async () => {
        const oldUsers = trip.nonOwnerUsers
            ?.filter(user => user.sub !== trip.owner)
            .map(user => user.username) || [];
        const members: string[] = [];
        for (const username of usernames) {
            if (oldUsers.includes(username)) {
                members.push(trip.nonOwnerUsers?.find(user => user.username === username)?.sub || "");
            } else {
                try {
                    const user = await UsersService.getUserByUsername(username);
                    members.push(user.sub);
                } catch (e) {
                    console.log(username + " does not exist!");
                }
            }
        }
        await dispatch(putTripAsync({ token: token, uuid: tripUUID, trip: { ...trip, members } }));
        onUpdate();
        close();
    };

    return (
        <>
            <Modal opened={opened} onClose={close} title="Share Trip" centered>
                <Box style={{ padding: "0em 1em" }}>
                    <TagsInput
                        label="Edit members in trip"
                        value={usernames.filter((member) => member !== trip.owner)}
                        onChange={handleMemberEdit}
                    />
                    <TextInput
                        label="Set new owner"
                        placeholder="Member username"
                        classNames={{ root: classes.importantModalInput }}
                    />
                    <Button className={classes.modalInput} style={{ float: "right", marginBottom: "1em" }} onClick={handleSubmit}>
                        Submit
                    </Button>
                </Box>
            </Modal>

            <Button variant="light" color="lime" onClick={open} fullWidth>
                Edit
            </Button>
        </>
    );
};

export default PeopleForm;
