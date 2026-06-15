"use client"

import { useState, useEffect } from "react";
import Card from "@/components/ui/card";
import Modal from "@/components/ui/modal";

interface GameCard {
  id : number;
  imageurl : string;
  name : string; 
}

export default function Home() {
  const [score, setScore] = useState(0); 
  const [highestScore, setHighestScore] = useState(0); 
  const [clicked, setClicked] = useState<number[]>([]); 
  const [showModal, setShowModal] = useState(false); 

  const cards = [
    {id : 1, imageurl: "/dragon_tail_fire.png", name : "Dragon"}, 
    {id : 2, imageurl: "/Bulbasaur.webp", name : "Bulbasaur"}, 
    {id : 3, imageurl: "/Pikachu.webp", name : "Pikachu"},
    {id : 4, imageurl: "/Scyther.webp", name : "Scyther"}, 
    {id : 5, imageurl: "/Squirtle.webp", name : "Squirtle"}
  ]

  const [gameCards, setGameCards] = useState<GameCard[]>(cards); 

  // functions
  const onCardClick = (id : number) => {
    if (clicked.includes(id)) {
      if (score > highestScore) {
        setHighestScore(score); 
      }
      setShowModal(true); 
      setScore(0);
      setClicked([]); 
      setGameCards(shuffle(gameCards)); 
    } else {
      setScore(score + 1); 
      setClicked([...clicked, id]); 
    }
  }; 

  const onClose = () => setShowModal(false);

  const shuffle = (array : GameCard[]) => {
    const newArray = [...array];
    for (let i = newArray.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [newArray[i], newArray[j]] = [newArray[j], newArray[i]]; 
    }
    
    return newArray;
  };

  return (
    <div className="bg-blue-400 text-black min-h-screen">
      {showModal && <Modal onClose={onClose}/>}

      <div className="flex flex-row justify-between">
        <div className="items-start">
          <p className="text-5xl font-bold p-5">
            Pokemon Memory Game
          </p>
          <p className="text-2xl font-semibold p-3 ml-2">
            Test Your memory with this!!
          </p>
          <p className="text-xl p-3 ml-2">
            Every time you click on a image that has not been clicked yet, <br />
            your scores will increase. <br />
            If you click an image twice, you loose the game. 
          </p>
        </div>

        <div className="items-end text-xl mr-5">
          <p className="p-3">
            Scores: {score}
          </p>
          <p className="p-3">
            Highest Score: {highestScore}
          </p>
        </div>
      </div>

      {/* Image cards */}
      <div className=" grid grid-cols-2 md:grid-cols-4 p-4 gap-4">
        {gameCards.map((c) => {
          return (
            <Card
                    key={c.id}
                    id={c.id}
                    imageurl={c.imageurl}
                    onCardClick={() => onCardClick(c.id)}
                    name={c.name}
            />
          )
        })}
      </div>
    </div>
  ); 
}

/*

<Card 
    id='1'
    imageurl="/dragon_tail_fire.png"
    name="Dragon Tail Fire"
    onCardClick={() => ({})}
    />
*/