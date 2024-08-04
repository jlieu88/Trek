import {IconInfoCircle} from "@tabler/icons-react";
import {Alert} from "@mantine/core";

export default function Failure({msg}: {msg?: string}) {
    return (
        <Alert mt="lg" icon={<IconInfoCircle />} color={"Red"}>{msg ?? "Something went wrong!"}</Alert>
    );
}
