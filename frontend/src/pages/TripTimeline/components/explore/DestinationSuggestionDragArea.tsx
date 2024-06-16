/* eslint-disable @typescript-eslint/no-unused-vars */
import cx from 'clsx';
import { Flex, Text, Image } from '@mantine/core';
import { useListState } from '@mantine/hooks';
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';
import classes from './DndList.module.css';

/** @typedef DestinationSuggestionItem */
interface DestinationSuggestionItem {
    id: number;
    name: string;
    description: string;
    imageUrl: string;
}

// examples
const di1: DestinationSuggestionItem = {
    id: 1,
    name: 'Queen Elizabeth Park',
    description: 'Queen Elizabeth Park is a 130-acre municipal park located in Vancouver, British Columbia, Canada. It is located on top of Little Mountain approximately 125 metres above sea level',
    imageUrl: 'https://lh3.googleusercontent.com/p/AF1QipOS0lmxg-JDwvsdtS0BoJc92h94DhBev8tu40rM=s1360-w1360-h1020',
};

const di2: DestinationSuggestionItem = {
    id: 2,
    name: "Stanley Park",
    description: "Stanley Park is a 405-hectare public park that borders the downtown of Vancouver in British Columbia, Canada and is almost entirely surrounded by waters of Vancouver Harbour and English Bay.",
    imageUrl: "https://encrypted-tbn3.gstatic.com/licensed-image?q=tbn:ANd9GcRHkGX1xbZwUwqGQaxo7dtsDYm2RK8T898ZmCHGuzOFmbDO8CJAunn5mgAItfKcrKVAabeRd-Tdq6DWPx06gFy3ELWO1dNDFyAnujiSUDE"
}

const di3: DestinationSuggestionItem = {
    id: 3,
    name: "Granville Island",
    description: "Granville Island is a peninsula and shopping district in Vancouver, British Columbia, Canada. It is located across False Creek from Downtown Vancouver, under the south end of the Granville Street Bridge.",
    imageUrl: "https://assets.simpleviewinc.com/simpleview/image/fetch/c_fill,h_448,q_75,w_675/https://res.cloudinary.com/simpleview/image/upload/v1519172836/clients/vancouverbc/publicmarket_5c99ceae-e761-47ba-92fa-548c5b581ea5.jpg"
}



export function DestinationSuggestionDragArea() {

    const suggestionData = [di1, di2, di3];

    const [state, handlers] = useListState(suggestionData);

    const renderDestinationSuggestionItem = (item: DestinationSuggestionItem, index: number) => (
        <>
            <Draggable key={item.id} index={index} draggableId={item.id.toString()}>
                {(provided, snapshot) => (
                    <div
                        className={`${cx(classes.item, { [classes.itemDragging]: snapshot.isDragging })} bg-slate-50`}
                        {...provided.draggableProps}
                        {...provided.dragHandleProps}
                        ref={provided.innerRef}
                    >
                        <Flex
                            gap="md"
                            justify="flex-start"
                            align="center"
                            direction="row"
                            wrap="wrap">

                            <Image radius="md" h={100} maw={150} src={item.imageUrl} />

                            <div>
                                <Text>{item.name}</Text>
                                <Text c="dimmed" size="sm" lineClamp={3}>
                                    {item.description}
                                </Text>
                            </div>

                        </Flex>
                    </div>
                )}
            </Draggable>
        </>
    );

    const items = state.map((item: DestinationSuggestionItem, index) => (
        renderDestinationSuggestionItem(item, index)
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