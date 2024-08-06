import AvatarStack from "@components/ably/components/AvatarStack";
import PageHero from "@components/PageHero";
import { Box, Button, List, TextInput } from "@mantine/core";
import { Trip } from "@trek-types/trip";
import { useContext, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { UserContext } from "../../App";
import { AppDispatch } from "../../redux/store";
import { getTripAsync, putTripAsync } from "../../redux/trips/thunks";



const TripTodoApp = () => {


    const dispatch = useDispatch<AppDispatch>();
    const tripUUID = useParams().uuid as string;
    const userContext = useContext(UserContext);
    const token = userContext.token;
    const trip = useSelector((state: { trip: { current: Trip } }) => state.trip.current);

    const tripTodo = useSelector((state: { trip: { current: Trip } }) => state.trip.current.todo);
    const [todo, setTodo] = useState(tripTodo);
    const [toAdd, setToAdd] = useState('');

    useEffect(() => {
        setTodo(tripTodo);
    }, [tripTodo]);

    function handleAdd() {
        const newTodo = [...todo, toAdd];
        setTodo(newTodo);
        setToAdd('');
        dispatch(putTripAsync({ uuid: trip._id, token: token, trip: { ...trip, todo: newTodo } }));
    }
    function handleDelete(i: number) {
        const newTodo = todo.filter((_, index) => {
            return index !== i
        });
        setTodo(newTodo);
        dispatch(putTripAsync({ uuid: trip._id, token: token, trip: { ...trip, todo: newTodo } }));
    }

    /** Set Page Title To "Trip To-Do" */
    useEffect(() => {
        document.title = "Trip To-Do";
    }, []);

    useEffect(() => {
        if (trip && trip._id === tripUUID) {
            return;
        }
        dispatch(getTripAsync({ uuid: tripUUID, token: token }));
    }, [dispatch, token]);


    return (<>
        <PageHero>
            Trip To-Do
            <AvatarStack />
        </PageHero>

        <Box m={"xl"}>
            <Box style={{ width: "calc(100%)" }}>
                <TextInput
                    label="Add a new attraction!"
                    placeholder="What to do?"
                    value={toAdd}
                    onChange={(event) => setToAdd(event.currentTarget.value)}
                    style={{ display: "inline-block", width: "50%" }} />
                <Button variant="light" color="lime" onClick={handleAdd}>Add item</Button>
            </Box>
            <List type="unordered" withPadding>
                {todo && todo.map((item, index) => <List.Item key={index} onClick={() => handleDelete(index)}>{item}</List.Item>)}
            </List>
        </Box></>)
}

export default TripTodoApp;