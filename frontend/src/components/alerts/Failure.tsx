import {IconInfoCircle} from "@tabler/icons-react";
import {Alert} from "@mantine/core";

export default function Failure({msg}: {msg?: string}) {
    return (
        <Alert mt="lg" icon={<IconInfoCircle />} color={"green"}>{msg ?? "Successfully updated!"}</Alert>
    );
}
