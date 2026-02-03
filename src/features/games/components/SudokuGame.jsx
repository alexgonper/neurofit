import React, { useState } from 'react';
import Button from '../../../components/ui/Button';

const SudokuGame = ({ game, onComplete }) => {
    const [currentGrid, setCurrentGrid] = useState(
        game.data.solution.map((row, r) => row.map((val, c) => game.data.mask[r][c] === 1 ? val : null))
    );
    const [selected, setSelected] = useState(null); // [r, c]

    const handleInput = (num) => {
        if (!selected) return;
        const [r, c] = selected;
        if (game.data.mask[r][c] === 1) return; // Locked

        const newGrid = [...currentGrid];
        newGrid[r] = [...newGrid[r]];
        newGrid[r][c] = num;
        setCurrentGrid(newGrid);

        // Check win
        const isFull = newGrid.every(row => row.every(cell => cell !== null));
        if (isFull) {
            const isCorrect = JSON.stringify(newGrid) === JSON.stringify(game.data.solution);
            if (isCorrect) onComplete(100);
            else onComplete(0, 'Algo está errado, verifique!');
        }
    };

    return (
        <div className="flex flex-col items-center pt-2">
            <div className="grid grid-cols-4 gap-1 bg-slate-800 p-2 rounded-xl mb-6 shadow-xl">
                {currentGrid.map((row, r) => row.map((val, c) => (
                    <button key={`${r}-${c}`}
                        onClick={() => setSelected([r, c])}
                        className={`w-14 h-14 bg-white text-2xl font-bold flex items-center justify-center
               ${selected && selected[0] === r && selected[1] === c ? 'bg-indigo-200 ring-4 ring-indigo-400' : ''}
               ${game.data.mask[r][c] === 1 ? 'text-slate-900' : 'text-blue-600'}
             `}>
                        {val}
                    </button>
                )))}
            </div>
            <div className="grid grid-cols-4 gap-4 w-full">
                {[1, 2, 3, 4].map(n => (
                    <Button key={n} variant="secondary" onClick={() => handleInput(n)}>{n}</Button>
                ))}
            </div>
        </div>
    );
};

export default SudokuGame;
