import React, { useState } from 'react';

const LetterSearchGame = ({ game, onComplete }) => {
    const { main, target, gridSize } = game.data;
    const [grid] = useState(() => {
        const total = gridSize * gridSize;
        const arr = Array(total).fill(main);
        arr[Math.floor(Math.random() * total)] = target;
        return arr;
    });

    return (
        <div
            className="grid gap-3 pt-6"
            style={{ gridTemplateColumns: `repeat(${gridSize}, 1fr)` }}
        >
            {grid.map((letter, i) => (
                <button key={i} onClick={() => letter === target ? onComplete(50) : onComplete(0, `Isso é um ${main}!`)}
                    className="text-4xl font-black text-slate-300 bg-white aspect-square rounded-xl shadow-sm flex items-center justify-center active:text-red-500">
                    {letter}
                </button>
            ))}
        </div>
    );
};

export default LetterSearchGame;
