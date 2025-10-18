import React, { useEffect, useState } from "react";
import "../style.css"; // ajuste o caminho conforme sua estrutura

const API_URL = "https://rickandmortyapi.com/api/character";

export default function RickyList() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    fetch(API_URL)
      .then((res) => res.json())
      .then((data) => {
        Promise.all(
          data.results.map((item) =>
            fetch(item.url)
              .then((res) => res.json())
              .then(() => ({
                name: item.name,
                image: item.image,
              }))
          )
        ).then((itemsWithImages) => setItems(itemsWithImages));
      })
      .catch((err) => console.error("Erro ao buscar dados:", err));
  }, []);

  return (
    <ul className="character-list">
      {items.map((item, index) => (
        <li key={index} className="character-item">
          <img
            src={item.image}
            alt={item.name}
            className="character-image"
          />
          <p className="character-name">{item.name}</p>
        </li>
      ))}
    </ul>
  );
}
