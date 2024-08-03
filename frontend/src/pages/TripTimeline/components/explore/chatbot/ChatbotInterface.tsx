import { ScrollAreaAutosize, Stack, Textarea, ActionIcon, rem, Container, Flex } from "@mantine/core";
import { IconArrowRight } from "@tabler/icons-react";
import { useContext, useEffect, useRef, useState } from "react";
import WelcomeDisplay from "./components/WelcomeDisplay";
import { Message } from "./types";
import UserMessageBubble from "./components/UserMessageBubble";
import BotMessageBubble from "./components/BotMessageBubble";
import { State } from "@trek-types/redux";
import { useSelector } from "react-redux";
import { UserContext } from "../../../../../App";
import { Destination } from "@trek-types/destination";

const ChatbotInterface = () => {

    const hostname = import.meta.env.PROD ? window.location.origin : "http://localhost:3000"
    const API_URL = `${hostname}/api/v1/`;
    const uuid = useSelector((state: State) => state.trip.current?._id);
    const userExperience = useSelector((state: State) => state.user.self.experience);
    const [messages, setMessages] = useState<Message[]>([]);
    const [ongoingStreamMessage, setOngoingStreamMessage] = useState<string | null>(null);
    const [userInput, setUserInput] = useState<string>('');
    const [isInputDisabled, setIsInputDisabled] = useState<boolean>(false);
    const [isScrollable, setIsScrollable] = useState<boolean>(true);
    const [maxCharsLabel, setMaxCharsLabel] = useState<string>('');
    const viewport = useRef<HTMLDivElement>(null);
    const userContext = useContext(UserContext);
    const token = userContext.token;

    // Scrolling to bottom with history causes some jank, might want to fix?
    // const scrollToBottom = () => {
    //     if (viewport.current) {
    //         viewport.current!.scrollTo({ top: viewport.current!.scrollHeight, behavior: 'instant' });
    //     }
    // };

    // useEffect(() => {
    //     scrollToBottom();
    //     setIsScrollable(false);
    // }, [messages, isScrollable]);

    // Hook to pull message history from MongoDB when the chatbot page is loaded
    useEffect(() => {
        console.log("UUID: " + uuid);
        const token = userContext.token;
        let botResponse = null;
        let data = null;
        (async () => {
            botResponse = await fetch(`${API_URL}chatbot/${uuid}`, {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`,
                },
            });

            // if botResponse is OK
            if (!botResponse.ok) {
                console.error("Failed to fetch chatbot messages");
                return;
            }
            data = await botResponse.json();
            data.sort(messageComparator);
            data = data.map((item: { _id: string, text: string, sender: string, timestamp: string, destinationsResolved: Destination[] }) => {
                return {
                    id: item._id,
                    text: item.text,
                    sender: item.sender,
                    timestamp: item.timestamp,
                    destinations: item.destinationsResolved,
                };
            });
            if (data) {
                setMessages(data);
            }
        })();
    }, []) // No dependencies, so GET endpoint is only hit once

    const handleUserInput = (event: React.ChangeEvent<HTMLTextAreaElement>) => {

        // max characters = 500
        if (event.currentTarget.value.length > 500) {
            setMaxCharsLabel('You can only send up to 500 characters.');
            return;
        }
        setMaxCharsLabel('');
        setUserInput(event.currentTarget.value);
    }

    // Helper method for comparison between messages, to sort them in ascending order according to their timestamp
    const messageComparator = (a: Message, b: Message): number => {
        if (a.timestamp < b.timestamp) {
            return -1;
        } else if (a.timestamp > b.timestamp) {
            return 1;
        } else {
            return 0;
        }
    }

    const sendMessage = async () => {
        const timestamp = new Date().getTime();

        const userMessage: Message = {
            id: timestamp,
            text: userInput.replace(/\n/g, "\\n"),
            sender: 'user',
            timestamp: new Date(),
        };

        setMessages((prevMessages: Message[]) => [...prevMessages, userMessage]);
        setUserInput('');

        const response = await fetch(`${API_URL}chatbot/${uuid}/stream`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`,
            },
            body: JSON.stringify({
                uuid: uuid as string,
                text: userMessage.text,
                sender: "user",
                userExperience: userExperience,
            })
        });


        const stream = response.body;
        // push to messages array with the stream

        if (!stream) {
            return;
        }

        const reader = stream.getReader();

        if (reader) {
            setOngoingStreamMessage('');
            const decoder = new TextDecoder();
            let accumulatedText = '';
            let destinationArray: Destination[] = [];
            let isDestinationArray = false;

            try {
                // eslint-disable-next-line no-constant-condition

                let messageDone = false;

                while (!messageDone) {
                    const { done, value } = await reader.read();
                    if (done) break;
                    if (value) {
                        console.log("Hi");
                        // Check and handle destination array or end of message
                        if (isDestinationArray) {
                            console.log("1");
                            const destinationResponse = decoder.decode(value, { stream: !done });
                            console.log("Destination response: ", destinationResponse);
                            const destinations = JSON.parse(destinationResponse);
                            destinationArray = destinations;
                            console.log("Destination array: ", destinationArray);
                            
                            isDestinationArray = false;
                            messageDone = true;
                            break;
                        } else {
                            console.log("3");
                            // Incremental update to ongoing stream message
                            const text = decoder.decode(value, { stream: !done });
                            // if text includes <DONE> then set isDestinationArray to true
                            if (text.includes('\n\n<DONE>\n\n')) {
                                // add the text before <DONE> to accumulatedText
                                const splitText = text.split('\n\n<DONE>\n\n');
                                accumulatedText += splitText[0];
                                isDestinationArray = true;
                            } else {
                                accumulatedText += text;
                                setOngoingStreamMessage(accumulatedText);
                            }
                        }
                    }
                }
            } catch (error) {
                console.log("3.5");
                console.error("Stream reading error:", error);
            } finally {
                console.log("4");
                setMessages(prev => [...prev, { id: timestamp + 1, text: accumulatedText as string, sender: 'assistant', destinations: destinationArray, timestamp: new Date() }]);
                console.log("5");
                setOngoingStreamMessage(null);
                console.log("6");
            }
        }
    };

    const handleKeyDown = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
        if (event.key === 'Enter' && !event.shiftKey) {
            event.preventDefault();
            handleSubmit();
        }
    };

    const handleSubmit = async () => {
        await sendMessage();
        console.log("awaited and finished");
    };


    return (
        <Flex direction="column" h="100%" gap={0} pt={"10"} mb={0} pb={0}>
            <ScrollAreaAutosize mah={"100%"} m={0} my={20} flex={1} viewportRef={viewport}>
                <Stack mx={20} mb={10} h={"100%"}>
                    {messages.map((msg) =>
                        msg.sender === 'user' ?
                            <UserMessageBubble key={msg.id} message={msg.text || ''} /> :
                            <BotMessageBubble key={msg.id} text={msg.text || ''} destinations={msg.destinations} id={msg.id} />
                    )}
                    {ongoingStreamMessage && <BotMessageBubble key={`ongoing-${new Date().toDateString()}`} text={ongoingStreamMessage} />}

                </Stack>
            </ScrollAreaAutosize>

            {messages.length === 0 && <WelcomeDisplay />}

            <Container w={"100%"} p={0}>
                <Textarea
                    size="md"
                    radius="lg"
                    autosize
                    minRows={1}
                    maxRows={7}
                    // error="An error occured. Please try again later."
                    placeholder="Ask Travy a question about your Trip!"
                    onKeyDown={handleKeyDown}
                    onChange={handleUserInput}
                    label={maxCharsLabel}
                    value={userInput}
                    disabled={isInputDisabled}
                    mx={20}
                    c="green"
                    rightSection={
                        <ActionIcon size={32} radius="xl" variant="gradient" gradient={{ from: 'teal', to: 'lime', deg: 90 }}
                            onClick={sendMessage}>
                            <IconArrowRight style={{ width: rem(18), height: rem(18) }} stroke={1.5} />
                        </ActionIcon>}
                />
            </Container>
        </Flex>
    )
}

export default ChatbotInterface;
