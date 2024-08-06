/**
 * @fileoverview Test component for Socket.IO connection.
 */
import React, { useEffect, useState } from 'react';
import { io, Socket } from 'socket.io-client';

const SocketTestApp: React.FC = () => {


    const [itemList, setItemList] = useState<string[]>([]);
    const [fromIndex, setFromIndex] = useState<number>(0);
    const [toIndex, setToIndex] = useState<number>(0);
    const [socket, setSocket] = useState<Socket | null>(null);

    const uri = import.meta.env.PROD ? window.location.origin : "http://localhost:3000";

    useEffect(() => {
        const socket = io(`${uri}/tripItemCollaboration`);
        setSocket(socket);

        socket.on('connect', () => {
            console.log('Connected to Socket.IO server');
        });

        socket.on('connected', (data) => {
            console.log('Message from server:', data.message);
        });

        socket.on('initialList', (data: string[]) => {
            console.log('Received initial list:', data);
            setItemList(data);
        });
        
        socket.on('updateList', (data: string[]) => {
            setItemList(data);
        });

        socket.on('disconnect', () => {
            console.log('Disconnected from Socket.IO server');
        });


        // Clean up on component unmount
        return () => {
            socket.disconnect();
        };
    }, []);

    const moveItem = () => {
        if (socket) {
            socket.emit('moveItem', { fromIndex, toIndex });
        }
    };

    return (
        <div>
            <h1>Socket.IO Test</h1>
            <p>Check the console for connection status.</p>
            <div className="flex flex-col">
                {itemList.map((item, index) => (
                    <div
                        key={index}
                        className="border border-black p-2 m-2 w-32"
                    >
                        {item}
                    </div>
                ))}
            </div>
            <div>
                <input type="number" value={fromIndex} onChange={(e) => setFromIndex(parseInt(e.target.value, 10))} />
                <input type="number" value={toIndex} onChange={(e) => setToIndex(parseInt(e.target.value, 10))} />
                <button onClick={moveItem}>Move</button>
            </div>
        </div>
    );
};

export default SocketTestApp;
