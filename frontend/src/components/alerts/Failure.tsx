import {IconInfoCircle} from "@tabler/icons-react";
import {Alert} from "@mantine/core";

export default function Failure({msg}: {msg?: string}) {
    const msgBrokenUp = msg?.split('\n').map(m => <p>{m}</p>);
    return (
        <Alert mt="lg" icon={<IconInfoCircle />} color={"red"}>{msgBrokenUp ?? "Something went wrong!"}</Alert>
    );
}
