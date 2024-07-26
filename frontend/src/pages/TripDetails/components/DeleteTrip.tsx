import {Text, Button, Box} from '@mantine/core';
import { modals } from '@mantine/modals';
import classes from "./../Forms.module.css";
import {useDispatch} from "react-redux";
import {AppDispatch} from "../../../redux/store.ts";
import {deleteTripAsync} from "../../../redux/trips/thunks.ts";

function DeleteTrip() {
    const dispatch = useDispatch<AppDispatch>();

    const openDeleteModal = () =>
        modals.openConfirmModal({
            title: 'Delete your trip',
            centered: true,
            children: (
                <Text size="sm">
                    Are you sure you want to delete your trip? Once you delete it, all your trip data will be lost.
                </Text>
            ),
            labels: { confirm: 'Delete this trip', cancel: "No don't delete it" },
            confirmProps: { color: 'red' },
            onCancel: () => console.log('Cancel'),
            onConfirm: () => {
                dispatch(deleteTripAsync("0e971cb5-af41-4e39-a531-cbffffffffff"));
                console.log('Confirmed');
            },
        });

    return (
        <Box className={classes.spacer}>
            <h2 className={classes.title}>Delete trip</h2>
            <Box style={{width: "calc(100%)"}}>
                <Button className={classes.input} mt="20px" ml="20px" onClick={openDeleteModal} color="red">Delete trip</Button>
            </Box>
        </Box>
    );
}

export default DeleteTrip;
