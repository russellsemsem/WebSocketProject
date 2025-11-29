'use client';
import { useState, useEffect, useRef } from 'react';
import LiveDisplay from "@/components/liveDisplay";
import TypeComment from "@/components/typeComment";

// Define the WebSocket server URL
const WS_URL = 'ws://localhost:8080';

export default function Home() {
    const [messages, setMessages] = useState<string[]>([]);
    // Use useRef to hold the WebSocket instance so it persists across renders
    const ws = useRef<WebSocket | null>(null);

    // --- 1. ESTABLISH AND MANAGE THE WEBSOCKET CONNECTION ---
    useEffect(() => {
        // Create the WebSocket connection
        const socket = new WebSocket(WS_URL);
        ws.current = socket;

        // --- 3. HANDLE INCOMING MESSAGES ---
        socket.onmessage = (event) => {
            // The event.data contains the message string from the server
            const message = event.data;

            // Add the new message to the state
            setMessages((prevMessages) => [...prevMessages, message]);
        };

        socket.onopen = () => {
            console.log('WebSocket Connected!');
            setMessages((prev) => [...prev, 'System: Connected to the chat server!']);
        };

        socket.onerror = (error) => {
            console.error('WebSocket Error:', error);
            setMessages((prev) => [...prev, 'System: Connection Error!']);
        };
        
        // --- 4. CLEAN UP THE CONNECTION ---
        return () => {
            // Close the WebSocket connection when the component unmounts
            socket.close();
            console.log('WebSocket Disconnected.');
        };
    }, []); // Empty dependency array ensures this runs only once on mount

    // --- 2. DEFINE THE SEND MESSAGE FUNCTION ---
    const handleSendMessage = (message: string) => {
        // Ensure the WebSocket is open and ready to send data
        if (ws.current && ws.current.readyState === WebSocket.OPEN) {
            // Send the message to the server
            ws.current.send(message);
            // Optionally, immediately display the message locally before the broadcast returns
            // setMessages((prevMessages) => [...prevMessages, `You: ${message}`]); 
        } else {
            console.warn('WebSocket not open. Message not sent.');
        }
    };

    return (
        <div className="flex flex-col items-center justify-center h-screen">
            <LiveDisplay messages={messages} />
            {/* Pass the handler function down to the input component */}
            <TypeComment onSendMessage={handleSendMessage} />
        </div>
    );
}