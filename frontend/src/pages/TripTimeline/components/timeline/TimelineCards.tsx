/* eslint-disable @typescript-eslint/no-unused-vars */
import cx from 'clsx';
import { Grid, Space, Text, Timeline } from '@mantine/core';
import { useListState } from '@mantine/hooks';
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';
import classes from './DndList.module.css';
import moment, { Duration } from 'moment';
import { IconPlaneInflight, IconTrain, IconCar, IconWalk, IconAB2, IconMapPin, IconRoad } from '@tabler/icons-react';

/**
 * @typedef {Object} DestinationItem
 * @property {number} id
 * @property {string} name
 * @property {string} description
 * @property {Money | null } cost
 * @property {Date | null} startTime
 * @property {Duration | null} duration
 */

interface DestinationItem {
    id: number;
    name: string;
    description: string;
    cost: Money | null;
    startTime: Date | null;
    duration: Duration | null;
}

// type predicate
function isDestinationItem(item: DestinationItem | TransportationItem): item is DestinationItem {
    return (item as DestinationItem).name !== undefined;
}

// examples
const di1: DestinationItem = {
    id: 1,
    name: 'Vancouver International Airport (YVR)',
    description: 'Destination description',
    cost: {
        amount: 100,
        currency: 'USD',
    },
    duration: moment.duration(4, 'hours'),
    startTime: new Date("2024-04-12T07:00:00"),
};

const di2: DestinationItem = {
    id: 2,
    name: 'Los Angeles International Airport (LAX)',
    description: 'Destination 2 description',
    cost: {
        amount: 200,
        currency: 'USD',
    },
    duration: moment.duration(2, 'hours'),
    startTime: new Date("2024-04-12T16:00:00"),
};



/**
 * @typedef {Object} Money
 * @property {number} amount
 * @property {string} currency
 */

interface Money {
    amount: number;
    currency: string;
}


/**
 * @typedef {Object} TransportationItem
 * @property {number} id
 * @property {Money} cost
 * @property {TransportationType} type
 * @property {Date | null} startTime 
 * @property {Duration | null} duration 
 */

interface TransportationItem {
    id: number;
    cost: Money | null;
    type: TransportationType;
    startTime: Date | null;
    duration: Duration | null;
}

/**
 * @typedef {enum} TransportationType
 */

enum TransportationType {
    FLIGHT = 'FLIGHT',
    TRANSIT = 'TRANSIT',
    CAR = 'CAR',
    WALK = 'WALK',
    OTHER = 'OTHER',
}

/** getIconFromTransportationType
 * @param {TransportationType} type
 * @returns {JSX.Element}
 */
function getIconFromTransportationType(type: TransportationType): JSX.Element {
    switch (type) {
        case TransportationType.FLIGHT:
            return <IconPlaneInflight />;
        case TransportationType.TRANSIT:
            return <IconTrain />;
        case TransportationType.CAR:
            return <IconCar />;
        case TransportationType.WALK:
            return <IconWalk />;
        case TransportationType.OTHER:
            return <IconAB2 />;
    }
}

/** getTextFromTransportationType
 * @param {TransportationType} type
 * @param {Duration | null} duration
 * @returns {string}
 */
function getTextFromTransportationType(type: TransportationType, duration: Duration | null): string {

    let preText = "";

    switch (type) {
        case TransportationType.FLIGHT:
            preText = 'Fly ';
            break;
        case TransportationType.TRANSIT:
            preText = 'Transit ';
            break;
        case TransportationType.CAR:
            preText = 'Drive ';
            break;
        case TransportationType.WALK:
            preText = 'Walk ';
            break;
        case TransportationType.OTHER:
            if (duration) {
                return "Get to next destination in " + duration.humanize();
            } else {
                return "Get to next destination";
            }
    }

    if (duration) {
        return preText + "for " + duration.humanize();
    } else {
        return preText + "to next destination";
    }
}

// examples
const ti1: TransportationItem = {
    id: 3,
    cost: {
        amount: 50,
        currency: 'USD',
    },
    type: TransportationType.FLIGHT,
    duration: moment.duration(4.5, 'hours'),
    startTime: new Date("2024-04-12T11:00:00"),
};

const ti2: TransportationItem = {
    id: 4,
    cost: {
        amount: 20,
        currency: 'USD',
    },
    type: TransportationType.TRANSIT,
    duration: moment.duration(2, 'hours'),
    startTime: new Date("2024-04-12T18:00:00"),
};



/**
 * @typedef {Object} TimelineItem
 * one of DestinationItem or TransportationItem
*/
type TimelineItem = DestinationItem | TransportationItem;


const timelineData: TimelineItem[] = [di1, ti1, di2, ti2];

const dateOptions: Intl.DateTimeFormatOptions = {
    hour: 'numeric',
    minute: 'numeric',
    hour12: true,
};

export function TimelineCards() {
    const [state, handlers] = useListState(timelineData);

    const renderDestinationItem = (item: DestinationItem, index: number) => (
        <>
            <Text>{item.startTime?.toLocaleTimeString('en-US', dateOptions)}</Text>
            <Draggable key={item.id} index={index} draggableId={item.id.toString()}>
                {(provided, snapshot) => (
                    <div
                        className={`${cx(classes.item, { [classes.itemDragging]: snapshot.isDragging })} bg-slate-50`}
                        {...provided.draggableProps}
                        {...provided.dragHandleProps}
                        ref={provided.innerRef}
                    >
                        <div>
                            <Text>{item.name}</Text>
                            <Text c="dimmed" size="sm">
                                Cost: {item.cost?.amount} • Duration: {item.duration?.humanize()}
                            </Text>
                        </div>
                    </div>
                )}
            </Draggable>
        </>
    );

    const renderTransportationItem = (item: TransportationItem, index: number) => (
        <>
            <Text>{item.startTime?.toLocaleTimeString('en-US', dateOptions)}</Text>
            <Draggable key={item.id} index={index} isDragDisabled={true} draggableId={item.id.toString()}>
                {(provided, snapshot) => (
                    <div
                        className={`${cx(classes.item, { [classes.itemDragging]: snapshot.isDragging })}`}
                        {...provided.draggableProps}
                        {...provided.dragHandleProps}
                        ref={provided.innerRef}
                    >
                        <div>
                            <div className="mr-4">{getIconFromTransportationType(item.type)}</div>
                            <Text>{getTextFromTransportationType(item.type, item.duration)}</Text>
                            <Text c="dimmed" size="sm">
                                Cost: {item.cost?.amount} {item.cost?.currency} • Duration: {item.duration?.humanize()}
                            </Text>
                        </div>
                    </div>
                )}
            </Draggable>
        </>
    );

    const items = state.map((item: TimelineItem, index) => (

        // item is a DestinationItem, render a destination item using renderDestinationItem()
        // item is a TransportationItem, render a transportation item using renderTransportationItem()

        isDestinationItem(item) ? renderDestinationItem(item, index) : renderTransportationItem(item, index)

    ));

    return (

        <DragDropContext
            onDragEnd={({ destination, source }) =>
                handlers.reorder({ from: source.index, to: destination?.index || 0 })
            }
        >
            <Droppable droppableId="dnd-list" direction="vertical">
                {(provided) => (
                    <div {...provided.droppableProps} ref={provided.innerRef}>
                        {items}
                        {provided.placeholder}
                    </div>
                )}
            </Droppable>
        </DragDropContext>

    );
}