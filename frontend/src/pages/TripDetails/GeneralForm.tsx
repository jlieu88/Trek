import {useContext, useEffect, useState} from 'react';
import {Box, Button, Group, /*NumberInput*/ TagsInput, Text, Textarea, TextInput} from "@mantine/core";
import { DatePickerInput } from '@mantine/dates';
import { Dropzone } from '@mantine/dropzone';
import { /*IconCurrencyDollar*/ IconUpload, IconPhoto, IconX } from '@tabler/icons-react';
import classes from "./Forms.module.css";
import '@mantine/dates/styles.css';
import '@mantine/dropzone/styles.css';
import {useDispatch, useSelector} from "react-redux";
import {getTripAsync, /*putTripAsync*/} from "../../redux/trips/thunks.ts";
import {Trip} from "@trek-types/trip.ts";
import {AppDispatch} from '../../redux/store.ts';
import {useParams} from "react-router-dom";
import { useAuth0 } from '@auth0/auth0-react';
import { UserContext } from '../../App.tsx';

const megaList = ["Vancouver, BC", "Toronto, ON", "Shanghai, China", "São Pãulo, Brazil", "Seoul, South Korea", "Paris, France", "Barcelona, Spain", "Milan, Italy", "Luxembourg"];

// React component for the form accepting general information about a trip
const GeneralForm = (): JSX.Element => {
    const tripUUID = useParams().uuid as string;
    const dispatch = useDispatch<AppDispatch>();
    const { isAuthenticated } = useAuth0();
    const userContext = useContext(UserContext);
    const token = userContext.token;

    useEffect(() => {
        if (isAuthenticated) {
          dispatch(getTripAsync({uuid: tripUUID, token: token}));
        }
    }, [dispatch, isAuthenticated, token]);

    const trip = useSelector((state: {trip: {current: Trip}}) => state.trip.current);
    const [dests, setDests] = useState(trip.dest);
    const [value, setValue] = useState<[Date | null, Date | null]>(
        trip.date ?
            [new Date(trip.date.start), new Date(trip.date.end)]
            : [null, null]
    );
    // const [budgetLow, setBudgetLow] = useState<string | number>(trip.budget.low);
    // const [budgetHigh, setBudgetHigh] = useState<string | number>(trip.budget.high);

    useEffect(() => {
        setDests(trip.dest);
        setValue([new Date(trip.date ? trip.date.start : 0), new Date(trip.date ? trip.date.end : 0)]);
        // setBudgetLow(trip.budget.low);
        // setBudgetHigh(trip.budget.high);
    }, [trip]);

    function handleSubmit() {
    //     const toPut: Trip = {
    //         ...trip,
    //         dest:dests,
    //         // budget: {low: Number(budgetLow), high: Number(budgetHigh)},
    //         // date: {
    //             // start: value[0] === null ? 0 : Math.floor(value[0].getTime() / 1000),
    //             // end: value[1] === null ? 0 : Math.floor(value[1].getTime() / 1000)
    //         // }
    //     };
    //     // console.log(toPut);
    //     void toPut;
    //     // dispatch(putTripAsync({uuid: trip._id, trip: toPut}));
    }

    return (
        <Box className={classes.spacer}>
            <Box className={classes.leftBox}>
                <h2 className={classes.title}>General</h2>
            </Box>
            <Box className={classes.rightBox}>
                <Button variant="outline" color="teal" size="lg" onClick={handleSubmit} className={classes.submitButton}>
                    Update Info
                </Button><br/>
            </Box>

            <Box className={classes.leftBox}>
                <TextInput label="Trip Name" placeholder={trip.name === "" ? "Our awesome trip!" : ""} value={trip.name} className={classes.input} />
                <Textarea
                    label="Trip Description"
                    placeholder={trip.desc === "" ? "Our trip that goes to..." : ""}
                    value={trip.desc}
                    className={classes.input} />
                <TagsInput
                    // TODO: change how this works once Destinations API is implemented
                    label="Destinations"
                    placeholder={dests && dests.length > 0 ? "" : "Where would you like to go?"}
                    data={megaList}
                    value={dests}
                    onChange={(newDests) => {setDests(newDests)}}
                    className={classes.input}
                    />
                <DateRangePicker value={value} setValue={setValue} />
                {/*<BudgetPicker low={budgetLow} high={budgetHigh} setLow={setBudgetLow} setHigh={setBudgetHigh} />*/}
            </Box>
            <Box className={classes.rightBox}>
                <ImageSubmission />
            </Box>
        </Box>
    );
}

