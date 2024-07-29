export interface Message {
    id: number;
    text: string | null;
    sender: 'user' | 'assistant';
    timestamp: Date;
}

export interface StreamingMessage {
    id: number;
    stream: ReadableStream<Uint8Array>;
    sender: 'bot';
    timestamp: Date;
}