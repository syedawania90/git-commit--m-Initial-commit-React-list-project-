import { useState } from "react";
import "./ListRender.css";

export default function ListRender() {

    const [iteams, setItems] = useState([
{id: 1, name: "Dog" },
{id: 2, name: "Cat" },
{id: 3, name: "Elephant" },
{id: 4, name: "Lion" },
{id: 5, name: "Donkey" },
    ]);

    const removeItem = (id) => {
    setItems(iteams.filter(item => item.id !== id));
    };

    return (
        <div className= "List-container">
           <h2>Animal List</h2>

        {iteams.map(item => (
        <div key={item.id} className="list-item">
          <span>{item.name}</span>
          <button
            className="remove-btn"
            onClick={() => removeItem(item.id)}
          >
            ❌
             </button>
        </div>

))}
        </div>
    )
}