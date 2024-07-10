import { Box, Button, List, TextInput } from "@mantine/core";
import classes from "./Forms.module.css";
import {useDispatch, useSelector} from "react-redux";
import {useEffect} from "react";
import {getTripAsync} from "../../redux/trips/thunks.ts";

interface trip {
    tripTodoList: string[]
}

// React component for listing all the people already in the trip, and for adding more if necessary
const TodoForm = (): JSX.Element => {
    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(getTripAsync("temp"));
    }, []);

    const tripTodo = useSelector((state: {trip: {current: trip}}) => state.trip.current.tripTodoList);

    console.log(tripTodo);
    // tripTodo.map((item) => console.log(item));
    return (
        <Box className={classes.spacer}>
            <h2 className={classes.title}>Todo-list</h2>
            <Box style={{width: "calc(100%)"}}>
                <TextInput label="Add a new attraction!" placeholder="What to do?" className={classes.input} style={{display: "inline-block", width: "50%"}} />
                <Button variant="light" color="lime">Add item</Button>
            </Box>
            <List type="unordered" withPadding>
                {/*{tripTodo.map((item) => <List.Item>{item}</List.Item>)}*/}
                {/*above line is broken for some reason*/}
                {tripTodo}
            </List>
        </Box>
    );
}

export default TodoForm;
