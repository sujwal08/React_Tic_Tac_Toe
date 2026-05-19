import { useState } from "react";
import Player from "./components/Player.jsx";
import GameBoard from "./components/GameBoard.jsx";
import Log from "./components/Log.jsx";
import GameOver from "./components/GameOver.jsx";

const initialGameBoard = [
  [null, null, null],
  [null, null, null],
  [null, null, null],
];

const WINNING_COMBINATIONS = [
  [{row:0,col:0},{row:0,col:1},{row:0,col:2}],
  [{row:1,col:0},{row:1,col:1},{row:1,col:2}],
  [{row:2,col:0},{row:2,col:1},{row:2,col:2}],
  [{row:0,col:0},{row:1,col:0},{row:2,col:0}],
  [{row:0,col:1},{row:1,col:1},{row:2,col:1}],
  [{row:0,col:2},{row:1,col:2},{row:2,col:2}],
  [{row:0,col:0},{row:1,col:1},{row:2,col:2}],
  [{row:0,col:2},{row:1,col:1},{row:2,col:0}],
];

function deriveActivePlayer(gameTurns) {
  let currentPlayer = 'X';
  if (gameTurns.length > 0 && gameTurns[0].player === 'X') {
    currentPlayer = 'O';
  }
  return currentPlayer;
}

function deriveGameBoard(gameTurns) {
  let gameBoard = initialGameBoard.map(row => [...row]);
  for (const turn of gameTurns) {
    const { square, player } = turn;
    gameBoard[square.row][square.col] = player;
  }
  return gameBoard;
}

function deriveWinner(gameBoard) {
  for (const [a, b, c] of WINNING_COMBINATIONS) {
    const symbolA = gameBoard[a.row][a.col];
    if (symbolA && symbolA === gameBoard[b.row][b.col] && symbolA === gameBoard[c.row][c.col]) {
      return symbolA;
    }
  }
  return null;
}

function App() {
  const [gameTurns, setGameTurns] = useState([]);

  const activePlayer = deriveActivePlayer(gameTurns);
  const gameBoard = deriveGameBoard(gameTurns);
  const winner = deriveWinner(gameBoard);
  const hasDraw = gameTurns.length === 9 && !winner;

  function handleSelectSquare(rowIndex, colIndex) {
    if (winner) return;
    setGameTurns((prevTurns) => {
      const currentPlayer = deriveActivePlayer(prevTurns);
      return [{square: {row: rowIndex, col: colIndex}, player: currentPlayer}, ...prevTurns];
    });
  }

  function handleRestart() {
    setGameTurns([]);
  }

  return (
    <main>
      <div id="game-container">
        <ol id="players" className="highlight-player">
          <Player initialName="Player 1" symbol="X" isActive={activePlayer === 'X'}/>
          <Player initialName="Player 2" symbol="O" isActive={activePlayer === 'O'}/>
        </ol>
        {(winner || hasDraw) && <GameOver winner={winner} onRestart={handleRestart}/>}
        <GameBoard onSelectSquare={handleSelectSquare} board={gameBoard} winner={winner}/>
      </div>
      <Log turns={gameTurns}/>
    </main>
  );
}

export default App;
