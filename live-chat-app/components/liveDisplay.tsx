import React from 'react';

interface LiveDisplayProps {
    messages: string[];
}

export default function LiveDisplay({ messages }: LiveDisplayProps) {
    return (
        <div className="flex flex-col border-1 border-gray-300 w-1/2 h-1/2 rounded-md p-4 overflow-y-auto">
            <div className="flex flex-col space-y-2">
                {messages.map((msg, index) => (
                    <div key={index} className="bg-gray-100 p-2 rounded-md">
                        {msg}
                    </div>
                ))}
            </div>
        </div>
    );
}