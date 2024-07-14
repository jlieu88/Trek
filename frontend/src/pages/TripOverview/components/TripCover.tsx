import { Box, Stack, Group, Avatar, Text } from "@mantine/core"
import { BasicUser } from "../../../types/user";
import UserAvatarList from "../../../components/user-info/UserAvatarList";

export interface TripCoverProps {
    tripName: string;
    tripOwner: BasicUser;
    tripMembers: BasicUser[];
    photoUrl?: string;
}


const TripCover = ({ tripName, tripOwner, tripMembers, photoUrl }: TripCoverProps) => {

    return (<>
        <Box w={"100%"} h={"400px"} pos="relative">
            <img src={photoUrl}
                alt="Overlay" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>

            <Stack className="absolute bottom-0 w-full p-8" justify="flex-end">
                <Text lineClamp={2} className="text-3xl text-white">
                    {tripName}
                </Text>
                <Group justify="space-between" className="text-3xl text-white">

                    <Group>
                        <Avatar
                            src="https://www.cs.ubc.ca/sites/default/files/styles/profile_page/public/people/gregor-kiczales-2023-profile.jpg?h=8c577723&itok=HQl4iF8Z"
                            radius="xl"
                        />

                        <div style={{ flex: 1 }}>
                            <Text size="sm" fw={500}>
                                {tripOwner.name}
                            </Text>

                            <Text c="dimmed" size="xs">
                                {tripOwner.email}
                            </Text>
                        </div>
                    </Group>

                    <Group>
                        <UserAvatarList users={tripMembers} limit={3} />
                    </Group>
                </Group>
            </Stack>

        </Box>
    </>)
}

export default TripCover;