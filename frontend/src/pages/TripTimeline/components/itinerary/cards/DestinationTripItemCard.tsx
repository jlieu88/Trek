import { Card, Container, Stack, Group, ActionIcon, Text, Flex, Image, Anchor, HoverCard } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { IconCoins, IconClock, IconInfoCircle } from "@tabler/icons-react";
import { Destination } from "@trek-types/destination";
import BudgetModal from "./components/BudgetModal";
import TimeModal from "./components/TimeModal";
import { Budget } from "@trek-types/trip-item/tripItem";
import styles from "./DestinationTripItemCard.module.css";

interface DestinationTripItemCardProps {
    destination: Destination;
    previousEndTime?: Date;
    index: number;
    /** From below, try to get it from context instead of props */
    budget: Budget;
    date?: {
        start?: Date;
        end?: Date;
    },
    /** Specifies the DAY of the tripItem. Cannot be null */
    day: Date;
}

const DestinationTripItemCard: React.FC<DestinationTripItemCardProps> = ({ destination, previousEndTime, index, budget, date, day }) => {



    const [timeOpened, { open: timeOpen, close: timeClose }] = useDisclosure(false);
    const [budgetOpened, { open: budgetOpen, close: budgetClose }] = useDisclosure(false);





    const imageUrl = destination.properties.main_photo ? (destination.properties.main_photo.sizes?.thumbnail?.url || destination.properties.main_photo.url) : undefined;
    const artist = destination.properties.main_photo?.artist;


    return (
        <Card
            shadow="sm"
            padding="lg"
            radius="md"
            p={0} h={130} w={"100%"}
            withBorder
            style={
                {
                    '--info-bg-color':"#9951F5",
                    borderWidth:'2px',
                    borderColor:"#9951F5",

                }
            }
            className={styles.destCard}
            data-name-content={'Kevin Xu'}
        >
            <Flex justify={"flex-start"} p={0} h={"100%"} w={"100%"}>

                {imageUrl &&
                    <Container
                        w={200}
                        maw={"30%"}
                        h="100%"
                        p={0}
                        m={0}
                        style={{ overflow: "hidden", display: "flex", flexShrink: 0 }}
                        pos={"relative"}>

                        <Image
                            src={`http://localhost:3000${imageUrl}`}
                            alt={`Image of ${destination.properties.name}`}
                            width="100%"
                            height="100%"
                            object-fit="cover"
                        />
                        {artist &&
                            <Stack className="absolute bottom-0" justify="flex-end" align="flex-end">

                                <HoverCard width={200} shadow="md">
                                    <HoverCard.Target>
                                        <ActionIcon variant="light" color="white" size="sm" radius="xl" aria-label="Settings">
                                            <IconInfoCircle style={{ width: '70%', height: '70%' }} stroke={3} />
                                        </ActionIcon>
                                    </HoverCard.Target>
                                    <HoverCard.Dropdown>
                                        <Text size="xs">Photo by {artist}</Text>
                                        <Text size="xs" tt="uppercase"><Anchor target="_blank" href={destination.properties.main_photo?.license_url || ''}>{destination.properties.main_photo?.license}</Anchor></Text>
                                    </HoverCard.Dropdown>
                                </HoverCard>
                            </Stack>}
                    </Container>}

                <Container h={"100%"} w={"100%"} pb={10}>
                    <Stack align="stretch" h={"100%"} justify="space-inbetween">
                        <Container p={0} h={"100%"} w={"100%"}>
                            <Group justify="space-between" mt="sm" mb="xs">
                                <Text fw={500}>{destination.properties.name}</Text>
                            </Group>
                            <Text size="xs" c="dimmed" lineClamp={2}>
                                {destination.properties.description || destination.properties.display_name}
                            </Text>
                        </Container>
                        <Group gap={"xs"}>
                            <BudgetModal budget={budget} name={destination.properties.name} index={index} open={budgetOpen} close={budgetClose} opened={budgetOpened} />
                            <ActionIcon onClick={budgetOpen} variant="transparent" size="sm" aria-label="Budget" c={"dimmed"} p={0}>
                                <IconCoins size={16} />
                            </ActionIcon>
                            <TimeModal day={day} date={date} timezone={destination.properties.timezone} previousEndTime={previousEndTime} opened={timeOpened} name={destination.properties.name} index={index} close={timeClose} />
                            <ActionIcon onClick={timeOpen} variant="transparent" size="sm" aria-label="Time" c={"dimmed"} p={0}>
                                <IconClock size={16} />
                            </ActionIcon>
                        </Group>
                    </Stack>
                </Container>
            </Flex>
        </Card>
    );
};

export default DestinationTripItemCard;
