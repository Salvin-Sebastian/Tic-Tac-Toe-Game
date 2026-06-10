import { useState, useEffect } from 'react';
import './index.css';

function App() {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [isXNext, setIsXNext] = useState(true);
  const [winningLine, setWinningLine] = useState(null);

  const calculateWinner = (squares) => {
    const lines = [
      [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
      [0, 3, 6], [1, 4, 7], [2, 5, 8], // cols
      [0, 4, 8], [2, 4, 6]             // diagonals
    ];
    for (let i = 0; i < lines.length; i++) {
      const [a, b, c] = lines[i];
      if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
        return { winner: squares[a], line: lines[i] };
      }
    }
    return null;
  };

  const handleClick = (index) => {
    if (board[index] || winningLine) return;

    const newBoard = [...board];
    newBoard[index] = isXNext ? 'X' : 'O';
    setBoard(newBoard);
    setIsXNext(!isXNext);
  };

  useEffect(() => {
    const result = calculateWinner(board);
    if (result) {
      setWinningLine(result.line);
    }
  }, [board]);

  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setIsXNext(true);
    setWinningLine(null);
  };

  const renderCell = (index) => {
    const value = board[index];
    const isWinningCell = winningLine?.includes(index);
    let className = 'cell';
    if (value) className += ` ${value.toLowerCase()}`;
    if (isWinningCell) className += ' winner';

    return (
      <div 
        key={index}
        className={className}
        onClick={() => handleClick(index)}
      >
        {value}
      </div>
    );
  };

  const result = calculateWinner(board);
  const isDraw = !result && !board.includes(null);
  
  let statusText = '';
  let statusClass = 'status';
  if (result) {
    statusText = `Winner: ${result.winner}`;
    statusClass += ' winner';
  } else if (isDraw) {
    statusText = 'Draw!';
    statusClass += ' draw';
  } else {
    statusText = `Turn: ${isXNext ? 'X' : 'O'}`;
  }

  return (
    <div className="app-container">
      <h1>Tic-Tac-Toe</h1>
      
      <div className={statusClass}>
        {result || isDraw ? <span>{statusText}</span> : statusText}
      </div>

      <div className="board">
        {board.map((_, index) => renderCell(index))}
      </div>

      <button className="reset-btn" onClick={resetGame}>
        Restart Game
      </button>
    </div>
  );
}

export default App;
