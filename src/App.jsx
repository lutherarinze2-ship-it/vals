
  import { useState } from "react";
import "./App.css";
import confetti from "canvas-confetti";

const handleYes = () => {
  confetti({
    particleCount: 150,
    spread: 90,
    origin: { y: 0.6 },
  });
  setYes(true);
};


const NO_PHRASES = [
  "No 💔",
  "Are you sure?? 🥺",
  "Think again 😭",
  "We’d be cute tho 🫶",
  "I’m begging fr 😫",
  "This is hurting me 💔",
  "Just press yes 😭💘",
  "please i worked hard on this💔",
  "Are you sure?? 🥺",
  "Think about it again 😭",
  "But I’m literally perfect for you 😤",
  "I’ll cry fr 😢",
  "Pleaseeee 😫",
  "I cannot accept this reality 💔",
  "This button is hurting me",
  "Just press yes already please i know you might not like me but say yes🌚😭💘",
  "You’re making a huge mistake 😩",
];

const YES_STAGES = [
  {
    img: "https://media.tenor.com/f1xnRxTRxLAAAAAj/bears-with-kisses-bg.gif",
    text: "YAY!!! 💖💖💖",
    sub: "I knew you’d say yes 🥰",
  },
  {
    img: "https://media.tenor.com/7r4xk5QzF1YAAAAj/bear-love.gif",
    text: "So… tysm just decided to make this for you as a thank you for being a wonderful and fun friend i love being your freind and hope this lasts,Love💘",
    sub: "laughs😂, money💰, good vibes 😌",
  },
  {
    img: "https://media.tenor.com/1eZKcY2nD6cAAAAj/bear-heart.gif",
    text: "Happy Valentine’s Day 💕",
    sub: "I can’t wait to make more memories with you 🫶",
  },
];

export default function App() {
  const [noCount, setNoCount] = useState(0);
  const [yes, setYes] = useState(false);
  const [stage, setStage] = useState(0);

  return (
    <div className="container">
      {!yes ? (
        <>
          <img
            className="gif"
            src="https://media.tenor.com/VIChDQ6ejRQAAAAj/jumping-bear-hearts-no-png.gif"
          />

          <h1>Will you be my Valentine? 💘</h1>

          <div className="buttons">
            <button
              className="yes"
              style={{ transform: `scale(${1 + noCount * 0.2})` }}
              onClick={() => {
                setStage(0);
                setYes(true);
              }}
            >
              Yes 💖
            </button>

            <button
              className="no"
              style={{
                transform: `translate(${Math.random() * noCount * 8}px, ${
                  Math.random() * noCount * 8
                }px)`,
              }}
              onClick={() => setNoCount(noCount + 1)}
            >
              {NO_PHRASES[Math.min(noCount, NO_PHRASES.length - 1)]}
            </button>
          </div>
        </>
      ) : (
        <>
          <img className="gif" src={YES_STAGES[stage].img} />
          <h1>{YES_STAGES[stage].text}</h1>
          <p>{YES_STAGES[stage].sub}</p>

          {stage < YES_STAGES.length - 1 && (
            <button
              className="yes"
              onClick={() => setStage(stage + 1)}
              style={{ marginTop: "20px" }}
            >
              Next 💕
            </button>
          )}
        </>
      )}
    </div>
  );
}

