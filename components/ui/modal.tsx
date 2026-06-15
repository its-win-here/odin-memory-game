import React from "react";
import Image from "next/image";
import { useState, useEffect } from "react";

interface modalProps {
    onClose : () => void;
}

export default function Modal({onClose} : modalProps) {
    return (
        <div className="fixed inset-0 bg-black/50 back-blur-md flex flex-col items-center justify-center z-50 text-white">
            <Image 
                src="https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExMzM5N3UyZ2NzcWJkYjZiM3h3ZzNub21la2h5MnFoeXZvZ3FyN2IxNiZlcD12MV9naWZzX3NlYXJjaCZjdD1n/VNTMx3LkpG2anXpwbr/giphy.gif"
                alt="Crying GIF"
                width={200}
                height={200}
                unoptimized
            />
            <p className="text-xl">Game Over!!</p>
            <p>You clicked on an image twice</p>
            <button
                className="mt-2 bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold transition-colors duration-200"
                onClick={onClose}
            >
                Play Again!!
            </button>
        </div>
    ); 
}