import  { useState, useEffect } from "react";

const CardList= () => {
  const [cards, setCards] = useState([]);

  useEffect(() => {
   
    fetch("data.json")
      .then((response) => response.json())
      .then((data) => setCards(data))
      .catch((error) => console.error("Error loading JSON:", error));
  }, []);

  return (
    <div >
      {cards.map((card) => (
        <div key={card.id} className="h-10 w-10 bg-red-500">
          <img src={card.image} alt={card.title}  />
          <h3>{card.title}</h3>
          <p>{card.description}</p>
        </div>
      ))}
    </div>
  );
};
export default CardList;