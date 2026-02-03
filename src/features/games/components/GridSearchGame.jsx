import React, { useState } from 'react';

const GridSearchGame = ({ game, onComplete }) => {
    const [found, setFound] = useState([]);

    const handleCell = (idx) => {
        if (found.includes(idx)) return;
        if (game.data.grid[idx] === game.data.target) {
            setFound(prev => {
                const newState = [...prev, idx];
                if (newState.length === game.data.numTargets) setTimeout(() => onComplete(100), 500);
                return newState;
            });
        }
    };

    return (
        <div className="pt-2">
            <div className="flex justify-end px-4 mb-4 bg-red-50 p-3 rounded-xl">
                <span className="font-bold text-red-800">{found.length}/{game.data.numTargets}</span>
            </div>
            <div className="grid gap-2" style={{ gridTemplateColumns: `repeat(${game.data.size}, 1fr)` }}>
                {game.data.grid.map((char, i) => (
                    <button key={i} onClick={() => handleCell(i)}
                        className={`aspect-square rounded-lg font-bold text-xl flex items-center justify-center transition-all
                  ${found.includes(i) ? 'bg-red-500 text-white scale-110' : 'bg-white text-slate-400 hover:bg-slate-50'}
              `}>
                        {char}
                    </button>
                ))}
            </div>
        </div>
    );
};

export default GridSearchGame;
