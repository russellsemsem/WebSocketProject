import React, { useState } from 'react';

export default function TypeComment({ onSendMessage }: { onSendMessage: (message: string) => void }) {
    const [message, setMessage] = useState('');

    const handleSendMessage = () => {
        if (message.trim()) {
            onSendMessage(message);
            setMessage('');
        }
    };

    const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
            handleSendMessage();
        }
    };

    return (
        <div className="flex flex-row gap-2 w-1/2 rounded-md p-4">
            <input
                type="text"
                placeholder="Type your comment here"
                className="flex-grow p-2 border border-gray-300 rounded-md"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyDown={handleKeyPress}
            />
            <button
                onClick={handleSendMessage}
                className="px-4 py-2 bg-blue-500 text-white rounded-md"
            >
                Send
            </button>
        </div>
    );
}