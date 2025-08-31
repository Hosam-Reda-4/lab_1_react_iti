import { useState } from "react";

export default function About() {
  const [randomNumber, setRandomNumber] = useState(null);

  const generateRandom = () => {
    setRandomNumber(Math.floor(Math.random() * 100)); // رقم من 0 لـ 99
  };

  return (
    <section>
      <h2>About Component</h2>
      <button onClick={generateRandom}>Generate Random Number</button>
      {randomNumber !== null && <p>Random Number: {randomNumber}</p>}
    </section>
  );
}