// React component for Mantine's date picker, but allowing range selection
// Code attribution: Mantine documentation, https://mantine.dev/dates/date-picker/
const DateRangePicker = ({value, setValue}: {
    value: [Date | null, Date | null],
    setValue: React.Dispatch<React.SetStateAction<[Date | null, Date | null]>>
}): JSX.Element => {
    return <DatePickerInput label="Trip Dates" placeholder="Pick a date range" type="range" value={value} onChange={setValue} className={classes.input} />;
}

// React component for picking price ranges
// const BudgetPicker = ({low, high, setLow, setHigh}: {
//     low: string | number,
//     high: string | number,
//     setLow: React.Dispatch<React.SetStateAction<string | number>>,
//     setHigh: React.Dispatch<React.SetStateAction<string | number>>
// }): JSX.Element => {
//     const dollarIcon = <IconCurrencyDollar className={classes.dollarSignIcon} />;
//     return (
//         <Box className={classes.imageSubmissionSpacer}>
//             Total Budget <br/>
//             <NumberInput
//                 leftSectionPointerEvents="none"
//                 leftSection={dollarIcon}
//                 placeholder="Low estimate"
//                 value={low}
//                 onChange={setLow}
//                 className={classes.input}
//                 style={{ display: "inline-block", width: "calc(50% - 5px)", padding: "0em 1em 1em 0em" }}
//                 hideControls
//             />
//             -
//             <NumberInput
//                 leftSectionPointerEvents="none"
//                 leftSection={dollarIcon}
//                 placeholder="High estimate"
//                 value={high}
//                 onChange={setHigh}
//                 className={classes.input}
//                 style={{ display: "inline-block", width: "calc(50% - 5px)", padding: "0em 0em 1em 1em" }}
//                 hideControls
//             />
//         </Box>
//     );
// }

// Mantine component for an image dropbox and image preview
// Code attribution: Mantine documentation, https://mantine.dev/x/dropzone/
const ImageSubmission = (): JSX.Element => {
    const MAX_IMAGE_SIZE: number = 5 * (1024 ** 2);

    return (
        <Box className={classes.imageSubmissionSpacer}>
            Image Upload
            <Dropzone
                onDrop={(files) => console.log("accepted files", files)}
                onReject={(files) => console.log("rejected files", files)}
                maxSize={MAX_IMAGE_SIZE}
                accept={["image/png", "image/jpeg", "image/sgv+xml", "image/gif"]}
                multiple={false}
                className={classes.dropZone}
            >
                <Group gap="xl" mih={220} style={{ pointerEvents: "none" }}>
                    <Dropzone.Accept>
                        <IconUpload className={classes.uploadIcon} stroke={1.5} />
                    </Dropzone.Accept>
                    <Dropzone.Reject>
                        <IconX className={classes.rejectIcon} stroke={1.5} />
                    </Dropzone.Reject>
                    <Dropzone.Idle>
                        <IconPhoto className={classes.photoIcon} stroke={1.5} />
                    </Dropzone.Idle>

                    <div>
                        <Text size="lg" inline>
                            Drag images here or click to select image file
                        </Text>
                        <Text size="sm" c="dimmed" inline mt={7}>
                            Your file should not exceed 5mb
                        </Text>
                    </div>
                </Group>
            </Dropzone>
        </Box>
    );
}

export default GeneralForm;
