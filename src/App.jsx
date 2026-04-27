import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [likes, setLikes] = useState(0);
  const [input, setInput] = useState("Nada");

  function darOLike() {
    setLikes((prevLikes) => prevLikes + 1);
  }

  useEffect(() => {
    console.log("Olá, mudou alguma coisa!");
  });
  useEffect(() => {
    alert("Olá, seja bem vindo ao site!");
  }, []);

  useEffect(() => {
    if (likes > 9) {
      alert("Você recebeu muitos likes, parabéns! likes: " + likes);
    }
  });

  return (
    <div>
      <p>Quantidade de Likes: {likes}</p>
      <button onClick={darOLike}>Like</button>

      <p>O que você digitou no Input {input}</p>
      <input onChange={(event) => setInput(event.target.value)} />
    </div>
  );
}

export default App;
