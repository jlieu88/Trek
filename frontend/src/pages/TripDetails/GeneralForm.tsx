import { useState } from 'react';
import { Box, Button, NumberInput, TextInput } from "@mantine/core";
import { DatePickerInput } from '@mantine/dates';
import { IconCurrencyDollar } from '@tabler/icons-react';
import classes from "./GeneralForm.module.css";
import '@mantine/dates/styles.css';

// React component for the form accepting general information about a trip
const GeneralForm = (): JSX.Element => {
    return (
        <Box className={classes.spacer}>
            <h2 className={classes.title}>General</h2>
            <Button variant="outline" color="teal" size="lg" className={classes.submitButton}>
                Update Trip
            </Button><br/>

            <Box className={classes.leftBox}>
                <TextInput label="Trip Name" placeholder="Our Awesome Trip!" className={classes.input} />
                <TextInput label="Destination" placeholder="Where to?" className={classes.input} />
                <DateRangePicker />
                <BudgetPicker />
            </Box>
        </Box>
    );
}

// React component for Mantine's date picker, but allowing range selection
// Code attribution: Mantine documentation, https://mantine.dev/dates/date-picker/
const DateRangePicker = () : JSX.Element => {
    const [value, setValue] = useState<[Date | null, Date | null]>([null, null]);
    return <DatePickerInput label="Trip Dates" placeholder="Pick a date range" type="range" value={value} onChange={setValue} className={classes.input} />;
}

// React component for picking price ranges
const BudgetPicker = () : JSX.Element => {
    const dollarIcon = <IconCurrencyDollar style={{ width: "rem(12)", height: "rem(12)" }} />;
    return (
        <>
            <NumberInput 
                leftSectionPointerEvents="none"
                leftSection={dollarIcon}
                label="Total Budget"
                placeholder="Low estimate"
                className={classes.input}
                style={{display: "inline-block", width: "49.5%"}}
                hideControls
            />
            -
            <NumberInput 
                leftSectionPointerEvents="none"
                leftSection={dollarIcon}
                placeholder="High estimate"
                className={classes.input}
                style={{display: "inline-block", width: "49.5%"}}
                hideControls
            />
        </>
    );
}

export default GeneralForm;
