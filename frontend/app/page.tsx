"use client";

import { useState } from "react";
import Chatbox from "@/components/Chatbox"
import ReactMarkdown from 'react-markdown';


interface Query {
  text: string;
  retrieve: boolean;
}

export default function Home() {

  const [query, setQuery] = useState<string>('');
  const [chatHistory, setChatHistory] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const sendQuery = async (query: string, retrieve: boolean) => {
    const newQuery: Query = {
      text: query,
      retrieve: retrieve
    };

    setChatHistory([...chatHistory, query]);
    setIsLoading(true);

    try {
      const response = await fetch('api/proxy', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(newQuery)
      });

      const result = await response.json();
      console.log(result);
      setIsLoading(false);
      setChatHistory(result.chat_history);

    } catch (error) {
      console.error('Error: ', error);
    }

    
  }

  return (
    <div className="h-screen flex flex-col overflow-hidden items-center bg-amber-500">

      {chatHistory.length == 0 ? (
        <div className="flex-1 flex items-center justify-center">
          <p className="text-white text-9xl font-mono font-semibold text-shadow-[7px_7px_0px_rgba(0,0,0,1)]">Anime-RAG</p>
        </div>
      ) : (
        <div className="flex-1 w-full max-w-2xl mx-auto p-4 flex flex-col space-y-4 overflow-y-auto scroll-smooth no-scrollbar">
          {chatHistory.map((message, index) => (
            (index % 2 != 0) ?
            <div key={index} className="text-black font-mono border-5 border-black px-4 py-2 bg-white shadow-[5px_5px_0px_rgba(0,0,0,1)] self-start max-w-[80%]">
              {message}
            </div> : 
            <div key={index} className="text-white font-mono border-5 border-black px-4 py-2 bg-black shadow-[5px_5px_0px_rgba(0,0,0,1)] self-end max-w-[80%]">
              {message}
            </div>
          ))}
          {isLoading ? (
            <div className="text-black font-mono border-5 border-black px-4 py-2 bg-white shadow-[5px_5px_0px_rgba(0,0,0,1)] self-start max-w-[80%]">
                <div className="flex flex-row gap-2">
                  <div className="w-4 h-4 rounded-full bg-black animate-bounce [animation-delay:.7s]"></div>
                  <div className="w-4 h-4 rounded-full bg-black animate-bounce [animation-delay:.3s]"></div>
                  <div className="w-4 h-4 rounded-full bg-black animate-bounce [animation-delay:.7s]"></div>
                </div>
            </div>
          ) : (
            <div></div>
          )}
        </div>
      )
      }

      {/* Chatbox */}
      
      <div className="w-full flex justify-center p-4 pb-8"> 
        <Chatbox onSubmit={sendQuery} />
      </div>
      
    </div>
  );
}
