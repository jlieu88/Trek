import { Divider, TextInput, Title, Image, Center, Group, Textarea } from "@mantine/core";
import TrekIcon from "@assets/T-Initial-Dark.svg";
import { DatePickerInput } from "@mantine/dates";



const GeneralForm = (): JSX.Element => {


    return (<>

        <Title order={3}>General Trip Settings</Title>
        <Divider my="md" />
        <Group justify={"space-between"} w={"70%"}>
            <Title order={5}>Trip Name</Title>
            <TextInput
                radius="xl"
                w={"50%"}
                miw={"300px"}
                maw={"700px"}
                inputSize="xl"
                required
                leftSection={
                    <Center
                        h={"100%"}
                        w={"100%"}
                        bg={"gray.3"}
                        className="w-64 h-32 rounded-l-full">
                        <Image h={"50%"} src={TrekIcon} />
                    </Center>} /></Group>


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

export default GeneralForm;