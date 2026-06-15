import React from 'react'; 
import Image from 'next/image'; 

interface CardProps {
    id : string | number; 
    imageurl : string; 
    name : string; 
    onCardClick : (id : string | number) => void;    
}

export default function Card({
    id, 
    imageurl, 
    name, 
    onCardClick
} : CardProps) {
    return (
        <div
            onClick={() => onCardClick(id)} 
            className= 'bg-[#4794FC] flex flex-col items-center justify-center p-4 border rounded-xl shadow-md cursor-pointer hover:shadow-xl hover:scale-105 transition-all duration-300 '
        >
            <div className='relative w-32 h-32 mb-4'>
                <Image
                    src={imageurl}
                    alt={name}
                    fill
                    sizes='(max-width: 768px) 100vw, 33vw'
                    className='object-contain'
                    unoptimized
                />
            </div>
            <p className='text-center font-medium text-gray-800'>{name}</p>
        </div>
    ); 
}