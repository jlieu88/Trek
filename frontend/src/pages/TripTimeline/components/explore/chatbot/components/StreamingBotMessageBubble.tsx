import { useEffect, useState } from "react";
import { Container, Paper, Stack, Text } from "@mantine/core";
import DestinationCard from "../../../../../../components/cards/destination-card/DestinationCard";
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import classes from './markdownRenderer.module.css';
import { p5, p7, p9 } from "@trek-types/examples/destinationExamples";

interface BotMessageBubbleProps {
    streamReader: ReadableStreamDefaultReader<Uint8Array>
    setIsInputDisabled: (isDisabled: boolean) => void;
    setIsScrollable: (isScrollable: boolean) => void;
}

const StreamingBotMessageBubble: React.FC<BotMessageBubbleProps> = ({ streamReader, setIsInputDisabled, setIsScrollable }) => {
    const [message, setMessage] = useState<string>('');
    const [currentCardIndex, setCurrentCardIndex] = useState<number>(-1); // New state for managing card display

    useEffect(() => {
        if (streamReader) {
            setIsInputDisabled(true);
            setIsScrollable(true);

            let accumulatedText = '';
            const decoder = new TextDecoder();

            const processStream = async () => {
                try {
                    // eslint-disable-next-line no-constant-condition
                    while (true) {
                        const { done, value } = await streamReader.read();
                        if (done) break;
                        // Decode Uint8Array to string
                        const text = decoder.decode(value);
                        console.log("Stream text: ", text);
                        accumulatedText += text;
                        setMessage(accumulatedText);
                    }
                } catch (error) {
                    console.error("Stream reading error:", error);
                } finally {
                    setIsInputDisabled(false);
                    streamReader.releaseLock(); // Release the reader lock
                }
            };

            processStream();

            // Cleanup function to cancel the reader if the component unmounts
            return () => {
                // Here we can't cancel the reader directly, but ensure to handle cleanup if needed
                // e.g., if you have a way to abort the stream on the server-side
            };
        }
    }, [streamReader, setIsInputDisabled, setIsScrollable]);

    useEffect(() => {
        if (message) {
            // Start displaying cards one by one after the message is fully displayed
            const cardDisplayInterval = setInterval(() => {
                setCurrentCardIndex((prevIndex) => {
                    if (prevIndex < 2) { // There are 3 cards, index 0 to 2
                        return prevIndex + 1;
                    } else {
                        clearInterval(cardDisplayInterval);
                        return prevIndex;
                    }
                });
            }, 50); // Adjust delay as needed

            // Cleanup for card display interval
            return () => clearInterval(cardDisplayInterval);
        }
    }, [message]);

    const destinations = [p5, p7, p9]; // Array of destinations for easier mapping

    return (
        <Paper shadow="xs" radius="lg" p="md">
            <Text size="sm" mb={5}>Travy:</Text>
            <div className={classes.markdown}>
                {/* Text from ChatGPT */}
                <ReactMarkdown remarkPlugins={[remarkGfm]}>{message}</ReactMarkdown>
                <Container p={0} mt={10}>
                    {/* Formatted list of destinations */}
                    <Stack>
                        {destinations.slice(0, currentCardIndex + 1).map((destination, index) => (
                            <DestinationCard key={index} destination={destination} isWishlist={false} />
                        ))}
                    </Stack>
                </Container>
            </div>
        </Paper>
    );
}

export default StreamingBotMessageBubble;
