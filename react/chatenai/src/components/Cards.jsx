
import {useState ,useEffect } from 'react';
import Card from './Card';

export default function Cards() {
    const[cards, setCards]=useState([]);
    
    useEffect(()=>{
        fetch('cards.json')
        .then(res=>res.json())
        .then(data=>setCards(data))
    },[])
  return (
    <div className="grid grid-cols-4 gap-6">
        {
            cards.map(card=> <Card key={card.id} card={card}></Card>)
        }
    </div>
  )
}
