import { useState } from "react";

function App() {
  const [userMove, setUserMove] = useState("q");
  const [compMove, setCompMove] = useState("rock");
  const [compScore, setCompScore] = useState(0);
  const [userScore, setUserScore] = useState(0);
  const [rounds, setRounds] = useState(0);
  const [winner, setWinner] = useState("");
  const [history, setHistory] = useState([]);
  const [streak, setStreak] = useState(0);

  let emojis = { rock: "🪨", paper: "🧻", sci: "🔪" };

  function winnerHandler(userMove, compMove) {
    setRounds((prev) => prev + 1);

    let result = "";

    if (
      (userMove === "rock" && compMove === "sci") ||
      (userMove === "sci" && compMove === "paper") ||
      (userMove === "paper" && compMove === "rock")
    ) {
      setUserScore((prev) => prev + 1);
      setStreak((prev) => prev + 1);
      result = "You Win";
    } else if (
      (compMove === "rock" && userMove === "sci") ||
      (compMove === "sci" && userMove === "paper") ||
      (compMove === "paper" && userMove === "rock")
    ) {
      setCompScore((prev) => prev + 1);
      setStreak(0);
      result = "Computer Wins";
    } else {
      result = "Draw";
    }

    setWinner(result);

    // Save history
    setHistory((prev) => [
      ...prev,
      {
        user: userMove,
        comp: compMove,
        result: result,
      },
    ]);
  }

  function handleClick(move) {
    setUserMove(move);
    let comp = generateComputerMove();
    winnerHandler(move, comp);
  }

  function generateComputerMove() {
    let ranNum = Math.random();
    if (ranNum < 0.33) {
      setCompMove("rock");
      return "rock";
    } else if (ranNum < 0.66) {
      setCompMove("paper");
      return "paper";
    } else {
      setCompMove("sci");
      return "sci";
    }
  }

  function resetGame() {
    setUserMove("q");
    setCompMove("rock");
    setCompScore(0);
    setUserScore(0);
    setRounds(0);
    setWinner("");
    setHistory([]);
    setStreak(0);
  }

  return (
    <>
      <h1>Computer's Move = {emojis[compMove]}</h1>
      <h1>User's Move = {emojis[userMove]}</h1>

      <button onClick={() => handleClick("rock")}>🪨</button>
      <button onClick={() => handleClick("paper")}>🧻</button>
      <button onClick={() => handleClick("sci")}>🔪</button>

      <h1>{winner===""?"Play a Move":compScore==3?"Computer won the game":userScore==3?"You won the game":winner}</h1>

      <h1>
        <p>Number of rounds = {rounds} </p>
        <p>Computer's Score = {compScore}</p> 
        <p>User's Score = {userScore}</p>
      </h1>


      <button onClick={resetGame}>Reset Game</button>

      <h1>Move History:</h1>
      {history.map((item, index) => (
        <p key={index}>
          {index + 1}. You: {emojis[item.user]} | Computer: {emojis[item.comp]}{" "}
          → {item.result}
        </p>
      ))}
    </>
  );
}

export default App;