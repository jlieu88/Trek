
import { useEffect, useState } from "react";
import { Button, Container, Flex, NativeSelect, rem, TagsInput, TextInput, Title } from "@mantine/core";
import { useForm } from "@mantine/form";
import Progress from "./components/Progress";

const CreateTripApp = () => {

    /** Set Page Title To "User Profile" */
    useEffect(() => {
        document.title = "User Profile";
    }, []);


    const [active, setActive] = useState(0);

    const form = useForm({
        mode: 'uncontrolled',
        initialValues: {
            startLocation: '',
            tripLocation: '',
            isBudgetTrip: true,
            maxBudget: 1000,
            tripName: '',
            tripShareToEmail: [] as string[],
        },

        validate: {
            tripShareToEmail: (value) =>
                Array.isArray(value) && value.every((email) => /^\S+@\S+$/.test(email))
                    ? null
                    : 'Invalid email(s) in the list',
        },
    });

    const currency = [
        { value: 'cad', label: '🇨🇦 CAD' },
        { value: 'eur', label: '🇪🇺 EUR' },
        { value: 'usd', label: '🇺🇸 USD' },
        { value: 'gbp', label: '🇬🇧 GBP' },
        { value: 'aud', label: '🇦🇺 AUD' },
    ];

    const currencySelect = (
        <NativeSelect
            data={currency}
            rightSectionWidth={28}
            styles={{
                input: {
                    fontWeight: 500,
                    borderTopLeftRadius: 0,
                    borderBottomLeftRadius: 0,
                    width: rem(92),
                    marginRight: rem(-2),
                },
            }}
        />
    );

    return (
        <>
            <Container fluid p={100} px={250} pb={500}>
                <Progress active={active} />

                <form onSubmit={form.onSubmit((values) => console.log(values))}>

                    <Container fluid px={125} py={50}>
                        {/** Section 0 - Display on active=0 */}
                        {active === 0 && (
                            <>
                                <Title order={2} mb={15}>Where do you want to go?</Title>
                                <TextInput
                                    label="Start Location"
                                    description="Where you will start your trip?"
                                    key={form.key('startLocation')}
                                    {...form.getInputProps('startLocation')}
                                />
                                <TextInput
                                    label="Trip Destination"
                                    description="If you have multiple destinations you can add them later"
                                    key={form.key('tripLocation')}
                                    {...form.getInputProps('tripLocation')}
                                    mt={20}
                                />
                                <Flex justify="flex-end" mt={30}>
                                    <Button variant="filled" color="green" radius="xl" onClick={() => { setActive(1) }}>Continue</Button>
                                </Flex>
                            </>
                        )}

                        {/** Section 1 - Display on active=1 */}
                        {active === 1 && (
                            <>
                                <Title order={2} mb={15}>What is your Budget?</Title>
                                <TextInput
                                    type="number"
                                    placeholder="1000"
                                    label="Maximum Budget"
                                    rightSection={currencySelect}
                                    rightSectionWidth={92}
                                    key={form.key('maxBudget')}
                                    {...form.getInputProps('maxBudget')}
                                />
                                <Flex justify="flex-end" mt={30}>
                                    <Button variant="default" color="green" radius="xl" mr={10} onClick={() => { setActive(0) }}>Back</Button>
                                    <Button variant="filled" color="green" radius="xl" onClick={() => { setActive(2) }}>Continue</Button>
                                </Flex>
                            </>
                        )}


                        {/** Section 2 - Display on active=2 */}
                        {active === 2 && (
                            <>
                                <Title order={2} mb={15}>Who are you going with?</Title>
                                <TextInput
                                    label="Trip Name"
                                    placeholder="My Awesome Trip"
                                    description="What is the name of your trip?"
                                    key={form.key('tripName')}
                                    {...form.getInputProps('tripName')}
                                />

                                <TagsInput
                                    label="Trip Companions"
                                    placeholder="Enter email addresses of people you want to share this trip with"
                                    //acceptValueOnBlur={false} // why is this red?
                                    key={form.key('tripShareToEmail')}
                                    {...form.getInputProps('tripShareToEmail')}
                                    mt="md"
                                />
                                <Flex justify="flex-end" mt={30}>
                                    <Button variant="default" color="green" radius="xl" mr={10} onClick={() => { setActive(1) }}>Back</Button>
                                    <Button variant="filled" color="green" radius="xl">Create Trip</Button>
                                </Flex>
                            </>
                        )}
                    </Container>

                </form>



            </Container>
        </>
    );
}

export default CreateTripApp;