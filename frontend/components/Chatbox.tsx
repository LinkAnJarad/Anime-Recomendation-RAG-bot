"use client";

import { useState } from "react";

interface ChatboxProps {
    onSubmit: (q: string, retrive: boolean) => void;
}

export default function Chatbox({ onSubmit }: ChatboxProps) {

    const [query, setQuery] = useState('');
    const [retrieve, setRetrieve] = useState(false);
    const [retrieveMessage, setRetrieveMessage] = useState('RAG ON');
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (query.trim()) {
            onSubmit(query, retrieve);
            setQuery('');
        }
    }

    const toggleRetrieve = () => {
        if (retrieve) {
            setRetrieve(false);
            setRetrieveMessage('RAG OFF');
        } else {
            setRetrieve(true);
            setRetrieveMessage('RAG ON');
        }
    }

    return (
        <div className="w-full"> 
            <div className="flex flex-row items-center justify-center">
                <form onSubmit={ handleSubmit } className="flex gap-x-8">
                    <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Recommend me a sci-fi anime..."
                    className="text-black font-mono border-5 border-black px-4 py-2 bg-white w-[50vw] shadow-[5px_5px_0px_rgba(0,0,0,1)] focus:outline-none"
                    ></input>

                    <div onClick={ toggleRetrieve } className="text-black font-mono border-5 border-black px-4 py-2 bg-white shadow-[5px_5px_0px_rgba(0,0,0,1)] transition-colors duration-200 hover:bg-black hover:text-white">
                        <p>{ retrieveMessage }</p>
                    </div>
                    <button type="submit" className="text-black font-mono border-5 border-black px-4 py-2 bg-white shadow-[5px_5px_0px_rgba(0,0,0,1)] transition-colors duration-200 hover:bg-black hover:text-white">
                    Submit
                    </button>
                </form>
            </div>
        </div>
    )

}