import { Container, Paper, Text } from "@mantine/core";
import DestinationCard from "../../../../../../components/cards/destination-card/DestinationCard";
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import classes from './markdownRenderer.module.css';
import { Destination } from "@trek-types/destination";
import { Draggable, Droppable } from "@hello-pangea/dnd";

interface BotMessageBubbleProps {
    text: string;
    destinations?: Destination[];
    id?: number;
}

const BotMessageBubble: React.FC<BotMessageBubbleProps> = ({ text, destinations, id }) => {


    const items = destinations?.map((destination, index) => (
        <div key={index} className="my-[30]">
            <Draggable key={`${Date.now().toString()}-${destination.id}-${index}-${id}`} index={index} draggableId={`${destination.id}`}>
                {(provided) => (
                    <div
                        ref={provided.innerRef}
                        {...provided.draggableProps}
                        {...provided.dragHandleProps}
                        className="my-[30]"
                    >
                        <DestinationCard destination={destination} isWishlist={false} />
                    </div>
                )}
            </Draggable>
        </div>
    ));

    /**
     * replaceBracketsWithDestinationName
     * 
     * @param message from the OpenAI API response
     * @returns string message with square brackets and content replaced by just the destination name
     *          ignores square brackets without a "||" separator
     *          Country code must be 2 characters long (excluding whitespaces)
     */
    const replaceBracketsWithDestinationName = (message: string): string => {
        // Use a regular expression to match text between square brackets with "||" separator
        const regex = /\[([^|\]]+)\|\|(\S{2})\]/g;

        // Replace matches with just the destination name
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        return message.replace(regex, (_match, p1, p2) => p1.trim());
    };


    return (<>
        <Paper shadow="xs" radius="lg" p="md">
            <Text size="sm" mb={5}>Travy:</Text>
            <div className={classes.markdown}>
                {/* Text from ChatGPT */}
                <ReactMarkdown remarkPlugins={[remarkGfm]}>{replaceBracketsWithDestinationName(text)}</ReactMarkdown>
            </div>
            <Container p={0} mt={10}>
                <Droppable droppableId={`travy-${Date.now().toString()}-${id}`} direction="vertical">
                    {(provided) => (
                        <div {...provided.droppableProps} ref={provided.innerRef} style={{ height: "100%" }} >
                            {items}
                            {provided.placeholder}
                        </div>
                    )}
                </Droppable>
            </Container>
        </Paper>
    </>);
}

export default BotMessageBubble;