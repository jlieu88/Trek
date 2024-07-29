import { ScrollAreaAutosize, Stack, Textarea, ActionIcon, rem, Container, Flex } from "@mantine/core";
import { IconArrowRight } from "@tabler/icons-react";
import { useContext, useEffect, useRef, useState } from "react";
import WelcomeDisplay from "./components/WelcomeDisplay";
import { Message } from "./types";
import UserMessageBubble from "./components/UserMessageBubble";
import BotMessageBubble from "./components/BotMessageBubble";
import OpenAI from "openai";
import { useAuth0 } from "@auth0/auth0-react";
import { State } from "@trek-types/redux";
import { useSelector } from "react-redux";
import { UserContext } from "../../../../../App";

const ChatbotInterface = () => {

    const hostname = import.meta.env.PROD ? window.location.origin : "http://localhost:3000"
    const API_URL = `${hostname}/api/v1/`;
    const uuid = useSelector((state: State) => state.trip.current?._id);
    const {getAccessTokenSilently} = useAuth0();
    const [messages, setMessages] = useState<Message[]>([]);
    const [userInput, setUserInput] = useState<string>('');
    const [isInputDisabled, setIsInputDisabled] = useState<boolean>(false);
    const [isScrollable, setIsScrollable] = useState<boolean>(false);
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
            data = await botResponse.json();
            data.sort(messageComparator);
            data = data.map((item: any) => {
                return {
                    id: item._id,
                    text: item.text,
                    sender: item.sender,
                    timestamp: item.timestamp, 
                }; 
            });
            if (data) {
                setMessages(data);
            }
        })();
    }, [messages])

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
        const timestamp = new Date().getTime()
        const userMessage: Message = {
            id: timestamp,
            text: userInput.replace(/\n/g, "\\n"),
            sender: 'user',
            timestamp: new Date(),
        };

        console.log("Hi")
        setMessages((prevMessages: Message[]) => [...prevMessages, userMessage]);
        setUserInput('');

        // // Schema for storing a single message from the user to ChatGPT, or vice-versa
        // export const MessageSchema = new mongoose.Schema({
        //     sub: { type: String, required: true },
        //     tripUUID: { type: mongoose.Types.UUID, required: true },
        //     text: { type: String, default: "" },
        //     sender: { type: String, enum: ["user", "assistant"], required: true },
        //     timestamp: { type: Date, default: Date.now() }
        // });
        console.log("Successfully sent message")
        const botResponse = await fetch(`${API_URL}chatbot/${uuid}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`,
            },
            body: JSON.stringify({
                uuid: uuid as String,
                text: userMessage.text,
                sender: "user"
            })
        })
        const data = await botResponse.json();
        console.log("This is the bot's response json: " + JSON.stringify(data));
        const messagesFromApi = data["messages"]
        console.log(messagesFromApi[messagesFromApi.length - 1]) // this is how you get a message back
        const messageFromApi = data["messages"][messagesFromApi.length - 1]["text"]
        const botMessage: Message = {
            id: timestamp + 1,
            text: typeof messageFromApi === "string" ? messageFromApi: JSON.stringify(messageFromApi),
            sender: 'assistant',
            timestamp: new Date(),
        };

        console.log(messages);



        setMessages((prevMessages: Message[]) => [...prevMessages, botMessage]);
    };

    const handleKeyDown = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
        if (event.key === 'Enter' && !event.shiftKey) {
            event.preventDefault();
            handleSubmit();
        }
    };

    const handleSubmit = async () => {
        await sendMessage();
    };

    return (
        <>
            <Flex direction="column" h="100%" gap={0} pt={"10"} mb={0} pb={0}>
                <ScrollAreaAutosize mah={"100%"} m={0} my={20} flex={1} viewportRef={viewport}>
                    <Stack mx={20} mb={10} h={"100%"}>
                        {messages.map((msg) =>
                            msg.sender === 'user' ?
                                <UserMessageBubble key={msg.id} message={(msg.text === null) ? "" : msg.text} /> :
                                <BotMessageBubble key={msg.id} stream={(msg.text === null) ? "" : msg.text} setIsInputDisabled={setIsInputDisabled} setIsScrollable={setIsScrollable} />)}
                    </Stack>
                </ScrollAreaAutosize>
                {messages.length === 0 &&
                    <WelcomeDisplay />}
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
        </>
    )
}

export default ChatbotInterface;