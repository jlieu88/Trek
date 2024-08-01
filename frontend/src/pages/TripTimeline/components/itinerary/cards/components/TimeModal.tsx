import { ActionIcon, Button, Container, Group, Modal, rem } from "@mantine/core";
import { TimeInput } from "@mantine/dates";
import { useForm } from "@mantine/form";
import { IconX } from "@tabler/icons-react";
import { useSocket } from "../../../../../../hooks/UseSocket";
import * as Y from 'yjs';


interface TimeModalProps {
  day: Date;
  date?: {
    start?: Date;
    end?: Date;
  };
  previousEndTime?: Date;
  timezone?: string;
  name: string;
  index: number;
  opened: boolean;
  close: () => void;
}

const TimeModal: React.FC<TimeModalProps> = ({ day, date, timezone, previousEndTime, opened, name, index, close }) => {

  const { socket, yarray, ydoc } = useSocket();


  const setTimeForm = useForm({
    mode: 'uncontrolled',
    initialValues: {
      startTime: date?.start ? formatTime(date.start) : null,
      endTime: date?.end ? formatTime(date.end) : null,
    },
    validate: (values) => {
      // endTime must be after startTime
      if (values.startTime && values.endTime && values.startTime > values.endTime) {
        return { endTime: 'End time must be after start time' };
      }

      return {}
    }
  });


  const handleSubmit = (values: { startTime: string | null, endTime: string | null }) => {

    // !!! figure out what to do if timezone is not available

    let startTime: Date | undefined = undefined;
    let endTime: Date | undefined = undefined;

    if (values.startTime !== null) {
      startTime = convertToUTCDate(day, values.startTime, timezone || 'America/Vancouver');
      console.log('startTime:', startTime);
    }

    if (values.endTime !== null) {
      endTime = convertToUTCDate(day, values.endTime, timezone || 'America/Vancouver');
      console.log('endTime:', endTime);
    }

    const newDate = {
      start: startTime ? startTime.toISOString() : undefined,
      end: endTime ? endTime.toISOString() : undefined
    }

    const item = yarray.get(index);
    yarray.delete(index, 1);
    yarray.insert(index, [{ ...item, date: newDate }]);

    if (socket) {
      socket.emit('updateList', Y.encodeStateAsUpdate(ydoc));
    }

    // close modal
    close();
  };


  /** This converts from HH:MM to UTC Date object */
  const convertToUTCDate = (day: Date, timeString: string, timeZone: string): Date => {
    // Parse the time string 'HH:MM' to get the hours and minutes
    const [hours, minutes] = timeString.split(':').map(Number);

    const localDate = new Date(day.toLocaleString('en-US', { timeZone }));

    localDate.setHours(hours);
    localDate.setMinutes(minutes);
    localDate.setSeconds(0);
    localDate.setMilliseconds(0);

    const utcDate = new Date(Date.UTC(
      localDate.getUTCFullYear(),
      localDate.getUTCMonth(),
      localDate.getUTCDate(),
      localDate.getUTCHours(),
      localDate.getUTCMinutes(),
      localDate.getUTCSeconds(),
      localDate.getUTCMilliseconds()
    ));

    return utcDate;
  };



  /** This puts into HH:MM format */
  function formatTime(time: Date) {
    const formattedTime = time.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      // !!! figure out what to do if timezone is not available
      timeZone: timezone || 'America/Vancouver',
      hour12: false,
    });

    return formattedTime;
  }

  return (
    <>
      <Modal opened={opened} onClose={close} title={`Set Time for ${name}`} centered>
        <Container w={"85%"}>

          <form onSubmit={setTimeForm.onSubmit((values) => handleSubmit(values))}>
            <TimeInput
              radius="xl"
              label="Start Time"
              key={setTimeForm.key('startTime')}
              minTime={previousEndTime && formatTime(previousEndTime)}
              rightSection={
                <ActionIcon size={32} radius="xl" color="grey" variant="transparent"
                  onClick={() => setTimeForm.setFieldValue('startTime', null)}
                  style={{ display: setTimeForm.values.startTime ? 'block' : 'none' }}>
                  <IconX style={{ width: rem(18), height: rem(18) }} stroke={1.5} />
                </ActionIcon>
              }
              {...setTimeForm.getInputProps('startTime')}
            />
            <TimeInput
              radius="xl"
              label="End Time"
              key={setTimeForm.key('endTime')}
              rightSection={
                <ActionIcon size={32} radius="xl" color="grey" variant="transparent"
                  onClick={() => setTimeForm.setFieldValue('endTime', null)}
                  style={{ display: setTimeForm.values.endTime ? 'block' : 'none' }}>
                  <IconX style={{ width: rem(18), height: rem(18) }} stroke={1.5} />
                </ActionIcon>
              }
              {...setTimeForm.getInputProps('endTime')}
            />
            <Group justify="flex-end" mt="md">
              <Button type="submit" variant="filled" color="lime" radius="xl">Set Time</Button>
            </Group>
          </form>

        </Container>
      </Modal>
    </>
  );
}

export default TimeModal;