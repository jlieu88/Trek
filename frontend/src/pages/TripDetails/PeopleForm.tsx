import { Box, Button, Grid, Modal, TagsInput, TextInput } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import classes from "./Forms.module.css";
import ProfileBanner from "./components/ProfileBanner";
import { useDispatch, useSelector } from "react-redux";
import { Trip } from "@trek-types/trip.ts";
import { User } from "@trek-types/user.ts"
import {useContext, useEffect, useState} from "react";
import {getUserBySubAsync, getUserByUsernameAsync} from "../../redux/users/thunks.ts";
import UsersService from '../../redux/users/service.ts';
import { AppDispatch } from "../../redux/store.ts";
import { clearRequested } from "../../redux/users/reducers.ts";
import {putTripAsync} from "../../redux/trips/thunks.ts";
import {useAuth0} from "@auth0/auth0-react";
import {UserContext} from "../../App.tsx";
import {useParams} from "react-router-dom";

// React component for listing all the people already in the trip, and for adding more if necessary
const PeopleForm = (): JSX.Element => {
    const dispatch = useDispatch<AppDispatch>();
    // trip should already be GET'ed through the general form
    const trip = useSelector((state: { trip: { current: Trip } }) => state.trip.current);
    useEffect(() => {
        dispatch(clearRequested());
        if (trip.members === undefined) return;
        for (const sub of trip.members) {
            if(sub && sub !== trip.owner) {
                dispatch(getUserBySubAsync(sub));
            }
        }
    }, [dispatch, trip.members]);

    const companions = useSelector((state: { user: { requestedUsers: User[] } }) => state.user.requestedUsers);
    const [cards, setCards] = useState(new Array<JSX.Element>());
    useEffect(() => {
        setCards(
            companions && companions.map((user, index) => (
                <Grid.Col span={4} key={index}>
                    <ProfileBanner
                        imgSrc={user.image}
                        username={user.username}
                        contact={user.email}
                        funfact={user.description}
                    />
                </Grid.Col>
            ))
        )
    }, [companions]);

    return (
        <Box className={classes.spacer}>
            <h2 className={classes.title}>People</h2>
            <Grid className={classes.memberSpacer}>
                {cards}
                <Grid.Col span={4}>
                    <ShareTripModal />
                </Grid.Col>
            </Grid>
        </Box>
    );
};

// React component for a button with an "add" symbol
const ShareTripModal = (): JSX.Element => {
    const tripUUID = useParams().uuid;
    const dispatch = useDispatch<AppDispatch>();
    const token = useContext(UserContext).token;

    const {isAuthenticated, getAccessTokenSilently} = useAuth0();
    // let token = "";

    const trip = useSelector((state: { trip: { current: Trip } }) => state.trip.current);
    const [usernames, setUsernames] = useState(trip.nonOwnerUsers?.map(user => user.username));
    const [opened, { open, close }] = useDisclosure(false);

    useEffect(() => {
        const usernames = trip.nonOwnerUsers
            ?.filter(user => user.sub !== trip.owner)
            .map(user => user.username);
        setUsernames(usernames);
    }, [trip.nonOwnerUsers]);

    // useEffect(() => {
    //     console.log("getting token");
    //     (async () => {
    //         token = await getAccessTokenSilently()
    //     })()
    // }, [isAuthenticated])

    function handleMemberEdit(newMembers: string[]) {
        setUsernames(newMembers);
        // dispatch(putTripAsync({
        //     token: token,
        //     uuid: trip._id,
        //     trip: {...trip, members: newMembers}
        // }));
    }

    async function handleSubmit() {
        const oldUsers = trip.nonOwnerUsers
            ?.filter(user => user.sub !== trip.owner)
            .map(user => user.username);
        const members = [];
        for (const username of usernames) {
            /*
            if username is in old users, push sub to members
            else fetch sub from backend, push to members
            PUT all to trip
             */
            if (oldUsers?.includes(username)) {
                members.push(trip.nonOwnerUsers?.find(user => user.username === username)?.sub);
            } else {
                try {
                    const user = await UsersService.getUserByUsername(username);
                    console.log(user);
                    members.push(user.sub);
                } catch (e) {
                    console.log(username + " does not exist!");
                }
            }
        }
        console.log(members);
        console.log(token);
        dispatch(putTripAsync({token: token, uuid: tripUUID, trip: {...trip, members: members}}));
    }

    return (
        <>
            <Modal opened={opened} onClose={close} title="Share Trip" centered>
                <Box style={{padding: "0em 1em"}}>
                    {/* <TextInput label="Add new member" placeholder="Member username" className={classes.modalInput} />
                    <TextInput label="Remove member" placeholder="Member username" className={classes.modalInput} /> */}
                    <TagsInput
                        label="Edit members in trip"
                        value={usernames && usernames.filter((member) => member !== trip.owner)}
                        onChange={handleMemberEdit}
                    />
                    <TextInput label="Set new owner" placeholder="Member username" classNames={{root: classes.importantModalInput}} />
                    <Button className={classes.modalInput} style={{float: "right", marginBottom: "1em"}} onClick={handleSubmit}>Submit</Button>
                </Box>
            </Modal>

            <Button variant="light" color="lime" onClick={open} fullWidth>Edit</Button>
        </>
    );
}

export default PeopleForm;
