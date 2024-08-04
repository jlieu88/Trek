import { Divider, TextInput, Title, Image, Center, Group, Textarea } from "@mantine/core";
import TrekIcon from "@assets/T-Initial-Dark.svg";
import { DatePickerInput } from "@mantine/dates";
import CurrencyAutocomplete from "@components/input-selects/CurrencyAutocomplete";
import { useState } from "react";



const AdvancedForm = (): JSX.Element => {


    const [currencyValue, setCurrencyValue] = useState("CAD");

    return (<>

        <Title order={3}>Advanced Trip Settings</Title>
        <Divider my="md" />
        <Group justify={"space-between"} w={"70%"}>
            <Title order={5}>Base Currency</Title>
            <CurrencyAutocomplete
                value={currencyValue}
                setValue={setCurrencyValue}
                props={{
                    radius: "xl",
                    w: "50%",
                    miw: "300px",
                    maw: "700px"
                }} />
        </Group>


        <Divider my="md" />


        <Title order={5}>Trip Owner</Title>


        <Divider my="md" />

        <Group justify={"space-between"} w={"70%"}>
            <Title order={5}>Trip Dates</Title>

            <DatePickerInput
                type="range"
                radius={"xl"}
                w={"50%"}
                miw={"300px"}
                maw={"700px"} />

        </Group>


        <Divider my="md" />

        <Title order={5}>Trip Main Image</Title>

        <Divider my="md" />

        <Group justify={"space-between"} w={"70%"}>
            <Title order={5}>Trip Description</Title>
            <Textarea
                radius={"xl"}
                w={"50%"}
                miw={"300px"}
                autosize
                minRows={5}
                maxRows={5}
                maw={"700px"} />
        </Group>
    </>)

};

export default AdvancedForm;